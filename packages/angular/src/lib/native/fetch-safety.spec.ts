// @vitest-environment jsdom
import { Component, Provider, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import {
  DYNAMIC_FORM_FETCHER,
  LoadAdapter,
  Preforms,
  provideFetchPolicy,
  provideLoadAdapter,
} from "@preforms/angular/core";
import {
  FormElement,
  FormFieldEventType,
  FormFieldTrigger,
  LoadTrigger,
  TextField,
  TriggerAction,
} from "@preforms/ts";
import { Injectable } from "@angular/core";
import { EMPTY, of } from "rxjs";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// SAFE-6 to SAFE-8 through the real <preforms> pipeline: what a form's triggers can reach.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
}

const fetcher = vi.fn<(url: string) => unknown>(() => of([]));
const loaded = vi.fn();

@Injectable()
class HttpStubAdapter implements LoadAdapter {
  protocol = "http";
  execute(trigger: LoadTrigger) {
    loaded(trigger);
    return EMPTY;
  }
}

@Injectable()
class WebsocketStubAdapter implements LoadAdapter {
  protocol = "websocket";
  execute(trigger: LoadTrigger) {
    loaded(trigger);
    return EMPTY;
  }
}

async function render(trigger: FormFieldTrigger, providers: Provider[] = []) {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      { provide: DYNAMIC_FORM_FETCHER, useValue: fetcher },
      provideLoadAdapter(HttpStubAdapter),
      provideLoadAdapter(WebsocketStubAdapter),
      ...providers,
    ],
  });
  stripExternalStyles();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [new TextField({ key: "q", triggers: [trigger] })];
  fixture.detectChanges();
  await settle(fixture);

  return {
    fixture,
    type: async (text: string) => {
      const input = (fixture.nativeElement as HTMLElement).querySelector("input")!;
      input.value = text;
      // The field host listens on bubbled events; CHANGE triggers use the native change event.
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      await settle(fixture);
    },
  };
}

// Components resolve in an async ngOnInit, then afterNextRender schedules INIT in a
// setTimeout, so a single flush is not enough.
async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

const onInit = (fetchUrl: string): FormFieldTrigger => ({
  on: FormFieldEventType.INIT,
  do: TriggerAction.FETCH,
  fetchUrl,
});

describe("fetch safety", () => {
  let consoleError: ReturnType<typeof vi.spyOn>;

  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  beforeEach(() => {
    fetcher.mockClear();
    loaded.mockClear();
    consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  describe("without a fetch policy", () => {
    it("fetches any URL (the policy is opt-in)", async () => {
      await render(onInit("https://anywhere.example/data"));

      expect(fetcher).toHaveBeenCalledWith("https://anywhere.example/data");
    });
  });

  describe("provideFetchPolicy", () => {
    const policy = [provideFetchPolicy({ allowedHosts: ["api.example.com"] })];

    it("lets an allowed host through", async () => {
      await render(onInit("https://api.example.com/data"), policy);

      expect(fetcher).toHaveBeenCalledWith("https://api.example.com/data");
      expect(consoleError).not.toHaveBeenCalled();
    });

    it("blocks an unknown host: no request, and it is reported", async () => {
      await render(onInit("https://evil.example/steal"), policy);

      expect(fetcher).not.toHaveBeenCalled();
      expect(consoleError).toHaveBeenCalledOnce();
      expect(String(consoleError.mock.calls[0][0])).toContain("https://evil.example/steal");
    });

    it("allows relative URLs by default, and blocks them when asked", async () => {
      await render(onInit("/api/items"), policy);
      expect(fetcher).toHaveBeenCalledWith("/api/items");

      fetcher.mockClear();
      TestBed.resetTestingModule();
      await render(onInit("/api/items"), [
        provideFetchPolicy({ allowedHosts: [], allowRelative: false }),
      ]);
      expect(fetcher).not.toHaveBeenCalled();
    });

    it("covers VALIDATE_ASYNC as well as FETCH", async () => {
      const validate = (host: string): FormFieldTrigger => ({
        on: FormFieldEventType.CHANGE,
        do: TriggerAction.VALIDATE_ASYNC,
        fetchUrl: `https://${host}/check/$value`,
      });

      // Positive control first: proves the trigger really fires in this harness.
      const allowedRun = await render(validate("api.example.com"), policy);
      await allowedRun.type("x");
      expect(fetcher).toHaveBeenCalledWith("https://api.example.com/check/x");

      fetcher.mockClear();
      TestBed.resetTestingModule();
      const blockedRun = await render(validate("evil.example"), policy);
      await blockedRun.type("x");
      expect(fetcher).not.toHaveBeenCalled();
      expect(consoleError).toHaveBeenCalled();
    });

    it("covers network LOAD triggers", async () => {
      const load = (url: string): FormFieldTrigger => ({
        on: FormFieldEventType.INIT,
        do: TriggerAction.LOAD,
        protocol: "http",
        url,
      });

      await render(load("https://api.example.com/forms"), policy);
      expect(loaded).toHaveBeenCalledOnce();

      loaded.mockClear();
      TestBed.resetTestingModule();
      await render(load("https://evil.example/forms"), policy);
      expect(loaded).not.toHaveBeenCalled();
    });

    it("covers websocket LOAD: wss to an allowed host works, other hosts do not", async () => {
      const socket = (url: string): FormFieldTrigger => ({
        on: FormFieldEventType.INIT,
        do: TriggerAction.LOAD,
        protocol: "websocket",
        url,
      });

      await render(socket("wss://api.example.com/live"), policy);
      expect(loaded).toHaveBeenCalledOnce();

      loaded.mockClear();
      TestBed.resetTestingModule();
      await render(socket("wss://evil.example/live"), policy);
      expect(loaded).not.toHaveBeenCalled();
    });

    it("an http LOAD trigger cannot use a ws URL", async () => {
      await render(
        {
          on: FormFieldEventType.INIT,
          do: TriggerAction.LOAD,
          protocol: "http",
          url: "wss://api.example.com/live",
        },
        policy,
      );

      expect(loaded).not.toHaveBeenCalled();
    });

    it("a user-typed value cannot redirect an embedded placeholder to another host", async () => {
      const { type } = await render(
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.FETCH,
          fetchUrl: "https://api.example.com/users/$value",
        },
        policy,
      );

      await type("@evil.example/x?");

      expect(fetcher).toHaveBeenCalledOnce();
      expect(fetcher).toHaveBeenCalledWith(
        "https://api.example.com/users/%40evil.example%2Fx%3F",
      );
    });
  });

  it("SAFE-6 end to end: a typed value is encoded into the request URL", async () => {
    const { type } = await render({
      on: FormFieldEventType.CHANGE,
      do: TriggerAction.VALIDATE_ASYNC,
      fetchUrl: "/api/check-username/$value",
    });

    await type("a/b?c");

    expect(fetcher).toHaveBeenCalledWith("/api/check-username/a%2Fb%3Fc");
  });
});

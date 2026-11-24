// @vitest-environment jsdom
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, provideHttpFetcher } from "@preforms/angular/core";
import {
  FormElement,
  FormFieldEventType,
  SubmitButton,
  TextField,
  TriggerAction,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// TEST-8: the VALIDATE_ASYNC trigger, with HttpClient mocked by HttpTestingController.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: unknown[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

const fields = (debounce?: number) => [
  new TextField({
    key: "username",
    label: "Username",
    triggers: [
      {
        on: FormFieldEventType.CHANGE,
        do: TriggerAction.VALIDATE_ASYNC,
        fetchUrl: "/api/check-username/$value",
        debounce,
      },
    ],
  }),
  new SubmitButton("Save"),
];

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(debounce?: number) {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      provideHttpClient(),
      provideHttpClientTesting(),
      provideHttpFetcher(),
    ],
  });
  stripExternalStyles();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields(debounce);
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const http = TestBed.inject(HttpTestingController);

  return {
    host: fixture.componentInstance,
    http,
    errors: () =>
      Array.from(el.querySelectorAll(".preforms-field-error")).map((e) => e.textContent?.trim()),
    live: () => el.querySelector(".preforms-field-live")?.textContent?.trim(),
    // A browser fires `input` while typing, then `change` and a blur when the user leaves the field.
    commit: async (text: string) => {
      const input = el.querySelector<HTMLInputElement>('input[name="username"]')!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      input.dispatchEvent(new Event("blur"));
      await settle(fixture);
    },
    reply: async (url: string, body: unknown) => {
      http.expectOne(url).flush(body);
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

describe("async validation (VALIDATE_ASYNC)", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("requests the URL with the typed value", async () => {
    const { commit, http } = await render();

    await commit("admin");

    const req = http.expectOne("/api/check-username/admin");
    expect(req.request.method).toBe("GET");
    req.flush([]);
  });

  it("encodes the value into the URL", async () => {
    const { commit, reply } = await render();

    await commit("a/b?c");

    await reply("/api/check-username/a%2Fb%3Fc", []);
  });

  it("shows the server's error and makes the form invalid", async () => {
    const { commit, reply, errors, host } = await render();

    await commit("admin");
    await reply("/api/check-username/admin", [
      { id: "username", errors: { taken: { message: "already taken" } } },
    ]);

    expect(host.preforms.form.get("username")?.errors).toEqual({
      taken: { message: "already taken" },
    });
    expect(host.preforms.form.invalid).toBe(true);
    expect(errors().join(" ")).toContain("already taken");
  });

  it("announces Checking... in the field's live region while the request is in flight", async () => {
    const { commit, reply, live } = await render();
    expect(live()).toBe("");

    await commit("admin");
    expect(live()).toBe("Checking…");

    await reply("/api/check-username/admin", []);
    expect(live()).toBe("");
  });

  it("replaces Checking... with the server's error when it answers", async () => {
    const { commit, reply, live } = await render();

    await commit("admin");
    await reply("/api/check-username/admin", [
      { id: "username", errors: { taken: { message: "already taken" } } },
    ]);

    expect(live()).toBe("Username already taken");
  });

  it("blocks submit while the server says the value is taken", async () => {
    const { commit, reply, submit, host } = await render();

    await commit("admin");
    await reply("/api/check-username/admin", [
      { id: "username", errors: { taken: { message: "already taken" } } },
    ]);
    await submit();

    expect(host.submissions).toEqual([]);
  });

  it("clears the error once a free value is checked", async () => {
    const { commit, reply, errors, host } = await render();

    await commit("admin");
    await reply("/api/check-username/admin", [
      { id: "username", errors: { taken: { message: "already taken" } } },
    ]);
    await commit("ann");
    await reply("/api/check-username/ann", [{ id: "username", errors: null }]);

    expect(host.preforms.form.get("username")?.errors).toBeNull();
    expect(errors().join(" ")).not.toContain("already taken");
  });

  // UX-4: a newer request from the same trigger cancels the one still in flight.
  describe("stale requests", () => {
    it("cancels the earlier request, so its slow answer cannot land after a newer one", async () => {
      const { commit, http, errors, host } = await render();

      await commit("admin");
      const stale = http.expectOne("/api/check-username/admin");
      await commit("ann");

      expect(stale.cancelled).toBe(true);
      http.expectOne("/api/check-username/ann").flush([{ id: "username", errors: null }]);
      await new Promise((r) => setTimeout(r, 0));

      expect(host.preforms.form.get("username")?.errors).toBeNull();
      expect(errors().join(" ")).not.toContain("already taken");
    });

    it("does not leave submit held by a cancelled request", async () => {
      const { commit, http, host } = await render();
      host.preforms.formService.holdSubmit.set(true);

      await commit("admin");
      await commit("ann");
      expect(host.preforms.formService.validating()).toBe(1);

      http.expectOne("/api/check-username/ann").flush([]);
      await new Promise((r) => setTimeout(r, 0));
      expect(host.preforms.formService.validating()).toBe(0);
    });
  });

  // UX-3: `debounce` holds the request until the user stops changing the value.
  describe("with debounce", () => {
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    it("sends nothing until the delay passes, then one request for the last value", async () => {
      const { commit, http, host } = await render(80);

      await commit("a");
      await commit("ad");
      await commit("adm");
      http.expectNone(() => true);

      await wait(160);
      http.expectOne("/api/check-username/adm").flush([]);
      http.expectNone(() => true);
      expect(host.preforms.form.get("username")?.value).toBe("adm");
    });

    it("sends no request if the form is destroyed before the delay passes", async () => {
      const { commit, http } = await render(80);
      // Once the form is gone a late request can't be sent; it would only be logged as failed.
      const logged = vi.spyOn(console, "error").mockImplementation(() => {});

      await commit("admin");
      TestBed.resetTestingModule();
      await wait(160);

      expect(logged).not.toHaveBeenCalled();
      http.expectNone(() => true);
      logged.mockRestore();
    });
  });
});

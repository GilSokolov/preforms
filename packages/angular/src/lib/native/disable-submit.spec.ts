// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { DYNAMIC_FORM_FETCHER, Preforms } from "@preforms/angular/core";
import {
  FormFieldEventType,
  SubmitButton,
  TextField,
  TriggerAction,
} from "@preforms/ts";
import { Observable, Subject } from "rxjs";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// UX-2: hold submit while a validate_async request is in flight.
let pending: Subject<unknown>;
const fetcher = (): Observable<unknown> => (pending = new Subject());

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS, { provide: DYNAMIC_FORM_FETCHER, useValue: fetcher }],
  template: `<preforms
    [fields]="fields"
    [disableSubmitWhilePending]="hold"
    (submittedData)="submissions.push($event)"
  />`,
})
class HostComponent {
  hold = true;
  submissions: unknown[] = [];
  fields = [
    new TextField({
      key: "user",
      label: "User",
      triggers: [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.VALIDATE_ASYNC,
          fetchUrl: "/check/$value",
        },
      ],
    }),
    new SubmitButton({ label: "Send" }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(hold: boolean) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.hold = hold;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const button = () => el.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  return {
    host: fixture.componentInstance,
    button,
    type: async (text: string) => {
      const input = el.querySelector<HTMLInputElement>('input[name="user"]')!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      await settle(fixture);
    },
    answer: async (fn: (s: Subject<unknown>) => void) => {
      fn(pending);
      await settle(fixture);
    },
    click: async () => {
      button().click();
      await settle(fixture);
    },
  };
}

describe("<preforms disableSubmitWhilePending>", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("disables submit while the request is out and re-enables on the answer", async () => {
    const f = await render(true);
    expect(f.button().disabled).toBe(false);
    await f.type("ann");
    expect(f.button().disabled).toBe(true);
    await f.answer((s) => {
      s.next({});
      s.complete();
    });
    expect(f.button().disabled).toBe(false);
  });

  it("re-enables when the request fails", async () => {
    const f = await render(true);
    await f.type("ann");
    expect(f.button().disabled).toBe(true);
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    await f.answer((s) => s.error(new Error("down")));
    expect(log).toHaveBeenCalled();
    log.mockRestore();
    expect(f.button().disabled).toBe(false);
  });

  it("is off unless asked for", async () => {
    const f = await render(false);
    await f.type("ann");
    expect(f.button().disabled).toBe(false);
  });
});

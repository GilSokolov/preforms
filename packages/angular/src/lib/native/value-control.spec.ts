// @vitest-environment jsdom
import { Component, Input, input, model, Output, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, ResetButton, SubmitButton, ValueControlField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { provideValueControls } from "../value-control";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// These specs are compiled by the JIT, which has no signal-input transform. These decorators
// are what the AOT compiler emits for `input()` and `model()`.
const signalInput = (alias: string) =>
  Input({ isSignal: true, alias, required: false, transform: undefined } as never);
const signalModel = (alias: string) => (target: object, key: string) => {
  signalInput(alias)(target, key);
  Output(alias + "Change")(target, key);
};

/** A control written to the Signal Forms contract, with no knowledge of Preforms. */
@Component({
  selector: "star-rating",
  template: `
    <button type="button" class="star" (click)="value.set(value() + 1)">
      {{ value() }}
    </button>
    <span class="flags">{{ disabled() }}|{{ invalid() }}|{{ errors().length }}</span>
  `,
})
class StarRating {
  @signalModel("value") readonly value = model(0);
  @signalInput("disabled") readonly disabled = input(false);
  @signalInput("invalid") readonly invalid = input(false);
  @signalInput("errors") readonly errors = input<readonly { kind: string }[]>([]);
}

/** Declares nothing but `value`: the optional inputs must not be required. */
@Component({ selector: "bare-control", template: `<i class="bare">{{ value() }}</i>` })
class BareControl {
  @signalModel("value") readonly value = model("");
}

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: Record<string, unknown>[] = [];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[]) {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      provideValueControls({ "star-rating": StarRating, bare: BareControl }),
    ],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);
  const el: HTMLElement = fixture.nativeElement;
  return {
    fixture,
    host: fixture.componentInstance,
    el,
    star: () => el.querySelector<HTMLButtonElement>(".star")!,
    flags: () => el.querySelector(".flags")!.textContent,
    submit: async () => {
      el.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
      await settle(fixture);
    },
  };
}

beforeAll(() => {
  try {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  } catch {
    // already initialised by another spec in this worker
  }
});

afterEach(() => {
  TestBed.resetTestingModule();
  vi.restoreAllMocks();
});

const rating = (extra: object = {}) =>
  new ValueControlField<number>({ key: "stars", label: "Rating", control: "star-rating", value: 2, ...extra });

describe("value-control field (native)", () => {
  it("shows the form value in the control's model and the label above it", async () => {
    const { star, el } = await render([rating()]);
    expect(star().textContent!.trim()).toBe("2");
    expect(el.querySelector(".preforms-value-control-label")!.textContent).toBe("Rating");
  });

  it("writes a change made in the control to the form value, and marks the form dirty", async () => {
    const { star, host, submit, fixture } = await render([rating(), new SubmitButton({ label: "Send" })]);
    star().click();
    await settle(fixture);
    expect(star().textContent!.trim()).toBe("3");
    await submit();
    expect(host.submissions[0]["stars"]).toBe(3);
  });

  it("puts the control back on its initial value when the form is reset", async () => {
    const { star, el, fixture } = await render([rating(), new ResetButton({ label: "Reset" })]);
    star().click();
    await settle(fixture);
    expect(star().textContent!.trim()).toBe("3");
    el.querySelector<HTMLButtonElement>("button[type=reset]")!.click();
    await settle(fixture);
    expect(star().textContent!.trim()).toBe("2");
  });

  it("fills disabled, invalid and errors from the form control", async () => {
    const { flags, fixture, host, el } = await render([
      rating({ required: true, value: null }),
      new SubmitButton({ label: "Send" }),
    ]);
    expect(flags()).toBe("false|true|1");
    // a submit shows the error line too
    el.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(fixture);
    expect(host.submissions).toHaveLength(0);
    expect(el.querySelector(".preforms-value-control-error")).not.toBeNull();
  });

  it("disables the control when the field is disabled", async () => {
    const { flags } = await render([rating({ disabled: true })]);
    expect(flags()!.startsWith("true")).toBe(true);
  });

  it("works for a control that declares only `value`", async () => {
    const { el } = await render([
      new ValueControlField({ key: "t", control: "bare", value: "hi" }),
    ]);
    expect(el.querySelector(".bare")!.textContent).toBe("hi");
  });

  it("says so when the control name is not registered", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const { el } = await render([new ValueControlField({ key: "x", control: "nope" })]);
    expect(el.querySelector(".preforms-value-control-error")!.textContent).toContain("nope");
    expect(error).toHaveBeenCalled();
  });
});

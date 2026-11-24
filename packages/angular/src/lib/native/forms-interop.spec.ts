// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, ResetButton, SubmitButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { PreformsControlValueAccessor } from "../forms-interop";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

@Component({
  selector: "app-host",
  imports: [Preforms, ReactiveFormsModule, PreformsControlValueAccessor],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `
    <form [id]="'outer'" (ngSubmit)="outerSubmits = outerSubmits + 1">
      <preforms [formControl]="address" [fields]="fields" />
    </form>
  `,
})
class HostComponent {
  address = new FormControl<unknown>({ city: "Oslo" });
  fields: FormElement[] = [];
  outerSubmits = 0;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[], address?: FormControl<unknown>) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  if (address) fixture.componentInstance.address = address;
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);
  const el: HTMLElement = fixture.nativeElement;
  const city = () => el.querySelector<HTMLInputElement>("#city")!;
  return {
    fixture,
    host: fixture.componentInstance,
    el,
    city,
    type: async (value: string) => {
      city().value = value;
      city().dispatchEvent(new Event("input", { bubbles: true }));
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

afterEach(() => TestBed.resetTestingModule());

const fields = (extra: Partial<ConstructorParameters<typeof TextField>[0]> = {}) => [
  new TextField({ key: "city", id: "city", label: "City", ...extra }),
  new SubmitButton({ label: "Go" }),
  new ResetButton({ label: "Reset" }),
];

describe("<preforms> as a form control", () => {
  it("renders a group, not a nested form", async () => {
    const { el } = await render(fields());
    expect(el.querySelectorAll("form")).toHaveLength(1);
    expect(el.querySelector("preforms [role=group]")).not.toBeNull();
  });

  it("shows the outer control's value", async () => {
    const { city } = await render(fields());
    expect(city().value).toBe("Oslo");
  });

  it("writes typing to the outer control and marks it dirty", async () => {
    const { host, type } = await render(fields());
    expect(host.address.dirty).toBe(false);
    await type("Bergen");
    expect(host.address.value).toMatchObject({ city: "Bergen" });
    expect(host.address.dirty).toBe(true);
  });

  it("shows a value set on the outer control without echoing it back as a change", async () => {
    const { host, city, fixture } = await render(fields());
    host.address.setValue({ city: "Rome" });
    await settle(fixture);
    expect(city().value).toBe("Rome");
    expect(host.address.dirty).toBe(false);
  });

  it("disables the fields when the outer control is disabled", async () => {
    const { host, city, fixture } = await render(fields());
    host.address.disable();
    await settle(fixture);
    expect(city().disabled).toBe(true);
    host.address.enable();
    await settle(fixture);
    expect(city().disabled).toBe(false);
  });

  it("is invalid while the inner form is invalid", async () => {
    const { host, type } = await render(fields({ required: true }), new FormControl<unknown>({ city: "" }));
    expect(host.address.invalid).toBe(true);
    await type("Oslo");
    expect(host.address.valid).toBe(true);
  });

  it("marks the outer control touched when focus leaves the form, not between its fields", async () => {
    const { host, el, city, fixture } = await render([
      new TextField({ key: "city", id: "city" }),
      new TextField({ key: "zip", id: "zip" }),
    ]);
    const group = el.querySelector("preforms")!;
    const zip = el.querySelector<HTMLInputElement>("#zip")!;
    city().dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: zip }));
    expect(host.address.touched).toBe(false);
    zip.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: null }));
    await settle(fixture);
    expect(group).toBeTruthy();
    expect(host.address.touched).toBe(true);
  });

  it("leaves submitting to the outer form: an inner submit button only shows errors", async () => {
    const { host, el, fixture } = await render(fields({ required: true }), new FormControl<unknown>({ city: "" }));
    const go = [...el.querySelectorAll("button")].find((b) => b.type === "submit")!;
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    go.dispatchEvent(event);
    await settle(fixture);
    expect(event.defaultPrevented).toBe(true);
    expect(host.outerSubmits).toBe(0);
    expect(el.querySelector(".preforms-error, [id$='-error']")).not.toBeNull();
  });

  it("resets the inner form, not the outer one, from an inner reset button", async () => {
    const { el, city, type } = await render(fields());
    await type("Bergen");
    const reset = [...el.querySelectorAll("button")].find((b) => b.type === "reset")!;
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    reset.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(city().value).toBe("Oslo");
  });
});

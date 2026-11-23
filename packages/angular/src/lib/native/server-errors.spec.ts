// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { SubmitButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// INTEROP-4: errors the app's own request got back (a 422) pushed into the form.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" errorSummary />`,
})
class HostComponent {
  @ViewChild(Preforms) preforms!: Preforms;
  fields = [
    new TextField({ key: "email", label: "Email" }),
    new TextField({ key: "city", label: "City", name: "address.city" }),
    new TextField({ key: "phone", label: "Phone", required: true }),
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

async function render() {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const f = fixture.componentInstance.preforms;
  return {
    f,
    el,
    inline: () =>
      Array.from(el.querySelectorAll(".preforms-field-error")).map((e) => e.textContent?.trim()),
    call: async <R>(fn: () => R) => {
      const r = fn();
      await settle(fixture);
      return r;
    },
    type: async (name: string, text: string) => {
      const input = el.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
  };
}

describe("<preforms>.setErrors", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("shows the message at once, without the field being touched", async () => {
    const { f, call, inline } = await render();
    expect(inline().join()).not.toContain("taken");

    await call(() => f.setErrors({ email: "is already taken" }));

    expect(inline().join(" ")).toContain("is already taken");
    expect(f.form.get("email")?.errors).toEqual({ server: { message: "is already taken" } });
  });

  it("matches a field by its name, so a dotted name works", async () => {
    const { f, call } = await render();

    const unmatched = await call(() => f.setErrors({ "address.city": "unknown city" }));

    expect(unmatched).toEqual([]);
    expect(f.form.get("city")?.errors).toEqual({ server: { message: "unknown city" } });
  });

  it("returns the keys that matched no field and shows the rest", async () => {
    const { f, call, inline } = await render();

    const unmatched = await call(() => f.setErrors({ email: "taken", payment: "declined" }));

    expect(unmatched).toEqual(["payment"]);
    expect(inline().join(" ")).toContain("taken");
  });

  it("lists the error in the error summary", async () => {
    const { f, call, el } = await render();

    await call(() => f.setErrors({ email: "is already taken" }));

    expect(el.textContent).toContain("There is a problem");
    expect(el.querySelector('[role="alert"], .preforms-error-summary')?.textContent).toContain(
      "already taken",
    );
  });

  it("clears when the user edits that field", async () => {
    const { f, call, type, inline } = await render();
    await call(() => f.setErrors({ email: "is already taken" }));

    await type("email", "other@example.com");

    expect(f.form.get("email")?.errors).toBeNull();
    expect(inline().join(" ")).not.toContain("already taken");
  });

  it("keeps the field's own rule errors beside the server error", async () => {
    const { f, call } = await render();

    await call(() => f.setErrors({ phone: "not a mobile number" }));

    const errors = f.form.get("phone")?.errors;
    expect(errors?.["required"]).toBe(true);
    expect(errors?.["server"]).toEqual({ message: "not a mobile number" });
  });

  it("clearErrors removes the server errors", async () => {
    const { f, call, inline } = await render();
    await call(() => f.setErrors({ email: "is already taken" }));

    await call(() => f.clearErrors());

    expect(f.form.get("email")?.errors).toBeNull();
    expect(inline().join(" ")).not.toContain("already taken");
  });
});

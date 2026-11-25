// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { DateField, DateRangeField, FormElement, ResetButton } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-5: the native date-range, a fieldset around the two child date inputs.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const input = (name: string) => el.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  return {
    el,
    input,
    get preforms() {
      return fixture.componentInstance.preforms;
    },
    value: () => fixture.componentInstance.preforms.form.getRawValue() as Record<string, unknown>,
    errors: () =>
      Array.from(el.querySelectorAll(".preforms-field-error")).map((e) => e.textContent?.trim()),
    type: async (name: string, text: string) => {
      input(name).value = text;
      input(name).dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    blur: async (name: string) => {
      input(name).dispatchEvent(new Event("blur"));
      input(name).dispatchEvent(new Event("focusout", { bubbles: true }));
      await settle(fixture);
    },
    click: async (selector: string) => {
      el.querySelector<HTMLButtonElement>(selector)!.click();
      await settle(fixture);
    },
  };
}

describe("native date-range", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders a fieldset with the label as its legend and two date inputs", async () => {
    const r = await render([new DateRangeField({ key: "trip", label: "Trip dates" })]);
    expect(r.el.querySelector("fieldset legend")?.textContent?.trim()).toBe("Trip dates");
    expect(r.input("start").type).toBe("date");
    expect(r.input("end").type).toBe("date");
    expect(r.el.querySelectorAll("fieldset input[type=date]")).toHaveLength(2);
  });

  it("nests the value under the key, as date strings", async () => {
    const r = await render([new DateRangeField({ key: "trip" })]);
    await r.type("start", "2026-01-01");
    await r.type("end", "2026-01-05");
    expect(r.value()["trip"]).toEqual({ start: "2026-01-01", end: "2026-01-05" });
  });

  it("shows the end-before-start message after the end date is left", async () => {
    const r = await render([new DateRangeField({ key: "trip" })]);
    await r.type("start", "2026-01-10");
    await r.type("end", "2026-01-05");
    await r.blur("end");
    expect(r.errors().join(" ")).toContain("End date must be after start date");
    await r.type("end", "2026-01-12");
    await r.blur("end");
    expect(r.errors().join(" ")).not.toContain("End date must be after start date");
  });

  it("requires both dates when required", async () => {
    const r = await render([new DateRangeField({ key: "trip", required: true })]);
    expect(r.preforms.form.valid).toBe(false);
    await r.type("start", "2026-01-01");
    expect(r.preforms.form.valid).toBe(false);
    await r.type("end", "2026-01-05");
    expect(r.preforms.form.valid).toBe(true);
  });

  it("shows the hint under the fieldset", async () => {
    const r = await render([new DateRangeField({ key: "trip", label: "Trip", hint: "Max 2 weeks" })]);
    expect(r.el.querySelector(".preforms-field-hint")?.textContent?.trim()).toBe("Max 2 weeks");
  });

  it("uses custom child fields", async () => {
    const r = await render([
      new DateRangeField({
        key: "trip",
        fields: [new DateField({ key: "from", label: "From" }), new DateField({ key: "to", label: "To" })],
      }),
    ]);
    await r.type("from", "2026-02-01");
    expect(r.value()["trip"]).toEqual({ from: "2026-02-01", to: null });
  });

  it("reset clears both dates", async () => {
    const r = await render([new DateRangeField({ key: "trip" }), new ResetButton({ id: "reset" })]);
    await r.type("start", "2026-01-01");
    await r.click('button[type="reset"]');
    expect(r.input("start").value).toBe("");
    expect(r.value()["trip"]).toEqual({ start: null, end: null });
  });
});

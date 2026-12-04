// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { Autocomplete, FormElement } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS } from "./fields";

// The Material autocomplete shows an option's label in the box (`displayWith`) while the form
// control holds its value, as the native autocomplete does.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [MATERIAL_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  @ViewChild(Preforms) preforms!: Preforms;
  fields: FormElement[] = [];
}

const COUNTRIES = [
  { value: "CY", label: "Cyprus" },
  { value: "CZ", label: "Czechia" },
];

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(value?: string) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [
    new Autocomplete("country", COUNTRIES, { label: "Country", value }),
  ];
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    input: () => el.querySelector<HTMLInputElement>("input")!,
    control: () => fixture.componentInstance.preforms.form.get("country")!,
    settle: () => settle(fixture),
  };
}

describe("Material autocomplete labels", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("shows the label for a value the form loads with", async () => {
    const f = await render("CZ");
    expect(f.control().value).toBe("CZ");
    expect(f.input().value).toBe("Czechia");
  });

  it("shows the label for a picked option, and stores its value", async () => {
    const f = await render();
    f.input().dispatchEvent(new Event("focusin", { bubbles: true }));
    f.input().focus();
    await f.settle();
    const option = Array.from(document.querySelectorAll<HTMLElement>("mat-option")).find(
      (o) => o.textContent?.trim() === "Cyprus",
    );
    expect(option).toBeDefined();
    option!.click();
    await f.settle();
    expect(f.control().value).toBe("CY");
    expect(f.input().value).toBe("Cyprus");
  });

  it("shows the label for a patched value, and the raw value when no option has it", async () => {
    const f = await render();
    f.control().setValue("CY");
    await f.settle();
    expect(f.input().value).toBe("Cyprus");

    f.control().setValue("XX");
    await f.settle();
    expect(f.input().value).toBe("XX");

    f.control().setValue(null);
    await f.settle();
    expect(f.input().value).toBe("");
  });

  it("keeps typed text that matches no option as the raw value", async () => {
    const f = await render();
    f.input().value = "Cyp";
    f.input().dispatchEvent(new Event("input", { bubbles: true }));
    await f.settle();
    expect(f.control().value).toBe("Cyp");
    expect(f.input().value).toBe("Cyp");
  });
});

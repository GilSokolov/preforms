// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { Autocomplete, FormElement } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// The native autocomplete shows an option's label in the box while the form control holds its
// value, like the Material autocomplete with `displayWith`. Text that matches no option is kept
// as typed: an autocomplete suggests, it does not restrict.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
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

async function render(value?: string, optionsOnly?: boolean) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [
    new Autocomplete("country", COUNTRIES, { label: "Country", value, optionsOnly }),
  ];
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const input = () => el.querySelector<HTMLInputElement>("input[name]")!;
  return {
    input,
    control: () => fixture.componentInstance.preforms.form.get("country")!,
    datalist: () =>
      Array.from(el.querySelectorAll<HTMLOptionElement>("datalist option")).map((o) => o.value),
    type: async (text: string) => {
      input().value = text;
      input().dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    settle: () => settle(fixture),
  };
}

describe("native autocomplete labels", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("suggests the labels, so picking one puts the label in the box", async () => {
    const f = await render();
    expect(f.datalist()).toEqual(["Cyprus", "Czechia"]);
  });

  it("stores the option's value when a label is picked or typed", async () => {
    const f = await render();
    await f.type("Cyprus");
    expect(f.control().value).toBe("CY");
    expect(f.input().value).toBe("Cyprus");
  });

  it("matches a typed label regardless of case and surrounding spaces", async () => {
    const f = await render();
    await f.type("  czechia ");
    expect(f.control().value).toBe("CZ");
  });

  it("keeps text that matches no option as the raw value", async () => {
    const f = await render();
    await f.type("Cyp");
    expect(f.control().value).toBe("Cyp");
    expect(f.input().value).toBe("Cyp");
  });

  it("shows the label for a value the form loads with", async () => {
    const f = await render("CZ");
    expect(f.control().value).toBe("CZ");
    expect(f.input().value).toBe("Czechia");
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

  it("follows the control's disabled state and marks it touched on blur", async () => {
    const f = await render();
    f.control().disable();
    await f.settle();
    expect(f.input().disabled).toBe(true);

    f.control().enable();
    await f.settle();
    expect(f.input().disabled).toBe(false);

    f.input().dispatchEvent(new Event("blur"));
    expect(f.control().touched).toBe(true);
  });

  it("fails validation for text matching no option when optionsOnly is set", async () => {
    const f = await render(undefined, true);
    await f.type("Cyp");
    expect(f.control().errors).toHaveProperty("option");
    await f.type("Cyprus");
    expect(f.control().errors).toBeNull();
  });

  it("leaves free text valid when optionsOnly is not set", async () => {
    const f = await render();
    await f.type("Cyp");
    expect(f.control().errors).toBeNull();
  });
});

// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { Autocomplete, FormElement } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { settle } from "../testing/helpers";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS } from "./fields";

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [MATERIAL_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

const options = [
  { value: 1, label: "Sales" },
  { value: 2, label: "Support" },
  { value: 3, label: "Finance" },
];

const units = (config: Record<string, unknown> = {}, list: any[] = options) =>
  new Autocomplete("unitIds", list, { label: "Units", multiple: true, ...config } as any) as unknown as FormElement;

async function render(field: FormElement) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [field];
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const form = () => fixture.componentInstance.preforms.form;
  const box = () => el.querySelector<HTMLInputElement>("input[role='combobox']")!;
  const rows = () => Array.from(el.querySelectorAll<HTMLElement>("[role='option']"));
  const text = (node: Element) => node.textContent!.replace("✓", "").trim();
  const run = () => settle(fixture);
  return {
    fixture,
    el,
    form,
    box,
    rows,
    run,
    value: () => form().getRawValue()["unitIds"] as unknown[],
    chips: () => Array.from(el.querySelectorAll(".preforms-chip-label")).map(text),
    labels: () => rows().map(text),
    marked: () => rows().filter((o) => o.getAttribute("aria-selected") === "true").map(text),
    expanded: () => box().getAttribute("aria-expanded") === "true",
    type: async (value: string) => {
      box().value = value;
      box().dispatchEvent(new Event("input", { bubbles: true }));
      await run();
    },
    press: async (key: string) => {
      const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
      box().dispatchEvent(event);
      await run();
      return event;
    },
    click: async (target: Element | null) => {
      (target as HTMLElement).click();
      await run();
    },
  };
}

describe("Material autocomplete with multiple", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("is a combobox over a multiselectable listbox", async () => {
    const r = await render(units());
    const list = r.el.querySelector("[role='listbox']")!;
    expect(list.getAttribute("aria-multiselectable")).toBe("true");
    expect(r.box().getAttribute("aria-controls")).toBe(list.id);
    expect(r.expanded()).toBe(false);
  });

  it("filters by label, and stays open with the pick marked", async () => {
    const r = await render(units());
    await r.type("su");
    expect(r.labels()).toEqual(["Support"]);
    await r.click(r.rows()[0]!);
    expect(r.value()).toEqual([2]);
    expect(r.expanded()).toBe(true);
    expect(r.marked()).toEqual(["Support"]);
    expect(r.chips()).toEqual(["Support"]);
    await r.click(r.rows()[0]!);
    expect(r.value()).toEqual([]);
  });

  it("works from the keyboard without submitting", async () => {
    const r = await render(units());
    await r.press("ArrowDown");
    await r.press("ArrowDown");
    expect(r.box().getAttribute("aria-activedescendant")).toBe(r.rows()[1]!.id);
    const enter = await r.press("Enter");
    expect(enter.defaultPrevented).toBe(true);
    expect(r.value()).toEqual([2]);
    await r.press("Escape");
    expect(r.expanded()).toBe(false);
    await r.press("Backspace");
    expect(r.value()).toEqual([]);
  });

  it("removes one chip, or all of them", async () => {
    const r = await render(units({ value: [1, 2, 3] }));
    await r.click(r.el.querySelector(".preforms-chip-remove")!);
    expect(r.value()).toEqual([2, 3]);
    await r.click(r.el.querySelector(".preforms-multi-clear")!);
    expect(r.value()).toEqual([]);
    expect(r.form().get("unitIds")!.dirty).toBe(true);
  });

  it("labels a prefilled value, also when the options arrive later", async () => {
    const r = await render(units({ value: [2] }, []));
    expect(r.chips()).toEqual(["2"]);
    (r.fixture.componentInstance.preforms as any).formService.update("unitIds", { options } as any);
    await r.run();
    expect(r.chips()).toEqual(["Support"]);
    expect(r.form().get("unitIds")!.errors).toBeNull();
  });

  it("fails required on an empty array, and a value that is not an option", async () => {
    const r = await render(units({ required: true }));
    expect(r.form().get("unitIds")!.hasError("required")).toBe(true);
    r.form().get("unitIds")!.setValue([1, 99]);
    expect(r.form().get("unitIds")!.hasError("option")).toBe(true);
  });

  it("works for a plain JSON field with no optionsOnly or value", async () => {
    const r = await render({
      kind: "field", component: "autocomplete", key: "unitIds", id: "unitIds", multiple: true, options,
    } as unknown as FormElement);
    expect(r.value()).toEqual([]);
    r.form().get("unitIds")!.setValue([99]);
    expect(r.form().get("unitIds")!.hasError("option")).toBe(true);
  });

  it.each([{ disabled: true }, { readonly: true }])("cannot be changed when %o", async (state) => {
    const r = await render(units({ value: [1], ...state }));
    expect(r.chips()).toEqual(["Sales"]);
    expect(r.el.querySelector(".preforms-chip-remove, .preforms-multi-clear")).toBeNull();
    await r.press("ArrowDown");
    await r.press("Backspace");
    expect(r.expanded()).toBe(false);
    expect(r.value()).toEqual([1]);
  });

  it("marks the search box invalid and shows the error once touched", async () => {
    const r = await render(units({ required: true }));
    r.form().get("unitIds")!.markAsTouched();
    await r.run();
    expect(r.box().getAttribute("aria-invalid")).toBe("true");
    expect(r.el.querySelector("mat-error")?.textContent).toContain("Units");
  });
});

// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, SelectField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-7: a multiple select with `chips` shows each chosen value as a removable chip.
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

const tags = (config: Record<string, unknown> = {}) =>
  new SelectField({
    key: "tags",
    label: "Tags",
    multiple: true,
    chips: true,
    options: [
      { value: "a", label: "Alpha" },
      { value: "b", label: "Beta" },
      { value: "c", label: "Gamma" },
    ],
    value: ["a", "b"] as any,
    ...config,
  } as any);

async function render(field: SelectField<any>) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [field];
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const form = () => fixture.componentInstance.preforms.form;
  return {
    el,
    form,
    value: () => form().getRawValue()["tags"] as string[],
    chips: () =>
      Array.from(el.querySelectorAll<HTMLElement>(".preforms-chip")).map((c) =>
        c.querySelector(".preforms-chip-label")?.textContent?.trim(),
      ),
    removers: () => Array.from(el.querySelectorAll<HTMLButtonElement>(".preforms-chip-remove")),
    remove: async (i: number) => {
      el.querySelectorAll<HTMLButtonElement>(".preforms-chip-remove")[i].click();
      await settle(fixture);
    },
    settle: () => settle(fixture),
  };
}

describe("native select chips", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("shows a chip with the option's label for each chosen value", async () => {
    const r = await render(tags());
    expect(r.chips()).toEqual(["Alpha", "Beta"]);
  });

  it("shows no chips without the option, or when nothing is chosen", async () => {
    const off = await render(tags({ chips: undefined }));
    expect(off.chips()).toEqual([]);
    TestBed.resetTestingModule();
    const empty = await render(tags({ value: [] }));
    expect(empty.chips()).toEqual([]);
  });

  it("gives each remove button a label that names the value", async () => {
    const r = await render(tags());
    expect(r.removers().map((b) => b.getAttribute("aria-label"))).toEqual([
      "Remove Alpha",
      "Remove Beta",
    ]);
    expect(r.removers().every((b) => b.type === "button")).toBe(true);
  });

  it("removes only that value, keeps the order, and marks the field dirty", async () => {
    const r = await render(tags());
    await r.remove(0);
    expect(r.value()).toEqual(["b"]);
    expect(r.chips()).toEqual(["Beta"]);
    expect(r.form().get("tags")!.dirty).toBe(true);
  });

  it("keeps the listbox selection in step with the chips", async () => {
    const r = await render(tags());
    await r.remove(1);
    const selected = Array.from(r.el.querySelectorAll<HTMLOptionElement>("option"))
      .filter((o) => o.selected)
      .map((o) => o.textContent?.trim());
    expect(selected).toEqual(["Alpha"]);
  });

  it("adds a chip when the listbox selection changes", async () => {
    const r = await render(tags());
    r.form().get("tags")!.setValue(["a", "b", "c"]);
    await r.settle();
    expect(r.chips()).toEqual(["Alpha", "Beta", "Gamma"]);
  });

  it("still shows a value that matches no option", async () => {
    const r = await render(tags({ value: ["a", "zzz"] }));
    expect(r.chips()).toEqual(["Alpha", "zzz"]);
  });

  it("has no remove buttons when readonly or disabled", async () => {
    const ro = await render(tags({ readonly: true }));
    expect(ro.chips()).toEqual(["Alpha", "Beta"]);
    expect(ro.removers()).toEqual([]);
    TestBed.resetTestingModule();
    const off = await render(tags({ disabled: true }));
    expect(off.removers()).toEqual([]);
  });
});

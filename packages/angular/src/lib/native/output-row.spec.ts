// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, signal, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FieldArray, FormElement, OutputCalculation, OutputField, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// An OutputField inside a FieldArray row: the row's own fields by plain name, in both
// the expression and `for`, and `{ row, index }` for a function calculation.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [value]="value()" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  value = signal<unknown>(undefined);
  @ViewChild(Preforms) preforms!: Preforms;
}

const cart = (calculation: OutputCalculation, forKeys: string[], extra: FormElement[] = []) => [
  ...extra,
  new FieldArray({
    key: "items",
    addButton: true,
    removeButton: true,
    fields: [
      new TextField({ key: "price" }),
      new TextField({ key: "qty" }),
      new OutputField({ key: "subtotal", for: forKeys, calculation }),
    ],
  }),
];

const twoRows = { items: [{ price: "2", qty: "3" }, { price: "5", qty: "1" }] };

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[], value: unknown = twoRows) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  inlineFieldArrayTemplate();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.componentInstance.value.set(value);
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const rows = () => Array.from(el.querySelectorAll<HTMLElement>(".preforms-array-item"));
  return {
    outputs: () => rows().map((r) => r.querySelector("output")?.textContent?.trim()),
    type: async (row: number, key: "price" | "qty", text: string) => {
      const input = rows()[row].querySelectorAll<HTMLInputElement>("input")[key === "price" ? 0 : 1];
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    remove: async (row: number) => {
      el.querySelectorAll<HTMLButtonElement>(".preforms-array-remove")[row].click();
      await settle(fixture);
    },
  };
}

describe("OutputField in an array row", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  describe("a string calculation with plain names", () => {
    const fields = () => cart('"$" + (Number(price) * Number(qty)).toFixed(2)', ["price", "qty"]);

    it("reads its own row's fields", async () => {
      const r = await render(fields());
      expect(r.outputs()).toEqual(["$6.00", "$5.00"]);
    });

    it("recalculates only its own row when a field in the row changes", async () => {
      const r = await render(fields());
      await r.type(1, "qty", "4");
      expect(r.outputs()).toEqual(["$6.00", "$20.00"]);
      await r.type(0, "price", "10");
      expect(r.outputs()).toEqual(["$30.00", "$20.00"]);
    });

    it("follows its row after a row above it is removed", async () => {
      const r = await render(fields());
      await r.remove(0);
      await r.type(0, "qty", "2");
      expect(r.outputs()).toEqual(["$10.00"]);
    });

    it("prefers the row's field over a top-level field with the same key", async () => {
      const r = await render(cart("Number(price) * Number(qty)", ["price", "qty"], [new TextField({ key: "price" })]), {
        price: "100",
        ...twoRows,
      });
      expect(r.outputs()).toEqual(["6", "5"]);
    });
  });

  it("still supports the indexed form", async () => {
    const r = await render(cart("Number(items[$index].price) * Number(items[$index].qty)", ["price[$index]", "qty[$index]"]));
    await r.type(1, "qty", "2");
    expect(r.outputs()).toEqual(["6", "10"]);
  });

  describe("a function calculation", () => {
    it("gets the row's values and position", async () => {
      const r = await render(cart((_v, { row, index }) => `${index}:${row.price * row.qty}`, ["price", "qty"]));
      expect(r.outputs()).toEqual(["0:6", "1:5"]);
      await r.remove(0);
      await r.type(0, "price", "3");
      expect(r.outputs()).toEqual(["0:3"]);
    });
  });
});

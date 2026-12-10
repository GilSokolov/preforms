// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FieldArray, FormElement, OutputField, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// An OutputField that names another OutputField in `for`.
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

const output = (key: string, from: string, calculation: string) =>
  new OutputField({ key, for: [from], calculation, className: key });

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
  inlineFieldArrayTemplate();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  return {
    read: (key: string) => el.querySelector(`label.${key} output`)?.textContent?.trim(),
    type: async (text: string) => {
      const input = el.querySelector("input")!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
  };
}

const price = () => new TextField({ key: "price", value: "2" });
const double = () => output("double", "price", "Number(price) * 2");
const next = () => output("next", "double", "Number(double) + 1");
const last = () => output("last", "next", "Number(next) * 10");

describe("an OutputField that depends on another OutputField", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it.each([
    ["after its source", () => [price(), double(), next(), last()]],
    ["before its source", () => [price(), last(), next(), double()]],
  ])("recalculates along the chain when declared %s", async (_, fields) => {
    const r = await render(fields());
    expect([r.read("double"), r.read("next"), r.read("last")]).toEqual(["4", "5", "50"]);
    await r.type("5");
    expect([r.read("double"), r.read("next"), r.read("last")]).toEqual(["10", "11", "110"]);
  });

  it("recalculates inside an array row", async () => {
    const r = await render([
      new FieldArray({
        key: "items",
        defaultRows: 1,
        fields: [new TextField({ key: "price", value: "2" }), next(), double()],
      }),
    ]);
    await r.type("5");
    expect(r.read("next")).toBe("11");
  });

  it("does not recurse when it names itself", async () => {
    let runs = 0;
    const self = new OutputField({ key: "self", for: ["self", "price"], calculation: () => ++runs });
    const r = await render([price(), self]);
    const before = runs;
    await r.type("5");
    expect(runs).toBe(before + 1);
  });

  it("does not recurse when two outputs name each other", async () => {
    let runs = 0;
    const a = new OutputField({ key: "a", for: ["b", "price"], calculation: () => ++runs });
    const b = new OutputField({ key: "b", for: ["a"], calculation: () => ++runs });
    const r = await render([price(), a, b]);
    const before = runs;
    await r.type("5");
    expect(runs).toBe(before + 2);
  });
});

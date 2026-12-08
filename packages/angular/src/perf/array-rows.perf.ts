// @vitest-environment jsdom
//
// PERF-2: what does a long field array cost? One array of N rows with three text fields each:
// the first render, and adding one row. Run with `pnpm bench`; jsdom has no layout, so this
// measures Angular and library work only. Compare runs on the same machine. The deferred runs
// use a stand-in IntersectionObserver that never fires, so they show the cost with no row scrolled in.
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FieldArray, FormElement, TextField } from "@preforms/ts";
import { beforeAll, describe, it } from "vitest";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../lib/testing-utils";
import { NATIVE_FORM_ELEMENTS } from "../lib/native/fields";

// jsdom has no IntersectionObserver, which `@defer (on viewport)` needs: a stand-in that never fires.
(globalThis as Record<string, unknown>)["IntersectionObserver"] = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

const RUNS = 9;
const SIZES = [50, 200, 500];

@Component({
  selector: "preforms-perf-array-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
}

const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)]!;

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  await fixture.whenStable();
  fixture.detectChanges();
}

async function measure(rows: number, defer: boolean) {
  const renders: number[] = [];
  const adds: number[] = [];
  const nodes: number[] = [];
  for (let run = -2; run < RUNS; run++) {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    inlineFieldArrayTemplate();
    const fixture = TestBed.createComponent(HostComponent);
    const start = performance.now();
    fixture.componentInstance.fields = [
      new FieldArray({
        key: "items",
        addButton: true,
        removeButton: true,
        fields: [
          new TextField({ key: "name", label: "Name" }),
          new TextField({ key: "sku", label: "SKU" }),
          new TextField({ key: "note", label: "Note" }),
        ],
        ...(defer ? { deferRowsAfter: 20 } : {}),
        value: Array.from({ length: rows }, (_, i) => ({ name: `n${i}`, sku: `s${i}`, note: "" })),
      }),
    ];
    fixture.detectChanges();
    await settle(fixture);
    const render = performance.now() - start;
    const el = fixture.nativeElement as HTMLElement;

    const addStart = performance.now();
    el.querySelector<HTMLButtonElement>(".preforms-array-add")!.click();
    await settle(fixture);
    const add = performance.now() - addStart;

    if (run >= 0) {
      renders.push(render);
      adds.push(add);
      nodes.push(el.querySelectorAll("*").length);
    }
    TestBed.resetTestingModule();
  }
  return {
    "initial render (ms)": Number(median(renders).toFixed(1)),
    "add one row (ms)": Number(median(adds).toFixed(1)),
    "DOM elements": median(nodes),
  };
}

describe("PERF-2: field array rows", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it("measures a long array", async () => {
    const results: Record<string, unknown> = {};
    for (const rows of SIZES) {
      results[`${rows} rows`] = await measure(rows, false);
      results[`${rows} rows, deferRowsAfter: 20`] = await measure(rows, true);
    }
    console.log(`\nOne array, three text fields per row, median of ${RUNS} runs (jsdom, zoneless)`);
    console.table(results);
  }, 300_000);
});

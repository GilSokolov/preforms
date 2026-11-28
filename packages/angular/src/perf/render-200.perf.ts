// @vitest-environment jsdom
//
// PERF-1: how much work does a 200-field form cost, as text fields only and as a mix? Run with `pnpm bench`; it is not part of
// `pnpm test`. jsdom has no layout or paint, so this measures Angular and library work only.
// Timings are noisy and machine-bound: compare runs on the same machine.
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { Checkbox, FieldArray, FieldEventType, FormElement, Radio, Select, TextField, TriggerAction } from "@preforms/ts";
import { beforeAll, describe, it } from "vitest";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../lib/testing-utils";
import { NATIVE_FORM_ELEMENTS } from "../lib/native/fields";

const FIELDS = 200;
const RUNS = 15;

@Component({
  selector: "preforms-perf-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
}

const abc = ["a", "b", "c"];

/** One field with the key `f<i>`. Field 0 carries a trigger that writes to field 1. */
type Build = (i: number) => FormElement;

const text: Build = (i) =>
  new TextField({
    key: `f${i}`,
    label: `Field ${i}`,
    triggers:
      i === 0
        ? [{ on: FieldEventType.INPUT, do: TriggerAction.UPDATE, target: "f1", state: { value: "b" } }]
        : undefined,
  });

/** Text, select, checkbox, radio and (every 40th) a field array of three rows. */
const mixed: Build = (i) => {
  if (i === 0) return text(i);
  if (i % 40 === 39) {
    return new FieldArray({
      key: `f${i}`,
      label: `List ${i}`,
      addButton: true,
      removeButton: true,
      fields: [new TextField({ key: "name", label: "Name" })],
      value: [{ name: "a" }, { name: "b" }, { name: "c" }],
    });
  }
  switch (i % 5) {
    case 1:
      return new Select({ key: `f${i}`, label: `Field ${i}`, options: abc });
    case 2:
      return new Checkbox({ key: `f${i}`, label: `Field ${i}` });
    case 3:
      return new Radio({ key: `f${i}`, label: `Field ${i}`, options: abc });
    default:
      return text(i);
  }
};

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  await fixture.whenStable();
  fixture.detectChanges();
}

const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

async function timed(work: () => Promise<void>) {
  const start = performance.now();
  await work();
  return performance.now() - start;
}

async function render(build: Build) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  inlineFieldArrayTemplate();
  const fixture = TestBed.createComponent(HostComponent);
  const ms = await timed(async () => {
    fixture.componentInstance.fields = Array.from({ length: FIELDS }, (_, i) => build(i));
    fixture.detectChanges();
    await settle(fixture);
  });
  const el = fixture.nativeElement as HTMLElement;
  if (!el.querySelector(`[name="f50"]`)) throw new Error("the form did not render");
  return { fixture, ms };
}

async function type(fixture: Awaited<ReturnType<typeof render>>["fixture"], name: string) {
  const input = (fixture.nativeElement as HTMLElement).querySelector(`input[name="${name}"]`) as HTMLInputElement;
  return timed(async () => {
    input.value = `v${Math.random()}`;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await settle(fixture);
  });
}

async function measure(build: Build) {
  const renders: number[] = [];
  const keys: number[] = [];
  const triggers: number[] = [];
  for (let run = -2; run < RUNS; run++) {
    const { fixture, ms } = await render(build);
    const key = await type(fixture, "f50");
    const trigger = await type(fixture, "f0");
    if (run >= 0) {
      renders.push(ms);
      keys.push(key);
      triggers.push(trigger);
    }
    TestBed.resetTestingModule();
  }
  return {
    "initial render (ms)": Number(median(renders).toFixed(1)),
    "one keystroke (ms)": Number(median(keys).toFixed(1)),
    "keystroke with trigger (ms)": Number(median(triggers).toFixed(1)),
  };
}

describe(`PERF-1: ${FIELDS} native fields`, () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it("measures render, one keystroke and one trigger update", async () => {
    const results = { "text fields only": await measure(text), "mixed fields": await measure(mixed) };
    console.log(`
${FIELDS} fields, median of ${RUNS} runs (jsdom, zoneless)`);
    console.table(results);
  }, 240_000);
});

// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FieldArray, FormElement, Submit, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// PERF-2: `deferRowsAfter` draws the later rows of a long array only when they scroll into view.
// jsdom has no IntersectionObserver, which `@defer (on viewport)` needs: a stand-in that never
// fires, so a deferred row stays a placeholder unless something else asks for it.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="sent = $event" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  sent: { items: { name: string }[] } | undefined;
}

const rows = (names: string[]) => names.map((name) => ({ name }));

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(deferRowsAfter: number | undefined, names: string[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  inlineFieldArrayTemplate();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [
    new FieldArray({
      key: "items",
      addButton: true,
      removeButton: true,
      deferRowsAfter,
      fields: [new TextField({ key: "name", label: "Name", required: true })],
      value: rows(names),
    }),
    new Submit({ label: "Send" }),
  ];
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    fixture,
    el,
    drawn: () => el.querySelectorAll(".preforms-array-item:not(.preforms-array-item-pending)").length,
    pending: () => el.querySelectorAll(".preforms-array-item-pending").length,
    submit: async () => {
      el.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
      await settle(fixture);
    },
  };
}

describe("FieldArray deferRowsAfter", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    (globalThis as Record<string, unknown>)["IntersectionObserver"] = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });
  afterEach(() => TestBed.resetTestingModule());

  it("draws every row when the setting is off", async () => {
    const f = await render(undefined, ["a", "b", "c", "d", "e"]);
    expect(f.drawn()).toBe(5);
    expect(f.pending()).toBe(0);
  });

  it("draws the first rows and keeps a placeholder for the rest", async () => {
    const f = await render(2, ["a", "b", "c", "d", "e"]);
    expect(f.drawn()).toBe(2);
    expect(f.pending()).toBe(3);
  });

  it("still submits the values of the rows that are not drawn", async () => {
    const f = await render(2, ["a", "b", "c", "d", "e"]);
    await f.submit();
    expect(f.fixture.componentInstance.sent?.items.map((r) => r.name)).toEqual(["a", "b", "c", "d", "e"]);
  });

  it("draws every row when a submit finds an error in a row that was not drawn", async () => {
    const f = await render(2, ["a", "b", "c", "", "e"]);
    expect(f.pending()).toBe(3);
    await f.submit();
    expect(f.fixture.componentInstance.sent).toBeUndefined();
    expect(f.pending()).toBe(0);
    expect(f.drawn()).toBe(5);
  });

  it("defers a row added past the limit", async () => {
    const f = await render(2, ["a", "b"]);
    expect(f.drawn()).toBe(2);
    f.el.querySelector<HTMLButtonElement>(".preforms-array-add")!.click();
    await settle(f.fixture);
    expect(f.drawn()).toBe(2);
    expect(f.pending()).toBe(1);
  });
});

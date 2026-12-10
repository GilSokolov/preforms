// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, signal, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { BaseTrigger, FieldArray, FormElement, FormSchema, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// Expression conditions (`{ when }`), `else` and a list of events in `on`.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [schema]="schema()" />`,
})
class HostComponent {
  @ViewChild(Preforms) preforms!: Preforms;
  schema = signal<FormSchema>(new FormSchema({ fields: [] }));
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
  fixture.componentInstance.schema.set(new FormSchema({ fields }));
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const inputs = (name: string) =>
    [...el.querySelectorAll<HTMLInputElement>(`input[name="${name}"], input[name$=".${name}"]`)];
  return {
    inputs,
    hidden: (name: string, i = 0) => inputs(name)[i]!.closest("[hidden]") !== null,
    type: async (name: string, text: string, i = 0) => {
      const input = inputs(name)[i]!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
  };
}

const hideWhen = (when: string, source: string[]): BaseTrigger =>
  ({
    on: ["init", "input"],
    source,
    do: "update",
    condition: { when },
    state: { hidden: true },
    else: { hidden: false },
  }) as BaseTrigger;

describe("expression conditions", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  it("shows and hides from one trigger that reads two fields", async () => {
    const { type, hidden } = await render([
      new TextField({ key: "a" }),
      new TextField({ key: "b" }),
      new TextField({ key: "c", triggers: [hideWhen("a === 'x' || b === 'x'", ["a", "b"])] as never }),
    ]);

    await type("a", "x");
    expect(hidden("c")).toBe(true);
    await type("a", "y");
    expect(hidden("c")).toBe(false);
    await type("b", "x");
    expect(hidden("c")).toBe(true);
  });

  it("is already right at the start, from `init`", async () => {
    const { hidden } = await render([
      new TextField({ key: "a", value: "x" }),
      new TextField({ key: "c", triggers: [hideWhen("a === 'x'", ["a"])] as never }),
    ]);

    expect(hidden("c")).toBe(true);
  });

  it("reads a disabled field", async () => {
    const { type, hidden } = await render([
      new TextField({ key: "a" }),
      new TextField({ key: "locked", value: "yes", disabled: true }),
      new TextField({ key: "c", triggers: [hideWhen("locked === 'yes' && a !== ''", ["a"])] as never }),
    ]);

    await type("a", "x");
    expect(hidden("c")).toBe(true);
  });

  it("reads the row's own fields inside an array", async () => {
    inlineFieldArrayTemplate();
    const { type, hidden } = await render([
      new FieldArray({
        key: "rows",
        fields: [
          new TextField({ key: "qty", value: "1" }),
          new TextField({
            key: "note",
            triggers: [
              { on: ["input"], do: "update", condition: { when: "qty === '0'" }, state: { hidden: true } },
            ],
          }),
        ],
        value: [{ qty: "1" }, { qty: "1" }],
      }),
    ]);

    await type("qty", "0", 1);
    await type("note", "a", 0);
    await type("note", "a", 1);

    expect([hidden("note", 0), hidden("note", 1)]).toEqual([false, true]);
  });
});

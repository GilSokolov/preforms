// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, signal, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import {
  BaseTrigger,
  FieldEventType,
  FormEventType,
  FormSchema,
  Submit,
  TextField,
  TriggerAction,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FLOW-12: form-level `schema.triggers` run.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [schema]="schema()" [debug]="true" />`,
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

async function render(triggers: BaseTrigger[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.schema.set(
    new FormSchema({
      fields: [
        new TextField({ key: "name", label: "Name" }),
        new TextField({ key: "status", label: "Status" }),
        new Submit("Go"),
      ],
      triggers,
    }),
  );
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const input = (name: string) => el.querySelector(`input[name="${name}"]`) as HTMLInputElement;
  return {
    el,
    host: fixture.componentInstance,
    input,
    type: async (name: string, text: string) => {
      input(name).value = text;
      input(name).dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    click: async () => {
      (el.querySelector("button[type=submit]") as HTMLButtonElement).click();
      await settle(fixture);
    },
    settle: () => settle(fixture),
    hidden: (name: string) => !input(name) || input(name).closest("[hidden]") !== null,
  };
}

describe("form-level triggers", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  it("runs on submit and updates a target field", async () => {
    const { input, click } = await render([
      { on: FormEventType.SUBMIT, do: TriggerAction.UPDATE, target: "status", state: { value: "sent" } } as BaseTrigger,
    ]);
    await click();
    expect(input("status").value).toBe("sent");
  });

  it("runs on reset", async () => {
    const { input, type, host } = await render([
      { on: FormEventType.RESET, do: TriggerAction.UPDATE, target: "status", state: { value: "cleared" } } as BaseTrigger,
    ]);
    await type("name", "Ann");
    host.preforms.onReset();
    await new Promise((r) => setTimeout(r, 0));
    expect(input("status").value).toBe("cleared");
  });

  it("runs on any field's event, and source narrows it", async () => {
    const { input, type } = await render([
      {
        on: FieldEventType.INPUT,
        do: TriggerAction.UPDATE,
        source: "name",
        target: "status",
        state: { value: "typed" },
      } as BaseTrigger,
    ]);
    await type("status", "x");
    expect(input("status").value).toBe("x");
    await type("name", "Ann");
    expect(input("status").value).toBe("typed");
  });

  it("honours condition and shows in the trace as a form event", async () => {
    const debug = vi.spyOn(console, "debug").mockImplementation(() => {});
    const { input, type } = await render([
      {
        on: FieldEventType.INPUT,
        do: TriggerAction.UPDATE,
        source: "name",
        target: "status",
        state: { value: "long" },
        condition: { field: "name", operator: "eq", value: "Annabel" },
      } as unknown as BaseTrigger,
    ]);
    await type("name", "Ann");
    expect(input("status").value).toBe("");
    await type("name", "Annabel");
    expect(input("status").value).toBe("long");
    expect(debug.mock.calls.flat().join("\n")).toContain("skipped: condition");
  });

  it("ignores an update with no target, with a warning", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { input, type } = await render([
      { on: FieldEventType.INPUT, do: TriggerAction.UPDATE, state: { value: "no" } } as BaseTrigger,
    ]);
    await type("name", "Ann");
    expect(input("status").value).toBe("");
    expect(warn.mock.calls.flat().join(" ")).toContain("needs a target");
  });

  it("ignores a submit that runs on submit, with a warning", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { click } = await render([{ on: FormEventType.SUBMIT, do: TriggerAction.SUBMIT } as BaseTrigger]);
    await click();
    expect(warn.mock.calls.flat().join(" ")).toContain("would loop");
  });
});

// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { PreformsDebugPanel } from "@preforms/angular/debug";
import { NATIVE_FORM_ELEMENTS } from "../native/fields";
import { FieldEventType, TextField, TriggerAction } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";

// TOOL-2: the debug panel.
@Component({
  selector: "app-host",
  imports: [Preforms, PreformsDebugPanel],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms #f [fields]="fields" [debug]="debug" /><preforms-debug [for]="f" />`,
})
class HostComponent {
  debug = true;
  fields = [
    new TextField({
      key: "name",
      label: "Name",
      required: true,
      triggers: [
        { on: FieldEventType.INPUT, do: TriggerAction.UPDATE, target: "echo", state: { value: "hi" } },
      ],
    }),
    new TextField({ key: "echo", label: "Echo" }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(debug: boolean) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  vi.spyOn(console, "debug").mockImplementation(() => {});
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.debug = debug;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    el,
    panel: () => el.querySelector(".preforms-debug") as HTMLElement,
    type: async (text: string) => {
      const input = el.querySelector('input[name="name"]') as HTMLInputElement;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    blur: async () => {
      const input = el.querySelector('input[name="name"]') as HTMLInputElement;
      input.dispatchEvent(new Event("blur", { bubbles: true }));
      await settle(fixture);
    },
    lines: () =>
      Array.from(el.querySelectorAll(".preforms-debug-trace")).map((n) => n.textContent!.trim()),
  };
}

describe("PreformsDebugPanel", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  it("shows the live value and state", async () => {
    const { panel, type } = await render(true);
    await type("Ann");
    expect(panel().querySelector(".preforms-debug-value")!.textContent).toContain('"name": "Ann"');
    expect(panel().querySelector(".preforms-debug-state")!.textContent).toContain("dirty: true");
  });

  it("lists the fields showing an error", async () => {
    const { panel, type, blur } = await render(true);
    await type("Ann");
    await type("");
    await blur();
    expect(panel().querySelectorAll(".preforms-debug-error").length).toBe(1);
    expect(panel().querySelector(".preforms-debug-error")!.textContent).toContain("name");
  });

  it("logs each trigger that ran, newest first", async () => {
    const { lines, type } = await render(true);
    await type("Ann");
    await type("Anna");
    const log = lines();
    expect(log.length).toBeGreaterThanOrEqual(2);
    expect(log[0]).toContain("input → update(echo) · ran");
  });

  it("keeps the last 50 entries", async () => {
    const { lines, type } = await render(true);
    for (let i = 0; i < 60; i++) await type(`n${i}`);
    expect(lines().length).toBe(50);
  });

  it("has an empty log when debug is off", async () => {
    const { el, panel, type, lines } = await render(false);
    await type("Ann");
    expect(lines()).toEqual([]);
    expect(panel().textContent).toContain("empty (is [debug] on?)");
    expect(el.querySelector(".preforms-debug-value")!.textContent).toContain("Ann");
  });

  it("exports the form as JSON that a model can read back", async () => {
    const written: string[] = [];
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (t: string) => void written.push(t) },
    });
    const { el, panel } = await render(true);
    (panel().querySelector(".preforms-debug-export") as HTMLButtonElement).click();
    await new Promise((r) => setTimeout(r, 0));
    const fixtureText = panel().querySelector(".preforms-debug-json")!.textContent!;
    const form = JSON.parse(fixtureText) as { key: string; component: string; required?: boolean; triggers?: unknown[] }[];
    expect(form.map((f) => f.key)).toEqual(["name", "echo"]);
    expect(form[0]).toMatchObject({ component: "input", required: true });
    expect(form[0]!.triggers).toHaveLength(1);
    expect(written).toEqual([fixtureText]);
    expect(el.querySelector(".preforms-debug-export-status")!.textContent).toContain("Copied");
  });
});

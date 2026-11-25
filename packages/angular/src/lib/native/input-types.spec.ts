// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, InputField, SubmitButton } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-10: the slider (`range`) and color pickers are plain inputs; pin what they promise.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: Record<string, unknown>[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(config: Record<string, unknown>) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [
    new InputField({ key: "f", label: "F", ...config } as any),
    new SubmitButton(),
  ];
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const input = () => el.querySelector<HTMLInputElement>("input.preforms-input")!;
  const form = () => fixture.componentInstance.preforms.form;
  return {
    el,
    host: fixture.componentInstance,
    input,
    value: () => form().getRawValue()["f"],
    output: () => el.querySelector(".preforms-range-value")?.textContent?.trim(),
    enter: async (value: string) => {
      input().value = value;
      input().dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

beforeAll(() => {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
});
afterEach(() => TestBed.resetTestingModule());

describe("native range (slider) input", () => {
  it("gives the slider its min, max and step", async () => {
    const r = await render({ type: "range", min: 10, max: 50, step: 5, value: 20 });
    expect(r.input().type).toBe("range");
    expect(r.input().getAttribute("min")).toBe("10");
    expect(r.input().getAttribute("max")).toBe("50");
    expect(r.input().getAttribute("step")).toBe("5");
  });

  it("holds a number, not a string, as it moves", async () => {
    const r = await render({ type: "range", min: 0, max: 100, value: 20 });
    await r.enter("35");
    expect(r.value()).toBe(35);
  });

  it("shows the current value next to the slider", async () => {
    const r = await render({ type: "range", min: 0, max: 100, value: 20 });
    expect(r.output()).toBe("20");
    await r.enter("35");
    expect(r.output()).toBe("35");
  });

  it("shows no value readout for other input types", async () => {
    const r = await render({ type: "text" });
    expect(r.output()).toBeUndefined();
  });

  it("submits the number", async () => {
    const r = await render({ type: "range", min: 0, max: 100, value: 20 });
    await r.enter("60");
    await r.submit();
    expect(r.host.submissions.at(-1)?.["f"]).toBe(60);
  });
});

describe("native color input", () => {
  it("renders a color picker with its initial #rrggbb value", async () => {
    const r = await render({ type: "color", value: "#336699" });
    expect(r.input().type).toBe("color");
    expect(r.input().value).toBe("#336699");
    expect(r.value()).toBe("#336699");
  });

  it("holds the picked color as a string and submits it", async () => {
    const r = await render({ type: "color", value: "#336699" });
    await r.enter("#ff0000");
    expect(r.value()).toBe("#ff0000");
    await r.submit();
    expect(r.host.submissions.at(-1)?.["f"]).toBe("#ff0000");
  });
});

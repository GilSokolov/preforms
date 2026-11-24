// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, SubmitButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: Record<string, unknown>[] = [];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

/** Renders a form given as the elements a server sent, and returns helpers. */
async function render(fields: unknown[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields as FormElement[];
  fixture.detectChanges();
  await settle(fixture);
  const el: HTMLElement = fixture.nativeElement;
  return {
    el,
    host: fixture.componentInstance,
    type: async (id: string, value: string) => {
      const input = el.querySelector<HTMLInputElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("blur"));
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
      await settle(fixture);
    },
  };
}

beforeAll(() => {
  try {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  } catch {
    // already initialised by another spec in this worker
  }
});

afterEach(() => TestBed.resetTestingModule());

const zipRule = { rule: String.raw`^\d{5}$`, message: "Five digits" };
const roundTrip = <T>(v: T): T => JSON.parse(JSON.stringify(v));

describe("a form that went through JSON", () => {
  it("applies a pattern given as a string, as a server would send it", async () => {
    const { type, submit, host } = await render([
      { component: "input", key: "zip", id: "zip", label: "Zip", pattern: [zipRule] },
      new SubmitButton({ label: "Go" }),
    ]);
    await type("zip", "abc");
    await submit();
    expect(host.submissions).toHaveLength(0);
    await type("zip", "12345");
    await submit();
    expect(host.submissions[0]["zip"]).toBe("12345");
  });

  it("behaves like the class form it came from", async () => {
    const make = () => [
      new TextField({ key: "zip", id: "zip", pattern: [[/^\d{5}$/, "Five digits"]] as never }),
      new SubmitButton({ label: "Go" }),
    ];
    const outcome = async (fields: unknown[]) => {
      const form = await render(fields);
      await form.type("zip", "abc");
      await form.submit();
      const afterBad = form.host.submissions.length;
      await form.type("zip", "12345");
      await form.submit();
      const result = { afterBad, afterGood: form.host.submissions.length };
      TestBed.resetTestingModule();
      return result;
    };
    const fromClass = await outcome(make());
    const fromJson = await outcome(roundTrip(make()));
    expect(fromClass).toEqual({ afterBad: 0, afterGood: 1 });
    expect(fromJson).toEqual(fromClass);
  });
});

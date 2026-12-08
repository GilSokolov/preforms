// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// AISAFE-4: text a model supplies is drawn as text, never as HTML. The form is JSON, as a
// model would write it, and every setting that holds visible text carries markup.
const IMG = '<img src=x onerror="window.__pwned=1">';
const SCRIPT = "<script>window.__pwned=1</script>";
const SVG = '<svg onload="window.__pwned=1"></svg>';
const text = (where: string, markup = IMG) => `${where} ${markup}`;

const form = (): FormElement[] =>
  [
    { component: "title", value: text("title", SCRIPT) },
    { component: "caption", value: text("caption") },
    { component: "list", options: [text("list item", SVG)] },
    {
      component: "input",
      key: "name",
      required: true,
      label: text("label"),
      description: text("description"),
      hint: text("hint"),
      placeholder: text("placeholder"),
      pattern: [{ rule: "^x$", message: text("pattern message") }],
    },
    { component: "textarea", key: "bio", label: text("bio"), required: true },
    {
      component: "select",
      key: "plan",
      label: text("plan"),
      options: [{ value: "a", label: text("option", SVG) }],
    },
    {
      component: "radio",
      key: "size",
      label: "Size",
      options: [{ value: "s", label: text("radio option"), description: text("radio description") }],
    },
    { component: "checkbox", key: "agree", label: text("checkbox"), required: true },
    { component: "link", label: text("link"), href: "https://example.com" },
    {
      component: "fieldset",
      label: text("fieldset", SCRIPT),
      fields: [{ component: "input", key: "inner", label: text("inner") }],
    },
    {
      component: "array",
      key: "rows",
      label: text("array"),
      fields: [{ component: "input", key: "cell", label: text("cell") }],
    },
    { component: "button", type: "submit", label: text("button") },
  ] as unknown as FormElement[];

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = form();
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

describe("text a model supplies", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
    delete (window as unknown as Record<string, unknown>)["__pwned"];
  });

  it("is rendered as text, with no element built from it", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await settle(fixture);
    const el = fixture.nativeElement as HTMLElement;

    // Show the error messages too: touch every required field, then submit.
    el.querySelectorAll("input, textarea").forEach((n) => n.dispatchEvent(new Event("blur", { bubbles: true })));
    (el.querySelector('input[name="name"]') as HTMLInputElement).value = "nope";
    el.querySelector('input[name="name"]')!.dispatchEvent(new Event("input", { bubbles: true }));
    el.querySelector("form")!.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await settle(fixture);

    expect(el.querySelectorAll("img, script, svg, iframe, object, embed")).toHaveLength(0);
    expect(el.querySelectorAll("[onerror], [onload], [onclick]")).toHaveLength(0);
    expect((window as unknown as Record<string, unknown>)["__pwned"]).toBeUndefined();

    const shown = el.textContent!;
    for (const where of ["title", "caption", "list item", "label", "description", "hint", "bio", "plan", "option", "radio option", "checkbox", "link", "fieldset", "inner", "array", "button"]) {
      expect(shown, where).toContain(`${where} <`);
    }
    expect(shown).toContain("pattern message <img");
    expect(el.querySelector('input[name="name"]')!.getAttribute("placeholder")).toContain("<img");
  });
});

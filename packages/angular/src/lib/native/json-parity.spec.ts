// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { CheckboxGroup, Email, FormElement, Select, Submit, TextField, Toggle } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// AIJSON-7: a form written by hand as JSON renders and behaves like the class-built form it
// describes. The JSON below is written the way a person or a model would: no ids, labels,
// option labels or checkbox members.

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

/** The DOM without what differs between two renders of the same form (generated ids, Angular scoping). */
const stable = (html: string) =>
  html
    .replace(/\s_ng(content|host)-[\w-]+=""/g, "")
    .replace(/<!--[^>]*-->/g, "")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g, "#")
    // A field with no key gets `<component>-<uuid>` from a class and `<component>-<n>` from normalizeForm.
    .replace(/(data-field-id="[a-z-]+)-\d+"/g, '$1-#"');

async function run(fields: unknown[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields as FormElement[];
  fixture.detectChanges();
  await settle(fixture);
  const el: HTMLElement = fixture.nativeElement;
  const dom = stable(el.innerHTML);

  const set = async (selector: string, value: string) => {
    const input = el.querySelector<HTMLInputElement | HTMLSelectElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event(input.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    input.dispatchEvent(new Event("blur"));
    await settle(fixture);
  };
  const submit = async () => {
    el.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(fixture);
  };

  await submit();
  const afterEmpty = fixture.componentInstance.submissions.length;
  await set("#email", "ann@example.com");
  await set("#color", "blue");
  el.querySelector<HTMLInputElement>('input[type="checkbox"]')!.click();
  el.querySelector<HTMLInputElement>('input[role="switch"]')!.click();
  await settle(fixture);
  await submit();
  const result = { dom, afterEmpty, submissions: fixture.componentInstance.submissions };
  TestBed.resetTestingModule();
  return result;
}

const fromClasses = () => [
  new Email({ key: "email", required: true }),
  new Select({ key: "color", options: ["red", "blue"] }),
  new CheckboxGroup("interests", ["music", "sports"]),
  new TextField({ key: "nick_name" }),
  new Toggle({ key: "dark_mode" }),
  new Submit({ label: "Go" }),
];

const fromJson = () => [
  { component: "input", type: "email", key: "email", required: true },
  { component: "select", key: "color", options: ["red", "blue"] },
  { component: "checkbox-group", key: "interests", options: ["music", "sports"] },
  { component: "input", type: "text", key: "nick_name" },
  { component: "toggle", key: "dark_mode" },
  { component: "button", type: "submit", label: "Go" },
];

describe("hand-written JSON renders like the class-built form", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("produces the same DOM and the same submission", async () => {
    const built = await run(fromClasses());
    const json = await run(fromJson());

    expect(built.afterEmpty).toBe(0);
    expect(built.submissions).toHaveLength(1);
    expect(built.submissions[0]).toMatchObject({ dark_mode: true });
    expect(json.afterEmpty).toBe(built.afterEmpty);
    expect(json.submissions).toEqual(built.submissions);
    expect(json.dom).toBe(built.dom);
  });
});

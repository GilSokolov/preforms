// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, normalizeForm } from "@preforms/ts";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// docs/cookbook-json.md holds the cookbook recipes as plain JSON, for pasting into prompts.
// `@preforms/ts` checks them against the schema; this renders them as a server's form would
// be, and runs two of them.
const page = readFileSync(
  resolve(__dirname, "../../../../../docs/cookbook-json.md"),
  "utf-8",
).replace(/\r\n/g, "\n");
const recipes = new Map(
  [
    ...page.matchAll(/<!-- recipe: ([\w-]+) -->\n```json\n([\s\S]*?)\n```/g),
  ].map((m) => [m[1]!, JSON.parse(m[2]!) as FormElement[]]),
);

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms
    [fields]="fields"
    (submittedData)="submissions.push($event)"
  />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: Record<string, unknown>[] = [];
}

async function settle(fixture: {
  detectChanges(): void;
  whenStable(): Promise<unknown>;
}) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(name: string) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection()],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  // As the page says: run the JSON through `normalizeForm` (it fills `name`, `id` and `label`).
  fixture.componentInstance.fields = normalizeForm(
    JSON.parse(JSON.stringify(recipes.get(name))),
  );
  fixture.detectChanges();
  await settle(fixture);
  const el: HTMLElement = fixture.nativeElement;
  const control = (name: string) =>
    el.querySelector<HTMLInputElement | HTMLSelectElement>(
      `input[id="${name}"], select[id="${name}"], select[name="${name}"], input[name="${name}"]`,
    );
  return {
    el,
    host: fixture.componentInstance,
    control,
    hidden: (name: string) =>
      !control(name) || control(name)!.closest("[hidden]") !== null,
    type: async (name: string, value: string) => {
      const input = control(name)!;
      input.value = value;
      input.dispatchEvent(
        new Event(input instanceof HTMLSelectElement ? "change" : "input", {
          bubbles: true,
        }),
      );
      input.dispatchEvent(new Event("blur"));
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector("form")!.dispatchEvent(
        new Event("submit", { cancelable: true }),
      );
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

describe("docs/cookbook-json.md", () => {
  it.each([...recipes.keys()])("renders recipe %s", async (name) => {
    const { el } = await render(name);
    expect(el.textContent).not.toContain("Unknown field type");
    // Every field that shows a label and starts visible puts that label on the page.
    for (const field of recipes.get(name)!) {
      const { label, hidden } = field as { label?: string; hidden?: boolean };
      if (label && !hidden)
        expect(el.textContent, `label "${label}"`).toContain(label);
    }
  });

  it("login: sends the values only when the form is valid", async () => {
    const { type, submit, host } = await render("login");
    await type("email", "ada@example.com");
    await type("password", "short");
    await submit();
    expect(host.submissions).toHaveLength(0);
    await type("password", "long enough");
    await submit();
    expect(host.submissions).toEqual([
      { email: "ada@example.com", password: "long enough" },
    ]);
  });

  it("show-hide: the company field follows the account type", async () => {
    const { type, hidden } = await render("show-hide");
    expect(hidden("company")).toBe(true);
    await type("type", "business");
    expect(hidden("company")).toBe(false);
    await type("type", "personal");
    expect(hidden("company")).toBe(true);
  });
});

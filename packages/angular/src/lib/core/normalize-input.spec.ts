// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { NATIVE_FORM_ELEMENTS } from "../native/fields";
import { TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";

// AIJSON-2: hand-written JSON renders like the class-built form, with no client step.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [schema]="schema" />`,
})
class HostComponent {
  fields: any;
  schema: any;
}

async function render(setup: (h: HostComponent) => void) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  setup(fixture.componentInstance);
  fixture.detectChanges();
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
  return fixture.nativeElement as HTMLElement;
}

describe("<preforms> normalizes its input", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  const json = [
    { component: "input", type: "text", key: "firstName" },
    { component: "select", key: "color", options: ["red", "blue"] },
  ];

  it("fills id, label and options for `fields`", async () => {
    const el = await render((h) => (h.fields = json));
    expect(el.querySelector("#firstName")).not.toBeNull();
    expect(el.textContent).toContain("First Name");
    const options = Array.from(el.querySelectorAll("option")).map((o) => [o.value, o.textContent?.trim()]);
    expect(options).toEqual(expect.arrayContaining([["red", "Red"], ["blue", "Blue"]]));
    expect(el.innerHTML).not.toContain(`value="undefined"`);
  });

  it("does the same for `schema`", async () => {
    const el = await render((h) => (h.schema = { fields: json }));
    expect(el.querySelector("#firstName")).not.toBeNull();
    expect(Array.from(el.querySelectorAll("option")).map((o) => o.value)).toEqual(
      expect.arrayContaining(["red", "blue"]),
    );
  });

  it("still renders class-built fields", async () => {
    const el = await render((h) => (h.fields = [new TextField({ key: "a", label: "Alpha" })]));
    expect(el.textContent).toContain("Alpha");
    expect(el.querySelector("#a")).not.toBeNull();
  });
});

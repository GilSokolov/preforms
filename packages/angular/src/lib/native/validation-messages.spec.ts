// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms, providePreformsValidationMessages } from "@preforms/angular/core";
import { Submit, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// I18N-1: apps can replace the built-in validation messages per key.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" errorSummary />`,
})
class HostComponent {
  fields = [
    new TextField({ key: "name", label: "Name", required: true }),
    new TextField({ key: "code", label: "Code", minLength: 5, value: "abc" }),
    new Submit({ label: "Send" }),
  ];
}

async function render(providers: unknown[] = []) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), ...(providers as never[])],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
  const el = fixture.nativeElement as HTMLElement;
  el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
  return {
    inline: () =>
      Array.from(el.querySelectorAll(".preforms-field-error")).map((e) => e.textContent?.trim()),
    summary: () =>
      Array.from(el.querySelectorAll(".preforms-error-summary a")).map((e) => e.textContent?.trim()),
  };
}

describe("providePreformsValidationMessages", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("keeps the English defaults without the provider", async () => {
    const { inline } = await render();
    expect(inline()).toEqual(
      expect.arrayContaining(["Name is required", "Code must be at least 5 characters"]),
    );
  });

  it("replaces the listed keys and keeps the others, inline and in the summary", async () => {
    const { inline, summary } = await render([
      providePreformsValidationMessages({ required: () => "ist erforderlich" }),
    ]);
    expect(inline()).toEqual(
      expect.arrayContaining(["Name ist erforderlich", "Code must be at least 5 characters"]),
    );
    expect(summary()).toContain("Name ist erforderlich");
  });

  it("gives the override the field, so it can read its settings", async () => {
    const { inline } = await render([
      providePreformsValidationMessages({ minlength: (f) => `needs ${f.minLength}+ characters` }),
    ]);
    expect(inline()).toContain("Code needs 5+ characters");
  });
});

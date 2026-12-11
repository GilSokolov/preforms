// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, Textarea } from "@preforms/ts";
import { beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [
    new Textarea({ key: "notes", label: "", aria: { "aria-label": "Notes" } }),
  ];
}

describe("native textarea aria", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised
    }
  });

  it("puts the field's aria attributes on the textarea", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);

    for (let i = 0; i < 3; i++) {
      fixture.detectChanges();
      await new Promise((r) => setTimeout(r, 0));
      await fixture.whenStable();
    }

    const textarea = (fixture.nativeElement as HTMLElement).querySelector("textarea")!;
    expect(textarea.getAttribute("aria-label")).toBe("Notes");
  });
});

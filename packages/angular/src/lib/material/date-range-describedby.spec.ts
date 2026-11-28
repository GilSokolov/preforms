// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { provideNativeDateAdapter } from "@angular/material/core";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { DateRange } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS } from "./fields";

// Angular Material 20 has no `aria-describedby` input on `mat-date-range-input`, so it is bound
// as an attribute; the form field must keep it when it adds the hint.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [MATERIAL_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = [new DateRange({ key: "stay", label: "Stay", description: "Pick two days", hint: "Max a week" } as never)];
}

describe("Material date range description", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("describes the control with the description and the hint", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideNativeDateAdapter()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    for (let i = 0; i < 4; i++) {
      await new Promise((r) => setTimeout(r, 0));
      await fixture.whenStable();
      fixture.detectChanges();
    }
    const el = fixture.nativeElement as HTMLElement;
    const description = el.querySelector(".preforms-field-description")!;
    const hint = el.querySelector("mat-hint")!;
    const ids = el.querySelector("mat-date-range-input")!.getAttribute("aria-describedby")?.split(" ") ?? [];
    expect(ids).toContain(description.id);
    expect(ids).toContain(hint.id);
  });
});

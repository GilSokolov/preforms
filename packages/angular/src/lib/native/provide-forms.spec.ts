// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, PREFORMS_ICON_VIEW } from "@preforms/angular/core";
import { TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS, provideNativeForms, IconViewComponent } from "./fields";

// API-2: one call instead of listing NATIVE_FORM_ELEMENTS by hand. Components register
// themselves in a process-wide registry when their module is imported, so this file
// imports only the native renderer.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [provideNativeForms()],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = [new TextField({ key: "name", label: "Name" })];
}

describe("provideNativeForms", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("returns the native elements", () => {
    expect(provideNativeForms()[0]).toEqual(NATIVE_FORM_ELEMENTS);
    expect(provideNativeForms()).toContainEqual({ provide: PREFORMS_ICON_VIEW, useValue: IconViewComponent });
  });

  it("is enough to render a native field", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    for (let i = 0; i < 3; i++) {
      await new Promise((r) => setTimeout(r, 0));
      await fixture.whenStable();
      fixture.detectChanges();
    }
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('input[name="name"]')).toBeTruthy();
    expect(el.querySelector("mat-form-field")).toBeNull();
  });
});

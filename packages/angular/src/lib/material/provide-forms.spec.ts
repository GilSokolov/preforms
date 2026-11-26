// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, PREFORMS_ICON_VIEW } from "@preforms/angular/core";
import { TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS, provideMaterialForms, MatIconViewComponent } from "./fields";

// API-2: one call instead of listing MATERIAL_FORM_ELEMENTS by hand. Components register
// themselves in a process-wide registry when their module is imported, so this file
// imports only the Material renderer.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [provideMaterialForms()],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = [new TextField({ key: "name", label: "Name" })];
}

describe("provideMaterialForms", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("returns the Material elements", () => {
    expect(provideMaterialForms()[0]).toEqual(MATERIAL_FORM_ELEMENTS);
    expect(provideMaterialForms()).toContainEqual({ provide: PREFORMS_ICON_VIEW, useValue: MatIconViewComponent });
  });

  it("is enough to render a Material field", async () => {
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

    expect(el.querySelector("mat-form-field")).toBeTruthy();
  });
});

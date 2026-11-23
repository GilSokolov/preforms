// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// INTEROP-2: the page that hosts `<preforms>` cannot inject its FormService, so `touchAll()`
// and `fieldState()` are also on the `Preforms` handle (as `setErrors` is).
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  fields = [
    new TextField({ key: "name", label: "Name", required: true }),
    new TextField({ key: "email", label: "Email", required: true }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render() {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    form: fixture.componentInstance.form,
    errors: () => el.querySelectorAll(".preforms-field-error:not(:empty)").length,
    settle: () => settle(fixture),
  };
}

describe("<preforms> handle: touchAll and fieldState", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("touchAll shows every error and flips state.touched", async () => {
    const f = await render();
    expect(f.errors()).toBe(0);
    expect(f.form.state.touched()).toBe(false);
    f.form.touchAll();
    await f.settle();
    expect(f.errors()).toBe(2);
    expect(f.form.state.touched()).toBe(true);
  });

  it("fieldState reads a field by name", async () => {
    const f = await render();
    expect(f.form.fieldState("email")).toMatchObject({
      name: "email",
      valid: false,
      touched: false,
      errors: { required: true },
    });
  });

  it("fieldState is undefined for an unknown field", async () => {
    expect((await render()).form.fieldState("nope")).toBeUndefined();
  });
});

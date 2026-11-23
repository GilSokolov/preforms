// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { SubmitButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// INTEROP-2: `FormService.touchAll()` is the public "mark every field touched", so an app
// can show all errors without submitting (a wizard step, a "check my form" button).
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="sent.push($event)" />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  sent: unknown[] = [];
  fields = [
    new TextField({ key: "name", label: "Name", required: true }),
    new TextField({ key: "email", label: "Email", required: true }),
    new SubmitButton({ label: "Send" }),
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
  const host = fixture.componentInstance;
  const el = fixture.nativeElement as HTMLElement;
  return {
    host,
    errors: () => el.querySelectorAll(".preforms-field-error:not(:empty)").length,
    touchAll: async () => {
      (host.form as any).formService.touchAll();
      await settle(fixture);
    },
  };
}

describe("FormService.touchAll", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("shows every field's error without a submit", async () => {
    const f = await render();
    expect(f.errors()).toBe(0);
    await f.touchAll();
    expect(f.errors()).toBe(2);
  });

  it("does not submit, and does not make the form dirty", async () => {
    const f = await render();
    await f.touchAll();
    expect(f.host.sent).toHaveLength(0);
    expect(f.host.form.dirty).toBe(false);
  });
});

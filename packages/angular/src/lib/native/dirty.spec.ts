// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { ResetButton, SubmitButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// UX-8a: `Preforms.dirty` answers "has this form unsaved changes?".
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [value]="value" />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  value: unknown = undefined;
  fields = [
    new TextField({ key: "name", label: "Name", required: true }),
    new SubmitButton({ label: "Send" }),
    new ResetButton({ label: "Reset" }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(value?: unknown) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.value = value;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const act = async (fn: () => void) => {
    fn();
    await settle(fixture);
  };
  return {
    dirty: () => fixture.componentInstance.form.dirty,
    type: (text: string) =>
      act(() => {
        const input = el.querySelector<HTMLInputElement>('input[name="name"]')!;
        input.value = text;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }),
    click: (sel: string) => act(() => el.querySelector<HTMLElement>(sel)!.click()),
    setValue: (v: unknown) =>
      act(() => {
        fixture.componentInstance.value = v;
        fixture.changeDetectorRef.markForCheck();
        fixture.detectChanges();
      }),
  };
}

describe("<preforms>.dirty", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("is false on a fresh form", async () => {
    expect((await render()).dirty()).toBe(false);
  });

  it("is false when [value] fills the form", async () => {
    expect((await render({ name: "Ada" })).dirty()).toBe(false);
  });

  it("is true once the user changes a value", async () => {
    const f = await render();
    await f.type("a");
    expect(f.dirty()).toBe(true);
  });

  it("is false again after a reset", async () => {
    const f = await render();
    await f.type("a");
    await f.click('button[type="reset"]');
    expect(f.dirty()).toBe(false);
  });

  it("is false after a successful submit", async () => {
    const f = await render();
    await f.type("a");
    await f.click('button[type="submit"]');
    expect(f.dirty()).toBe(false);
  });

  it("stays true after a submit that failed validation", async () => {
    const f = await render({ name: "Ada" });
    await f.type("x");
    await f.type("");
    await f.click('button[type="submit"]');
    expect(f.dirty()).toBe(true);
  });

  it("is false when a new [value] replaces the edited form", async () => {
    const f = await render();
    await f.type("a");
    await f.setValue({ name: "Grace" });
    expect(f.dirty()).toBe(false);
  });
});

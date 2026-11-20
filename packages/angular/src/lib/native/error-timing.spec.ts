// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { ErrorTiming, Preforms } from "@preforms/angular/core";
import { ResetButton, SubmitButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// UX-1: when a field starts showing its error.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [errorTiming]="timing" />`,
})
class HostComponent {
  timing: ErrorTiming = "touched";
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

async function render(timing: ErrorTiming) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.timing = timing;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const input = () => el.querySelector<HTMLInputElement>('input[name="name"]')!;
  const act = async (fn: () => void) => {
    fn();
    await settle(fixture);
  };
  return {
    input,
    error: () => el.querySelector(".preforms-field-error")?.textContent?.trim() ?? "",
    invalid: () => input().getAttribute("aria-invalid"),
    type: (text: string) =>
      act(() => {
        input().value = text;
        input().dispatchEvent(new Event("input", { bubbles: true }));
      }),
    blur: () => act(() => input().dispatchEvent(new Event("blur"))),
    click: (sel: string) => act(() => el.querySelector<HTMLElement>(sel)!.click()),
  };
}

describe("<preforms errorTiming>", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("touched (default): shows after blur, not while typing", async () => {
    const f = await render("touched");
    await f.type("a");
    await f.type("");
    expect(f.error()).toBe("");
    await f.blur();
    expect(f.error()).not.toBe("");
    expect(f.invalid()).toBe("true");
  });

  it("dirty: shows as soon as the value changes, not on blur alone", async () => {
    const f = await render("dirty");
    await f.blur();
    expect(f.error()).toBe("");
    expect(f.invalid()).toBeNull();
    await f.type("a");
    await f.type("");
    expect(f.error()).not.toBe("");
  });

  it("submit: stays quiet through typing and blur until a submit", async () => {
    const f = await render("submit");
    await f.type("a");
    await f.type("");
    await f.blur();
    expect(f.error()).toBe("");
    expect(f.invalid()).toBeNull();
    await f.click('button[type="submit"]');
    expect(f.error()).not.toBe("");
    expect(f.invalid()).toBe("true");
  });

  it("submit: reset hides the errors again", async () => {
    const f = await render("submit");
    await f.click('button[type="submit"]');
    expect(f.error()).not.toBe("");
    await f.click('button[type="reset"]');
    expect(f.error()).toBe("");
  });
});

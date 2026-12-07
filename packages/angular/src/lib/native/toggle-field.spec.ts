// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, Submit, Toggle } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// `Toggle` renders under the native provider as a checkbox with the switch role.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="sent = $event" />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  fields: FormElement[] = [];
  sent: unknown;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(toggle: Toggle) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [toggle, new Submit({ label: "Send" })];
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    el,
    host: fixture.componentInstance,
    input: () => el.querySelector<HTMLInputElement>('input[type="checkbox"]')!,
    settle: () => settle(fixture),
    submit: async () => {
      el.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
      await settle(fixture);
    },
  };
}

describe("native toggle", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders a checkbox with the switch role, with its label, description and hint", async () => {
    const f = await render(
      new Toggle({ key: "dark", label: "Dark mode", description: "Easier at night", hint: "Saved per device" }),
    );
    const input = f.input();
    expect(input).not.toBeNull();
    expect(input.getAttribute("role")).toBe("switch");
    expect(input.closest("label")!.textContent).toContain("Dark mode");
    expect(input.closest("label")!.textContent).toContain("Easier at night");
    const hint = f.el.querySelector(".preforms-field-hint")!;
    expect(hint.textContent!.trim()).toBe("Saved per device");
    expect(input.getAttribute("aria-describedby")).toContain(hint.id);
  });

  it("holds a boolean: checked from the value, and clicking flips the submitted value", async () => {
    const f = await render(new Toggle({ key: "dark", label: "Dark mode", value: true }));
    expect(f.input().checked).toBe(true);

    f.input().click();
    await f.settle();
    expect(f.host.form.form.get("dark")!.value).toBe(false);

    await f.submit();
    expect(f.host.sent).toEqual({ dark: false });
  });

  it("is disabled when the field is", async () => {
    const f = await render(new Toggle({ key: "dark", label: "Dark mode", disabled: true }));
    expect(f.input().disabled).toBe(true);
  });

  it("cancels the click when read-only, and says so to assistive tech", async () => {
    const f = await render(new Toggle({ key: "dark", label: "Dark mode", readonly: true }));
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    f.input().dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    expect(f.input().getAttribute("aria-readonly")).toBe("true");
  });

  it("shows an error for a required toggle with no value, and marks the input invalid", async () => {
    const f = await render(new Toggle({ key: "dark", label: "Dark mode", required: true, value: undefined }));
    await f.submit();
    const error = f.el.querySelector(".preforms-field-error");
    expect(error).not.toBeNull();
    expect(f.input().getAttribute("aria-invalid")).toBe("true");
    expect(f.input().getAttribute("aria-describedby")).toContain(error!.id);
  });
});

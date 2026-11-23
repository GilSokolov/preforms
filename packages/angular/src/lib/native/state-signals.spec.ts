// @vitest-environment jsdom
import { Component, computed, provideZonelessChangeDetection, ViewChild } from "@angular/core";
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

// SIG-1: `Preforms.state` exposes the form's state as read-only signals.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms #f="preforms" [fields]="fields" /><p id="flag">{{ f.state.dirty() }}</p>`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms<{ name: string }>;
  fields: unknown[] = [
    new TextField({ key: "name", label: "Name", required: true }),
    new SubmitButton({ label: "Send" }),
    new ResetButton({ label: "Reset" }),
  ];
  // Built lazily: the form exists only after the first render.
  summary = computed(() => {
    const s = this.form.state;
    return `${s.value().name ?? ""}|${s.valid()}`;
  });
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
  const act = async (fn: () => void) => {
    fn();
    await settle(fixture);
  };
  const input = () => el.querySelector<HTMLInputElement>('input[name="name"]')!;
  return {
    el,
    host: fixture.componentInstance,
    state: () => fixture.componentInstance.form.state,
    type: (text: string) =>
      act(() => {
        input().value = text;
        input().dispatchEvent(new Event("input", { bubbles: true }));
      }),
    blur: () => act(() => input().dispatchEvent(new Event("blur", { bubbles: true }))),
    click: (sel: string) => act(() => el.querySelector<HTMLElement>(sel)!.click()),
    setFields: (fields: unknown[]) =>
      act(() => {
        fixture.componentInstance.fields = fields;
        fixture.changeDetectorRef.markForCheck();
        fixture.detectChanges();
      }),
  };
}

describe("<preforms>.state", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("starts pristine, untouched, invalid (required) and not pending", async () => {
    const s = (await render()).state();
    expect(s.dirty()).toBe(false);
    expect(s.touched()).toBe(false);
    expect(s.pending()).toBe(false);
    expect(s.valid()).toBe(false);
    expect(s.value()).toEqual({ name: null });
  });

  it("follows the value, validity and dirty as the user types", async () => {
    const f = await render();
    await f.type("Ada");
    expect(f.state().value()).toEqual({ name: "Ada" });
    expect(f.state().valid()).toBe(true);
    expect(f.state().dirty()).toBe(true);
  });

  it("turns touched when a field is left", async () => {
    const f = await render();
    await f.blur();
    expect(f.state().touched()).toBe(true);
  });

  it("turns dirty off again after a reset", async () => {
    const f = await render();
    await f.type("a");
    await f.click('button[type="reset"]');
    expect(f.state().dirty()).toBe(false);
    expect(f.state().value()).toEqual({ name: null });
  });

  it("is reachable through a #f=\"preforms\" template ref and updates the view", async () => {
    const f = await render();
    const flag = () => f.el.querySelector("#flag")!.textContent;
    expect(flag()).toBe("false");
    await f.type("a");
    expect(flag()).toBe("true");
  });

  it("re-runs a computed() that reads it", async () => {
    const f = await render();
    expect(f.host.summary()).toBe("|false");
    await f.type("Ada");
    expect(f.host.summary()).toBe("Ada|true");
  });

  it("follows the form when the fields change and it is rebuilt", async () => {
    const f = await render();
    await f.type("a");
    await f.setFields([new TextField({ key: "city", label: "City" })]);
    expect(f.state().dirty()).toBe(false);
    expect(f.state().valid()).toBe(true);
    expect(f.state().value()).toEqual({ city: null });
  });
});

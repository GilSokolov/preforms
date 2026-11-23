// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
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

// UX-8d: `warnOnUnload` asks before the tab closes or reloads, only while dirty.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [warnOnUnload]="warn" />`,
})
class HostComponent {
  warn = true;
  fields = [
    new TextField({ key: "name", label: "Name" }),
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

async function render(warn = true) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.warn = warn;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    fixture,
    /** True when the page would ask before unloading. */
    asks: () => {
      const e = new Event("beforeunload", { cancelable: true });
      window.dispatchEvent(e);
      return e.defaultPrevented;
    },
    type: async (text: string) => {
      const input = el.querySelector<HTMLInputElement>('input[name="name"]')!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    click: async (sel: string) => {
      el.querySelector<HTMLElement>(sel)!.click();
      await settle(fixture);
    },
  };
}

describe("<preforms warnOnUnload>", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("does not ask while the form is clean", async () => {
    expect((await render()).asks()).toBe(false);
  });

  it("asks once the form is dirty", async () => {
    const f = await render();
    await f.type("a");
    expect(f.asks()).toBe(true);
  });

  it("stops asking after a reset or a submit", async () => {
    const f = await render();
    await f.type("a");
    await f.click('button[type="reset"]');
    expect(f.asks()).toBe(false);
    await f.type("b");
    await f.click('button[type="submit"]');
    expect(f.asks()).toBe(false);
  });

  it("never asks when it is off (the default)", async () => {
    const f = await render(false);
    await f.type("a");
    expect(f.asks()).toBe(false);
  });

  it("removes the handler when the form is destroyed", async () => {
    const f = await render();
    await f.type("a");
    f.fixture.destroy();
    const e = new Event("beforeunload", { cancelable: true });
    window.dispatchEvent(e);
    expect(e.defaultPrevented).toBe(false);
  });
});

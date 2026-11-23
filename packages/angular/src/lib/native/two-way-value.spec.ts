// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, signal, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { ResetButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// SIG-6: `[(value)]` keeps a signal in step with the form.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [(value)]="data" />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  // A signal as the two-way target, the case the roadmap asks for.
  data = signal<unknown>({ name: "Ada" });
  fields = [
    new TextField({ key: "name", label: "Name" }),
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
  return {
    host: fixture.componentInstance,
    input: () => el.querySelector<HTMLInputElement>('input[name="name"]')!,
    type: (text: string) =>
      act(() => {
        const i = el.querySelector<HTMLInputElement>('input[name="name"]')!;
        i.value = text;
        i.dispatchEvent(new Event("input", { bubbles: true }));
      }),
    click: (sel: string) => act(() => el.querySelector<HTMLElement>(sel)!.click()),
    setData: (v: unknown) => act(() => fixture.componentInstance.data.set(v)),
  };
}

describe("<preforms [(value)]>", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("fills the form from the signal and does not write back on load", async () => {
    const f = await render();
    expect(f.input().value).toBe("Ada");
    expect(f.host.data()).toEqual({ name: "Ada" });
    expect(f.host.form.dirty).toBe(false);
  });

  it("writes every edit into the signal, and the echo does not reset the form", async () => {
    const f = await render();
    await f.type("Grace");
    expect(f.host.data()).toEqual({ name: "Grace" });
    expect(f.host.form.dirty).toBe(true);
    await f.type("Grace H");
    expect(f.host.data()).toEqual({ name: "Grace H" });
    expect(f.host.form.dirty).toBe(true);
  });

  it("replaces the form when the signal is set to something else", async () => {
    const f = await render();
    await f.type("x");
    await f.setData({ name: "Linus" });
    expect(f.input().value).toBe("Linus");
    expect(f.host.form.dirty).toBe(false);
  });

  it("follows a reset", async () => {
    const f = await render();
    await f.type("x");
    await f.click('button[type="reset"]');
    expect(f.host.data()).toEqual({ name: "Ada" });
  });
});

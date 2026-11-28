// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, type Provider } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { PREFORMS_DEBUG, Preforms } from "@preforms/angular/core";
import { FieldEventType, TextField, TriggerAction } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [debug]="debug" />`,
})
class HostComponent {
  debug: boolean | undefined;
  fields = [
    new TextField({
      key: "country",
      label: "Country",
      triggers: [{ id: "clear", on: FieldEventType.INPUT, do: TriggerAction.RESET }],
    }),
  ];
}

async function typeInto(debug: boolean | undefined, extra: Provider[] = []) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), ...extra] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.debug = debug;
  fixture.detectChanges();
  await fixture.whenStable();
  const input = fixture.nativeElement.querySelector("input") as HTMLInputElement;
  input.value = "fr";
  input.dispatchEvent(new Event("input", { bubbles: true }));
  fixture.detectChanges();
}

describe("trigger tracing", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  const traced = (spy: ReturnType<typeof vi.spyOn>) =>
    spy.mock.calls.map((c) => String(c[0])).filter((m) => m.startsWith("[preforms]"));

  it("logs nothing by default", async () => {
    const spy = vi.spyOn(console, "debug").mockImplementation(() => undefined);
    await typeInto(undefined);
    expect(traced(spy)).toEqual([]);
  });

  it("logs a trigger when [debug] is on", async () => {
    const spy = vi.spyOn(console, "debug").mockImplementation(() => undefined);
    await typeInto(true);
    expect(traced(spy).some((m) => m.includes("input → clear: reset · ran"))).toBe(true);
  });

  it("follows PREFORMS_DEBUG, which [debug]=false overrides", async () => {
    const spy = vi.spyOn(console, "debug").mockImplementation(() => undefined);
    await typeInto(undefined, [{ provide: PREFORMS_DEBUG, useValue: true }]);
    expect(traced(spy).length).toBeGreaterThan(0);
    spy.mockClear();
    TestBed.resetTestingModule();
    await typeInto(false, [{ provide: PREFORMS_DEBUG, useValue: true }]);
    expect(traced(spy)).toEqual([]);
  });
});

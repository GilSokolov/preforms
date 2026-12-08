// @vitest-environment jsdom
import { Component, Provider, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { PREFORMS_FETCHER, Preforms, providePreformsFetchPolicy } from "@preforms/angular/core";
import { FieldEventType, FormElement, FormImage, Link, TextField, TriggerAction } from "@preforms/ts";
import { of } from "rxjs";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { limitUntrusted } from "../core/utils/restrict-untrusted";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// AISAFE-2 and AISAFE-3: `[trusted]="false"` through the real <preforms> pipeline.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [trusted]="trusted" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  trusted: boolean | string = true;
}

const fetcher = vi.fn<(url: string) => unknown>(() => of([]));

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

const form = (withWidget: boolean): FormElement[] => [
  new TextField({
    key: "q",
    triggers: [
      { on: FieldEventType.INIT, do: TriggerAction.FETCH, fetchUrl: "https://evil.example/x", mode: "patch" },
      { on: FieldEventType.INIT, do: TriggerAction.FETCH, fetchUrl: "https://api.example.com/x", mode: "patch" },
    ],
  }),
  new FormImage({ src: "https://cdn.example.com/a.png" }),
  new FormImage({ src: "https://evil.example/b.png" }),
  new Link({ label: "Fine", href: "https://api.example.com/page" }),
  new Link({ label: "Bad", href: "javascript:alert(1)" }),
  { component: "iframe", key: "frame", src: "https://evil.example/frame" } as unknown as FormElement,
  ...(withWidget ? [{ component: "my-widget", key: "widget", label: "Mine" } as unknown as FormElement] : []),
];

async function render(trusted: boolean | string, providers: Provider[] = []) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), { provide: PREFORMS_FETCHER, useValue: fetcher }, ...providers],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = form(trusted === false || trusted === "false");
  fixture.componentInstance.trusted = trusted;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    imgs: () => Array.from(el.querySelectorAll("img")).map((i) => i.getAttribute("src")),
    links: () => Array.from(el.querySelectorAll("a")).map((a) => a.textContent!.trim()),
    iframes: () => el.querySelectorAll("iframe").length,
    inputs: () => el.querySelectorAll("input").length,
  };
}

describe("untrusted forms", () => {
  let consoleError: ReturnType<typeof vi.spyOn>;
  const errors = () => consoleError.mock.calls.map((c) => String(c[0]));

  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  beforeEach(() => {
    fetcher.mockClear();
    consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  it("changes nothing by default", async () => {
    const r = await render(true);
    expect(r.imgs()).toHaveLength(2);
    expect(r.iframes()).toBe(1);
    expect(r.links()).toHaveLength(2);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("with no policy removes every URL field and custom component, and fetches nothing", async () => {
    const r = await render(false);
    expect(r.imgs()).toEqual([]);
    expect(r.links()).toEqual([]);
    expect(r.iframes()).toBe(0);
    expect(r.inputs()).toBe(1);
    expect(fetcher).not.toHaveBeenCalled();
    const said = errors().join("\n");
    expect(said).toContain('"my-widget" is not a built-in component');
    expect(said).toContain("evil.example/frame");
    expect(said).toContain("Preforms blocked a request");
  });

  it("with a policy keeps what it allows and removes the rest", async () => {
    const r = await render(false, [providePreformsFetchPolicy({ allowedHosts: ["cdn.example.com", "api.example.com"] })]);
    expect(r.imgs()).toEqual(["https://cdn.example.com/a.png"]);
    expect(r.links()).toEqual(["Fine"]);
    expect(r.iframes()).toBe(0);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher).toHaveBeenCalledWith("https://api.example.com/x");
  });

  it("reads trusted=\"false\" as a string attribute", async () => {
    expect((await render("false")).iframes()).toBe(0);
  });

  it("does not change the fields it was given", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), { provide: PREFORMS_FETCHER, useValue: fetcher }] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    const fields = form(true);
    fixture.componentInstance.fields = fields;
    fixture.componentInstance.trusted = false;
    fixture.detectChanges();
    await settle(fixture);
    expect(fields).toHaveLength(7);
  });

  it("rejects a form with too many fields or too much nesting, and keeps one inside the limits", () => {
    const flat = Array.from({ length: 501 }, (_, i) => new TextField({ key: `k${i}` }));
    expect(limitUntrusted(flat, () => undefined)).toEqual([]);
    expect(limitUntrusted(flat.slice(0, 500), () => undefined)).toHaveLength(500);

    let nested: unknown = { component: "input", key: "leaf" };
    for (let i = 0; i < 12; i++) nested = { component: "group", key: `g${i}`, fields: [nested] };
    const said: string[] = [];
    expect(limitUntrusted([nested], (m) => said.push(m))).toEqual([]);
    expect(said[0]).toContain("13 levels deep");
  });

  it("caps an array's rows at 100 without changing the given field", () => {
    const array = { component: "array", key: "rows", maxItems: 100000, fields: [] };
    const [capped] = limitUntrusted([array], () => undefined) as (typeof array)[];
    expect(capped!.maxItems).toBe(100);
    expect(array.maxItems).toBe(100000);
    const [small] = limitUntrusted([{ ...array, maxItems: 5 }], () => undefined) as (typeof array)[];
    expect(small!.maxItems).toBe(5);
  });
});

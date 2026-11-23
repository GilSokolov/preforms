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

// INTEROP-2: the form events `@FormEvent` documents (change, become_dirty, become_pristine,
// focus, blur) were declared but never emitted. `init` is not specced: it fires in ngOnInit,
// before any field or listener exists, so nothing could observe it.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  fields = [
    new TextField({ key: "name", label: "Name" }),
    new TextField({ key: "email", label: "Email" }),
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

async function render() {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  const log: { event: string; payload: any }[] = [];
  const events = (fixture.componentInstance.form as any).__eventService;
  for (const name of ["change", "become_dirty", "become_pristine", "focus", "blur"])
    events.subscribe(`form:${name}`, (payload: any) => log.push({ event: name, payload }));
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const input = (name: string) => el.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  const act = async (fn: () => void) => {
    fn();
    await settle(fixture);
  };
  return {
    log,
    of: (event: string) => log.filter((l) => l.event === event),
    type: (name: string, text: string) =>
      act(() => {
        input(name).value = text;
        input(name).dispatchEvent(new Event("input", { bubbles: true }));
      }),
    focus: (name: string) => act(() => input(name).dispatchEvent(new FocusEvent("focusin", { bubbles: true }))),
    blur: (name: string) => act(() => input(name).dispatchEvent(new FocusEvent("focusout", { bubbles: true }))),
    click: (sel: string) => act(() => el.querySelector<HTMLElement>(sel)!.click()),
  };
}

describe("form events", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("change carries the field key and the new value", async () => {
    const f = await render();
    await f.type("email", "a@b.c");
    expect(f.of("change").at(-1)?.payload).toMatchObject({
      type: "change",
      fieldKey: "email",
      value: "a@b.c",
    });
  });

  it("change fires once per edit, for the field that changed", async () => {
    const f = await render();
    await f.type("name", "Ada");
    expect(f.of("change")).toHaveLength(1);
    expect(f.of("change")[0].payload.fieldKey).toBe("name");
  });

  it("focus and blur carry the field key", async () => {
    const f = await render();
    await f.focus("email");
    await f.blur("email");
    expect(f.of("focus")[0]?.payload).toMatchObject({ type: "focus", fieldKey: "email" });
    expect(f.of("blur")[0]?.payload).toMatchObject({ type: "blur", fieldKey: "email" });
  });

  it("become_dirty fires once, on the first edit only", async () => {
    const f = await render();
    expect(f.of("become_dirty")).toHaveLength(0);
    await f.type("name", "a");
    await f.type("name", "ab");
    expect(f.of("become_dirty")).toHaveLength(1);
  });

  it("become_pristine fires after a reset, not before", async () => {
    const f = await render();
    await f.type("name", "a");
    expect(f.of("become_pristine")).toHaveLength(0);
    await f.click('button[type="reset"]');
    expect(f.of("become_pristine")).toHaveLength(1);
  });

  it("become_pristine fires after a successful submit", async () => {
    const f = await render();
    await f.type("name", "a");
    await f.click('button[type="submit"]');
    expect(f.of("become_pristine")).toHaveLength(1);
  });
});

// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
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

// UX-6: `<preforms focusFirstInvalid>` moves focus to the first field with an error.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms
    [fields]="fields"
    [focusFirstInvalid]="focus"
    [errorSummary]="summary"
  />`,
})
class HostComponent {
  focus = true;
  summary = false;
  fields = [
    new TextField({ key: "first", label: "First", required: true }),
    new TextField({ key: "second", label: "Second", required: true }),
    new TextField({ key: "third", label: "Third" }),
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

async function render(opts: { focus?: boolean; summary?: boolean } = {}) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  Object.assign(fixture.componentInstance, opts);
  document.body.appendChild(fixture.nativeElement); // focus() needs the element in the document
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const input = (name: string) => el.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  return {
    el,
    input,
    active: () => (document.activeElement as HTMLElement | null)?.getAttribute("name"),
    type: async (name: string, text: string) => {
      input(name).value = text;
      input(name).dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

describe("<preforms focusFirstInvalid>", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    document.body.innerHTML = "";
  });

  it("focuses the first field with an error after a failed submit", async () => {
    const f = await render();
    await f.submit();
    expect(f.active()).toBe("first");
  });

  it("skips fields that are valid", async () => {
    const f = await render();
    await f.type("first", "ok");
    await f.submit();
    expect(f.active()).toBe("second");
  });

  it("moves focus on every failed submit", async () => {
    const f = await render();
    await f.submit();
    await f.type("first", "ok");
    await f.submit();
    expect(f.active()).toBe("second");
  });

  it("does not move focus when the form is valid", async () => {
    const f = await render();
    await f.type("first", "a");
    await f.type("second", "b");
    f.input("third").focus();
    await f.submit();
    expect(f.active()).toBe("third");
  });

  it("is off by default", async () => {
    const f = await render({ focus: false });
    await f.submit();
    expect(f.active()).not.toBe("first");
  });

  it("leaves focus to the error summary when there is one", async () => {
    const f = await render({ summary: true });
    await f.submit();
    expect(f.active()).not.toBe("first");
    expect(document.activeElement?.tagName.toLowerCase()).toBe("preforms-error-summary");
  });
});

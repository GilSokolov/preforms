// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, RatingField, SubmitButton } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-10: a star rating built on real radio buttons.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: Record<string, unknown>[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(config: Record<string, unknown> = {}) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [
    new RatingField({ key: "score", label: "Score", ...config } as any),
    new SubmitButton(),
  ];
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const radios = () =>
    Array.from(el.querySelectorAll<HTMLInputElement>('input[type="radio"].preforms-star-input'));
  const form = () => fixture.componentInstance.preforms.form;
  return {
    el,
    host: fixture.componentInstance,
    form,
    radios,
    value: () => form().getRawValue()["score"] as number | null,
    filled: () => el.querySelectorAll(".preforms-star-filled").length,
    click: async (n: number) => {
      radios()[n - 1].click();
      await settle(fixture);
    },
    set: async (value: number | null) => {
      form().get("score")!.setValue(value);
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

describe("native rating field", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders five radio buttons in one group, named for the rating", async () => {
    const r = await render();
    expect(r.radios()).toHaveLength(5);
    expect(new Set(r.radios().map((x) => x.name)).size).toBe(1);
    const group = r.el.querySelector('[role="radiogroup"]');
    expect(group?.getAttribute("aria-label")).toBe("Score");
    expect(r.el.querySelectorAll(".preforms-star-text")[2].textContent?.trim()).toBe("3 of 5");
  });

  it("renders as many stars as max", async () => {
    const r = await render({ max: 3 });
    expect(r.radios()).toHaveLength(3);
  });

  it("starts with none chosen and no star filled", async () => {
    const r = await render();
    expect(r.value()).toBeNull();
    expect(r.radios().some((x) => x.checked)).toBe(false);
    expect(r.filled()).toBe(0);
  });

  it("sets the rating when a star is clicked, fills up to it, and marks the field dirty", async () => {
    const r = await render();
    await r.click(3);
    expect(r.value()).toBe(3);
    expect(r.filled()).toBe(3);
    expect(r.radios()[2].checked).toBe(true);
    expect(r.form().get("score")!.dirty).toBe(true);
  });

  it("changes the rating when another star is clicked", async () => {
    const r = await render();
    await r.click(4);
    await r.click(2);
    expect(r.value()).toBe(2);
    expect(r.filled()).toBe(2);
  });

  it("clears the rating when the chosen star is clicked again", async () => {
    const r = await render({ required: true });
    await r.click(3);
    expect(r.form().valid).toBe(true);
    await r.click(3);
    expect(r.value()).toBeNull();
    expect(r.filled()).toBe(0);
    expect(r.radios().some((x) => x.checked)).toBe(false);
    expect(r.form().valid).toBe(false);
  });

  it("shows an initial rating", async () => {
    const r = await render({ value: 4 });
    expect(r.filled()).toBe(4);
    expect(r.radios()[3].checked).toBe(true);
  });

  it("follows a value set from outside", async () => {
    const r = await render();
    await r.set(2);
    expect(r.filled()).toBe(2);
    await r.set(null);
    expect(r.filled()).toBe(0);
  });

  it("submits the number", async () => {
    const r = await render();
    await r.click(5);
    await r.submit();
    expect(r.host.submissions.at(-1)?.["score"]).toBe(5);
  });

  it("ignores clicks when readonly, and cannot be used when disabled", async () => {
    const ro = await render({ readonly: true, value: 2 });
    await ro.click(4);
    expect(ro.value()).toBe(2);
    expect(ro.filled()).toBe(2);
    TestBed.resetTestingModule();
    const off = await render({ disabled: true });
    expect(off.radios().every((x) => x.disabled)).toBe(true);
  });
});

// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, MoneyField, SubmitButton } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-9: an amount of money. The form sees a plain decimal string; the user sees it grouped.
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
    new MoneyField({ key: "price", label: "Price", locale: "en-US", ...config } as any),
    new SubmitButton(),
  ];
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const input = () => el.querySelector<HTMLInputElement>("input.preforms-money-input")!;
  const form = () => fixture.componentInstance.preforms.form;
  return {
    el,
    host: fixture.componentInstance,
    form,
    input,
    value: () => form().getRawValue()["price"] as string,
    symbol: () => el.querySelector(".preforms-money-symbol")?.textContent?.trim(),
    type: async (text: string) => {
      input().value = text;
      input().dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    focus: async () => {
      input().dispatchEvent(new Event("focus"));
      await settle(fixture);
    },
    blur: async () => {
      input().dispatchEvent(new Event("blur"));
      await settle(fixture);
    },
    set: async (value: string) => {
      form().get("price")!.setValue(value);
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

describe("native money field", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders a decimal text input with the currency symbol, the label pointing at it", async () => {
    const r = await render();
    expect(r.input().getAttribute("inputmode")).toBe("decimal");
    expect(r.symbol()).toBe("$");
    expect(r.el.querySelector("label")?.getAttribute("for")).toBe(r.input().id);
  });

  it("starts empty", async () => {
    const r = await render();
    expect(r.value()).toBe("");
    expect(r.input().value).toBe("");
  });

  it("sets a plain decimal string as the user types, leaving the typing alone", async () => {
    const r = await render();
    await r.type("1,234.5");
    expect(r.value()).toBe("1234.5");
    expect(r.input().value).toBe("1,234.5");
  });

  it("formats on blur and goes back to plain digits on focus", async () => {
    const r = await render();
    await r.type("1234.5");
    await r.blur();
    expect(r.input().value).toBe("1,234.50");
    await r.focus();
    expect(r.input().value).toBe("1234.5");
    expect(r.value()).toBe("1234.5");
  });

  it("shows an initial value formatted", async () => {
    const r = await render({ value: "1234.5" });
    expect(r.input().value).toBe("1,234.50");
    expect(r.value()).toBe("1234.5");
  });

  it("follows a value set from outside", async () => {
    const r = await render();
    await r.set("99.9");
    expect(r.input().value).toBe("99.90");
  });

  it("goes back to empty when cleared", async () => {
    const r = await render({ required: true });
    await r.type("5");
    expect(r.form().valid).toBe(true);
    await r.type("");
    expect(r.value()).toBe("");
    expect(r.form().valid).toBe(false);
  });

  it("uses the locale's separators and puts the symbol where the locale does", async () => {
    const r = await render({ currency: "EUR", locale: "de-DE" });
    expect(r.symbol()).toBe("€");
    expect(r.el.querySelector(".preforms-money")?.lastElementChild?.classList).toContain(
      "preforms-money-symbol",
    );
    await r.type("1.234,5");
    expect(r.value()).toBe("1234.5");
    await r.blur();
    expect(r.input().value).toBe("1.234,50");
  });

  it("is invalid with more decimals than the currency has, and keeps what was typed", async () => {
    const r = await render({ currency: "JPY" });
    await r.type("1.5");
    expect(r.form().get("price")!.errors?.["money"]).toBeTruthy();
    await r.blur();
    expect(r.input().value).toBe("1.5");
  });

  it("applies min and max to the amount", async () => {
    const r = await render({ min: 10, max: 100 });
    await r.type("5");
    expect(r.form().valid).toBe(false);
    await r.type("50");
    expect(r.form().valid).toBe(true);
    await r.type("500");
    expect(r.form().valid).toBe(false);
  });

  it("marks the field dirty when the user types", async () => {
    const r = await render();
    expect(r.form().get("price")!.dirty).toBe(false);
    await r.type("1");
    expect(r.form().get("price")!.dirty).toBe(true);
  });

  it("submits the plain string", async () => {
    const r = await render();
    await r.type("1,234.50");
    await r.submit();
    expect(r.host.submissions.at(-1)?.["price"]).toBe("1234.50");
  });

  it("is read-only and disabled with the field", async () => {
    const ro = await render({ readonly: true, value: "5" });
    expect(ro.input().readOnly).toBe(true);
    TestBed.resetTestingModule();
    const off = await render({ disabled: true, value: "5" });
    expect(off.input().disabled).toBe(true);
  });
});

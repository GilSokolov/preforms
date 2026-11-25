// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, PhoneField, SubmitButton } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-8: a phone number with a country picker. The form sees one E.164 string.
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
    new PhoneField({ key: "mobile", label: "Mobile", ...config } as any),
    new SubmitButton(),
  ];
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const select = () => el.querySelector<HTMLSelectElement>("select.preforms-phone-country")!;
  const input = () => el.querySelector<HTMLInputElement>('input[type="tel"]')!;
  const form = () => fixture.componentInstance.preforms.form;
  return {
    el,
    host: fixture.componentInstance,
    form,
    select,
    input,
    value: () => form().getRawValue()["mobile"] as string,
    type: async (text: string) => {
      input().value = text;
      input().dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    pick: async (code: string) => {
      select().value = code;
      select().dispatchEvent(new Event("change", { bubbles: true }));
      await settle(fixture);
    },
    set: async (value: string) => {
      form().get("mobile")!.setValue(value);
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

describe("native phone field", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders a country picker and a tel input, the label pointing at the input", async () => {
    const r = await render();
    expect(r.select()).toBeTruthy();
    expect(r.input()).toBeTruthy();
    expect(r.el.querySelector("label")?.getAttribute("for")).toBe(r.input().id);
    expect(r.select().getAttribute("aria-label")).toBe("Country calling code");
  });

  it("lists countries with their dial codes and starts on the default country", async () => {
    const r = await render({ defaultCountry: "CY" });
    const cy = Array.from(r.select().options).find((o) => o.value === "CY");
    expect(cy?.textContent?.trim()).toBe("Cyprus (+357)");
    expect(r.select().value).toBe("CY");
  });

  it("starts empty, so the value is an empty string", async () => {
    const r = await render({ defaultCountry: "CY" });
    expect(r.value()).toBe("");
  });

  it("builds an E.164 value as the user types", async () => {
    const r = await render({ defaultCountry: "CY" });
    await r.type("99 123 456");
    expect(r.value()).toBe("+35799123456");
  });

  it("keeps the typed digits when the country changes", async () => {
    const r = await render({ defaultCountry: "CY" });
    await r.type("2079460958");
    await r.pick("GB");
    expect(r.value()).toBe("+442079460958");
    expect(r.input().value).toBe("2079460958");
  });

  it("splits an initial E.164 value into the picker and the number", async () => {
    const r = await render({ value: "+442079460958" });
    expect(r.select().value).toBe("GB");
    expect(r.input().value).toBe("2079460958");
    expect(r.value()).toBe("+442079460958");
  });

  it("follows a value set from outside", async () => {
    const r = await render({ defaultCountry: "CY" });
    await r.set("+12425551234");
    expect(r.select().value).toBe("BS");
    expect(r.input().value).toBe("5551234");
  });

  it("goes back to empty when the digits are cleared", async () => {
    const r = await render({ defaultCountry: "CY", required: true });
    await r.type("99123456");
    expect(r.form().valid).toBe(true);
    await r.type("");
    expect(r.value()).toBe("");
    expect(r.form().valid).toBe(false);
  });

  it("is invalid until the number is a plausible length", async () => {
    const r = await render({ defaultCountry: "CY" });
    await r.type("12");
    expect(r.form().get("mobile")!.errors?.["phone"]).toBeTruthy();
    await r.type("99123456");
    expect(r.form().get("mobile")!.errors).toBeNull();
  });

  it("marks the field dirty when the user types or picks", async () => {
    const r = await render({ defaultCountry: "CY" });
    expect(r.form().get("mobile")!.dirty).toBe(false);
    await r.pick("GB");
    expect(r.form().get("mobile")!.dirty).toBe(true);
  });

  it("limits the picker to the allowed countries", async () => {
    const r = await render({ countries: ["GR", "CY"] });
    expect(Array.from(r.select().options).map((o) => o.value)).toEqual(["CY", "GR"]);
    expect(r.select().value).toBe("GR");
  });

  it("submits the E.164 string", async () => {
    const r = await render({ defaultCountry: "CY" });
    await r.type("99123456");
    await r.submit();
    expect(r.host.submissions.at(-1)?.["mobile"]).toBe("+35799123456");
  });

  it("is read-only and disabled with the field", async () => {
    const ro = await render({ readonly: true, value: "+35799123456" });
    expect(ro.input().readOnly).toBe(true);
    expect(ro.select().disabled).toBe(true);
    TestBed.resetTestingModule();
    const off = await render({ disabled: true, value: "+35799123456" });
    expect(off.input().disabled).toBe(true);
    expect(off.select().disabled).toBe(true);
  });
});

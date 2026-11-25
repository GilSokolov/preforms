// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms, provideFormTranslation } from "@preforms/angular/core";
import { SelectField, SubmitButton, TextField, Title } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// Higher-level translation: texts are looked up by key, the definition keeps plain English.
const dictionary: Record<string, Record<string, string>> = {
  de: {
    "title.value": "Anmelden",
    "name.label": "Name (de)",
    "name.placeholder": "Ihr Name",
    "country.label": "Land",
    "country.option.fr": "Frankreich",
    "send.label": "Senden",
  },
};
const lang = signal("en");
const translate = (key: string) => dictionary[lang()]?.[key];

const fields = [
  new Title({ key: "title", value: "Sign in" }),
  new TextField({ key: "name", label: "Name", placeholder: "Your name" }),
  new SelectField({ key: "country", label: "Country", options: ["fr", { value: "de", label: "Germany" }] }),
  new SubmitButton({ key: "send", label: "Send" }),
];

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = fields;
}

async function settle(f: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await f.whenStable();
    f.detectChanges();
  }
}

describe("provideFormTranslation", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    lang.set("en");
  });

  it("translates by key, then again on a language change, keeping the typed value", async () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideFormTranslation({ translate: (key) => translate(key), language: lang }),
      ],
    });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await settle(fixture);
    const el = fixture.nativeElement as HTMLElement;
    const text = () => el.textContent ?? "";
    const input = () => el.querySelector<HTMLInputElement>('input[name="name"]')!;

    expect(text()).toContain("Sign in");
    expect(text()).toContain("Germany");

    input().value = "Ann";
    input().dispatchEvent(new Event("input", { bubbles: true }));
    lang.set("de");
    await settle(fixture);

    expect(text()).toContain("Anmelden");
    expect(text()).toContain("Name (de)");
    expect(text()).toContain("Frankreich");
    expect(text()).toContain("Germany"); // no entry: keeps its text
    expect(text()).toContain("Senden");
    expect(input().placeholder).toBe("Ihr Name");
    expect(input().value).toBe("Ann");
    // the definition itself is untouched
    expect(fields[1].label).toBe("Name");
  });
});

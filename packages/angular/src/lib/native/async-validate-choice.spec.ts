// @vitest-environment jsdom
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, providePreformsHttpFetcher } from "@preforms/angular/core";
import {
  Checkbox,
  FieldEventType,
  FormElement,
  Radio,
  Toggle,
  TriggerAction,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// A11Y-6: radio, checkbox and toggle announce "Checking…" like a text field does.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
}

const check = [
  { on: FieldEventType.CHANGE, do: TriggerAction.VALIDATE_ASYNC, fetchUrl: "/api/check/$value" },
];

const cases: [string, FormElement, string][] = [
  ["checkbox", new Checkbox({ key: "agree", label: "Agree", triggers: check }), 'input[type="checkbox"]'],
  ["toggle", new Toggle({ key: "agree", label: "Agree", triggers: check }), 'input[type="checkbox"]'],
  [
    "radio",
    new Radio({ key: "agree", label: "Agree", options: [{ label: "Yes", value: "y" }, { label: "No", value: "n" }], triggers: check }),
    'input[type="radio"]',
  ],
];

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

describe("Checking… announcement on choice fields (A11Y-6)", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      /* already initialised */
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it.each(cases)("%s writes Checking… into its live region until the server answers", async (_name, field, selector) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        providePreformsHttpFetcher(),
      ],
    });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.fields = [field];
    fixture.detectChanges();
    await settle(fixture);
    const el = fixture.nativeElement as HTMLElement;
    const live = () => el.querySelector(".preforms-field-live")?.textContent?.trim();
    expect(live()).toBe("");

    const input = el.querySelector<HTMLInputElement>(selector)!;
    input.click();
    await settle(fixture);
    expect(live()).toBe("Checking…");

    const http = TestBed.inject(HttpTestingController);
    http.expectOne((r) => r.url.startsWith("/api/check/")).flush([]);
    await settle(fixture);
    expect(live()).toBe("");
  });
});

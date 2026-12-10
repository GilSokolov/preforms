// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, OutputField, Select } from "@preforms/ts";
import { beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// A browser sends `input` before `change` for a select, and the value is only updated on
// `change`: an output that reads one must not stay a selection behind.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [
    new Select({ key: "country", options: ["Norway", "Peru"], value: "Norway" }),
    new OutputField({ key: "label", for: ["country"], calculation: "'to ' + country" }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

describe("OutputField that reads a select", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it("shows the value just picked", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await settle(fixture);
    const el = fixture.nativeElement as HTMLElement;
    const select = el.querySelector("select")!;
    const output = () => el.querySelector("output")!.textContent!.trim();
    const pick = async (label: string) => {
      select.selectedIndex = [...select.options].findIndex((o) => o.textContent!.trim() === label);
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
      await settle(fixture);
    };

    await pick("Peru");
    expect(output()).toBe("to Peru");
    await pick("Norway");
    expect(output()).toBe("to Norway");
  });
});

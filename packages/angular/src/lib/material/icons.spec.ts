// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { provideMaterialForms } from "./fields";

// The Material renderer draws a field's icons with <mat-icon>, in the prefix and suffix.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [provideMaterialForms()],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
}

async function render(fields: FormElement[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
  return fixture.nativeElement as HTMLElement;
}

describe("Material icons", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("draws the left and right icons in the control's prefix and suffix", async () => {
    const el = await render([
      new TextField({
        key: "q",
        label: "Q",
        icons: [
          { side: "left", name: "search" },
          { side: "right", name: "clear", action: "clear" },
        ],
      }),
    ]);

    expect(el.querySelector("[matprefix] mat-icon, .mat-mdc-form-field-icon-prefix mat-icon")?.textContent?.trim()).toBe("search");
    expect(el.querySelector(".mat-mdc-form-field-icon-suffix button mat-icon")?.textContent?.trim()).toBe("clear");
  });

  it("draws plain slot icons in the label and hint", async () => {
    const el = await render([
      new TextField({
        key: "q",
        label: "Q",
        hint: "H",
        icons: [
          { side: "left", name: "info", slot: "label" },
          { side: "right", name: "help", slot: "hint" },
        ],
      }),
    ]);

    expect(el.querySelector("mat-label mat-icon")?.textContent?.trim()).toBe("info");
    expect(el.querySelector("mat-hint mat-icon")?.textContent?.trim()).toBe("help");
  });
});

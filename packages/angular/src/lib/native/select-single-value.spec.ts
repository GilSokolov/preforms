// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, Select } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// A single select keeps an option's value as served: a number stays a number.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(field: Select<any>) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [field];
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    select: () => el.querySelector("select")!,
    value: () => fixture.componentInstance.preforms.form.getRawValue()["owner"],
    settle: () => settle(fixture),
  };
}

const owner = (value?: number) =>
  new Select({
    key: "owner",
    label: "Owner",
    options: [
      { value: 1, label: "Ann" },
      { value: 2, label: "Bo" },
    ],
    value,
  } as any);

describe("native single select values", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("hands a chosen numeric option back as a number", async () => {
    const f = await render(owner());
    const select = f.select();
    select.selectedIndex = 1;
    select.dispatchEvent(new Event("change"));
    await f.settle();
    expect(f.value()).toBe(2);
  });

  it("selects the option that matches a numeric initial value", async () => {
    const f = await render(owner(2));
    expect(f.select().selectedOptions[0].textContent).toBe("Bo");
  });
});

// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, Select } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS } from "./fields";

// The Material single select shows the same as the native one for a value with no option.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [MATERIAL_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function render(config: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection()],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [
    new Select({
      key: "owner",
      label: "Owner",
      options: [
        { value: 1, label: "Ann" },
        { value: 2, label: "Bo" },
      ],
      ...config,
    } as any),
  ];
  const settle = async () => {
    for (let i = 0; i < 3; i++) {
      fixture.detectChanges();
      await new Promise((r) => setTimeout(r, 0));
      await fixture.whenStable();
    }
  };
  await settle();
  const el = fixture.nativeElement as HTMLElement;
  return {
    control: () => fixture.componentInstance.preforms.form.get("owner")!,
    shown: () => el.querySelector(".mat-mdc-select-value")!.textContent!.trim(),
    async pick(label: string) {
      el.querySelector<HTMLElement>(".mat-mdc-select-trigger")!.click();
      await settle();
      const options = Array.from(document.querySelectorAll<HTMLElement>("mat-option"));
      options.find((o) => o.textContent!.trim() === label)!.click();
      await settle();
    },
    settle,
  };
}

describe("Material single select without a matching value", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("shows nothing until the only option is picked", async () => {
    const f = await render({ options: [{ value: 1, label: "Ann" }] });
    expect(f.shown()).toBe("");
    expect(f.control().value).toBeFalsy();
    await f.pick("Ann");
    expect(f.shown()).toBe("Ann");
    expect(f.control().value).toBe(1);
  });

  it("shows the placeholder, and again after the value is cleared", async () => {
    const f = await render({ placeholder: "Choose one" });
    expect(f.shown()).toBe("Choose one");
    f.control().setValue(2);
    await f.settle();
    expect(f.shown()).toBe("Bo");
    f.control().reset();
    await f.settle();
    expect(f.shown()).toBe("Choose one");
    expect(f.control().value).toBeFalsy();
  });

  it("selects a value that matches only as a string, without rewriting it", async () => {
    const f = await render({ value: "2" });
    expect(f.shown()).toBe("Bo");
    expect(f.control().value).toBe("2");
  });
});

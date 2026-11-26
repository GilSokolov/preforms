// @vitest-environment jsdom
import { provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl } from "@angular/forms";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { PreformsEventService } from "@preforms/angular/core";
import { RadioFieldComponent } from "./radio-field.component";

// A11Y-8: a radio group is a fieldset named by a legend, and its ids are unique.
const field = {
  id: "size",
  key: "size",
  label: "Size",
  className: "",
  options: [
    { label: "Small", value: "s" },
    { label: "Medium", value: "m" },
    { label: "Large", value: "l" },
  ],
};

function render() {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), PreformsEventService] });
  const fixture = TestBed.createComponent(RadioFieldComponent);
  fixture.componentInstance.field = field as any;
  fixture.componentInstance.control = new FormControl("");
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe("radio field group", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("wraps the radios in a fieldset named by a legend", () => {
    const el = render();
    const fieldset = el.querySelector("fieldset")!;
    expect(fieldset.querySelector(":scope > legend")!.textContent!.trim()).toBe("Size");
    expect(fieldset.querySelectorAll('input[type="radio"]').length).toBe(3);
  });

  it("gives every radio its own id, the first keeping the field id", () => {
    const ids = Array.from(render().querySelectorAll("input")).map((i) => i.id);
    expect(ids).toEqual(["size", "size-1", "size-2"]);
  });
});

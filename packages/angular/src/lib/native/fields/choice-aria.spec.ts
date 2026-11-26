// @vitest-environment jsdom
import { provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormArray, FormControl, Validators } from "@angular/forms";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { PreformsEventService } from "@preforms/angular/core";
import { CheckboxFieldComponent } from "./checkbox-field.component";
import { CheckboxGroupFieldComponent } from "./checkbox-group-field.component";

// A11Y-3: a checkbox and a checkbox group show their hint and error, link them with
// aria-describedby, and flag the inputs aria-invalid while an error shows.
const checkbox = { id: "terms", key: "terms", label: "Terms", className: "", hint: "Read first" };
const group = {
  id: "tags",
  key: "tags",
  label: "Tags",
  className: "",
  hint: "Pick one",
  fields: [
    { value: "a", label: "A" },
    { value: "b", label: "B" },
  ],
};

function setup<T>(type: new (...args: any[]) => T, field: object, control: any) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), PreformsEventService] });
  const fixture = TestBed.createComponent(type as any) as any;
  fixture.componentInstance.field = field;
  fixture.componentInstance.control = control;
  fixture.detectChanges();
  return fixture;
}

const ids = (el: Element) => (el.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);

describe("native checkbox and checkbox group aria", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("checkbox: links its hint, then shows and links a required error", () => {
    const control = new FormControl(false, Validators.requiredTrue);
    const fixture = setup(CheckboxFieldComponent, checkbox, control);
    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector("input")!;

    expect(ids(input)).toEqual(["terms-hint"]);
    expect(input.getAttribute("aria-invalid")).toBeNull();
    expect(el.querySelector(".preforms-field-live")!.getAttribute("aria-live")).toBe("polite");

    control.markAsTouched();
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    const error = el.querySelector(".preforms-field-error")!;
    expect(error.id).toBe("terms-error");
    expect(error.closest(".preforms-field-live")).not.toBeNull();
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(ids(input)).toEqual(["terms-hint", "terms-error"]);

    control.setValue(true);
    fixture.detectChanges();
    expect(el.querySelector(".preforms-field-error")).toBeNull();
    expect(input.getAttribute("aria-invalid")).toBeNull();
    expect(ids(input)).toEqual(["terms-hint"]);
  });

  it("checkbox group: every box is described by the hint and flagged when the group errors", () => {
    const control = new FormArray<FormControl>([], (c) => (c.value.length ? null : { required: true }));
    const fixture = setup(CheckboxGroupFieldComponent, group, control);
    const el = fixture.nativeElement as HTMLElement;
    const boxes = Array.from(el.querySelectorAll("input"));

    expect(boxes.length).toBe(2);
    boxes.forEach((b) => expect(ids(b)).toEqual(["tags-hint"]));

    control.markAsTouched();
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(el.querySelector(".preforms-field-error")!.id).toBe("tags-error");
    boxes.forEach((b) => {
      expect(b.getAttribute("aria-invalid")).toBe("true");
      expect(ids(b)).toEqual(["tags-hint", "tags-error"]);
    });
  });
});

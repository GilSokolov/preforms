// @vitest-environment jsdom
import { provideZonelessChangeDetection, Type } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl } from "@angular/forms";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { PreformsEventService } from "@preforms/angular/core";
import { getValidationMessage } from "./core/utils/validation-helpers";
import { MatInputFieldComponent } from "./material/fields/input-field.component";
import { NumberFieldComponent as MatNumber } from "./material/fields/number-field.component";
import { TextareaFieldComponent as MatTextarea } from "./material/fields/textarea-field.component";
import { SelectFieldComponent as MatSelect } from "./material/fields/select-field.component";
import { CheckboxFieldComponent as MatCheckbox } from "./material/fields/checkbox-field.component";
import { ToggleFieldComponent as MatToggle } from "./material/fields/toggle-field.component";
import { RadioFieldComponent as MatRadio } from "./material/fields/radio-field.component";
import { InputField, Password } from "@preforms/ts";

const field = {
  id: "f1",
  key: "k",
  label: "Label",
  className: "",
  type: "text",
  description: "Shown above",
  hint: "Shown below",
  options: [{ value: "a", label: "A" }],
};

function render(component: Type<any>) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), PreformsEventService] });
  const fixture = TestBed.createComponent(component);
  fixture.componentInstance.field = field;
  fixture.componentInstance.control = new FormControl("");
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe("Material renderer draws description", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting(), {
      errorOnUnknownProperties: true,
      errorOnUnknownElements: true,
    });
  });
  afterEach(() => TestBed.resetTestingModule());

  const cases: [string, Type<any>][] = [
    ["input", MatInputFieldComponent],
    ["number", MatNumber],
    ["textarea", MatTextarea],
    ["select", MatSelect],
    ["checkbox", MatCheckbox],
    ["toggle", MatToggle],
    ["radio", MatRadio],
  ];

  for (const [name, component] of cases) {
    it(`${name}: shows the description and the hint`, () => {
      const el = render(component);
      const description = el.querySelector(".preforms-field-description");
      expect(description?.textContent?.trim()).toBe("Shown above");
      expect(description?.id).toBe("f1-description");
      expect(el.textContent).toContain("Shown below");
    });
  }

  it("input: the description is listed in aria-describedby", () => {
    const el = render(MatInputFieldComponent);
    expect(el.querySelector("input")?.getAttribute("aria-describedby")).toContain("f1-description");
  });

  it("checkbox: the description is listed in aria-describedby", () => {
    const el = render(MatCheckbox);
    expect(el.querySelector("input")?.getAttribute("aria-describedby")).toContain("f1-description");
  });

  it("draws nothing extra when there is no description", () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), PreformsEventService] });
    const fixture = TestBed.createComponent(MatInputFieldComponent);
    fixture.componentInstance.field = { ...field, description: undefined };
    fixture.componentInstance.control = new FormControl("");
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".preforms-field-description")).toBeNull();
  });
});

describe("pattern message", () => {
  it("uses patternMessage, not hint", () => {
    const f = new InputField({ key: "x", type: "text", hint: "At least 8 characters", patternMessage: "Use letters only" });
    expect(getValidationMessage("pattern", f)).toBe("Use letters only");
  });

  it("falls back to the default message, ignoring hint", () => {
    const f = new Password({ key: "x", hint: "At least 8 characters" });
    expect(getValidationMessage("pattern", f)).toBe("has a validation error");
  });

  it("a rule's own message still wins", () => {
    const f = new InputField({ key: "x", type: "text", patternMessage: "field level" });
    expect(getValidationMessage("pattern", f, "rule level")).toBe("rule level");
  });
});

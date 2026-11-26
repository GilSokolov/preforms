// @vitest-environment jsdom
import { provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { FormControl } from "@angular/forms";
import { InputField, TextField } from "@preforms/ts";
import { PreformsEventService, providePreformsValueTransforms } from "@preforms/angular/core";
import { FormFactoryService } from "./core/services/form-factory.service";
import { FormStateService } from "./core/services/form-state.service";
import { InputComponent } from "./native/fields/input.component";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

function setup(config: Partial<ConstructorParameters<typeof TextField>[0] & object>, providers: unknown[] = []) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), PreformsEventService, FormStateService, ...(providers as [])],
  });
  const field = new InputField({ key: "k", ...config });
  const group = TestBed.inject(FormFactoryService).build([field]);
  const control = group.controls["k"] as FormControl;
  const fixture = TestBed.createComponent(InputComponent);
  fixture.componentInstance.field = field;
  fixture.componentInstance.control = control;
  fixture.detectChanges();
  const input = fixture.nativeElement.querySelector("input") as HTMLInputElement;
  const type = (text: string) => {
    input.value = text;
    input.dispatchEvent(new Event("input"));
    fixture.detectChanges();
  };
  const blur = () => {
    input.dispatchEvent(new Event("blur"));
    fixture.detectChanges();
  };
  return { control, input, type, blur };
}

describe("valueTransform", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("transforms typed text as it is stored and shows the result", () => {
    const { control, input, type } = setup({ valueTransform: "uppercase" });
    type("ab-12x");
    expect(control.value).toBe("AB-12X");
    expect(input.value).toBe("AB-12X");
  });

  it("does not trim while typing, only on blur", () => {
    const { control, input, type, blur } = setup({ valueTransform: ["trim", "lowercase"] });
    type("  Jane ");
    expect(control.value).toBe("  jane ");
    blur();
    expect(control.value).toBe("jane");
    expect(input.value).toBe("jane");
  });

  it("transforms programmatic writes, so validators see the clean value", () => {
    const { control } = setup({ valueTransform: "digits", pattern: [["^[0-9]+$", "digits only"]] as never });
    control.setValue("(555) 010");
    expect(control.value).toBe("555010");
    expect(control.valid).toBe(true);
  });

  it("uses a registered custom transform", () => {
    const { control, type } = setup(
      { valueTransform: "slug" },
      providePreformsValueTransforms({ slug: (v) => v.replace(/\s+/g, "-") }),
    );
    type("a b c");
    expect(control.value).toBe("a-b-c");
  });

  it("leaves a field without valueTransform as a plain control", () => {
    const { control, type } = setup({});
    type(" As Is ");
    expect(control.value).toBe(" As Is ");
  });
});

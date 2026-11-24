// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { FORM_FIELD_IMPORTS } from "./form-field.component";

@Component({
  imports: [...FORM_FIELD_IMPORTS, ReactiveFormsModule],
  template: `<preforms-form-field [field]="field" [control]="control" [error]="error()">
    <input id="f1" [formControl]="control" />
  </preforms-form-field>`,
})
class Host {
  field: any = { id: "f1", label: "Name" };
  control = new FormControl("");
  error = signal<string | undefined>(undefined);
}

function render(field: any, error?: string) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.field = field;
  fixture.componentInstance.error.set(error);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe("FormFieldComponent description", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders the description and links it to the control", () => {
    const el = render({ id: "f1", label: "Name", description: "Shown to users" });
    const hint = el.querySelector(".preforms-field-description")!;
    expect(hint.textContent!.trim()).toBe("Shown to users");
    expect(el.querySelector("input")!.getAttribute("aria-describedby")).toBe(hint.id);
  });

  it("renders nothing without a description", () => {
    const el = render({ id: "f1", label: "Name" });
    expect(el.querySelector(".preforms-field-description")).toBeNull();
    expect(el.querySelector("input")!.hasAttribute("aria-describedby")).toBe(false);
  });
});

describe("FormFieldComponent live region", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("keeps the same polite live region in the DOM while an error appears and clears", () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.field = { id: "f1", label: "Name" };
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const region = el.querySelector('[aria-live="polite"]')!;
    expect(region).not.toBeNull();
    expect(region.textContent!.trim()).toBe("");

    fixture.componentInstance.error.set("bad");
    fixture.detectChanges();
    expect(el.querySelector('[aria-live="polite"]')).toBe(region);
    expect(region.textContent!.trim()).toBe("bad");
    // the error is inside the region, not a live region itself
    expect(el.querySelectorAll('[aria-live]').length).toBe(1);

    fixture.componentInstance.error.set(undefined);
    fixture.detectChanges();
    expect(region.textContent!.trim()).toBe("");
  });
});

describe("FormFieldComponent aria-invalid and aria-describedby", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  const field = { id: "f1", label: "Name", description: "d", hint: "h" };

  it("marks the control invalid and links the error while one is shown", () => {
    const el = render(field, "Name is required");
    const input = el.querySelector("input")!;
    const error = el.querySelector(".preforms-field-error")!;
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(
      `f1-description f1-hint ${error.id}`,
    );
  });

  it("has neither the invalid flag nor the error id without an error", () => {
    const el = render(field);
    const input = el.querySelector("input")!;
    expect(input.hasAttribute("aria-invalid")).toBe(false);
    expect(input.getAttribute("aria-describedby")).toBe("f1-description f1-hint");
  });

  it("links the hint on its own", () => {
    const el = render({ id: "f1", label: "Name", hint: "h" });
    expect(el.querySelector("input")!.getAttribute("aria-describedby")).toBe(
      el.querySelector(".preforms-field-hint")!.id,
    );
  });

  it("keeps the author's aria-describedby in front and their aria-invalid as given", () => {
    const el = render(
      { ...field, aria: { "aria-describedby": "mine", "aria-invalid": "false" } },
      "bad",
    );
    const input = el.querySelector("input")!;
    expect(input.getAttribute("aria-describedby")).toMatch(/^mine f1-description/);
    expect(input.getAttribute("aria-invalid")).toBe("false");
  });

  it("follows the error as it appears and clears", () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.field = field;
    fixture.detectChanges();
    const input = (fixture.nativeElement as HTMLElement).querySelector("input")!;
    expect(input.hasAttribute("aria-invalid")).toBe(false);
    fixture.componentInstance.error.set("bad");
    fixture.detectChanges();
    expect(input.getAttribute("aria-invalid")).toBe("true");
    fixture.componentInstance.error.set(undefined);
    fixture.detectChanges();
    expect(input.hasAttribute("aria-invalid")).toBe(false);
  });
});

// A11Y-2: a dev build says so when a field renders an input with no accessible name.
describe("FormFieldComponent unnamed input warning", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  // The warning is once per field id for the life of the page, so each case uses its own id.
  const warnings = (field: any) => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(field);
    return warn.mock.calls.map((c) => String(c[0]));
  };

  it("warns, naming the field and the fix, when there is no label, placeholder or aria name", () => {
    const [message, ...rest] = warnings({ id: "u1", key: "amount", label: "" });
    expect(rest).toEqual([]);
    expect(message).toContain('Field "amount" has no accessible name');
    expect(message).toContain("aria-label");
  });

  it("warns once per field, however often it renders", () => {
    const field = { id: "u2", key: "amount" };
    expect(warnings(field).length).toBe(1);
    TestBed.resetTestingModule();
    expect(warnings(field).length).toBe(0);
  });

  it.each([
    ["a label", { id: "n1", label: "Name" }],
    ["a placeholder", { id: "n2", placeholder: "Name" }],
    ["an aria-label", { id: "n3", aria: { "aria-label": "Name" } }],
    ["an aria-labelledby", { id: "n4", aria: { "aria-labelledby": "x" } }],
    ["hidden", { id: "n5", hidden: true }],
  ])("stays quiet for a field with %s", (_name, field) => {
    expect(warnings(field)).toEqual([]);
  });
});

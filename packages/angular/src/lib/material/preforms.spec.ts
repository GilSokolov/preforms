// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import {
  CheckboxField,
  CheckboxGroupField,
  ErrorSummary,
  FormElement,
  NumberField,
  RadioField,
  ResetButton,
  SelectField,
  SubmitButton,
  TextareaField,
  TextField,
  ToggleField,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS } from "./fields";

// TEST-12: the native smoke tests (render, type, required, submit, reset) ported to the
// Material renderer. Same scenarios as native/preforms.spec.ts; only the DOM differs.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [MATERIAL_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" errorSummary (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: unknown[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const input = (id: string) => el.querySelector<HTMLInputElement>(`input[id="${id}"]`)!;

  return {
    el,
    fixture,
    host: fixture.componentInstance,
    input,
    label: () => el.querySelector("mat-label")?.textContent?.trim(),
    errors: () =>
      Array.from(el.querySelectorAll("mat-error")).map((e) => e.textContent?.trim()),
    type: async (id: string, text: string) => {
      input(id).value = text;
      input(id).dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    blur: async (id: string) => {
      input(id).dispatchEvent(new Event("blur"));
      await settle(fixture);
    },
    click: async (selector: string) => {
      el.querySelector<HTMLButtonElement>(selector)!.click();
      await settle(fixture);
    },
  };
}

describe("<preforms> (material)", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("renders a TextField with its label", async () => {
    const { input, label, el } = await render([
      new TextField({ key: "name", label: "Full name" }),
    ]);

    expect(input("name")).toBeTruthy();
    expect(label()).toBe("Full name");
    expect(el.querySelector("mat-form-field")).toBeTruthy();
  });

  it("renders a NumberField and keeps its value as a number", async () => {
    const { host, input, type } = await render([new NumberField({ key: "age", label: "Age" })]);

    expect(input("age").type).toBe("number");
    await type("age", "42");
    expect(host.preforms.form.value).toEqual({ age: 42 });
  });

  it("updates the form value as the user types", async () => {
    const { host, type } = await render([new TextField({ key: "name" })]);

    await type("name", "Ann");

    expect(host.preforms.form.value).toEqual({ name: "Ann" });
  });

  describe("required", () => {
    const fields = () => [new TextField({ key: "name", label: "Name", required: true })];

    it("shows no error until the field is touched", async () => {
      const { errors } = await render(fields());

      expect(errors()).toEqual([]);
    });

    it("shows an error after blur, and clears it once filled", async () => {
      const { errors, blur, type } = await render(fields());

      await blur("name");
      expect(errors()).toHaveLength(1);
      expect(errors()[0]).toMatch(/^Name/);

      await type("name", "Ann");
      expect(errors()).toEqual([]);
    });
  });

  describe("aria", () => {
    // matInput leaves aria-invalid off while the field is empty and required, so the
    // invalid case is driven with a value that is present but too short.
    it("flags the input invalid and links its error and hint, then clears", async () => {
      const { input, blur, type, el } = await render([
        new TextField({ key: "name", label: "Name", minLength: 3, hint: "Your name" }),
      ]);
      const hintId = el.querySelector("mat-hint")!.id;
      expect(input("name").getAttribute("aria-invalid")).not.toBe("true");

      await type("name", "ab");
      await blur("name");
      const errorId = el.querySelector("mat-error")!.id;
      expect(input("name").getAttribute("aria-invalid")).toBe("true");
      expect(input("name").getAttribute("aria-describedby")).toContain(errorId);

      await type("name", "Ann");
      expect(input("name").getAttribute("aria-invalid")).not.toBe("true");
      expect(input("name").getAttribute("aria-describedby")).toBe(hintId);
    });
  });

  describe("hint linking", () => {
    const cases: [string, () => FormElement][] = [
      ["input", () => new TextField({ key: "f", label: "F", hint: "Helpful" })],
      ["textarea", () => new TextareaField({ key: "f", label: "F", hint: "Helpful" })],
      [
        "select",
        () => new SelectField({ key: "f", label: "F", hint: "Helpful", options: ["a", "b"] }),
      ],
      ["checkbox", () => new CheckboxField({ key: "f", label: "F", hint: "Helpful" })],
      ["toggle", () => new ToggleField({ key: "f", label: "F", hint: "Helpful" })],
      [
        "checkbox group",
        () => new CheckboxGroupField({ key: "f", label: "F", hint: "Helpful", options: ["a", "b"] }),
      ],
      ["radio", () => new RadioField({ key: "f", label: "F", hint: "Helpful", options: ["a", "b"] })],
    ];

    it.each(cases)("%s control is described by its hint", async (_name, make) => {
      const { el } = await render([make()]);
      const hint = el.querySelector("mat-hint")!;
      expect(hint.id).toBeTruthy();
      const linked = Array.from(el.querySelectorAll("[aria-describedby]")).filter((n) =>
        n.getAttribute("aria-describedby")!.split(" ").includes(hint.id),
      );
      expect(linked.length).toBeGreaterThan(0);
    });
  });

  describe("choice controls", () => {
    it("a required radio group shows its error in a live region and flags the group", async () => {
      const { el, fixture, host } = await render([
        new RadioField({ key: "size", label: "Size", required: true, options: ["s", "m"] }),
      ]);
      const group = el.querySelector("mat-radio-group")!;
      expect(group.getAttribute("aria-invalid")).toBeNull();

      host.preforms.touchAll();
      await settle(fixture);
      const error = el.querySelector("mat-error")!;
      expect(error.closest(".preforms-field-live")!.getAttribute("aria-live")).toBe("polite");
      expect(group.getAttribute("aria-invalid")).toBe("true");
      expect(group.getAttribute("aria-describedby")).toContain(error.id);
    });
  });

  describe("error summary", () => {
    it("lists the errors, takes focus, and a link focuses its Material input", async () => {
      const { el, input, click } = await render([
        new TextField({ key: "name", label: "Name", required: true }),
        new SubmitButton({ label: "Send" }),
      ]);
      await click('button[type="submit"]');

      const box = el.querySelector<HTMLElement>(".preforms-error-summary")!;
      expect(box.textContent).toContain("Name is required");
      expect(el.ownerDocument.activeElement).toBe(box);

      box.querySelector<HTMLAnchorElement>("a")!.click();
      expect(el.ownerDocument.activeElement).toBe(input("name"));
    });
  });

  describe("ErrorSummary field", () => {
    it("renders the Material box where the definition puts it, once, with its title", async () => {
      const { el, click } = await render([
        new TextField({ key: "name", label: "Name", required: true }),
        new SubmitButton({ label: "Send" }),
        new ErrorSummary({ title: "Fix these" }),
      ]);
      await click('button[type="submit"]');

      // the host also sets errorSummary: the field in the list wins, no second box
      expect(el.querySelectorAll(".preforms-error-summary")).toHaveLength(1);
      const wrapper = el.querySelector(".preforms-mat-error-summary")!;
      expect(wrapper.querySelector("h2")!.textContent!.trim()).toBe("Fix these");
      expect(wrapper.textContent).toContain("Name is required");
    });
  });

  describe("submit", () => {
    const fields = () => [
      new TextField({ key: "name", label: "Name", required: true }),
      new SubmitButton("Save"),
    ];

    it("does not emit while the form is invalid, and reveals the errors", async () => {
      const { host, click, errors } = await render(fields());

      await click('button[type="submit"]');

      expect(host.submissions).toEqual([]);
      expect(errors()).toHaveLength(1);
    });

    it("emits the value once the form is valid", async () => {
      const { host, click, type } = await render(fields());

      await type("name", "Ann");
      await click('button[type="submit"]');

      expect(host.submissions).toEqual([{ name: "Ann" }]);
    });

    it("emits once per submit", async () => {
      const { host, click, type } = await render(fields());

      await type("name", "Ann");
      await click('button[type="submit"]');
      await click('button[type="submit"]');

      expect(host.submissions).toHaveLength(2);
    });
  });

  describe("reset", () => {
    const fields = () => [
      new TextField({ key: "name", label: "Name", required: true, value: "Ann" }),
      new TextField({ key: "note" }),
      new ResetButton(),
    ];

    it("restores edited values to their initial values", async () => {
      const { host, input, type, click } = await render(fields());

      await type("name", "Bob");
      await type("note", "hello");
      expect(host.preforms.form.value).toEqual({ name: "Bob", note: "hello" });

      await click('button[type="reset"]');

      expect(host.preforms.form.value["name"]).toBe("Ann");
      expect(host.preforms.form.value["note"] || "").toBe("");
      expect(input("name").value).toBe("Ann");
    });

    it("clears validation errors", async () => {
      const { click, errors, type, blur } = await render(fields());

      await type("name", "");
      await blur("name");
      expect(errors()).toHaveLength(1);

      await click('button[type="reset"]');

      expect(errors()).toEqual([]);
    });
  });
});

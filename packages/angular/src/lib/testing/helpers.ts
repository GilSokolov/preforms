/**
 * Test helpers for a `<preforms>` form drawn by the native renderer.
 *
 * They work on the DOM of a `ComponentFixture`, the way a user would: type into a field, pick
 * an option, tick a box, submit. Fields are found by `key` (the `name` of the control, else its
 * `id`). Only the DOM and the fixture's own methods are used, so they work with any test runner.
 */

/** What the helpers need from a `ComponentFixture`. */
export interface PreformsTestFixture {
  nativeElement: unknown;
  detectChanges(): void;
  whenStable(): Promise<unknown>;
}

/** A value a user can enter: text, a number, a ticked box, or several picks of a multiple select. */
export type FieldInput = string | number | boolean | readonly string[];

const root = (fixture: PreformsTestFixture): HTMLElement => fixture.nativeElement as HTMLElement;

/**
 * Lets pending work finish: timers, async validation, change detection. Call it after
 * anything that is not one of these helpers (such as `fixture.componentInstance.fields = ...`).
 *
 * @example
 * ```ts
 * import { TestBed } from "@angular/core/testing";
 * import { settle } from "@preforms/angular/testing";
 *
 * const fixture = TestBed.createComponent(LoginPage); // your component with a <preforms> form
 * fixture.componentInstance.fields = [];
 * await settle(fixture); // timers, async validation and change detection finish
 *
 * declare class LoginPage {
 *   fields: unknown[];
 * }
 * ```
 */
export async function settle(fixture: PreformsTestFixture): Promise<void> {
  for (let i = 0; i < 3; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

/**
 * The controls drawn for a field: one for most, several for a radio group.
 *
 * @example
 * ```ts
 * import { TestBed } from "@angular/core/testing";
 * import { fieldControls } from "@preforms/angular/testing";
 *
 * const fixture = TestBed.createComponent(LoginPage);
 * const [input] = fieldControls(fixture, "email"); // the <input> drawn for key "email"
 * const radios = fieldControls(fixture, "size"); // one entry per radio option
 *
 * declare class LoginPage {}
 * ```
 */
export function fieldControls(
  fixture: PreformsTestFixture,
  key: string,
): (HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement)[] {
  const escaped = key.replace(/["\\]/g, "\\$&");
  const host = root(fixture).querySelector(`[data-field-id="${escaped}"]`);
  const inside = host?.querySelectorAll<HTMLInputElement>("input, select, textarea");
  if (inside && inside.length > 0) return Array.from(inside);
  let found = root(fixture).querySelectorAll<HTMLInputElement>(`[name="${escaped}"]`);
  if (found.length === 0) found = root(fixture).querySelectorAll<HTMLInputElement>(`[id="${escaped}"]`);
  if (found.length === 0) throw new Error(`No field with the key or id "${key}" is drawn.`);
  return Array.from(found);
}

/**
 * Enters a value the way a user would, then settles.
 *
 * - text, number, textarea: sets the value and fires `input` and `change`
 * - select: picks the option with that value (an array for a `multiple` select)
 * - checkbox and toggle: ticks or unticks to match the boolean
 * - radio: picks the radio whose value or label is that text
 * - multiple autocomplete: chooses exactly the options with those labels (an array)
 *
 * @example
 * import type { PreformsTestFixture } from "@preforms/angular/testing";
 * declare const fixture: PreformsTestFixture;
 * await fillField(fixture, "email", "ada@example.com");
 * await fillField(fixture, "terms", true);
 * await submit(fixture);
 */
export async function fillField(fixture: PreformsTestFixture, key: string, value: FieldInput): Promise<void> {
  // A form that was only just created has not drawn its fields yet: settle once, then look.
  let controls: ReturnType<typeof fieldControls>;
  try {
    controls = fieldControls(fixture, key);
  } catch {
    await settle(fixture);
    controls = fieldControls(fixture, key);
  }
  const first = controls[0]!;
  const fire = (el: Element, type: string) => el.dispatchEvent(new Event(type, { bubbles: true }));

  if (first instanceof HTMLInputElement && first.type === "radio") {
    const wanted = String(value);
    const radio = controls.find(
      (c) => (c as HTMLInputElement).value === wanted || c.closest("label")?.textContent?.trim() === wanted,
    );
    if (!radio) throw new Error(`The field "${key}" has no radio with the value "${String(value)}".`);
    (radio as HTMLInputElement).click();
  } else if (first instanceof HTMLInputElement && first.type === "checkbox") {
    if (typeof value !== "boolean") throw new Error(`The field "${key}" is a checkbox: pass true or false.`);
    if (first.checked !== value) first.click();
  } else if (first instanceof HTMLSelectElement) {
    const wanted = Array.isArray(value) ? value.map(String) : [String(value)];
    // Check the values first, not the result; the hidden blank option is not a choice.
    if (!first.multiple && !Array.from(first.options).some((o) => !o.hidden && wanted.includes(o.value))) {
      throw new Error(`The field "${key}" has no option with the value "${String(value)}".`);
    }
    for (const option of Array.from(first.options)) option.selected = wanted.includes(option.value);
    fire(first, "change");
  } else if (first.getAttribute("aria-autocomplete") === "list") {
    await chooseOptions(fixture, key, first as HTMLInputElement, Array.isArray(value) ? value : [String(value)]);
  } else {
    first.value = String(value);
    fire(first, "input");
    fire(first, "change");
  }
  await settle(fixture);
}

/** Opens a multiple autocomplete and clicks its options until exactly `labels` are chosen. */
async function chooseOptions(
  fixture: PreformsTestFixture,
  key: string,
  box: HTMLInputElement,
  labels: readonly string[],
): Promise<void> {
  box.value = "";
  box.dispatchEvent(new Event("input", { bubbles: true }));
  box.click();
  await settle(fixture);
  const list = box.ownerDocument.getElementById(box.getAttribute("aria-controls")!);
  const options = () => Array.from((list ?? root(fixture)).querySelectorAll<HTMLElement>("[role='option']"));
  const label = (o: HTMLElement) => o.textContent!.replace("✓", "").trim();
  const unknown = labels.find((wanted) => !options().some((o) => label(o) === wanted));
  if (unknown !== undefined) throw new Error(`The field "${key}" has no option labelled "${unknown}".`);
  for (let i = 0; i < options().length; i++) {
    const option = options()[i]!;
    if ((option.getAttribute("aria-selected") === "true") !== labels.includes(label(option))) {
      option.click();
      await settle(fixture);
    }
  }
  box.dispatchEvent(new Event("blur"));
}

/**
 * Submits the form, as pressing a submit button does, then settles.
 *
 * @example
 * ```ts
 * import { TestBed } from "@angular/core/testing";
 * import { fillField, submit } from "@preforms/angular/testing";
 *
 * const fixture = TestBed.createComponent(LoginPage);
 * await fillField(fixture, "email", "ada@example.com");
 * await submit(fixture); // click the submit button and settle
 *
 * declare class LoginPage {}
 * ```
 */
export async function submit(fixture: PreformsTestFixture): Promise<void> {
  const form = root(fixture).querySelector("form");
  if (!form) throw new Error("No <form> is drawn.");
  form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  await settle(fixture);
}

/**
 * The error text shown for a field, or `null` when it shows none.
 *
 * @example
 * ```ts
 * import { TestBed } from "@angular/core/testing";
 * import { fieldError, submit } from "@preforms/angular/testing";
 *
 * const fixture = TestBed.createComponent(LoginPage);
 * await submit(fixture);
 * fieldError(fixture, "email"); // "Email is required", or null when the field is valid
 *
 * declare class LoginPage {}
 * ```
 */
export function fieldError(fixture: PreformsTestFixture, key: string): string | null {
  const control = fieldControls(fixture, key)[0]!;
  const wrapper = control.closest("preforms-form-field") ?? control.parentElement;
  const error = wrapper?.querySelector(".preforms-field-error, [role='alert']");
  return error?.textContent?.trim() || null;
}

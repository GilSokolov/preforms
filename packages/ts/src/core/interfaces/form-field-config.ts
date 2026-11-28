import { AbstractFormElementConfig } from "./base-field-config";
import { PatternInput } from "./pattern-rule";
import type { FieldOptionGroup } from "../models/field-option-group";

/**
 * Base configuration for all form fields.
 *
 * This interface is framework-agnostic and describes both:
 * - static field definition (what the field is)
 * - initial runtime state (how the field behaves on load)
 *
 * Specialized fields (FieldArray, OutputField, Layout fields, etc.)
 * should extend this config with additional properties.
 */
export interface FormFieldConfig<
  T = unknown,
> extends AbstractFormElementConfig<T> {
  /**
   * Unique field identifier within the form.
   * Used for value mapping, triggers, and dependencies.
   */
  key: string;

  /**
   * Options for selectable fields (select, radio, checkbox-group, etc.).
   */
  options?: FieldOptionsInput<T>;

  /**
   * Whether the field accepts multiple values.
   * Commonly used for selects, checkboxes, or arrays.
   */
  multiple?: boolean;

  /**
   * Minimum numeric value (for number-like inputs).
   */
  min?: number;

  /**
   * Maximum numeric value (for number-like inputs).
   */
  max?: number;

  /**
   * Step increment for numeric inputs.
   */
  step?: number;

  /**
   * Maximum allowed length for text-based inputs.
   */
  maxLength?: number;

  /**
   * Minimum allowed length for text-based inputs.
   */
  minLength?: number;

  /**
   * Pattern used for validation.
   * Can be a RegExp or a string converted to RegExp by the renderer.
   */
  pattern?: PatternInput | PatternInput[];

  /**
   * Number of visible rows for multiline text inputs (textarea).
   */
  rows?: number;

  /**
   * Specifies the visible width of a text area.
   */
  cols?: number;

  /**
   * Specifies how the text in a text area is to be wrapped when submitted in a form
   */
  wrap?: "hard" | "soft";

  /**
   * defines whether the element may be checked for spelling errors.
   */
  spellcheck?: boolean;

  autocapitalize?: "on" | "off" | "none" | "words" | "characters";

  /**
   * Cleans a text value before it is stored, so validators and the submitted data see the
   * clean value. Built-ins: `trim` (applied on blur), `uppercase`, `lowercase`, `digits`;
   * a custom name comes from `providePreformsValueTransforms()`. An array runs in order.
   */
  valueTransform?: string | string[];

  /**
   * Browser autocomplete behavior.
   * Example: "on", "off", "email", "username".
   */
  autocomplete?: "on" | "off" | string;

  /**
   * width in characters
   */
  size?: number;

  /**
   *  should be pre-selected (checkbox, radio)
   */
  checked?: boolean;
}

export type FieldOptionConfig<T> = T[] | { value: T; label: string }[];

/**
 * A group of options as plain data, e.g. when a form is built from JSON.
 * Converted to a `FieldOptionGroup` by the field constructor.
 */
export interface FieldOptionGroupConfig<T> {
  label: string;
  options: (T | { value: T; label: string })[];
  disabled?: boolean;
}

/**
 * What a field's `options` config accepts: plain values, `{ value, label }`
 * objects, `FieldOption` / `FieldOptionGroup` instances, or plain
 * group objects, in any mix.
 */
export type FieldOptionsInput<T> = (
  | T
  | { value: T; label: string }
  | FieldOptionGroup<T>
  | FieldOptionGroupConfig<T>
)[];

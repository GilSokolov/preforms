import { isOptionObject } from "../../utils";
import { FieldOptionConfig } from "../interfaces";
import { FieldOption } from "./field-option";

/**
 * Represents a group of FormFieldOptions.
 * Useful for `<optgroup>` in select fields or categorized checkboxes/radios.
 *
 * @template T - The type of the option values (string, number, or custom type)
 *
 * Usage:
 * @example
 * ```ts
 * new FieldOptionGroup("Fruits", [
 *   new FieldOption("apple"),
 *   "banana", // primitive shortcut
 *   { value: "cherry", label: "Cherry" }
 * ]);
 * ```
 */
export class FieldOptionGroup<T = any> {
  /** The display label for the group */
  label: string;

  /** The options contained in this group */
  options: FieldOption<T>[];

  /** Whether the group is disabled */
  disabled: boolean;

  /**
   * Creates a new FieldOptionGroup.
   * @param label - The label for the group
   * @param options - Array of FieldOption objects or primitives (`string | number`) for convenience
   * @param disabled - Optional flag to disable the entire group
   */
  constructor(
    label: string,
    options: FieldOptionConfig<T> | (T | { value: T; label: string })[],
    disabled = false,
  ) {
    this.label = label;

    this.options = options.map((opt) => {
      if (opt instanceof FieldOption) return opt;

      if (typeof opt === "string" || typeof opt === "number") {
        return new FieldOption(opt);
      }

      if (isOptionObject<T>(opt)) {
        return new FieldOption(opt);
      }

      throw new Error(
        `Invalid option type. Must be FieldOption<T>, primitive, or { value: T; label: string }`,
      );
    });

    this.disabled = disabled;
  }
}

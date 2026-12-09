import type {
  FieldOptionConfig,
  FieldOptionGroupConfig,
  FieldOptionsInput,
} from "../core/interfaces/form-field-config";
import { FieldOption } from "../core/models/field-option";
import { FieldOptionGroup } from "../core/models/field-option-group";

/**
 * Type guard to check if an option is a FieldOptionGroup.
 *
 * @param option - The option to check
 * @returns true if the option is a group
 *
 * @example
 * ```ts
 * import { FieldOption, FieldOptionGroup, isOptionGroup } from "@preforms/ts";
 *
 * isOptionGroup(new FieldOptionGroup("EU", ["DE", "FR"])); // true
 * isOptionGroup(new FieldOption("a")); // false
 * ```
 */
export function isOptionGroup<T>(
  option: FieldOption<T> | FieldOptionGroup<T> | T,
): option is FieldOptionGroup<T> {
  return (option as FieldOptionGroup<T>).options !== undefined;
}

/**
 * Normalizes a list of options into `FieldOption` or `FieldOptionGroup` objects.
 *
 * This utility allows developers to pass options in multiple convenient forms:
 * - Raw strings or numbers (automatically converted to `FieldOption` with auto-generated labels)
 * - Pre-constructed `FieldOption` objects
 * - Pre-constructed `FieldOptionGroup` objects
 *
 * @template T - The type of the option values (string or number)
 *
 * @param options - Array of options, which can be:
 *   - `string[]` or `number[]` → converted into `FieldOption<T>`
 *   - `FieldOption<T>[]` → returned as-is
 *   - `FieldOptionGroup<T>[]` → returned as-is
 *
 * @returns An array of normalized options where every item is either:
 *   - `FieldOption<T>` or
 *   - `FieldOptionGroup<T>`
 *
 * @example
 * ```ts
 * normalizeOptions(["apple", "banana"]);
 * // returns [new FieldOption("apple"), new FieldOption("banana")]
 *
 * normalizeOptions([
 *   new FieldOption("apple"),
 *   new FieldOptionGroup("Fruits", [new FieldOption("banana")])
 * ]);
 * // returns the same array (already normalized)
 * ```
 */
export function normalizeOptions<T>(
  options: FieldOptionConfig<T> | FieldOptionsInput<T>,
): (FieldOption<T> | FieldOptionGroup<T>)[] {
  return (options as FieldOptionsInput<T>).map((opt) =>
    normalizeOption<T>(opt),
  );
}

/**
 * Normalizes one entry of an `options` list. Groups (instances or plain
 * `{ label, options }` objects) become `FieldOptionGroup`s; everything else
 * becomes a `FieldOption`.
 *
 * @example
 * ```ts
 * import { normalizeOption } from "@preforms/ts";
 *
 * const option = normalizeOption({ value: "de", label: "Germany" });
 * ```
 */
export function normalizeOption<T>(
  opt: FieldOptionsInput<T>[number],
): FieldOption<T> | FieldOptionGroup<T> {
  if (opt instanceof FieldOption || opt instanceof FieldOptionGroup) {
    return opt;
  }

  if (isOptionGroupConfig<T>(opt)) {
    return new FieldOptionGroup<T>(opt.label, opt.options, opt.disabled);
  }

  if (typeof opt === "string" || typeof opt === "number") {
    return new FieldOption<T>(opt as T);
  }

  if (isOptionObject<T>(opt)) {
    return new FieldOption<T>(opt);
  }

  throw new Error(
    `Invalid option type. Must be FieldOption<T>, FieldOptionGroup<T>, primitive, { value: T; label: string } or { label: string; options: [...] }`,
  );
}

/**
 * Expands groups into their options, for controls that have no group concept
 * (radio, autocomplete, datalist).
 *
 * @example
 * ```ts
 * import { flattenOptions, normalizeOptions } from "@preforms/ts";
 *
 * const all = flattenOptions(normalizeOptions([{ value: "a", label: "A" }]));
 * ```
 */
export function flattenOptions<T>(
  options: readonly (FieldOption<T> | FieldOptionGroup<T>)[] | undefined,
): FieldOption<T>[] {
  return (options ?? []).flatMap((o) =>
    o instanceof FieldOptionGroup ? o.options : [o],
  );
}

/**
 * A plain `{ label, options: [...] }` object (no `value`) is a group.
 *
 * @example
 * ```ts
 * import { isOptionGroupConfig } from "@preforms/ts";
 *
 * isOptionGroupConfig({ label: "EU", options: [] }); // true
 * isOptionGroupConfig({ value: "a", label: "A" }); // false
 * ```
 */
export function isOptionGroupConfig<T>(
  opt: unknown,
): opt is FieldOptionGroupConfig<T> {
  return (
    !!opt &&
    typeof opt === "object" &&
    !("value" in opt) &&
    "label" in opt &&
    Array.isArray((opt as { options?: unknown }).options)
  );
}

/**
 * @example
 * ```ts
 * import { isOptionObject } from "@preforms/ts";
 *
 * isOptionObject({ value: "a", label: "A" }); // true
 * isOptionObject("a"); // false
 * ```
 */
export function isOptionObject<T>(
  opt: any,
): opt is { value: T; label: string } {
  return opt && typeof opt === "object" && "value" in opt && "label" in opt;
}

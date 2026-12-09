/** The built-in value transforms, by the name a field config uses. */
export type ValueTransformName = "trim" | "uppercase" | "lowercase" | "digits";

/** A custom transform, registered by name in the app (see `providePreformsValueTransforms`). */
export type ValueTransformFn = (value: string) => string;

const BUILT_IN: Record<ValueTransformName, ValueTransformFn> = {
  trim: (v) => v.trim(),
  uppercase: (v) => v.toUpperCase(),
  lowercase: (v) => v.toLowerCase(),
  digits: (v) => v.replace(/\D/g, ""),
};

/**
 * Runs the named transforms over a string, in order. Anything that is not a string passes
 * through untouched. With `typing` set, `trim` is skipped: trimming while the user types
 * would eat the space they are about to follow with a letter, so it waits for blur.
 * An unknown name is reported with `console.error` and skipped.
 *
 * @example
 * ```ts
 * import { applyValueTransform } from "@preforms/ts";
 *
 * applyValueTransform(["trim", "uppercase"], "  de "); // "DE"
 * ```
 */
export function applyValueTransform(
  names: string | string[] | undefined,
  value: unknown,
  options: { typing?: boolean; custom?: Record<string, ValueTransformFn> } = {},
): unknown {
  if (!names || typeof value !== "string") return value;
  let result = value;
  for (const name of Array.isArray(names) ? names : [names]) {
    if (options.typing && name === "trim") continue;
    const fn = options.custom?.[name] ?? BUILT_IN[name as ValueTransformName];
    if (!fn) {
      console.error(`Unknown valueTransform "${name}".`);
      continue;
    }
    result = fn(result);
  }
  return result;
}

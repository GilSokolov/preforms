import { InjectionToken } from "@angular/core";
import type { ValueTransformFn } from "@preforms/ts";

/**
 * Custom value transforms by name; a field's `valueTransform` can name one.
 *
 * @example
 * ```ts
 * import { PREFORMS_VALUE_TRANSFORMS } from "@preforms/angular/core";
 *
 * // A field with `transform: "slug"` runs this.
 * const provider = {
 *   provide: PREFORMS_VALUE_TRANSFORMS,
 *   useValue: { slug: (value: string) => value.toLowerCase().replace(/\s+/g, "-") },
 * };
 * ```
 */
export const PREFORMS_VALUE_TRANSFORMS = new InjectionToken<Record<string, ValueTransformFn>>(
  "PREFORMS_VALUE_TRANSFORMS",
);

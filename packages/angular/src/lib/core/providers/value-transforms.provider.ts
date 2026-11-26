import type { Provider } from "@angular/core";
import type { ValueTransformFn } from "@preforms/ts";
import { PREFORMS_VALUE_TRANSFORMS } from "../tokens/value-transforms.token";

/**
 * Registers custom value transforms by name, so a field (or server-sent JSON) can use
 * `valueTransform: "slug"`. A custom name wins over a built-in of the same name.
 *
 * @example
 * providers: [providePreformsValueTransforms({ slug: (v) => v.trim().replace(/\s+/g, "-") })]
 */
export function providePreformsValueTransforms(
  transforms: Record<string, ValueTransformFn>,
): Provider[] {
  return [{ provide: PREFORMS_VALUE_TRANSFORMS, useValue: transforms }];
}

import { InjectionToken } from "@angular/core";
import type { ValueTransformFn } from "@preforms/ts";

/** Custom value transforms by name; a field's `valueTransform` can name one. */
export const PREFORMS_VALUE_TRANSFORMS = new InjectionToken<Record<string, ValueTransformFn>>(
  "PREFORMS_VALUE_TRANSFORMS",
);

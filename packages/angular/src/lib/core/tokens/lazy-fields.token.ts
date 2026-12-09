import { InjectionToken } from "@angular/core";
import { PreformsField } from "../models";

/**
 * @example
 * ```ts
 * import { PREFORMS_LAZY_FIELDS } from "@preforms/angular/core";
 *
 * declare class ColorFieldComponent {}
 *
 * const provider = {
 *   provide: PREFORMS_LAZY_FIELDS,
 *   useValue: [{ type: "color", loader: () => Promise.resolve(ColorFieldComponent) }],
 * };
 * ```
 */
export const PREFORMS_LAZY_FIELDS = new InjectionToken<PreformsField[]>(
  "PREFORMS_LAZY_FIELDS",
);

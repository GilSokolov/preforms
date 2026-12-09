import { PREFORMS_LAZY_FIELDS } from '../tokens';
import { PreformsField } from '../models/lazy-field.model';

/**
 * @example
 * ```ts
 * import { providePreformsLazyFields } from "@preforms/angular/core";
 *
 * declare class ColorFieldComponent {}
 *
 * // Loads the "color" field component the first time a form uses it.
 * const provider = providePreformsLazyFields([
 *   { type: "color", loader: () => Promise.resolve(ColorFieldComponent) },
 * ]);
 * ```
 */
export function providePreformsLazyFields(fields: PreformsField[]) {
  return {
    provide: PREFORMS_LAZY_FIELDS,
    useValue: fields,
  };
}

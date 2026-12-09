import { InjectionToken, Type } from '@angular/core';

/**
 * @example
 * ```ts
 * import { PREFORMS_ELEMENTS } from "@preforms/angular/core";
 *
 * declare class ColorFieldComponent {}
 *
 * // A map from `component` name to the class that draws it. Most apps use the provide* helpers instead.
 * const provider = { provide: PREFORMS_ELEMENTS, useValue: new Map([["color", ColorFieldComponent]]) };
 * ```
 */
export const PREFORMS_ELEMENTS = new InjectionToken<Map<string, Type<any>>>(
  'PREFORMS_ELEMENTS',
  {
    providedIn: 'root',
    factory: () => new Map<string, Type<any>>(),
  },
);

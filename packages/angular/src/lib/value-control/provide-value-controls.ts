import { InjectionToken, type Provider, type Type } from "@angular/core";
import { ValueControlFieldComponent } from "./value-control-field.component";

/** The registered control components by name; the name is the `control` of a `ValueControlField`. */
export const PREFORMS_VALUE_CONTROLS = new InjectionToken<Record<string, Type<unknown>>>(
  "PREFORMS_VALUE_CONTROLS",
);

/**
 * Turns on the `value-control` field and registers control components by name. A control
 * is any component with a `value` `model()` (the Signal Forms control contract); it may
 * also declare `disabled`, `readonly`, `errors`, `invalid`, `touched` and `required`
 * inputs, which are filled in. Add it next to `provideNativeForms()`.
 *
 * @example
 * bootstrapApplication(App, {
 *   providers: [providePreformsValueControls({ "star-rating": StarRating })],
 * });
 */
export function providePreformsValueControls(controls: Record<string, Type<unknown>>): Provider[] {
  return [{ provide: PREFORMS_VALUE_CONTROLS, useValue: controls }, ValueControlFieldComponent];
}

import { InjectionToken, Signal } from "@angular/core";
import type { FormTranslate } from "../utils/translate-fields";

/** The app's translation of form texts. Set it with `provideFormTranslation`. */
export interface FormTranslation {
  translate: FormTranslate;
  /**
   * Read when translating. When it is a signal (or a function that reads one), a change
   * translates the shown forms again, in place, keeping what the user typed.
   */
  language?: Signal<unknown> | (() => unknown);
}

/**
 * @example
 * ```ts
 * import { signal } from "@angular/core";
 * import { PREFORMS_FORM_TRANSLATION } from "@preforms/angular/core";
 *
 * const language = signal("de");
 * const provider = {
 *   provide: PREFORMS_FORM_TRANSLATION,
 *   useValue: { translate: (_key: string, fallback: string) => (language() === "de" ? `de: ${fallback}` : fallback), language },
 * };
 * ```
 */
export const PREFORMS_FORM_TRANSLATION = new InjectionToken<FormTranslation>("PREFORMS_FORM_TRANSLATION");

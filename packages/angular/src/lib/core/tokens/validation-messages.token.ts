import { InjectionToken } from "@angular/core";
import { FormField } from "@preforms/ts";

/** Builds the text of one failed rule, such as "is required", for a field. */
export type ValidationMessage = (field: FormField) => string;

/** Message builders by error key (`required`, `minlength`, `email`...). */
export type ValidationMessages = Partial<Record<string, ValidationMessage>>;

/**
 * Overrides for the built-in validation messages. Set it with `providePreformsValidationMessages`.
 * A key that is not listed keeps its English default.
 *
 * @example
 * ```ts
 * import { PREFORMS_VALIDATION_MESSAGES } from "@preforms/angular/core";
 *
 * const provider = {
 *   provide: PREFORMS_VALIDATION_MESSAGES,
 *   useValue: { required: (field: { label?: string }) => `${field.label} is needed` },
 * };
 * ```
 */
export const PREFORMS_VALIDATION_MESSAGES = new InjectionToken<ValidationMessages>(
  "PREFORMS_VALIDATION_MESSAGES",
);

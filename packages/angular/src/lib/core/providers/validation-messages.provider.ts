import { Provider } from "@angular/core";
import {
  PREFORMS_VALIDATION_MESSAGES,
  ValidationMessages,
} from "../tokens/validation-messages.token";

/**
 * Replaces the built-in validation messages, per error key. Keys you leave out keep their
 * English default. A message is a function of the field, so it can read `field.minLength`
 * and so on; for another language, return that language's text (from `$localize`, Transloco
 * and so on). The error line stays "<label> <message>". A message set on a rule (a
 * `validation.message`) still wins over these.
 *
 * @example
 * providePreformsValidationMessages({
 *   required: () => "ist erforderlich",
 *   minlength: (field) => `muss mindestens ${field.minLength} Zeichen haben`,
 * })
 */
export function providePreformsValidationMessages(messages: ValidationMessages): Provider {
  return { provide: PREFORMS_VALIDATION_MESSAGES, useValue: messages };
}

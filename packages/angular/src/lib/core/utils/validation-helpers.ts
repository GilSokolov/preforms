import { AbstractControl } from "@angular/forms";
import { FormElement } from "@preforms/ts";
import { DEFAULT_VALIDATION_MESSAGES } from "../validation-messages";
import type { ValidationMessages } from "../tokens/validation-messages.token";

export function getValidationMessage(
  key: string,
  field: FormElement,
  message?: string,
  overrides?: ValidationMessages | null,
): string {
  const handler = overrides?.[key] ?? DEFAULT_VALIDATION_MESSAGES[key];

  if (message) return message;

  if (handler && field.kind === "field") return handler(field);

  return "has a validation error";
}

/**
 * When a field starts showing its errors:
 * - `touched` (default): once the user has left the field, or after a submit;
 * - `dirty`: as soon as the user changes the value, or after a submit;
 * - `submit`: only after a submit attempt.
 */
export type ErrorTiming = "touched" | "dirty" | "submit";

/** Whether a control's errors may be shown yet under `timing`. */
export function errorsDue(
  control: AbstractControl,
  timing: ErrorTiming = "touched",
  submitted = false,
): boolean {
  switch (timing) {
    case "submit":
      return submitted;
    case "dirty":
      return submitted || control.dirty;
    default:
      return control.touched;
  }
}

/**
 * The visible error text for a control: the field's label followed by each failed
 * rule's message, or "" while the control is valid or its errors are not due yet
 * (see `ErrorTiming`). The one place this is built, so a field's inline error and
 * the error summary agree.
 */
export function describeErrors(
  field: FormElement,
  control: AbstractControl,
  timing: ErrorTiming = "touched",
  submitted = false,
  overrides?: ValidationMessages | null,
): string {
  const { errors } = control;
  if (!errors || !errorsDue(control, timing, submitted)) return "";

  const messages = Object.entries(errors).map(([key, value]) => {
    const message =
      typeof value === "object" && value && "message" in value
        ? value.message
        : undefined;
    return getValidationMessage(key, field, message, overrides);
  });

  return `${field.label} ${messages.join(" and ")}`;
}

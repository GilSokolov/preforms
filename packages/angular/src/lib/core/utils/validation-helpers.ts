import { AbstractControl } from "@angular/forms";
import { FormElement } from "@preforms/ts";
import { DEFAULT_VALIDATION_MESSAGES } from "../validation-messages";

export function getValidationMessage(
  key: string,
  field: FormElement,
  message?: string,
): string {
  const handler = DEFAULT_VALIDATION_MESSAGES[key];

  if (message) return message;

  if (handler && field.kind === "field") return handler(field);

  return "has a validation error";
}

/**
 * The visible error text for a control: the field's label followed by each failed
 * rule's message, or "" while the control is valid or untouched. The one place
 * this is built, so a field's inline error and the error summary agree.
 */
export function describeErrors(field: FormElement, control: AbstractControl): string {
  const { errors } = control;
  if (!errors || !control.touched) return "";

  const messages = Object.entries(errors).map(([key, value]) => {
    const message =
      typeof value === "object" && value && "message" in value
        ? value.message
        : undefined;
    return getValidationMessage(key, field, message);
  });

  return `${field.label} ${messages.join(" and ")}`;
}

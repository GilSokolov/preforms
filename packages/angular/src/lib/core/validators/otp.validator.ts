import { AbstractControl, ValidatorFn } from "@angular/forms";

/**
 * Fails with `otp` when a non-empty code is not exactly `length` characters, or, for a numeric
 * code, has a character that is not a digit. An empty control is left to `required`.
 */
export function otpValidator(length: number, numeric = true): ValidatorFn {
  return (control: AbstractControl) => {
    const value = control.value;
    if (value === null || value === undefined || value === "") return null;

    const ok =
      typeof value === "string" && value.length === length && (!numeric || /^\d+$/.test(value));
    if (ok) return null;

    return { otp: { length, message: `must be ${length} ${numeric ? "digits" : "characters"}` } };
  };
}

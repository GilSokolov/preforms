import { AbstractControl, ValidatorFn } from "@angular/forms";
import { isE164 } from "@preforms/ts";

/**
 * Fails with `phone` when a non-empty value is not E.164: a plus, a first digit that is not
 * 0, and 7 to 15 digits in all. It checks shape, not each country's numbering plan. An empty
 * control is left to `required`.
 *
 * @example
 * ```ts
 * import { FormControl } from "@angular/forms";
 * import { phoneValidator } from "@preforms/angular/core";
 *
 * new FormControl("+49301234567", phoneValidator()).valid; // true
 * new FormControl("030 1234567", phoneValidator()).valid; // false: not E.164
 * ```
 */
export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl) => {
    const value = control.value;
    if (value === null || value === undefined || value === "") return null;
    if (typeof value === "string" && isE164(value)) return null;
    return { phone: { message: "must be a valid phone number" } };
  };
}

import { AbstractControl, ValidatorFn } from "@angular/forms";

/**
 * Fails with `money` when a non-empty value is not a plain decimal amount (`"12"`, `"-0.5"`,
 * `"1234.50"`) or has more decimals than the currency allows. An empty control is left to
 * `required`; `min` and `max` are the ordinary number rules.
 */
export function moneyValidator(decimals: number): ValidatorFn {
  return (control: AbstractControl) => {
    const value = control.value;
    if (value === null || value === undefined || value === "") return null;

    const match = typeof value === "string" ? /^-?\d+(?:\.(\d+))?$/.exec(value) : null;
    if (match && (match[1]?.length ?? 0) <= decimals) return null;

    return {
      money: {
        decimals,
        message: decimals === 0 ? "must be a whole amount" : `must have at most ${decimals} decimals`,
      },
    };
  };
}

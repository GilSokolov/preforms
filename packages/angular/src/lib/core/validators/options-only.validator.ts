import { AbstractControl, ValidatorFn } from "@angular/forms";
import { flattenOptions } from "@preforms/ts";

/**
 * Fails with `option` when a non-empty value is not the value of one of the options. The
 * autocomplete stores an option's value when the user picks or types its label, so text left
 * in the control means nothing matched. An empty control is left to `required`.
 */
type Options = Parameters<typeof flattenOptions>[0];

export function optionsOnlyValidator(options: () => Options): ValidatorFn {
  return (control: AbstractControl) => {
    const value = control.value;
    if (value === null || value === undefined || value === "") return null;
    const allowed = flattenOptions(options());
    const chosen: unknown[] = Array.isArray(value) ? value : [value]; // each of a multiple's values
    if (chosen.every((v) => allowed.some((o) => o.value === v || String(o.value) === String(v)))) return null;
    return { option: { message: "must be one of the suggestions" } };
  };
}

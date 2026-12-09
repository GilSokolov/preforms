import {
  AbstractControl,
  FormArray,
  ValidationErrors,
  ValidatorFn,
} from "@angular/forms";

/**
 * @example
 * ```ts
 * import { FormArray } from "@angular/forms";
 * import { requiredArrayValidator } from "@preforms/angular/core";
 *
 * const rows = new FormArray([], requiredArrayValidator()); // invalid while it has no rows
 * ```
 */
export const requiredArrayValidator = (): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!(control instanceof FormArray)) return null;
    return control.length > 0 ? null : { required: true };
  };
};

/**
 * @example
 * ```ts
 * import { FormArray } from "@angular/forms";
 * import { minItemsValidator } from "@preforms/angular/core";
 *
 * const rows = new FormArray([], minItemsValidator(2));
 * ```
 */
export const minItemsValidator = (min: number): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!(control instanceof FormArray)) return null;
    return control.length >= min
      ? null
      : { min: { requiredLength: min, actualLength: control.length } };
  };
};

/**
 * @example
 * ```ts
 * import { FormArray } from "@angular/forms";
 * import { maxItemsValidator } from "@preforms/angular/core";
 *
 * const rows = new FormArray([], maxItemsValidator(5));
 * ```
 */
export const maxItemsValidator = (max: number): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!(control instanceof FormArray)) return null;

    return control.length <= max
      ? null
      : { max: { requiredLength: max, actualLength: control.length } };
  };
};

/**
 * @example
 * ```ts
 * import { buildUniqueByErrorMessage } from "@preforms/angular/core";
 *
 * buildUniqueByErrorMessage("email"); // a message that names the field
 * buildUniqueByErrorMessage(["first", "last"], "Already listed");
 * ```
 */
export function buildUniqueByErrorMessage(
  fieldNames: string[] | string,
  message?: string,
): string {
  const fields = Array.isArray(fieldNames) ? fieldNames.join(", ") : fieldNames;
  return message || `${fields} must be unique`;
}

/**
 * @example
 * ```ts
 * import { FormArray } from "@angular/forms";
 * import { uniqueByValidator } from "@preforms/angular/core";
 *
 * const rows = new FormArray([], uniqueByValidator("email", "Each email may appear once"));
 * ```
 */
export function uniqueByValidator(
  fieldKeys: string[] | string,
  message?: string,
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!(control instanceof FormArray)) return null;

    const seen = new Set<string>();
    const duplicates: string[] = [];

    for (const group of control.controls) {
      const key = Array.isArray(fieldKeys)
        ? fieldKeys.map((k) => (group.value as any)[k]).join("|")
        : (group.value as any)[fieldKeys];

      if (seen.has(key)) duplicates.push(key);
      else seen.add(key);
    }

    if (duplicates.length) {
      return {
        uniqueBy: {
          fields: fieldKeys,
          duplicates,
          message: buildUniqueByErrorMessage(fieldKeys, message),
        },
      };
    }

    return null;
  };
}

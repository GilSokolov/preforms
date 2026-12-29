import { Injectable } from "@angular/core";
import { AbstractControl, ValidatorFn, Validators } from "@angular/forms";
import {
  CrossFieldValidation,
  currencyDecimals,
  evaluateComparison,
  FieldArray,
  FieldKind,
  FileField,
  FormElement,
  FormField,
  Money,
  Otp,
} from "@preforms/ts";
import { optionsOnlyValidator } from "../validators/options-only.validator";
import {
  acceptValidator,
  arrayAggregateValidator,
  maxFilesValidator,
  maxFileSizeValidator,
  maxItemsValidator,
  minFileSizeValidator,
  minItemsValidator,
  moneyValidator,
  otpValidator,
  phoneValidator,
  requiredArrayValidator,
  stepValidator,
} from "../validators";
import { buildPatternValidators } from "../validators/pattern.validator";

/**
 * @example
 * ```ts
 * import { inject, Injectable } from "@angular/core";
 * import { FormValidationService } from "@preforms/angular/core";
 * import { TextField } from "@preforms/ts";
 *
 * @Injectable({ providedIn: "root" })
 * export class Checks {
 *   private readonly validation = inject(FormValidationService);
 *
 *   validatorsFor(field: TextField) {
 *     return this.validation.getValidators(field);
 *   }
 * }
 * ```
 */
@Injectable({ providedIn: "root" })
export class FormValidationService {
  getValidators(field: Partial<FormField>): ValidatorFn[] {
    const v: ValidatorFn[] = [];

    if (typeof field.max === "number") v.push(Validators.max(field.max));
    if (typeof field.min === "number") v.push(Validators.min(field.min));
    if (field.required) v.push(Validators.required);
    if (field.pattern) v.push(...buildPatternValidators(field.pattern));
    if (field.maxLength) v.push(Validators.maxLength(field.maxLength));
    if (field.minLength) v.push(Validators.minLength(field.minLength));
    // if (field.requiredTrue) v.push(Validators.requiredTrue);
    if (field.type === "email") v.push(Validators.email);
    if (field.component === "money") {
      const { currency = "USD", locale } = field as Partial<Money>;
      v.push(moneyValidator(currencyDecimals(currency, locale)));
    }
    if (field.component === "otp") {
      const { length = 6, numeric = true } = field as Partial<Otp>;
      v.push(otpValidator(length, numeric));
    }
    if (field.component === "phone") v.push(phoneValidator());
    // `multiple` implies `optionsOnly`, also for a field sent as JSON without it.
    if (field.component === "autocomplete" && (field.multiple || (field as { optionsOnly?: boolean }).optionsOnly))
      v.push(optionsOnlyValidator(() => field.options));
    if (field.type === "file") v.push(...this.getFileValidators(field as Partial<FileField>));
    if (typeof field.step === "number")
      v.push(stepValidator(field.step, field.type));

    return v;
  }

  private getFileValidators(field: Partial<FileField>): ValidatorFn[] {
    const v: ValidatorFn[] = [];
    if (field.accept) v.push(acceptValidator(field.accept));
    if (typeof field.maxSize === "number") v.push(maxFileSizeValidator(field.maxSize));
    if (typeof field.minSize === "number") v.push(minFileSizeValidator(field.minSize));
    if (typeof field.maxFiles === "number") v.push(maxFilesValidator(field.maxFiles));
    return v;
  }

  validate(
    control: AbstractControl,
    validation: CrossFieldValidation,
    value: unknown,
  ) {
    const {
      operator,
      message = "Validation failed",
      errorKey = "crossField",
    } = validation;

    const isValid = evaluateComparison(operator, control.value, value);

    if (!isValid) {
      control.setErrors({
        ...control.errors,
        [errorKey]: { message },
      });
    } else {
      const { [errorKey]: crossField, ...rest } = control.errors ?? {};
      control.setErrors(Object.keys(rest).length ? rest : null);
    }
  }

  getArrayValidators(field: Partial<FieldArray>): ValidatorFn[] {
    const validators: ValidatorFn[] = [];

    if (field.required) validators.push(requiredArrayValidator());
    if (typeof field.minItems === "number")
      validators.push(minItemsValidator(field.minItems));
    if (typeof field.maxItems === "number")
      validators.push(maxItemsValidator(field.maxItems));

    if (field.aggregates?.length) {
      validators.push(arrayAggregateValidator(field.aggregates));
    }

    return validators;
  }

  setValidators(
    control: AbstractControl,
    kind: FieldKind,
    state: Partial<FormElement>,
  ) {
    if (kind === "array") {
      control.setValidators(this.getArrayValidators(state as FieldArray));
    }

    if (kind === "field") {
      control.setValidators(this.getValidators(state as FormField));
    }
  }
}

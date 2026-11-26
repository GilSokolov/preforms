import { FormControl, type ValidatorFn } from "@angular/forms";
import { applyValueTransform, type ValueTransformFn } from "@preforms/ts";

/**
 * A control that cleans a string value as it is written (typing, `setValue`, patch), so
 * validators and the submitted data see the clean value. `trim` waits for blur, which is
 * when the control is marked touched.
 */
export class TransformingFormControl extends FormControl<unknown> {
  constructor(
    value: unknown,
    validators: ValidatorFn | ValidatorFn[] | null,
    private readonly names: string | string[],
    private readonly custom?: Record<string, ValueTransformFn>,
  ) {
    super(value, validators);
  }

  override setValue(value: unknown, options?: Parameters<FormControl["setValue"]>[1]): void {
    const next = applyValueTransform(this.names, value, { typing: true, custom: this.custom });
    // A changed value has to be written back to the view, which a typed one is not.
    super.setValue(next, next === value ? options : { ...options, emitModelToViewChange: true });
  }

  override markAsTouched(opts?: { onlySelf?: boolean }): void {
    super.markAsTouched(opts);
    // Blur: apply the rest, `trim` included.
    const next = applyValueTransform(this.names, this.value, { custom: this.custom });
    if (next !== this.value) super.setValue(next, { emitModelToViewChange: true });
  }
}

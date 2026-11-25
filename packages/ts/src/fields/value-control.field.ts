import { FormField, FormFieldConfig } from "../core";

export interface ValueControlFieldConfig<T = unknown> extends Omit<FormFieldConfig<T>, "component"> {
  /**
   * Which registered control draws this field, for example `star-rating`. It is a name,
   * so a form built on a server can pick one without shipping code.
   */
  control: string;
}

/**
 * A field drawn by a component that follows the Signal Forms control contract: a `value`
 * `model()` plus optional `disabled`, `readonly`, `errors`, `invalid`, `touched` and
 * `required` inputs. Register the component by name with `providePreformsValueControls()`.
 *
 * @example
 * new ValueControlField({ key: "stars", label: "Rating", control: "star-rating", value: 3 })
 */
export class ValueControlField<T = unknown> extends FormField<T> {
  readonly control: string;

  constructor(config: ValueControlFieldConfig<T>) {
    super({ ...config, component: "value-control" });
    this.control = config.control;
  }
}

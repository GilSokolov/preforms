import { FormField, FormFieldConfig, FieldOptionConfig } from "../../core";

export interface RadioConfig<T> extends Partial<FormFieldConfig<T>> {
  key: string;
  options: FieldOptionConfig<T>;
}

/**
 * A radio field
 *
 * Allows single selection from an options array.
 *
 * Example:
 * ```ts
 * new Radio("gender", ["male", "female"]);
 * new Radio("gender", [
 *   { value: "male", label: "Male" },
 *   { value: "female", label: "Female" }
 * ]);
 * ```
 */
export class Radio<T = string> extends FormField<T> {
  constructor(config: RadioConfig<T>);
  constructor(key: string, options: FieldOptionConfig<T>, value?: T);

  constructor(
    keyOrConfig: string | RadioConfig<T>,
    options?: FieldOptionConfig<T>,
    value?: T,
  ) {
    const config: RadioConfig<T> =
      typeof keyOrConfig === "string"
        ? { key: keyOrConfig, options: options!, value }
        : keyOrConfig;

    super({
      ...config,
      component: "radio",
    });
  }
}

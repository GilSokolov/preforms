import { FormField, FormFieldConfig, FormFieldOptionsInput } from "../../core";

type SelectConfig<T> = Omit<FormFieldConfig<T>, "component"> & {
  /**
   * Show each chosen value as a removable chip. Only meaningful with `multiple`; a plain
   * boolean, so it survives a round trip through JSON.
   */
  chips?: boolean;
};

/**
 * A generic select/dropdown field.
 *
 * Extends `FormField<T>` and enforces `component = "select"`.
 * Supports generic value types (`string` or `number`).
 *
 * @example
 * // Using a key string
 * const countrySelect = new SelectField("country", "USA", true);
 *
 * // Using full configuration
 * const ratingSelect = new SelectField<number>({
 *   key: "rating",
 *   label: "Rating",
 *   value: 3,
 *   options: [1, 2, 3, 4, 5],
 *   required: true,
 * });
 *
 * @template T - Type of the selectable values (`string` or `number`).
 */
export class SelectField<
  T extends string | number = string,
> extends FormField<T> {
  /** Show each chosen value as a removable chip (with `multiple`). */
  chips?: boolean;

  constructor(config: SelectConfig<T>, value?: T);
  constructor(key: string, options: FormFieldOptionsInput<T>, value?: T);

  constructor(
    keyOrConfig: string | SelectConfig<T>,
    valueOrOptions?: T | FormFieldOptionsInput<T>,
    value?: T,
  ) {
    const config: SelectConfig<T> =
      typeof keyOrConfig === "string"
        ? {
            key: keyOrConfig,
            value,
            options: valueOrOptions as FormFieldOptionsInput<T>,
          }
        : keyOrConfig;

    super({
      ...config,
      key: config.key,
      component: "select",
    });

    this.chips = config.chips;
  }
}

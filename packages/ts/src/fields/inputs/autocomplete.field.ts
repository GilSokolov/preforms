import { FieldOptionsInput, FormField, FormFieldConfig } from "../../core";

/** The value of an autocomplete: one string, or with `multiple` the chosen options' values. */
export type AutocompleteValue<T, M extends boolean> = M extends true ? T[] : string;

/**
 * Configuration for Autocomplete
 */
export interface AutocompleteConfig<
  T extends string | number = string,
  M extends boolean = false,
> extends Omit<FormFieldConfig<AutocompleteValue<T, M>>, "options" | "multiple"> {
  /**
   * List of options to show in the autocomplete dropdown.
   * Can be a string array or FieldOption array.
   */
  options: FieldOptionsInput<T>;

  /**
   * Choose several options, shown as removable chips. The value is an array that keeps each
   * option's own type, and only listed options can be chosen (`optionsOnly` is always on).
   */
  multiple?: M;

  /**
   * Optional maximum number of suggestions to display. Defaults to 5; with `multiple` there
   * is no limit unless one is set.
   */
  maxSuggestions?: number;

  /**
   * When true, a non-empty value must be one of the options (by value or label), so a typo
   * fails validation. Off by default: an autocomplete suggests rather than restricts.
   * `Country` and `Timezone` turn it on.
   */
  optionsOnly?: boolean;
}

/**
 * Autocomplete allows the user to type freely and see a filtered list of options. With
 * `multiple` it is a searchable multi-select.
 *
 * @example
 * ```ts
 * new Autocomplete("country", ["Cyprus", "France", "Germany"]);
 *
 * new Autocomplete("country", [
 *   { value: "CY", label: "Cyprus" },
 *   { value: "FR", label: "France" },
 * ]);
 *
 * // The value is a number[].
 * new Autocomplete("unitIds", [{ value: 1, label: "Sales" }], { multiple: true });
 * ```
 */
export class Autocomplete<
  T extends string | number = string,
  M extends boolean = false,
> extends FormField<AutocompleteValue<T, M>> {
  maxSuggestions?: number;
  optionsOnly?: boolean;

  constructor(
    key: string,
    options: FieldOptionsInput<T>,
    config: Partial<AutocompleteConfig<T, M>> = {},
  ) {
    const multiple = config.multiple === true;

    super({
      ...config,
      key,
      value: config.value ?? (multiple ? [] : ""),
      options,
      component: "autocomplete",
    } as FormFieldConfig<any>);

    this.maxSuggestions = config.maxSuggestions ?? (multiple ? undefined : 5); // default limit
    this.optionsOnly = multiple || config.optionsOnly;
  }
}

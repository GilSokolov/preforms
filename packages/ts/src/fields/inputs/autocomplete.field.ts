import { FieldOptionsInput, FormField, FormFieldConfig } from "../../core";

/**
 * Configuration for Autocomplete
 */
export interface AutocompleteConfig extends FormFieldConfig<string> {
  /**
   * List of options to show in the autocomplete dropdown.
   * Can be a string array or FieldOption array.
   */
  options: FieldOptionsInput<string>;

  /** Optional maximum number of suggestions to display */
  maxSuggestions?: number;

  /**
   * When true, a non-empty value must be one of the options (by value or label), so a typo
   * fails validation. Off by default: an autocomplete suggests rather than restricts.
   * `Country` and `Timezone` turn it on.
   */
  optionsOnly?: boolean;
}

/**
 * Autocomplete allows the user to type freely and see a filtered list of options.
 *
 * @example
 * ```ts
 * new Autocomplete("country", ["Cyprus", "France", "Germany"]);
 *
 * new Autocomplete("country", [
 *   { value: "CY", label: "Cyprus" },
 *   { value: "FR", label: "France" },
 * ]);
 * ```
 */
export class Autocomplete extends FormField<string> {
  maxSuggestions?: number;
  optionsOnly?: boolean;

  constructor(
    key: string,
    options: FieldOptionsInput<string>,
    config: Partial<AutocompleteConfig> = {},
  ) {
    super({
      ...config,
      key,
      value: config.value ?? "",
      options,
      component: "autocomplete",
    });

    this.maxSuggestions = config.maxSuggestions ?? 5; // default limit
    this.optionsOnly = config.optionsOnly;
  }
}

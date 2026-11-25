import { FormFieldOption, FormField, FormFieldConfig } from "../../core";

/**
 * Configuration for Autocomplete
 */
export interface AutocompleteFieldConfig extends FormFieldConfig<string> {
  /**
   * List of options to show in the autocomplete dropdown.
   * Can be a string array or FormFieldOption array.
   */
  options: string[] | FormFieldOption[];

  /** Optional maximum number of suggestions to display */
  maxSuggestions?: number;
}

/**
 * Autocomplete allows the user to type freely and see a filtered list of options.
 *
 * Example:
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

  constructor(
    key: string,
    options: string[] | FormFieldOption[],
    config: Partial<AutocompleteFieldConfig> = {},
  ) {
    super({
      ...config,
      key,
      value: config.value ?? "",
      options,
      component: "autocomplete",
    });

    this.maxSuggestions = config.maxSuggestions ?? 5; // default limit
  }
}

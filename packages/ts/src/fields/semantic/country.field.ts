import { Autocomplete, AutocompleteConfig } from "../inputs/autocomplete.field";

import COUNTRY_LIST from "../../../../data/countries.json";
import { TextFieldConfig } from "../inputs";

/**
 * A pre-configured autocomplete field for choosing a country: the user types and the list filters.
 *
 * Extends `Autocomplete` and enforces:
 * - `key = "country"`
 * - Options defaulting to a predefined `COUNTRY_LIST`
 *
 * @example
 * // Using a default value
 * const countryField = new Country("USA", true);
 *
 * // Using a full configuration
 * const countryFieldConfig = new Country({
 *   value: "Canada",
 *   label: "Select Country",
 *   required: true,
 *   options: ["Canada", "USA", "Mexico"],
 * });
 *
 * @remarks
 * The field value is a string representing the selected country code or name.
 * You can override the default `COUNTRY_LIST` by providing your own `options`.
 * `optionsOnly` is on, so text that matches no option fails validation; set `optionsOnly: false` to allow free text.
 */
export class Country extends Autocomplete {
  constructor(
    configOrValue: string | TextFieldConfig = "",
    required = true,
  ) {
    const config: TextFieldConfig =
      typeof configOrValue === "string"
        ? { value: configOrValue, required }
        : configOrValue;

    super("country", config.options ?? COUNTRY_LIST, { optionsOnly: true, ...(config as Partial<AutocompleteConfig>), key: "country" });
  }
}

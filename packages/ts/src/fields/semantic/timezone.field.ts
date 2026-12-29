import { FieldOption } from "../../core";
import TIMEZONE_LIST from "../../../../data/timezones.json";
import { TextFieldConfig } from "../inputs";
import { Autocomplete, AutocompleteConfig } from "../inputs/autocomplete.field";

/**
 * A pre-configured autocomplete field for choosing an IANA time zone: the user types and the
 * 400-odd zones filter.
 *
 * Extends `Autocomplete` and enforces:
 * - `key = "timezone"` (override it with `key`)
 * - Options defaulting to the built-in IANA list (`Europe/Oslo`, `America/New_York`...)
 *
 * @example
 * // Using a default value
 * const tz = new Timezone("Europe/Oslo");
 *
 * // Using a full configuration
 * const tzConfig = new Timezone({
 *   value: "America/New_York",
 *   label: "Time zone",
 *   options: ["America/New_York", "America/Chicago", "America/Los_Angeles"],
 * });
 *
 * @remarks
 * The value is the IANA zone id, which `Intl.DateTimeFormat` and most server
 * libraries accept. `optionsOnly` is on, so text that matches no zone fails validation; set `optionsOnly: false` to allow free text. The label shows the id with underscores as spaces. Provide
 * your own `options` to narrow the list.
 */
export class Timezone extends Autocomplete {
  constructor(configOrValue: string | TextFieldConfig = "", required = true) {
    const config: TextFieldConfig =
      typeof configOrValue === "string"
        ? { value: configOrValue, required }
        : configOrValue;

    super(
      config.key ?? "timezone",
      config.options ??
        TIMEZONE_LIST.map((id) => new FieldOption(id, id.replace(/_/g, " "))),
      { label: "Time zone", optionsOnly: true, ...(config as Partial<AutocompleteConfig>) },
    );
  }
}

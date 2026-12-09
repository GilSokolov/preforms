import { InputField, TextFieldConfig } from "../inputs";

/**
 * Phone number input field.
 *
 * A semantic wrapper around {@link InputField} that:
 * - Sets the field key to `"phoneNumber"`
 * - Uses input type `"tel"` for phone number entry
 * - Defaults `component` to `"input"`
 * - Is required by default
 * - Accepts either a raw string value or a full field configuration
 *
 * This is a plain text box with no country picker and no format check. For a country
 * picker and E.164 validation, use {@link Phone} instead.
 *
 * @example
 * ```ts
 * import { Telephone } from "@preforms/ts";
 *
 * new Telephone({ label: "Mobile" });
 * ```
 */
export class Telephone extends InputField<string> {
  /**
   * @param configOrValue - Initial phone number value or full field configuration
   * @param required - Whether the field is required (defaults to true)
   */
  constructor(
    configOrValue: string | TextFieldConfig = "",
    required = true,
  ) {
    const config: TextFieldConfig =
      typeof configOrValue === "string"
        ? { value: configOrValue, required }
        : configOrValue;

    super({ key: "phoneNumber", autocomplete: "tel", type: "tel", ...config });
  }
}

import { TextField, TextFieldConfig } from "../inputs/text.field";

/**
 * Postal code / ZIP code text field.
 *
 * A semantic wrapper around {@link TextField} that:
 * - Defaults the field key to `"postalCode"`
 * - Is required by default
 * - Accepts either a raw string value or a full field configuration
 *
 * @example
 * ```ts
 * import { PostalCode } from "@preforms/ts";
 *
 * new PostalCode({ label: "ZIP code" });
 * ```
 */
export class PostalCode extends TextField {
  /**
   * @param configOrValue - Initial postal code value or full field configuration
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

    super({
      key: "postalCode",
      autocomplete: "postal-code",
      aria: { "aria-label": "Postal Code" },
      ...config,
    });
  }
}

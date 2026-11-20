import { TextField, TextFieldConfigDerived } from "../inputs/text-field";

/**
 * Street address text field.
 *
 * A semantic wrapper around {@link TextField} that:
 * - Defaults the field key to `"street"`
 * - Is required by default
 * - Accepts either a raw string value or a full field configuration
 */
export class Street extends TextField {
  /**
   * @param configOrValue - Initial street address value or full field configuration
   * @param required - Whether the field is required (defaults to true)
   */
  constructor(
    configOrValue: string | TextFieldConfigDerived = "",
    required = true,
  ) {
    const config: TextFieldConfigDerived =
      typeof configOrValue === "string"
        ? { value: configOrValue, required }
        : configOrValue;

    super({
      key: "street",
      autocomplete: "street-address",
      aria: { "aria-label": "Street" },
      ...config,
    });
  }
}

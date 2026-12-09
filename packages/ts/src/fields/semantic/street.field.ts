import { TextField, TextFieldConfig } from "../inputs/text.field";

/**
 * Street address text field.
 *
 * A semantic wrapper around {@link TextField} that:
 * - Defaults the field key to `"street"`
 * - Is required by default
 * - Accepts either a raw string value or a full field configuration
 *
 * @example
 * ```ts
 * import { Street } from "@preforms/ts";
 *
 * new Street({ label: "Street address" });
 * ```
 */
export class Street extends TextField {
  /**
   * @param configOrValue - Initial street address value or full field configuration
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
      key: "street",
      autocomplete: "street-address",
      aria: { "aria-label": "Street" },
      ...config,
    });
  }
}

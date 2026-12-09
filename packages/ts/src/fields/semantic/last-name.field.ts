import { TextField, TextFieldConfig } from "../inputs/text.field";

/**
 * Last name text field.
 *
 * A semantic wrapper around {@link TextField} that:
 * - Defaults the field key to `"lastName"`
 * - Is required by default
 * - Accepts either a raw string value or a full field configuration
 *
 * @example
 * ```ts
 * import { LastName } from "@preforms/ts";
 *
 * new LastName({ label: "Family name" });
 * ```
 */
export class LastName extends TextField {
  /**
   * @param configOrValue - Initial last name value or full field configuration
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
      key: "lastName",
      autocomplete: "family-name",
      aria: { "aria-label": "Last Name" },
      ...config,
    });
  }
}

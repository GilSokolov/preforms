import { TextField, TextFieldConfig } from "../inputs/text.field";

/**
 * Full name text field.
 *
 * A semantic wrapper around {@link TextField} that:
 * - Defaults the field key to `"fullName"`
 * - Is required by default
 * - Accepts either a raw string value or a full field configuration
 *
 * @example
 * ```ts
 * import { FullName } from "@preforms/ts";
 *
 * new FullName({ label: "Your full name" });
 * ```
 */
export class FullName extends TextField {
  /**
   * @param configOrValue - Initial full name value or full field configuration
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
      key: "fullName",
      autocomplete: "name",
      aria: { "aria-label": "Full Name" },
      ...config,
    });
  }
}

import { TextField, TextFieldConfig } from "../inputs/text.field";

/**
 * First name text field.
 *
 * A semantic wrapper around {@link TextField} that:
 * - Defaults the field key to `"firstName"`
 * - Is required by default
 * - Accepts either a raw string value or a full field configuration
 *
 * @example
 * ```ts
 * import { FirstName } from "@preforms/ts";
 *
 * new FirstName({ label: "Given name" });
 * ```
 */
export class FirstName extends TextField {
  /**
   * @param configOrValue - Initial first name value or full field configuration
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
      key: "firstName",
      autocomplete: "given-name",
      aria: { "aria-label": "First Name" },
      ...config,
    });
  }
}

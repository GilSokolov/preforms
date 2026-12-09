import { TextField, TextFieldConfig } from "../inputs/text.field";

/**
 * Name text field.
 *
 * A semantic wrapper around {@link TextField} that:
 * - Represents a generic "name" value
 * - Defaults the field key to `"name"`
 * - Is required by default
 * - Accepts either a raw string value or a full field configuration
 *
 * @example
 * ```ts
 * import { Name } from "@preforms/ts";
 *
 * new Name({ label: "Name" });
 * ```
 */
export class Name extends TextField {
  /**
   * @param configOrValue - Initial name value or full field configuration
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
      key: "name",
      autocomplete: "name",
      aria: { "aria-label": "Name" },
      ...config,
    });
  }
}

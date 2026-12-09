import { TextFieldConfig } from "../inputs";
import { InputField } from "../inputs/input.field";

/**
 * Email input field with built-in browser validation.
 *
 * This is a semantic wrapper around {@link InputField} that configures
 * the input type as `"email"` and defaults the field key to `"email"`.
 *
 * @example
 * ```ts
 * import { Email } from "@preforms/ts";
 *
 * new Email(); // required, key "email"
 * new Email({ label: "Work email", required: false });
 * ```
 */
export class Email extends InputField<string> {
  /**
   * @param configOrValue - Initial email value or full field configuration
   * @param required - Whether the email field is required (defaults to true)
   */
  constructor(
    configOrValue: string | TextFieldConfig = "",
    required = true,
  ) {
    const config: TextFieldConfig =
      typeof configOrValue === "string"
        ? { value: configOrValue, required }
        : configOrValue;

    super({ key: "email", autocomplete: "email", ...config, type: "email" });
  }
}

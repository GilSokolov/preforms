import { TextFieldConfig } from "../inputs";
import { Textarea } from "../inputs/textarea.field";

/**
 * Multiline text field for longer free-form input such as descriptions,
 * notes, or comments.
 *
 * This is a semantic wrapper around {@link Textarea} with a predefined
 * field key of `"description"`.
 *
 * @example
 * ```ts
 * import { Description } from "@preforms/ts";
 *
 * new Description({ label: "About you", rows: 4 });
 * ```
 */
export class Description extends Textarea {
  /**
   * @param configOrValue - Initial field value or full field configuration
   * @param required - Whether the field is required when a raw value is provided
   */
  constructor(
    configOrValue: string | TextFieldConfig = "",
    required = false,
  ) {
    const config: TextFieldConfig =
      typeof configOrValue === "string"
        ? { value: configOrValue, required }
        : configOrValue;

    super({
      key: "description",
      aria: { "aria-label": "Description" },
      ...config,
    });
  }
}

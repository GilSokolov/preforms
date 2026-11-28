import { Radio, TextFieldConfig } from "../inputs";

/**
 * Gender field.
 *
 * Pre-configured Radio for user's gender.
 * Default options: "male", "female".
 *
 * @example
 * const gender = new Gender("male");
 * console.log(gender.value); // "male"
 */
export class Gender extends Radio {
  static OPTIONS = ["male", "female"];

  constructor(
    configOrValue: string | TextFieldConfig = "",
    required = false,
  ) {
    const config: TextFieldConfig =
      typeof configOrValue === "string"
        ? { value: configOrValue, required }
        : configOrValue;

    super({
      ...config,
      key: "gender",
      options: Gender.OPTIONS,
      aria: { "aria-label": "Gender" },
    });
  }
}

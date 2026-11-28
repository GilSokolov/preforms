import { TextField, TextFieldConfig } from "../inputs";

/**
 * Middle name field.
 *
 * Pre-configured TextField for a user's middle name.
 *
 * @example
 * const middleName = new MiddleName("Alan");
 * console.log(middleName.value); // "Alan"
 */
export class MiddleName extends TextField {
  constructor(
    configOrValue: string | TextFieldConfig = "",
    required = false,
  ) {
    const config: TextFieldConfig =
      typeof configOrValue === "string"
        ? { value: configOrValue, required }
        : configOrValue;

    super({
      key: "middleName",
      autocomplete: "additional-name",
      aria: { "aria-label": "Middle Name" },
      ...config,
    });
  }
}

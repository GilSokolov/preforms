import { TextField, TextFieldConfig } from "../inputs/text.field";

/**
 * State / province text field.
 *
 * A semantic wrapper around {@link TextField} that:
 * - Defaults the field key to `"state"`
 * - Is optional by default
 * - Accepts either a raw string value or a full field configuration
 *
 * @example
 * ```ts
 * import { State } from "@preforms/ts";
 *
 * new State({ label: "State" });
 * ```
 */
export class State extends TextField {
  /**
   * @param configOrValue - Initial state value or full field configuration
   * @param required - Whether the field is required (defaults to false)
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
      key: "state",
      autocomplete: "address-level1",
      aria: { "aria-label": "State" },
      ...config,
    });
  }
}

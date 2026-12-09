import { FieldButton, FieldButtonConfig } from "../core/models/field-button";

/**
 * A button to submit the form.
 *
 * Can be instantiated with a label string or full config.
 *
 * @example
 * ```ts
 * new Submit(); // label defaults to "Submit"
 * new Submit("Save"); // label set to "Save"
 * new Submit({ key: "saveBtn", className: "primary" });
 * ```
 */
export class Submit extends FieldButton {
  constructor(labelOrConfig: string | Partial<FieldButtonConfig> = "Submit") {
    const config: Partial<FieldButtonConfig> =
      typeof labelOrConfig === "string"
        ? { type: "submit", label: labelOrConfig }
        : labelOrConfig;

    super({
      ...config,
      type: "submit",
    });
  }
}

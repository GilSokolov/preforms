import { FieldButton, FieldButtonConfig } from "../core/models/field-button";

/**
 * A button to confirm or save an action.
 *
 * Can optionally trigger form submission, save callbacks, or dialog toggling.
 * Defaults to `type="submit"` and label `"Confirm"`.
 *
 * @example
 * ```ts
 * new Confirm(); // label: "Confirm"
 * new Confirm("Save"); // label: "Save"
 * new Confirm({ key: "confirmBtn", className: "primary" });
 * ```
 */
export class Confirm extends FieldButton {
  constructor(labelOrConfig: string | Partial<FieldButtonConfig> = "Confirm") {
    const config: Partial<FieldButtonConfig> =
      typeof labelOrConfig === "string"
        ? { label: labelOrConfig, type: "submit" }
        : labelOrConfig;

    super({
      ...config,
      type: config.type ?? "submit",
    });
  }
}

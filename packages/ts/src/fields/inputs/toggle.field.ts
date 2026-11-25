import { FormField } from "../../core";
import { InputFieldConfigDerived } from "./input.field";

/**
 * Toggle represents a boolean on/off switch.
 *
 * Semantically different from Checkbox:
 * - Toggle → enable/disable, on/off
 * - Checkbox → accept/confirm
 *
 * Examples:
 * ```ts
 * new Toggle("enableNotifications", setting?.enableNotifications);
 *
 * new Toggle({
 *   key: "darkMode",
 *   label: "Dark mode",
 *   value: true,
 * });
 * ```
 */
export class Toggle extends FormField<boolean> {
  constructor(
    keyOrConfig: string | InputFieldConfigDerived<boolean>,
    value = false,
  ) {
    const config: InputFieldConfigDerived<boolean> =
      typeof keyOrConfig === "string" ? { key: keyOrConfig } : keyOrConfig;

    super({
      value,
      ...config,
      component: "toggle",
    });
  }
}

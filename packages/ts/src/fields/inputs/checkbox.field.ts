import { FormField } from "../../core";
import { FixedTypeInputConfig } from "./input.field";

/**
 * A single checkbox field
 *
 * Can be instantiated with a label string or full config
 *
 * Example:
 * ```ts
 * new Checkbox("Accept Terms");
 * new Checkbox({ key: "acceptTerms", value: true });
 * ```
 */
export class Checkbox<T = boolean> extends FormField<T> {
  constructor(keyOrConfig: string | FixedTypeInputConfig<T>, value?: T) {
    const config: FixedTypeInputConfig<T> =
      typeof keyOrConfig === "string"
        ? { key: keyOrConfig, value }
        : keyOrConfig;

    super({
      ...config,
      type: "checkbox",
      component: "checkbox",
    });
  }
}

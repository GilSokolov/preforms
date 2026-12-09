import { FieldDecorative, AbstractFormElementConfig } from "../core";

/**
 * @example
 * ```ts
 * import { Spacer } from "@preforms/ts";
 *
 * new Spacer();
 * ```
 */
export class Spacer extends FieldDecorative {
  constructor(config: Partial<AbstractFormElementConfig> = {}) {
    super({
      ...config,
      component: "spacer",
    });
  }
}

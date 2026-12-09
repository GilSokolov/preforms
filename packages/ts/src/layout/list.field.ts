import { FieldDecorative } from "../core";

export interface ListConfig extends Partial<FieldDecorative> {
  options: string[];
}

/**
 * @example
 * ```ts
 * import { List } from "@preforms/ts";
 *
 * new List(["One", "Two"]);
 * ```
 */
export class List extends FieldDecorative {
  options: string[];
  constructor(optionsOrConfig: string[] | ListConfig) {
    const config: ListConfig = Array.isArray(optionsOrConfig)
      ? { options: optionsOrConfig }
      : optionsOrConfig;

    super({
      className: config.className || "preforms-form-list",
      ...config,
      component: "list",
    });

    this.options = config.options;
  }
}

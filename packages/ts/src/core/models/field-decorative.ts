import { AbstractFormElementConfig } from "../interfaces";
import { AbstractFormElement } from "./abstract-form-element";

/**
 * @example
 * ```ts
 * import { FieldDecorative } from "@preforms/ts";
 *
 * new FieldDecorative({ component: "caption", label: "Fields marked * are required" });
 * ```
 */
export class FieldDecorative extends AbstractFormElement {
  kind = "decorative" as const;

  constructor(config: AbstractFormElementConfig) {
    super(config);
  }
}

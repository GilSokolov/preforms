import { FieldWrapperConfig, FormElement } from "../interfaces";

import { AbstractFormElement } from "./abstract-form-element";

/**
 * @example
 * ```ts
 * import { FieldWrapper, TextField } from "@preforms/ts";
 *
 * new FieldWrapper({ key: "card", component: "fieldset", fields: [new TextField({ key: "name" })] });
 * ```
 */
export class FieldWrapper<T = any> extends AbstractFormElement<T> {
  kind = "wrapper" as const;
  fields: FormElement[];

  constructor(config: FieldWrapperConfig<T>) {
    super({ component: "wrapper", ...config });

    this.fields = config.fields;
  }
}

import { FieldDecorative } from "../core";

export interface ListConfig extends Partial<FieldDecorative> {
  options: string[];
}

export class List extends FieldDecorative {
  options: string[];
  constructor(optionsOrConfig: string[] | ListConfig) {
    const config: ListConfig = Array.isArray(optionsOrConfig)
      ? { options: optionsOrConfig }
      : optionsOrConfig;

    super({
      className: config.className || "form-list",
      ...config,
      component: "form-list",
    });

    this.options = config.options;
  }
}

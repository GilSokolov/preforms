import { FieldDecorative } from "../core";

export interface FormImageConfig extends Partial<FieldDecorative> {
  src: string;
  alt?: string;
  width?: string;
  height?: string;
}

/**
 * @example
 * ```ts
 * import { FormImage } from "@preforms/ts";
 *
 * new FormImage({ src: "/logo.png", alt: "Company logo" });
 * ```
 */
export class FormImage extends FieldDecorative {
  src: string;
  alt?: string;
  width?: string;
  height?: string;

  constructor(srcOrConfig: string | FormImageConfig) {
    const config: FormImageConfig =
      typeof srcOrConfig === "string" ? { src: srcOrConfig } : srcOrConfig;

    super({
      className: config.className || "preforms-form-image",
      ...config,
      component: "form-image",
    });

    this.src = config.src;
    this.alt = config.alt;
    this.width = config.width;
    this.height = config.height;
  }
}

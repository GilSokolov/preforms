import { FormFieldConfig, FieldDecorative } from "../core";

/**
 * Enumeration for form title heading levels.
 *
 * Maps directly to HTML heading tags H1–H6.
 *
 * @example
 * ```ts
 * import { TitleLevel } from "@preforms/ts";
 *
 * const level: TitleLevel = TitleLevel.H2;
 * ```
 */
export enum TitleLevel {
  H1 = 1,
  H2,
  H3,
  H4,
  H5,
  H6,
}

/**
 * A display-only title/heading for forms.
 *
 * Extends `FormField<string>` to integrate with form layout and rendering,
 * but does not accept user input.
 *
 * @example
 * // Simple title
 * const title = new Title("User Information");
 *
 * // Title with specific heading level
 * const sectionTitle = new Title("Address Details", TitleLevel.H2);
 *
 * @remarks
 * The `level` property controls which HTML heading tag is used (H1–H6).
 * Useful for organizing complex forms into sections.
 */
export class Title extends FieldDecorative {
  /** Heading level for the title (H1–H6) */
  level: TitleLevel;

  /**
   * Constructs a new `Title`.
   *
   * @param valueOrConfig - Either a string representing the title text,
   *                        or a full field configuration object.
   * @param level - Optional heading level, default is `H1`.
   */
  constructor(
    valueOrConfig:
      | string
      | (Partial<FieldDecorative> & { level?: TitleLevel }),
    level?: TitleLevel,
  ) {
    const config: any =
      typeof valueOrConfig === "string"
        ? { value: valueOrConfig, level }
        : valueOrConfig;

    const resolvedLevel = config.level || TitleLevel.H1;

    super({
      className: config.className || "preforms-form-title",
      ...config,
      component: "title",
    });

    this.level = resolvedLevel;
  }
}

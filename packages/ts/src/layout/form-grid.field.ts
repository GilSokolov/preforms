import { FormElement, FieldWrapperConfig, FieldWrapper } from "../core";

/**
 * Configuration options for a `FormGrid`.
 *
 * Extends {@link FieldWrapperConfig} to inherit standard field properties
 * such as `key`, `label`, `value`, `required`, etc.
 *
 * Additional layout-specific properties:
 *
 * @property columns - Defines the CSS grid columns. Example: "1fr 2fr 1fr".
 * @property gap - Defines the spacing between grid items. Example: "1rem", "8px".
 */
export interface FormGridConfig extends Omit<FieldWrapperConfig, "component"> {
  columns?: string;
  rows?: string;
  gap?: string;
  /**
   * Lines up label, description, control and hint across the cells of each grid
   * row, so controls align whatever text surrounds them. `rows` is ignored and
   * `gap` sets the column gap only; vertical spacing comes from the fields.
   */
  alignControls?: boolean;
}

/**
 * A form field container that arranges child fields in a CSS grid layout.
 *
 * Extends `FormFieldGroup<T>` and enforces `component = "form-grid"`.
 * Allows specifying column widths and spacing between fields for flexible layouts.
 *
 * @example
 * // Overload 1: fields + optional config
 * const contactFormGrid = new FormGrid(
 *   [new FirstName(), new LastName()]
 * );
 *
 * @example
 * const contactFormGrid = new FormGrid({
 *   fields: [
 *     new FirstName(),
 *     new LastName(),
 *     new Email(),
 *   ],
 *   columns: "1fr 2fr",
 *   gap: "1.5rem",
 * });
 *
 * @template T - The shape of the grouped value object.
 */
export class FormGrid extends FieldWrapper {
  /** CSS grid template columns (default: "1fr") */
  columns: string;

  rows: string;

  /** CSS gap between fields (default: "1rem") */
  gap: string;

  /** Align controls across each grid row (default: false) */
  alignControls: boolean;

  constructor(fields: FormElement[], config?: Partial<FormGridConfig>);
  constructor(config: FormGridConfig);

  constructor(
    fieldsOrConfig: FormElement[] | FormGridConfig,
    maybeConfig: Partial<FormGridConfig> = {},
  ) {
    const config: FormGridConfig = Array.isArray(fieldsOrConfig)
      ? {
          ...maybeConfig,
          fields: fieldsOrConfig,
        }
      : fieldsOrConfig;

    super({
      ...config,
      component: "form-grid",
    });

    this.columns = config.columns || "1fr";
    this.rows = config.rows || "1fr";
    this.gap = config.gap || "1rem";
    this.alignControls = config.alignControls ?? false;
  }
}

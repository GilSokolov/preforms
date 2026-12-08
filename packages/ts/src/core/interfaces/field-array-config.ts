import { ArrayAggregate } from "./array-aggregate";
import { AbstractFormElementConfig } from "./base-field-config";
import { FormElement } from "./form-element";
import { Optional } from "./optional";

/**
 * Base configuration for all form fields.
 *
 * This interface is framework-agnostic and describes both:
 * - static field definition (what the field is)
 * - initial runtime state (how the field behaves on load)
 *
 * Specialized fields (FieldArray, OutputField, Layout fields, etc.)
 * should extend this config with additional properties.
 */
export interface FieldArrayConfig<T = unknown> extends Optional<
  AbstractFormElementConfig<T[]>,
  "component"
> {
  key: string;
  /**
   * Child fields for container or layout fields
   * (fieldset, form-row, grid, group, etc.).
   */
  fields: FormElement[];

  /**
   * Template that defines the structure of each item in the array.
   *
   * Each FormField should correspond to a property of `T`
   * and use the appropriate value type.
   */

  /**
   * Aggregation/validation rules applied to the array.
   * Examples: sum, count, avg, uniqueness constraints.
   */
  aggregates?: ArrayAggregate[];

  /** Minimum number of items allowed in the array */
  minItems?: number;

  /** Maximum number of items allowed in the array */
  maxItems?: number;

  /**
   * How many empty rows the array starts with, when the initial value has fewer. Without
   * it, `minItems` sets the number of starting rows; capped by `maxItems`.
   */
  defaultRows?: number;

  /**
   * For a long array: draw the rows from this position on only when they scroll into view
   * (`@defer (on viewport)`), keeping the space of a row until then. The rows still exist in
   * the form, so values, validation and submit cover all of them, and a submit with an error
   * in the array draws every row. Off by default (every row is drawn). A deferred row is not
   * in the DOM until then, so the browser's find and a screen reader skip it.
   */
  deferRowsAfter?: number;

  /**
   * Property key of `T` used to enforce uniqueness
   * across array items.
   */
  uniqueBy?: keyof T & string;

  addButton?: boolean;
  removeButton?: boolean;
}

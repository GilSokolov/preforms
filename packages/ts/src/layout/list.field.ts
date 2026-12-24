import { FieldDecorative } from "../core";

/** The settings of one row of a `List`. All plain data, so a row can be written as JSON. */
export interface ListItemConfig {
  /** The row's text. */
  label: string;
  /** Text at the end of the row, already formatted (`"495.00 USD"`). */
  value?: string;
  /** An icon before the label, drawn by the app's icon view; decoration only. */
  icon?: string;
  /** Highlights the row, for a total. */
  prominent?: boolean;
}

/**
 * A row of a `List`: a label with an optional value and icon. It adds nothing to a plain
 * object with the same properties, so a served form writes the object.
 *
 * @example
 * ```ts
 * import { List, ListItem } from "@preforms/ts";
 *
 * new List([
 *   new ListItem({ label: "Gross", value: "495.00 USD" }),
 *   new ListItem({ label: "Expected net", value: "469.55 USD", prominent: true }),
 * ]);
 * ```
 */
export class ListItem implements ListItemConfig {
  label!: string;
  value?: string;
  icon?: string;
  prominent?: boolean;

  constructor(config: ListItemConfig) {
    Object.assign(this, config);
  }
}

/** One row of a list: plain text or a label with its settings. */
export type ListRow = string | ListItem | ListItemConfig;

/**
 * Rows set apart from the ones around them, under an optional heading. In code a nested
 * `List` is a group too; JSON can write just these two properties.
 */
export interface ListGroup {
  label?: string;
  options: ListRow[];
}

/** One entry of a `List`: a row, or a group of rows (one level deep). */
export type ListEntry = ListRow | ListGroup | List<ListRow>;

export interface ListConfig<T extends ListEntry = ListEntry> extends Partial<FieldDecorative> {
  options: T[];
  /** A line above the list (`"4 payments"`). Ignored on a nested list. */
  subtitle?: string;
}

/**
 * @example
 * ```ts
 * import { List, ListItem } from "@preforms/ts";
 *
 * new List(["One", "Two"]);
 *
 * // A nested list is a group of rows, headed by its `label`.
 * new List({
 *   subtitle: "4 payments",
 *   options: [
 *     new List({ label: "Charges", options: [new ListItem({ label: "Fees", value: "25.45 USD" })] }),
 *     new ListItem({ label: "Expected net", value: "469.55 USD", prominent: true }),
 *   ],
 * });
 * ```
 */
export class List<T extends ListEntry = ListEntry> extends FieldDecorative {
  options: T[];
  subtitle?: string;
  constructor(optionsOrConfig: T[] | ListConfig<T>) {
    const config: ListConfig<T> = Array.isArray(optionsOrConfig)
      ? { options: optionsOrConfig }
      : optionsOrConfig;

    super({
      className: config.className || "preforms-form-list",
      ...config,
      component: "list",
    });

    this.options = config.options;
    this.subtitle = config.subtitle;
  }
}

import { FieldWrapper, FieldWrapperConfig } from "../core";

/**
 * Configuration for the Dialog.
 */
export interface DialogConfig<T> extends FieldWrapperConfig<T> {
  /** Whether the dialog should display a close button. Default: true */
  closeBtn?: boolean;

  width?: string;

  height?: string;

  /** Optional nested child fields inside the dialog */
}

/**
 * Dialog represents a modal/dialog UI element.
 *
 * ## Default behavior
 * - `component` is `"dialog"`.
 * - `closeBtn` defaults to `true`.
 * - Supports optional nested fields (`fields`) for content, buttons, forms, etc.
 *
 * ## Example
 * ```ts
 * new Dialog({
 *   key: "confirmDialog",
 *   closeBtn: true,
 *   fields: [
 *     new Title({ value: "Confirm Deletion", level: 3 }),
 *     new Caption({ value: "Are you sure?" }),
 *   ],
 * });
 * ```
 *
 * @example
 * ```ts
 * import { Dialog, TextField } from "@preforms/ts";
 *
 * new Dialog({ key: "edit", label: "Edit", fields: [new TextField({ key: "note" })] });
 * ```
 */
export class Dialog<T = unknown> extends FieldWrapper<T> {
  /** Whether the dialog shows a close button */
  closeBtn: boolean;

  width?: string;

  height?: string;

  constructor(config: DialogConfig<T>) {
    super({ ...config, component: "dialog" });

    this.closeBtn = config.closeBtn ?? true;

    this.width = config.width;

    this.height = config.height;
  }
}

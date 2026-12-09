import { FieldWrapper } from "../core";

/**
 * Details field represents a collapsible/details container.
 *
 * It behaves like a FormFieldGroup but can be used to wrap other fields
 * in a UI component similar to the HTML `<details>` element.
 *
 * ## Example
 * ```ts
 * new Details({
 *   key: "personalInfo",
 *   fields: [
 *     new FirstName(),
 *     new LastName(),
 *   ],
 * });
 * ```
 *
 * @example
 * ```ts
 * import { Details, TextField } from "@preforms/ts";
 *
 * new Details({ key: "more", label: "More options", fields: [new TextField({ key: "nickname" })] });
 * ```
 */
export class Details extends FieldWrapper {
  /** The control type identifier for UI renderers */
  override component = "details";
}

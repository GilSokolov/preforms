import { AbstractFormElement } from "./abstract-form-element";
import type { AbstractFormElementConfig } from "../interfaces/base-field-config";

/**
 * Configuration for FieldButton
 */
export interface FieldButtonConfig<T = unknown> extends Omit<
  AbstractFormElementConfig<T>,
  "component"
> {
  /**
   * Button type attribute.
   * - "submit" → submits the form
   * - "reset" → resets the form
   * - "button" → standard button
   */
  type: "submit" | "reset" | "button";

  /** Maps to HTML `formaction` attribute */
  formaction?: string;

  /** Maps to HTML `formmethod` attribute */
  formmethod?: string;

  command?: "show-modal" | "close" | "request-close";

  commandfor?: string;

}

/**
 * FieldButton represents a form button.
 *
 * Can be used to submit forms, reset values, or trigger custom actions.
 *
 * ## Example
 * @example
 * ```ts
 * new FieldButton({
 *   key: "saveBtn",
 *   type: "submit",
 * });
 * ```
 */
export class FieldButton<T = any> extends AbstractFormElement<T> {
  kind = "button" as const;

  type: "submit" | "reset" | "button";

  /** Maps to HTML formaction */
  formaction?: string;

  /** Maps to HTML formmethod */
  formmethod?: string;

  command?: "show-modal" | "close" | "request-close";

  commandfor?: string;


  constructor(config: FieldButtonConfig<T>) {
    super({
      ...config,
      type: config.type ?? "button", // default to "button"
      component: "button",
    });

    this.type = config.type;
    this.formaction = config.formaction;
    this.formmethod = config.formmethod;
    this.command = config.command;
    this.commandfor = config.commandfor;
  }
}

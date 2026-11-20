import { FieldDecorative, AbstractFormElementConfig } from "../core";

export interface ErrorSummaryConfig extends Partial<AbstractFormElementConfig> {
  /** Heading of the summary. Defaults to "There is a problem". */
  title?: string;
}

/**
 * Lists every error of the form after a failed submit, as links to the fields.
 *
 * Adding it to a form turns the summary on, in the place where it sits in the field
 * list, so a server that builds the form decides whether the form has one (the
 * `errorSummary` input of `<preforms>` is the code-side switch for the same thing).
 * It renders nothing until a submit fails, then takes focus.
 *
 * @example
 * new ErrorSummary("Please fix these") // the title
 * new ErrorSummary({ title: "Please fix these", className: "summary" })
 * new ErrorSummary() // default title
 */
export class ErrorSummary extends FieldDecorative {
  title?: string;

  /** @param titleOrConfig - the heading as a string, or a full config object. */
  constructor(titleOrConfig: string | ErrorSummaryConfig = {}) {
    const config =
      typeof titleOrConfig === "string" ? { title: titleOrConfig } : titleOrConfig;
    super({ ...config, component: "error-summary" });
    this.title = config.title;
  }
}

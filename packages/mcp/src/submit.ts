import { validateValue, type ValueIssue } from "@preforms/ts";

/**
 * Check a set of values against a form, the way a submit would, so an agent can fill a form
 * and see what is wrong with its own answer. The checks are `validateValue` from
 * `@preforms/ts`; this only renames its result to the shape the `submit_form` tool returns.
 */

export type SubmitIssue = ValueIssue;

export interface SubmitResult {
  /** No issue. */
  ok: boolean;
  /** The values with numbers and booleans typed. Unknown keys are left out. */
  values: Record<string, unknown>;
  issues: SubmitIssue[];
}

export function submit(form: unknown, values: unknown): SubmitResult {
  const { valid, value, errors } = validateValue(form, values);
  return { ok: valid, values: value, issues: errors };
}

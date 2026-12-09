import { normalizeForm, validateForm } from '@preforms/ts';
import type { FormElement } from '@preforms/ts';

export interface LoadedForm {
  /** The fields to render; set only when the text is valid JSON with no errors in it. */
  fields?: FormElement[];
  /** What is wrong, one message per problem. Empty when `fields` is set. */
  problems: string[];
}

/**
 * Turn the text a server sent into a form: parse it, fill in the defaults with
 * `normalizeForm` (so a missing id is not a problem), then check it with `validateForm`
 * (`json: true`, since a function cannot travel as JSON). Nothing is rendered until the
 * problems list is empty.
 */
export function loadForm(text: string): LoadedForm {
  let form: { fields?: FormElement[] };
  try {
    form = normalizeForm(JSON.parse(text));
  } catch (error) {
    return { problems: [`Not valid JSON: ${(error as Error).message}`] };
  }
  const problems = validateForm(form, { json: true })
    .filter((issue) => issue.severity === 'error')
    .map((issue) => `${issue.path}: ${issue.message} ${issue.fix}`);
  if (problems.length > 0) return { problems };
  return { fields: form.fields, problems };
}

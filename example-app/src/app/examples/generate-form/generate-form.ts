import { normalizeForm, validateForm } from '@preforms/ts';
import type { Form } from '@preforms/ts/json-schema';

// docs/generate-form.md shows the code of this region; a spec keeps the two equal.
//#region generate-form
export type Message = { role: 'user' | 'assistant'; content: string };

/** What the loop sends your model call: the rules, the conversation, and the schema. */
export type Request = { system: string; messages: Message[]; schema: Record<string, unknown> };

/** Your model call. Pass `schema` as the response format if your API can enforce one. */
export type Generate = (request: Request) => Promise<string>;

/** One try: what the model said, and what was wrong with it (empty when it was fine). */
export type Attempt = { answer: string; problems: string[] };

export const SYSTEM_PROMPT = `You write forms for Preforms, as JSON.
Reply with one JSON object, {"fields": [...]}, and nothing else.
- Give every field that holds a value a unique "key". Leave "id" out; it is filled from "key".
- Use only the components and settings in the schema.
- A trigger's "target" is the "key" of another field. Show and hide with "update" and a "state".
- No functions, no code, no comments. Every URL is relative or https.`;

/** Models often wrap JSON in a code fence; take it off. */
const unfence = (text: string) => text.trim().replace(/^```(?:json)?\s*|\s*```$/g, '');

/**
 * Ask for a form, check it, and send the problems back until it is valid or the attempts
 * run out. `form` is set only when an attempt passed. `check` adds your own tests, such as
 * the strict JSON Schema with a validator library; return a message for each problem.
 */
export async function generateForm(
  prompt: string,
  generate: Generate,
  schema: Record<string, unknown>,
  options: {
    attempts?: number;
    system?: string;
    components?: string[];
    check?: (form: Form) => string[];
  } = {},
): Promise<{ form?: Form; attempts: Attempt[] }> {
  const { attempts = 3, system = SYSTEM_PROMPT, components = [], check } = options;
  const messages: Message[] = [{ role: 'user', content: prompt }];
  const tried: Attempt[] = [];
  for (let i = 0; i < attempts; i++) {
    const answer = await generate({ system, messages: [...messages], schema });
    let problems: string[];
    let form: Form | undefined;
    try {
      form = normalizeForm(JSON.parse(unfence(answer)) as Form);
      if (!Array.isArray(form.fields)) throw new Error('The answer has no `fields` list.');
      problems = [
        ...validateForm(form, { json: true, components })
          .filter((issue) => issue.severity === 'error')
          .map((issue) => `${issue.path}: ${issue.message} ${issue.fix}`),
        ...(check?.(form) ?? []),
      ];
    } catch (error) {
      problems = [String(error)];
    }
    tried.push({ answer, problems });
    if (problems.length === 0) return { form, attempts: tried };
    messages.push(
      { role: 'assistant', content: answer },
      { role: 'user', content: `Fix these problems and send the whole form again:\n${problems.join('\n')}` },
    );
  }
  return { attempts: tried };
}
//#endregion

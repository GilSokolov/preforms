# Generate a form from a description

"Describe a form" and get one that is valid and renders. A model writes the form as JSON; your
code checks it and sends the problems back until it passes. Three parts:

1. **A prompt** that says what a form is and which rules to follow.
2. **The strict schema**, so the model can only write settings that exist.
3. **The repair loop** ([repair-loop.md](repair-loop.md)), for what a schema cannot see, such as
   a trigger that targets a field nobody has.

The demo is the [**Describe a form**](https://preforms.dev/examples/generate-form) example in the example app. It uses a scripted stand-in for
the model, so it runs offline and answers the same way every time: its first answer has a
mistake, the loop sends it back, and the second answer is rendered.

## The loop

You supply `generate`: a function that calls your model with the system prompt, the
conversation and the schema, and returns the model's text. The loop does the rest.

```ts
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
```

It needs `normalizeForm` and `validateForm` from `@preforms/ts` and the `Form` type from
`@preforms/ts/json-schema`. This is the code the example runs; the full file is
[`generate-form.ts`](../example-app/src/app/examples/generate-form/generate-form.ts), and a spec
fails if the block above drifts from it.

## Use it with a real model

Call your API inside `generate`, and pass the schema as its structured-output format when it
supports one:

```ts
import { FORM_JSON_SCHEMA } from '@preforms/ts/json-schema';

const generate: Generate = async ({ system, messages, schema }) => {
  // Your API call. Send `system`, `messages` and, if it can enforce a JSON Schema, `schema`.
  // Return the text of the reply.
};

const { form, attempts } = await generateForm('A signup form with a company field for teams', generate, FORM_JSON_SCHEMA);
```

Render the result with `<preforms [fields]="form.fields" />`, as the example does.

- **Add the cheatsheet to the prompt.** Pass `system: SYSTEM_PROMPT + cheatsheet`, where
  `cheatsheet` is the text of `@preforms/ts/CHEATSHEET.md`: it lists every component, trigger
  action and operator. Without it the model works from the schema alone.
- **Check the strict schema too.** If your API cannot enforce a schema, `validateForm` does not
  report a misspelled setting. On a server, pass `check` a validator over
  `@preforms/ts/form.strict.schema.json`:

  ```ts
  import Ajv2020 from 'ajv/dist/2020.js';

  const validate = new Ajv2020({ allErrors: true, strict: false }).compile(strictSchema);
  const check = (form: Form) =>
    validate(form) ? [] : (validate.errors ?? []).map((e) => `${e.instancePath || '/'} ${e.message}`);
  ```

  Keep this out of the browser: Ajv builds code at run time, which a strict
  Content-Security-Policy forbids.
- **Name your own components.** Pass `components: ['map']`, and describe them in the prompt.

## What it does not do

- **A valid form is not a trusted form.** The loop checks that a form works, not that it is
  safe: a model can write one that sends what the user types to the wrong place. Limit the
  hosts a generated form can reach and read [security.md](security.md) before you render one.
- **It does not bound size.** A model can write a form with thousands of fields; cap the
  field count yourself.
- **It does not know your intent.** A form can pass every check and still not be the one the
  person asked for. Show it to them before they rely on it.

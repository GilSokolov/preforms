# The repair loop

A model that writes forms gets some of them wrong, and a renderer ignores most of those
mistakes quietly: a trigger that targets a field nobody has just does nothing. The repair loop
catches them before anyone sees the form:

1. Ask the model for a form.
2. Check it with `validateForm`.
3. If there are errors, send them back and ask again.
4. Stop after a few attempts.

## The loop

It works with any model API: you supply `generate`, a function that takes the conversation
and returns the model's text.

```ts
import { normalizeForm, validateForm } from "@preforms/ts";
import type { Form } from "@preforms/ts/json-schema";

type Message = { role: "user" | "assistant"; content: string };
/** Your model call. It takes the conversation and returns the model's text. */
type Generate = (messages: Message[]) => Promise<string>;

async function buildForm(prompt: string, generate: Generate, attempts = 3): Promise<Form> {
  const messages: Message[] = [{ role: "user", content: prompt }];
  let problems = "";
  for (let i = 0; i < attempts; i++) {
    const answer = await generate(messages);
    try {
      const form = normalizeForm(JSON.parse(answer) as Form);
      if (!Array.isArray(form.fields)) throw new Error("The answer has no `fields` list.");
      const errors = validateForm(form, { json: true }).filter((issue) => issue.severity === "error");
      if (errors.length === 0) return form;
      problems = JSON.stringify(errors);
    } catch (error) {
      problems = String(error);
    }
    messages.push(
      { role: "assistant", content: answer },
      { role: "user", content: `Fix these problems and send the whole form again:\n${problems}` },
    );
  }
  throw new Error(`No valid form after ${attempts} attempts: ${problems}`);
}
```

Render the result with `<preforms [schema]="form" />`.

## Why it is written this way

- **`normalizeForm` first.** The model can leave out `id`, `name` and `label`. They are filled
  in from `key`, as `<preforms>` does, so they are not reported as mistakes.
- **The `fields` check.** `validateForm` has nothing to say about a value with no field list,
  so `{}` would otherwise pass.
- **`json: true`.** A function in the form is an error, since it cannot be stored or sent.
- **Errors only.** A `warning` is probably wrong but can be intended, so it does not cost an
  attempt. Log it if you want to see it.
- **The whole issue is sent back.** Each one has a `path`, a `message` and a `fix`, which is
  what the model needs to find and change the right place.

## Get fewer mistakes to begin with

- **Constrain the output.** If your API can force an answer to match a JSON Schema, pass it
  `FORM_JSON_SCHEMA` from `@preforms/ts/json-schema`. APIs put their own limits on such
  schemas, so check yours. The schema settles the shape; `validateForm` still finds what a
  schema cannot, such as a trigger that targets a missing field.
- **Without that**, `validateForm` is not a shape check: it does not report a misspelled
  setting. Validate against `@preforms/ts/form.strict.schema.json` with a JSON Schema library
  as well, and add its errors to `problems`.
- **Name your own components.** Pass `{ components: ["map"] }` to `validateForm`, or they are
  reported as unknown, and describe them in the prompt.

To check forms that are already in files, use the command line: `npx @preforms/ts validate form.json`.

## A valid form is not a trusted form

`validateForm` checks that a form works, not that it is safe. A model can write a valid form
that sends what the user types to the wrong place. Before you render one, limit the hosts it
can reach and read [security.md](security.md).

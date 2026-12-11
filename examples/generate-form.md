# Describe a form

A model writes the form as JSON from a description. The loop checks it with validateForm and sends the problems back until it is valid, then the form renders. The model here is a scripted stand-in, so the demo runs offline.

Live demo: https://preforms.dev/examples/generate-form

## Loop (generate-form.ts)

````typescript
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
````

## Component (generate-form.component.ts)

```typescript
import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FormElement } from '@preforms/ts';
import { FORM_JSON_SCHEMA } from '@preforms/ts/json-schema';
import { Attempt, generateForm } from './generate-form';
import { scriptedModel } from './scripted-model';

@Component({
  selector: 'app-generate-form',
  template: `
    <form class="generate-prompt" (submit)="$event.preventDefault(); generate()">
      <label for="generate-prompt">Describe a form</label>
      <textarea id="generate-prompt" rows="2" [value]="prompt()" (input)="prompt.set($any($event.target).value)"></textarea>
      <button type="submit" [disabled]="busy()">Generate form</button>
    </form>

    @if (attempts().length) {
      <section aria-label="Attempts">
        <h3>Attempts</h3>
        <ol class="generate-attempts">
          @for (attempt of attempts(); track $index) {
            <li>
              @if (attempt.problems.length === 0) {
                <strong>Valid.</strong>
              } @else {
                <strong>{{ attempt.problems.length }} problem(s), sent back to the model:</strong>
                <ul>
                  @for (problem of attempt.problems; track problem) {
                    <li>{{ problem }}</li>
                  }
                </ul>
              }
            </li>
          }
        </ol>
      </section>
    }

    @if (failed()) {
      <p role="alert">No valid form after {{ attempts().length }} attempts.</p>
    }

    @if (form(); as fields) {
      <section aria-label="Generated form">
        <h3>The form</h3>
        <preforms (submittedData)="formChange.emit($event)" [fields]="fields" />
      </section>
    }
  `,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class GenerateFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly prompt = signal('A signup form with email, password and plan. Ask for the company on a team plan.');
  readonly busy = signal(false);
  readonly attempts = signal<Attempt[]>([]);
  readonly form = signal<FormElement[] | undefined>(undefined);
  readonly failed = signal(false);

  async generate() {
    this.busy.set(true);
    // Clear the form first so the renderer starts again for the new one.
    this.form.set(undefined);
    this.failed.set(false);
    this.attempts.set([]);
    // Swap scriptedModel for a function that calls your model API.
    const result = await generateForm(this.prompt(), scriptedModel, FORM_JSON_SCHEMA);
    this.attempts.set(result.attempts);
    this.form.set(result.form?.fields as FormElement[] | undefined);
    this.failed.set(!result.form);
    this.busy.set(false);
  }
}
```

## Stand-in model (scripted-model.ts)

```typescript
import type { Generate } from './generate-form';

// A stand-in for a model, so the demo runs offline and gives the same answer every time.
// Each prompt gets a form whose first version has one mistake (a trigger aims at an id that
// does not exist). When the loop sends the problem back, it gets the corrected form.
// To use a real model, give generateForm a function that calls your API with `request.system`,
// `request.messages` and `request.schema` instead.

const signup = (target: string) => ({
  fields: [
    { component: 'title', label: 'Create your account' },
    { component: 'input', key: 'email', id: 'email', type: 'email', label: 'Email', required: true },
    { component: 'input', key: 'password', id: 'password', type: 'password', label: 'Password', required: true },
    {
      component: 'select',
      key: 'plan',
      id: 'plan',
      label: 'Plan',
      value: 'personal',
      options: ['personal', 'team'],
      triggers: [
        { on: 'change', do: 'update', target, condition: 'team', state: { hidden: false } },
        { on: 'change', do: 'update', target, condition: 'personal', state: { hidden: true } },
      ],
    },
    { component: 'input', key: 'company', id: 'company', label: 'Company', hidden: true },
    { component: 'button', type: 'submit', id: 'submit', label: 'Sign up' },
  ],
});

const feedback = (target: string) => ({
  fields: [
    { component: 'title', label: 'Tell us how we did' },
    { component: 'rating', key: 'score', id: 'score', label: 'Your rating', max: 5 },
    {
      component: 'checkbox',
      key: 'contactMe',
      id: 'contactMe',
      label: 'You may contact me',
      triggers: [
        { on: 'change', do: 'update', target, condition: true, state: { hidden: false, required: true } },
        { on: 'change', do: 'update', target, condition: false, state: { hidden: true, required: false } },
      ],
    },
    { component: 'input', key: 'contactEmail', id: 'contactEmail', type: 'email', label: 'Your email', hidden: true },
    { component: 'textarea', key: 'comments', id: 'comments', label: 'Comments' },
    { component: 'button', type: 'submit', id: 'submit', label: 'Send feedback' },
  ],
});

/** The answers of the demo: a signup form for "account" or "sign up", feedback otherwise. */
export const scriptedModel: Generate = async ({ messages }) => {
  const asked = messages[0]?.content.toLowerCase() ?? '';
  const repaired = messages.length > 1;
  if (/account|sign ?up|register/.test(asked)) return JSON.stringify(signup(repaired ? 'company' : 'compnay'));
  return JSON.stringify(feedback(repaired ? 'contactEmail' : 'contactMail'));
};
```

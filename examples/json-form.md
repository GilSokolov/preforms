# A form from JSON

A form is data. This one is plain JSON, as a server would send it. loadForm parses it, fills in the defaults with normalizeForm, checks it with validateForm (a function cannot travel as JSON, so `json: true`), and only then renders it. Break the JSON, for example by pointing a trigger at an id that does not exist, and press Render form to see the problems.

Live demo: https://preforms.dev/examples/json-form

## Component (json-form.component.ts)

```typescript
import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import type { FormElement } from '@preforms/ts';
import { loadForm } from './load-form';

// What a server would send: plain JSON, no code. Edit it and press "Render form".
const FROM_SERVER = JSON.stringify(
  {
    fields: [
      { component: 'title', label: 'Join the team' },
      { component: 'input', key: 'email', type: 'email', label: 'Email', required: true },
      {
        component: 'select',
        key: 'plan',
        label: 'Plan',
        value: 'personal',
        options: ['personal', 'team'],
        triggers: [
          { on: 'change', do: 'update', target: 'company', condition: 'team', state: { hidden: false } },
          { on: 'change', do: 'update', target: 'company', condition: 'personal', state: { hidden: true } },
        ],
      },
      { component: 'input', key: 'company', label: 'Company', hidden: true },
      { component: 'button', type: 'submit', id: 'submit', label: 'Join' },
    ],
  },
  null,
  2,
);

@Component({
  selector: 'app-json-form',
  template: `
    <form class="json-source" (submit)="$event.preventDefault(); render()">
      <label for="json-source">Form JSON</label>
      <textarea id="json-source" rows="12" spellcheck="false" [value]="source()" (input)="source.set($any($event.target).value)"></textarea>
      <button type="submit">Render form</button>
    </form>

    @if (problems().length) {
      <section aria-label="Problems">
        <p role="alert">The form was not rendered:</p>
        <ul>
          @for (problem of problems(); track problem) {
            <li>{{ problem }}</li>
          }
        </ul>
      </section>
    }

    @if (fields(); as fields) {
      <preforms (submittedData)="formChange.emit($event)" [fields]="fields" />
    }
  `,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class JsonFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly source = signal(FROM_SERVER);
  readonly fields = signal<FormElement[] | undefined>(undefined);
  readonly problems = signal<string[]>([]);

  constructor() {
    this.render();
  }

  render() {
    const loaded = loadForm(this.source());
    // Clear the form first so the renderer starts again for the new one.
    this.fields.set(undefined);
    this.problems.set(loaded.problems);
    queueMicrotask(() => this.fields.set(loaded.fields));
  }
}
```

## Loader (load-form.ts)

```typescript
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
```

# Check the value on the server

The server owns the form definition, so it can check a submitted value against it with validateValue: required, type, options, min and max, and unknown keys. It returns the value typed (the string "30" becomes 30) and an error for each problem. Submit the form, then send a tampered request that skips the form entirely.

Live demo: https://preforms.dev/examples/server-validation

## Component (server-validation.component.ts)

```typescript
import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { normalizeForm, type FormElement } from '@preforms/ts';
import type { ValueResult } from '@preforms/ts';
import { handleSignup, SIGNUP_FORM, TAMPERED_BODY } from './server';

@Component({
  selector: 'app-server-validation',
  template: `
    <preforms (submittedData)="send($event)" [fields]="fields" />

    <p>
      The form checks the input in the browser. A request does not have to come from the form:
    </p>
    <button type="button" (click)="send(tampered)">Send a tampered request</button>

    @if (result(); as result) {
      <section aria-label="Server answer">
        @if (result.valid) {
          <p><strong>Accepted.</strong> The server keeps this typed value.</p>
        } @else {
          <p role="alert"><strong>Rejected</strong> with {{ result.errors.length }} error(s):</p>
          <ul>
            @for (error of result.errors; track error.path + error.code) {
              <li><code>{{ error.path }}</code> {{ error.message }}</li>
            }
          </ul>
        }
      </section>
    }
  `,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class ServerValidationComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly fields = normalizeForm(SIGNUP_FORM).fields as FormElement[];
  readonly tampered = TAMPERED_BODY;
  readonly result = signal<ValueResult | undefined>(undefined);

  /** Stands in for a POST: the "server" validates the body and answers. */
  send(body: unknown) {
    const answer = handleSignup(body);
    this.result.set(answer);
    // The result panel shows what the server would keep: the typed value, or the errors.
    this.formChange.emit(
      answer.valid ? answer.value : { rejected: answer.errors.map((e) => `${e.path}: ${e.code}`) },
    );
  }
}
```

## Server (server.ts)

```typescript
import { validateValue, type ValueResult } from '@preforms/ts';

// The form the server owns. The browser renders it; the server checks what comes back
// against the same definition, so it never has to trust the browser's own checks.
export const SIGNUP_FORM = {
  fields: [
    { component: 'input', key: 'email', id: 'email', type: 'email', label: 'Email', required: true },
    { component: 'number', key: 'age', id: 'age', label: 'Age', min: 18, max: 120, required: true },
    {
      component: 'select',
      key: 'plan',
      id: 'plan',
      label: 'Plan',
      required: true,
      options: ['personal', 'team'],
    },
    { component: 'button', type: 'submit', id: 'submit', label: 'Sign up' },
  ],
};

/** What a request handler does with a submitted body: check it, then trust only `value`. */
export function handleSignup(body: unknown): ValueResult {
  return validateValue(SIGNUP_FORM, body);
}

/** A body the form would never send: what someone with a script and your URL can send. */
export const TAMPERED_BODY = { email: 'not-an-email', age: '12', plan: 'enterprise', isAdmin: true };
```

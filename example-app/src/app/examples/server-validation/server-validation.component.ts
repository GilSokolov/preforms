import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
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
  providers: [NATIVE_FORM_ELEMENTS],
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

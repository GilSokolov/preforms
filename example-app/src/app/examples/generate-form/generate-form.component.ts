import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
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
  providers: [NATIVE_FORM_ELEMENTS],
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

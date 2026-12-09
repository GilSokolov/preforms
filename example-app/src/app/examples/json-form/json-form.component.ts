import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import type { FormElement } from '@preforms/ts';
import { loadForm } from './load-form';

// What a server would send: plain JSON, no code. Edit it and press "Render form".
const FROM_SERVER = JSON.stringify(
  {
    fields: [
      { component: 'title', label: 'Join the team' },
      { component: 'input', key: 'email', id: 'email', type: 'email', label: 'Email', required: true },
      {
        component: 'select',
        key: 'plan',
        id: 'plan',
        label: 'Plan',
        value: 'personal',
        options: ['personal', 'team'],
        triggers: [
          { on: 'change', do: 'update', target: 'company', condition: 'team', state: { hidden: false } },
          { on: 'change', do: 'update', target: 'company', condition: 'personal', state: { hidden: true } },
        ],
      },
      { component: 'input', key: 'company', id: 'company', label: 'Company', hidden: true },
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
  providers: [NATIVE_FORM_ELEMENTS],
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

# Code or JSON, the same form

A form built from classes is already data. JSON.stringify turns it into the JSON a server could store or send, and normalizeForm on that JSON renders the same form again. Switch between the two to see that they behave alike; only one is written in code.

Live demo: https://preforms.dev/examples/model-to-json

## model-to-json.component.ts

```typescript
import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FormElement, normalizeForm } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Select, TextField } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

@Component({
  selector: 'app-model-to-json',
  template: `
    <div class="model-to-json">
      <div role="group" aria-label="Render from">
        <button type="button" [attr.aria-pressed]="from() === 'code'" (click)="from.set('code')">Code</button>
        <button type="button" [attr.aria-pressed]="from() === 'json'" (click)="from.set('json')">JSON</button>
      </div>

      <!-- One form at a time: both have the same ids, and ids must be unique on a page. -->
      @if (from() === 'code') {
        <preforms (submittedData)="formChange.emit($event)" [fields]="model" />
      } @else {
        <preforms (submittedData)="formChange.emit($event)" [fields]="fromJson" />
      }

      <section aria-label="The same form as JSON">
        <h3>The same form, as JSON</h3>
        <pre tabindex="0" aria-label="JSON of the form">{{ json }}</pre>
      </section>
    </div>
  `,
  styles: `
    .model-to-json { display: grid; gap: 1rem; }
    pre { overflow: auto; max-height: 18rem; }
  `,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class ModelToJsonComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly from = signal<'code' | 'json'>('code');

  // A form built from classes...
  readonly model = [
    new TextField({ key: 'name', label: 'Full name', required: true }),
    new Email({ required: true }),
    new Select({ key: 'plan', label: 'Plan', options: ['personal', 'team'] }),
    new Submit('Save'),
  ];

  // ...is already data: stringify it, send it anywhere, and read it back.
  readonly json = JSON.stringify(this.model, null, 2);
  readonly fromJson = normalizeForm(JSON.parse(this.json)) as FormElement[];
}
```

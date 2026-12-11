# Fill in the defaults

A form can be written loosely: no ids, no labels, options as plain strings, an old component name. normalizeForm returns a copy with the defaults filled in (kind, id, name, label, autocomplete, option labels), and a form that is already normalised comes back equal, so it is safe to run on every input. Edit the JSON to see what it adds.

Live demo: https://preforms.dev/examples/normalize-form

## normalize-form.component.ts

```typescript
import { Component, computed, EventEmitter, Output, signal } from '@angular/core';
import { normalizeForm } from '@preforms/ts';

// A form written by hand, or by a model, in the shortest form that works.
const LOOSE = JSON.stringify(
  [
    { component: 'form-title', label: 'Order' },
    { component: 'input', key: 'email', type: 'email', required: true },
    { component: 'select', key: 'size', options: ['small', 'medium', 'large'] },
    { component: 'checkbox-group', key: 'extras', options: ['gift wrap', 'insurance'] },
  ],
  null,
  2,
);

@Component({
  selector: 'app-normalize-form',
  template: `
    <label for="loose-json">Loose JSON</label>
    <textarea id="loose-json" rows="10" spellcheck="false" [value]="source()" (input)="source.set($any($event.target).value)"></textarea>

    @if (error(); as error) {
      <p role="alert">{{ error }}</p>
    } @else {
      <h3>After normalizeForm</h3>
      <pre tabindex="0" aria-label="Normalized form">{{ normalized() }}</pre>
    }
  `,
  styles: `
    textarea { width: 100%; font-family: var(--mono); }
    pre { overflow: auto; max-height: 22rem; }
  `,
})
export class NormalizeFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly source = signal(LOOSE);

  private readonly result = computed(() => {
    try {
      return { text: JSON.stringify(normalizeForm(JSON.parse(this.source())), null, 2) };
    } catch (error) {
      return { error: `Not valid JSON: ${(error as Error).message}` };
    }
  });
  readonly normalized = computed(() => this.result().text ?? '');
  readonly error = computed(() => this.result().error);
}
```

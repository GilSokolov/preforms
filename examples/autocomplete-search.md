# Autocomplete with Server Search

Suggestions come from the server as the user types. There is no special option: an
`input` trigger with a `debounce` runs a `fetch`, and the projection writes the
response into the field's `options`. A newer request cancels the one still in flight.

Live demo: https://preforms.dev/examples/autocomplete-search

## autocomplete-search.component.ts

```typescript
import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';

import { providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { ComparisonOperator, FieldEventType, fetchOptions } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Autocomplete } from '@preforms/ts/fields';
import { of } from 'rxjs';

const COUNTRIES = ['Cyprus', 'Czechia', 'France', 'Finland', 'Germany', 'Greece', 'Ireland'];

@Component({
  selector: 'app-autocomplete-search',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  providers: [
    provideNativeForms(),
    // Stands in for a real endpoint. A server would do the filtering.
    providePreformsFetcher((url: string) => {
      const q = decodeURIComponent(url.split('q=')[1] ?? '').toLowerCase();
      const results = COUNTRIES.filter((c) => c.toLowerCase().includes(q)).map((name) => ({
        code: name.slice(0, 2).toUpperCase(),
        name,
      }));
      return of({ results });
    }),
  ],
})
export class AutocompleteSearchComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Autocomplete('country', [], {
      label: 'Country',
      hint: 'Type two letters or more; suggestions come from the server.',
      triggers: [
        {
          // `input` fires as the user types; `change` only fires when the box is committed.
          ...fetchOptions('/api/countries?q=$value', {
            on: FieldEventType.INPUT,
            from: 'results',
            value: 'name',
            label: 'code',
          }),
          debounce: 250,
          condition: { operator: ComparisonOperator.NOT_EMPTY, value: '' }, // `value` is required by the type, unused here
        },
      ],
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

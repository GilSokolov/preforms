import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';

import { PREFORMS_FETCHER } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import {
  ComparisonOperator,
  FieldEventType,
  TriggerAction,
} from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Autocomplete } from '@preforms/ts/fields';
import { of } from 'rxjs';

const COUNTRIES = ['Cyprus', 'Czechia', 'France', 'Finland', 'Germany', 'Greece', 'Ireland'];

@Component({
  selector: 'app-autocomplete-search',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  providers: [
    NATIVE_FORM_ELEMENTS,
    {
      // Stands in for a real endpoint. A server would do the filtering.
      provide: PREFORMS_FETCHER,
      useValue: (url: string) => {
        const q = decodeURIComponent(url.split('q=')[1] ?? '').toLowerCase();
        const results = COUNTRIES.filter((c) => c.toLowerCase().includes(q)).map((name) => ({
          code: name.slice(0, 2).toUpperCase(),
          name,
        }));
        return of({ results });
      },
    },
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
          on: FieldEventType.INPUT,
          do: TriggerAction.FETCH,
          fetchUrl: '/api/countries?q=$value',
          debounce: 250,
          mode: 'patch',
          condition: { operator: ComparisonOperator.NOT_EMPTY, value: "" }, // `value` is required by the type, unused here
          projection: {
            target: 'options',
            select: { value: 'name', label: 'code' },
            source: 'results',
          },
        },
      ],
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}

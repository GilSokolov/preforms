# Fetch Form

Pick a product and the rest of the form changes to match it. The select has one trigger: on
`change` it fetches `/api/forms/$value` with `mode: 'replace'`, and the fields that come back
replace the whole form. Here a fetcher in the component stands in for the server.

Each response includes the select again, so the choice stays on screen. Use this when an early
answer changes the structure of the form, as in a product configurator or onboarding.

Live demo: https://preforms.dev/examples/dynamic-select-fetch

## dynamic-form-fetch.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FormElement, FieldEventType, TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { NumberField, Select, TextField } from '@preforms/ts/fields';

import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-dynamic-form-fetch',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [
    provideNativeForms(),
    providePreformsFetcher((url: string): Observable<Partial<FormElement>[]> => {
      // simulate API returning fields based on selection
      const selection = url.split('/').pop();

      const selectField = new Select({
        key: 'product',
        label: 'Select Product',
        value: selection,
        options: [
          { label: 'Product A', value: 'productA' },
          { label: 'Product B', value: 'productB' },
        ],
        triggers: [
          {
            on: FieldEventType.CHANGE,
            do: TriggerAction.FETCH,
            fetchUrl: '/api/forms/$value',
            mode: 'replace', // replace the current form with fetched fields
          },
        ],
      });

      if (selection === 'productA') {
        return of([
          selectField,
          new TextField({
            key: 'productA_feature',
            label: 'Feature A',
            placeholder: 'Enter feature A',
            required: true,
          }),
          new NumberField({
            key: 'productA_quantity',
            label: 'Quantity',
            min: 1,
            value: 1,
          }),
        ]);
      }

      if (selection === 'productB') {
        return of([
          selectField,
          new TextField({
            key: 'productB_color',
            label: 'Color',
            placeholder: 'Enter color',
            required: true,
          }),
          new NumberField({
            key: 'productB_units',
            label: 'Units',
            min: 1,
            value: 1,
          }),
        ]);
      }

      return of([]);
    }),
  ],
})
export class DynamicFormFetchComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Select({
      key: 'product',
      label: 'Select Product',
      options: [
        { label: 'Product A', value: 'productA' },
        { label: 'Product B', value: 'productB' },
      ],
      triggers: [
        {
          on: FieldEventType.CHANGE,
          do: TriggerAction.FETCH,
          fetchUrl: '/api/forms/$value',
          mode: 'replace', // replace the current form with fetched fields
        },
      ],
    }),
    new TextField({
      key: 'productA_feature',
      label: 'Feature A',
      placeholder: 'Enter feature A',
      required: true,
    }),
    new NumberField({
      key: 'productA_quantity',
      label: 'Quantity',
      min: 1,
      value: 1,
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

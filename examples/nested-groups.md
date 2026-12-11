# Nested groups

A group holds an object in the value. A dotted path such as address.country reaches a field inside it from a trigger condition, a calculation, a URL placeholder or a server error.

Live demo: https://preforms.dev/examples/nested-groups

## nested-groups.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { FieldGroup, OutputField, Select, TextField } from '@preforms/ts';

@Component({
  selector: 'app-nested-groups',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class NestedGroupsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new TextField({ key: 'name', label: 'Name', required: true }),
    // A group is an object in the value: { address: { country, state, city } }.
    new FieldGroup({
      key: 'address',
      id: 'address',
      label: 'Address',
      fields: [
        new Select({
          key: 'country',
          id: 'country',
          label: 'Country',
          options: ['Norway', 'United States'],
          value: 'Norway',
          triggers: [
            {
              // A dotted path names a field inside a group.
              on: 'change',
              do: 'update',
              target: 'state',
              condition: { field: 'address.country', operator: 'eq', value: 'United States' },
              state: { hidden: false },
              else: { hidden: true },
            },
          ],
        }),
        new Select({
          key: 'state',
          id: 'state',
          label: 'State',
          hidden: true,
          options: ['California', 'Texas'],
        }),
        new TextField({ key: 'city', id: 'city', label: 'City', required: true }),
      ],
    }),
    // `for` and the calculation reach into the group by the same path.
    new OutputField({
      key: 'label',
      label: 'Ship to',
      for: ['address.city', 'address.country'],
      calculation: "address.city ? address.city + ', ' + address.country : address.country",
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

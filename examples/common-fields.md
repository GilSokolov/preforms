# Common Fields

Displays all the prebuilt common fields available in the library, including
    name, email, address, phone, date of birth, gender, currency, description, and action buttons.
    Ideal for reference and testing.

Live demo: https://preforms.dev/examples/common-fields

## common-fields.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Confirm, Reset, Submit } from '@preforms/ts/buttons';
import { Fieldset, FormRow } from '@preforms/ts/layout';
import {
  Address,
  City,
  Country,
  Currency,
  DateOfBirth,
  Description,
  Email,
  FirstName,
  FullName,
  Gender,
  LastName,
  MiddleName,
  Name,
  Password,
  Telephone,
  PostalCode,
  State,
  Street,
  Timezone,
  UserName,
} from '@preforms/ts/semantic';

@Component({
  selector: 'app-common-fields',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class CommonFieldsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new FormRow([new FirstName(), new MiddleName(), new LastName()]),

    new FullName(),
    new Name(),
    new UserName(),
    new Email(),
    new Password(),
    new Telephone(),
    new DateOfBirth(),
    new Gender(),
    new Fieldset({
      label: 'Address',
      fields: [new Address()],
    }),
    new Fieldset({
      label: 'Address composed',
      fields: [
        new Street({ id: 'composed-street' }),
        new City({ id: 'composed-city' }),
        new State({ id: 'composed-state' }),
        new PostalCode({ id: 'composed-postal-code' }),
        new Country({ id: 'composed-country' }),
      ],
    }),
    new Currency(),
    new Timezone('Europe/Oslo'),
    new Description(),

    new FormRow([new Submit(), new Reset(), new Confirm()]),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

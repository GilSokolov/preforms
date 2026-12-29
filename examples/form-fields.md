# Form Fields Reference

Shows all built-in fields with quick examples for each type.

Live demo: https://preforms.dev/examples/form-fields

## form-fields.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FieldOption } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import {
  Autocomplete,
  CheckboxGroup,
  InputField,
  NumberField,
  Money,
  Otp,
  Phone,
  Rating,
  Select,
  Textarea,
  TextField,
} from '@preforms/ts/fields';
import { List, ListItem } from '@preforms/ts/layout';
import { Email, Password } from '@preforms/ts/semantic';

@Component({
  selector: 'app-form-fields',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class FormFieldsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new TextField({ key: 'username', placeholder: 'Username', required: true }),
    new Email({ key: 'email', placeholder: 'you@example.com' }),
    new Password({
      key: 'password',
      hint: 'At least 8 characters',
    }),
    new NumberField({ key: 'age', min: 1, max: 120 }),
    new Select({
      key: 'language',
      options: [
        new FieldOption({ value: 'en', label: 'English' }),
        new FieldOption({ value: 'es', label: 'Spanish' }),
      ],
    }),
    new Otp({ key: 'code', label: 'Verification code', length: 6 }),
    new Rating({ key: 'score', label: 'Score', max: 5 }),
    new Money({ key: 'price', label: 'Price', currency: 'EUR', min: 0 }),
    new Phone({ key: 'mobile', label: 'Mobile', defaultCountry: 'CY' }),
    new Select({
      key: 'interests',
      label: 'Interests',
      multiple: true,
      chips: true,
      // `value` is typed as one option; a `multiple` select takes an array.
      value: ['music'] as never,
      options: ['music', 'sport', 'travel'],
    }),
    new Autocomplete('teams', ['design', 'engineering', 'finance', 'sales', 'support'], {
      label: 'Teams',
      multiple: true,
    }),
    new CheckboxGroup('notifications', ['email', 'sms'], ['email']),
    new InputField({ type: 'range', key: 'volume', min: 0, max: 100 }),
    new InputField({ type: 'file', key: 'upload' }),
    new Textarea({ key: 'bio', placeholder: 'Short bio', maxLength: 280 }),
    new List({
      subtitle: '4 payments',
      options: [
        new ListItem({ icon: '💳', label: 'Gross', value: '495.00 USD' }),
        new ListItem({ icon: '%', label: 'Fees', value: '− 25.45 USD' }),
        new ListItem({ icon: '🛡️', label: 'Reserve', value: '− 0.00 USD' }),
        new ListItem({ icon: '👛', label: 'Expected net', value: '469.55 USD', prominent: true }),
      ],
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FormFieldOption } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import {
  CheckboxGroup,
  InputField,
  NumberField,
  Money,
  Otp,
  Phone,
  Rating,
  SelectField,
  Textarea,
  TextField,
} from '@preforms/ts/fields';
import { Email, Password } from '@preforms/ts/semantic';

@Component({
  selector: 'app-form-fields',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class FormFieldsComponent {
  @Output() formChange = new EventEmitter<any>();

  fields = [
    new TextField({ key: 'username', placeholder: 'Username', required: true }),
    new Email({ key: 'email', placeholder: 'you@example.com' }),
    new Password({
      key: 'password',
      hint: 'At least 8 characters',
    }),
    new NumberField({ key: 'age', min: 1, max: 120 }),
    new SelectField({
      key: 'language',
      options: [
        new FormFieldOption({ value: 'en', label: 'English' }),
        new FormFieldOption({ value: 'es', label: 'Spanish' }),
      ],
    }),
    new Otp({ key: 'code', label: 'Verification code', length: 6 }),
    new Rating({ key: 'score', label: 'Score', max: 5 }),
    new Money({ key: 'price', label: 'Price', currency: 'EUR', min: 0 }),
    new Phone({ key: 'mobile', label: 'Mobile', defaultCountry: 'CY' }),
    new SelectField({
      key: 'interests',
      label: 'Interests',
      multiple: true,
      chips: true,
      value: ['music'] as any,
      options: ['music', 'sport', 'travel'],
    }),
    new CheckboxGroup('notifications', ['email', 'sms'], ['email']),
    new InputField({ type: 'range', key: 'volume', min: 0, max: 100 }),
    new InputField({ type: 'file', key: 'upload' }),
    new Textarea({ key: 'bio', placeholder: 'Short bio', maxLength: 280 }),
    new Submit('Save'),
  ];

  logData(data: any) {
    this.formChange.emit(data);
  }
}

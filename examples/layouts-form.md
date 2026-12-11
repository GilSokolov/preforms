# Layouts and Structure

Fieldset, FormGrid and Details group and arrange fields without any template HTML.

Live demo: https://preforms.dev/examples/layouts-form

## layouts-form.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { TextField, InputField } from '@preforms/ts/fields';
import { Fieldset, FormGrid, Details } from '@preforms/ts/layout';

@Component({
  selector: 'app-layouts-form',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class LayoutsFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Fieldset({
      key: 'account',
      fields: [
        new TextField({ key: 'username', placeholder: 'Username' }),
        new TextField({ key: 'email', placeholder: 'Email' }),
      ],
    }),
    new FormGrid(
      [
        new TextField({ key: 'city', placeholder: 'City' }),
        new TextField({ key: 'country', placeholder: 'Country' }),
      ],
      { columns: '1fr 1fr' },
    ),
    new Details({
      label: 'Advanced Settings',
      fields: [
        new InputField({ type: 'checkbox', key: 'advancedFlag' }),
        new InputField({ type: 'text', key: 'advancedValue', placeholder: 'Optional' }),
      ],
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

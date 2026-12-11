# Simple validation

A text field with required, minimum and maximum length and a pattern rule, each with its own error message.

Live demo: https://preforms.dev/examples/simple-validation-form

## validation-rules.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { TextField } from '@preforms/ts/fields';

@Component({
  selector: 'app-validation-form',
  template: ` <preforms (submittedData)="logData($event)" [fields]="fields" /> `,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class ValidationFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [
    new TextField({
      key: 'username',
      hint: '3-30 characters. No spaces.',
      minLength: 3,
      maxLength: 30,
      pattern: ['^[a-zA-Z0-9_]+$', 'letters, numbers, underscore only'],
      required: true,
    }),

    new Submit('Save'),
  ];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

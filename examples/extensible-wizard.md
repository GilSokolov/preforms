# Wizard Form

Demonstrates how the form engine can be extended with custom fields. This example implements a WizardField component that renders multi-step form sections.

Live demo: https://preforms.dev/examples/extensible-wizard

## extensible-form-wizard.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FieldGroup } from '@preforms/ts';
import { TextField } from '@preforms/ts/fields';

import { WizardFieldComponent } from './wizard.component';
import { WizardField } from './wizard.field';

@Component({
  selector: 'app-extensible-form-wizard',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms(), WizardFieldComponent],
})
export class ExtensibleFormWizardComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new WizardField({
      fields: [
        new FieldGroup({
          key: 'profile',
          description: 'Fill out your name',
          fields: [
            new TextField({
              key: 'name',
              placeholder: 'Last name, First name',
              required: true,
            }),
          ],
        }),
        new FieldGroup({
          key: 'shipping',
          description: 'Fill out your address',
          fields: [
            new TextField({
              key: 'address',
              placeholder: 'Ex. 1 Main St, New York, NY',
              required: true,
            }),
          ],
        }),
      ],
    }),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

## wizard.component.ts (wizard.component.ts)

```typescript
import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';

import { WizardField } from './wizard.field';
import { PreformsElement } from '@preforms/angular/core';
import { BaseFieldComponent, PreformsFieldGroupComponent } from '@preforms/angular/core';

@PreformsElement({
  component: 'wizard',
})
@Component({
  selector: 'app-wizard-field',
  templateUrl: './wizard.component.html',
  imports: [MatButtonModule, MatStepperModule, PreformsFieldGroupComponent],
})
export class WizardFieldComponent extends BaseFieldComponent<FormGroup, WizardField> {
  formGroup(key: string) {
    return this.control.get(key) as FormGroup;
  }
}
```

## wizard.component.html (wizard.component.html)

```html
<mat-stepper #stepper [linear]="true" orientation="vertical">
  @for (field of field.fields; track $index; let i = $index) {
    <mat-step [stepControl]="formGroup(field.key)" [label]="field.label">
      <preforms-field-group [fields]="field.fields" [control]="formGroup(field.key)" />

      <div>
        @if (i) {
          <button matButton matStepperPrevious>Back</button>
        }
        <button matButton matStepperNext>Next</button>
      </div>
    </mat-step>
  }

  <mat-step>
    <ng-template matStepLabel>Done</ng-template>
    <p>You are now done.</p>
    <div>
      <button matButton matStepperPrevious>Back</button>
      <button matButton (click)="stepper.reset()">Reset</button>
    </div>
  </mat-step>
</mat-stepper>
```

## wizard.field.ts (wizard.field.ts)

```typescript
import { FieldGroup, FieldWrapper, FieldWrapperConfig } from '@preforms/ts';

export interface WizardFieldConfig extends FieldWrapperConfig {
  fields: FieldGroup[];
}

export class WizardField extends FieldWrapper {
  override component = 'wizard';
  override fields: FieldGroup[];

  constructor(config: WizardFieldConfig) {
    super(config);
    this.fields = config.fields;
  }
}
```

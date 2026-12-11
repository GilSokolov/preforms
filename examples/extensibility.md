# Custom Fields

Shows custom fields like PasswordStrengthField and how to use the event system.

Live demo: https://preforms.dev/examples/extensibility

## extensible-form.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { Password } from '@preforms/ts/semantic';
import { PasswordStrengthField } from './password-strength.field';
import { PasswordStenghtFieldComponent } from './password-strength';

@Component({
  selector: 'app-extensible-form',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms(), PasswordStenghtFieldComponent],
})
export class ExtensibleFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Password({ key: 'password', hint: 'At least 8 characters' }),
    new PasswordStrengthField({
      key: 'passwordStrength',
      min: 0,
      max: 4,
      low: 1,
      high: 4,
      optimum: 4,
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

## Custom Component (password-strength.ts)

```typescript
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { PreformsElement, FieldEvent } from '@preforms/angular/core';
import { BaseFieldComponent } from '@preforms/angular/core';
import { FieldEventData, FieldEventType } from '@preforms/ts';
import { PasswordStrengthField } from './password-strength.field';

@PreformsElement({
  component: 'password-strength',
})
@Component({
  selector: 'app-password-strength',
  template: `
    <div class="small" style="margin-top: 0.4rem">
      Strength:
      <meter
        [min]="field.min"
        [max]="field.max"
        [value]="score"
        [low]="field.low"
        [high]="field.high"
        [optimum]="field.optimum"
      ></meter>
      <span class="hint"> {{ hint }}</span>
    </div>
  `,
  imports: [ReactiveFormsModule],
})
export class PasswordStenghtFieldComponent extends BaseFieldComponent<
  FormControl<number>,
  PasswordStrengthField
> {
  hint = '-';

  // computed score from control value
  get score(): number {
    return this.control.value ?? 0;
  }

  // Listen to password field changes
  @FieldEvent({ type: FieldEventType.INPUT, field: 'password' })
  handlePasswordChange(e: FieldEventData) {
    const score = this.calculateStrength(e.value);
    this.control.setValue(score, { emitEvent: false }); // reactive, no circular trigger
    this.hint = this.getHint(score);
  }

  private calculateStrength(p: string): number {
    let score = 0;
    if (!p) return 0;
    if (p.length >= 8) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return Math.min(score, 4);
  }

  private getHint(score: number): string {
    const labels = ['Very weak', 'Weak', 'Okay', 'Good', 'Strong'];
    return labels[score];
  }
}
```

## Extended Field (password-strength.field.ts)

```typescript
import { FixedTypeInputConfig } from '@preforms/ts';
import { NumberField } from '@preforms/ts/fields';

interface PasswordStrengthFieldConfig extends FixedTypeInputConfig<number> {
  low: number;
  high: number;
  optimum: number;
}

export class PasswordStrengthField extends NumberField {
  override component = 'password-strength';
  low: number;
  high: number;
  optimum: number;

  constructor(config: PasswordStrengthFieldConfig) {
    super(config);
    this.low = config.low;
    this.high = config.high;
    this.optimum = config.optimum;
  }
}
```

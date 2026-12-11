# Icons & Input Actions

Demonstrates interactive field icons. Includes:
- Password show/hide and generate buttons
- Number increment/decrement icons
- Clearable text field
- Info icon triggering a dialog
- Plain icons beside a label, description and hint
- Custom event triggers

Live demo: https://preforms.dev/examples/icons-fields

## icons-form.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';

import { Submit } from '@preforms/ts/buttons';
import { NumberField, TextField } from '@preforms/ts/fields';
import {
  Dialog,
  Caption,
  List,
  Title,
  TitleLevel,
} from '@preforms/ts/layout';
import { Password } from '@preforms/ts/semantic';

@Component({
  selector: 'app-icons-form',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [
    provideNativeForms(),
  ],
})
export class IconsFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Password({
      hint: 'At least 8 characters. Use a mix of letters and numbers.',
      minLength: 8,
      autocomplete: 'off',
      icons: [
        {
          name: '🎲',
          side: 'left',
          action: 'generatePassword',
          title: 'Generate a random password',
        },
        {
          name: '🔑',
          side: 'left',
          expressions: [
            "field.type = field.type === 'text' ? 'password' : 'text'",
            "icon.name = field.type === 'text' ? '👁️' : '🔑'",
          ],
        },
      ],
    }),

    new NumberField({
      key: 'amount',
      value: 0,
      min: 0,
      icons: [
        {
          name: '➕',
          side: 'left',
          expressions: ['field.value++'],
        },
        {
          name: '➖',
          side: 'right',
          expressions: ['field.value--'],
        },
      ],
    }),

    new TextField({
      key: 'search',
      icons: [
        {
          name: '❌',
          side: 'left',
          expressions: ['field.value = null'],
          visible: 'field.value',
        },
      ],
    }),

    new TextField({
      key: 'SKU',
      placeholder: 'Enter unique product SKU',
      icons: [
        {
          name: 'ℹ️',
          side: 'left',
          command: 'show-modal',
          commandfor: 'sku-info',
        },
      ],
    }),

    new Dialog({
      key: 'sku-info',
      disabled: true,
      closeBtn: true,
      width: '400px',
      height: '350px',
      fields: [
        new Title('What is SKU?', TitleLevel.H2),
        new Caption(
          `A SKU is a unique identifier for each product in your inventory. 
           It helps you track stock, manage orders, and avoid duplicate listings.`,
        ),
        new Title('Tips for creating SKUs:', TitleLevel.H3),
        new List([
          'Keep it short and consistent (e.g., EB-AP-2026)',
          'Avoid spaces or special characters',
          'Use a pattern that reflects product type or brand',
        ]),
      ],
    }),

    new TextField({
      key: 'name',
      icons: [
        {
          name: '🔤',
          side: 'right',
          action: 'uppercase', // custom action injected via token
          title: 'Uppercase text',
        },
      ],
    }),

    // Plain icons beside the label, description and hint: `slot` says where. Decoration only.
    new TextField({
      key: 'company',
      label: 'Company',
      description: 'Shown on your invoices.',
      hint: 'You can change this later.',
      icons: [
        { name: '🏢', side: 'left', slot: 'label' },
        { name: '⚠️', side: 'right', slot: 'label', title: 'Required for invoicing' },
        { name: '📄', side: 'left', slot: 'description' },
        { name: '💡', side: 'left', slot: 'hint' },
      ],
    }),

    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

## App Config (app.config.snippet)

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FieldActionContext } from '@preforms/angular/core';
import { providePreformsFieldActions } from '@preforms/angular/core';
import { generatePassword } from './utils/generate-password';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    providePreformsFieldActions({
      randomize: (ctx: FieldActionContext) => {
        // Example: set a random value
        if (ctx.control && typeof ctx.control.setValue === 'function') {
          ctx.control.setValue(Math.floor(Math.random() * 100));
        }
      },
      uppercase: (ctx: FieldActionContext) => {
        const val = ctx.control.value;
        ctx.control.setValue(typeof val === 'string' ? val.toUpperCase() : val);
      },
      generatePassword: (ctx: FieldActionContext) => {
        const newPwd = generatePassword(12, {
          uppercase: true,
          lowercase: true,
          numbers: true,
          symbols: true,
        });
        ctx.control.setValue(newPwd);
      },
    }),
  ],
};
```

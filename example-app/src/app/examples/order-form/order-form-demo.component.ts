import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { PreformsDebugPanel } from '@preforms/angular/debug';
import { PREFORMS_FETCHER } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FormElement, FormField, FieldOption } from '@preforms/ts';
import { Confirm, Submit } from '@preforms/ts/buttons';
import { Checkbox, NumberField, Radio, Textarea } from '@preforms/ts/fields';
import {
  Fieldset,
  Caption,
  Divider,
  FormImage,
  FormRow,
  Spacer,
  Title,
  TitleLevel,
} from '@preforms/ts/layout';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-order-form-demo',
  template: `<label class="debug-toggle">
      <input type="checkbox" (change)="showDebug = !showDebug" /> Show the debug panel
    </label>
    <preforms
      #form
      className="product-form"
      (submittedData)="logData($event)"
      [fields]="fields"
      [debug]="showDebug"
    />
    @if (showDebug) {
      <preforms-debug [for]="form" />
    }`,
  styleUrl: './order-form-demo.component.scss',
  imports: [Preforms, PreformsDebugPanel],
  encapsulation: ViewEncapsulation.None,
  providers: [
    provideNativeForms(),
    {
      provide: PREFORMS_FETCHER,
      useValue: (url: string): Observable<Partial<FormElement>[]> => {
        const params = new URLSearchParams(url.split('?')[1]);

        const amount = Number(params.get('amount') ?? 1);
        const side = params.get('side');

        const base = 9.34;
        const sides = { fries: 5, rice: 4.5 };

        const price = (base + (sides[side as keyof typeof sides] ?? 0)) * amount;

        return of([
          {
            label: `Add $${price.toFixed(2)}`,
          },
        ]);
      },
    },
  ],
})
export class OrderFormDemoComponent {
  showDebug = false;

  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new NumberField({ key: 'id', value: 2316, hidden: true }),
    new FormImage({
      src: 'chickengarlic.jpg',
      width: '400px',
    }),
    new Title('Garlic Knot Chicken Breasts'),
    new Title('$9.34 🏷️', TitleLevel.H2),
    new Caption('Tender chicken breast with garlic, rosemary, and a hint of lemon.'),

    new Fieldset({
      label: 'Sides Dish',
      className: 'preforms-card',
      icons: [{ name: '🥗', side: 'left', slot: 'label' }],
      fields: [
      new Radio({
        key: 'side',
        label: '',
        options: [
          new FieldOption({ value: 'na', label: 'No Side', description: '$0.00' }),
          new FieldOption({ value: 'fries', label: 'Fries', description: '$5.00' }),
          new FieldOption({ value: 'rice', label: 'Rice', description: '$4.50' }),
        ],
        required: true,
      }),
      ],
    }),

    new Fieldset({
      label: 'Cutlery',
      className: 'preforms-card',
      icons: [{ name: '🍴', side: 'left', slot: 'label' }],
      fields: [
        new Checkbox({
          key: 'cutlery',
          label: 'Add cutlery',
        }),
      ],
    }),

    new Fieldset({
      label: 'Notes',
      className: 'preforms-card',
      icons: [{ name: '📝', side: 'left', slot: 'label' }],
      fields: [
        new Textarea({
          key: 'notes',
          label: '',
          aria: { 'aria-label': 'Notes' },
          placeholder: 'it may not be possible to meet all requests',
        }),
      ],
    }),

    new Spacer(),

    new FormRow({
      position: 'space-between',
      fields: [
        new NumberField({
          key: 'amount',
          label: '',
          aria: { 'aria-label': 'Quantity' },
          value: 1,
          readonly: true,
          min: 1,
          max: 5,
          icons: [
            {
              name: '➕',
              side: 'left',
              action: 'increment',
            },
            {
              name: '➖',
              side: 'right',
              action: 'decrement',
            },
          ],
          className: 'amount-control',
        }),
        new Submit({
          label: 'Add $9.34',
          className: 'order-btn',
          triggers: [
            {
              on: 'change',
              do: 'fetch',
              fetchUrl: '/api/calculate-price?amount={amount}&side={side}',
              source: ['side', 'amount'],
              mode: 'patch',
            },
          ],
        }),
      ],
    }),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}

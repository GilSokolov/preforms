import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { DYNAMIC_FORM_FETCHER, FIELD_ICON_TEMPLATES } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FieldIconEmojiComponent } from '@preforms/angular/native';
import { FormElement, FormField, FormFieldOption } from '@preforms/ts';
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
  FormTitleLevel,
} from '@preforms/ts/layout';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-order-form-demo',
  template: `<preforms
    className="product-form"
    (submittedData)="logData($event)"
    [fields]="fields"
  /> `,
  styleUrl: './order-form-demo.component.scss',
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [
    NATIVE_FORM_ELEMENTS,
    {
      provide: FIELD_ICON_TEMPLATES,
      useValue: FieldIconEmojiComponent,
    },
    {
      provide: DYNAMIC_FORM_FETCHER,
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
  @Output() formChange = new EventEmitter<any>();

  fields = [
    new NumberField({ key: 'id', value: 2316, hidden: true }),
    new FormImage({
      src: 'chickengarlic.jpg',
      width: '400px',
    }),
    new Title('Garlic Knot Chicken Breasts'),
    new Title('$9.34 🏷️', FormTitleLevel.H2),
    new Caption('Tender chicken breast with garlic, rosemary, and a hint of lemon.'),

    new Fieldset('Sides Dish', [
      new Radio({
        key: 'side',
        options: [
          new FormFieldOption({ value: 'na', label: 'No Side', description: '$0.00' }),
          new FormFieldOption({ value: 'fries', label: 'Fries', description: '$5.00' }),
          new FormFieldOption({ value: 'rice', label: 'Rice', description: '$4.50' }),
        ],
        className: 'app-selection',
        required: true,
      }),
    ]),

    new Fieldset('Cutlery', [
      new Checkbox({
        key: 'cutlery',
        label: 'Add cutlery',
        className: 'app-selection',
      }),
    ]),

    new Textarea({
      key: 'notes',
      placeholder: 'it may not be possible to meet all requests',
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

  logData(data: any) {
    this.formChange.emit(data);
  }
}

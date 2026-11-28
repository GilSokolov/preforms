import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FieldArray, FieldButton, Aggregate } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import {
  TextField,
  NumberField,
  OutputField,
  Textarea,
} from '@preforms/ts/fields';
import { FormRow, Divider, Dialog, FormGrid } from '@preforms/ts/layout';

@Component({
  selector: 'app-cart-builder',
  template: `
    <preforms style="max-width: 900px" className="cart-form" (submittedData)="logData($event)" [fields]="fields" />
  `,
  styleUrl: './cart-builder.component.scss',
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class CartBuilderComponent {
  @Output() formChange = new EventEmitter<any>();

  fields = [
    new FieldArray({
      key: 'items',
      label: 'Shopping Cart',
      minItems: 1,
      maxItems: 8,
      addButton: true,
      removeButton: true,

      value: [{ name: 'Wireless Mouse', price: 25, qty: 1 }],

      fields: [
        new FormGrid({
          className: 'cart-row',
          gap: '1rem',
          alignControls: true,
          fields: [
            new TextField({
              key: 'name',
              placeholder: 'Product name',
              required: true,
            }),

            new NumberField({
              key: 'price',
              label: 'Price',
              min: 1,
              value: 0,
              required: true,
            }),

            new NumberField({
              key: 'qty',
              label: 'Qty',
              min: 1,
              value: 1,
              required: true,
            }),

            new FieldButton({
              type: 'button',
              label: 'Comment',
              command: 'show-modal',
              commandfor: 'comment-dialog[$index]',
              className: 'comment-btn',
            }),

            new OutputField({
              key: 'totalPrice',
              calculation:
                '"$"+(Number(items[$index].price) * Number(items[$index].qty)).toFixed(2)',
              for: ['price[$index]', 'qty[$index]'],
              className: 'subtotal',
            }),

            new Dialog({
              id: 'comment-dialog[$index]',
              width: '420px',
              height: '320px',
              fields: [
                new Textarea({
                  key: 'comment',
                  rows: 5,
                }),

                new FormRow([
                  new Submit('Save'),

                  new FieldButton({
                    label: 'Close',
                    type: 'button',
                    command: 'close',
                    commandfor: 'comment-dialog[$index]',
                  }),
                ]),
              ],
            }),
          ],
          columns: 'minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) auto 7rem',
        }),
      ],

      aggregates: [
        // Special action: Î£(price Ã— qty) across all items
        Aggregate.product({
          field: ['price', 'qty'], // Fields to multiply per item
          value: 2000,
          operator: 'lte',
          message: 'total cannot exceed $2000',
        }),

        Aggregate.unique('name'),
      ],
    }),

    new Divider({ label: 'Summary' }),

    new OutputField({
      key: 'total',
      calculation: `
        "$" + items.reduce(
          (sum, i) => sum + (Number(i.price) * Number(i.qty)),
          0
        )
      `,
      for: ['price[*]', 'qty[*]', 'items'],
    }),

    new Submit({
      label: 'Checkout',
      className: 'checkout-btn',
    }),
  ];

  logData(data: any) {
    this.formChange.emit(data);
  }
}

# Dynamic FieldArray

A shopping cart with no template HTML. Add up to 8 items; subtotals and the total update as you type.

- **FieldArray** adds and removes rows (`minItems`, `maxItems`) and `value` seeds the first one.
- **OutputField** calculates. Inside a row it names `price` and `qty` directly; the total below reads `items` and watches `price[*]` and `qty[*]`.
- **Aggregates** check the whole array: the total stays at or under $2000 and product names are unique.

Live demo: https://preforms.dev/examples/cart-builder

## cart-builder.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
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
  providers: [provideNativeForms()],
})
export class CartBuilderComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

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
                '"$"+(Number(price) * Number(qty)).toFixed(2)',
              for: ['price', 'qty'],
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
        // Sum of price × qty across all items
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
        ).toFixed(2)
      `,
      for: ['price[*]', 'qty[*]', 'items'],
    }),

    new Submit({
      label: 'Checkout',
      className: 'checkout-btn',
    }),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

## SCSS (cart-builder.component.scss)

```css
// Colours, radii and spacing come from the --preforms-* tokens set in
// styles.scss; only the cart's layout and its secondary buttons live here.
.cart-form {
  max-width: 900px;

  .preforms-array-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .preforms-array-label {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--bright);
  }

  .preforms-array-add {
    padding: 0.5rem 1rem;
    border: 1px solid var(--preforms-accent);
    border-radius: var(--preforms-radius);
    background: var(--indigo-dim);
    color: var(--preforms-accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s;

    &:hover:not(:disabled) {
      background: var(--preforms-accent);
      color: var(--preforms-on-accent);
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  .preforms-array-item {
    background: var(--surface);
    transition: border-color 0.15s;

    &:hover {
      border-color: var(--preforms-accent);
    }
  }

  // Columns come from the FormGrid in the TS; alignControls lines the controls up.
  // The row sits in a card, so it drops the gap the fields leave under themselves.
  // The dialog's wrapper is an extra grid cell; contents lets it take no space.
  .preforms-array-item .preforms-form-grid {
    --preforms-gap: 0;

    > div:last-child {
      display: contents;
    }
  }

  // Let inputs shrink to their grid cell instead of their intrinsic width.
  .preforms-input {
    width: 100%;
    min-width: 0;
  }

  .preforms-form-field-label {
    display: block;
    margin-bottom: 0.375rem;
    font-weight: 600;
  }

  .preforms-button.comment-btn {
    padding: var(--preforms-control-pad, 0.5rem) 0.875rem;
    border: 1px solid var(--muted);
    border-radius: var(--preforms-radius);
    background: transparent;
    color: var(--body);
    font: inherit;
    cursor: pointer;

    &:hover {
      border-color: var(--preforms-accent);
      color: var(--bright);
    }
  }

  .subtotal {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    font-size: var(--preforms-font-size-sm, 0.85rem);
    color: var(--preforms-muted);
    white-space: nowrap;

    output {
      font-size: 1.125rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--bright);
    }
  }

  .preforms-array-remove {
    margin-left: 0.5rem;
    border: 0;
    background: transparent;
    color: var(--preforms-muted);
    font-size: 1.125rem;
    cursor: pointer;

    &:hover:not(:disabled) {
      color: var(--preforms-danger);
    }
  }

  // Grand total: the OutputField's label sits right-aligned under the items.
  label.output {
    display: flex;
    justify-content: flex-end;
    align-items: baseline;
    gap: 0.75rem;
    margin: 0.5rem 0 1rem;
    color: var(--preforms-muted);

    output {
      font-size: 1.75rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--bright);
    }
  }

  preforms-button:has(.checkout-btn) {
    display: block;
    text-align: right;
  }

  .preforms-button.checkout-btn {
    padding: 0.75rem 1.75rem;
    border: 0;
    border-radius: var(--preforms-radius);
    background: var(--preforms-accent);
    color: var(--preforms-on-accent);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.1s;

    &:active {
      transform: scale(0.97);
    }
  }
}
```

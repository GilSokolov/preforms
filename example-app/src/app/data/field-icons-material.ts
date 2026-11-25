import { NumberField, TextField } from '@preforms/ts/fields';
import {
  Dialog,
  Caption,
  List,
  Title,
  FormTitleLevel,
} from '@preforms/ts/layout';
import { Password } from '@preforms/ts/semantic';

export const iconsMat = [
  new Password({
    hint: 'At least 8 characters. Use a mix of letters and numbers.',
    minLength: 8,
    autocomplete: 'off',
    icons: [
      {
        name: 'key',
        side: 'right',
        action: 'generatePassword',
        title: 'Generate a random password',
      },
      {
        name: 'visibility_off',
        side: 'right',
        expressions: [
          "field.type = field.type === 'text' ? 'password' : 'text'",
          "icon.name = field.type === 'text' ? 'visibility': 'visibility_off'",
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
        name: 'add',
        side: 'left',
        expressions: ['field.value++'],
      },
      {
        name: 'remove',
        side: 'right',
        expressions: ['field.value--'],
      },
    ],
  }),

  new TextField({
    key: 'search',
    icons: [
      {
        name: 'close',
        side: 'right',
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
        name: 'info',
        side: 'right',
        emit: 'custom:skuInfoOpen',
      },
    ],
  }),

  new Dialog({
    key: 'sku-info',
    disabled: true,
    closeBtn: true,
    fields: [
      new Title('What is SKU?', FormTitleLevel.H2),
      new Caption(
        `A SKU is a unique identifier for each product in your inventory. 
        It helps you track stock, manage orders, and avoid duplicate listings.`,
      ),
      new Title('Tips for creating SKUs:', FormTitleLevel.H3),
      new List([
        'Keep it short and consistent (e.g., EB-AP-2026)',
        'Avoid spaces or special characters',
        'Use a pattern that reflects product type or brand',
      ]),
    ],
    triggers: [
      {
        on: 'custom:skuInfoOpen',
        do: 'update',
        state: {
          disabled: false,
        },
        source: 'SKU',
      },
    ],
    width: '400px',
  }),
];

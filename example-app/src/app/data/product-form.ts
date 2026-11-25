import {
  FormFieldOption,
  FormField,
  FieldArray,
  FieldGroup,
  FieldButton,
} from '@preforms/ts';
import { Submit, CloseDialog, Confirm } from '@preforms/ts/buttons';
import {
  TextField,
  Textarea,
  InputField,
  SelectField,
  NumberField,
  OutputField,
  Checkbox,
  Radio,
  CheckboxGroup,
  ImageField,
} from '@preforms/ts/fields';
import {
  Fieldset,
  FormGrid,
  Details,
  Dialog,
  FormRow,
  FormImage,
  Title,
  FormTitleLevel,
  Caption,
  Divider,
} from '@preforms/ts/layout';
import { Email, Password, Name, Description } from '@preforms/ts/semantic';

const url =
  'https://www.simplyrecipes.com/thmb/qkRyHMXNtnytpTr9Jo7UPipJhT8=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/Simply-Recipes-Garlic-Knot-Chicken-LEAD-2-7d7087b6f7df4b688eb31739c801733e.jpg';

export const productForm = [
  new NumberField({ key: 'id', value: 2316, hidden: true }),
  new FormImage({
    src: '/chickengarlic.jpg',
    width: '400px',
  }),
  new Title('Garlic Knot Chicken Breasts'),
  new Title('$9.34 🏷️', FormTitleLevel.H2),
  new Caption('Tender chicken breast with garlic, rosemary, and a hint of lemon.'),

  new Fieldset('Sides Dish', [
    new Radio({
      key: 'sideDish',
      label: '',
      options: [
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
    placeholder: 'it may not be possible to meetall requests',
  }),

  new Divider({ className: 'form-end' }),

  new FormRow({
    position: 'space-between',
    fields: [
      new NumberField({
        key: 'amount',
        label: '',
        value: 1,
        readonly: true,
        icons: [
          {
            name: 'add',
            side: 'left',
            expressions: ['field.value++'],
          },
          {
            name: 'remove',
            side: 'right',
            expressions: ['field.value <= 1 ? null : --field.value'],
          },
        ],
        className: 'amount-control',
      }),
      new Confirm({ label: 'add to cart', type: 'submit', className: 'primary' }),
    ],
  }),
];

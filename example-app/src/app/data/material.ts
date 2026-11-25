import {
  FormFieldOption,
  FormField,
  FieldArray,
  FieldGroup,
} from '@preforms/ts';
import { Submit, CloseDialog } from '@preforms/ts/buttons';
import {
  TextField,
  Textarea,
  InputField,
  SelectField,
  NumberField,
  OutputField,
  DateRange,
  DateField,
} from '@preforms/ts/fields';
import {
  Fieldset,
  FormGrid,
  Details,
  Dialog,
  FormRow,
  Title,
  FormTitleLevel,
  Caption,
  Divider,
} from '@preforms/ts/layout';
import { Email, Password, Name, Description } from '@preforms/ts/semantic';

export const material = [
  new SelectField({
    key: 'rooms',
    options: ['king', 'queen', 'junior'],
    required: true,
    triggers: [
      {
        on: 'change',
        do: 'update',
        state: {
          hidden: true,
        },
        target: [
          'king-title',
          'queen-title',
          'junior-title',
          'king-description',
          'queen-description',
          'junior-description',
        ],
      },
      {
        on: 'change',
        do: 'update',
        state: {
          hidden: false,
        },
        target: ['$value-title', '$value-description'],
      },
    ],
  }),

  new Divider({ label: 'Room' }),

  new Title({ value: 'King Room', hidden: true, id: 'king-title' }, FormTitleLevel.H2),
  new Title({ value: 'Queen Room', hidden: true, id: 'queen-title' }, FormTitleLevel.H2),
  new Title({ value: 'Junior Room', hidden: true, id: 'junior-title' }, FormTitleLevel.H2),
  new Caption({
    value: `A majestic retreat designed for travelers who appreciate space and elegance. The King Room features a sprawling bed fit for royalty, panoramic city views, and an oversized lounge area perfect for relaxing after a day of adventure—or ruling your own empire. Guests often remark that the minibar feels more like a treasure chest than a snack station.`,
    hidden: true,
    id: 'king-description',
  }),
  new Caption({
    value:
      'Comfort meets sophistication in the Queen Room. Cozy yet stylish, it boasts a plush queen-sized bed, ambient lighting, and a curated collection of faux-artifacts that make every stay Instagram-worthy. Ideal for solo travelers or couples who want a touch of luxury without the fuss of grandeur.',
    hidden: true,
    id: 'queen-description',
  }),
  new Caption({
    value:
      'The Junior Room is small in size but big in personality. With smart, space-saving furniture and quirky design touches, it’s perfect for adventurers who want efficiency without compromising style. Think of it as a boutique hideaway where every corner has a story—some of them even self-writing.',
    hidden: true,
    id: 'junior-description',
  }),
];

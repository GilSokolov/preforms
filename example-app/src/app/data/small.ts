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
  Checkbox,
  Radio,
  CheckboxGroup,
} from '@preforms/ts/fields';
import {
  Fieldset,
  FormGrid,
  Details,
  Dialog,
  FormRow,
} from '@preforms/ts/layout';
import { Email, Password, Name } from '@preforms/ts/semantic';

export const smallForm = [
  new InputField({ key: 'test-checkbox', type: 'checkbox' }),
  new InputField({ key: 'test-radio', type: 'radio', id: 'test-radio1', value: 'M' }),
  new InputField({ key: 'test-radio', type: 'radio', id: 'test-radio2', value: 'F' }),
  new SelectField({ key: 'list', options: ['a', 'b'] }),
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
          "icon.name = field.type === 'text' ? '👁️': '🔑'",
        ],
      },
    ],
  }),
  new Radio('gender', ['male', 'female']),
  new CheckboxGroup('notifications', ['email', 'sms', 'push'], ['email']),
];

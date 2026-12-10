import {
  FieldEventType,
  FieldGroup,
  FieldWrapper,
  TriggerAction,
  type FetchTrigger,
} from '@preforms/ts';
import { InputField, OutputField } from '@preforms/ts/fields';
import { Divider, FormImage } from '@preforms/ts/layout';

import { HpMeterField } from './hp-meter';

/** One side of the battle: a card that starts hidden and appears once a Pokemon is picked. */
export function createPlayer(
  key: 'p1' | 'p2',
  title: string,
  hpLeft: string,
  fetches: FetchTrigger[],
) {
  // The raw numbers, kept as data for the calculations and not drawn.
  const data = (name: string, type: 'text' | 'number' = 'number') =>
    new InputField({ type, key: name, id: `${key}-${name}`, hidden: true });

  const card = new FieldWrapper({
    className: 'card',
    fields: [
      new Divider({ label: title }),
      new FormImage({ src: '', alt: `${title} Pokemon`, key: 'image', id: `${key}-image` }),
      data('name', 'text'),
      data('hp'),
      data('attack'),
      data('defense'),
      new OutputField({
        key: 'stats',
        id: `${key}-stats`,
        label: '',
        for: [key],
        calculation: `${key}.name
          ? ${key}.name + ' · ATK ' + ${key}.attack + ' · DEF ' + ${key}.defense
          : ''`,
      }),
      new HpMeterField({ key: 'left', id: `${key}-left`, for: ['strike'], calculation: hpLeft }),
    ],
  });

  return new FieldGroup({
    key,
    hidden: true,
    fields: [card],
    triggers: [
      ...fetches,
      {
        on: FieldEventType.SELECT,
        do: TriggerAction.UPDATE,
        state: { hidden: false },
      },
    ],
  });
}

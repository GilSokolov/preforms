import {
  FieldButton,
  FieldEventType,
  FormActions,
  FormRow,
  TriggerAction,
  fetchOptions,
  hideWhen,
} from '@preforms/ts';
import { FormImage } from '@preforms/ts/layout';
import { NumberField, OutputField, Radio, Select } from '@preforms/ts/fields';

import { damage, ENEMY_HP, PLAYER_HP, RESULT } from './battle-rules';
import { createPlayer } from './player-card';
import { fetchMove, fetchPokemon, POKEAPI, RANDOM_POKEMON } from './pokemon-api';

/** True once one side is out of HP. */
const FAINTED = 'p1.left === 0 || p2.left === 0';

/** The whole game, top to bottom: two selects, the arena, the result and the buttons. */
export function createBattleForm() {
  return [
    new Select({
      key: 'type',
      label: '1. Choose a Pokemon type',
      options: [],
      triggers: [
        fetchOptions(`${POKEAPI}/type/`, { from: 'results', value: 'url', label: 'name' }),
      ],
    }),
    new Select({
      key: 'pokemon',
      label: '2. Choose your Pokemon',
      hidden: true,
      options: [],
      triggers: [
        fetchOptions('$value', {
          source: 'type',
          from: 'pokemon',
          value: 'pokemon.url',
          label: 'pokemon.name',
        }),
        {
          on: FieldEventType.SELECT,
          source: 'type',
          do: TriggerAction.UPDATE,
          state: { hidden: false },
        },
      ],
    }),

    // Writing `strike` recalculates both health bars. `settled` is written right after it,
    // so the result reads the new health bars.
    new NumberField({
      key: 'strike',
      hidden: true,
      triggers: [
        // A new Pokemon or a new opponent starts the battle over.
        {
          on: [FieldEventType.SELECT, FieldEventType.CLICK],
          source: ['pokemon', 'newOpponent'],
          do: TriggerAction.UPDATE,
          target: ['strike', 'settled'],
          state: { value: 0 },
        },
        {
          on: FieldEventType.CLICK,
          source: 'attack',
          do: TriggerAction.UPDATE,
          target: ['strike', 'settled'],
          state: { value: 1 },
        },
      ],
    }),
    new NumberField({ key: 'settled', hidden: true }),

    // The damage of this turn, which both health bars read.
    new OutputField({
      key: 'toEnemy',
      hidden: true,
      for: ['strike'],
      calculation: damage('p1', 'p2'),
    }),
    new OutputField({
      key: 'toPlayer',
      hidden: true,
      for: ['strike'],
      calculation: damage('p2', 'p1'),
    }),

    new FormRow({
      className: 'arena',
      gap: '12px',
      fields: [
        // `$value` is the picked Pokemon's own API address.
        createPlayer('p1', 'You', PLAYER_HP, [
          fetchPokemon(FieldEventType.SELECT, 'pokemon', '$value', 'back_default'),
          fetchMove(),
        ]),
        createPlayer('p2', 'Enemy', ENEMY_HP, [
          fetchPokemon(FieldEventType.SELECT, 'pokemon', RANDOM_POKEMON, 'front_default'),
          fetchPokemon(FieldEventType.CLICK, 'newOpponent', RANDOM_POKEMON, 'front_default'),
        ]),
      ],
    }),
    // Flashes on each attack: shown at once, hidden again by a debounced trigger.
    new FormImage({
      key: 'hit',
      src: 'hit.gif',
      alt: '',
      className: 'hit',
      hidden: true,
      triggers: [
        {
          on: FieldEventType.CLICK,
          source: 'attack',
          do: TriggerAction.UPDATE,
          state: { hidden: false },
        },
        {
          on: FieldEventType.CLICK,
          source: 'attack',
          do: TriggerAction.UPDATE,
          state: { hidden: true },
          debounce: 600,
        },
      ],
    }),
    // Shown only when you win.
    new FormImage({
      key: 'fireworks',
      src: 'fireworks.gif',
      alt: 'Fireworks',
      className: 'fireworks',
      hidden: true,
      triggers: [hideWhen('p2.left !== 0', 'result')],
    }),
    new OutputField({
      key: 'result',
      className: 'result',
      label: '',
      for: ['settled'],
      calculation: RESULT,
    }),

    // Radios, so all four moves are on screen at once.
    new Radio({
      key: 'move',
      label: '3. Choose your move',
      className: 'move',
      hidden: true,
      options: [],
      triggers: [
        fetchOptions('$value', {
          source: 'pokemon',
          on: FieldEventType.SELECT,
          from: 'attacks',
          value: 'url',
          label: 'name',
        }),
        {
          on: FieldEventType.SELECT,
          source: 'pokemon',
          do: TriggerAction.UPDATE,
          state: { hidden: false, value: '' },
        },
      ],
    }),

    // One button at a time: Attack during a battle, New opponent once someone has fainted.
    // `result` changes whenever a battle ends or starts over, so both listen to it.
    new FormActions([
      new FieldButton({
        key: 'attack',
        type: 'button',
        label: 'Attack!',
        hidden: true,
        triggers: [
          // A new Pokemon has no move picked yet.
          hideWhen(
            `!move || ${FAINTED}`,
            ['pokemon', 'move', 'result'],
            [FieldEventType.SELECT, FieldEventType.CHANGE],
          ),
          // Submitting is what fills the page's Result panel.
          { on: FieldEventType.CLICK, do: TriggerAction.SUBMIT, skipValidation: true },
        ],
      }),
      new FieldButton({
        key: 'newOpponent',
        type: 'button',
        label: 'New opponent',
        hidden: true,
        triggers: [hideWhen(`!(${FAINTED})`, 'result')],
      }),
    ]),
  ];
}

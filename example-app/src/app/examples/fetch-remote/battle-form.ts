import { FieldButton, FieldEventType, FormActions, FormRow, TriggerAction } from '@preforms/ts';
import { NumberField, OutputField, Select } from '@preforms/ts/fields';

import { ENEMY_HP, PLAYER_HP, RESULT } from './battle-rules';
import { createPlayer } from './player-card';
import { fetchPokemon, POKEAPI, RANDOM_POKEMON } from './pokemon-api';

/** The whole game, top to bottom: two selects, the arena, the result and the buttons. */
export function createBattleForm() {
  return [
    new Select({
      key: 'type',
      label: '1. Choose a Pokemon type',
      options: [],
      triggers: [
        {
          on: FieldEventType.INIT,
          do: TriggerAction.FETCH,
          fetchUrl: `${POKEAPI}/type/`,
          mode: 'patch',
          projection: {
            target: 'options',
            select: { value: 'url', label: 'name' },
            source: 'results',
          },
        },
      ],
    }),
    new Select({
      key: 'pokemon',
      label: '2. Choose your Pokemon',
      hidden: true,
      options: [],
      triggers: [
        {
          on: FieldEventType.CHANGE,
          source: 'type',
          do: TriggerAction.FETCH,
          fetchUrl: '$value',
          mode: 'patch',
          projection: {
            target: 'options',
            select: { value: 'pokemon.url', label: 'pokemon.name' },
            source: 'pokemon',
          },
        },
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
        {
          on: FieldEventType.SELECT,
          source: 'pokemon',
          do: TriggerAction.UPDATE,
          target: ['strike', 'settled'],
          state: { value: 0 },
        },
        {
          on: FieldEventType.CLICK,
          source: 'newOpponent',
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

    new FormRow({
      className: 'arena',
      gap: '12px',
      fields: [
        // `$value` is the picked Pokemon's own API address.
        createPlayer('p1', 'You', PLAYER_HP, [
          fetchPokemon(FieldEventType.SELECT, 'pokemon', '$value', 'back_default'),
        ]),
        createPlayer('p2', 'Enemy', ENEMY_HP, [
          fetchPokemon(FieldEventType.SELECT, 'pokemon', RANDOM_POKEMON, 'front_default'),
          fetchPokemon(FieldEventType.CLICK, 'newOpponent', RANDOM_POKEMON, 'front_default'),
        ]),
      ],
    }),
    new OutputField({
      key: 'result',
      className: 'result',
      label: '',
      for: ['settled'],
      calculation: RESULT,
    }),

    // One button at a time: Attack during a battle, New opponent once someone has fainted.
    new FormActions([
      new FieldButton({
        key: 'attack',
        type: 'button',
        label: 'Attack!',
        hidden: true,
        triggers: [
          {
            on: FieldEventType.SELECT,
            source: 'pokemon',
            do: TriggerAction.UPDATE,
            state: { hidden: false },
          },
          {
            on: FieldEventType.CLICK,
            source: 'newOpponent',
            do: TriggerAction.UPDATE,
            state: { hidden: false },
          },
          {
            on: FieldEventType.CHANGE,
            source: 'result',
            do: TriggerAction.UPDATE,
            condition: { operator: 'eq', value: 0, field: 'p1.left' },
            state: { hidden: true },
          },
          {
            on: FieldEventType.CHANGE,
            source: 'result',
            do: TriggerAction.UPDATE,
            condition: { operator: 'eq', value: 0, field: 'p2.left' },
            state: { hidden: true },
          },
          // Submitting is what fills the page's Result panel.
          { on: FieldEventType.CLICK, do: TriggerAction.SUBMIT, skipValidation: true },
        ],
      }),
      new FieldButton({
        key: 'newOpponent',
        type: 'button',
        label: 'New opponent',
        hidden: true,
        triggers: [
          {
            on: FieldEventType.CHANGE,
            source: 'result',
            do: TriggerAction.UPDATE,
            condition: { operator: 'eq', value: 0, field: 'p1.left' },
            state: { hidden: false },
          },
          {
            on: FieldEventType.CHANGE,
            source: 'result',
            do: TriggerAction.UPDATE,
            condition: { operator: 'eq', value: 0, field: 'p2.left' },
            state: { hidden: false },
          },
          { on: FieldEventType.CLICK, do: TriggerAction.UPDATE, state: { hidden: true } },
          {
            on: FieldEventType.SELECT,
            source: 'pokemon',
            do: TriggerAction.UPDATE,
            state: { hidden: true },
          },
        ],
      }),
    ]),
  ];
}

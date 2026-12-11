# Pokemon Game

A small battle game made of form fields: pick a Pokemon and a move, then attack until one side
faints. The faster side strikes first. A hit grows with the move's power and with a type
matchup: water does double damage to fire.

It shows how far data alone can go:

- **Fetch and projection:** one trigger fills a whole card.
- **Triggers:** the buttons only write fields; other fields react.
- **Calculated fields:** the HP and the result are expression strings, so a server could send
  the rules.
- **A custom field:** the HP bar is the one component written for this game.

---

Data and sprites from [PokeAPI](https://pokeapi.co); the animated sprites come from
[Pokémon Showdown](https://pokemonshowdown.com). Pokémon is a trademark of Nintendo, Creatures
and GAME FREAK. This demo is not affiliated with or endorsed by them.

Live demo: https://preforms.dev/examples/dynamic-select-fetch-remote

## Form (battle-form.ts)

```typescript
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
```

## Player card (player-card.ts)

```typescript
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
  const data = (name: string) =>
    new InputField({ type: 'text', key: name, id: `${key}-${name}`, hidden: true });

  const card = new FieldWrapper({
    className: 'card',
    fields: [
      new Divider({ label: title }),
      new FormImage({ src: '', alt: `${title} Pokemon`, key: 'image', id: `${key}-image` }),
      // The pictures say nothing to a screen reader: `typeText` below does.
      new FieldWrapper({
        className: 'badges',
        fields: ['badge1', 'badge2'].map(
          (badge) =>
            new FormImage({
              src: '',
              alt: '',
              key: badge,
              id: `${key}-${badge}`,
              className: 'badge',
            }),
        ),
      }),
      new OutputField({
        key: 'typeText',
        id: `${key}-typeText`,
        label: '',
        className: 'type-text',
        for: [key],
        calculation: `${key}.types ? 'Type: ' + ${key}.types.join(', ') : ''`,
      }),
      ...['name', 'types', 'hp', 'attack', 'defense', 'speed'].map(data),
      ...['moveName', 'power', 'double', 'half', 'none'].map(data),
      new OutputField({
        key: 'stats',
        id: `${key}-stats`,
        label: '',
        for: [key],
        calculation: `${key}.name
          ? ${key}.name + ' · ATK ' + ${key}.attack
            + ' · DEF ' + ${key}.defense + ' · SPD ' + ${key}.speed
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
```

## Rules (battle-rules.ts)

```typescript
// Battle rules, as expressions: data a server could send.

/** How the attacker's move type does against each of the defender's types. */
const matchup = (a: string, d: string) =>
  `(${d}.types ?? []).reduce((total, type) => total *
    ((${a}.double ?? []).includes(type) ? 2
    : (${a}.half ?? []).includes(type) ? 0.5
    : (${a}.none ?? []).includes(type) ? 0 : 1), 1)`;

/** HP a hit takes: attack against defense, scaled by the move's power and the matchup. */
export const damage = (a: 'p1' | 'p2', d: 'p1' | 'p2') =>
  `strike ? Math.round(Math.max(5, ${a}.attack - ${d}.defense / 2)
    * (${a}.power ?? 40) / 60 * ${matchup(a, d)}) : 0`;

// The faster side strikes first, and a side that faints from that hit does not hit back.
export const PLAYER_HP = `strike
  ? (p1.speed >= p2.speed && (p2.left ?? p2.hp) <= toEnemy
    ? (p1.left ?? p1.hp)
    : Math.max(0, (p1.left ?? p1.hp) - toPlayer))
  : null`;
// Calculated after yours, so `p1.left` is already this turn's.
export const ENEMY_HP = `strike
  ? (p1.speed < p2.speed && p1.left === 0
    ? (p2.left ?? p2.hp)
    : Math.max(0, (p2.left ?? p2.hp) - toEnemy))
  : null`;

const note = (a: string, d: string) =>
  `(${matchup(a, d)} > 1 ? ' (super effective!)'
    : ${matchup(a, d)} === 0 ? ' (no effect)'
    : ${matchup(a, d)} < 1 ? ' (not very effective)' : '')`;

export const RESULT = `
  p2.left === 0 ? p2.name + ' fainted. You win!'
  : p1.left === 0 ? p1.name + ' fainted. You lose!'
  : settled ? p1.moveName + ' took ' + toEnemy + ' HP' + ${note('p1', 'p2')} + '. '
    + p2.name + ' used ' + p2.moveName + ' for ' + toPlayer + ${note('p2', 'p1')} + '.'
  : ''`;

type Side = { name: string; hp: number; left: number | null };

/** What the page's Result panel shows, taken from the form's values. */
export function battleSummary(values: Record<string, unknown>) {
  const { p1, p2, result } = values as { p1: Side; p2: Side; result: string };
  const side = ({ name, left, hp }: Side) => ({ pokemon: name, hp: `${left ?? hp} / ${hp}` });
  return { result, you: side(p1), enemy: side(p2) };
}
```

## API (pokemon-api.ts)

```typescript
import { FieldEventType, TriggerAction, type FetchTrigger } from '@preforms/ts';
import { from } from 'rxjs';

export const POKEAPI = 'https://pokeapi.co/api/v2';
/** PokeAPI has no random endpoint: the fetcher below turns this into one. */
export const RANDOM_POKEMON = `${POKEAPI}/pokemon/random`;

const cache = new Map<string, Promise<any>>();

function get(url: string): Promise<any> {
  let request = cache.get(url);
  if (!request) {
    request = fetch(url).then((res) => res.json());
    request.catch(() => cache.delete(url));
    cache.set(url, request);
  }
  return request;
}

/** A move and what its type does to others, joined from two requests. */
async function moveDetails(move: any) {
  const { damage_relations: relations } = await get(move.type.url);
  const names = (list: { name: string }[]) => list.map((type) => type.name);
  return {
    name: move.name,
    // A few damaging moves have no fixed power.
    power: move.power ?? 40,
    double: names(relations.double_damage_to),
    half: names(relations.half_damage_to),
    none: names(relations.no_damage_to),
  };
}

/** Up to `count` items spread over the list: the same ones every time for the same list. */
function spread<T>(list: T[], count: number): T[] {
  const step = Math.max(1, Math.floor(list.length / count));
  return list.filter((_, i) => i % step === 0).slice(0, count);
}

/** The picture of a type's name, e.g. a "WATER" label. */
const badge = (type: any) => type?.sprites?.['generation-viii']?.['sword-shield']?.name_icon ?? '';

/** Adds four damaging moves to a Pokemon, and picks one of them for the enemy to use. */
async function battleReady(pokemon: any) {
  const classes = await Promise.all(
    ['physical', 'special'].map((name) => get(`${POKEAPI}/move-damage-class/${name}`)),
  );
  const types = await Promise.all(pokemon.types.map((t: any) => get(t.type.url)));
  const names = (lists: any[]) => new Set(lists.flatMap((l) => l.moves.map((m: any) => m.name)));
  const damaging = names(classes);
  const ownType = names(types);

  // Two moves of its own type, so matchups matter, and the rest from the others.
  const known: any[] = pokemon.moves
    .map((m: any) => m.move)
    .filter((m: any) => damaging.has(m.name));
  const own = spread(
    known.filter((m: any) => ownType.has(m.name)),
    2,
  );
  const others = spread(
    known.filter((m: any) => !ownType.has(m.name)),
    4 - own.length,
  );
  const attacks = [...own, ...others];
  const picked = attacks[Math.floor(Math.random() * attacks.length)];

  return {
    ...pokemon,
    attacks,
    // Doubled, so a battle lasts more than one hit.
    hp: pokemon.stats[0].base_stat * 2,
    typeNames: pokemon.types.map((t: any) => t.type.name),
    // The second one is empty for a Pokemon with one type.
    badges: [badge(types[0]), badge(types[1])],
    move: picked && (await moveDetails(await get(picked.url))),
  };
}

/** How often the enemy is a shiny one. Far more often than in the games, so you see it. */
const SHINY_CHANCE = 1 / 8;

/** The same Pokemon in its other colours, and named so. */
function shiny(pokemon: any) {
  const { showdown } = pokemon.sprites.other;
  if (!showdown.front_shiny) return pokemon;
  return {
    ...pokemon,
    name: `shiny ${pokemon.name}`,
    sprites: {
      ...pokemon.sprites,
      other: {
        ...pokemon.sprites.other,
        showdown: { ...showdown, front_default: showdown.front_shiny },
      },
    },
  };
}

/**
 * Runs every `fetch` trigger of the form (given to `providePreformsFetcher`). A trigger makes
 * one request, so the responses that need more than one are joined here.
 */
export function pokemonFetcher(url: string) {
  const target =
    url === RANDOM_POKEMON ? `${POKEAPI}/pokemon/${Math.floor(Math.random() * 151) + 1}` : url;
  return from(
    get(target).then((res) => {
      if (url === RANDOM_POKEMON && Math.random() < SHINY_CHANCE) return battleReady(shiny(res));
      if (target.includes('/pokemon/')) return battleReady(res);
      if (target.includes('/move/')) return moveDetails(res);
      return res;
    }),
  );
}

/** Where a move's fields are in a response: at the root, or under `move`. */
const moveFields = (at: string) => ({
  moveName: `${at}name`,
  power: `${at}power`,
  double: `${at}double`,
  half: `${at}half`,
  none: `${at}none`,
});

/** Fills a card from a request: the projection maps the response onto its fields. */
function fillCard(
  on: FieldEventType,
  source: string,
  url: string,
  select: Record<string, string>,
): FetchTrigger {
  return {
    on,
    source,
    do: TriggerAction.FETCH,
    fetchUrl: url,
    mode: 'patch',
    projection: { target: 'value', select },
  };
}

export function fetchPokemon(
  on: FieldEventType,
  source: string,
  url: string,
  sprite: 'back_default' | 'front_default',
) {
  return fillCard(on, source, url, {
    name: 'name',
    types: 'typeNames',
    badge1: 'badges[0]',
    badge2: 'badges[1]',
    hp: 'hp',
    attack: 'stats[1].base_stat',
    defense: 'stats[2].base_stat',
    speed: 'stats[5].base_stat',
    image: `sprites.other.showdown.${sprite}`,
    // Only the enemy's card uses these: yours come from the move you pick.
    ...(sprite === 'front_default' ? moveFields('move.') : {}),
  });
}

/** Your move, picked from the dropdown. */
export function fetchMove() {
  // A radio group sends `change`, not `select`.
  return fillCard(FieldEventType.CHANGE, 'move', '$value', moveFields(''));
}
```

## HP bar (hp-meter.ts)

```typescript
import { Component } from '@angular/core';
import { OutputFieldBase, PreformsElement } from '@preforms/angular/core';
import { OutputField } from '@preforms/ts';

/** A calculated field drawn as a health bar. Its value is the HP left. */
export class HpMeterField extends OutputField {
  override readonly component = 'hp-meter';
}

@PreformsElement({ component: 'hp-meter' })
@Component({
  selector: 'app-hp-meter',
  template: `
    <label [class]="field.className">
      HP {{ left }} / {{ max }}
      <meter
        min="0"
        [max]="max"
        [low]="max * 0.25"
        [high]="max * 0.5"
        [optimum]="max"
        [value]="left"
      >
        {{ left }}
      </meter>
    </label>
  `,
})
export class HpMeterComponent extends OutputFieldBase {
  /** The full HP is the `hp` field next to this one in the same group. */
  get max(): number {
    return Number(this.control.parent?.get('hp')?.value ?? 0);
  }

  /** Nothing calculated yet means nobody has been hit. */
  get left(): number {
    return Number(this.output ?? this.max);
  }
}
```

## Component (dynamic-form-fetch-remote.component.ts)

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms, providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';

import { createBattleForm } from './battle-form';
import { battleSummary } from './battle-rules';
import { pokemonFetcher } from './pokemon-api';

@Component({
  selector: 'app-dynamic-form-fetch-remote',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" className="pokemon" />`,
  styleUrl: './dynamic-form-fetch-remote.component.scss',
  imports: [Preforms],
  providers: [provideNativeForms(), providePreformsFetcher(pokemonFetcher)],
  encapsulation: ViewEncapsulation.None,
})
export class DynamicFormFetchRemoteComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = createBattleForm();

  /** Shows the state of the battle after each attack. */
  logData(values: Record<string, unknown>) {
    this.formChange.emit(battleSummary(values));
  }
}
```

## SCSS (dynamic-form-fetch-remote.component.scss)

```scss
.pokemon {
  .arena {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  /* Same rows in both cards, so sprites, stats and HP bars line up. */
  /* The extra selectors outrank the library's own wrapper and image styles. */
  .arena preforms-field-group.card {
    display: block;
    padding: 8px;
    border: 1px solid var(--preforms-border, #8884);
    border-radius: 8px;
    text-align: center;
  }

  .card .preforms-image {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    height: 96px;
  }

  /* The sprites are small GIFs: shown at their own size, only ever scaled down. */
  .card .preforms-image img {
    max-width: 100%;
    max-height: 100%;
  }

  /* The two type labels sit side by side, under the sprite. */
  .card preforms-field-group.badges {
    display: flex;
    justify-content: center;
    gap: 4px;
    height: 16px;
    margin-top: 4px;
  }

  .card .preforms-image.badge {
    height: 16px;
    margin: 0;
  }

  .card .badge img[src=''] {
    display: none;
  }

  .card .type-text {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .card output {
    display: block;
    margin: 8px 0;
    text-transform: capitalize;
  }

  .card meter {
    display: block;
    width: 100%;
    height: 1rem;
  }

  /* Drawn over the cards without taking space, so nothing moves on a hit. */
  .preforms-image.hit {
    position: relative;
    height: 0;
    margin: 0;
    pointer-events: none;
  }

  .hit img {
    position: absolute;
    bottom: 80px;
    left: 50%;
    translate: -50%;
  }

  .fireworks img {
    max-width: 100%;
    margin: 0 auto;
  }

  @media (prefers-reduced-motion: reduce) {
    .fireworks,
    .hit {
      display: none;
    }
  }

  .result {
    display: block;
  }

  .result output::first-letter {
    text-transform: uppercase;
  }

  .result output {
    display: block;
    margin: 12px 0;
    text-align: center;
    font-weight: 700;
  }

  /* Two by two, like the move menu in the games. */
  .preforms-radio-group {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin: 0 0 12px;
    padding: 0;
    border: 0;
  }

  .preforms-choice.move {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding: 8px;
    border: 1px solid var(--preforms-border, #8884);
    border-radius: 8px;
    cursor: pointer;
    text-transform: capitalize;
  }

  .preforms-choice.move:has(:checked) {
    border-color: var(--preforms-accent, AccentColor);
  }

  .preforms-form-actions {
    justify-content: center;
    gap: 12px;
  }
}
```

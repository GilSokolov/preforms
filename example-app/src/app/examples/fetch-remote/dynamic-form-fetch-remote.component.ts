import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { PREFORMS_FETCHER } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import {
  FieldButton,
  FieldGroup,
  FieldWrapper,
  FieldEventType,
  TriggerAction,
} from '@preforms/ts';
import {
  InputField,
  NumberField,
  OutputField,
  Select,
} from '@preforms/ts/fields';
import { Dialog, Divider, FormImage, Title } from '@preforms/ts/layout';

import { from } from 'rxjs';

function randomIntBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createPlayer(playerName: string, url = '$value', showdown = 'back_default') {
  return new FieldGroup({
    key: playerName,
    hidden: true,
    fields: [
      new FormImage({
        src: '',
        key: 'image',
        id: `${playerName}-image`,
      }),
      new InputField({
        type: 'number',
        key: 'hp',
        id: `${playerName}-hp`,
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new InputField({
        type: 'number',
        key: 'attack',
        id: `${playerName}-attack`,
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new InputField({
        type: 'number',
        key: 'defense',
        id: `${playerName}-defense`,
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new NumberField({
        key: 'hit',
        id: `${playerName}-hit`,
        readonly: true,
        className: 'hit',
      }),
      new OutputField({
        key: 'damage',
        id: `${playerName}-damage`,
        calculation: `
        ${playerName}.hit ? Number(${playerName}.defense) - Number(${playerName}.hit) : 0`,
        for: ['p1', 'p2'],
        // hidden: true,
      }),
    ],
    triggers: [
      {
        on: FieldEventType.SELECT,
        do: TriggerAction.FETCH,
        fetchUrl: url,
        source: 'pokemon',
        mode: 'patch',
        projection: {
          target: 'value',
          select: {
            hp: 'stats[0].base_stat',
            attack: 'stats[1].base_stat',
            defense: 'stats[2].base_stat',
            image: `sprites.other.showdown.${showdown}`,
          },
        },
      },
      {
        on: FieldEventType.SELECT,
        do: TriggerAction.UPDATE,
        state: {
          hidden: false,
        },
      },
    ],
  });
}

@Component({
  selector: 'app-dynamic-form-fetch-remote',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" className="pokemon" />`,
  imports: [Preforms],
  styles: [
    `
      .pokemon {
        .grid {
          max-width: 400px;
          padding: 20px;
          display: grid;
          grid-template-areas: 'a a' 'b b';
          gap: 10px;
          grid-auto-rows: 40px 300px;
          align-items: end;
        }

        .hit {
          .preforms-input-field {
            all: unset;
          }
        }

        .indicator {
          .preforms-input-field {
            max-width: 100%;
          }
        }

        .primary {
          background-color: rgb(255, 187, 0);
          padding: 0.6rem 2rem;
          border: 1px solid #cfd6e3;
          border-radius: 25px;
          font-weight: 700;
          margin-top: 30px;
          display: inline-block;
        }
      }
    `,
  ],
  providers: [
    NATIVE_FORM_ELEMENTS,
    {
      provide: PREFORMS_FETCHER,
      useValue: (url: string) => {
        return from(fetch(url).then((res) => res.json()));
      },
    },
  ],
  encapsulation: ViewEncapsulation.None,
})
export class DynamicFormFetchRemoteComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new OutputField({
      key: 'score',
      calculation: 'Number(p1.damage) > Number(p2.damage)',
      for: ['p1', 'p2'],
      hidden: true,
    }),
    new Dialog({
      key: 'popup',
      fields: [],
      triggers: [
        {
          on: 'change',
          do: 'update',
          state: {
            fields: [new Title('You win!')],
          },
          condition: true,
          source: 'score',
        },
        {
          on: 'change',
          do: 'update',
          state: {
            fields: [new Title('You lose!')],
          },
          condition: false,
          source: 'score',
        },
      ],
    }),

    new FieldWrapper({
      className: 'grid',
      fields: [
        new Divider({ label: 'Player' }),
        new Divider({ label: 'Enemy' }),
        createPlayer('p1'),
        createPlayer(
          'p2',
          'https://pokeapi.co/api/v2/pokemon/' + randomIntBetween(1, 151),
          'front_default',
        ),
      ],
    }),
    new Divider({ label: 'Play!' }),
    new Select({
      key: 'type',
      label: 'Select Pokemon Type',
      options: [],
      triggers: [
        {
          on: FieldEventType.INIT,
          do: TriggerAction.FETCH,
          fetchUrl: 'https://pokeapi.co/api/v2/type/',
          mode: 'patch',
          projection: {
            target: 'options',
            select: {
              value: 'url',
              label: 'name',
            },
            source: 'results',
          },
        },
      ],
    }),
    new Select({
      key: 'pokemon',
      label: 'Select Pokemon',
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
            select: {
              value: 'pokemon.url',
              label: 'pokemon.name',
            },
            source: 'pokemon',
          },
        },
        {
          on: FieldEventType.SELECT,
          source: 'type',
          do: TriggerAction.UPDATE,
          state: {
            hidden: false,
          },
        },
      ],
    }),
    new FieldButton({
      type: 'button',
      label: 'Attack!',
      hidden: true,
      className: 'primary',
      triggers: [
        {
          on: 'select',
          source: 'pokemon',
          do: 'update',
          state: {
            hidden: false,
          },
        },
        {
          on: 'click',
          do: 'update',
          state: {
            value: {
              hit: 'p1.attack',
            },
          },
          target: ['p2'],
        },
        {
          on: 'click',
          do: 'update',
          state: {
            value: {
              hit: 'p2.attack',
            },
          },
          target: ['p1'],
        },
        {
          on: 'click',
          do: TriggerAction.OPEN_DIALOG,
          target: 'popup',
          debounce: 500,
        },
      ],
    }),
  ];

  logData(data: Record<string, unknown>) {
    console.log(data);

    // this.formChange.emit(data);
  }
}

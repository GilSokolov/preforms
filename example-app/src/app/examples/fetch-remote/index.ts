import { ExampleDefinition, guideDoc } from 'src/app/example-registry';
import { DynamicFormFetchRemoteComponent } from './dynamic-form-fetch-remote.component';
import battleForm from './battle-form.ts.txt';
import playerCard from './player-card.ts.txt';
import battleRules from './battle-rules.ts.txt';
import pokemonApi from './pokemon-api.ts.txt';
import hpMeter from './hp-meter.ts.txt';
import component from './dynamic-form-fetch-remote.component.ts.txt';
import styles from './dynamic-form-fetch-remote.component.scss.txt';
export const DYNAMIC_SELECT_FETCH_REMOTE_EXAMPLE: ExampleDefinition = {
  id: 'dynamic-select-fetch-remote',
  title: 'Pokemon Game',
  description: `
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
  `,
  category: 'showcase',
  demoFirst: true,
  docs: [guideDoc('cookbook', 'Cookbook')],
  component: DynamicFormFetchRemoteComponent,
  assets: [
    { label: 'Form', language: 'typescript', content: battleForm },
    { label: 'Player card', language: 'typescript', content: playerCard },
    { label: 'Rules', language: 'typescript', content: battleRules },
    { label: 'API', language: 'typescript', content: pokemonApi },
    { label: 'HP bar', language: 'typescript', content: hpMeter },
    { label: 'Component', language: 'typescript', content: component },
    { label: 'SCSS', language: 'scss', content: styles },
  ],
};

import { ExampleContent } from 'src/app/example-registry';
import { DynamicFormFetchRemoteComponent } from './dynamic-form-fetch-remote.component';
import battleForm from './battle-form.ts.txt';
import playerCard from './player-card.ts.txt';
import battleRules from './battle-rules.ts.txt';
import pokemonApi from './pokemon-api.ts.txt';
import hpMeter from './hp-meter.ts.txt';
import component from './dynamic-form-fetch-remote.component.ts.txt';
import styles from './dynamic-form-fetch-remote.component.scss.txt';

const exampleContent: ExampleContent = {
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

export default exampleContent;

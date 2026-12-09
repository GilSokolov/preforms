import { ExampleDefinition, guideDoc, repoDoc } from 'src/app/example-registry';
import { ModelToJsonComponent } from './model-to-json.component';
import content from './model-to-json.component.ts.txt';

export const MODEL_TO_JSON_EXAMPLE: ExampleDefinition = {
  id: 'model-to-json',
  title: 'Code or JSON, the same form',
  description: `A form built from classes is already data. JSON.stringify turns it into the JSON a server could store or send, and normalizeForm on that JSON renders the same form again. Switch between the two to see that they behave alike; only one is written in code.`,
  category: 'data-driven',
  docs: [guideDoc('cookbook-json', 'Cookbook in JSON'), repoDoc('concepts', 'Concepts')],
  component: ModelToJsonComponent,
  assets: [{ label: 'TS', language: 'typescript', content }],
};

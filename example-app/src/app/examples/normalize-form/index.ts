import { ExampleDefinition, guideDoc } from 'src/app/example-registry';
import { NormalizeFormComponent } from './normalize-form.component';
import content from './normalize-form.component.ts.txt';

export const NORMALIZE_FORM_EXAMPLE: ExampleDefinition = {
  id: 'normalize-form',
  title: 'Fill in the defaults',
  description: `A form can be written loosely: no ids, no labels, options as plain strings, an old component name. normalizeForm returns a copy with the defaults filled in (kind, id, name, label, autocomplete, option labels), and a form that is already normalised comes back equal, so it is safe to run on every input. Edit the JSON to see what it adds.`,
  category: 'data-driven',
  docs: [guideDoc('cookbook-json', 'Cookbook in JSON')],
  component: NormalizeFormComponent,
  assets: [{ label: 'TS', language: 'typescript', content }],
};

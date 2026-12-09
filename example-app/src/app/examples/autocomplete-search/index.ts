import { ExampleDefinition, guideDoc } from 'src/app/example-registry';
import content from './autocomplete-search.component.ts.txt';
import { AutocompleteSearchComponent } from './autocomplete-search.component';

export const AUTOCOMPLETE_SEARCH_EXAMPLE: ExampleDefinition = {
  id: 'autocomplete-search',
  title: 'Autocomplete with Server Search',
  description: `
Suggestions come from the server as the user types. There is no special option: an
\`input\` trigger with a \`debounce\` runs a \`fetch\`, and the projection writes the
response into the field's \`options\`. A newer request cancels the one still in flight.
  `,
  category: 'data-driven',
  docs: [guideDoc('cookbook', 'Cookbook')],

  component: AutocompleteSearchComponent,

  assets: [{ label: 'TS', language: 'typescript', content }],
};

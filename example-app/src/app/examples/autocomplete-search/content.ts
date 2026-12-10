import { ExampleContent } from 'src/app/example-registry';
import content from './autocomplete-search.component.ts.txt';
import { AutocompleteSearchComponent } from './autocomplete-search.component';

const exampleContent: ExampleContent = {
  component: AutocompleteSearchComponent,
  assets: [{ label: 'TS', language: 'typescript', content }],
};

export default exampleContent;

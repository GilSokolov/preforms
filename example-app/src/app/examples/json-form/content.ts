import { ExampleContent } from 'src/app/example-registry';
import { JsonFormComponent } from './json-form.component';
import content from './json-form.component.ts.txt';
import loader from './load-form.ts.txt';

const exampleContent: ExampleContent = {
  component: JsonFormComponent,
  assets: [
    { label: 'Component', language: 'typescript', content },
    { label: 'Loader', language: 'typescript', content: loader },
  ],
};

export default exampleContent;

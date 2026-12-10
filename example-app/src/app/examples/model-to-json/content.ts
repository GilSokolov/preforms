import { ExampleContent } from 'src/app/example-registry';
import { ModelToJsonComponent } from './model-to-json.component';
import content from './model-to-json.component.ts.txt';

const exampleContent: ExampleContent = {
  component: ModelToJsonComponent,
  assets: [{ label: 'TS', language: 'typescript', content }],
};

export default exampleContent;

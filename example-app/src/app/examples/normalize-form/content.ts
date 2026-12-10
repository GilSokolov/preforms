import { ExampleContent } from 'src/app/example-registry';
import { NormalizeFormComponent } from './normalize-form.component';
import content from './normalize-form.component.ts.txt';

const exampleContent: ExampleContent = {
  component: NormalizeFormComponent,
  assets: [{ label: 'TS', language: 'typescript', content }],
};

export default exampleContent;

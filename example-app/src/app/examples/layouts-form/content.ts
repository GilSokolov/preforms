import { ExampleContent } from 'src/app/example-registry';
import { LayoutsFormComponent } from './layouts-form.component';
import content from './layouts-form.component.ts.txt';

const exampleContent: ExampleContent = {
  component: LayoutsFormComponent,
  assets: [{ label: 'TS', language: 'typescript', content }],
};

export default exampleContent;

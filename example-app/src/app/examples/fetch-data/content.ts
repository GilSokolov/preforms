import { ExampleContent } from 'src/app/example-registry';
import content from './dynamic-form-fetch.component.ts.txt';
import { DynamicFormFetchComponent } from './dynamic-form-fetch.component';

const exampleContent: ExampleContent = {
  component: DynamicFormFetchComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

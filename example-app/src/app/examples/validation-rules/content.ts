import { ExampleContent } from 'src/app/example-registry';
import content from './validation-rules.component.ts.txt';
import { ValidationFormComponent } from './validation-rules.component';

const exampleContent: ExampleContent = {
  component: ValidationFormComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

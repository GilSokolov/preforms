import { ExampleContent } from 'src/app/example-registry';
import content from './async-validate.component.ts.txt';
import { AsyncValidationComponent } from './async-validate.component';

const exampleContent: ExampleContent = {
  component: AsyncValidationComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

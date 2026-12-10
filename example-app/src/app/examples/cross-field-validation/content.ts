import { ExampleContent } from 'src/app/example-registry';
import content from './cross-validation-form.component.ts.txt';
import { CrossValidationFormComponent } from './cross-validation-form.component';

const exampleContent: ExampleContent = {
  component: CrossValidationFormComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

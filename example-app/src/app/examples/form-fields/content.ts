import { ExampleContent } from 'src/app/example-registry';
import { FormFieldsComponent } from './form-fields.component';
import content from './form-fields.component.ts.txt';

const exampleContent: ExampleContent = {
  component: FormFieldsComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

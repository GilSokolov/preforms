import { ExampleContent } from 'src/app/example-registry';
import content from './common-fields.component.ts.txt';
import { CommonFieldsComponent } from './common-fields.component';

const exampleContent: ExampleContent = {
  component: CommonFieldsComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

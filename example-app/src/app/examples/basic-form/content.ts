import { ExampleContent } from 'src/app/example-registry';
import { BasicFormComponent } from './basic-form.component';
import content from './basic-form.component.ts.txt';

const exampleContent: ExampleContent = {
  component: BasicFormComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

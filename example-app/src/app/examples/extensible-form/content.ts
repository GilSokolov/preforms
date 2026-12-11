import { ExampleContent } from 'src/app/example-registry';
import ts from './extensible-form.component.ts.txt';
import password from './password-strength.ts.txt';
import field from './password-strength.field.ts.txt';
import { ExtensibleFormComponent } from './extensible-form.component';

const exampleContent: ExampleContent = {
  component: ExtensibleFormComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content: ts,
    },
    {
      label: 'Custom Component',
      language: 'typescript',
      content: password,
    },
    {
      label: 'Extended Field',
      language: 'typescript',
      content: field,
    },
  ],
};

export default exampleContent;

import { ExampleContent } from 'src/app/example-registry';
import { ExtensibleFormWizardComponent } from './extensible-form-wizard.component';
import ts from './extensible-form-wizard.component.ts.txt';
import component from './wizard.component.ts.txt';
import componentHTML from './wizard.component.html.txt';
import field from './wizard.field.ts.txt';

const exampleContent: ExampleContent = {
  component: ExtensibleFormWizardComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content: ts,
    },
    {
      label: 'wizard.component.ts',
      language: 'typescript',
      content: component,
    },
    {
      label: 'wizard.component.html',
      language: 'html',
      content: componentHTML,
    },
    {
      label: 'wizard.field.ts',
      language: 'typescript',
      content: field,
    },
  ],
};

export default exampleContent;

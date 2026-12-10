import { ExampleContent } from 'src/app/example-registry';
import { GenerateFormComponent } from './generate-form.component';
import content from './generate-form.component.ts.txt';
import recipe from './generate-form.ts.txt';
import model from './scripted-model.ts.txt';

const exampleContent: ExampleContent = {
  component: GenerateFormComponent,
  assets: [
    { label: 'Loop', language: 'typescript', content: recipe },
    { label: 'Component', language: 'typescript', content },
    { label: 'Stand-in model', language: 'typescript', content: model },
  ],
};

export default exampleContent;

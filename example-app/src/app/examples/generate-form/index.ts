import { ExampleDefinition, guideDoc, repoDoc } from 'src/app/example-registry';
import { GenerateFormComponent } from './generate-form.component';
import content from './generate-form.component.ts.txt';
import recipe from './generate-form.ts.txt';
import model from './scripted-model.ts.txt';

export const GENERATE_FORM_EXAMPLE: ExampleDefinition = {
  id: 'generate-form',
  title: 'Describe a form',
  description: `A model writes the form as JSON from a description. The loop checks it with validateForm and sends the problems back until it is valid, then the form renders. The model here is a scripted stand-in, so the demo runs offline.`,
  category: 'data-driven',
  docs: [guideDoc('generate-form', 'Generate a form with a model'), repoDoc('repair-loop', 'The repair loop')],
  component: GenerateFormComponent,
  assets: [
    { label: 'Loop', language: 'typescript', content: recipe },
    { label: 'Component', language: 'typescript', content },
    { label: 'Stand-in model', language: 'typescript', content: model },
  ],
};

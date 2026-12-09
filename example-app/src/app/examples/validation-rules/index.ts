import { ExampleDefinition, guideDoc, repoDoc } from 'src/app/example-registry';
import content from './validation-rules.component.ts.txt';
import { ValidationFormComponent } from './validation-rules.component';

export const SIMPLE_VALIDATION_FORM: ExampleDefinition = {
  id: 'simple-validation-form',
  title: 'Simple validation',
  description:
    'A text field with required, minimum and maximum length and a pattern rule, each with its own error message.',
  component: ValidationFormComponent,
  category: 'validation',
  docs: [guideDoc('cookbook', 'Cookbook'), repoDoc('accessibility', 'Accessibility')],
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

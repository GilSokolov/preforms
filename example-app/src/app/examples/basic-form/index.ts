import { ExampleDefinition, guideDoc, repoDoc } from 'src/app/example-registry';
import { BasicFormComponent } from './basic-form.component';
import content from './basic-form.component.ts.txt';

export const BASIC_FORM_EXAMPLE: ExampleDefinition = {
  id: 'basic-form',
  title: 'Basic Form Example',
  description: `Minimal form with text and email fields to get started quickly.`,
  category: 'getting-started',
  docs: [guideDoc('cookbook', 'Cookbook'), repoDoc('concepts', 'Concepts')],
  component: BasicFormComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

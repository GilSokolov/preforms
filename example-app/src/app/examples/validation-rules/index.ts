import { ExampleDefinition, guideDoc, repoDoc } from 'src/app/example-registry';

export const SIMPLE_VALIDATION_FORM: ExampleDefinition = {
  id: 'simple-validation-form',
  title: 'Simple validation',
  description:
    'A text field with required, minimum and maximum length and a pattern rule, each with its own error message.',
  load: async () => (await import('./content')).default,
  category: 'validation',
  docs: [guideDoc('cookbook', 'Cookbook'), repoDoc('accessibility', 'Accessibility')],
};

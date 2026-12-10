import { ExampleDefinition, guideDoc, repoDoc } from 'src/app/example-registry';

export const BASIC_FORM_EXAMPLE: ExampleDefinition = {
  id: 'basic-form',
  title: 'Basic Form Example',
  description: `Minimal form with text and email fields to get started quickly.`,
  category: 'getting-started',
  docs: [guideDoc('cookbook', 'Cookbook'), repoDoc('concepts', 'Concepts')],
  load: async () => (await import('./content')).default,
};

import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const EXTENSIBILITY_EXAMPLE: ExampleDefinition = {
  id: 'extensibility',
  title: 'Custom Fields',
  description: 'Shows custom fields like PasswordStrengthField and how to use the event system.',
  category: 'customising',
  docs: [guideDoc('cookbook', 'Cookbook')],
  load: async () => (await import('./content')).default,
};

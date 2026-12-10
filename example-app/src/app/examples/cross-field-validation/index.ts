import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const CROSS_VALIDATION_EXAMPLE: ExampleDefinition = {
  id: 'cross-field-validation',
  title: 'Cross Field Validation',
  description:
    'Demonstrates real-world validation scenarios such as password confirmation, email confirmation, date ranges, and order validation.',
  category: 'validation',
  docs: [guideDoc('cookbook', 'Cookbook')],
  load: async () => (await import('./content')).default,
};

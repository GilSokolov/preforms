import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const ASYNC_VALIDATION_EXAMPLE: ExampleDefinition = {
  id: 'async-validation',
  title: 'Async Validation',
  description: `
Demonstrates how to use fetch triggers to perform asynchronous validation.
This example shows a username field that checks availability via an API endpoint
and displays validation hints dynamically.
  `,
  category: 'validation',
  docs: [guideDoc('cookbook', 'Cookbook')],

  load: async () => (await import('./content')).default,
};

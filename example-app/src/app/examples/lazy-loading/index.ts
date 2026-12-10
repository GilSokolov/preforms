import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const LAZY_LOADING_FIELDS_EXAMPLE: ExampleDefinition = {
  id: 'lazy-loading-fields',
  title: 'Lazy Loaded Fields',
  description:
    'Demonstrates lazy-loading custom fields. The editor field component is loaded only when required.',
  category: 'customising',
  docs: [guideDoc('cookbook', 'Cookbook')],
  load: async () => (await import('./content')).default,
};

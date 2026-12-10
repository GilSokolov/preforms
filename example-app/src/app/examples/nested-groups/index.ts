import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const NESTED_GROUPS_EXAMPLE: ExampleDefinition = {
  id: 'nested-groups',
  title: 'Nested groups',
  description:
    'A group holds an object in the value. A dotted path such as address.country reaches a field inside it from a trigger condition, a calculation, a URL placeholder or a server error.',
  load: async () => (await import('./content')).default,
  category: 'fields',
  docs: [guideDoc('cookbook', 'Cookbook')],
};

import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const CART_BUILDER_EXAMPLE: ExampleDefinition = {
  id: 'cart-builder',
  title: 'Dynamic FieldArray',
  description: `
A shopping cart with no template HTML. Add up to 8 items; subtotals and the total update as you type.

- **FieldArray** adds and removes rows (\`minItems\`, \`maxItems\`) and \`value\` seeds the first one.
- **OutputField** calculates. Inside a row it names \`price\` and \`qty\` directly; the total below reads \`items\` and watches \`price[*]\` and \`qty[*]\`.
- **Aggregates** check the whole array: the total stays at or under $2000 and product names are unique.
`,
  category: 'fields',
  docs: [guideDoc('cookbook', 'Cookbook')],
  demoFirst: true,

  load: async () => (await import('./content')).default,
};

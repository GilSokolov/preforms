import { ExampleDefinition, guideDoc, repoDoc } from 'src/app/example-registry';

export const JSON_FORM_EXAMPLE: ExampleDefinition = {
  id: 'json-form',
  title: 'A form from JSON',
  description: `A form is data. This one is plain JSON, as a server would send it. loadForm parses it, fills in the defaults with normalizeForm, checks it with validateForm (a function cannot travel as JSON, so \`json: true\`), and only then renders it. Break the JSON, for example by pointing a trigger at an id that does not exist, and press Render form to see the problems.`,
  category: 'data-driven',
  docs: [guideDoc('cookbook-json', 'Cookbook in JSON'), repoDoc('security', 'Security')],
  load: async () => (await import('./content')).default,
};

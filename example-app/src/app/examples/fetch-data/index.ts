import { ExampleDefinition, guideDoc } from 'src/app/example-registry';
export const DYNAMIC_SELECT_FETCH_EXAMPLE: ExampleDefinition = {
  id: 'dynamic-select-fetch',
  title: 'Fetch Form',
  description: `
Pick a product and the rest of the form changes to match it. The select has one trigger: on
\`change\` it fetches \`/api/forms/$value\` with \`mode: 'replace'\`, and the fields that come back
replace the whole form. Here a fetcher in the component stands in for the server.

Each response includes the select again, so the choice stays on screen. Use this when an early
answer changes the structure of the form, as in a product configurator or onboarding.
  `,
  category: 'data-driven',
  demoFirst: true,
  docs: [guideDoc('cookbook', 'Cookbook')],
  load: async () => (await import('./content')).default,
};

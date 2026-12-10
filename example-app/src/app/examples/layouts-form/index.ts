import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const LAYOUTS_FORM_EXAMPLE: ExampleDefinition = {
  id: 'layouts-form',
  title: 'Layouts and Structure',
  description: `Fieldset, FormGrid and Details group and arrange fields without any template HTML.`,
  category: 'fields',
  docs: [guideDoc('cookbook', 'Cookbook')],
  load: async () => (await import('./content')).default,
};

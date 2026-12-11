import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const SIMPLE_FORM_EXAMPLE: ExampleDefinition = {
  id: 'order-form',
  title: 'Order Form',
  description: `
A product order page built from field objects alone, with no form template. Choices change the
price as you make them, the submit button shows the current total, and the quantity stepper is
two buttons with triggers. Fieldsets, rows, an image and headings lay out the page.
  `,
  load: async () => (await import('./content')).default,
  category: 'showcase',
  docs: [guideDoc('cookbook', 'Cookbook')],
};

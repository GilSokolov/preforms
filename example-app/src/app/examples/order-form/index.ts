import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const SIMPLE_FORM_EXAMPLE: ExampleDefinition = {
  id: 'order-form',
  title: 'Order Form',
  description: `
  Modern product/order form demo built with @preforms/angular featuring:

  - live price recalculation
  - dynamic submit button text
  - quantity stepper with emoji buttons
  - conditional field visibility/logic
  - fieldsets, rows & dividers
  - product image + rich typography
  - fully declarative field & layout definition

  No handwritten template HTML or reactive forms boilerplate — everything is defined in clean TypeScript objects.
  `,
  load: async () => (await import('./content')).default,
  category: 'showcase',
  docs: [guideDoc('cookbook', 'Cookbook')],
};

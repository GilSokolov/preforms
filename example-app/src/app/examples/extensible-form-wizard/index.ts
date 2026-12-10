import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const EXTENSIBLE_WIZARD_EXAMPLE: ExampleDefinition = {
  id: 'extensible-wizard',
  title: 'Wizard Form',
  description:
    'Demonstrates how the form engine can be extended with custom fields. This example implements a WizardField component that renders multi-step form sections.',
  category: 'showcase',
  docs: [guideDoc('cookbook', 'Cookbook')],
  load: async () => (await import('./content')).default,
};

import { ExampleDefinition, guideDoc } from 'src/app/example-registry';
export const DYNAMIC_CONTENT: ExampleDefinition = {
  id: 'room-selection',
  title: 'Dynamic Content',
  description:
    'Shows how triggers can dynamically reveal content based on a selected value. Selecting a room type displays the corresponding title and description.',
  category: 'validation',
  docs: [guideDoc('cookbook', 'Cookbook')],

  load: async () => (await import('./content')).default,
};

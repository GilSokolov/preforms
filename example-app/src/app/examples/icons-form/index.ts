import { ExampleDefinition, repoDoc } from 'src/app/example-registry';

export const ICONS_FIELDS_EXAMPLE: ExampleDefinition = {
  id: 'icons-fields',
  title: 'Icons & Input Actions',
  description: `
Demonstrates interactive field icons. Includes:
- Password show/hide and generate buttons
- Number increment/decrement icons
- Clearable text field
- Info icon triggering a dialog
- Plain icons beside a label, description and hint
- Custom event triggers
`,
  category: 'fields',
  docs: [repoDoc('icons', 'Icons')],

  load: async () => (await import('./content')).default,
};

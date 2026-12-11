import { ExampleDefinition, repoDoc } from 'src/app/example-registry';

export const THEMING_EXAMPLE: ExampleDefinition = {
  id: 'theming',
  title: 'Theming',
  description: `
Native fields take their colours, spacing and corners from \`--preforms-*\` CSS custom properties.
The library never sets them, so set them on any ancestor, and two forms on one page can look
different. A token you leave unset falls back to a system colour that follows light or dark mode.

Try the presets below, or edit single tokens. The Theming guide lists every token.
  `,
  category: 'customising',
  demoFirst: true,
  docs: [repoDoc('theming', 'Theming')],
  load: async () => (await import('./content')).default,
};

import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const LIVE_QUOTES_EXAMPLE: ExampleDefinition = {
  id: 'live-quotes',
  title: 'Live Quotes',
  description: `
A EUR/USD order ticket whose prices follow a stream.

- **One form trigger:** \`load\` on \`init\` subscribes once for the whole form.
- **\`mode: 'values'\`:** each \`{ bid, ask, time, id }\` message sets the fields it names.
- **A live total:** a calculated field follows the prices, the side and the amount.
- **The quote id:** a hidden field sends back the id of the prices that were on screen.

The quotes are simulated in the browser: there is no server.
  `,
  category: 'data-driven',
  docs: [guideDoc('cookbook', 'Cookbook')],
  load: async () => (await import('./content')).default,
};

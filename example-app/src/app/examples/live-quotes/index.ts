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

The same setup fits anywhere a server pushes values into an open form: FX or crypto order tickets,
betting odds, auction bids, live checkout totals or stock levels, and device readings an operator
signs off with a reading ID. Be careful with fields the user edits: each message overwrites every
field it names.

The quotes are simulated in the browser: there is no server.
  `,
  category: 'data-driven',
  docs: [guideDoc('cookbook', 'Cookbook')],
  load: async () => (await import('./content')).default,
};

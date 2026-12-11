import { ExampleDefinition, repoDoc } from 'src/app/example-registry';

export const CAPTCHA_EXAMPLE: ExampleDefinition = {
  id: 'captcha',
  title: 'Captcha (Turnstile)',
  description: `A Captcha field draws a Cloudflare Turnstile widget and holds submit back until it has a token. The token proves nothing in the browser: your server must verify it with your secret key before it trusts the request. This demo uses Cloudflare's test key and a stand-in for the server. Sign up, then post without a token or with a made-up one.`,
  category: 'validation',
  docs: [repoDoc('security', 'Security'), repoDoc('field-matrix', 'Field matrix')],
  load: async () => (await import('./content')).default,
};

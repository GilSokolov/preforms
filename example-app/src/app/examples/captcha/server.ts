import { validateValue, type ValueResult } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Captcha } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

/** Cloudflare's public test site key: the widget always passes. Use your own in production. */
export const SITE_KEY = '1x00000000000000000000AA';

/**
 * The form the server owns. The browser renders it; the server checks what comes back.
 * A function, so each caller gets its own field objects: a rendered form changes them.
 */
export const signupFields = () => [
  new Email({ label: 'Email', placeholder: 'you@example.com', required: true }),
  new Captcha({
    provider: 'turnstile',
    siteKey: SITE_KEY,
    theme: 'dark',
    // Turnstile's own option: stretch the widget to the width of the form.
    providerOptions: { size: 'flexible' },
  }),
  new Submit('Sign up'),
];

/** Asks the captcha service whether a token is genuine. */
export type VerifyToken = (token: string) => Promise<boolean>;

/**
 * Turnstile's check. It needs your secret key, so it runs on the server only. A token is
 * good once and for five minutes: Cloudflare refuses it the second time.
 */
export const turnstileVerify =
  (secret: string): VerifyToken =>
  async (token) => {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
    });
    const result = (await response.json()) as { success: boolean };
    return result.success;
  };

export interface SignupResult {
  valid: boolean;
  value: ValueResult['value'];
  errors: { path: string; message: string }[];
}

/**
 * What a request handler does with a submitted body: verify the token first, then check the
 * rest against the form, and trust only `value`.
 *
 * @example
 * await handleSignup(request.body, turnstileVerify(process.env['TURNSTILE_SECRET']!));
 */
export async function handleSignup(body: unknown, verify: VerifyToken): Promise<SignupResult> {
  const captcha = (body as { captcha?: unknown } | null)?.captcha;

  if (typeof captcha !== 'string' || !captcha || !(await verify(captcha))) {
    return {
      valid: false,
      value: {},
      errors: [{ path: 'captcha', message: 'The verification token is missing or not genuine.' }],
    };
  }
  const result = validateValue(signupFields(), body);
  // The token has done its job: it is not part of the data you keep.
  const { captcha: _token, ...value } = result.value;
  return { ...result, value };
}

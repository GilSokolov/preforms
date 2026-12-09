import { validateValue, type ValueResult } from '@preforms/ts';

// The form the server owns. The browser renders it; the server checks what comes back
// against the same definition, so it never has to trust the browser's own checks.
export const SIGNUP_FORM = {
  fields: [
    { component: 'input', key: 'email', id: 'email', type: 'email', label: 'Email', required: true },
    { component: 'number', key: 'age', id: 'age', label: 'Age', min: 18, max: 120, required: true },
    {
      component: 'select',
      key: 'plan',
      id: 'plan',
      label: 'Plan',
      required: true,
      options: ['personal', 'team'],
    },
    { component: 'button', type: 'submit', id: 'submit', label: 'Sign up' },
  ],
};

/** What a request handler does with a submitted body: check it, then trust only `value`. */
export function handleSignup(body: unknown): ValueResult {
  return validateValue(SIGNUP_FORM, body);
}

/** A body the form would never send: what someone with a script and your URL can send. */
export const TAMPERED_BODY = { email: 'not-an-email', age: '12', plan: 'enterprise', isAdmin: true };

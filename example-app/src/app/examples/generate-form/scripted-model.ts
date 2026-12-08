import type { Generate } from './generate-form';

// A stand-in for a model, so the demo runs offline and gives the same answer every time.
// Each prompt gets a form whose first version has one mistake (a trigger aims at an id that
// does not exist). When the loop sends the problem back, it gets the corrected form.
// To use a real model, give generateForm a function that calls your API with `request.system`,
// `request.messages` and `request.schema` instead.

const signup = (target: string) => ({
  fields: [
    { component: 'title', label: 'Create your account' },
    { component: 'input', key: 'email', id: 'email', type: 'email', label: 'Email', required: true },
    { component: 'input', key: 'password', id: 'password', type: 'password', label: 'Password', required: true },
    {
      component: 'select',
      key: 'plan',
      id: 'plan',
      label: 'Plan',
      value: 'personal',
      options: ['personal', 'team'],
      triggers: [
        { on: 'change', do: 'update', target, condition: 'team', state: { hidden: false } },
        { on: 'change', do: 'update', target, condition: 'personal', state: { hidden: true } },
      ],
    },
    { component: 'input', key: 'company', id: 'company', label: 'Company', hidden: true },
    { component: 'button', type: 'submit', id: 'submit', label: 'Sign up' },
  ],
});

const feedback = (target: string) => ({
  fields: [
    { component: 'title', label: 'Tell us how we did' },
    { component: 'rating', key: 'score', id: 'score', label: 'Your rating', max: 5 },
    {
      component: 'checkbox',
      key: 'contactMe',
      id: 'contactMe',
      label: 'You may contact me',
      triggers: [
        { on: 'change', do: 'update', target, condition: true, state: { hidden: false, required: true } },
        { on: 'change', do: 'update', target, condition: false, state: { hidden: true, required: false } },
      ],
    },
    { component: 'input', key: 'contactEmail', id: 'contactEmail', type: 'email', label: 'Your email', hidden: true },
    { component: 'textarea', key: 'comments', id: 'comments', label: 'Comments' },
    { component: 'button', type: 'submit', id: 'submit', label: 'Send feedback' },
  ],
});

/** The answers of the demo: a signup form for "account" or "sign up", feedback otherwise. */
export const scriptedModel: Generate = async ({ messages }) => {
  const asked = messages[0]?.content.toLowerCase() ?? '';
  const repaired = messages.length > 1;
  if (/account|sign ?up|register/.test(asked)) return JSON.stringify(signup(repaired ? 'company' : 'compnay'));
  return JSON.stringify(feedback(repaired ? 'contactEmail' : 'contactMail'));
};

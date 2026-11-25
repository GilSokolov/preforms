import { Name } from '@preforms/ts/semantic';

export const fetchData = [
  new Name({
    errors: {
      taken: {
        hint: 'Alreadt taken',
      },
    },
  }),
];

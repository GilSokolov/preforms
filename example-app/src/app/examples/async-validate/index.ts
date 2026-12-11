import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

export const ASYNC_VALIDATION_EXAMPLE: ExampleDefinition = {
  id: 'async-validation',
  title: 'Async Validation',
  description: `Check a value against your server while the user fills in the form, here whether a username is taken.

**Try this:** type \`admin\` and press Tab: the field says it is already taken. Change it to \`ann\` and the error clears.

A \`VALIDATE_ASYNC\` trigger calls \`fetchUrl\` each time the value changes, with \`$value\` replaced by what was typed. The reply names the field by \`id\` and lists its errors, or \`null\` when the value is fine.

\`\`\`ts
new UserName({
  triggers: [
    {
      on: FieldEventType.CHANGE,
      do: TriggerAction.VALIDATE_ASYNC,
      fetchUrl: '/api/check-username/$value',
    },
  ],
});

// The reply for "admin":
[{ id: 'username', errors: { taken: { message: 'already taken' } } }];
\`\`\`

This demo has no server: \`providePreformsFetcher\` answers the request in the browser.`,
  category: 'validation',
  docs: [guideDoc('cookbook', 'Cookbook')],

  load: async () => (await import('./content')).default,
};

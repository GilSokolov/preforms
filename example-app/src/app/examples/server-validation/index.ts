import { ExampleDefinition, guideDoc, repoDoc } from 'src/app/example-registry';
import { ServerValidationComponent } from './server-validation.component';
import content from './server-validation.component.ts.txt';
import server from './server.ts.txt';

export const SERVER_VALIDATION_EXAMPLE: ExampleDefinition = {
  id: 'server-validation',
  title: 'Check the value on the server',
  description: `The server owns the form definition, so it can check a submitted value against it with validateValue: required, type, options, min and max, and unknown keys. It returns the value typed (the string "30" becomes 30) and an error for each problem. Submit the form, then send a tampered request that skips the form entirely.`,
  category: 'data-driven',
  docs: [repoDoc('security', 'Security'), guideDoc('cookbook-json', 'Cookbook in JSON')],
  component: ServerValidationComponent,
  assets: [
    { label: 'Component', language: 'typescript', content },
    { label: 'Server', language: 'typescript', content: server },
  ],
};

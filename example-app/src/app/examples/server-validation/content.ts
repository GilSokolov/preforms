import { ExampleContent } from 'src/app/example-registry';
import { ServerValidationComponent } from './server-validation.component';
import content from './server-validation.component.ts.txt';
import server from './server.ts.txt';

const exampleContent: ExampleContent = {
  component: ServerValidationComponent,
  assets: [
    { label: 'Component', language: 'typescript', content },
    { label: 'Server', language: 'typescript', content: server },
  ],
};

export default exampleContent;

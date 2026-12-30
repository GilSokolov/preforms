import { ExampleContent } from 'src/app/example-registry';
import { LiveQuotesComponent } from './live-quotes.component';
import quoteForm from './quote-form.ts.txt';
import adapter from './quote-adapter.ts.txt';
import component from './live-quotes.component.ts.txt';

const exampleContent: ExampleContent = {
  component: LiveQuotesComponent,
  assets: [
    { label: 'Form', language: 'typescript', content: quoteForm },
    { label: 'Adapter', language: 'typescript', content: adapter },
    { label: 'Component', language: 'typescript', content: component },
  ],
};

export default exampleContent;

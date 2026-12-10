import { ExampleContent } from 'src/app/example-registry';
import content from './icons-form.component.ts.txt';
import config from './app.config.snippet.txt';
import { IconsFormComponent } from './icons-form.component';

const exampleContent: ExampleContent = {
  component: IconsFormComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
    {
      label: 'App Config',
      language: 'typescript',
      content: config,
    },
  ],
};

export default exampleContent;

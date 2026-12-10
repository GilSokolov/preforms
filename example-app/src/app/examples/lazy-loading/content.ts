import { ExampleContent } from 'src/app/example-registry';
import { LazyLoadingFieldsComponent } from './lazy-loading.component';
import ts from './lazy-loading.component.ts.txt';
import editor from './editor.component.snippet.txt';
import config from './app.config.snippet.txt';

const exampleContent: ExampleContent = {
  component: LazyLoadingFieldsComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content: ts,
    },
    {
      label: 'editor.component.ts',
      language: 'typescript',
      content: editor,
    },
    {
      label: 'app.config.ts',
      language: 'typescript',
      content: config,
    },
  ],
};

export default exampleContent;

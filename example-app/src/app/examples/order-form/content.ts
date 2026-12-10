import { ExampleContent } from 'src/app/example-registry';
import { OrderFormDemoComponent } from './order-form-demo.component';
import ts from './order-form-demo.component.ts.txt';
import scss from './order-form-demo.component.scss.txt';
import config from './app.config.snippet.txt';

const exampleContent: ExampleContent = {
  component: OrderFormDemoComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content: ts,
    },
    {
      label: 'SCSS',
      language: 'css',
      content: scss,
    },
    {
      label: 'App Config',
      language: 'typescript',
      content: config,
    },
  ],
};

export default exampleContent;

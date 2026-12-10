import { ExampleContent } from 'src/app/example-registry';
import ts from './cart-builder.component.ts.txt';
import scss from './cart-builder.component.scss.txt';
import { CartBuilderComponent } from './cart-builder.component';

const exampleContent: ExampleContent = {
  component: CartBuilderComponent,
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
  ],
};

export default exampleContent;

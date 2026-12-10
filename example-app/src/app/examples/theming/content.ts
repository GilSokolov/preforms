import { ExampleContent } from 'src/app/example-registry';
import { ThemingComponent } from './theming.component';
import ts from './theming.component.ts.txt';

const exampleContent: ExampleContent = {
  component: ThemingComponent,
  assets: [{ label: 'TS', language: 'typescript', content: ts }],
};

export default exampleContent;

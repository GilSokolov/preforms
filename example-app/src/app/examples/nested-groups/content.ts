import { ExampleContent } from 'src/app/example-registry';
import content from './nested-groups.component.ts.txt';
import { NestedGroupsComponent } from './nested-groups.component';

const exampleContent: ExampleContent = {
  component: NestedGroupsComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

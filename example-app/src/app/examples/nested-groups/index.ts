import { ExampleDefinition, guideDoc } from 'src/app/example-registry';
import content from './nested-groups.component.ts.txt';
import { NestedGroupsComponent } from './nested-groups.component';

export const NESTED_GROUPS_EXAMPLE: ExampleDefinition = {
  id: 'nested-groups',
  title: 'Nested groups',
  description:
    'A group holds an object in the value. A dotted path such as address.country reaches a field inside it from a trigger condition, a calculation, a URL placeholder or a server error.',
  component: NestedGroupsComponent,
  category: 'fields',
  docs: [guideDoc('cookbook', 'Cookbook')],
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

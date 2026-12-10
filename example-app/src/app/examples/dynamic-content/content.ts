import { ExampleContent } from 'src/app/example-registry';
import content from './room-selection.component.ts.txt';
import { RoomSelectionComponent } from './room-selection.component';

const exampleContent: ExampleContent = {
  component: RoomSelectionComponent,
  assets: [
    {
      label: 'TS',
      language: 'typescript',
      content,
    },
  ],
};

export default exampleContent;

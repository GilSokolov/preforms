import { ExampleDefinition, guideDoc } from 'src/app/example-registry';
import { LayoutsFormComponent } from './layouts-form.component';
import content from './layouts-form.component.ts.txt';

export const LAYOUTS_FORM_EXAMPLE: ExampleDefinition = {
  id: 'layouts-form',
  title: 'Layouts and Structure',
  description: `Fieldset, FormGrid and Details group and arrange fields without any template HTML.`,
  category: 'fields',
  docs: [guideDoc('cookbook', 'Cookbook')],
  component: LayoutsFormComponent,
  assets: [{ label: 'TS', language: 'typescript', content }],
};

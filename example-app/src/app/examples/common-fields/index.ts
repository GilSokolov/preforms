import { ExampleDefinition, repoDoc } from 'src/app/example-registry';

export const COMMON_FIELDS_EXAMPLE: ExampleDefinition = {
  id: 'common-fields',
  title: 'Common Fields',
  description: `Displays all the prebuilt common fields available in the library, including
    name, email, address, phone, date of birth, gender, currency, description, and action buttons.
    Ideal for reference and testing.`,
  category: 'fields',
  docs: [repoDoc('field-matrix', 'Field matrix')],

  load: async () => (await import('./content')).default,
};

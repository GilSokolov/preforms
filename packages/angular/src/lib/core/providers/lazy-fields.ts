import { PREFORMS_LAZY_FIELDS } from '../tokens';
import { PreformsField } from '../models/lazy-field.model';

export function providePreformsLazyFields(fields: PreformsField[]) {
  return {
    provide: PREFORMS_LAZY_FIELDS,
    useValue: fields,
  };
}

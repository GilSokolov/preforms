export interface PreformsSubmitEvent<T = unknown> {
  data: FormData;
  raw: T;
  action?: string | null;
  method?: string | null;
  /** `false` when the submit skipped validation (a `formnovalidate` button, or a trigger with `skipValidation`); absent otherwise. */
  validated?: boolean;
}


// TODO add content-type and target
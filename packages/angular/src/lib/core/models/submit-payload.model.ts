export interface PreformsSubmitEvent<T = unknown> {
  data: FormData;
  raw: T;
  action?: string | null;
  method?: string | null;
  /** The content type: the button's `formenctype`, else the form's `enctype`. */
  enctype?: string | null;
  /** The button's `formtarget`, else the form's `target`. */
  target?: string | null;
  /** `false` when the submit skipped validation (a `formnovalidate` button, or a trigger with `skipValidation`); absent otherwise. */
  validated?: boolean;
}

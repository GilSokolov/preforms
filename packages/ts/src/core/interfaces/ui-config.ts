export type FieldUIState = {
  hidden?: boolean;
  disabled?: boolean;
  required?: boolean;
  multiple?: boolean;
  placeholder?: string;
  description?: string;
  hint?: string;
  patternMessage?: string;
  className?: string;
  value?: unknown;
  autofocus?: boolean;
  /** Mirrors real focus; set it to `true` to move focus to the field. */
  focused?: boolean;
  checked?: boolean;
  readonly?: boolean;
};

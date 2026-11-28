import {
  FieldWrapper,
  FieldWrapperConfig,
  FormElement,
} from "../core";

/**
 * Configuration options for a `FormActions`.
 *
 * `gap` and `position` are accepted so a config written for `FormRow` can be
 * aliased to `FormActions` unchanged. They are ignored: the renderer owns the
 * layout of a form's actions.
 */
export interface FormActionsConfig extends Omit<FieldWrapperConfig, "component"> {
  fields: FormElement[];
  /** Ignored. Style the group with `--preforms-form-actions-gap`. */
  gap?: string;
  /** Ignored. Actions are always placed at the inline end. */
  position?: string;
}

/**
 * The group of buttons that act on the whole form (Save, Cancel, Filter, Clear).
 *
 * It says what the group is; the renderer decides how it is drawn: at the
 * inline end, in DOM order, with a 20px gap. Like `FormRow` it has no key, so
 * its children join the parent form group and its buttons add nothing to the
 * value.
 *
 * Put the primary action first: the first submit button in tree order is the
 * form's default button, the one Enter triggers.
 *
 * @example
 * new FormActions([
 *   new FieldButton({ type: "submit", label: "Save" }),
 *   new FieldButton({ type: "button", label: "Cancel" }),
 * ]);
 */
export class FormActions extends FieldWrapper {
  constructor(fields: FormElement[], config?: Partial<FormActionsConfig>);
  constructor(config: FormActionsConfig);

  constructor(
    fieldsOrConfig: FormElement[] | FormActionsConfig,
    maybeConfig: Partial<FormActionsConfig> = {},
  ) {
    const { gap: _gap, position: _position, ...config } = (
      Array.isArray(fieldsOrConfig)
        ? { ...maybeConfig, fields: fieldsOrConfig }
        : fieldsOrConfig
    ) as FormActionsConfig;

    super({ ...config, component: "form-actions" });
  }
}

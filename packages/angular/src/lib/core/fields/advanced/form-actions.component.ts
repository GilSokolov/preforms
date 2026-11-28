import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { FormActions } from "@preforms/ts";
import { BaseFieldComponent } from "../base/base-field.component";
import { PreformsElement } from "../../decorators";

/**
 * A form's action buttons, drawn at the inline end in DOM order. The only
 * styling hook is the `preforms-form-actions` class and `--preforms-form-actions-gap`.
 */
@PreformsElement({ component: "form-actions" })
@Component({
  selector: "preforms-form-actions",
  styles: `
    preforms-field-group.preforms-form-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: var(--preforms-form-actions-gap, 20px);
    }
  `,
  template: `
    <preforms-field-group
      [control]="control"
      [fields]="field.fields"
      [rowLayout]="true"
      role="group"
      [attr.aria-label]="field.label || null"
      [class]="[field.className, 'preforms-form-actions']"
      [style]="field.style"
    />
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
})
export class FormActionsComponent extends BaseFieldComponent<
  FormGroup,
  FormActions
> {}

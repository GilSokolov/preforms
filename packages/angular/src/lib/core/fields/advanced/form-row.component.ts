import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { FormRow } from "@preforms/ts";
import { BaseFieldComponent } from "../base/base-field.component";
import { PreformsElement } from "../../decorators";

@PreformsElement({ component: "form-row" })
@Component({
  selector: "preforms-form-row",
  template: `
    <preforms-field-group
      [control]="control"
      [fields]="field.fields"
      [rowLayout]="true"
      [alignControls]="true"
      [style.column-gap]="field.gap"
      [class]="[field.className, 'preforms-form-row']"
      [style.justify-content]="field.position"
      [style]="field.style"
    />
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
})
export class FormRowComponent extends BaseFieldComponent<FormGroup, FormRow> {}

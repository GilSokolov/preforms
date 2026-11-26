import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { FieldWrapper } from "@preforms/ts";
import { BaseFieldComponent } from "../base/base-field.component";
import { PreformsElement } from "../../decorators";

@PreformsElement({ component: "wrapper" })
@Component({
  selector: "preforms-wrapper",
  template: `
    <preforms-group
      [control]="control"
      [fields]="field.fields"
      [class]="[field.className, 'preforms-wrapper']"
    />
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
})
export class FieldWrapperComponent extends BaseFieldComponent<
  FormGroup,
  FieldWrapper
> {}

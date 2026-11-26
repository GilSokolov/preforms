import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { PreformsElement } from "../../decorators";
import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { BaseFieldComponent } from "../base/base-field.component";

import { FieldGroup } from "@preforms/ts";

@PreformsElement({ component: "group" })
@Component({
  selector: "preforms-group",
  template: ` <preforms-field-group [fields]="field.fields" [control]="control" /> `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
})
export class GroupComponent extends BaseFieldComponent<
  FormGroup,
  FieldGroup
> {}

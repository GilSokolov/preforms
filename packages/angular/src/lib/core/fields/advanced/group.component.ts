import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { PreformsElement } from "../../decorators";
import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { BaseFieldComponent } from "../base/base-field.component";

import { FieldGroup } from "@preforms/ts";

/**
 * @example
 * ```ts
 * import { preformsProviders } from "@preforms/angular/core";
 * import { FieldGroup, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "group": its children submit as one nested object.
 * const providers = [preformsProviders()];
 * const fields = [new FieldGroup({ key: "address", fields: [new TextField({ key: "city" })] })];
 * ```
 */
@PreformsElement({ component: "group" })
@Component({
  selector: "preforms-group",
  template: `
    <preforms-field-group
      [fields]="field.fields"
      [control]="control"
      [class]="field.className"
    />
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
})
export class GroupComponent extends BaseFieldComponent<
  FormGroup,
  FieldGroup
> {}

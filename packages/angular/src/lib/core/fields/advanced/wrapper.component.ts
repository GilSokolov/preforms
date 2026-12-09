import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { FieldWrapper } from "@preforms/ts";
import { BaseFieldComponent } from "../base/base-field.component";
import { PreformsElement } from "../../decorators";

/**
 * @example
 * ```ts
 * import { preformsProviders } from "@preforms/angular/core";
 * import { FieldWrapper, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "wrapper": a container with no value of its own.
 * const providers = [preformsProviders()];
 * const fields = [new FieldWrapper({ key: "card", component: "wrapper", fields: [new TextField({ key: "name" })] })];
 * ```
 */
@PreformsElement({ component: "wrapper" })
@Component({
  selector: "preforms-wrapper",
  template: `
    <preforms-field-group
      [control]="control"
      [fields]="field.fields"
      [class]="[field.className, 'preforms-wrapper']"
    />
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
})
export class WrapperComponent extends BaseFieldComponent<
  FormGroup,
  FieldWrapper
> {}

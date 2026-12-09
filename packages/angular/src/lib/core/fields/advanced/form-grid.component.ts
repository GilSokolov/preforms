import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { FormGrid } from "@preforms/ts";
import { PreformsElement } from "../../decorators";
import { BaseFieldComponent } from "../base/base-field.component";

/**
 * @example
 * ```ts
 * import { preformsProviders } from "@preforms/angular/core";
 * import { FormGrid, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "form-grid".
 * const providers = [preformsProviders()];
 * const fields = [new FormGrid({ key: "grid", fields: [new TextField({ key: "a" }), new TextField({ key: "b" })] })];
 * ```
 */
@PreformsElement({ component: "form-grid" })
@Component({
  selector: "preforms-form-grid",
  template: `
    <preforms-field-group
      class="preforms-form-grid"
      [style.display]="'grid'"
      [style.gridTemplateColumns]="field.columns"
      [style.gridTemplateRows]="field.alignControls ? null : field.rows"
      [style.gap]="field.alignControls ? null : field.gap"
      [style.column-gap]="field.alignControls ? field.gap : null"
      [alignControls]="field.alignControls"
      [fields]="field.fields"
      [control]="control"
    />
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
})
export class FormGridComponent extends BaseFieldComponent<
  FormGroup,
  FormGrid
> {}

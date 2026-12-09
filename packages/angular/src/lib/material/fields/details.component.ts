import { Component } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatExpansionModule } from "@angular/material/expansion";
import {
  PreformsElement,
  BaseFieldComponent,
  PreformsFieldGroupComponent } from "@preforms/angular/core";

import { Details } from "@preforms/ts";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Details, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "details".
 * const providers = [provideMaterialForms()];
 * const fields = [new Details({ key: "more", label: "More", fields: [new TextField({ key: "nickname" })] })];
 * ```
 */
@PreformsElement({ component: "details" })
@Component({
  selector: "preforms-mat-details",
  template: `
    <mat-accordion>
      <mat-expansion-panel>
        <mat-expansion-panel-header>
          <mat-panel-title>{{ field.label }}</mat-panel-title>
          <mat-panel-description>
            {{ field.description }}
          </mat-panel-description>
        </mat-expansion-panel-header>
        <preforms-field-group [fields]="field.fields" [control]="control" />
      </mat-expansion-panel>
    </mat-accordion>
  `,
  imports: [MatExpansionModule, PreformsFieldGroupComponent],
})
export class MatDetailsComponent extends BaseFieldComponent<
  FormGroup,
  Details
> {}

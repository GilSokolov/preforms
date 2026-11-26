import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import {
  PreformsElement,
  BaseFieldComponent,
  PreformsFieldGroupComponent,
} from "@preforms/angular/core";

import { Fieldset } from "@preforms/ts";

import { MatCardModule } from "@angular/material/card";

@PreformsElement({ component: "fieldset" })
@Component({
  selector: "preforms-mat-fieldset",
  template: `
    <mat-card class="preforms-mat-fieldset-card" appearance="outlined">
      <mat-card-header>
        <mat-card-title>{{ field.label }}</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <preforms-field-group [fields]="field.fields" [control]="control" />
      </mat-card-content>
    </mat-card>
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent, MatCardModule],
})
export class MatFieldsetComponent extends BaseFieldComponent<
  FormGroup,
  Fieldset
> {}

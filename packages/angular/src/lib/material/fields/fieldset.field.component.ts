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
  selector: "preforms-fieldset-field",
  template: `
    <mat-card class="example-card" appearance="outlined">
      <mat-card-header>
        <mat-card-title>{{ field.label }}</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <preforms-group [fields]="field.fields" [control]="control" />
      </mat-card-content>
    </mat-card>
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent, MatCardModule],
})
export class FieldsetFieldComponent extends BaseFieldComponent<
  FormGroup,
  Fieldset
> {}

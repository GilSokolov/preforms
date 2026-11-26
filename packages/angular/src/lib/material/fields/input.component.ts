import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { InputField } from "@preforms/ts";

import {
  PreformsElement,
  BaseFieldComponent,
  FieldIconComponent,
  AriaAttributesDirective,
  FocusedDirective,
} from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

@PreformsElement({ component: "input" })
@Component({
  selector: "preforms-mat-input",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.description) {
      <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field [class]="['preforms-form-field', field.className]">
      @if (field.label) {
        <mat-label [attr.for]="field.key">{{ field.label }}</mat-label>
      }

      @for (icon of leftIcons; track $index) {
        <preforms-field-icon
          matPrefix
          [icon]="icon"
          [field]="field"
          [control]="control"
        />
      }

      <input
        matInput
        [aria-describedby]="field.description ? descriptionId : null"
        [preformsFocused]="field"
        [id]="field.id"
        [type]="field.type"
        [preformsAria]="field.aria"
        [attr.step]="field.step"
        [formControl]="control"
        [attr.aria-busy]="busy || null"
        [attr.placeholder]="field.placeholder"
        [attr.autocomplete]="field.autocomplete"
      />

      @for (icon of rightIcons; track $index) {
        <preforms-field-icon
          matSuffix
          [icon]="icon"
          [field]="field"
          [control]="control"
        />
      }

      @if (field.hint) {
        <mat-hint>{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error>{{ error }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [
    MatInputModule,
    FieldIconComponent,
    MatFormFieldModule,
    AriaAttributesDirective,
    ReactiveFormsModule, FocusedDirective],
})
export class MatInputComponent extends BaseFieldComponent<
  FormControl,
  InputField
> {
  get leftIcons() {
    return this.field.icons?.filter((i) => i.side === "left");
  }

  get rightIcons() {
    return this.field.icons?.filter((i) => i.side === "right");
  }
}

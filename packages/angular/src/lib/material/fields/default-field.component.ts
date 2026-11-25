import { Component, Input } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { InputField } from "@preforms/ts";

import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  FieldIconComponent,
  AriaAttributesDirective,
  FocusedDirective,
} from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

@Component({
  selector: "preforms-mat-default",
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
        [pfFocused]="field"
        [id]="field.id"
        [type]="field.type"
        [pfAria]="field.aria"
        [attr.step]="field.step"
        [formControl]="control"
        [attr.placeholder]="field.placeholder"
        [attr.list]="field.options ? listName : null"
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
export class DefaultFieldComponent {
  @Input() field!: InputField;
  @Input() control!: FormControl;
  @Input() error?: string;

  get descriptionId() {
    return `${this.field.id}-description`;
  }

  get listName() {
    return `${this.field.key}-list"`;
  }

  get leftIcons() {
    return this.field.icons?.filter((i) => i.side === "left");
  }

  get rightIcons() {
    return this.field.icons?.filter((i) => i.side === "right");
  }
}

import { Component, inject, Input } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { InputField } from "@preforms/ts";

import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

import {
  PreformsElement,
  FieldIconComponent,
  AriaAttributesDirective,
  FormService,
  FocusedDirective,
} from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

@PreformsElement({ component: "number" })
@Component({
  selector: "preforms-mat-number",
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
        type="number"
        [id]="field.id"
        [preformsAria]="field.aria"
        [formControl]="control"
        [attr.aria-busy]="busy || null"
        [attr.step]="field.step"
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
export class MatNumberComponent {
  @Input() field!: InputField;
  @Input() control!: FormControl;
  @Input() error?: string;

  private readonly forms = inject(FormService, { optional: true });

  /** True while a `FETCH` or `load` that fills this field is in flight. */
  get descriptionId() {
    return `${this.field.id}-description`;
  }

  get busy(): boolean {
    return this.forms?.isBusy(this.field.id) ?? false;
  }

  get listName() {
    return `${this.field.id}-list`;
  }

  get leftIcons() {
    return this.field.icons?.filter((i) => i.side === "left") ?? [];
  }

  get rightIcons() {
    return this.field.icons?.filter((i) => i.side === "right") ?? [];
  }
}

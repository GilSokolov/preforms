import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

import { PreformsElement, BaseFieldComponent, FocusedDirective, AriaAttributesDirective } from "@preforms/angular/core";

import { Textarea } from "@preforms/ts";
import { IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Textarea } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "textarea".
 * const providers = [provideMaterialForms()];
 * const fields = [new Textarea({ key: "bio", label: "About you" })];
 * ```
 */
@PreformsElement({ component: "textarea" })
@Component({
  selector: "preforms-mat-textarea",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.description) {
      <small class="preforms-field-description" preformsIconSlot="description" [field]="field" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field>
      <mat-label [attr.for]="field.key" preformsIconSlot="label" [field]="field">{{ field.label }}</mat-label>
      <textarea
        matInput
        [preformsAria]="field.aria"
        [aria-describedby]="field.description ? descriptionId : null"
        [preformsFocused]="field"
        [id]="field.key"
        [attr.rows]="field.rows"
        [formControl]="control"
        [readonly]="isReadonly"
        [attr.aria-busy]="busy || null"
        [attr.placeholder]="field.placeholder"
      ></textarea>
      @if (field.hint) {
        <mat-hint preformsIconSlot="hint" [field]="field">{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error>{{ error }} </mat-error>
      }
    </mat-form-field>
  `,
  imports: [IconSlotComponent, ReactiveFormsModule, MatFormFieldModule, MatInputModule, FocusedDirective, AriaAttributesDirective],
})
export class MatTextareaComponent extends BaseFieldComponent<
  FormControl,
  Textarea
> {}

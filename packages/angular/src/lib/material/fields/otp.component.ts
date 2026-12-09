import { Component } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { OtpFieldBase, PreformsElement } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * A one-time code as one Material box per character; the form sees one string.
 *
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Otp } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "otp".
 * const providers = [provideMaterialForms()];
 * const fields = [new Otp({ key: "code", label: "Code" })];
 * ```
 */
@PreformsElement({ component: "otp" })
@Component({
  selector: "preforms-mat-otp",
  styles: [
    DESCRIPTION_STYLES,
    `
      .preforms-otp-label { display: block; margin-bottom: 4px; }
      .preforms-otp { display: inline-flex; gap: 0.5rem; }
      .preforms-otp-box { inline-size: 3.25rem; }
      .preforms-otp-box input { text-align: center; }
    `,
  ],
  template: `
    @if (field.label) {
      <span class="preforms-otp-label" [id]="field.id + '-label'">{{ field.label }}</span>
    }
    @if (field.description) {
      <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
    }
    <div class="preforms-otp" role="group" [attr.aria-labelledby]="field.label ? field.id + '-label' : null">
      @for (char of chars(); track $index) {
        <mat-form-field [class]="['preforms-form-field', 'preforms-otp-box']" subscriptSizing="dynamic">
          <input
            #box
            matInput
            [type]="field.masked ? 'password' : 'text'"
            [attr.inputmode]="field.numeric ? 'numeric' : 'text'"
            [attr.autocomplete]="$index === 0 ? 'one-time-code' : 'off'"
            [id]="$index === 0 ? field.id : field.id + '-' + $index"
            [attr.aria-label]="
              field.label + ', ' + (field.numeric ? 'digit' : 'character') + ' ' + ($index + 1) + ' of ' + chars().length
            "
            [attr.aria-describedby]="describedBy"
            [value]="char"
            [disabled]="control.disabled"
            [readonly]="isReadonly"
            (input)="type($index, $any($event.target))"
            (keydown)="press($index, $event)"
            (paste)="paste($index, $event)"
            (focus)="$any($event.target).select()"
          />
        </mat-form-field>
      }
    </div>
    @if (field.hint) {
      <mat-hint [id]="hintId">{{ field.hint }}</mat-hint>
    }
    <span class="preforms-field-live" aria-live="polite">
      @if (error) {
        <mat-error [id]="errorId">{{ error }}</mat-error>
      }
    </span>
  `,
  imports: [MatFormFieldModule, MatInputModule],
})
export class MatOtpComponent extends OtpFieldBase {}

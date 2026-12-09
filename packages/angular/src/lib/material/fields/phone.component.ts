import { Component } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import {
  AriaAttributesDirective,
  FocusedDirective,
  PhoneFieldBase,
  PreformsElement,
} from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * A country picker and a number box that the form sees as one E.164 string.
 *
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Phone } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "phone".
 * const providers = [provideMaterialForms()];
 * const fields = [new Phone({ key: "mobile", label: "Mobile" })];
 * ```
 */
@PreformsElement({ component: "phone" })
@Component({
  selector: "preforms-mat-phone",
  styles: [
    DESCRIPTION_STYLES,
    `
      .preforms-phone {
        display: flex;
        gap: var(--preforms-gap, 1rem);
      }
      .preforms-phone-country {
        flex: 0 0 12rem;
      }
      .preforms-phone-number {
        flex: 1 1 auto;
        min-inline-size: 0;
      }
    `,
  ],
  template: `
    @if (field.description) {
      <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
    }
    <div class="preforms-phone">
      <mat-form-field [class]="['preforms-form-field', 'preforms-phone-country', field.className]">
        <mat-select
          aria-label="Country calling code"
          [id]="field.id + '-country'"
          [value]="country()"
          [disabled]="control.disabled || isReadonly"
          (selectionChange)="pick($event.value)"
        >
          @for (c of countries; track c.code) {
            <mat-option [value]="c.code">{{ c.name }} (+{{ c.dial }})</mat-option>
          }
        </mat-select>
      </mat-form-field>
      <mat-form-field [class]="['preforms-form-field', 'preforms-phone-number', field.className]">
        @if (field.label) {
          <mat-label [attr.for]="field.id">{{ field.label }}</mat-label>
        }
        <input
          matInput
          type="tel"
          [preformsFocused]="field"
          [id]="field.id"
          [attr.name]="field.name"
          [preformsAria]="field.aria"
          [attr.aria-describedby]="describedBy"
          [value]="national()"
          [disabled]="control.disabled"
          [readonly]="isReadonly"
          [attr.placeholder]="field.placeholder"
          autocomplete="tel-national"
          (input)="type($any($event.target).value)"
        />
        @if (field.hint) {
          <mat-hint [id]="hintId">{{ field.hint }}</mat-hint>
        }
        @if (error) {
          <mat-error [id]="errorId">{{ error }}</mat-error>
        }
      </mat-form-field>
    </div>
  `,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, AriaAttributesDirective, FocusedDirective],
})
export class MatPhoneComponent extends PhoneFieldBase {}

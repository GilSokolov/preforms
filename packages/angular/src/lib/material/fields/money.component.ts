import { Component } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  AriaAttributesDirective,
  FocusedDirective,
  MoneyFieldBase,
  PreformsElement,
} from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * An amount held as a plain decimal string and shown grouped while the box is not focused.
 *
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Money } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "money".
 * const providers = [provideMaterialForms()];
 * const fields = [new Money({ key: "price", label: "Price", currency: "EUR" })];
 * ```
 */
@PreformsElement({ component: "money" })
@Component({
  selector: "preforms-mat-money",
  styles: [DESCRIPTION_STYLES, `.preforms-money-input { text-align: end; }`],
  template: `
    @if (field.description) {
      <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field [class]="['preforms-form-field', field.className]">
      @if (field.label) {
        <mat-label [attr.for]="field.id">{{ field.label }}</mat-label>
      }
      @if (symbol.before) {
        <span matTextPrefix class="preforms-money-symbol">{{ symbol.symbol }}&nbsp;</span>
      }
      <input
        matInput
        class="preforms-money-input"
        type="text"
        inputmode="decimal"
        autocomplete="off"
        [preformsFocused]="field"
        [id]="field.id"
        [attr.name]="field.name"
        [preformsAria]="field.aria"
        [attr.aria-describedby]="describedBy"
        [value]="shown()"
        [disabled]="control.disabled"
        [readonly]="isReadonly"
        [attr.placeholder]="field.placeholder"
        (input)="type($any($event.target).value)"
        (focus)="focus()"
        (blur)="blur()"
      />
      @if (!symbol.before) {
        <span matTextSuffix class="preforms-money-symbol">&nbsp;{{ symbol.symbol }}</span>
      }
      @if (field.hint) {
        <mat-hint [id]="hintId">{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error [id]="errorId">{{ error }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [MatFormFieldModule, MatInputModule, AriaAttributesDirective, FocusedDirective],
})
export class MatMoneyComponent extends MoneyFieldBase {}

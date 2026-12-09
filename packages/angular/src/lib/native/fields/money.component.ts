import { Component } from "@angular/core";
import { AriaAttributesDirective, PreformsElement, FocusedDirective, MoneyFieldBase } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * An amount the form holds as a plain decimal string (`"1234.50"`) and the user sees grouped
 * (`1,234.50`) while the box is not focused. What is typed is never rewritten under the
 * cursor: the box is formatted on blur and goes back to plain digits on focus.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Money } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "money".
 * const providers = [provideNativeForms()];
 * const fields = [new Money({ key: "price", label: "Price", currency: "EUR" })];
 * ```
 */
@PreformsElement({ component: "money" })
@Component({
  selector: "preforms-money",
  styles: [
    CONTROL_STYLES,
    `
      .preforms-money {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }
      .preforms-money-input {
        min-inline-size: 0;
        text-align: end;
      }
    `,
  ],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <div class="preforms-money">
        @if (symbol.before) {
          <span class="preforms-money-symbol">{{ symbol.symbol }}</span>
        }
        <input
          class="preforms-input preforms-money-input"
          type="text"
          inputmode="decimal"
          autocomplete="off"
          [preformsFocused]="field"
          [id]="field.id"
          [attr.name]="field.name"
          [preformsAria]="field.aria"
          [value]="shown()"
          [disabled]="control.disabled"
          [attr.readonly]="isReadonly ? '' : null"
          [attr.placeholder]="field.placeholder"
          (input)="type($any($event.target).value)"
          (focus)="focus()"
          (blur)="blur()"
        />
        @if (!symbol.before) {
          <span class="preforms-money-symbol">{{ symbol.symbol }}</span>
        }
      </div>
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS, AriaAttributesDirective, FocusedDirective],
})
export class MoneyComponent extends MoneyFieldBase {}

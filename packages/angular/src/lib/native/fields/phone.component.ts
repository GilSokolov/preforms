import { Component } from "@angular/core";
import { AriaAttributesDirective, PreformsElement, FocusedDirective, PhoneFieldBase } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * A country picker and a number box that the form sees as one E.164 string. The control
 * holds `"+35799123456"`; the picker and the box are this component's own state, kept in
 * step with it both ways.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Phone } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "phone".
 * const providers = [provideNativeForms()];
 * const fields = [new Phone({ key: "mobile", label: "Mobile" })];
 * ```
 */
@PreformsElement({ component: "phone" })
@Component({
  selector: "preforms-phone",
  styles: [
    CONTROL_STYLES,
    `
      .preforms-phone {
        display: inline-flex;
        gap: var(--preforms-gap, 1rem);
      }
      .preforms-phone-country {
        inline-size: 11rem;
        min-inline-size: 0;
      }
      .preforms-phone-number {
        min-inline-size: 0;
      }
    `,
  ],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <div class="preforms-phone">
        <select
          class="preforms-select-field preforms-phone-country"
          aria-label="Country calling code"
          [id]="field.id + '-country'"
          [disabled]="control.disabled || isReadonly"
          (change)="pick($any($event.target).value)"
        >
          @for (c of countries; track c.code) {
            <option [value]="c.code" [selected]="c.code === country()">
              {{ c.name }} (+{{ c.dial }})
            </option>
          }
        </select>
        <input
          class="preforms-input preforms-phone-number"
          type="tel"
          [preformsFocused]="field"
          [id]="field.id"
          [attr.name]="field.name"
          [preformsAria]="field.aria"
          [value]="national()"
          [disabled]="control.disabled"
          [attr.readonly]="isReadonly ? '' : null"
          [attr.placeholder]="field.placeholder"
          [attr.autocomplete]="'tel-national'"
          (input)="type($any($event.target).value)"
        />
      </div>
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS, AriaAttributesDirective, FocusedDirective],
})
export class PhoneComponent extends PhoneFieldBase {}

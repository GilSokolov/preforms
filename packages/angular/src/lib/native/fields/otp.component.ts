import { Component } from "@angular/core";
import { PreformsElement, OtpFieldBase } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * A one-time code as one box per character. The form sees one string; the boxes are this
 * component's own state, kept in step with it both ways. Typing moves on to the next box,
 * Backspace on an empty box goes back, the arrow keys move, and a pasted or auto-filled code is
 * spread over the boxes.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Otp } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "otp".
 * const providers = [provideNativeForms()];
 * const fields = [new Otp({ key: "code", label: "Code" })];
 * ```
 */
@PreformsElement({ component: "otp" })
@Component({
  selector: "preforms-otp",
  styles: [
    CONTROL_STYLES,
    `
      .preforms-otp {
        display: inline-flex;
        gap: 0.5rem;
      }
      .preforms-otp-box {
        inline-size: 2.5rem;
        min-inline-size: 0;
        padding-inline: 0;
        text-align: center;
      }
    `,
  ],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <div class="preforms-otp" role="group" [attr.aria-label]="field.label">
        @for (char of chars(); track $index) {
          <input
            #box
            class="preforms-input preforms-otp-box"
            [type]="field.masked ? 'password' : 'text'"
            [attr.inputmode]="field.numeric ? 'numeric' : 'text'"
            [attr.autocomplete]="$index === 0 ? 'one-time-code' : 'off'"
            [id]="$index === 0 ? field.id : field.id + '-' + $index"
            [attr.aria-label]="
              field.label + ', ' + (field.numeric ? 'digit' : 'character') + ' ' + ($index + 1) + ' of ' + chars().length
            "
            [value]="char"
            [disabled]="control.disabled"
            [attr.readonly]="isReadonly ? '' : null"
            (input)="type($index, $any($event.target))"
            (keydown)="press($index, $event)"
            (paste)="paste($index, $event)"
            (focus)="$any($event.target).select()"
          />
        }
      </div>
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS],
})
export class OtpComponent extends OtpFieldBase {}

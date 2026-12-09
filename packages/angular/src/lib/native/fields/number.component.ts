import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { InputField } from "@preforms/ts";
import { FocusedDirective } from "@preforms/angular/core";
import { PreformsElement } from "@preforms/angular/core";
import { AriaAttributesDirective } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { NumberField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "number".
 * const providers = [provideNativeForms()];
 * const fields = [new NumberField({ key: "age", label: "Age" })];
 * ```
 */
@PreformsElement({ component: "number" })
@Component({
  selector: "preforms-number",
  styles: CONTROL_STYLES,
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <input
        [preformsFocused]="field"
        type="number"
        [id]="field.id"
        [name]="field.name"
        [preformsAria]="field.aria"
        [attr.list]="listName"
        [formControl]="control"
        [attr.step]="field.step"
        class="preforms-input"
        [readOnly]="isReadonly"
        [autofocus]="!!field.autofocus"
        [attr.placeholder]="field.placeholder"
        [attr.autocomplete]="field.autocomplete"
      />
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS, ReactiveFormsModule, AriaAttributesDirective, FocusedDirective],
})
export class NumberComponent extends BaseFieldComponent<
  FormControl,
  InputField
> {
  get listName() {
    return this.field.options ? `${this.field.id}-list` : undefined;
  }
}

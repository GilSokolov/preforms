import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { AriaAttributesDirective, FocusedDirective } from "@preforms/angular/core";
import { PreformsElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { Textarea } from "@preforms/ts";
import { CommonModule } from "@angular/common";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Textarea } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "textarea".
 * const providers = [provideNativeForms()];
 * const fields = [new Textarea({ key: "bio", label: "About you" })];
 * ```
 */
@PreformsElement({ component: "textarea" })
@Component({
  selector: "preforms-textarea",
  styles: CONTROL_STYLES,
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <textarea
        [preformsFocused]="field"
        [id]="field.id"
        [attr.name]="field.name"
        [attr.rows]="field.rows"
        [attr.cols]="field.cols"
        [attr.wrap]="field.wrap"
        [preformsAria]="field.aria"
        [formControl]="control"
        [readonly]="isReadonly"
        class="preforms-textarea"
        [autofocus]="field.autofocus"
        [spellcheck]="field.spellcheck"
        [attr.placeholder]="field.placeholder"
        [attr.autocapitalize]="field.autocapitalize"
      >
      </textarea>
    </preforms-form-field>
  `,
  imports: [ReactiveFormsModule, CommonModule, ...FORM_FIELD_IMPORTS, AriaAttributesDirective, FocusedDirective],
})
export class TextareaComponent extends BaseFieldComponent<
  FormControl,
  Textarea
> {}

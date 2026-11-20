import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { FocusedDirective } from "@preforms/angular/core";
import { DynamicFormElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { TextareaField } from "@preforms/ts";
import { CommonModule } from "@angular/common";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

@DynamicFormElement({ component: "textarea" })
@Component({
  selector: "preforms-textarea",
  styles: CONTROL_STYLES,
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <textarea
        [pfFocused]="field"
        [id]="field.id"
        [attr.name]="field.name"
        [attr.rows]="field.rows"
        [attr.cols]="field.cols"
        [attr.wrap]="field.wrap"
        [formControl]="control"
        [readonly]="field.readonly"
        class="preforms-textarea"
        [autofocus]="field.autofocus"
        [spellcheck]="field.spellcheck"
        [attr.placeholder]="field.placeholder"
        [attr.autocapitalize]="field.autocapitalize"
      >
      </textarea>
    </preforms-form-field>
  `,
  imports: [ReactiveFormsModule, CommonModule, ...FORM_FIELD_IMPORTS, FocusedDirective],
})
export class TextareaFieldComponent extends BaseFieldComponent<
  FormControl,
  TextareaField
> {}

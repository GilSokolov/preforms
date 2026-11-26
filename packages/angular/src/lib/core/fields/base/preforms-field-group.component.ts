import { Component, Input, ViewEncapsulation } from "@angular/core";
import {
  AbstractControl,
  FormGroup,
  ReactiveFormsModule,
} from "@angular/forms";
import { FormElement } from "@preforms/ts";
import { PreformsFieldComponent } from "../../preforms-field.component";

@Component({
  selector: "preforms-field-group",
  host: { "[class.preforms-row-layout]": "rowLayout" },
  // Row sizing crosses the dynamically created renderer hosts. Every rule is
  // scoped to this explicit layout class so ordinary groups are unaffected.
  encapsulation: ViewEncapsulation.None,
  styleUrl: "./preforms-field-group.component.css",
  template: `
    @for (field of fields; track field) {
      <div
        [hidden]="field.hidden"
        [class]="className"
        [attr.data-preforms-field]="rowLayout ? field.id : null"
        [class.preforms-row-item]="rowLayout"
        [attr.data-preforms-row-size]="rowLayout ? rowSize(field) : null"
      >
        <preforms-field [field]="field" [control]="getControl(field)" />
      </div>
    }
  `,
  imports: [ReactiveFormsModule, PreformsFieldComponent],
})
export class PreformsFieldGroupComponent {
  @Input() className = "";
  @Input() rowLayout = false;
  @Input() fields: FormElement[] = [];
  @Input() control!: FormGroup;

  rowSize(field: FormElement): "compact" | "select" | "grow" {
    if (
      field.kind === "button" ||
      ["button", "checkbox", "toggle"].includes(field.component)
    ) {
      return "compact";
    }
    return field.component === "select" ? "select" : "grow";
  }

  getControl(field: FormElement): AbstractControl {
    // The form factory never adds a button's control to the group, so a keyed
    // button resolves to the group, like an unkeyed one.
    if (field.kind === "button") {
      return this.control;
    }

    if ("key" in field && field.key) {
      const ctrl = this.control.get(field.key);
      if (!ctrl) {
        throw new Error(
          `Missing control for key: ${field.key}. Every keyed field needs a control in the form group. Buttons don't take one; use \`name\` or \`id\` for a button's identity.`,
        );
      }

      return ctrl;
    }

    return this.control;
  }
}

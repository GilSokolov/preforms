import { Component, Input, ViewEncapsulation } from "@angular/core";
import {
  AbstractControl,
  FormGroup,
  ReactiveFormsModule,
} from "@angular/forms";
import { FormElement } from "@preforms/ts";
import { PreformsFieldComponent } from "../../preforms-field.component";

/**
 * @example
 * ```ts
 * import { Component, Input } from "@angular/core";
 * import { AbstractControl } from "@angular/forms";
 * import { PreformsFieldGroupComponent } from "@preforms/angular/core";
 * import { FormElement } from "@preforms/ts";
 *
 * // A container component draws its children with this.
 * @Component({
 *   selector: "app-card",
 *   imports: [PreformsFieldGroupComponent],
 *   template: `<preforms-field-group [fields]="fields" [control]="control" />`,
 * })
 * export class CardComponent {
 *   @Input() fields: FormElement[] = [];
 *   @Input() control!: AbstractControl;
 * }
 * ```
 */
@Component({
  selector: "preforms-field-group",
  host: {
    "[class.preforms-row-layout]": "rowLayout",
    "[class.preforms-row-aligned]": "alignControls",
    "[style.grid-template-columns]": "rowLayout && alignControls ? columns : null",
  },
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
        [class.preforms-aligned-cell]="alignControls"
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
  /**
   * Draws the row as a grid whose label, description, control and hint lines are
   * shared by every cell, so controls line up whatever text sits above or below
   * them. In a row (`rowLayout`) the columns follow the fields and the row does
   * not wrap; in a grid the columns are the grid's own.
   */
  @Input() alignControls = false;
  @Input() fields: FormElement[] = [];
  @Input() control!: FormGroup;

  /** One column per visible field; a hidden field would otherwise leave an empty track. */
  get columns(): string {
    return this.fields
      .filter((field) => !field.hidden)
      .map((field) => {
        switch (this.rowSize(field)) {
          case "compact":
            return "auto";
          case "select":
            return "minmax(0, var(--preforms-row-select-width, 11rem))";
          default:
            return "minmax(0, 1fr)";
        }
      })
      .join(" ");
  }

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

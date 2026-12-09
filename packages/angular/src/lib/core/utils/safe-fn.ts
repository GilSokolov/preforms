import { AbstractControl } from "@angular/forms";
import {
  FieldButton,
  FormField,
  FormFieldIcon,
  Link,
  Select,
} from "@preforms/ts";
import { evaluateExpression } from "./expression";

/**
 * Evaluates an icon expression (`visible` or `expressions`) against the field.
 *
 * Expressions are untrusted form-definition strings, so they run through the
 * sandboxed interpreter in `expression.ts`. Only `field` and `icon` are in scope;
 * reading or writing `field.value` is routed to the form control. Assignment is
 * allowed here (`field.value++`, `field.value = null`) because icon actions edit it.
 *
 * @example
 * ```ts
 * import { FormControl } from "@angular/forms";
 * import { safeEval } from "@preforms/angular/core";
 * import { TextField } from "@preforms/ts";
 *
 * const field = new TextField({ key: "name", value: "Ada" });
 * const control = new FormControl("Ada");
 * safeEval(field, { name: "x", side: "left" }, control, "field.value = null"); // clears the control, not the model
 * ```
 */
export function safeEval(
  field: FormField | FieldButton | Select | Link,
  icon: FormFieldIcon,
  control: AbstractControl,
  expr: string,
) {
  const proxy = new Proxy(field, {
    set(target: any, prop, value) {
      if (prop === "value") {
        control.setValue(value, { emitEvent: false });
        control.markAllAsTouched();
        control.updateValueAndValidity();
      }
      target[prop] = value;
      return true;
    },

    get(target, prop) {
      if (prop === "value") return control.value;
      return target[prop];
    },
  });

  return evaluateExpression(
    expr,
    { field: proxy, icon },
    { allowAssignment: true },
  );
}

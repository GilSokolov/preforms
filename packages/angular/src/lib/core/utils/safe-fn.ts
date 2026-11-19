import { AbstractControl } from "@angular/forms";
import {
  FieldButton,
  FormField,
  FormFieldIcon,
  LinkField,
  SelectField,
} from "@preforms/ts";
import { evaluateExpression } from "./expression";

/**
 * Evaluates an icon expression (`visible` or `expressions`) against the field.
 *
 * Expressions are untrusted form-definition strings, so they run through the
 * sandboxed interpreter in `expression.ts`. Only `field` and `icon` are in scope;
 * reading or writing `field.value` is routed to the form control. Assignment is
 * allowed here (`field.value++`, `field.value = null`) because icon actions edit it.
 */
export function safeEval(
  field: FormField | FieldButton | SelectField | LinkField,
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

import { inject, Injectable } from "@angular/core";
import { AbstractControl } from "@angular/forms";
import { PREFORMS_FIELD_ACTIONS } from "../tokens/field-icon-action.token";

export interface FieldActionContext {
  field: any; // your AbstractFormElement
  control: AbstractControl;
  icon?: any; // optional icon metadata
}

/**
 * @example
 * ```ts
 * import { inject, Injectable } from "@angular/core";
 * import { AbstractControl } from "@angular/forms";
 * import { FieldActionService } from "@preforms/angular/core";
 *
 * @Injectable()
 * export class IconClicks {
 *   private readonly actions = inject(FieldActionService);
 *
 *   clear(field: unknown, control: AbstractControl) {
 *     this.actions.execute("clear", { field, control });
 *   }
 * }
 * ```
 */
@Injectable({ providedIn: "root" })
export class FieldActionService {
  private readonly customActions = inject(PREFORMS_FIELD_ACTIONS, { optional: true });
  /**
   * Execute an action on a field
   * Can be overridden or extended by developers
   */
  execute(action: string, ctx: FieldActionContext) {
    // 1. Check custom actions first
    if (this.customActions && this.customActions[action]) {
      this.customActions[action](ctx);
      return;
    }

    switch (action) {
      case "clear":
        ctx.control.setValue(null);
        break;

      case "copy":
        navigator.clipboard.writeText(ctx.control.value ?? "");
        break;

      case "togglePassword":
        ctx.field.type = ctx.field.type === "password" ? "text" : "password";
        break;

      default:
        console.warn(`Unknown action: ${action}`);
        break;
    }
  }
}

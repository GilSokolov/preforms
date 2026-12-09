import { TriggerAction } from "../core";
import { FieldButton, FieldButtonConfig } from "../core/models/field-button";

/**
 * A button to close a dialog/modal.
 *
 * Automatically attaches a trigger to close the target dialog when clicked.
 * `targetId` specifies which dialog to close. If omitted, defaults to current button key.
 *
 * @example
 * ```ts
 * new CloseDialog("settingsDialog", "Cancel");
 * new CloseDialog("settingsDialog", { className: "danger" });
 * ```
 */
export class CloseDialog extends FieldButton {
  target: string;

  constructor(target: string, labelOrConfig?: string | Partial<FieldButtonConfig>) {
    const config =
      typeof labelOrConfig === "string"
        ? { label: labelOrConfig }
        : labelOrConfig;

    super({
      label: "Close",
      ...config,
      type: "button",

      triggers: [
        {
          on: "click",
          do: TriggerAction.CLOSE_DIALOG,
          target,
        },
      ],
      command: "close",
      commandfor: target,
    });

    this.target = target;
  }
}

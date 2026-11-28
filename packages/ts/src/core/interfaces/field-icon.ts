/** An icon beside the field's control. With `action`, `emit`, `expressions` or `command` it is a button. */
export interface FormFieldIcon {
  side: "left" | "right";
  name: string;
  /** Omit, or `"control"`, for beside the control. */
  slot?: "control";
  title?: string;
  expressions?: string[];
  action?: "clear" | "copy" | "" | string;
  order?: number;
  visible?: string;
  emit?: `custom:${string}`;
  command?: "show-modal" | "close" | "request-close";
  commandfor?: string;
}

/** The text a plain icon can sit beside. */
export type IconTextSlot = "label" | "title" | "hint" | "description";

/** A plain icon beside the field's label, title, hint or description: decoration only, never a button. */
export interface FormFieldTextIcon {
  side: "left" | "right";
  name: string;
  slot: IconTextSlot;
  title?: string;
  order?: number;
}

/** Everything a field's `icons` can hold. `slot` tells the two kinds apart. */
export type Icon = FormFieldIcon | FormFieldTextIcon;

export type ButtonIcon = Pick<FormFieldIcon, "name" | "side">;

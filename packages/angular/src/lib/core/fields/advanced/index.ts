import { ArrayComponent } from "./field-array/array.component";
import { FormGridComponent } from "./form-grid.component";
import { GroupComponent } from "./group.component";
import { FormActionsComponent } from "./form-actions.component";
import { FormRowComponent } from "./form-row.component";
import { WrapperComponent } from "./wrapper.component";

/**
 * @example
 * ```ts
 * import { ADVANCED_ELEMENTS } from "@preforms/angular/core";
 *
 * // The array, group, row, grid, actions and wrapper components. preformsProviders() includes them.
 * const providers = [ADVANCED_ELEMENTS];
 * ```
 */
export const ADVANCED_ELEMENTS = [
  FormRowComponent,
  FormActionsComponent,
  FormGridComponent,
  GroupComponent,
  ArrayComponent,
  WrapperComponent,
];

export * from "./field-array/array.component";

export * from "./form-grid.component";

export * from "./group.component";

export * from "./form-actions.component";
export * from "./form-row.component";

export * from "./wrapper.component";

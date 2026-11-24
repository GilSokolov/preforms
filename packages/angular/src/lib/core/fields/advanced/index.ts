import { FieldArrayComponent } from "./form-array/form-array.component";
import { FormGridComponent } from "./form-grid.component";
import { FormGroupComponent } from "./form-group.component";
import { FormActionsComponent } from "./form-actions.component";
import { FormRowComponent } from "./form-row.component";
import { FieldWrapperComponent } from "./form-wrapper.component";

export const ADVANCED_ELEMENTS = [
  FormRowComponent,
  FormActionsComponent,
  FormGridComponent,
  FormGroupComponent,
  FieldArrayComponent,
  FieldWrapperComponent,
];

export * from "./form-array/form-array.component";

export * from "./form-grid.component";

export * from "./form-group.component";

export * from "./form-actions.component";
export * from "./form-row.component";

export * from "./form-wrapper.component";

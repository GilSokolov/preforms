import { Type } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FieldArrayComponent } from "./core/fields/advanced/form-array/form-array.component";
import { DynamicFieldGroupComponent } from "./core/fields/base/dynamic-field-group.component";

/**
 * The JIT test setup cannot load external `styleUrl` files. Strip them from the
 * components that use one so `<preforms>` can render in a spec.
 */
export function stripExternalStyles(
  components: Type<unknown>[] = [DynamicFieldGroupComponent, FieldArrayComponent],
): void {
  for (const component of components) {
    TestBed.overrideComponent(component, {
      set: { styleUrl: undefined, styleUrls: [], styles: [] },
    });
  }
}

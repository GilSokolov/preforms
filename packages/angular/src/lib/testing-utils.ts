import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Type } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FieldArrayComponent } from "./core/fields/advanced/field-array/field-array.component";
import { PreformsFieldGroupComponent } from "./core/fields/base/preforms-field-group.component";

/**
 * The JIT test setup cannot load external `styleUrl` files. Strip them from the
 * components that use one so `<preforms>` can render in a spec.
 */
export function stripExternalStyles(
  components: Type<unknown>[] = [PreformsFieldGroupComponent, FieldArrayComponent],
): void {
  for (const component of components) {
    TestBed.overrideComponent(component, {
      set: { styleUrl: undefined, styleUrls: [], styles: [] },
    });
  }
}

/**
 * `FieldArrayComponent` uses a `templateUrl`, which the JIT test setup cannot
 * fetch either. Inline the file so an array can render in a spec. Call it next
 * to `stripExternalStyles()`.
 */
export function inlineFieldArrayTemplate(): void {
  const template = readFileSync(
    // Specs run with the package root as cwd (jsdom's import.meta.url is not a file URL).
    join(process.cwd(), "src/lib/core/fields/advanced/field-array/field-array.component.html"),
    "utf-8",
  );
  TestBed.overrideComponent(FieldArrayComponent, {
    set: { templateUrl: undefined, template },
  });
}

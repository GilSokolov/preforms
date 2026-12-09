import { Type } from "@angular/core";
import { LoadAdapter } from "../models/load-adapter";
import { PREFORMS_LOAD_ADAPTERS } from "../tokens/load.token";

/**
 * @example
 * ```ts
 * import { Injectable } from "@angular/core";
 * import { LoadAdapter, providePreformsLoadAdapter } from "@preforms/angular/core";
 * import { of } from "rxjs";
 *
 * // Serves `load` triggers whose source uses the "static:" protocol.
 * @Injectable()
 * export class StaticLoadAdapter implements LoadAdapter {
 *   protocol = "static";
 *   execute() {
 *     return of([{ value: "a", label: "A" }]);
 *   }
 * }
 *
 * const provider = providePreformsLoadAdapter(StaticLoadAdapter);
 * ```
 */
export function providePreformsLoadAdapter(adapter: Type<LoadAdapter>) {
  return {
    provide: PREFORMS_LOAD_ADAPTERS,
    useClass: adapter,
    multi: true,
  };
}

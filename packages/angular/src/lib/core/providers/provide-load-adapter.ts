import { Type } from "@angular/core";
import { LoadAdapter } from "../models/load-adapter";
import { PREFORMS_LOAD_ADAPTERS } from "../tokens/load.token";

export function providePreformsLoadAdapter(adapter: Type<LoadAdapter>) {
  return {
    provide: PREFORMS_LOAD_ADAPTERS,
    useClass: adapter,
    multi: true,
  };
}

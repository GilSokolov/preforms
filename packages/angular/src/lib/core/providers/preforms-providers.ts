import { Optional, SkipSelf, Provider, FactoryProvider } from "@angular/core";
import { ADVANCED_ELEMENTS, DECORATIVE_FORM_ELEMENTS } from "../fields";
import { FormService, PreformsEventService } from "../services";
import { FormFactoryService } from "../services/form-factory.service";
import { FormStateService } from "../services/form-state.service";
import { PreformsLoadAdapterRegistry } from "../services/preforms-load-adapter-registry";

export function preformsProviders(): Provider[] {
  return [
    ADVANCED_ELEMENTS,
    DECORATIVE_FORM_ELEMENTS,
    FormService,
    FormStateService,
    FormFactoryService,
    PreformsLoadAdapterRegistry,
    {
      provide: PreformsEventService,
      useFactory: (parent: PreformsEventService | null) => parent ?? new PreformsEventService(),
      deps: [[new Optional(), new SkipSelf(), PreformsEventService]],
    },
  ];
}

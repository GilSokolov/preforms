import { Optional, SkipSelf, Provider, FactoryProvider } from "@angular/core";
import { ADVANCED_ELEMENTS, DECORATIVE_FORM_ELEMENTS } from "../fields";
import { FormService, PreformsEventService } from "../services";
import { FormFactoryService } from "../services/form-factory.service";
import { FormStateService } from "../services/form-state.service";
import { PreformsLoadAdapterRegistry } from "../services/preforms-load-adapter-registry";

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { Preforms, preformsProviders } from "@preforms/angular/core";
 *
 * @Component({
 *   selector: "app-form",
 *   imports: [Preforms],
 *   providers: [preformsProviders()],
 *   template: `<preforms [fields]="fields" />`,
 * })
 * export class FormComponent {
 *   fields = [];
 * }
 * ```
 */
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

import { DestroyRef, inject } from "@angular/core";
import { PreformsEventService } from "./services";

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { FormHost, PreformsEventService } from "@preforms/angular/core";
 *
 * // Components that host a form extend this so @FormEvent and @FieldEvent work on them.
 * @Component({ selector: "app-wizard", providers: [PreformsEventService], template: "" })
 * export class Wizard extends FormHost {}
 * ```
 */
export abstract class FormHost {
  readonly #eventService = inject(PreformsEventService, {
    optional: true,
  });

  private destroyRef = inject(DestroyRef);

  protected get __eventService(): PreformsEventService {
    if (!this.#eventService) {
      throw new Error(
        `\n
        [FormHost Error] PreformsEventService not found!

        This usually happens if you did NOT add:
        providers: [PreformsEventService]
        to this component or any parent component.
        
        Quick Fix:
          1. Add 'providers: [PreformsEventService]' to this component, or
          2. Make sure a parent component provides PreformsEventService.

        Without PreformsEventService, @FormEvent and @FieldEvent decorators and form events will NOT work.
          `,
      );
    }
    return this.#eventService;
  }

  constructor() {
    this.__eventService.bindDecoratedHandlers(this, this.destroyRef);
  }
}

import { DestroyRef, inject } from "@angular/core";
import { PreformsEventService } from "./services";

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

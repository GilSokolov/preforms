import { inject, DestroyRef } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';

/**
 * @example
 * ```ts
 * import { Component, inject } from "@angular/core";
 * import { PreformsEventService, untilDestroyed } from "@preforms/angular/core";
 *
 * @Component({ selector: "app-watch", template: "" })
 * export class Watch {
 *   private readonly until = untilDestroyed();
 *
 *   constructor() {
 *     inject(PreformsEventService)
 *       .onFormEvent("submit")
 *       .pipe(this.until())
 *       .subscribe((payload) => console.log(payload));
 *   }
 * }
 * ```
 */
export function untilDestroyed() {
  const subject = new Subject();

  inject(DestroyRef).onDestroy(() => {
    subject.next(true);
    subject.complete();
  });

  return <T>() => takeUntil<T>(subject.asObservable());
}

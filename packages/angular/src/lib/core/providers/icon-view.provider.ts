import { Provider, Type } from "@angular/core";
import { PREFORMS_ICON_VIEW } from "../tokens/icon-view.token";
import type { IconView } from "../icons/icon-view";

/**
 * Chooses how icons look: a component that extends `IconView` and draws `name` with the host
 * app's own icon set. Put it after `provideNativeForms()` or `provideMaterialForms()` to replace
 * their default.
 *
 * @example
 * // AppIconView draws <mat-icon>, an SVG sprite, ...
 * import type { Type } from "@angular/core";
 * declare const AppIconView: Type<IconView>;
 * providePreformsIconView(AppIconView)
 */
export function providePreformsIconView(view: Type<IconView>): Provider {
  return { provide: PREFORMS_ICON_VIEW, useValue: view };
}

import { InjectionToken, Type } from "@angular/core";
import type { IconView } from "../icons/icon-view";

/**
 * The component that draws an icon. Native and Material forms provide one; provide your own with
 * `providePreformsIconView()` to use another icon set.
 *
 * @example
 * ```ts
 * import { PREFORMS_ICON_VIEW } from "@preforms/angular/core";
 *
 * declare class AppIconComponent {}
 *
 * const provider = { provide: PREFORMS_ICON_VIEW, useValue: AppIconComponent };
 * ```
 */
export const PREFORMS_ICON_VIEW = new InjectionToken<Type<IconView>>("PREFORMS_ICON_VIEW");

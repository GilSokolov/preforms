import { InjectionToken, Type } from "@angular/core";
import type { IconView } from "../icons/icon-view";

/**
 * The component that draws an icon. Native and Material forms provide one; provide your own with
 * `providePreformsIconView()` to use another icon set.
 */
export const PREFORMS_ICON_VIEW = new InjectionToken<Type<IconView>>("PREFORMS_ICON_VIEW");

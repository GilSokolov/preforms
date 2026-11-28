---
"@preforms/angular": minor
---

**Breaking:** the icon components are renamed and slimmed down, so the host app chooses how icons look.

- `FieldIconComponent` (the logic) is now `ControlIconsComponent` (`<preforms-control-icons side="left" [field] [control]>`). It draws the `icons` of a field on one side of the control.
- The abstract `FieldIcon` is now `IconView`. A view gets only `name`, `title`, `interactive`, `command` and `commandFor`, no longer the field, control, `visible` function or handler, so it is representation only.
- `PREFORMS_FIELD_ICON_TEMPLATES` is now `PREFORMS_ICON_VIEW`, with `providePreformsIconView(view)`. `provideNativeForms()` and `provideMaterialForms()` register a default view, so a manual provider is no longer needed.
- `FieldIconEmojiComponent` is now `IconViewComponent` (native) and `MatFieldIconComponent` is `MatIconViewComponent`.

The remove button of a field array now has an `aria-label`.

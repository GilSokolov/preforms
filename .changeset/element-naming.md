---
"@preforms/angular": minor
---

**Breaking:** the Angular element classes, selectors and files now derive from the `component` string, and Material classes carry a `Mat` prefix, so native and Material no longer share class names.

Classes: drop `Field` and `Form` (`OtpFieldComponent` → `OtpComponent`, `FormTitleComponent` → `TitleComponent`, `FormGroupComponent` → `GroupComponent`, `FieldArrayComponent` → `ArrayComponent`, `FieldButtonComponent` → `ButtonComponent`, `NumberInputComponent` → `NumberComponent`). Material: `SelectFieldComponent` → `MatSelectComponent`, `MatInputFieldComponent` → `MatInputComponent`, and so on. `FormRowComponent`, `FormGridComponent`, `FormActionsComponent` and `FormImageComponent` keep their names.

Selectors: `preforms-error-summary-field` → `preforms-error-summary`, `preforms-form-group` → `preforms-group`. The internal group helper is now `<preforms-field-group>` and the core error list is `ErrorSummaryPanelComponent` (`<preforms-error-summary-panel>`).

Directives: `[pfFocused]` → `[preformsFocused]`, `[pfAria]` → `[preformsAria]`.

CSS classes: the Material dialog's `mat-like-dialog`, `dialog-title`, `dialog-content`, `dialog-actions` and `dialog-close-btn`, and the divider's `form-divider__label`, now start with `preforms-`.

`component` strings are unchanged, so stored forms keep working.

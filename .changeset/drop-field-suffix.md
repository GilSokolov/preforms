---
"@preforms/ts": minor
"@preforms/angular": minor
---

**Breaking:** drop the `Field` suffix from most field classes, since the `@preforms/ts/fields` import path already says they are fields. Rename these imports:

`AutocompleteField` → `Autocomplete`, `CaptchaField` → `Captcha`, `CheckboxField` → `Checkbox`, `CheckboxGroupField` → `CheckboxGroup`, `DateRangeField` → `DateRange`, `MeterField` → `Meter`, `MoneyField` → `Money`, `OtpField` → `Otp`, `PhoneField` → `Phone`, `RadioField` → `Radio`, `RatingField` → `Rating`, `TextareaField` → `Textarea`, `ToggleField` → `Toggle`. Buttons too: `SubmitButton` → `Submit`, `ResetButton` → `Reset`, `ConfirmButton` → `Confirm`, `CloseDialogButton` → `CloseDialog`.

These keep the suffix because the bare name would shadow a global or a common import: `InputField`, `SelectField`, `TextField`, `NumberField`, `DateField`, `FileField`, `ImageField`, `OutputField`. The Angular component classes (for example `OtpFieldComponent`) are unchanged.

Also adds a `@preforms/ts/semantic` entry point with only the semantic fields (`Email`, `Password`, `City`, `Country`, `Address` and so on). `@preforms/ts/fields` still exports them too, so existing imports keep working.

Further renames: `LinkField` → `Link`, `IframeField` → `Iframe`, `DialogField` → `Dialog`, `DetailsField` → `Details`, and `FormDescription` → `Caption` (this avoids a confusing near-duplicate of the `Description` text field). The Angular `FormDescriptionComponent` keeps its name.

Also `FormFieldOption` → `FieldOption` and `FormFieldOptionGroup` → `FieldOptionGroup`.

Field config types follow their class: `MeterFieldConfig` → `MeterConfig`, and likewise `AutocompleteConfig`, `CaptchaConfig`, `CheckboxGroupConfig`, `CurrencyConfig`, `DateRangeConfig`, `DialogConfig`, `IframeConfig`, `LinkConfig`, `MoneyConfig`, `OtpConfig`, `PhoneConfig`, `RadioConfig`, `RatingConfig`. Configs of classes that kept the suffix (`InputFieldConfig`, `FileFieldConfig`, `ImageFieldConfig`, `OutputFieldConfig`) and the base `FormFieldConfig` keep their names. Also `FormFieldOptionConfig` → `FieldOptionConfig`, `FormFieldOptionGroupConfig` → `FieldOptionGroupConfig` and `FormFieldOptionsInput` → `FieldOptionsInput`.

More renames so names agree with their classes: `FormListConfig` → `ListConfig`, `FormTitleLevel` → `TitleLevel`, `FormFieldTrigger` → `FieldTrigger`, `FormFieldEventType` → `FieldEventType`, the `@FormFieldEvent` decorator → `@FieldEvent` (and `FormFieldEventOptions` → `FieldEventOptions`), `InputFieldConfigDerived` → `FixedTypeInputConfig`, `TextFieldConfigDerived` → `TextFieldConfig`, and the semantic `PhoneNumber` → `Telephone` (so it no longer looks like `Phone`). `FormFieldIcon` keeps its name because `@preforms/angular` already has a `FieldIcon` class. In `@preforms/angular`, `FormDescriptionComponent` → `FormCaptionComponent` and the native `CheckboxComponent` → `CheckboxFieldComponent` (matching the Material one). Angular components keep their `Component` suffix.

The `component` strings of the decorative layout fields changed to match their classes: `form-description` → `caption`, `form-divider` → `divider`, `form-spacer` → `spacer`, `form-title` → `title`, `form-list` → `list`, `form-link` → `link`. Forms that carry the old strings keep working: the renderer resolves them and `validateForm` accepts them (see `COMPONENT_ALIASES` and `canonicalComponent`). `Meter` is now `FormField<number>` instead of `FormField<string>`, and `MeterConfig` no longer requires `component`.

`@preforms/angular`: the `DynamicForm*` names now say `Preforms`, to match the component. `@DynamicFormElement` → `@PreformsElement`, `DynamicFormRegistry` → `PreformsRegistry`, `DynamicFormField` → `PreformsField`, `DynamicFieldLoader` → `PreformsFieldLoader`, `DynamicFormSubmitEvent` → `PreformsSubmitEvent`, `DynamicFormFetcher` → `PreformsFetcher`, `DynamicFieldComponent` → `PreformsFieldComponent`, `DynamicFieldGroupComponent` → `PreformsFieldGroupComponent`, `provideDynamicFormLazyFields` → `providePreformsLazyFields`, and the tokens `DYNAMIC_FORM_FETCHER`, `DYNAMIC_FORM_ELEMENTS` and `DYNAMIC_FORM_LAZY_FIELDS` → `PREFORMS_FETCHER`, `PREFORMS_ELEMENTS` and `PREFORMS_LAZY_FIELDS`. The default generated `formId` starts with `preforms-`. The migration note has a sed command for all of it.

`@preforms/angular` element selectors now follow one rule, `preforms-` plus the component string (`preforms-mat-` for Material). Thirteen changed, for example `preforms-description-field` → `preforms-caption`, `preforms-field-field` → `preforms-mat-default` and the Material `preforms-details` and `preforms-textarea` → `preforms-mat-details` and `preforms-mat-textarea`, which clashed with the native tags. The migration note lists them all. CSS class names are unchanged. Internal files were also renamed to match their classes.

`@preforms/angular` providers that did not say `Preforms` or `Forms` now do: `provideFetchPolicy` → `providePreformsFetchPolicy`, `provideHttpFetcher` → `providePreformsHttpFetcher`, `provideLoadAdapter` → `providePreformsLoadAdapter`, `provideValidationMessages` → `providePreformsValidationMessages`, `provideCaptcha` → `providePreformsCaptcha` and `provideValueControls` → `providePreformsValueControls`. `description` and `hint` are documented as two separate slots (above and below the control); the Material renderer does not draw `description`.

**Breaking:** a failed `pattern` rule no longer shows the field's `hint` as its error message. Use the new `patternMessage` property (or the rule's own message). The default is "has a validation error". `patternMessage` is also translated like `hint` and is in the JSON Schema for forms. The Material renderer now draws `description`, above the control and in `aria-describedby`, matching the native renderer.

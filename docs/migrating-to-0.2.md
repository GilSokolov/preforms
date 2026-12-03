# Migrating to `@preforms/ts` 0.2 and `@preforms/angular` 0.3

This release renames most field classes. The import path already says "these are
fields", so the `Field` suffix is gone wherever the bare name is safe. A renamed class
takes the same options and produces the same form. The same release also changes some
behaviour and layout; those are listed under [Behaviour changes](#behaviour-changes).

## What was renamed

| Before | After |
| --- | --- |
| `AutocompleteField` | `Autocomplete` |
| `CaptchaField` | `Captcha` |
| `CheckboxField` | `Checkbox` |
| `CheckboxGroupField` | `CheckboxGroup` |
| `DateRangeField` | `DateRange` |
| `DetailsField` | `Details` |
| `DialogField` | `Dialog` |
| `IframeField` | `Iframe` |
| `LinkField` | `Link` |
| `MeterField` | `Meter` |
| `MoneyField` | `Money` |
| `OtpField` | `Otp` |
| `PhoneField` | `Phone` |
| `RadioField` | `Radio` |
| `SelectField` | `Select` |
| `RatingField` | `Rating` |
| `TextareaField` | `Textarea` |
| `ToggleField` | `Toggle` |
| `SubmitButton` | `Submit` |
| `ResetButton` | `Reset` |
| `ConfirmButton` | `Confirm` |
| `CloseDialogButton` | `CloseDialog` |
| `FormDescription` | `Caption` |
| `FormFieldOption` | `FieldOption` |
| `FormFieldOptionGroup` | `FieldOptionGroup` |
| `FormFieldOptionConfig` | `FieldOptionConfig` |
| `FormFieldOptionGroupConfig` | `FieldOptionGroupConfig` |
| `FormFieldOptionsInput` | `FieldOptionsInput` |
| `MeterFieldConfig` (and the other configs of renamed classes, for example `PhoneFieldConfig`, `OtpFieldConfig`, `CurrencyFieldConfig`) | `MeterConfig`, `PhoneConfig`, `OtpConfig`, `CurrencyConfig` |
| `FormListConfig` | `ListConfig` |
| `FormTitleLevel` | `TitleLevel` |
| `FormFieldTrigger` | `FieldTrigger` |
| `FormFieldEventType` | `FieldEventType` |
| `FormFieldEvent` (decorator) | `FieldEvent` |
| `FormFieldEventOptions` | `FieldEventOptions` |
| `InputFieldConfigDerived` | `FixedTypeInputConfig` |
| `TextFieldConfigDerived` | `TextFieldConfig` |
| `PhoneNumber` | `Telephone` |

## Component strings

A field's `component` string is what a form serialised as JSON carries, so these changed
to match the class names:

| Old | New |
|---|---|
| `form-description` | `caption` |
| `form-divider` | `divider` |
| `form-spacer` | `spacer` |
| `form-title` | `title` |
| `form-list` | `list` |
| `form-link` | `link` |

Forms that still carry the old strings keep working: `<preforms>` resolves them to the new
components and `validateForm` accepts them (`COMPONENT_ALIASES` and `canonicalComponent`
are exported from `@preforms/ts`). Update stored JSON when convenient; the aliases are
there for the transition, not forever.

`Meter` is now `FormField<number>`, and `MeterConfig` no longer asks for a `component`.
If you passed a string `value`, pass a number.

## `@preforms/angular` names from before the rename to Preforms

The component is `Preforms`, so the old `DynamicForm*` names now say `Preforms`:

| Old | New |
|---|---|
| `DynamicFormElement` | `PreformsElement` |
| `DynamicFormElementConfig` | `PreformsElementConfig` |
| `DynamicFormRegistry` | `PreformsRegistry` |
| `DynamicFormField` | `PreformsField` |
| `ResolvedDynamicFormField` | `ResolvedPreformsField` |
| `DynamicFieldLoader` | `PreformsFieldLoader` |
| `DynamicFormSubmitEvent` | `PreformsSubmitEvent` |
| `DynamicFormFetcher` | `PreformsFetcher` |
| `DynamicFieldComponent` | `PreformsFieldComponent` |
| `DynamicFieldGroupComponent` | `PreformsFieldGroupComponent` |
| `provideDynamicFormLazyFields` | `providePreformsLazyFields` |
| `DYNAMIC_FORM_FETCHER` | `PREFORMS_FETCHER` |
| `DYNAMIC_FORM_ELEMENTS` | `PREFORMS_ELEMENTS` |
| `DYNAMIC_FORM_LAZY_FIELDS` | `PREFORMS_LAZY_FIELDS` |

The `@DynamicFormElement` decorator is now `@PreformsElement`, and the generated default `formId` starts with `preforms-` instead of `dynamic-form-`. Search and replace with word boundaries:

```sh
find src -name '*.ts' -print0 | xargs -0 sed -i -E \
  -e 's/\bDynamicForm(Element|Registry|Field|SubmitEvent|Fetcher)(Config)?\b/Preforms\1\2/g' \
  -e 's/\bResolvedDynamicFormField\b/ResolvedPreformsField/g' \
  -e 's/\bDynamicFieldLoader\b/PreformsFieldLoader/g' \
  -e 's/\bDynamic(Field|FieldGroup)Component\b/Preforms\1Component/g' \
  -e 's/\bprovideDynamicFormLazyFields\b/providePreformsLazyFields/g' \
  -e 's/\bDYNAMIC_FORM_(FETCHER|ELEMENTS|LAZY_FIELDS)\b/PREFORMS_\1/g'
```

## Element selectors

The components are created by the renderer, so you rarely write their tags, but a CSS rule or a
test that matches the tag name needs updating. A selector is now `preforms-` plus the
component string (`preforms-mat-` for the Material ones). These changed:

| Old | New |
|---|---|
| `preforms-description-field` | `preforms-caption` |
| `preforms-divider-field` | `preforms-divider` |
| `preforms-image-field` | `preforms-form-image` |
| `preforms-link-field` | `preforms-link` |
| `preforms-form-list` | `preforms-list` |
| `preforms-form-title` | `preforms-title` |
| `preforms-iframe-field` | `preforms-iframe` |
| `preforms-radio-field` (native) | `preforms-radio` |
| `preforms-field-field` (Material) | `preforms-mat-default` |
| `preforms-details` (Material) | `preforms-mat-details` |
| `preforms-dialog-field` (Material) | `preforms-mat-dialog` |
| `preforms-fieldset-field` (Material) | `preforms-mat-fieldset` |
| `preforms-textarea` (Material) | `preforms-mat-textarea` |
| `preforms-error-summary-field` (native) | `preforms-error-summary` |
| `preforms-mat-error-summary-field` (Material) | `preforms-mat-error-summary` |
| `preforms-form-group` | `preforms-group` |

`<preforms-group>` used to be the internal helper that lays out a list of fields. That helper is now
`<preforms-field-group>`, and the core error list is `<preforms-error-summary-panel>`. A CSS rule that
targets `preforms-group` for the helper needs the new tag.
The Material `details` and `textarea` components used the same tag as the native ones; they
no longer do. CSS class names (for example `.preforms-textarea`) are unchanged.

## Provider names

Every provider now says `Preforms` or `Forms`, so a bare name such as `provideCaptcha` no longer
reads like it belongs to another library:

| Old | New |
|---|---|
| `provideFetchPolicy` | `providePreformsFetchPolicy` |
| `provideHttpFetcher` | `providePreformsHttpFetcher` |
| `provideLoadAdapter` | `providePreformsLoadAdapter` |
| `provideValidationMessages` | `providePreformsValidationMessages` |
| `provideCaptcha` | `providePreformsCaptcha` |
| `provideValueControls` | `providePreformsValueControls` |

`provideNativeForms`, `provideMaterialForms`, `provideFormTranslation` and `providePreformsLazyFields` keep their names. To update:

```sh
find src -name '*.ts' -print0 | xargs -0 sed -i -E \
  -e 's/\bprovide(FetchPolicy|HttpFetcher|LoadAdapter|ValidationMessages|Captcha|ValueControls)\b/providePreforms\1/g'
```

## `hint` is no longer the `pattern` error message

A failed `pattern` rule used to show the field's `hint` when the rule had no message of its own.
It now shows `patternMessage`, or "has a validation error" if that is not set. If you relied on the
old behaviour, move the text:

```ts
// before
new TextField({ key: "code", pattern: /^\d+$/, hint: "Digits only" });
// after
new TextField({ key: "code", pattern: /^\d+$/, patternMessage: "Digits only", hint: "Digits only" });
```

The Material renderer now draws `description` (above the control, with an id in
`aria-describedby`), as the native one already did. Text you set there and never saw will now appear.

## Trigger actions and form events: camelCase

These strings are in a form's JSON, so they now match the camelCase of every other key. The old
snake_case strings still work: the trigger engine, `@FormEvent` and `validateForm` accept both
(`canonicalAction`, `canonicalEvent`, `ACTION_ALIASES` and `EVENT_ALIASES` are exported from
`@preforms/ts`), and the form JSON Schema allows both. Update stored forms when convenient.

| Kind | Old | New |
|---|---|---|
| action | `validate_async` | `validateAsync` |
| action | `open_dialog` | `openDialog` |
| action | `close_dialog` | `closeDialog` |
| event | `become_dirty` | `becomeDirty` |
| event | `become_pristine` | `becomePristine` |
| event | `open_dialog` | `openDialog` |
| event | `close_dialog` | `closeDialog` |

## CSS classes

Every class the renderers add now starts with `preforms-`, so a bare `.wrapper` in your CSS no longer
matches. If you style or query one of these, update the selector:

| Old class | New class |
|---|---|
| `wrapper` | `preforms-wrapper` |
| `form-row` | `preforms-form-row` |
| `form-grid` | `preforms-form-grid` |
| `form-actions` | `preforms-form-actions` |
| `form-divider` | `preforms-divider` |
| `form-field-hint` | `preforms-field-hint` |
| `dialog-container` (Material) | `preforms-dialog-container` |
| `close-btn` (Material) | `preforms-dialog-close-btn` |
| `mat-like-dialog` (Material) | `preforms-mat-dialog` |
| `dialog-title`, `dialog-content`, `dialog-actions` (Material) | `preforms-dialog-title`, `preforms-dialog-content`, `preforms-dialog-actions` |
| `dialog-close-btn` on the Material close button | `preforms-dialog-close-icon` |
| `form-divider__label` | `preforms-divider-label` |
| `form-image` (default `className`) | `preforms-form-image` |
| `form-list` (default `className`) | `preforms-form-list` |
| `form-title` (default `className`) | `preforms-form-title` |

## Tokens and services in `@preforms/angular`

Injection tokens now start with `PREFORMS_` and the generic service names with `Preforms`:

| Old | New |
|---|---|
| `FIELD_ACTIONS` | `PREFORMS_FIELD_ACTIONS` |
| `FETCH_POLICY` | `PREFORMS_FETCH_POLICY` |
| `FORM_TRANSLATION` | `PREFORMS_FORM_TRANSLATION` |
| `VALIDATION_MESSAGES` | `PREFORMS_VALIDATION_MESSAGES` |
| `VALUE_CONTROLS` | `PREFORMS_VALUE_CONTROLS` |
| `LOAD_ADAPTERS` | `PREFORMS_LOAD_ADAPTERS` |
| `CAPTCHA_PROVIDERS` | `PREFORMS_CAPTCHA_PROVIDERS` |
| `FIELD_ICON_TEMPLATES` | `PREFORMS_FIELD_ICON_TEMPLATES` |
| `EventService` | `PreformsEventService` |
| `LoaderService` | `PreformsLoaderService` |
| `LoadAdapterRegistry` | `PreformsLoadAdapterRegistry` |

To update the identifiers:

```sh
find src -name '*.ts' -print0 | xargs -0 sed -i -E \
  -e 's/\b(FIELD_ACTIONS|FETCH_POLICY|FORM_TRANSLATION|VALIDATION_MESSAGES|VALUE_CONTROLS|LOAD_ADAPTERS|CAPTCHA_PROVIDERS|FIELD_ICON_TEMPLATES)\b/PREFORMS_\1/g' \
  -e 's/\b(EventService|LoaderService|LoadAdapterRegistry)\b/Preforms\1/g'
```

`ImageFieldConfig` no longer asks for a `component`, like the other configs.

## What kept its name

These keep the suffix because the bare name would shadow a browser global or a common
import (`Number`, `Text`, `Input`, `Date`, `File`, `Image`, `Output`):

`InputField`, `TextField`, `NumberField`, `DateField`, `FileField`,
`ImageField`, `OutputField`. Their configs keep the suffix too (`InputFieldConfig`,
`FileFieldConfig`, `ImageFieldConfig`, `OutputFieldConfig`), and so does the base
`FormFieldConfig`.

The base classes (`FormField`, `FieldArray`, `FieldGroup`, `FieldWrapper`, `FieldButton`) keep their names.
The Angular component classes were renamed afterwards, in the next section.

## Angular component classes, files and directives

The class, selector and file of every element component now come from its `component` string, and
the Material classes carry a `Mat` prefix. Native and Material no longer share a class name, so an
app that imports both no longer needs aliases. `FormRowComponent`, `FormGridComponent`,
`FormActionsComponent` and `FormImageComponent` keep their names, because their component strings
start with `form-`.

A search and replace cannot do this one: the native and the Material component had the same old name,
so the new name depends on the entry point you import from. Rename them by hand, or with your editor's
rename-symbol. The files are `<component>.component.ts` in the same folders (`otp-field.component.ts`
became `otp.component.ts`), which only matters if you import by deep path.

`@preforms/angular/core`:

| Old | New |
|---|---|
| `FieldArrayComponent` | `ArrayComponent` |
| `FieldWrapperComponent` | `WrapperComponent` |
| `FormGroupComponent` | `GroupComponent` |
| `FormCaptionComponent` | `CaptionComponent` |
| `FormDividerComponent` | `DividerComponent` |
| `FormLinkComponent` | `LinkComponent` |
| `FormListComponent` | `ListComponent` |
| `FormSpacerComponent` | `SpacerComponent` |
| `FormTitleComponent` | `TitleComponent` |
| `IframeFieldComponent` | `IframeComponent` |
| `ErrorSummaryComponent` (the error list) | `ErrorSummaryPanelComponent` |

`@preforms/angular/native`:

| Old | New |
|---|---|
| `AutocompleteFieldComponent` | `AutocompleteComponent` |
| `CheckboxFieldComponent` | `CheckboxComponent` |
| `CheckboxGroupFieldComponent` | `CheckboxGroupComponent` |
| `DateRangeFieldComponent` | `DateRangeComponent` |
| `DetailsFieldComponent` | `DetailsComponent` |
| `DialogFieldComponent` | `DialogComponent` |
| `ErrorSummaryFieldComponent` | `ErrorSummaryComponent` |
| `FieldButtonComponent` | `ButtonComponent` |
| `FieldsetFieldComponent` | `FieldsetComponent` |
| `FileFieldComponent` | `FileComponent` |
| `InputFieldComponent` | `InputComponent` |
| `MoneyFieldComponent` | `MoneyComponent` |
| `NumberInputComponent` | `NumberComponent` |
| `OtpFieldComponent` | `OtpComponent` |
| `OutputFieldComponent` | `OutputComponent` |
| `PhoneFieldComponent` | `PhoneComponent` |
| `RadioFieldComponent` | `RadioComponent` |
| `RatingFieldComponent` | `RatingComponent` |
| `SelectFieldComponent` | `SelectComponent` |
| `TextareaFieldComponent` | `TextareaComponent` |

`@preforms/angular/material`:

| Old | New |
|---|---|
| `AutocompleteFieldComponent` | `MatAutocompleteComponent` |
| `CheckboxFieldComponent` | `MatCheckboxComponent` |
| `CheckboxGroupFieldComponent` | `MatCheckboxGroupComponent` |
| `DateRangeFieldComponent` | `MatDateRangeComponent` |
| `DatepickerFieldComponent` | `MatDatepickerComponent` |
| `DetailsFieldComponent` | `MatDetailsComponent` |
| `DialogFieldComponent` | `MatDialogComponent` |
| `ErrorSummaryFieldComponent` | `MatErrorSummaryComponent` |
| `FieldButtonComponent` | `MatButtonComponent` |
| `FieldsetFieldComponent` | `MatFieldsetComponent` |
| `FileFieldComponent` | `MatFileComponent` |
| `MatInputFieldComponent` | `MatInputComponent` |
| `NumberFieldComponent` | `MatNumberComponent` |
| `RadioFieldComponent` | `MatRadioComponent` |
| `SelectFieldComponent` | `MatSelectComponent` |
| `TextareaFieldComponent` | `MatTextareaComponent` |
| `ToggleFieldComponent` | `MatToggleComponent` |

Other renames in the same change:

- `CaptchaFieldComponent` → `CaptchaComponent` (`@preforms/angular/captcha`) and
  `ValueControlFieldComponent` → `ValueControlComponent` (`@preforms/angular/value-control`).
- The `[pfFocused]` and `[pfAria]` directives are `[preformsFocused]` and `[preformsAria]`.
- `component` strings did not change, so stored forms keep working.

To keep this from drifting, `packages/angular/eslint-rules` checks the selector, class and file name
against the component string. See [api-decisions.md](api-decisions.md#lint).

## Update your code

The renames are whole-word, so a search and replace with word boundaries is safe. From
the root of your project (this edits files in place, so commit first):

```sh
find src -name '*.ts' -print0 | xargs -0 sed -i -E \
  -e 's/\b(Autocomplete|Captcha|Checkbox|CheckboxGroup|DateRange|Details|Dialog|Iframe|Link|Meter|Money|Otp|Phone|Radio|Rating|Select|Textarea|Toggle)Field\b/\1/g' \
  -e 's/\b(Submit|Reset|Confirm|CloseDialog)Button\b/\1/g' \
  -e 's/\bFormDescription\b/Caption/g' \
  -e 's/\bFormFieldOption(Group)?\b/FieldOption\1/g' \
  -e 's/\b(Autocomplete|Captcha|CheckboxGroup|Currency|DateRange|Dialog|Iframe|Link|Meter|Money|Otp|Phone|Radio|Rating)FieldConfig\b/\1Config/g' \
  -e 's/\bFormFieldOption(Group)?Config\b/FieldOption\1Config/g' \
  -e 's/\bFormFieldOptionsInput\b/FieldOptionsInput/g'
```

Two things to check afterwards:

- **Name clashes.** If your own code already has a class called `Link`, `Dialog`,
  `Details` and so on, the import will now collide with it. Rename yours, or import the
  preforms one with an alias: `import { Link as FormLink } from "@preforms/ts/layout"`.
- **Angular components.** The command above does not touch names that continue past the
  matched word, so `OtpFieldComponent` stays as it is. Rename the component classes by hand,
  as described in [Angular component classes](#angular-component-classes-files-and-directives).

## New import paths

`@preforms/ts` gains a `semantic` subpath, and every subpath is now documented:

| Path | Contains |
| --- | --- |
| `@preforms/ts/fields` | Input fields (`TextField`, `Money`, `Otp`, ...) and the semantic fields |
| `@preforms/ts/semantic` | Only the semantic fields (`Email`, `Password`, `City`, `Country`, `Address`, ...) |
| `@preforms/ts/buttons` | `Submit`, `Reset`, `Confirm`, `CloseDialog` |
| `@preforms/ts/layout` | `Fieldset`, `FormGrid`, `FormRow`, `Title`, `Caption`, `Divider`, ... |
| `@preforms/ts/external` | `Iframe` |
| `@preforms/ts` | Everything above, plus the schema and core types |

The root path still exports everything, so existing imports keep working after the
rename. Importing from the narrowest path is optional but makes the code read better:

```ts
import { Email, Password } from "@preforms/ts/semantic";
import { Money, Otp, TextField } from "@preforms/ts/fields";
import { Submit } from "@preforms/ts/buttons";
```

## Renamed files

If you import from internal file paths (not recommended, and not part of the public
API), a few files were renamed to the `x.field.ts` pattern: `email-field.ts`,
`password-field.ts`, `firstname-field.ts`, `output-field.ts`, `iframe-field.ts` and
`form-description.field.ts` (now `caption.field.ts`), and
`utils/form-field-option.ts` (now `utils/field-option.ts`).

In `@preforms/angular`, `state.service.ts` and `validation.service.ts` are now `form-state.service.ts` and
`form-validation.service.ts`, `performs-providers.ts` is `preforms-providers.ts`, the `*.tokens.ts` files are
`*.token.ts`, and `convertToNestedObject.util.ts` and `replace-placeholders.util.ts` lost their `.util`
suffix (the latter also in `@preforms/ts`).

## Icons

The icon components were renamed. See [icons.md](icons.md).

| Old | New |
|---|---|
| `FieldIconComponent` | `ControlIconsComponent` (`<preforms-control-icons side="left" [field] [control]>`) |
| `FieldIcon` (abstract view) | `IconView` |
| `PREFORMS_FIELD_ICON_TEMPLATES` | `PREFORMS_ICON_VIEW`, or `providePreformsIconView(view)` |
| `FieldIconEmojiComponent` | `IconViewComponent` |
| `MatFieldIconComponent` | `MatIconViewComponent` |

A custom view no longer receives `field`, `control`, `handler` or `visible`. It gets `name`, `title`,
`interactive`, `command` and `commandFor`, and draws a `<button>` when `interactive` is true. `ControlIconsComponent` does
the rest. `provideNativeForms()` and `provideMaterialForms()` register a default view.

## Behaviour changes

These are not renames, so the sed command does not cover them. Check each one that your
app touches. The package changelogs have the full entries.

**Values and types (`@preforms/ts`)**

- **`autocomplete` is no longer taken from the key.** A field without `autocomplete` used to
  get its `name` or `key` (`autocomplete="age"`), which is not a valid token. Now the
  attribute is left out unless you set it. Semantic fields (`Email`, `Password`,
  `Telephone`, `City` and so on) set the right token for you. If you depended on the old
  value, set `autocomplete` on the field.
- **File values are `File` objects.** `FileField` holds a `File` (or `null`), or a `File[]`
  with `multiple` (`[]` when empty). `FileFieldValue` replaces `File | FileList`, and a
  `FileList` is no longer a valid value. `accept` now also validates the chosen file.
- **`DateRangeValue` holds strings.** It is `{ start?: string; end?: string }` with
  `"YYYY-MM-DD"` values, which is what the date inputs always produced. Pass strings, not
  `Date` objects, as an initial value.
- **`Meter` is a number field.** It is `FormField<number>` instead of `FormField<string>`.
- **Plain field objects are copied.** `<preforms>` runs `normalizeForm` on `fields` and
  `schema`, so a field given as a plain object is a copy inside the form. Use `update()` or a
  trigger to change it, not the object you passed in. Fields built from classes are used as
  they are.

**Rendering (`@preforms/angular`)**

- **Native controls are full width.** Text inputs, selects and textareas fill their field
  instead of the browser's default of about 160px. Set `--preforms-field-width` on an ancestor
  to change it.
- **`FormRow` is a grid and no longer wraps.** `--preforms-row-select-flex` is replaced by
  `--preforms-row-select-width` (default `11rem`), and `--preforms-row-field-flex` is gone.
  `gap` sets the column gap only.
- **A field's `className` is no longer copied to its `FormRow` cell.** Target the cell with
  `.preforms-row-item[data-preforms-field="<field id>"]` instead.
- **Arrays reorder with buttons, not drag and drop.** Each row has move up and move down
  buttons. `@angular/cdk` is no longer a peer dependency, and `.cdk-drag-preview` styling is
  gone.
- **The error summary is a field.** `<preforms errorSummary>` now adds an `ErrorSummary`
  field at the top of the form instead of drawing a box itself. If you pass your own element
  set instead of `NATIVE_FORM_ELEMENTS` or `MATERIAL_FORM_ELEMENTS`, add `ErrorSummaryComponent`
  (or `MatErrorSummaryComponent`) to it.
- **`<preforms>` builds its form once, in `ngOnInit`**, from all inputs together, instead of
  once for each of `fields` and `schema` as they are set. Later changes still rebuild it.
- **Requests are cancelled.** A newer `FETCH` or `validateAsync` from the same trigger
  cancels the one still in flight. A custom `TriggerContext.fetch` gets two new optional
  arguments (`validating`, `key`) and can ignore them.

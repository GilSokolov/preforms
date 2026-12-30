# Changelog

## 1.4.0

### Minor Changes

- c2d1e66: Add `mode: "values"` for `fetch` and `load`: plain data sets the values of the fields its keys name.
  A form trigger (`schema.triggers`) on `init` without a `source` now runs once for the form; before,
  it ran once for every field.
- Require `@preforms/ts` 1.4.0 or newer, which has `mode: "values"`.

## 1.3.1

### Patch Changes

- Require `@preforms/ts` 1.3.0 or later: multiple selection in Autocomplete needs it.

## 1.3.0

### Minor Changes

- `Autocomplete` takes `multiple: true`: a searchable multi-select whose value is an array of the
  chosen options' values, shown as removable chips, in both renderers. `multiple` implies
  `optionsOnly`. `AutocompleteFieldBase` is the shared base for custom renderers, and
  `fillField` in `@preforms/angular/testing` fills the new control.

## 1.2.0

Needs `@preforms/ts` 1.2.0 or later.

### Minor Changes

- 3335c54: A form schema takes `disabled: true`, which disables the whole form as `<preforms [disabled]>` does.
- 3335c54: A form schema takes `readonly: true`, which locks the whole form as `<preforms [readonly]>` does, so a server can send a form to be viewed.
- cf49e95: A `list` can now be a summary card: rows with a `label`, `value`, `icon` and `prominent` total (`new ListItem({...})` or the plain object), groups of rows (a nested `new List({...})`, or `{ label, options }` in JSON), and a `subtitle`. A list of strings looks as before.

### Patch Changes

- 89eb2a4: An icon in a native button is centred on the button label instead of riding above it.
- 2f42bce: Centre label, description and hint icons on their text line, so a custom icon view no longer rides high. No consumer CSS needed.
- 3335c54: A readonly form, or a readonly `array` field, disables the add, remove and move buttons of its rows.

## 1.1.2

### Patch Changes

- cc2a16b: A single select whose value matches no option now shows nothing selected, or its `placeholder`, instead of the first option. A required select no longer looks filled in while its control is empty, and the only option of a list can be picked. The control's value is not changed.
  
  Also: server HTML of the native select now marks the chosen option, and the Material single select matches a value by its text (`"2"` selects the option `2`) and shows `placeholder`.

## 1.1.1

### Patch Changes

- 5ac6591: The native single select now keeps an option's value as served: a numeric option comes back as a number, not a string (`2`, not `'2'`). Triggers that compare it with `eq` or `in`, and submitted data, now see the number.

## 1.1.0

### Minor Changes

- 409084c: New entry point `@preforms/angular/testing` with `fillField`, `submit`, `settle`, `fieldError` and `fieldControls`: test helpers that type into a field, pick an option, tick a box and submit a `<preforms>` form drawn by the native renderer, working on a `ComponentFixture`'s DOM.
- 362724d: `FieldArray` has a `deferRowsAfter` setting for long arrays: rows from that position on are drawn only when they scroll into view (`@defer (on viewport)`), and a submit with an error in the array draws them all. In a benchmark, 500 rows of three fields render in about 275 ms instead of 1.6 s. Off by default.
- 114070e: Radio, checkbox, toggle and checkbox group fields write "Checking…" into their live region while an async validation runs, as text fields do (`BaseFieldComponent` gains `checking` and `checkingText`). The Material text, textarea, number and date-range fields honour `readonly`.
- 0948960: The debug panel (`<preforms-debug>`) has a "Copy form as JSON" button, and a public `formJson()` method, that export the form's fields as JSON to paste back to a model.
- 6af502d: A dotted path now reaches a field inside a group in more places: `validation.compareTo` of a `validate` trigger, the `for` list of an `OutputField`, and the keys of `setErrors` (`{ "address.city": "No such city" }`). Conditions and URL placeholders already took paths.
- 5d34758: Add an `ng add @preforms/angular` schematic. It adds `@preforms/ts`, registers `provideNativeForms()` (or `provideMaterialForms()` with `--renderer material`, which also adds Angular Material) in the app's root providers, and takes `--project` for workspaces with several applications.
- 6fa5b92: Add `Timezone`, an autocomplete preconfigured with the IANA time zone list (`key: "timezone"`; the value is the zone id such as `Europe/Oslo`). `Country` is now an autocomplete too instead of a select, so a long list is typed and filtered rather than scrolled.
  
  `Autocomplete` has an `optionsOnly` setting: a non-empty value that is not one of the options fails with an `option` error, in the renderer and in `validateForm`. `Country` and `Timezone` turn it on; set `optionsOnly: false` to allow free text. Off by default for a plain `Autocomplete`, which in `validateForm` no longer rejects values outside its options.
- 27f924a: Add `providePreformsFieldActions`, `providePreformsFetcher`, `providePreformsDebug` and
  `providePreformsLeaveConfirm`, so an app does not write the provider objects for these tokens.
- e27a3aa: One `update` trigger can now keep a property right for both outcomes. A `condition` may be an expression over the form's values (`{ when: "p1.left === 0 || p2.left === 0" }`, run in the same sandbox as an output's calculation), `else` is the state to apply when the condition does not pass, and `on` also takes a list of events.
  
  `BaseTrigger.on` is now `OneOrMany<TriggerEvent>`: code that reads it must handle a list. A custom `TriggerContext` needs `evaluate` to run `when` conditions.
- d35afea: New `[trusted]` input on `<preforms>`. With `[trusted]="false"` (for a form from a server, a user or a model) only built-in components render, an `iframe`, `form-image` or `link` whose URL the fetch policy does not allow is removed, and the fetch policy is on even if the app set none: it then allows no host and no relative URL. Each removal and blocked request is reported with `console.error`. The default is `true`, so existing forms are unchanged.
- 8bb49ab: `<preforms [trusted]="false">` now bounds render cost: a form with more than 500 fields or nested deeper than 12 levels is rejected with a `console.error`, and an `array` field holds at most 100 rows.

### Patch Changes

- Require `@preforms/ts` `^1.1.0` (peer dependency, also what `ng add` installs): this release uses what that version adds.
- 40f1b36: Clear the captcha field's "required" error as soon as the widget returns a token. The error stayed on screen although the form then submitted.
- f10b5c0: A `FieldGroup`'s `className` is now put on the group's element.
- 120f0c8: Point the package `homepage` at https://preforms.dev, so the npm pages link to the docs site.
- 6f05a1c: `<preforms [fields]>` accepts plain JSON, such as an imported `.json` file, without a cast.
- 8de617a: An `OutputField` that names another `OutputField` in `for` now recalculates when that output changes. Outputs that name themselves or each other do not recurse.
- f998d2f: An `OutputField` that reads a `select` showed the previous selection, because it recalculated on `input`, before the select's value was updated. It now recalculates on `change` too.
- 1b34182: Check the events of a `submit` trigger without `Array.prototype.flat`. No change in behaviour.
- 4af514c: A `Textarea`'s `aria` attributes are now put on the textarea, as they are on inputs. Without them a textarea with no visible label had no name for screen readers.
- 4e2b613: A field with several triggers that listen to the same `source` ran each of them once per trigger. They now run once per event, so a `toggle` no longer flips back and a request is not sent twice.

## 1.0.0

### Major Changes

- 1.0.0: the public API is stable. From here on, breaking changes need a new major version. The `0.x` releases changed names and shapes freely; the migration notes for the last of those are in `docs/migrating-to-0.2.md` and in the `0.2.0`, `0.3.0` and earlier changelog entries below.

### Minor Changes

- ead1ef2: `OutputField.calculation` also takes a function, for forms built in the app: `calculation: (v) => v.price * v.qty`. It runs as the app's own code, outside the expression sandbox, and receives the whole form value. Strings work as before and remain the form to use in JSON. The new `OutputCalculation` type names both.
  
  Inside a `FieldArray` row, an output can name the row's own fields directly: `calculation: "Number(price) * Number(qty)"` with `for: ["price", "qty"]`. A function gets `{ row, index }` as its second argument. The `items[$index].price` and `price[$index]` forms keep working.
- 20004ea: The Material renderer now draws `Phone`, `Money`, `Otp`, `Rating` and `OutputField`, so a form using them no longer fails under `provideMaterialForms()` with "Unknown field type". `MATERIAL_FORM_ELEMENTS` also lists the radio, checkbox group, fieldset and number components it left out. The Material select, radio, checkbox group, checkbox and toggle now honour `[readonly]` (they are `inert`, `aria-readonly`), as do the datepicker and autocomplete. The logic of these fields lives in shared bases in `@preforms/angular/core` (`PhoneFieldBase`, `MoneyFieldBase`, `OtpFieldBase`, `RatingFieldBase`, `OutputFieldBase`); the native components extend them with no change in behaviour.
- e0435a3: The native renderer now draws `Toggle` (`component: "toggle"`) as a switch: a checkbox with `role="switch"` and a boolean value. Before, a form with a toggle failed under the native provider with "Unknown field type: toggle".
- 66473c9: **Breaking:** `<preforms>` now uses signal inputs (`input()`) and `output()`. Template bindings are unchanged. Code that touches the component instance changes:
  
  - Inputs read on the instance are signals: `form.formId` becomes `form.formId()` (same for `className`, `embedded`, `validate` and the rest).
  - Inputs can no longer be assigned on the instance (`form.disabled = true`); bind them in the template or use `ComponentRef.setInput`.
  - Outputs still have `.subscribe()`, but no `.pipe()`; wrap them with `outputToObservable` from `@angular/core/rxjs-interop`.
  
  When both `[schema]` and `[fields]` are bound, `schema` wins.

### Patch Changes

- Require `@preforms/ts` `^1.1.0` (peer dependency, also what `ng add` installs): this release uses what that version adds.
- 637014f: The Material autocomplete shows an option's label in the box while the form holds its value. Picking an option used to put its value (an id, say) in the box. Text that matches no option is kept as typed.
- ad36551: The native autocomplete shows an option's label in the box while the form holds its value. Typing or picking a label stores that option's value, and a loaded or patched value shows its label. Text that matches no option is kept as typed.
- Updated dependencies [ead1ef2]
- Updated dependencies
- Updated dependencies [b532ca5]
  - @preforms/ts@1.0.0

## 0.3.0

### Minor Changes

- d7adbed: Array fields reorder with up and down buttons instead of drag and drop, and `@angular/cdk` is no longer a peer dependency.
  
  - Each row has `preforms-array-move-up` and `preforms-array-move-down` buttons (inside `.preforms-array-move`) with an `aria-label` such as "Move item 2 down". They are keyboard reachable and styled with the existing `--preforms-*` tokens.
  - Moving a row now emits an `input` event.
  - Breaking: pointer drag is gone, along with the `.cdk-drag-preview` styling. Apps that used `@angular/cdk` only for arrays can remove it (Angular Material still needs it).
- 0ec9766: A field that a `FETCH` or `load` trigger is filling now carries `aria-busy="true"` until the request answers or fails.
  
  - Covers native and Material inputs, selects, textareas, number fields, and radio and checkbox groups (the `fieldset`). Native inputs also get `cursor: progress` and reduced opacity; there is no animation.
  - The busy field is the one that owns the trigger, which is where the response lands. Streaming `websocket` loads never count, since they do not finish.
  - New `FormService.isBusy(id)` and `BaseFieldComponent.busy` for custom fields.
- 6a0424e: A newer `FETCH` or `validateAsync` request from the same trigger now cancels the one still in flight, so a slow old response can no longer overwrite a newer one.
  
  - `TriggerContext.fetch` takes an optional sixth argument, `key`, naming the trigger that made the request. A custom `TriggerContext` can ignore it (no cancellation then).
- b5cd417: Add a `Captcha` that holds back submit until a bot check has passed, with the check service pluggable.
  
  - `new Captcha({ provider: "turnstile", siteKey })` in `@preforms/ts` (component `captcha`). The widget's token becomes the field's value, so it travels in the submitted data under `captcha` (or your `key`). The field is always required. A form built on a server picks the service by name.
  - `CaptchaProvider`, in the new `@preforms/angular/captcha` entry point, is the contract for a service: it loads its own script, draws a widget, and reports a token, an expiry or an error. `providePreformsCaptcha({ name: provider })` registers providers by name and turns the field on; `loadScript` is exported to write your own provider.
  - `turnstile()` is the first adapter. Its script loads when the first captcha field renders, and only an app that imports it pays for it.
  - Tokens are single-use: the widget resets after every submit that goes out and after a form reset, and the value is cleared when a token expires. A missing provider or a blocked script shows a visible message.
  - The token proves nothing alone. Your server must verify it with the service and your secret key.
- 667ff95: In a development build, `<preforms>` now checks the form with `validateForm` and logs what it finds (a trigger that targets no field, a keyed field with no id, a URL placeholder that matches nothing, a `fetch` trigger that sets an ignored `target`, and more) as one grouped message, `console.error` when any issue is an error and `console.warn` otherwise. Each distinct problem is logged once. Registered and lazy field types are not reported as unknown. A production build removes the check. Add `[validate]="false"` to silence it for one form; a `<preforms>` nested in another (a dialog's content) is not checked on its own.
- fc54db6: `<preforms disableSubmitWhilePending>` holds submit while a `validateAsync` request is in flight.
  
  - Submit buttons (native and Material) are disabled until the request answers or fails, and a submit requested by a trigger or Enter is ignored meanwhile. Off by default.
  - `TriggerContext.fetch` takes an optional fifth argument, `validating`, which the engine sets for `validateAsync`. A custom `TriggerContext` can ignore it.
  - A failed `FETCH` or `validateAsync` request is now reported with `console.error` instead of surfacing as an unhandled error.
- ab80948: **Breaking:** drop the `Field` suffix from most field classes, since the `@preforms/ts/fields` import path already says they are fields. Rename these imports:
  
  `AutocompleteField` → `Autocomplete`, `CaptchaField` → `Captcha`, `CheckboxField` → `Checkbox`, `CheckboxGroupField` → `CheckboxGroup`, `DateRangeField` → `DateRange`, `MeterField` → `Meter`, `MoneyField` → `Money`, `OtpField` → `Otp`, `PhoneField` → `Phone`, `RadioField` → `Radio`, `SelectField` → `Select`, `RatingField` → `Rating`, `TextareaField` → `Textarea`, `ToggleField` → `Toggle`. Buttons too: `SubmitButton` → `Submit`, `ResetButton` → `Reset`, `ConfirmButton` → `Confirm`, `CloseDialogButton` → `CloseDialog`.
  
  These keep the suffix because the bare name would shadow a global or a common import: `InputField`, `TextField`, `NumberField`, `DateField`, `FileField`, `ImageField`, `OutputField`. The Angular component classes were renamed too (for example `OtpFieldComponent` → `OtpComponent`); the migration note lists them.
  
  Also adds a `@preforms/ts/semantic` entry point with only the semantic fields (`Email`, `Password`, `City`, `Country`, `Address` and so on). `@preforms/ts/fields` still exports them too, so existing imports keep working.
  
  Further renames: `LinkField` → `Link`, `IframeField` → `Iframe`, `DialogField` → `Dialog`, `DetailsField` → `Details`, and `FormDescription` → `Caption` (this avoids a confusing near-duplicate of the `Description` text field).
  
  Also `FormFieldOption` → `FieldOption` and `FormFieldOptionGroup` → `FieldOptionGroup`.
  
  Field config types follow their class: `MeterFieldConfig` → `MeterConfig`, and likewise `AutocompleteConfig`, `CaptchaConfig`, `CheckboxGroupConfig`, `CurrencyConfig`, `DateRangeConfig`, `DialogConfig`, `IframeConfig`, `LinkConfig`, `MoneyConfig`, `OtpConfig`, `PhoneConfig`, `RadioConfig`, `RatingConfig`. Configs of classes that kept the suffix (`InputFieldConfig`, `FileFieldConfig`, `ImageFieldConfig`, `OutputFieldConfig`) and the base `FormFieldConfig` keep their names. Also `FormFieldOptionConfig` → `FieldOptionConfig`, `FormFieldOptionGroupConfig` → `FieldOptionGroupConfig` and `FormFieldOptionsInput` → `FieldOptionsInput`.
  
  More renames so names agree with their classes: `FormListConfig` → `ListConfig`, `FormTitleLevel` → `TitleLevel`, `FormFieldTrigger` → `FieldTrigger`, `FormFieldEventType` → `FieldEventType`, the `@FormFieldEvent` decorator → `@FieldEvent` (and `FormFieldEventOptions` → `FieldEventOptions`), `InputFieldConfigDerived` → `FixedTypeInputConfig`, `TextFieldConfigDerived` → `TextFieldConfig`, and the semantic `PhoneNumber` → `Telephone` (so it no longer looks like `Phone`). `FormFieldIcon` keeps its name because `@preforms/angular` already has a `FieldIcon` class. In `@preforms/angular`, `FormDescriptionComponent` → `CaptionComponent`. Angular components keep their `Component` suffix.
  
  The `component` strings of the decorative layout fields changed to match their classes: `form-description` → `caption`, `form-divider` → `divider`, `form-spacer` → `spacer`, `form-title` → `title`, `form-list` → `list`, `form-link` → `link`. Forms that carry the old strings keep working: the renderer resolves them and `validateForm` accepts them (see `COMPONENT_ALIASES` and `canonicalComponent`). `Meter` is now `FormField<number>` instead of `FormField<string>`, and `MeterConfig` no longer requires `component`.
  
  `@preforms/angular`: the `DynamicForm*` names now say `Preforms`, to match the component. `@DynamicFormElement` → `@PreformsElement`, `DynamicFormRegistry` → `PreformsRegistry`, `DynamicFormField` → `PreformsField`, `DynamicFieldLoader` → `PreformsFieldLoader`, `DynamicFormSubmitEvent` → `PreformsSubmitEvent`, `DynamicFormFetcher` → `PreformsFetcher`, `DynamicFieldComponent` → `PreformsFieldComponent`, `DynamicFieldGroupComponent` → `PreformsFieldGroupComponent`, `provideDynamicFormLazyFields` → `providePreformsLazyFields`, and the tokens `DYNAMIC_FORM_FETCHER`, `DYNAMIC_FORM_ELEMENTS` and `DYNAMIC_FORM_LAZY_FIELDS` → `PREFORMS_FETCHER`, `PREFORMS_ELEMENTS` and `PREFORMS_LAZY_FIELDS`. The default generated `formId` starts with `preforms-`. The migration note has a sed command for all of it.
  
  `@preforms/angular` element selectors now follow one rule, `preforms-` plus the component string (`preforms-mat-` for Material). Thirteen changed, for example `preforms-description-field` → `preforms-caption`, `preforms-field-field` → `preforms-mat-default` and the Material `preforms-details` and `preforms-textarea` → `preforms-mat-details` and `preforms-mat-textarea`, which clashed with the native tags. The migration note lists them all. CSS class names are unchanged. Internal files were also renamed to match their classes.
  
  `@preforms/angular` providers that did not say `Preforms` or `Forms` now do: `provideFetchPolicy` → `providePreformsFetchPolicy`, `provideHttpFetcher` → `providePreformsHttpFetcher`, `provideLoadAdapter` → `providePreformsLoadAdapter`, `provideValidationMessages` → `providePreformsValidationMessages`, `provideCaptcha` → `providePreformsCaptcha` and `provideValueControls` → `providePreformsValueControls`. `description` and `hint` are documented as two separate slots (above and below the control); the Material renderer does not draw `description`.
  
  **Breaking:** a failed `pattern` rule no longer shows the field's `hint` as its error message. Use the new `patternMessage` property (or the rule's own message). The default is "has a validation error". `patternMessage` is also translated like `hint` and is in the JSON Schema for forms. The Material renderer now draws `description`, above the control and in `aria-describedby`, matching the native renderer.
  
  Trigger actions and form events are camelCase now: `validate_async` → `validateAsync`, `open_dialog` → `openDialog`, `close_dialog` → `closeDialog`, `become_dirty` → `becomeDirty`, `become_pristine` → `becomePristine`. The old strings still work (the trigger engine, `@FormEvent` and `validateForm` accept both; see `canonicalAction` and `canonicalEvent`). Every CSS class the renderers add now starts with `preforms-` (for example `wrapper` → `preforms-wrapper`, `form-row` → `preforms-form-row`, `close-btn` → `preforms-dialog-close-btn`); the migration note lists all eleven. In `@preforms/angular`, injection tokens start with `PREFORMS_` (`FETCH_POLICY` → `PREFORMS_FETCH_POLICY`, and the other seven) and `EventService`, `LoaderService` and `LoadAdapterRegistry` became `PreformsEventService`, `PreformsLoaderService` and `PreformsLoadAdapterRegistry`. `ImageFieldConfig` no longer requires `component`.
- 94a1420: **Breaking:** the Angular element classes, selectors and files now derive from the `component` string, and Material classes carry a `Mat` prefix, so native and Material no longer share class names.
  
  Classes: drop `Field` and `Form` (`OtpFieldComponent` → `OtpComponent`, `FormTitleComponent` → `TitleComponent`, `FormGroupComponent` → `GroupComponent`, `FieldArrayComponent` → `ArrayComponent`, `FieldButtonComponent` → `ButtonComponent`, `NumberInputComponent` → `NumberComponent`). Material: `SelectFieldComponent` → `MatSelectComponent`, `MatInputFieldComponent` → `MatInputComponent`, and so on. `FormRowComponent`, `FormGridComponent`, `FormActionsComponent` and `FormImageComponent` keep their names.
  
  Selectors: `preforms-error-summary-field` → `preforms-error-summary`, `preforms-form-group` → `preforms-group`. The internal group helper is now `<preforms-field-group>` and the core error list is `ErrorSummaryPanelComponent` (`<preforms-error-summary-panel>`).
  
  Directives: `[pfFocused]` → `[preformsFocused]`, `[pfAria]` → `[preformsAria]`.
  
  CSS classes: the Material dialog's `mat-like-dialog`, `dialog-title`, `dialog-content`, `dialog-actions` and `dialog-close-btn`, and the divider's `form-divider__label`, now start with `preforms-`.
  
  `component` strings are unchanged, so stored forms keep working.
- 0db6256: Add an `ErrorSummary` field, so a form definition (for example one built on a server) can turn the error summary on and choose where it sits.
  
  - `new ErrorSummary("title")` or `new ErrorSummary({ title })` in `@preforms/ts` (component `"error-summary"`, so it is plain JSON too). It renders nothing until a submit fails, then shows the same alert box as `<preforms errorSummary>` and takes focus.
  - Native and Material renderers (`ErrorSummaryComponent` and `MatErrorSummaryComponent`). Material draws it with the `--mat-sys-*` colors.
  - The `errorSummary` input is now shorthand: it adds an `ErrorSummary` field at the top of the form (unless the fields already hold one). `<preforms>` no longer draws a box itself, so a custom renderer set must include the field (both `NATIVE_FORM_ELEMENTS` and `MATERIAL_FORM_ELEMENTS` do).
  - `<preforms>` now builds its form in `ngOnInit`, once, from all the inputs bound together, instead of on each of `fields` and `schema` as they are set. Later changes still rebuild it.
- ea6f3c4: Add an opt-in error summary: `<preforms errorSummary>` lists every error as a link after a failed submit and moves focus to the list; each link focuses its field. `errorSummaryTitle` sets the heading. Off by default.
- fba6d4a: `icons` now lives on every form element, not only fields. `Fieldset` draws label icons beside its legend (`slot: "label"`) and puts its `className` on the `<fieldset>` element, native and Material. The legends of the radio group, checkbox group and native date range draw label icons too.
  
  New `--preforms-focus-outline` token for the focus ring on inputs, selects and textareas; set it to `none` when a wrapper draws the ring.
- f690e4a: Add a native `file` field component, and make the file field's value real files.
  
  - `FileField` now renders with its own `file` component (`component: "file"`) instead of the generic input, which put the fake path (`C:\fakepath\cv.pdf`) in the form value. The value is a `File` (`null` when none is chosen), or a `File[]` when `multiple` is set (`[]` when none is chosen). Breaking: `FileFieldValue` replaces `File | FileList`, and a `FileList` is no longer a valid value.
  - `accept` is now a validation rule as well as the picker's filter: a file that does not match it fails with the `accept` error.
  - `getFormData` appends `File` values directly (`key`, or `key[]` for several), and the internal `FileList` bookkeeping is gone. `convertToNestedObject` keeps `File`, `Blob` and other class instances as values instead of dropping them.
  - `provideNativeForms()` and `NATIVE_FORM_ELEMENTS` include `FileComponent`. The Material renderer has no file component yet.
- e17a762: Add size and count limits to the file field.
  
  - `FileField` takes `maxSize` and `minSize` (bytes, checked on each file) and `maxFiles`. A bad choice fails with the `maxSize`, `minSize` or `maxFiles` error and a message such as "must be at most 2 MB per file". An empty field is left to `required`.
  - The validators are exported from `@preforms/angular/core` (`maxFileSizeValidator`, `minFileSizeValidator`, `maxFilesValidator`, `formatBytes`).
  - Fix: the Material file field never showed its error text or marked its input invalid. It now does.
- 7d0f594: A field has a `focused` state. It is `true` while the field has focus, and setting it (in config, with `update()` or an `update` trigger) moves focus to the field, or takes it away with `false`.
  
  - `<preforms focusFirstInvalid>` uses it to focus the first field with an error after a failed submit. Off by default; with an error summary the summary keeps focus.
  - The error summary's links use it too, instead of searching the DOM for the field.
- 4ffad96: Add `form-actions`, a wrapper for a form's buttons (Save, Cancel, Filter, Clear). Use `new FormActions([...])`, or `component: 'form-actions'` in a form sent as data.
  
  The group says what it is and the library draws it: at the inline end, wrapping, children in DOM order, with a gap of `var(--preforms-form-actions-gap, 20px)`. It has `role="group"` (and `aria-label` from `label`) and the class `preforms-form-actions`. Like `form-row` it is keyless: its buttons add nothing to the form value. `gap` and `position` are accepted on the config but ignored. `form-row` is unchanged. Put the primary action first; the first submit button is the one Enter triggers.
- c04732e: `@FormEvent` now fires for `change`, `focus`, `blur`, `becomeDirty` and `becomePristine`. They were declared in `FormEventType` but never emitted, so a handler on them silently never ran. `change`, `focus` and `blur` carry the field's name as `fieldKey` (`change` also carries `value`); `becomeDirty` and `becomePristine` fire when the form's pristine state flips (first edit; reset, a successful submit, or a new `[value]`). `init` is still not emitted: it would fire in `ngOnInit`, before any field or listener exists.
- 46b418b: `FormGrid` takes `alignControls: true`, which lines up label, description, control and hint across the cells of each grid row, so a button, an output and a labelled input share one control line. With it `rows` is ignored and `gap` sets the column gap only; vertical spacing comes from the fields (set `--preforms-gap` to change it). Off by default. Dialogs inside an aligned `FormRow` or `FormGrid` no longer take a cell's control line.
- 4c9d0fe: Added `FormService.fieldState(idOrName)`: a copy of one field's current state (`value`, `errors`, `valid`, `pending`, `touched`, `dirty`, `disabled`), found by `id` or `name`, or `undefined` when none matches. It hands out no control, so reading cannot rewire the form. It is a snapshot; use `@FormFieldEvent` to follow changes. The `FieldState` type is exported.
- a0f59ea: Added `FormService.touchAll()`: marks every field touched so each shows its error (under the default `touched` error timing) without submitting. Useful for a wizard step or a "check my form" button. It does not count as a submit attempt and does not make the form dirty.
- 86e014f: `<preforms [schema]>` now applies the schema's form settings, which it used to ignore: `action`, `method`, `target`, `enctype`, `autocomplete`, `name` and `rel` go on the `<form>`, and `title` is its accessible name. The `submitted` event also carries `enctype` and `target`, and `action`, `method`, `enctype` and `target` fall back to the form's when the button sets none. Submitting still does not navigate, except that a valid `method: "dialog"` form closes its dialog.
  
  Check a schema that already sets these, since they now take effect.
- 1e0aaa1: Translate forms in one place. `provideFormTranslation({ translate, language })` calls `translate(key, fallback)` for every label, placeholder, hint, description, title, decorative text and option label, with keys like `email.label` or `country.option.de`. Returning nothing keeps the definition's text. When `language` is a signal, changing it translates the forms on screen in place, keeping the typed values. `provideFormTranslation` also takes a function that runs in an injection context, to use services such as Transloco. Works for forms from JSON or a server, and plugs into `$localize`, Transloco or ngx-translate.
- d6caf54: Use `<preforms>` as a control inside an existing form: `<preforms formControlName="address" [fields]="fields" />`.
  
  - `PreformsControlValueAccessor`, in the new `@preforms/angular/forms-interop` entry point, works with `formControlName`, `formControl` and `ngModel`. The control's value is the sub-form's value; it is invalid while the sub-form is invalid or pending; `disable()` disables every field; leaving the sub-form marks it touched.
  - New `embedded` input on `<preforms>`: draws a `<div role="group">` instead of a `<form>`, since a nested form is invalid HTML. Inner submit buttons only show errors and the outer form submits; inner reset buttons reset the sub-form. The directive turns it on for you.
- 46b418b: **Breaking:** native text inputs, selects and textareas now fill their field (`width: 100%`) instead of keeping the browser's default width of about 160px, so a field is the same width alone and inside a `FormRow`. Set `--preforms-field-width` (default `100%`) on any ancestor to change it, for example `--preforms-field-width: 20rem`. Selects in a `FormRow` keep their `--preforms-row-select-width` cap.
  
  A field with control icons draws its control and icons in one flex row, so the icons stay beside a full-width control instead of wrapping above and below it.
- 359ded9: **Breaking:** the icon components are renamed and slimmed down, so the host app chooses how icons look.
  
  - `FieldIconComponent` (the logic) is now `ControlIconsComponent` (`<preforms-control-icons side="left" [field] [control]>`). It draws the `icons` of a field on one side of the control.
  - The abstract `FieldIcon` is now `IconView`. A view gets only `name`, `title`, `interactive`, `command` and `commandFor`, no longer the field, control, `visible` function or handler, so it is representation only.
  - `PREFORMS_FIELD_ICON_TEMPLATES` is now `PREFORMS_ICON_VIEW`, with `providePreformsIconView(view)`. `provideNativeForms()` and `provideMaterialForms()` register a default view, so a manual provider is no longer needed.
  - `FieldIconEmojiComponent` is now `IconViewComponent` (native) and `MatFieldIconComponent` is `MatIconViewComponent`.
  
  The remove button of a field array now has an `aria-label`.
- ec9c657: Add a Material `file` field component. It shows the chosen names in a read-only input with Browse and Clear buttons, over a hidden native file input, and gives the same value as the native one (a `File`, or a `File[]` when `multiple`). `MATERIAL_FORM_ELEMENTS` and `provideMaterialForms()` include it. The shared logic is in a new `FileFieldBase` exported from `@preforms/angular/core`, which the native component now extends.
- ba7febc: Add `Money`, an amount of money (native renderer). The value is a plain decimal string (`"1234.50"`, or `""` when empty), never a float, so it cannot round. The box shows it grouped and padded (`1,234.50`) when not focused, plain digits while editing, with the currency symbol on the side the locale puts it. Options: `currency` (ISO 4217, default `USD`) and `locale` (default: the browser's).
  
  More decimals than the currency has (2 for USD, 0 for JPY, 3 for KWD) is an error, shown as typed rather than rounded; `min` and `max` apply to the amount. The value has no currency: use a `Currency` select beside it when the user chooses one.
  
  New in `@preforms/ts`: `parseMoney`, `formatMoney`, `plainMoney`, `moneySymbol`, `currencyDecimals`, `decimalSeparator`. There is no Material renderer yet.
- 415ec66: Add a native `date-range` field component. It is a fieldset labelled with the field's label, with the two child date inputs side by side (stacked when narrow), and the hint under it. The end-after-start message shows on the end date. `NATIVE_FORM_ELEMENTS` and `provideNativeForms()` include it.
  
  Type fix in `@preforms/ts`: `DateRangeValue` is now `{ start?: string; end?: string }`. The fields hold `"YYYY-MM-DD"` strings, as a date input gives, and the type said `Date`. Code that passed `Date` objects as the initial value should pass strings.
- 86e014f: Add `normalizeForm(json)`, which fills in what the class constructors would for a form written as plain JSON: `kind`, `className`, `id`, `name`, `label`, `autocomplete` (email and tel inputs), `{ value, label }` for string and number options, and the checkboxes of a `checkbox-group` given only `options`.
  
  `<preforms>` now runs it on `fields` and `schema`, so server-built or model-written JSON renders like a class-built form with no extra step. Plain field objects are copied rather than used as they are; fields built from classes are passed through unchanged.
- ab80948: Add `Otp`, a one-time code or PIN with one box per character (native renderer). The form sees one string (`"482913"`, or `""` when empty). Typing moves to the next box, Backspace on an empty box goes back, the arrow keys move between boxes, and a pasted or auto-filled code is spread over them. The first box asks the browser to offer an SMS code (`autocomplete="one-time-code"`).
  
  Options: `length` (default 6), `numeric` (digits only, default `true`) and `masked` (hide the characters, for a PIN). A code shorter than `length` is invalid, with the message "must be 6 digits". There is no auto-submit on the last character and no Material renderer yet.
- 71b39c1: Add `Phone`, a phone number with a country picker (native renderer). The form sees one E.164 string, `"+35799123456"`, or `""` when no digits are entered, so `required`, triggers and submission work on a single value. Options: `defaultCountry` (an ISO code, default `US`, or the first of `countries`) and `countries` (limits the picker).
  
  The built-in rule checks E.164 shape (a plus, a first digit that is not 0, 7 to 15 digits), not each country's numbering plan; add a `pattern` for a stricter rule. An existing value is split back into country and number by the longest matching dial code; a shared code (+1, +7) goes to `defaultCountry` if it has it, else to the US or Russia.
  
  New in `@preforms/ts`: `PHONE_COUNTRIES`, `composePhone`, `parsePhone`, `isE164`, and `data/dial-codes.json` for the 192 countries in the country list. There is no Material renderer yet.
- bae36ab: `<preforms>` now has `touchAll()` and `fieldState(idOrName)` on its handle (`@ViewChild(Preforms)` or `#f="preforms"`), so the page that hosts the form can use them. Before, they were only on `FormService`, which `<preforms>` provides to its own subtree and a host page cannot inject.
- 80b025f: Add `Rating`, a star rating (native renderer). It is built on real radio buttons, so arrow keys, screen readers and form semantics are the browser's own. The value is a whole number from 1 to `max` (default 5), or `null` for no rating, so `required` means "pick a star". Clicking the chosen star again clears it.
  
  The native slider (`type: "range"`) now gets its `min`, `max` and `step` (the browser's 0 to 100 was used before, whatever the field said), holds a number instead of a string, and shows its current value beside it. Colour pickers (`type: "color"`) are covered by specs and need no change. There is no Material rating yet.
- 46b418b: **Breaking:** `FormRow` is now a grid, so controls line up across cells even when one field has a description or hint and its neighbour does not. The row no longer wraps. `--preforms-row-select-flex` is replaced by `--preforms-row-select-width` (a width, default `11rem`), and `--preforms-row-field-flex` is removed: growing fields always share the width equally. `FormRow`'s `gap` now sets the column gap only.
- fba6d4a: **Breaking:** inside a `FormRow` a field's `className` is no longer copied to the cell around it, so one class no longer styles two elements. The cell keeps `.preforms-row-item` and gets `data-preforms-field="<field id>"`, so target it with CSS, for example `.preforms-row-item[data-preforms-field="price"] { min-width: 10rem; }`.
  
  A native `Fieldset` with `className: "preforms-card"` draws its legend inside the box as a header band. The radio group's fieldset now has the class `preforms-radio-group`.
  
  New `providePreformsSvgIcons({ name: [pathData] })` draws named line icons as inline SVG (and any other name as text), with `SvgIconView`, `PREFORMS_SVG_ICONS` and `PreformsSvgIcons`.
  
  Native defaults for cards and choice rows, all token-driven: a `preforms-card` fieldset is a card with a header band (`--preforms-card-header`, `--preforms-card-header-pad`, `--preforms-card-body-pad`); each radio and checkbox option is a flex row with its description on the far side, and `--preforms-choice-pad` and `--preforms-choice-checked` turn on padding and a checked highlight. Native textareas are now full width. `icons` moved to the base element class, so any element can carry it.
- dd479bf: Add `chips` to `Select`. With `multiple`, each chosen value shows as a removable chip (native and Material), with a "Remove X" label on each button. Readonly and disabled fields show the chips without remove buttons, and a value that matches no option still shows as itself. `chips` is a plain boolean, so it works in server-built forms.
  
  Fix: the native `multiple` select did not highlight its initial value. Its options were declared outside the `<select>`, where the multiple accessor cannot find them, and were bound with `value` instead of `ngValue`. Single selects are unchanged.
- 8a91092: Validation messages can be overridden per error key. Add `providePreformsValidationMessages({ required: () => "ist erforderlich" })` (or provide the `PREFORMS_VALIDATION_MESSAGES` token) and the listed keys replace the English defaults in the inline error and the error summary; keys you leave out keep their default. A message is a function of the field, so it can read `field.minLength` and the like. The error line is still "<label> <message>", and a `message` set on a rule still wins.
- 0bc17d0: Add `ValueControl` and `providePreformsValueControls()` so a component written to the Signal Forms control contract works as a Preforms field.
  
  - `new ValueControl({ key, control: "star-rating" })` in `@preforms/ts` (component `value-control`). The control is a registered name, so a form built on a server can use it.
  - `providePreformsValueControls({ "star-rating": StarRating })`, in the new `@preforms/angular/value-control` entry point, registers components by name. The form value is bound two-way to the component's `value` model, and `disabled`, `readonly`, `errors`, `invalid`, `touched`, `required` and `name` are filled in for each input the component declares.
  - The contract is matched by shape; nothing imports the experimental `@angular/forms/signals`.

### Patch Changes

- cf9b2ff: Document and test autocomplete with server search. No behavior change: an `input` trigger with `debounce`, a `fetch` and a projection into `options` fills the suggestions as the user types, and a newer request cancels the older one. Note that `change` fires only when the box is committed, so use `input` to search as the user types. Adds a "country search" example to the example app.
- c261980: The native checkbox and checkbox group now show their hint and error (a required checkbox no longer fails without a message), in a polite live region, and set `aria-invalid` and `aria-describedby` on their inputs. The Material checkbox group and radio show hint and error and link them with `aria-describedby`, and the Material radio group is flagged `aria-invalid`.
- a6706c1: A trigger with a `debounce` no longer fires after its form is destroyed. `FormService` now drops the engine's pending timers on teardown, so a late `validateAsync` or `FETCH` is not attempted (it used to fail with "Injector has already been destroyed" and log an error).
- f37a601: Make a form survive `JSON.stringify`: pattern rules now serialize as their regular expression source, and the renderer accepts them.
  
  - `FormField.toJSON()` writes each `pattern` rule as a string (a `RegExp` used to become `{}`, losing the rule). Flags are not kept.
  - Fix: a field given as plain data with a string `pattern` rule, which is what every form sent as JSON has, threw `pattern.rule.test is not a function` in the renderer. A string rule is now turned into a `RegExp` once.
- 4ada21d: Fix `NG0205: Injector has already been destroyed` when a field loads lazily during a server render. Rendering a field is now a pending task, so the application is not stable until the field is drawn and a prerender waits for it, and a field is not created after its view or the application is gone. Before, such a prerender silently left lazily loaded fields out of the HTML.
- c22a26c: Fix `NumberField` in the Material renderer. Its component was registered as `preforms-number`, but the model asks for `number`, so rendering it threw `Unknown field type: number`. It is now registered as `number`.
- b66897b: Native fields now set `aria-invalid` while an error is shown and link the description, hint and error through `aria-describedby`. Radio inputs do the same, and the Material checkbox and toggle now link their hint and error to the control.
- d4bdef7: Use logical CSS properties for the error summary list indent and the Material dialog close button, so they follow `dir="rtl"`. The rest of the component styles already did.
- 76593aa: Development builds now log a warning, once per field, when a native input has no accessible name: no `label`, `placeholder`, `aria-label` or `aria-labelledby`. Production builds are unchanged.
- Updated dependencies [84267f5]
- Updated dependencies [6a0424e]
- Updated dependencies [b5cd417]
- Updated dependencies [86e014f]
- Updated dependencies [fc54db6]
- Updated dependencies [ab80948]
- Updated dependencies [0db6256]
- Updated dependencies [fba6d4a]
- Updated dependencies [f690e4a]
- Updated dependencies [e17a762]
- Updated dependencies [7d0f594]
- Updated dependencies [4ffad96]
- Updated dependencies [46b418b]
- Updated dependencies [f37a601]
- Updated dependencies [7aec68d]
- Updated dependencies [753da99]
- Updated dependencies [5d2e110]
- Updated dependencies [ba7febc]
- Updated dependencies [415ec66]
- Updated dependencies [86e014f]
- Updated dependencies [ab80948]
- Updated dependencies [71b39c1]
- Updated dependencies [80b025f]
- Updated dependencies [fba6d4a]
- Updated dependencies [dd479bf]
- Updated dependencies [86e014f]
- Updated dependencies [f359a56]
- Updated dependencies [35e6566]
- Updated dependencies [951e59c]
- Updated dependencies [0bc17d0]
  - @preforms/ts@0.2.0

## 0.2.0

### Added
- Themable `--preforms-*` custom properties for native and shared fields (see README "Theming").

### Security
- `OutputField.calculation` and icon `visible` / `expressions` no longer run through
  `new Function` / `with()`. They are parsed and interpreted by a sandboxed evaluator
  (`evaluateExpression`, exported from `@preforms/angular/core`), so a form definition
  from a server or user can no longer reach `window`, `fetch`, `Function` or the
  prototype chain. ESLint now forbids `new Function` and `eval` in both packages.

### Fixed
- Select option groups render as optgroups (`mat-optgroup` in the Material select); radio,
  autocomplete and datalist inputs flatten groups into their options.
- `new FieldButton({ key })` no longer throws "Missing control for key". Buttons resolve to
  the group control; the error for genuine misses now says buttons use `name` or `id`.
- Requires `@preforms/ts` 0.1.2 or later for option group support.

### Breaking
- Expressions are now a restricted language: literals, arithmetic, comparisons, `&&`/`||`/`??`,
  ternary, property access (`a.b`, `a[0]`, `a?.b`), arrow functions, and calls to `Math`,
  `Number`, `String`, `Boolean`, `parseInt`, `parseFloat`, `isNaN`, `Array.isArray` plus
  non-mutating string, number and array methods. Template literals, object literals, `new`,
  `this` and statements are rejected. An unknown name now throws (the old icon evaluator
  turned it into a string).
- Removed `--form-description-color`, `--divider-color`, `--divider-label-color` and
  `--form-image-radius`. Use `--preforms-muted`, `--preforms-border`, `--preforms-muted`
  and `--preforms-radius`.
- Array drag preview now renders inside the form (`cdkDragPreviewContainer="parent"`)
  instead of on `<body>`; it mispositions under a transformed ancestor.
- Array items gain a border, radius and padding; spacing and hint/description typography
  follow the tokens, so default sizes shift slightly.
- Native controls, buttons, fieldset and details are now styled.

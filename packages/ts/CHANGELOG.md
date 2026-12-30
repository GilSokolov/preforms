# Changelog

## 1.4.0

### Minor Changes

- c2d1e66: Add `mode: "values"` for `fetch` and `load`: plain data sets the values of the fields its keys name.
  A form trigger (`schema.triggers`) on `init` without a `source` now runs once for the form; before,
  it ran once for every field.

## 1.3.0

### Minor Changes

- `Autocomplete` takes `multiple: true`: a searchable multi-select whose value is an array of the
  chosen options' values, shown as removable chips, in both renderers. `multiple` implies
  `optionsOnly`. `AutocompleteFieldBase` is the shared base for custom renderers, and
  `fillField` in `@preforms/angular/testing` fills the new control.

## 1.2.0

### Minor Changes

- 3335c54: A form schema takes `disabled: true`, which disables the whole form as `<preforms [disabled]>` does.
- 3335c54: A form schema takes `readonly: true`, which locks the whole form as `<preforms [readonly]>` does, so a server can send a form to be viewed.
- cf49e95: A `list` can now be a summary card: rows with a `label`, `value`, `icon` and `prominent` total (`new ListItem({...})` or the plain object), groups of rows (a nested `new List({...})`, or `{ label, options }` in JSON), and a `subtitle`. A list of strings looks as before.

## 1.1.0

### Minor Changes

- 362724d: `FieldArray` has a `deferRowsAfter` setting for long arrays: rows from that position on are drawn only when they scroll into view (`@defer (on viewport)`), and a submit with an error in the array draws them all. In a benchmark, 500 rows of three fields render in about 275 ms instead of 1.6 s. Off by default.
- 409084c: Adds `@preforms/ts/eslint-plugin` with the rule `preforms/for-key-exists`, which warns when an `OutputField`'s `for` names a key no field in the form has.
- 6fa5b92: Add `Timezone`, an autocomplete preconfigured with the IANA time zone list (`key: "timezone"`; the value is the zone id such as `Europe/Oslo`). `Country` is now an autocomplete too instead of a select, so a long list is typed and filtered rather than scrolled.
  
  `Autocomplete` has an `optionsOnly` setting: a non-empty value that is not one of the options fails with an `option` error, in the renderer and in `validateForm`. `Country` and `Timezone` turn it on; set `optionsOnly: false` to allow free text. Off by default for a plain `Autocomplete`, which in `validateForm` no longer rejects values outside its options.
- ad7e76a: Add `fetchOptions` and `hideWhen`, which return the two most verbose trigger shapes: filling `options` from a URL, and hiding a field while an expression passes.
- e27a3aa: One `update` trigger can now keep a property right for both outcomes. A `condition` may be an expression over the form's values (`{ when: "p1.left === 0 || p2.left === 0" }`, run in the same sandbox as an output's calculation), `else` is the state to apply when the condition does not pass, and `on` also takes a list of events.
  
  `BaseTrigger.on` is now `OneOrMany<TriggerEvent>`: code that reads it must handle a list. A custom `TriggerContext` needs `evaluate` to run `when` conditions.
- 0b84b16: Add `validateValue(form, value)` to `@preforms/ts`: it checks a submitted value against the form definition that produced it (required, type, options, min, max, step, length, pattern, array size, unknown keys) and returns `{ valid, value, errors }` with a path for each error, so a server can trust or reject a payload. `submit_form` in `@preforms/mcp` now uses it and also checks `step`.
- 409084c: The package ships VS Code snippets (`snippets/preforms.code-snippets`) for the common fields and triggers, in TypeScript and in a form's JSON. Copy the file into `.vscode/`; see `snippets/README.md`.

### Patch Changes

- 677cf8c: `validateValue` (and `submit_form` in `@preforms/mcp`) now accepts a captcha token and returns it in `value`, where it reported it as `unknown-field`. A missing token is now a `required` error. Verifying the token with the provider is still the server's job.
- e4c893d: The cheatsheet now says that a `fetch` trigger needs `mode: "patch"` to fill a field: the default, `replace`, replaces the whole form.
- 120f0c8: Point the package `homepage` at https://preforms.dev, so the npm pages link to the docs site.
- a3f3a08: Fix: `normalizeForm` turned the strings of a `list` field into `{ value, label }` objects, so a `list` written as JSON (`"options": ["One", "Two"]`) drew `[object Object]`. A list keeps its strings.
- 8036fe9: The strict form schema now accepts an object `select` in a fetch `projection` (`{ "value": "id", "label": "name" }`), as the types and the cookbook already did. Before, a model held to `form.strict.schema.json` could not write a dependent select.
- 30a857e: An `update` trigger with an empty string in its `state` (such as `{ value: "" }`) wrote the whole form's values into the property. It now writes the empty string.
- 9cc4fe2: Ship `CHEATSHEET.md`: a one-page list of every component, trigger action, event and operator, for people and models that write form definitions. It is also exported as `@preforms/ts/CHEATSHEET.md`.

## 1.0.0

### Major Changes

- 1.0.0: the public API is stable. From here on, breaking changes need a new major version. The `0.x` releases changed names and shapes freely; the migration notes for the last of those are in `docs/migrating-to-0.2.md` and in the `0.2.0`, `0.3.0` and earlier changelog entries below.

### Minor Changes

- ead1ef2: `OutputField.calculation` also takes a function, for forms built in the app: `calculation: (v) => v.price * v.qty`. It runs as the app's own code, outside the expression sandbox, and receives the whole form value. Strings work as before and remain the form to use in JSON. The new `OutputCalculation` type names both.
  
  Inside a `FieldArray` row, an output can name the row's own fields directly: `calculation: "Number(price) * Number(qty)"` with `for: ["price", "qty"]`. A function gets `{ row, index }` as its second argument. The `items[$index].price` and `price[$index]` forms keep working.

### Patch Changes

- b532ca5: `Title`'s default `className` is now just `preforms-form-title`. It used to append the heading level, so every heading also got a class named `1`, `2` and so on.

## 0.2.0

### Minor Changes

- 84267f5: `autocomplete` is no longer derived from the field's key, and the semantic fields set valid tokens.
  
  - Breaking: a field without `autocomplete` used to get its `name` or `key` as the attribute (`autocomplete="password"`, `"age"`, `"volume"`). Those are not tokens the HTML spec defines, and axe flags them. The attribute is now omitted unless you set it, and `FormField.autocomplete` is optional.
  - `Email`, `Password` (`current-password`), `FirstName`, `MiddleName`, `LastName`, `FullName`, `Name`, `UserName`, `Telephone`, `PostalCode`, `City`, `State` and `Street` default to the matching autofill token. Pass `autocomplete` to override, for example `new-password` on a sign-up form.
- 6a0424e: A newer `FETCH` or `validateAsync` request from the same trigger now cancels the one still in flight, so a slow old response can no longer overwrite a newer one.
  
  - `TriggerContext.fetch` takes an optional sixth argument, `key`, naming the trigger that made the request. A custom `TriggerContext` can ignore it (no cancellation then).
- b5cd417: Add a `Captcha` that holds back submit until a bot check has passed, with the check service pluggable.
  
  - `new Captcha({ provider: "turnstile", siteKey })` in `@preforms/ts` (component `captcha`). The widget's token becomes the field's value, so it travels in the submitted data under `captcha` (or your `key`). The field is always required. A form built on a server picks the service by name.
  - `CaptchaProvider`, in the new `@preforms/angular/captcha` entry point, is the contract for a service: it loads its own script, draws a widget, and reports a token, an expiry or an error. `providePreformsCaptcha({ name: provider })` registers providers by name and turns the field on; `loadScript` is exported to write your own provider.
  - `turnstile()` is the first adapter. Its script loads when the first captcha field renders, and only an app that imports it pays for it.
  - Tokens are single-use: the widget resets after every submit that goes out and after a form reset, and the value is cleared when a token expires. A missing provider or a blocked script shows a visible message.
  - The token proves nothing alone. Your server must verify it with the service and your secret key.
- 86e014f: A trigger condition `{ operator, value }` takes an optional `field` (a key or dotted path) to test another field instead of the value that fired the trigger, so a form written as JSON no longer needs a function for that. `value` is optional for `empty` and `notEmpty`.
  
  `validateForm` gains the `json` option, which reports any function left in a form (`function-value`), and reports a condition `field` that matches no key (`unknown-condition-field`).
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
- 0db6256: Add an `ErrorSummary` field, so a form definition (for example one built on a server) can turn the error summary on and choose where it sits.
  
  - `new ErrorSummary("title")` or `new ErrorSummary({ title })` in `@preforms/ts` (component `"error-summary"`, so it is plain JSON too). It renders nothing until a submit fails, then shows the same alert box as `<preforms errorSummary>` and takes focus.
  - Native and Material renderers (`ErrorSummaryComponent` and `MatErrorSummaryComponent`). Material draws it with the `--mat-sys-*` colors.
  - The `errorSummary` input is now shorthand: it adds an `ErrorSummary` field at the top of the form (unless the fields already hold one). `<preforms>` no longer draws a box itself, so a custom renderer set must include the field (both `NATIVE_FORM_ELEMENTS` and `MATERIAL_FORM_ELEMENTS` do).
  - `<preforms>` now builds its form in `ngOnInit`, once, from all the inputs bound together, instead of on each of `fields` and `schema` as they are set. Later changes still rebuild it.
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
- 46b418b: `FormGrid` takes `alignControls: true`, which lines up label, description, control and hint across the cells of each grid row, so a button, an output and a labelled input share one control line. With it `rows` is ignored and `gap` sets the column gap only; vertical spacing comes from the fields (set `--preforms-gap` to change it). Off by default. Dialogs inside an aligned `FormRow` or `FormGrid` no longer take a cell's control line.
- f37a601: Make a form survive `JSON.stringify`: pattern rules now serialize as their regular expression source, and the renderer accepts them.
  
  - `FormField.toJSON()` writes each `pattern` rule as a string (a `RegExp` used to become `{}`, losing the rule). Flags are not kept.
  - Fix: a field given as plain data with a string `pattern` rule, which is what every form sent as JSON has, threw `pattern.rule.test is not a function` in the renderer. A string rule is now turned into a `RegExp` once.
- 7aec68d: Ship a JSON Schema for the form definition, at `@preforms/ts/form.schema.json` (also `schema/form.schema.json` in the package).
  
  It checks a form sent as data: the form properties, every field property, options, patterns, icons, aggregates and each trigger action's required properties. Unknown properties on a field are allowed so custom fields keep working. Give regular expressions as strings; a `RegExp` object does not survive `JSON.stringify`.
- 753da99: `fromJsonSchema()` takes a second argument, `{ fields }`, to add settings a schema cannot say to a generated field, keyed by dotted path: a label, a hint, or a cross-field `validate` trigger. A key that matches no field is reported in `warnings`.
  
  `FormSchemaConfig.fields` is now typed `FormElement[]` (it was `FormField[]`, which rejected groups, arrays and buttons). `ValueControlConfig` and `CaptchaConfig` no longer require a `component`.
- 5d2e110: Add `fromJsonSchema()`, which builds form fields from a basic JSON Schema.
  
  It returns `{ fields, warnings }`. It maps strings (with `format`, length limits and `pattern`), numbers and integers, booleans, enums, arrays of enum values, nested objects and arrays of objects, plus `required`, `title`, `description`, `default` and `readOnly`. Anything it cannot map, such as `$ref`, `allOf` or `anyOf`, is skipped and listed in `warnings` with its path.
- ba7febc: Add `Money`, an amount of money (native renderer). The value is a plain decimal string (`"1234.50"`, or `""` when empty), never a float, so it cannot round. The box shows it grouped and padded (`1,234.50`) when not focused, plain digits while editing, with the currency symbol on the side the locale puts it. Options: `currency` (ISO 4217, default `USD`) and `locale` (default: the browser's).
  
  More decimals than the currency has (2 for USD, 0 for JPY, 3 for KWD) is an error, shown as typed rather than rounded; `min` and `max` apply to the amount. The value has no currency: use a `Currency` select beside it when the user chooses one.
  
  New in `@preforms/ts`: `parseMoney`, `formatMoney`, `plainMoney`, `moneySymbol`, `currencyDecimals`, `decimalSeparator`. There is no Material renderer yet.
- 86e014f: Add `normalizeForm(json)`, which fills in what the class constructors would for a form written as plain JSON: `kind`, `className`, `id`, `name`, `label`, `autocomplete` (email and tel inputs), `{ value, label }` for string and number options, and the checkboxes of a `checkbox-group` given only `options`.
  
  `<preforms>` now runs it on `fields` and `schema`, so server-built or model-written JSON renders like a class-built form with no extra step. Plain field objects are copied rather than used as they are; fields built from classes are passed through unchanged.
- ab80948: Add `Otp`, a one-time code or PIN with one box per character (native renderer). The form sees one string (`"482913"`, or `""` when empty). Typing moves to the next box, Backspace on an empty box goes back, the arrow keys move between boxes, and a pasted or auto-filled code is spread over them. The first box asks the browser to offer an SMS code (`autocomplete="one-time-code"`).
  
  Options: `length` (default 6), `numeric` (digits only, default `true`) and `masked` (hide the characters, for a PIN). A code shorter than `length` is invalid, with the message "must be 6 digits". There is no auto-submit on the last character and no Material renderer yet.
- 71b39c1: Add `Phone`, a phone number with a country picker (native renderer). The form sees one E.164 string, `"+35799123456"`, or `""` when no digits are entered, so `required`, triggers and submission work on a single value. Options: `defaultCountry` (an ISO code, default `US`, or the first of `countries`) and `countries` (limits the picker).
  
  The built-in rule checks E.164 shape (a plus, a first digit that is not 0, 7 to 15 digits), not each country's numbering plan; add a `pattern` for a stricter rule. An existing value is split back into country and number by the longest matching dial code; a shared code (+1, +7) goes to `defaultCountry` if it has it, else to the US or Russia.
  
  New in `@preforms/ts`: `PHONE_COUNTRIES`, `composePhone`, `parsePhone`, `isE164`, and `data/dial-codes.json` for the 192 countries in the country list. There is no Material renderer yet.
- 80b025f: Add `Rating`, a star rating (native renderer). It is built on real radio buttons, so arrow keys, screen readers and form semantics are the browser's own. The value is a whole number from 1 to `max` (default 5), or `null` for no rating, so `required` means "pick a star". Clicking the chosen star again clears it.
  
  The native slider (`type: "range"`) now gets its `min`, `max` and `step` (the browser's 0 to 100 was used before, whatever the field said), holds a number instead of a string, and shows its current value beside it. Colour pickers (`type: "color"`) are covered by specs and need no change. There is no Material rating yet.
- fba6d4a: **Breaking:** inside a `FormRow` a field's `className` is no longer copied to the cell around it, so one class no longer styles two elements. The cell keeps `.preforms-row-item` and gets `data-preforms-field="<field id>"`, so target it with CSS, for example `.preforms-row-item[data-preforms-field="price"] { min-width: 10rem; }`.
  
  A native `Fieldset` with `className: "preforms-card"` draws its legend inside the box as a header band. The radio group's fieldset now has the class `preforms-radio-group`.
  
  New `providePreformsSvgIcons({ name: [pathData] })` draws named line icons as inline SVG (and any other name as text), with `SvgIconView`, `PREFORMS_SVG_ICONS` and `PreformsSvgIcons`.
  
  Native defaults for cards and choice rows, all token-driven: a `preforms-card` fieldset is a card with a header band (`--preforms-card-header`, `--preforms-card-header-pad`, `--preforms-card-body-pad`); each radio and checkbox option is a flex row with its description on the far side, and `--preforms-choice-pad` and `--preforms-choice-checked` turn on padding and a checked highlight. Native textareas are now full width. `icons` moved to the base element class, so any element can carry it.
- dd479bf: Add `chips` to `Select`. With `multiple`, each chosen value shows as a removable chip (native and Material), with a "Remove X" label on each button. Readonly and disabled fields show the chips without remove buttons, and a value that matches no option still shows as itself. `chips` is a plain boolean, so it works in server-built forms.
  
  Fix: the native `multiple` select did not highlight its initial value. Its options were declared outside the `<select>`, where the multiple accessor cannot find them, and were bound with `value` instead of `ngValue`. Single selects are unchanged.
- 86e014f: Add a strict JSON Schema for structured output, at `@preforms/ts/form.strict.schema.json`: closed objects, one definition per built-in component and one trigger shape per action. The new `@preforms/ts/json-schema` entry exports it as `FORM_JSON_SCHEMA` with the matching `Form`, `FormElementJson` and `FormTriggerJson` types. It leaves out custom components, `external` fields and the open maps `data`, `style`, `meta` and `errors`.
- 35e6566: Add a `preforms validate <file...>` command that checks forms written as JSON, with `--json` output, `--component` for custom components, and exit code 1 when a file has an error: `npx @preforms/ts validate form.json`.
- 951e59c: Add `validateForm(form, options?)`, which checks a form definition (class-built or parsed JSON) and returns a list of `{ path, code, severity, message, fix }`, empty when there is nothing to report.
  
  It finds mistakes the renderer otherwise ignores quietly: an unknown `component`, a keyed field with no `id`, duplicate ids and keys (per scope: the form, each group, each array row), a trigger `target` or `source` that no field has, a `{name}` placeholder in a trigger URL that matches no field key, a `fetch`, `validateAsync` or `load` trigger that sets `target` (those change the field that owns the trigger and ignore it), and a choice field with no options and nothing to fill them. Pass `components` to allow your own field types. `BUILT_IN_COMPONENTS` lists the names the shipped renderers draw.
- 0bc17d0: Add `ValueControl` and `providePreformsValueControls()` so a component written to the Signal Forms control contract works as a Preforms field.
  
  - `new ValueControl({ key, control: "star-rating" })` in `@preforms/ts` (component `value-control`). The control is a registered name, so a form built on a server can use it.
  - `providePreformsValueControls({ "star-rating": StarRating })`, in the new `@preforms/angular/value-control` entry point, registers components by name. The form value is bound two-way to the component's `value` model, and `disabled`, `readonly`, `errors`, `invalid`, `touched`, `required` and `name` are filled in for each input the component declares.
  - The contract is matched by shape; nothing imports the experimental `@angular/forms/signals`.

### Patch Changes

- 415ec66: Add a native `date-range` field component. It is a fieldset labelled with the field's label, with the two child date inputs side by side (stacked when narrow), and the hint under it. The end-after-start message shows on the end date. `NATIVE_FORM_ELEMENTS` and `provideNativeForms()` include it.
  
  Type fix in `@preforms/ts`: `DateRangeValue` is now `{ start?: string; end?: string }`. The fields hold `"YYYY-MM-DD"` strings, as a date input gives, and the type said `Date`. Code that passed `Date` objects as the initial value should pass strings.
- f359a56: Fix the TypeScript types for CommonJS consumers.
  
  - The package shipped a CJS build but only `.d.ts` files, which TypeScript reads as ESM, so `require("@preforms/ts")` under `node16` or `nodenext` got the wrong module type. Each entry point now ships `.d.cts` next to `.d.ts`, and `exports` points `import` and `require` at their own types.
  - The build runs with `--clean`, so stale declaration files no longer end up in the tarball.

## 0.1.2

### Fixed
- Option groups passed through a field constructor were rebuilt as a `FormFieldOption`
  labelled "[object Object]". The `FormField` constructor and `normalizeOptions` now keep
  `FormFieldOptionGroup` instances and convert plain `{ label, options }` objects
  (for example from JSON).

### Changed (types)
- `FormField.options` is now `(FormFieldOption | FormFieldOptionGroup)[]`. Narrow with
  `isOptionGroup` before reading `.value`.

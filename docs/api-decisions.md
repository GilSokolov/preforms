# API decisions

Why the public names and shapes look the way they do. Read this before renaming something or
adding a property that looks like an existing one. The step-by-step history is in
[migrating-to-0.2.md](migrating-to-0.2.md); this page keeps the reasons.

Decided 2026-11-25, before 1.0, while a rename was still cheap.

## Naming rules

| Thing | Rule | Example |
|---|---|---|
| Field class | Bare name. It keeps `Field` only if the bare name would shadow a global or a common import: the seven that do are `Number`, `Text`, `Date`, `File` and `Image` (browser globals) and `Input` and `Output` (Angular decorators). | `Phone`, `Otp`; `InputField`, `FileField` |
| Field config | Follows its class. | `PhoneConfig`; `InputFieldConfig` |
| Base types | Keep the `Form` or `Field` prefix. | `FormField`, `FormFieldConfig` |
| `component` string | The kebab-cased class name for leaf fields. Containers keep the `form-` prefix (`form-row`, `form-grid`, `form-actions`, `form-image`). `array`, `group` and `wrapper` mirror the field's `kind`. | `caption`, `divider`, `title` |
| Element selector | `preforms-` plus the component string; `preforms-mat-` for Material. | `preforms-caption`, `preforms-mat-input` |
| Angular component class | `<Pascal(component)>Component`; Material adds a `Mat` prefix, so native and Material never share a name. A component with no `Mat` twin (`OtpComponent`, `MoneyComponent`) means Material does not draw that field yet; [field-matrix.md](field-matrix.md) lists the gaps. | `OtpComponent`, `MatInputComponent` |
| Provider | The name contains `Preforms` or `Forms`. | `providePreformsFetchPolicy`, `provideNativeForms` |
| Library-wide names | `Preforms*`, never `DynamicForm*`. | `PreformsElement`, `PREFORMS_FETCHER` |
| JSON strings (`do`, `on`, `component`) | camelCase for action and event names, kebab-case for component names, `kind` values as is. Never snake_case. | `validateAsync`, `becomeDirty`; `form-row` |
| CSS class | Always `preforms-` plus a name. Never a bare class: it collides with the host app's CSS. | `preforms-wrapper`, `preforms-form-row` |
| Injection token | `PREFORMS_` plus a name. | `PREFORMS_FETCH_POLICY` |
| Angular service | `Form*` for form-level services, `Preforms*` for generic ones. | `FormService`, `PreformsEventService` |
| Source file | `<class-name>.field.ts`, kebab-case, matching the class. | `first-name.field.ts` |
| Angular source file | `<component>.component.ts`, the component string. | `date-range.component.ts` |
| Angular service, token and helper files | Kebab-case. A service lives in `<class-name>.service.ts`, a token file ends in `.token.ts`, and helpers have no `.util` suffix. | `form-state.service.ts`, `field-icon.token.ts` |
| Directive selector | Attribute, camelCase, `preforms` prefix. | `preformsFocused` |

Why these:

- **Angular components keep the `Component` suffix** even though the Angular CLI now generates
  names without it. `@preforms/angular` imports the `@preforms/ts` classes of the same name, so
  `Otp`, `Phone`, `Link` and `Dialog` would collide in every file that uses both.
- **The `component` string is the one source of truth** for an Angular element's class, selector
  and file name (decided 2026-11-26). The `Field` and `Form` infixes added nothing, and the old
  names drifted (`NumberInputComponent` for `number`, `ErrorSummaryFieldComponent` for
  `error-summary`). The helper that draws the error list is `ErrorSummaryPanelComponent`, and
  the group renderer helper is `PreformsFieldGroupComponent` (`<preforms-field-group>`), so the
  `error-summary` and `group` elements could take the plain names.
- **`Title`, `List` and the other bare layout names stay bare** while `FormRow`, `FormGrid`,
  `FormActions` and `FormImage` keep `Form`. Dropping it from `Actions` would clash with NgRx
  `Actions` and `Image` with the browser global, and a partial drop would be less consistent.
- **`FormFieldIcon` was not renamed** to `FieldIcon`: `@preforms/angular` already has a
  `FieldIcon` class.
- **`component` strings are wire format.** Forms are data from a server, so they are stored as
  JSON. The old strings (`form-description`, `form-divider`, `form-spacer`, `form-title`,
  `form-list`, `form-link`) still resolve through `COMPONENT_ALIASES` and `canonicalComponent`
  (`@preforms/ts`), and `validateForm` accepts them. Never rename one without adding an alias.
- **Providers** that already said `Forms` (`provideNativeForms`, `provideMaterialForms`,
  `provideFormTranslation`) kept their names; the six bare ones got a `Preforms` prefix
  (`providePreformsFetchPolicy`, `providePreformsHttpFetcher`, `providePreformsLoadAdapter`,
  `providePreformsValidationMessages`, `providePreformsCaptcha`, `providePreformsValueControls`).

- **Old wire strings keep working.** `validate_async`, `open_dialog`, `close_dialog`, `become_dirty` and
  `become_pristine` still run and validate, through `ACTION_ALIASES` and `EVENT_ALIASES`
  (`trigger-aliases.ts`). `request:submit` and `custom:` keep their colon: it is a namespace, not a word
  separator. As with component strings, never rename one without an alias.
- **`FormService`, `FormStateService`, `FormValidationService`, `FormFactoryService` and
  `FieldActionService` kept their names**; only the generic `EventService`, `LoaderService` and
  `LoadAdapterRegistry` were prefixed, because those would clash with names in an application.

## `description`, `hint` and `patternMessage`

The three look similar and are not.

- **`description`** introduces the field: above the control, under the label. It is static,
  `fromJsonSchema` maps a JSON Schema `description` onto it, and `FieldOption` has one too.
  Both renderers draw it and list it in `aria-describedby`.
- **`hint`** is short guidance below the control (`mat-hint` in Material).
- **`patternMessage`** is the error message for a failed `pattern` rule that has no message of
  its own.

History, because the reason was lost once already: the original JSDoc said `hint` was a
"dynamic hint or validation message" that triggers update at runtime. Nothing in the library
ever wrote `hint` at runtime, and the only coupling was `pattern` falling back to `hint` as its
error text, so help such as "At least 8 characters" appeared as the failure message. That
fallback was removed and `patternMessage` added. Both `description` and `hint` were kept: merging
would drop the JSON Schema mapping and the above/below distinction, and Material already
depended on `hint`.

Until the change, the Material renderer drew only `hint` (and `description` only in `Details`),
so a `description` silently disappeared under Material. Every Material field now draws it.

## `submitted` and `submittedData`

Decided 2026-11-26: keep both outputs of `<preforms>`, with these names.

- **`submitted`** emits `PreformsSubmitEvent<T>`: the values plus metadata such as which button
  was pressed. Use it when the handler needs to know how the form was submitted.
- **`submittedData`** emits only the values as `T`, with the pressed button's data merged in. Use
  it for the common `(submittedData)="save($event)"` case.

They look like duplicates but carry different amounts of information, so they are not merged
the way `description` and `hint` could have been. The signals migration (ROADMAP SIG-3) keeps
public names, so neither is renamed there.

## Lint

`packages/angular/eslint-rules` enforces the table above, and `pnpm lint` runs it in CI:

- `preforms/element-naming` derives class, selector and file name from the `@PreformsElement` component
  string.
- `preforms/prefixed-css-classes` rejects a bare class in an inline template, `styles` or `host`.
  `mat-*`, `mdc-*`, `cdk-*` and `ng-*` are allowed.
- `preforms/file-naming` requires kebab-case file names, `<class-name>.service.ts` for services, `.token.ts`
  for token files and no `.util.ts` suffix.
- `@angular-eslint/component-selector` and `directive-selector` require the `preforms` prefix. Three
  selectors opt out with a comment: `<preforms>`, the `preforms[formControl]` value accessor, and the
  native `input[formControl]` aria directive.

## Icons

Decided 2026-11-26.

- **Icons sit beside the control, on a `side`.** A field's `icons` (`left` or `right`) are drawn by
  `ControlIconsComponent`. Two other designs were tried and dropped: a `slot` that routed every
  text through an icon component, and an inline `{icon:name}` in text. What stayed beside text is
  plain icons only: an icon with `slot: "label" | "title" | "hint" | "description"`, drawn by the
  `preformsIconSlot` attribute on the element that holds the text.
- **Logic and look are separate.** `ControlIconsComponent` decides visibility and runs the action;
  `IconView` only draws. A view gets `name`, `title`, `interactive`, `command` and `commandFor`, never
  the field or control, so the host app can pick `<mat-icon>` or anything else without being able to touch
  form state. The library handles the click, so the view adds no handler.

## Still open

- The enums (`FieldEventType`, `FormEventType`, `TriggerAction`, `TitleLevel`, `ComparisonOperator`) and the
  string unions (`FieldKind`, `FormMethod`, `FetchMode`) are mixed. Harmless in JSON; settle on one style if it
  ever matters.
- `docs/api-surface.md` is generated; regenerate it after any export change.

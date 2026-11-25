# API decisions

Why the public names and shapes look the way they do. Read this before renaming something or
adding a property that looks like an existing one. The step-by-step history is in
[migrating-to-0.2.md](migrating-to-0.2.md); this page keeps the reasons.

Decided 2026-11-25, before 1.0, while a rename was still cheap.

## Naming rules

| Thing | Rule | Example |
|---|---|---|
| Field class | Bare name. It keeps `Field` only if the bare name would shadow a global or a common import. | `Phone`, `Otp`; `InputField`, `FileField` |
| Field config | Follows its class. | `PhoneConfig`; `InputFieldConfig` |
| Base types | Keep the `Form` or `Field` prefix. | `FormField`, `FormFieldConfig` |
| `component` string | The kebab-cased class name for leaf fields. Containers keep the `form-` prefix (`form-row`, `form-grid`, `form-actions`, `form-image`). `array`, `group` and `wrapper` mirror the field's `kind`. | `caption`, `divider`, `title` |
| Element selector | `preforms-` plus the component string; `preforms-mat-` for Material. | `preforms-caption`, `preforms-mat-input` |
| Angular component class | `<Name>FieldComponent` or `Form<Name>Component`. Keeps the `Component` suffix. | `OtpFieldComponent` |
| Provider | The name contains `Preforms` or `Forms`. | `providePreformsFetchPolicy`, `provideNativeForms` |
| Library-wide names | `Preforms*`, never `DynamicForm*`. | `PreformsElement`, `PREFORMS_FETCHER` |
| Source file | `<class-name>.field.ts`, kebab-case, matching the class. | `first-name.field.ts` |

Why these:

- **Angular components keep the `Component` suffix** even though the Angular CLI now generates
  names without it. `@preforms/angular` imports the `@preforms/ts` classes of the same name, so
  `Otp`, `Phone`, `Link` and `Dialog` would collide in every file that uses both.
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

## Still open

- `DefaultFieldComponent` (`material/fields/default-field.component.ts`) is not registered or
  imported anywhere. It looks like dead code; delete it or wire it up.
- `FieldUIState` (`core/interfaces/ui-config.ts`) still has `description` and `hint` but no
  `patternMessage`.
- `docs/api-surface.md` is generated; regenerate it after any export change.

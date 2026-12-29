# Public API surface

Audit of every export of the published entry points (roadmap **API-1**), measured on
2026-11-19 with the TypeScript compiler API against the source of each entry point.
It is the input for the API-2 to API-4 decisions and the 1.0.0 API freeze.

**Tiers are a proposal, not a decision.**

- **Public**: what an application imports to build forms. Stable from 1.0.0.
- **Extension**: for people writing custom fields, custom renderers or another framework
  binding. Public, but advanced; documented as such.
- **Internal candidate**: exported only because a barrel file uses `export *`, or an
  implementation detail with no use outside the library. Proposed to stop exporting (or tag
  `@internal`) before 1.0.0. Removing an export is a breaking change, so after 1.0.0 it is
  a major version.

## Summary

| Entry point | Exports | Public | Extension | Internal candidate | With TSDoc |
|---|---:|---:|---:|---:|---:|
| `@preforms/ts` | 166 | 140 | 13 | 13 | 110 (66%) |
| `@preforms/ts/external` | 2 | 2 | 0 | 0 | 1 (50%) |
| `@preforms/angular/core` | 71 | 20 | 24 | 27 | 9 (13%) |
| `@preforms/angular/native` | 16 | 16 | 0 | 0 | 1 (6%) |
| `@preforms/angular/material` | 18 | 18 | 0 | 0 | 0 (0%) |

The subpaths `@preforms/ts/fields`, `/buttons` and `/layout` are strict subsets of the root
entry (51, 4 and 19 exports, none missing from the root), so they are not listed again.
No export carries an `@internal` tag today.

## Findings

1. **Native and Material class names no longer collide.** Material classes carry a `Mat` prefix (`MatInputComponent`, `MatSelectComponent`, ...), so an app can import from both entry points without aliases. The `preforms/element-naming` lint rule keeps class, selector and file name tied to the `component` string.
2. **Value exports referenced nowhere** (not in the library, README, docs or example app): `isOptionGroupConfig`, `isArrayField`, `compile`, `EXTERNAL_FORM_ELEMENTS`, `PREFORMS_ELEMENTS`, `FETCH_SCHEMES`, `computeAggregate`, `formatAggregateErrorMessage`, `hasDuplicates`, `operatorLabels`, `buildUniqueByErrorMessage`, `uniqueByValidator`.
   `PREFORMS_ELEMENTS` is an unused injection token (loading goes through the registry),
   so it is the clearest removal. The aggregate and array validator helpers are used only
   inside their own files.
3. **Field models with no references anywhere**: `Autocomplete`, `FileField`, `Toggle`,
   `Meter`. They are real public fields, but nothing in the docs or example app uses them.
   FIELD-1 (the field matrix) should say which renderer supports each.
4. **TSDoc is thin where applications look first.** `@preforms/angular/core` has 13% of its
   exports documented, native 6%, Material 0%, against 66 to 100% for `@preforms/ts`. This
   gates DOCS-1 (generated API reference) and AIDOC-4 (runnable examples).
5. **`@preforms/angular/core` exports wiring that `<preforms>` already provides.**
   `ADVANCED_ELEMENTS` and `DECORATIVE_FORM_ELEMENTS` are added by `preformsProviders()`, so an
   app never lists them. `EXTERNAL_FORM_ELEMENTS` is not added by `<preforms>`, so it is the one
   element set an app would list itself, but nothing in this repository does: check that the
   iframe field works from the docs before 1.0.0.
6. **Internal services are not exported, but their providers are.** `FormStateService`,
   `FormFactoryService`, `PreformsLoaderService` and `PreformsLoadAdapterRegistry` stay private (good), while
   `preformsProviders()` and `FormHost` leak the wiring. API-2 (`provideNativeForms()`) is the
   natural point to close that.

## `@preforms/ts`

Root entry. Re-exports `fields`, `buttons`, `layout` and everything else except `external`.

| Group | Tier | Exports |
|---|---|---|
| `buttons` | Public | `CloseDialog`, `Confirm`, `Reset`, `Submit` |
| `core` | Public | `ComparisonOperator`, `fetchOptions`, `hideWhen` |
| `core` | Extension | `TriggerEngine` |
| `core/events` | Public | `FieldEventData`&nbsp;<sub>type</sub>, `FieldEventType`, `FormEventData`&nbsp;<sub>type</sub>, `RequestDataEvent`&nbsp;<sub>type</sub>, `FormEventType` |
| `core/interfaces` | Public | `Aggregate`, `ArrayAggregate`&nbsp;<sub>type</sub>, `ArrayAggregateOperator`&nbsp;<sub>type</sub>, `BaseArrayAggregate`&nbsp;<sub>type</sub>, `AbstractFormElementConfig`&nbsp;<sub>type</sub>, `CrossFieldValidation`&nbsp;<sub>type</sub>, `FieldArrayConfig`&nbsp;<sub>type</sub>, `FieldErrors`&nbsp;<sub>type</sub>, `FieldGroupConfig`&nbsp;<sub>type</sub>, `ButtonIcon`&nbsp;<sub>type</sub>, `FormFieldIcon`&nbsp;<sub>type</sub>, `FieldKind`&nbsp;<sub>type</sub>, `FormElement`&nbsp;<sub>type</sub>, `FormElementConfig`&nbsp;<sub>type</sub>, `FormFieldConfig`&nbsp;<sub>type</sub>, `FieldOptionConfig`&nbsp;<sub>type</sub>, `FieldOptionGroupConfig`&nbsp;<sub>type</sub>, `FieldOptionsInput`&nbsp;<sub>type</sub>, `PatternInput`&nbsp;<sub>type</sub>, `PatternRule`&nbsp;<sub>type</sub>, `BaseTrigger`&nbsp;<sub>type</sub>, `ConditionContext`&nbsp;<sub>type</sub>, `ConditionValue`&nbsp;<sub>type</sub>, `DialogTrigger`&nbsp;<sub>type</sub>, `FetchMode`&nbsp;<sub>type</sub>, `FetchProjection`&nbsp;<sub>type</sub>, `FetchTrigger`&nbsp;<sub>type</sub>, `FieldState`&nbsp;<sub>type</sub>, `FieldTrigger`&nbsp;<sub>type</sub>, `LoadTrigger`&nbsp;<sub>type</sub>, `LoadTriggerBase`&nbsp;<sub>type</sub>, `LocalLoadTrigger`&nbsp;<sub>type</sub>, `NetworkLoadTrigger`&nbsp;<sub>type</sub>, `OneOrMany`&nbsp;<sub>type</sub>, `ResetTrigger`&nbsp;<sub>type</sub>, `SubmitTrigger`&nbsp;<sub>type</sub>, `ToggleProps`&nbsp;<sub>type</sub>, `ToggleTrigger`&nbsp;<sub>type</sub>, `TriggerAction`, `TriggerEvent`&nbsp;<sub>type</sub>, `UpdateTrigger`&nbsp;<sub>type</sub>, `ValidateAsyncTrigger`&nbsp;<sub>type</sub>, `ValidateTrigger`&nbsp;<sub>type</sub>, `FieldWrapperConfig`&nbsp;<sub>type</sub> |
| `core/interfaces` | Extension | `TriggerContext`&nbsp;<sub>type</sub> |
| `core/models` | Public | `AbstractFormElement`, `FieldArray`, `FieldButton`, `FieldButtonConfig`&nbsp;<sub>type</sub>, `FieldDecorative`, `FieldExternal`, `FieldExternalConfig`&nbsp;<sub>type</sub>, `FieldGroup`, `FieldOptionGroup`, `FieldOption`, `FieldWrapper`, `FormField` |
| `fields` | Public | `Meter`, `MeterConfig`&nbsp;<sub>type</sub>, `OutputField`, `OutputFieldConfig`&nbsp;<sub>type</sub> |
| `fields/inputs` | Public | `Autocomplete`, `AutocompleteConfig`&nbsp;<sub>type</sub>, `AutocompleteValue`&nbsp;<sub>type</sub>, `CheckboxGroup`, `CheckboxGroupConfig`&nbsp;<sub>type</sub>, `Checkbox`, `DateRange`, `DateRangeConfig`&nbsp;<sub>type</sub>, `DateRangeValue`&nbsp;<sub>type</sub>, `DateField`, `FileField`, `FileFieldConfig`&nbsp;<sub>type</sub>, `Coordinates`&nbsp;<sub>type</sub>, `ImageField`, `ImageFieldConfig`&nbsp;<sub>type</sub>, `InputField`, `InputFieldConfig`&nbsp;<sub>type</sub>, `FixedTypeInputConfig`&nbsp;<sub>type</sub>, `NumberField`, `Radio`, `RadioConfig`&nbsp;<sub>type</sub>, `Select`, `TextField`, `TextFieldConfig`&nbsp;<sub>type</sub>, `Textarea`, `Toggle` |
| `fields/semantic` | Public | `Address`, `AddressValue`&nbsp;<sub>type</sub>, `City`, `Country`, `Currency`, `CurrencyConfig`&nbsp;<sub>type</sub>, `CurrencyOption`&nbsp;<sub>type</sub>, `DateOfBirth`, `Description`, `Email`, `FirstName`, `FullName`, `Gender`, `LastName`, `MiddleName`, `Name`, `Password`, `Telephone`, `PostalCode`, `State`, `Street`, `Timezone`, `UserName` |
| `layout` | Public | `Details`, `Dialog`, `DialogConfig`&nbsp;<sub>type</sub>, `Divider`, `Fieldset`, `Caption`, `FormGrid`, `FormGridConfig`&nbsp;<sub>type</sub>, `FormImage`, `FormImageConfig`&nbsp;<sub>type</sub>, `ListConfig`&nbsp;<sub>type</sub>, `List`, `ListItem`, `ListItemConfig`&nbsp;<sub>type</sub>, `ListGroup`&nbsp;<sub>type</sub>, `ListRow`&nbsp;<sub>type</sub>, `ListEntry`&nbsp;<sub>type</sub>, `FormRow`, `FormRowConfig`&nbsp;<sub>type</sub>, `Spacer`, `TitleLevel`, `Title`, `Link`, `LinkConfig`&nbsp;<sub>type</sub> |
| `schema` | Public | `FormEnctype`&nbsp;<sub>type</sub>, `FormMethod`&nbsp;<sub>type</sub>, `FormSchema`, `FormSchemaConfig`&nbsp;<sub>type</sub> |
| `utils` | Extension | `evaluateComparison`, `fetchProjection`, `flattenOptions`, `isOptionGroup`, `normalizeOptions`, `instantiateArrayRow`, `reindexArrayRow`, `resolveFieldId`, `shouldTrigger`, `SchemaNode`&nbsp;<sub>type</sub>, `transform` |
| `utils` | Internal candidate | `getValue`, `isOptionGroupConfig`, `isOptionObject`, `normalizeOption`, `isArrayField`, `isEmpty`, `toTitleCase`, `ArrayNode`&nbsp;<sub>type</sub>, `compile`, `ComputedNode`&nbsp;<sub>type</sub>, `LiteralNode`&nbsp;<sub>type</sub>, `ObjectNode`&nbsp;<sub>type</sub>, `ValueNode`&nbsp;<sub>type</sub> |

## `@preforms/ts/external`

Opt-in iframe field (not part of the root entry).

| Group | Tier | Exports |
|---|---|---|
| `external` | Public | `Iframe`, `IframeConfig`&nbsp;<sub>type</sub> |

## `@preforms/angular/core`

The `<preforms>` component, providers, tokens, decorators and renderer-agnostic building blocks.

| Group | Tier | Exports |
|---|---|---|
| `core` | Public | `Preforms` |
| `core` | Extension | `PreformsFieldComponent` |
| `core` | Internal candidate | `FormHost` |
| `core/decorators` | Extension | `PreformsElement`, `FormEvent`, `FieldEvent`, `FieldEventOptions`&nbsp;<sub>type</sub> |
| `core/directives` | Extension | `AriaAttributesDirective` |
| `core/fields/advanced` | Extension | `ArrayComponent`, `FormGridComponent`, `GroupComponent`, `FormRowComponent`, `WrapperComponent` |
| `core/fields/advanced` | Internal candidate | `ADVANCED_ELEMENTS` |
| `core/fields/base` | Extension | `AutocompleteChoice`&nbsp;<sub>type</sub>, `AutocompleteFieldBase`, `BaseFieldComponent`, `MULTI_AUTOCOMPLETE_STYLES`, `PreformsFieldGroupComponent` |
| `core/icons` | Public | `IconView`, `ControlIconsComponent`, `IconSlotComponent`, `SvgIconView`, `PREFORMS_SVG_ICONS`, `PreformsSvgIcons`&nbsp;<sub>type</sub>, `providePreformsSvgIcons` |
| `core/fields/decorative` | Extension | `CaptionComponent`, `LinkComponent` |
| `core/fields/decorative` | Internal candidate | `DECORATIVE_FORM_ELEMENTS` |
| `core/fields/external` | Public | `EXTERNAL_FORM_ELEMENTS` |
| `core/fields/external` | Extension | `IframeComponent` |
| `core/models` | Public | `PreformsFieldLoader`&nbsp;<sub>type</sub>, `PreformsField`&nbsp;<sub>type</sub>, `LoadAdapter`&nbsp;<sub>type</sub>, `PreformsSubmitEvent`&nbsp;<sub>type</sub> |
| `core/models` | Extension | `PreformsElementConfig`&nbsp;<sub>type</sub>, `ResolvedPreformsField`&nbsp;<sub>type</sub> |
| `core/providers` | Public | `providePreformsFetchPolicy`, `providePreformsHttpFetcher`, `providePreformsLazyFields`, `providePreformsLoadAdapter`, `providePreformsFieldActions`, `providePreformsFetcher`, `providePreformsDebug` |
| `core/providers` | Internal candidate | `preformsProviders` |
| `core/services` | Extension | `PreformsEventService`, `FieldActionContext`&nbsp;<sub>type</sub>, `FieldActionService`, `FormService`, `FormValidationService` |
| `core/tokens` | Public | `PREFORMS_FETCHER`, `PreformsFetcher`&nbsp;<sub>type</sub>, `PREFORMS_FIELD_ACTIONS`, `FieldActionHandler`&nbsp;<sub>type</sub>, `PREFORMS_ICON_VIEW` |
| `core/tokens` | Internal candidate | `PREFORMS_ELEMENTS`, `PREFORMS_FETCH_POLICY`, `PREFORMS_LAZY_FIELDS` |
| `core/utils` | Public | `evaluateExpression`, `ExpressionError`, `ExpressionOptions`&nbsp;<sub>type</sub>, `FetchPolicyOptions`&nbsp;<sub>type</sub> |
| `core/utils` | Internal candidate | `deepMerge`, `FETCH_SCHEMES`, `isFetchAllowed`, `WEBSOCKET_SCHEMES`, `safeEval`, `untilDestroyed` |
| `core/validators` | Internal candidate | `AggregateError`&nbsp;<sub>type</sub>, `ArrayAggregateValidationErrors`&nbsp;<sub>type</sub>, `arrayAggregateValidator`, `computeAggregate`, `formatAggregateErrorMessage`, `hasDuplicates`, `operatorLabels`, `operators`, `buildUniqueByErrorMessage`, `maxItemsValidator`, `minItemsValidator`, `requiredArrayValidator`, `uniqueByValidator`, `stepValidator` |

## `@preforms/angular/native`

Native HTML renderer components and `NATIVE_FORM_ELEMENTS`.

| Group | Tier | Exports |
|---|---|---|
| `native` | Public | `AutocompleteComponent`, `ButtonComponent`, `CheckboxComponent`, `CheckboxGroupComponent`, `DetailsComponent`, `DialogComponent`, `IconViewComponent`, `FieldsetComponent`, `FormFieldComponent`, `NATIVE_FORM_ELEMENTS`, `InputComponent`, `NumberComponent`, `OutputComponent`, `RadioComponent`, `SelectComponent`, `TextareaComponent`, `ToggleComponent` |

## `@preforms/angular/material`

Angular Material renderer components and `MATERIAL_FORM_ELEMENTS`.

| Group | Tier | Exports |
|---|---|---|
| `material` | Public | `MatAutocompleteComponent`, `MatButtonComponent`, `MatCheckboxComponent`, `MatCheckboxGroupComponent`, `MatDateRangeComponent`, `MatDatepickerComponent`, `MatDetailsComponent`, `MatDialogComponent`, `MatIconViewComponent`, `MatFieldsetComponent`, `MATERIAL_FORM_ELEMENTS`, `MatInputComponent`, `MatNumberComponent`, `MatRadioComponent`, `MatSelectComponent`, `MatTextareaComponent`, `MatToggleComponent` |

## Method and limits

- Exports and their kinds come from `getExportsOfModule` on each entry file, with aliases
  resolved to the declaring file. The script is not committed; re-run the same approach
  after changing a barrel file, or ask for it to be added under `scripts/`.
- "Referenced nowhere" means no whole-word match in package or example sources, the
  README files or `docs/`, spec files excluded. It is evidence, not proof: an
  application could use an export that this repository never does.
- The tier column is judgment about role, informed by that evidence. Treat it as the agenda
  for the API-2 to API-4 review, not as a finished list.

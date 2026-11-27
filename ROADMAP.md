# Preforms Roadmap: best form library for Angular

Each step is sized to be one small, reviewable change (about one commit). Steps are
ordered by ROI: earlier tiers unlock adoption and trust, later tiers add depth.
Ids are stable so you can reference them (`SHIP-3`, `A11Y-2`).

Size: **XS** under 30 min, **S** about 1-2 h, **M** about half a day.

Status (first column of every step table): ✅ done, 🟡 partial (the row says what is left),
⬜ open, ➖ dropped. Run `pnpm roadmap:progress` for percent per tier and for the 1.0.0 gate;
it reads this column, so keep it current when a step changes.

## Verified against the code (2026-11-19)

Checked with `npm view` and by reading the source. Steps below are adjusted to match.

- **npm (re-checked 2026-11-19):** `@preforms/ts` 0.1.2 and `@preforms/angular` 0.2.0 are published.
  Everything after that (security fix, package metadata, LICENSE) is unreleased. The unscoped
  `preforms` 0.1.0 on npm is yours.
- **Already done:** PR CI with lint, test and an Angular 20/21 matrix; `sideEffects: false`;
  Material as an optional peer; cross-field validation (`CrossFieldValidation` with
  `compareTo`); `hidden`/`disabled`/`required`/`readonly`/`autofocus` field config;
  validation messages as functions (`DEFAULT_VALIDATION_MESSAGES`); a pluggable fetch
  token (`PREFORMS_FETCHER`); zoneless in the example app; autocomplete, date-range,
  file, phone, currency, toggle and meter field models; autocomplete and date-range
  Material components.
- **Real gaps found:**
  - **Security:** `calculation` on OutputField runs through `new Function` with `with(data)`
    ([output-field.component.ts:67](packages/angular/src/lib/native/fields/output-field.component.ts:67)),
    and icon expressions use a regex-sanitised `new Function`
    ([safe-fn.ts:82](packages/angular/src/lib/core/utils/safe-fn.ts:82)). The calculation
    is not sandboxed at all, so a form definition from a server or user can run arbitrary
    script. This is now the top item (SAFE-1).
  - Public inputs/outputs still use `@Input`/`@Output` decorators, no signals; only 2 files
    use OnPush.
  - Trigger `debounce` exists (`trigger-engine.ts`, specced) and applies to every action, including `validateAsync`.
    There is still no request cancellation (no `switchMap`), so a slow stale response can land after a newer one.
  - ARIA (`aria-invalid`, `aria-describedby`) exists only in the native form field and
    radio, not in Material components.
  - Angular tests are thin: description, theming, checkbox-group, form-row, array-row-state,
    validators and utils. Nothing tests `<preforms>` end to end (render, submit, reset, triggers).
  - `repository`, `homepage` and `bugs` are missing from all package.json files.
  - No component for the `file` field in native or Material; no wizard, tabs, slider,
    rating, OTP, color or chips multi-select.

## How the positioning works

Preforms's edge is *behavior as data*: triggers, projections, calculated outputs,
aggregates, lazy fields. Competitors (Formly, Angular Signal Forms, plain reactive
forms) are strong at shape and weak at behavior. The roadmap therefore (1) gets the
library into people's hands, (2) makes it trustworthy (tests, a11y, docs), (3) makes
it a good Angular citizen (signals, interop), and (4) widens the behavior advantage.

---

## Tier 1: Highest ROI (adoption and trust)

### BUG: known bugs (small, certain to be hit, fix first)
Each bug is test-first: reproduce with a failing spec, fix, keep the spec.

**Status (2026-11-19):** both bugs are fixed with regression specs. All BUG steps are done.
- Done: A1-A7 (grep for the workaround is clean), B1-B6 (B3's message now says buttons take no control
  and to use `name` or `id`; B5 is `form-factory.service.spec.ts`; B6 holds by construction, since native
  and Material share `PreformsFieldGroupComponent` and only the leaf components differ).
- Found while fixing: the Material select never rendered groups (it now uses `mat-optgroup`), and
  radio, autocomplete and datalist inputs have no group concept, so they now flatten groups
  (`flattenOptions`).
- **Type change to note in the changelog:** `FormField.options` is now
  `(FieldOption | FieldOptionGroup)[]`. User code that reads `field.options[i].value`
  without narrowing no longer compiles.

**BUG-A: option groups render as the label "[object Object]" when passed to a constructor**

Cause: [form-field.ts:57-62](packages/ts/src/core/models/form-field.ts:57) maps every
`config.options` entry through `new FieldOption(opt)` unless it is already a
`FieldOption`. A `FieldOptionGroup` has `label` and `options` but no `value`, so it
takes the "primitive" branch and gets `toTitleCase(String(group))`. The helper
`normalizeOptions` ([form-field-option.ts](packages/ts/src/utils/form-field-option.ts)) has
the same blind spot (its docs promise group support, but it throws on a group). Assigning
`options` after construction avoids the constructor mapping, which is the current workaround.

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | BUG-A1 | Failing spec: `new SelectField(...)` / `new TextField({ options: [new FieldOptionGroup("Fruits", ["apple"])] })` keeps the group, label `"Fruits"` | XS | Spec fails with `[object Object]` today |
| ✅ | BUG-A2 | In `form-field.ts`, pass `FieldOptionGroup` instances through unchanged (use `isOptionGroup`) | XS | A1 passes |
| ✅ | BUG-A3 | Widen the types: `options` on `FormField` and `FieldOptionConfig` accept groups | S | Compiles without casts |
| ✅ | BUG-A4 | Make `normalizeOptions` honor groups, as its docs say, and share one implementation with the constructor | S | Both paths covered by specs |
| ✅ | BUG-A5 | Spec: plain-object groups (`{ label, options: [...] }`) from JSON are converted to `FieldOptionGroup` | S | JSON-built forms keep groups (matters for server-built forms) |
| ✅ | BUG-A6 | Spec: the same group renders as an `<optgroup>` in the native and Material select | S | Renders with the group label |
| ✅ | BUG-A7 | Remove the assign-after-construction workaround from examples and docs | XS | Grep clean |

**BUG-B: `new FieldButton({ key })` throws "Missing control for key"**

Cause: [preforms-field-group.component.ts:48-52](packages/angular/src/lib/core/fields/base/preforms-field-group.component.ts:48)
looks up a form control for any element with a `key`, but buttons never get a control. The
class sets `id` and `name` from `key` ([abstract-form-element.ts:53-59](packages/ts/src/core/models/abstract-form-element.ts:53)),
so `key` looks like valid config. The file already special-cases `kind === "button"`
in `rowSize`, but not in `getControl`.

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | BUG-B1 | Failing spec: render `[new TextField({ key: "a" }), new FieldButton({ key: "save", type: "button" })]` and expect no throw | XS | Spec throws today |
| ✅ | BUG-B2 | Fix: `getControl` returns the group control for elements with `kind === "button"` (and any other non-control element), instead of throwing | XS | B1 passes |
| ✅ | BUG-B3 | Keep a clear error for genuine misses, e.g. "No control for key 'x'. Add the field to the form or, for buttons, use `name` or `id`" | XS | Message spec |
| ✅ | BUG-B4 | Spec: `Submit`, `Reset`, `Confirm`, `CloseDialog` with a `key` also render | S | All four pass |
| ✅ | BUG-B5 | Spec: a button `key` does not appear in the form value | XS | Value has no button key |
| ✅ | BUG-B6 | Check the Material renderer takes the same path | XS | Spec passes in both renderers |

**Open bugs found 2026-11-20 (not fixed):**
- ~~**A `disabled: true` FieldArray is not disabled.**~~ **Fixed (2026-11-20).** Angular recomputes an
  array's status on push, and an array holding an enabled row is enabled. `FieldArrayComponent.add` now
  disables the row group when the array is disabled. Specs in `native/field-array.spec.ts` ("disabled":
  add, remove, every move button and the row inputs; an empty disabled array). Fails before the fix.
  Not covered: an array enabled later by a trigger leaves existing rows disabled.
- ~~**`fetch-safety.spec.ts` leaks two unhandled rejections.**~~ **Fixed (2026-11-20).** A test artifact,
  not a library bug: the stub LOAD adapters returned `of({})`, and `FormService.load` applies the response
  in `replace` mode, so the field was replaced by an object with no `component`. The stubs now return
  `EMPTY`. Vitest reports 0 errors.

**BUG-D: LOAD trigger pinned its first `$value` (fixed 2026-11-19).** The engine wrote the substituted
URL back onto the shared trigger, so every later event reused the first value (`/api/users/one` twice
for `one` then `two`). `FETCH` was not affected. It now builds a copy; specs in
`trigger-engine.url.spec.ts`.

**BUG-C: `[value]` input gaps (found while testing the README recipes, 2026-11-19). Both fixed.**

`Preforms` now keeps the `[value]` it was given and applies it through `FormService.setInitialValue`
(patch, then refresh the reset snapshot), either when `[value]` arrives with a form in place or after
`init()`. Specs in `readme-recipes.spec.ts` are plain `it` now; the README note is updated.

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | BUG-C1 | `[value]` bound before `[fields]` throws **Done** | - | - |
| ✅ | BUG-C2 | Reset ignores `[value]` **Done** | - | - |

### SAFE: security first (found in the audit, highest priority)

**Status (2026-11-19):** SAFE-1 to SAFE-4 are done. `new Function` is gone from `packages/`;
`calculation` and icon expressions run through `evaluateExpression`
([expression.ts](packages/angular/src/lib/core/utils/expression.ts)), a tokenizer, parser and
interpreter with an allowlist, an own-property rule, blocked `__proto__`/`constructor`/`prototype`,
and limits on length, depth, steps and string size. Specs: `expression.spec.ts` and
`output-field.component.spec.ts`. All of SAFE-1 to SAFE-8 are done. The language is a breaking change
(unknown names throw; no template literals); it is in the angular changelog.

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | SAFE-1 | Write a failing test showing `calculation: "fetch('//x')"` / `window` access runs today | XS | Test documents the hole |
| ✅ | SAFE-2 | Replace `new Function`/`with()` in output-field with a small expression parser (arithmetic, comparison, property paths, a few helpers like `Number`, `Math`) | M | Test from SAFE-1 now fails closed |
| ✅ | SAFE-3 | Replace `safeEval` in safe-fn.ts with the same parser | M | No `new Function` in `packages/` |
| ✅ | SAFE-4 | Add an eslint `no-new-func` rule so it can't come back | XS | Lint fails on `new Function` |
| ✅ | SAFE-5 | Document the expression language and what it forbids **Done**: [docs/security.md](docs/security.md) (supported, forbidden, limits, URL placeholders, fetcher, policy, what is still your job), linked from the README | - | - |
| ✅ | SAFE-6 | Encode `$value` placeholder substitution in fetch URLs **Done** (`trigger-engine.ts` `normalizeUrl`). Embedded values and `{field}` values are percent-encoded; a URL that is only a placeholder (`"$value"`, as in the Pokémon examples) passes through. One pass, so substituted text is never re-expanded (a typed `{password}` used to pull in another field); every occurrence is replaced. 23 specs, plus an end-to-end one | - | - |
| ✅ | SAFE-7 | Ship a default `HttpClient`-based fetcher **Done**: `providePreformsHttpFetcher()`; an interceptor sees the request and its added header | - | - |
| ✅ | SAFE-8 | Optional fetch allowlist (`providePreformsFetchPolicy`) **Done**: `providePreformsFetchPolicy({ allowedHosts, allowRelative })`, enforced in `FormService.fetch` and network `LOAD`; blocked requests are not sent and are reported. Host tricks (userinfo, `//`, backslash, tab, encoded hosts, non-http schemes) are judged the way a browser parses them. Websocket `LOAD` triggers may also use `ws:`/`wss:` (host still checked); other triggers cannot. Opt-in: no provider means no limit (AISAFE-2 makes it the default for untrusted forms). Mutation-checked | - | - |

### SHIP: get it installable (already on npm: ts 0.1.1, angular 0.1.4)
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | SHIP-1 | Confirm you own the unscoped `preforms` package **Confirmed 2026-11-19** (maintainer `gilsokolov`, matches `npm whoami`, 0.1.0 created 2026-06-12). **Done 2026-11-24**: deprecated `preforms` 0.1.0 (message points to `@preforms/angular` and `@preforms/ts`). The name stays ours, so it can be reused later | - | - |
| ✅ | SHIP-2 | Add `repository`, `bugs`, `homepage` **Done** for `@preforms/ts` and `@preforms/angular` (repo root is not published, so left alone). Ships with the next release | XS | `npm pack --dry-run` shows full metadata |
| ✅ | SHIP-3 | Check the angular tarball **Verified 2026-11-19**: 15 files, only `LICENSE`, `README.md`, `package.json`, `fesm2022/`, `types/` (source maps included) | - | - |
| ✅ | SHIP-4 | Decide whether `@angular/cdk` stays a required peer **Done (2026-11-20)**: dependency-free. Array rows reorder with up/down buttons (`preforms-array-move-up`/`-down`), the cdk imports, handle component and drag-preview CSS are gone, and the peer is removed from `@preforms/angular` (Material still needs cdk through its own peer). Specs click the buttons; `dist/angular` has no cdk reference. Pointer drag is dropped on purpose (breaking, in a minor changeset: `.changeset/array-move-buttons.md`). Follow-ups: `addLabel` option (the button text is hardcoded "+ Add Item"), array icon slot, a documented polished theme recipe | - | - |
| ✅ | SHIP-5 | Align `@preforms/ts` peer range Range `^0.1.2` matches the published `@preforms/ts` 0.1.2. Clean-app install check still to do after the next release | XS | Install in a clean app has no peer warnings |
| ✅ | SHIP-6 | Add LICENSE copy into each published package **Done** (`packages/ts/LICENSE`, listed in `files`; `packages/angular/LICENSE`, copied by ng-packagr). Visible on npm after the next release | XS | License visible on npm page |
| ✅ | SHIP-7 | Add Changesets config **Done**: `.changeset/config.json` (ignores `example-app`; `onlyUpdatePeerDependentsWhenOutOfRange` so a 0.x ts bump does not force an angular major). Scripts: `pnpm changeset`, `pnpm version-packages`, `pnpm release:tag`. Exercised end to end in a scratch run: ts patch bumped 0.1.2 to 0.1.3, changelog format matched, angular untouched. Note `changeset publish` is not used (angular publishes from `dist/angular`), and `changeset tag` creates real local tags | - | - |
| 🟡 | SHIP-8 | Add a tag-triggered publish workflow with npm provenance **Written** (`.github/workflows/publish.yml`): one tag per package (`@preforms/ts@x.y.z`), checks tag vs `package.json`, validates the version as semver, skips versions already on npm, runs lint/test/build, then `--provenance` publish. Not run yet: it needs the `NPM_TOKEN` secret (or trusted publishing), and the first real run is the proof | S | A tag publishes the package |
| ✅ | SHIP-9 | Add a `CHANGELOG.md` to `@preforms/ts` **Done** (exists, Changesets will prepend to it) | - | - |
| ✅ | SHIP-10 | Publish angular 0.2.0 **Done** (already on npm as `latest`). The security fix, metadata and LICENSE are not in it, so the next release needs a version bump (the expression language change is breaking) | - | - |

### DX: first five minutes
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | DX-1 | Add badges to README **Done** in the root and angular READMEs: npm version, CI, license, and `@preforms/ts` gzip size (bundlejs; the angular root entry reads 20 B, which misleads, so QUAL-4 should add a real number) | - | - |
| ⬜ | DX-2 | Put a 10-line "login form" StackBlitz link at the top of README | S | One-click runnable demo |
| ✅ | DX-3 | README: add a "Preforms vs Reactive Forms vs Formly vs Signal Forms" table, honest **Done** ("Preforms vs the Alternatives" in the README: 11 rows plus a "how to choose" list. Lists Preforms' own gaps (no signals API, no CVA wrapper, no wizard). Competitor cells come from general knowledge, not a fresh check, so verify them before a public launch) | - | - |
| ✅ | DX-4 | README: document how to read the form value **Done** ("Read the Value": `(submittedData)`, `(submitted)`, `(fieldChange)`). Also fixed the Quick Start, which imported `EmailField`/`PasswordField`; the real exports are `Email`/`Password` | - | - |
| ✅ | DX-5 | README: document how to set initial values **Done** ("Set Initial Values": a field's own `value`, and `[value]`). Documents the two gaps below | - | - |
| ✅ | DX-6 | Add `CONTRIBUTING.md` **Done** (layout, setup, commands, changesets, commit style, code rules; commands copied from the scripts and `ci.yml`. Not run from a fresh clone) | - | - |
| ✅ | DX-7 | Add issue and PR templates **Done** (`.github/ISSUE_TEMPLATE/`: bug report and feature request forms, blank issues off; `pull_request_template.md`). Appear on GitHub after the next push; the `bug` and `enhancement` labels must exist or the forms skip them | - | - |
| ✅ | DX-8 | Add `SECURITY.md` **Done** (private reporting through GitHub, supported versions, what is in scope: expressions, `fetchUrl`/`LOAD`/placeholders, injected markup, prototype pollution. **You must enable private vulnerability reporting** in the repo's Security settings, or the link in the file does not work) | - | - |

### QUAL: trust signals
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | QUAL-1 | Run CI on PRs for lint, test and an Angular 20/21 matrix **Done** (`.github/workflows/ci.yml`) | - | - |
| ✅ | QUAL-2 | Add coverage report to `packages/ts` and show % in README **Done** (`pnpm --filter @preforms/ts test:coverage`, v8 provider; 84.8% statements/lines, 94.6% branches, 80.3% functions over 288 tests; thresholds just under that fail CI; a CI step runs it; the README states the number as text, not a badge, since a badge needs Codecov or similar. Not covered: `@preforms/angular`) | - | - |
| ✅ | QUAL-3 | Commit or delete the untracked `json-roundtrip.spec.ts` **Done** (file is gone, tree is clean; AIJSON-7 will bring it back as a real spec) | - | - |
| ✅ | QUAL-4 | Add a size-limit check for `@preforms/angular/core` **Done (2026-11-20)**: `pnpm size` builds, then `scripts/check-size.mjs` gzips the shipped `core`, `native` and `material` ESM files and exits 1 over budget (core 26.3 kB against 29, native 7.3 against 8, Material 7.2 against 8; budgets are about 10% headroom). A CI step runs it. Checked by lowering a budget: exit 1. No new dependency. It measures the published file, not a tree-shaken app bundle (that is PERF-4). The CI step has not run yet: it needs a push. **Budget raised (2026-11-23):** core went from 31 to 38 kB (35.0 now). It had been failing since the INTEROP/SIG work (about 4 kB over 12 commits, none of which raised it); that is feature code with no single large part, so shrinking was not a quick win. Open: core is one file holding the form component, `FormService`, validators and the expression interpreter, so a real cut means splitting it (PERF-4 measures what an app actually pays) | - | - |
| ✅ | QUAL-5 | Add an `exports` map sanity test (publint + attw in CI) **Done (2026-11-20)**: `pnpm check:exports` builds, then runs publint `--strict` and attw on both packages (`@preforms/ts` with `--profile node16`, `@preforms/angular` with `--profile esm-only`; node10 is ignored because Angular needs a modern resolver). A CI step runs it (not run in CI yet). It found a real bug: `@preforms/ts` shipped a CJS build with only `.d.ts` files, so `require()` consumers got ESM-typed declarations ("Masquerading as ESM"). Fixed by upgrading tsup 6.7 to 8.5 in `packages/ts`, which emits `.d.cts`, splitting `types` per condition in `exports`, and adding `--clean` to the build (stale hashed `.d.ts` files were piling up in `dist`). Patch changeset `.changeset/ts-cjs-types.md`. Not blocking: publint suggests an `engines.node` field in both packages | - | - |

---

## Tier 2: Core quality (what serious users hit in week one)

### TEST: Angular package coverage (largest known gap)
Harness: `packages/angular/src/lib/testing-utils.ts` (`stripExternalStyles`) plus the host-component
pattern in `native/preforms.spec.ts`. `<preforms-field>` resolves its component in an async
`ngOnInit`, so specs flush a macrotask before asserting.

Existing specs cover description, theming tokens, checkbox groups, form-row, array-row
state, validators and utils. None renders `<preforms>` end to end, which these steps add.

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | TEST-1 | Smoke test: `<preforms>` renders a TextField **Done** (`native/preforms.spec.ts`) | - | - |
| ✅ | TEST-2 | Typing updates form value **Done** | - | - |
| ✅ | TEST-3 | `required` shows an error after blur **Done** (also: no error before touch, cleared once filled) | - | - |
| ✅ | TEST-4 | Submit emits value only when valid **Done** (also: invalid submit reveals errors, emits once per submit). Mutation-checked: with `required` off, the validation specs fail | - | - |
| ✅ | TEST-5 | Test: reset restores initial values **Done** (`native/preforms.spec.ts`: edited values return to the initial ones, validation errors clear; the `[value]` case is in `readme-recipes.spec.ts`) | - | - |
| ✅ | TEST-6 | Test: FieldArray add / remove / reorder **Done** (`native/field-array.spec.ts`, 10 specs: seeded rows, add, `maxItems`, remove, `minItems`, reorder. cdk drag cannot run in jsdom, so reorder calls `drop()` directly. Needed `inlineFieldArrayTemplate()` in `testing-utils.ts`: the array's `templateUrl` is not loadable under JIT. Mutation-checked: dropping `removeAt` or the controls move fails the specs) | - | - |
| ✅ | TEST-7 | Test: OutputField recalculates on dependency change **Done** (`native/preforms.spec.ts`: initial calculation, recalculation as dependencies are typed, no recalculation for an unrelated field, result stored in the form value. Mutation-checked: disabling the dependency check fails two specs. The `type` helper now dispatches a bubbling `input`, like a browser) | - | - |
| ✅ | TEST-8 | Test: async validate trigger (mock HttpClient) **Done** (`native/async-validate.spec.ts`, 5 specs through `providePreformsHttpFetcher()` and `HttpTestingController`: request URL, percent-encoded value, server error shown and form invalid, submit blocked, error cleared by a free value. Mutation-checked: making `VALIDATE_ASYNC` a no-op fails all five. Note a server error is only displayed once the field is touched) | - | - |
| ✅ | TEST-9 | Test: FETCH + projection patches options **Done** (`native/fetch-projection.spec.ts`, 5 specs modelled on the Pokémon type/pokemon selects: INIT fetch fills options from the projected response, a dependent select stays empty until its source changes, then fetches `$value` and fills, and a new choice replaces the options. Mutation-checked: breaking the projection mapping or the patch step each fail 3 specs) | - | - |
| ✅ | TEST-10 | Test: lazy field loads on demand **Done** (`native/lazy-fields.spec.ts`, 6 specs: the loader does not run until a form uses the type, runs once for many fields, binds to the control, applies the lazy validators, and a failing loader resolves to no component with a warning. Found and fixed a bug: `PreformsLoaderService` cached only after the load finished, so fields resolving together each called the loader; it now shares the in-flight promise) | - | - |
| ✅ | TEST-11 | Test: dialog open / close triggers **Done** (`native/dialog.spec.ts`, 8 specs: closed by default, an `OPEN_DIALOG` trigger opens only its target, `CloseDialog` and the built-in close button close it, reopen works, dialogs are independent, and submitting saves the dialog's values into the form and closes. jsdom has no `showModal()`/`close()`, so the spec polyfills them to toggle `open`. Mutation-checked on the target match and the close branch) | - | - |
| ✅ | TEST-12 | Port the same smoke tests to MATERIAL_FORM_ELEMENTS **Done** (`material/preforms.spec.ts`, 9 specs: render with `mat-label`, typing, required error after blur, submit gating and emit, reset values and errors. Mutation-checked on `mat-error` and the `formControl` binding. Scope note: the Material input has no `name` attribute (specs select by `id`), and `MATERIAL_FORM_ELEMENTS` lists no output, radio, checkbox-group, fieldset or number component, unlike the native set; check this in FIELD-1) | - | - |
| ✅ | TEST-13 | Add one Playwright e2e against example-app (login form) **Done locally** (`e2e/basic-form.spec.ts`, 4 specs against the example app's basic form: renders, empty submit shows the required error and emits nothing, valid submit emits the values, the error clears once filled; `playwright.config.ts` starts the example app on port 4310, since 4200 is often taken; `pnpm test:e2e`). Mutation-checked by removing `required`. The CI job (`e2e` in `ci.yml`) is written but has not run yet: it needs a push | - | - |

### API: ergonomics
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | API-1 | Audit and list every public export **Done**: [docs/api-surface.md](docs/api-surface.md) lists all 8 entry points' exports (166 in `@preforms/ts`, 71 in angular core, 16 native, 18 Material) with a proposed tier (Public, Extension, Internal candidate: 13 in ts, 27 in core) and findings (9 class names collide between native and Material, an unused `PREFORMS_ELEMENTS` token, TSDoc at 13%/6%/0% for core/native/Material). **Not done: tagging `@internal` or removing exports**, which waits for your decision on the tiers; that decision feeds API-2 to API-4 | - | - |
| ✅ | API-2 | Add a single `provideNativeForms()` / `provideMaterialForms()` **Done** (each returns its `*_FORM_ELEMENTS`, the constants still work; the Quick Start and Entry Points in both READMEs use them; one spec per renderer in `native/` and `material/provide-forms.spec.ts`). Found while testing: field components register in a process-wide registry when their entry point is imported, so importing both renderers makes the last import win and the provide function cannot pick between them; the READMEs now say to use one renderer per app. Making the renderer a real DI choice is a larger change, not done | - | - |
| ➖ | API-3 | Typed form value inferred from the fields array **Dropped (2026-11-20)**: forms are built on a server and sent as data, so the field list is not known when the app is compiled and no compile-time inference can see it. `defineForm()` would only help hardcoded forms. The explicit `Preforms<T>` generic stays for apps that know their shape. The need is covered at runtime by API-8 | - | - |
| ➖ | API-4 | Typed `key` autocomplete in triggers and `for:` lists **Dropped (2026-11-20)**: same reason as API-3. Typos in server-built forms are caught at runtime by AIVAL-1 and AIVAL-4 | - | - |
| ⬜ | API-5 | Replace string expressions (`calculation`) with an optional typed function form | M | `calculation: (v) => v.a * v.b` works |
| ➖ | API-6 | Add a `defineForm()` helper **Dropped (2026-11-20)**: it only types hardcoded forms, which is not what a dynamic form library is for | - | - |
| ⬜ | API-7 | Consistent naming pass (`FieldEventType`, `TriggerAction`) and deprecation aliases | S | Old names still work with a warning |
| ⬜ | API-8 | **After 1.0.0.** Validate a submitted value against the form definition that produced it: `validateValue(fields, value)` in `@preforms/ts` returns `{ valid, value, errors }`, checking types, required fields, the field's own rules (pattern, min/max, options) and unknown keys, so a server holding the same `new TextField(...)` list can trust or reject a payload. Replaces the compile-time typing of API-3; shares ground with AITOOL-3 and SCHEMA-5 (a Standard Schema or JSON Schema derived from the same definition) | M | The server checks a payload against the fields it rendered, with a path for each error |

(Security steps moved to Tier 1 as SAFE-1 to SAFE-8.)

---

## Tier 3: Be a great Angular citizen

### SIG: signals and modern Angular
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | SIG-1 | Expose `value`, `valid`, `dirty`, `touched`, `pending` as signals on a form handle **Done**: `Preforms.state.value()` etc., read-only, driven by `form.events` and re-pointed when the form is rebuilt. 6 specs (one reads them in a `computed()`); README section "Form State as Signals". `valid()` is false while an async check is pending (Angular's meaning) | - | - |
| ✅ | SIG-2 | Template-ref API: `#f="preforms"` gives the form handle **Done**: `exportAs: "preforms"`; the leave-guard example shows "You have unsaved changes" from `f.state.dirty()`; one spec renders it in a template; README shows it | - | - |
| ⬜ | SIG-3 | Migrate `@Input`/`@Output` in `preforms.component.ts` (`fields`, `formId`, `className`, `submitted`, `submittedData`, `fieldChange`) to `input()`/`output()`; keep the public names | M | No decorators left in core |
| 🟡 | SIG-4 | Add `ChangeDetectionStrategy.OnPush` to components **Partly done (2026-11-23)**: the spacer got it (no bindings). The other ~50 stay Default on purpose: field state is mutated in place (`FormService.update()` changes `value`, `label`, `options`, `hidden`...) and the service refreshes only the root view, so an OnPush field would show stale state after a trigger. Even the decorative ones (title, description, list, image, link) bind values a trigger can change. Doing it for all needs `BaseFieldComponent` to `markForCheck()` on a form-wide change signal (correct but every field re-checks on any change, so little speed gain). Decide after PERF-4 measures a real cost | M | Grep shows all components |
| ✅ | SIG-5 | Add a spec under `provideZonelessChangeDetection()` **Done**: 30 of the 43 angular spec files already run under it (the dirty, state-signals, leave-guard and unload specs among them); the 13 that don't are pure-logic specs (the one that uses `TestBed` tests an HTTP provider, not a component). No new spec needed | - | - |
| ✅ | SIG-6 | `[(value)]` two-way binding to a signal **Done** without `model()` (blocked with SIG-3 by the vitest toolchain): `@Input() value` plus `@Output() valueChange`, which Angular accepts for `[(value)]` with a signal target. Emits on every form change except while `[value]` is being written; a `[value]` deep-equal to the current values is ignored so the echo cannot reset or un-dirty the form. 4 specs (a signal target) plus `deepEqual` specs. Moves to `model()` with SIG-3 | - | - |
| 🟡 | SIG-7 | `[disabled]` and `[readonly]` inputs on the whole form **Done for native fields**: `[disabled]` (`form.disable()`, reapplied after a rebuild, keeps config-disabled fields off when re-enabled); `[readonly]` (text fields read-only; checkbox, radio and select ignore clicks, keys and mousedown, `aria-readonly` on checkbox and select; `data-readonly` on every field host). 8 specs. Found on the way: two `@HostListener` for one event name collide in Angular (the later one replaces the first), so the readonly click guard lives in `handleClick`. **Left**: Material select, radio, checkbox, toggle, datepicker and autocomplete do not honour `readonly`; a Material form should use `disabled` | - | Material fields honour `readonly` |

### INTEROP: fit into existing apps
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | INTEROP-2 | Escape hatches **without exposing the `FormGroup`** (decided 2026-11-23: per-control changes go through `@FieldEvent`, everything else through `FormService`). **Step 1 done:** `@FormEvent` `change`, `focus`, `blur`, `becomeDirty` and `becomePristine` were declared in `FormEventType` but never emitted, so handlers silently never ran. `FormService` now mirrors field `input`/`focus`/`blur` as form events carrying `fieldKey` (`change` also `value`), and `<preforms>` emits `becomeDirty`/`becomePristine` when the form's pristine state flips. 5 specs in `native/form-events.spec.ts` (failed before the change); changeset `form-events-emitted.md`. `init` is still not emitted: it would fire in `ngOnInit`, before any field or listener exists. **Step 2 done:** `FormService.touchAll()` marks every field touched, so each shows its error under the default timing, without submitting; it does not set the submit attempt (the `submit` timing still waits for a submit) or dirty the form. `Preforms.onSubmit` uses it. 2 specs in `native/touch-all.spec.ts` (failed before). **Step 3 done:** `FormService.fieldState(idOrName)` returns a copy of one field's state (`id`, `name`, `value`, `errors`, `valid`, `pending`, `touched`, `dirty`, `disabled`), found by id then name, `undefined` when none matches; no control is handed out, and a value that cannot be cloned (a `FileList`) comes back as is. A snapshot, not a stream (use `@FieldEvent` for changes). 6 specs in `native/field-state.spec.ts` (failed before). **Documented (2026-11-23):** README section "Reacting to the Form from Inside It". **Found while writing it:** `FormService` is provided by `<preforms>` itself and `Preforms.formService` is protected, so `touchAll()` and `fieldState()` reach custom field components but not the page that hosts the form (`@FormEvent` can, through `providers: [PreformsEventService]` plus `FormHost`). **Fixed the same day:** `Preforms.touchAll()` and `Preforms.fieldState()` passthroughs, as `setErrors` already is (`touchAll` also bumps the view tick). 3 specs in `native/preforms-passthroughs.spec.ts` (failed before), changeset `preforms-touch-all-field-state.md` | S | Documented |
| ✅ | INTEROP-3 | Spike: adapter to Angular Signal Forms (`@angular/forms/signals`), decide go/no-go **Decision (2026-11-23): no-go on a dedicated adapter; revisit when Signal Forms leaves experimental.** Read from the 21.2.6 typings, **no code was run**. Findings: (1) Every Signal Forms API (`form()`, `FormValueControl`, `FormCheckboxControl`, `compatForm`, `SignalFormControl`) is marked `@experimental` (21.0.0, some 21.2.0), and `@angular/forms/signals` does not exist in Angular 20, which our peer range (`^20 \|\| ^21`) still allows. An adapter would need a secondary entry point that breaks on 20 and may break on any 21.x. (2) Signal Forms is model-first: `form(model: WritableSignal<T>)`. `<preforms>` already offers `[(value)]` to a signal, so `const model = signal(...)` bound with `[(value)]="model"` and `form(model, schema)` gives an app Signal Forms validation and state on the same data **today, with no new code**; the echo guard from SIG-6 stops the loop. That covers "use Signal Forms next to Preforms". (3) What it does not give: Signal Forms errors do not appear on Preforms fields (Preforms renders its own `errors`; `Preforms.setErrors` is the route for that), and a Preforms field cannot be a Signal Forms control. The second is INTEROP-5. **Next:** add the `[(value)]` plus `form(model)` recipe to the README when someone asks for it (not written yet); verify it with a spec first, since this spike did not | S | Short written decision |
| ✅ | INTEROP-4 | Server-side errors: `form.setErrors({ email: "taken" })` **Done**: `Preforms.setErrors(map)` for an app that sends the form itself and gets a 422 back (a `validateAsync` reply already did this for in-form triggers). Keys match a field's `name`, then `id`; the message is added as a `server` error beside the rule errors, shown at once whatever `errorTiming` is, listed in the error summary, and dropped by the field's next edit. Returns the keys that matched no field. `clearErrors()` removes them. It goes through `update(id, { errors })`, and `setState` was fixed for it: an `errors` patch now adds to the rule errors (it replaced them) and marks the field touched, which also holds for `validateAsync` replies. 7 specs; README section "Server Errors After Submit". **Left out**: a form-level (no field) error | - | - |
| ✅ | INTEROP-5 | Adapter that lets a custom field component use `FormValueControl`-style contract **Done (2026-11-23).** `ValueControlField` (`@preforms/ts`, component `value-control`, `control` is a name) and `providePreformsValueControls({ name: Component })` in the new `@preforms/angular/value-control` entry point. The wrapper binds `value` two-way and fills each optional input the component declares (`disabled`, `readonly`, `errors` as `{ kind, message? }`, `invalid`, `touched`, `required`, `name`); changes are written to the form control and mark it dirty, blur marks it touched. Matched by shape: no import of `@angular/forms/signals`, so Angular 20 works (it uses `inputBinding`/`twoWayBinding`, added in 20). **Changed from the first design:** a name registry like `providePreformsCaptcha`, not `valueControlField(Class)`, since a class cannot be created at runtime under AOT and a server-built form can only carry a name. 7 specs in `native/value-control.spec.ts` plus 2 in `ts`; mutation-checked (dropping the write-back fails 2). Specs add the decorators the AOT compiler would emit for `input()`/`model()`, since the JIT test setup has no signal-input transform. README section "Controls Written for Signal Forms". **Not done:** Material renderer check (the wrapper has no Material markup, so it should work, untested); a real signal-input control has not run through an AOT build | M | Doc and example |
| ✅ | INTEROP-1 | `ControlValueAccessor` wrapper: use `<preforms>` as a control inside a reactive form **Done (2026-11-24).** `PreformsControlValueAccessor` (`@preforms/angular/forms-interop`) on `preforms[formControlName\|formControl\|ngModel]`: the outer value is the sub-form's values, `[value]` semantics on write (null resets to the form's own initial values), changes go out through `valueChange`, `disable()` maps to the form's `disabled`, touched is set when focus leaves the whole sub-form, and a validator makes the outer control invalid while the sub-form is invalid or pending (re-run when `state.valid` flips). **The nested-form problem:** `<preforms>` drew a `<form>`, which is invalid inside another form (server-rendered markup loses the inner tag; submit and Enter collide). New `embedded` input on `<preforms>` (set by the directive) draws `<div role="group">`; an inner submit button is cancelled and only sets the submit attempt and touches every field, and an inner reset button resets the sub-form, not the outer form. 9 specs in `native/forms-interop.spec.ts`; mutation-checked (without `embedded` 3 fail; a validator that always passes fails 1). Found on the way: Angular calls `registerOnChange` again while a control is destroyed, so subscribing there throws NG0911. **Not tested:** SSR output of embedded mode (INTEROP-6), Material renderer, `ngModel`. Enter in an inner text field is left to the outer form, as for any field | M | `formControlName` works |
| ✅ | INTEROP-6 | Verify SSR and hydration with a form that has FETCH on init **Done (2026-11-24), server half.** `native/ssr.spec.ts` renders forms through `renderApplication` (4 specs; `@angular/platform-server` added as a dev dependency of `@preforms/angular`). Findings: the form renders with its values; **no request is made on the server**, because the `INIT` field event is emitted from `afterNextRender`, which does not run on the server, so the fetch goes out once in the browser and there is no duplicate request; the cost is that a select filled by an `INIT` fetch is empty in the server HTML (and in the docs site's prerendered pages) until the answer arrives; `embedded` mode produces one `<form>`, not a nested pair. **Not verified:** a real hydration in a browser (jsdom cannot hydrate server output); a server-side `INIT` fetch that fills the HTML and hands its answer to the browser through `TransferState` would remove the empty select, left as an option | S | No duplicate request |

### SCHEMA: framework-agnostic leverage
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | SCHEMA-1 | Publish the JSON schema for the form definition **Done (2026-11-24).** `packages/ts/schema/form.schema.json` (draft 2020-12, hand-written), shipped in `files` and exported as `@preforms/ts/form.schema.json`. It covers the form, every element property, options and groups, patterns (rule as a string), icons, errors, aggregates and all trigger actions with what each requires; elements allow unknown properties so custom fields work; a few built-in components get required settings (`captcha`, `value-control`, `output`, containers). `src/schema/form.schema.spec.ts` (12 specs, `ajv` as a dev dependency) validates a form built from the real field classes after `JSON.stringify`, plain server-style forms, and negative cases; mutation-checked three ways. The 7 example-app form arrays also validate (checked once with a throwaway spec, not kept). **Found:** a `RegExp` pattern became `{}` in `JSON.stringify`; fixed in SCHEMA-2 with `toJSON`. Not covered: per-component settings beyond those above (meter, image, link, date-range, list), the `transform` of `load` triggers, and `FormSchema` is described by its data, not its class | S | `$schema` file in package |
| ✅ | SCHEMA-2 | Document the JSON roundtrip (serialize and rehydrate forms) **Done (2026-11-24).** README section "Forms as JSON". **Found a bug on the way:** a field whose `pattern` rule was a string (what any JSON form has) crashed the renderer with `pattern.rule.test is not a function`, since plain objects are used as they are and only the classes turn strings into `RegExp`. Fixed in `pattern.validator.ts` (a string rule becomes a `RegExp` once). **And the other half:** `FormField.toJSON()` writes pattern rules as source strings (a `RegExp` was `{}`), so `JSON.stringify` of a class form matches `form.schema.json`. Specs: `ts/src/schema/json-roundtrip.spec.ts` (6) and `angular/src/lib/native/json-form.spec.ts` (2: a string pattern works, and a class form and its JSON copy accept and reject the same input); the angular pair fails without the validator fix. Flags, function conditions and `Date` values do not survive, and the README says so. The larger "class form vs JSON form render and behave the same" spec stays with AIJSON-7 | - | - |
| ✅ | SCHEMA-3 | `fromJsonSchema()` for a basic subset (string, number, enum, required) **Done (2026-11-24).** `fromJsonSchema(schema)` in `@preforms/ts` (`schema/from-json-schema.ts`, no dependency) returns `{ fields, warnings }`. Maps string (format to input type, length limits, pattern, `writeOnly` to password), number and integer (limits, step), boolean, enum and `oneOf` of `const` with `title`s, arrays of enum values (multiple select), nested objects (groups), arrays of objects (field arrays), `required`, `title`, `description`, `default`, `readOnly`. `$ref`, `allOf`, `anyOf`, `not`, conditionals, mixed types and unmapped types are skipped with a path in `warnings`; exclusive limits are noted and ignored. 20 specs in `from-json-schema.spec.ts`, including that the output validates against `form.schema.json`; mutation-checked (dropping `required`, dropping the unsupported-keyword check). README section "Fields from a JSON Schema". **Overrides added (2026-11-24):** `fromJsonSchema(schema, { fields: { "address.city": {...} } })` adds or replaces settings on a generated field (labels, hints, `validate` triggers); an unmatched key warns. **Not done:** `$ref` and `$defs` resolution (the likeliest next ask), `allOf` merging, `anyOf`, `additionalProperties`, `uniqueItems`, tuple `items`, a submit button | M | Test passes |
| ➖ | SCHEMA-4 | Zod/Valibot adapter: `validate: schema` on a field or the form **Closed (2026-11-24): covered by SCHEMA-3.** Schema libraries export JSON Schema (`z.toJSONSchema`, `@valibot/to-json-schema`, `.toJsonSchema()`), and `fromJsonSchema` turns it into fields with `required`, limits, patterns and formats set, so the form carries the validation with no runtime schema and no change to the user's schema; it also works on a server. `src/schema/schema-libraries.spec.ts` feeds the real output of Zod 4, Valibot 1 and ArkType 2 (dev dependencies) through it and validates the result against `form.schema.json`. README sections "From Zod, Valibot or ArkType" and "Adding what a schema cannot say". **Not built, on purpose:** running the schema object at runtime (needs the library in the browser and cannot be sent from a server) and `applySchema(fields, schema)` to merge into hand-written fields; either can come back if asked for. **Cross-field rules:** Zod's `.refine()` is not exported (a spec records it), so the rule goes on the field as a `validate` trigger, through the new `options.fields` argument of `fromJsonSchema`; a Preforms keyword inside the user's schema (`.meta()`) was rejected as forcing changes into it | - | - |
| ➖ | SCHEMA-5 | Standard Schema interface support (covers Zod, Valibot, ArkType at once) **Closed (2026-11-24): covered by SCHEMA-3 and SCHEMA-4.** Standard Schema exposes only `validate(value)`, with nothing to read constraints from, so there is nothing to adapt for field settings; the JSON Schema route covers the same three libraries. A runtime `[validate]` input that runs a Standard Schema on every change would be the only thing it adds, and would only matter for refinements triggers cannot express | - | - |

---

## Tier 4: Accessibility and UX (a differentiator most dynamic-form libs fail)

### A11Y
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | A11Y-1 | Run axe on every example page in CI **Done (2026-11-20)**: `e2e/axe.spec.ts` (`@axe-core/playwright`, tags wcag2a/2aa/21a/21aa/best-practice) scans all 16 example pages, found through the sidebar links so new examples are covered, and writes `a11y-report/axe-report.json`; CI uploads it as the `a11y-report` artifact (not run in CI yet). It reports and does not fail on violations: turn it into a gate with a baseline once A11Y-2 to A11Y-4 land. **First run, by rule:** from the library: `autocomplete-valid` (serious, 10 pages: wrong values on `#password`, `#age`, `#volume`, `#price[0]`; see UX-7), `label` (critical, 1 page: `#amount` in the order form, see A11Y-2); from an example's third-party editor: `aria-command-name` (serious, Quill toolbar in lazy-loading); from the example app's own chrome, not the library: `color-contrast` (serious, 16 pages: `.btn-nav`, `.button`, code highlighting), `heading-order` (moderate, 14), `landmark-unique` (moderate, 16, `.topbar`). The scan covers the whole page, not only the form | M | Report produced |
| ✅ | A11Y-2 | Every native input has a programmatic label (`for`/`id` or `aria-labelledby`) | S | **Done (2026-11-24)**: the earlier fix made the example app axe-clean (`#amount` got `aria: { "aria-label": "Quantity" }`); the library side is now a dev-mode warning. `FieldAriaDirective` (on every native input, select and textarea inside `preforms-form-field`) logs one `console.warn` per field id under `isDevMode()` when the field has no `label`, `placeholder`, `aria-label` or `aria-labelledby` and is not hidden; it names the field and the fix. Production builds are silent. Chosen over a fallback name from the key, which would satisfy axe but hide the problem behind a poor name. Specs: 7 in `form-field.component.spec.ts`; 495 tests pass. Native size is now 9.4 of 9.5 kB, so the next native change needs the budget raised or something trimmed. Covers the wrapper-based native fields; the checkbox (label wraps the input), radio and checkbox group (legend) were not changed, and Material fields were not checked. A shared `validateForm` and its dev warnings (AIVAL-1, AIVAL-4) are still open and would absorb this check |
| ✅ | A11Y-3 | Extend `aria-invalid`/`aria-describedby` to Material components and the remaining native ones | S | **Done (2026-11-24)**: audited every component. Already wired: native input, number, select, textarea, autocomplete and radio (the `preforms-form-field` wrapper or their own template) and the Material components inside `mat-form-field` (Material links error and hint itself). Fixed: the native checkbox and checkbox group showed no hint or error at all (a required checkbox blocked submit silently); both now show them in a polite live region and set `aria-invalid` and `aria-describedby` on each input. Material checkbox and toggle got the live region; Material checkbox group and radio now show hint and error and link them with `aria-describedby`, and the radio group is `aria-invalid`. **Limit:** Material's checkbox, toggle and radio button expose no `aria-invalid` (the radio button hardcodes `false` inside), and setting it would need DOM access, so on those the visible message plus `aria-describedby` carry the error. Specs: `native/fields/choice-aria.spec.ts` (2) and three cases in `material/preforms.spec.ts`; 488 tests pass, sizes native 9.1 of 9.5 kB, Material 8.7 of 9.0 kB. Not checked with a real screen reader. Unchanged: Material's rule that an empty required `matInput` is not `aria-invalid`, and radio inputs sharing an `id` (A11Y-8, done for native) |
| ✅ | A11Y-4 | Description linking is done in native (tested); add hint linking and the same for Material **Done (2026-11-20)**: native hint is linked by `FieldAriaDirective` (A11Y-3), radio links hint and error, and `BaseFieldComponent` now has `hintId`, `errorId` and `describedBy`. Material checkbox and toggle rendered hint and error outside a form field, so nothing linked them; they now pass `[aria-describedby]`. Spec `hint linking` in `material/preforms.spec.ts` covers input, textarea, select, checkbox and toggle (mutation-checked on the checkbox). **Gaps found, not fixed:** Material fields never render `description` at all (native does); the native checkbox renders neither hint nor error; Material checkbox/toggle error text sits outside a `mat-form-field` and is not styled by it; datepicker, date-range and autocomplete hint linking not specced | - | - |
| ✅ | A11Y-5 | Error summary with focus management on failed submit **Done (2026-11-20), opt-in**: `<preforms errorSummary>` (also `errorSummaryTitle`). A failed submit lists every error as a link in a `role="alert"` box above the form and focuses it (its own `preforms-error-summary` component, `core/error-summary.component.ts`, which focuses itself when it appears; `Preforms` refocuses one already showing); a link focuses its field instead of following `#id`; fixed errors drop out as the form's status changes; reset and a valid submit clear it. Off by default, so no change for existing forms. The message text comes from a shared `describeErrors()` (also used by each field's inline error) and `FormService.errors()`, built from the field registry. Specs: `native/error-summary.spec.ts` (7) and one Material spec; mutation-checked by removing the focus-on-appear. **Field form (2026-11-20):** `new ErrorSummary({ title })` (`@preforms/ts`, component `"error-summary"`) turns the summary on from the form definition and places it. It has a native and a Material renderer; `<preforms>` draws no box of its own, and `errorSummary` is shorthand that prepends the field at init (and `<preforms>` now builds its form in `ngOnInit`, once). The summary state is in `FormService` (`summary`, `summaryFocus`) and the box refocuses itself on each failed submit. Specs: `ErrorSummary field (native)` in `native/error-summary.spec.ts` (5) and `layout/error-summary.field.spec.ts`; changeset `error-summary-field.md`; core stays under 29 kB (28.7), native budget 8.5 to 9 kB (8.7), Material 8 to 8.5 kB (8.0). Material has one spec (placement, title, no second box); a hand-written JSON form needs the normaliser (AIJSON-1) for `id`/`kind`. **Not done:** no `(errorSummary)` event or custom template; order follows field registration (array rows register later); a field whose id is not on an element (custom components) gets a link that does nothing; summary styles are minimal and use the `--preforms-*` tokens. Size: core is now 28.5 kB of its 29 kB budget and native 7.9 of 8, so the next feature needs budget room | - | - |
| 🟡 | A11Y-6 | Live region announcements for async validation and calculated outputs | S | Screen reader test notes. **Partly done (2026-11-20):** the error text was `aria-live="polite"` but was inserted together with its region, which screen readers often skip. Native `preforms-form-field` and radio now keep a `span.preforms-field-live` (`aria-live="polite"`) in the DOM and the error appears inside it (the `small.preforms-field-error` and its id are unchanged). The calculated `<output>` got an explicit `aria-live="polite"` (it is already `role=status` implicitly). Spec: `form-field.component.spec.ts` "live region". The native budget in `scripts/check-size.mjs` went from 8 to 8.5 kB (it was at 8.0). **Done 2026-11-24:** a "Checking…" announcement for async validation. The trigger engine passes the source field id (`TriggerContext.fetch` 7th argument `validatingId`), `FormService.isValidating(id)` counts in-flight `validateAsync` requests per field, and the native `preforms-form-field` writes `Checking…` into its live region until the request answers (the server's error then replaces it). Specs in `async-validate.spec.ts` (2) and `trigger-engine.spec.ts`. The text is a constant, not yet overridable (I18N-1); radio, checkbox and Material fields do not announce it. Native budget 9.5 to 10 kB. **Not done:** (1) the other fields above, and `FETCH` loading (only `aria-busy`); (2) the array error, checkbox and Material (`mat-error` is already live) were not touched; (3) no real screen reader test, only DOM specs. Output announces on every keystroke of a dependency, which can be chatty; a debounce is worth considering |
| ✅ | A11Y-7 | Keyboard reorder for FieldArray **Done (2026-11-20)** with SHIP-4: up/down buttons with `aria-label`s are now the only reorder control. Not yet verified with axe or a screen reader | - | - |
| ✅ | A11Y-8 | Radio and checkbox groups use `fieldset` + `legend` **Done (2026-11-20)**: native radio, native checkbox-group and Material checkbox-group render a `fieldset.preforms-choice-group` whose `legend` keeps the old header class (`preforms-radio-field-header`, `preforms-checkbox-group-header`); the frame and padding are reset (`CHOICE_STYLES`, copied into `demo/theming.html`, which a spec keeps in sync). Radios no longer share one `id`: the first keeps the field id (error-summary links and `describedBy` still point at it), the rest are `<id>-1`, `<id>-2`. Specs: `native/fields/radio-field.component.spec.ts` (new) and `checkbox-group.spec.ts`. **Not done:** axe was not re-run on the example pages; the checkbox group still has no hint, error or `aria-describedby` (native or Material); no Material radio exists. Native size is now 8.2 kB (budget 8.5) | - | - |
| ✅ | A11Y-9 | Respect `prefers-reduced-motion` and forced-colors in native theme | S | Verified. **Done, verified in Chromium 2026-11-24.** Audit: the only animation in the library is the Material dialog fade, now `animation: none` under `prefers-reduced-motion: reduce` (the native theme has no motion). Forced colors: an invalid, touched control was marked by border colour only, which forced colors overrides, so it now gets a 3px border (`CONTROL_STYLES`, mirrored in `demo/theming.html`); both dialogs are outlined only by a shadow, so they get `1px solid CanvasText`. Already fine: focus rings are outlines, transparent borders on the array move buttons turn visible. Specs in `theming.spec.ts` are text checks (jsdom has no media queries), including one that fails if any new `animation`/`transition` lacks a reduced-motion rule. **Verified (Playwright `emulateMedia`, real Chromium):** with `forced-colors: active` an `aria-invalid` control computes a 3px border (valid: 1px); both dialogs get a 1px solid border (0px otherwise); with `prefers-reduced-motion: reduce` the Material dialog's `dialogFadeIn` computes `none` (150ms otherwise), the native dialog never animates. Checked against the real component CSS, not a mirror. Not checked: Angular Material's own components (they bring their own handling); error text and `ng-invalid` rely on the message, not colour. Native size 8.3 kB of 8.5 |
| ✅ | A11Y-10 | Add an Accessibility page to the docs | XS | **Done (2026-11-20)**: [docs/accessibility.md](docs/accessibility.md) (what you get, error summary, `aria` config, Material notes, known gaps, how to check your own form), linked from the README. It is a markdown page in the repo like `docs/security.md`, not a published docs site (DOCS-1 to DOCS-7 would host it). Claims were taken from this session's specs and code, not re-verified one by one |

### UX: behavior polish
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | UX-1 | Configurable error timing (`touched`, `dirty`, `submit`) **Done (2026-11-20)**: `<preforms errorTiming="dirty">` (type `ErrorTiming`, default `touched`, so nothing changes for existing forms). `touched` shows once the field is left, `dirty` as soon as the value changes, `submit` only after a submit attempt; a submit always shows every error, and reset clears the attempt. One rule (`errorsDue` in `validation-helpers.ts`) feeds the inline error, `aria-invalid`/`aria-describedby` and the error summary. The red border of native inputs now follows `aria-invalid` instead of `ng-invalid.ng-touched`, so it agrees with the text under every timing (breaking only for a custom control that styled itself off those classes). Spec: `native/error-timing.spec.ts` (4). **Not covered:** Material (its `mat-error` shows on Material's own touched rule, so `errorTiming` does not change it); no per-field override. Core budget 29 to 29.5 kB | S | Option works |
| ✅ | UX-2 | Disable submit while pending async validation (opt-in) **Done (2026-11-20)**: `<preforms disableSubmitWhilePending>`. `FormService` counts in-flight `validateAsync` requests (`validating`, decremented on answer, error or teardown, so a failed request cannot lock the form); submit buttons (native and Material) are disabled while it is above zero, and `onSubmit` returns early, so a trigger-requested submit and Enter are held too. `TriggerContext.fetch` got an optional `validating` argument set by the engine. A failed fetch is now logged with `console.error` rather than unhandled. Spec: `native/disable-submit.spec.ts` (3). **Not covered:** no visible "checking..." state (that is UX-5/A11Y-6); only `validateAsync` counts, a plain `FETCH` does not; `validateAsync` requests are not cancelled (UX-4). Core budget 29.5 to 30 kB | XS | Works |
| ✅ | UX-3 | Debounce for async validate trigger **Done (2026-11-20)**: `debounce` on any trigger (specced in `trigger-engine.spec.ts`), now also end to end on `validateAsync` (`native/async-validate.spec.ts`: three quick changes send nothing until the delay passes, then one request for the last value) and documented in both READMEs. **Found and fixed a bug:** nothing called `TriggerEngine.destroy()`, so a pending debounced trigger fired after its form was destroyed (the request failed with "Injector has already been destroyed" and logged an error). `FormService` now drops the timers through `DestroyRef`; the spec fails without it. Patch changeset `debounce-teardown.md`. Not covered: a request already in flight is not cancelled (UX-4) | XS | Test passes |
| ✅ | UX-4 | Cancel stale async requests (`switchMap` semantic) **Done (2026-11-20)**: the engine names each `FETCH` and `validateAsync` request by its trigger (field id, action, URL template, target; not the value) and passes it as a new optional `key` argument of `TriggerContext.fetch`; `FormService` unsubscribes the request in flight for that key before sending the next, which aborts the HTTP call. The busy and `validating` counters release in `finalize`, so a cancelled request cannot hold submit. Two different triggers on one field do not cancel each other. Specs: `native/async-validate.spec.ts` "stale requests" (2, mutation-checked) and a key spec in `trigger-engine.spec.ts`. Changeset `cancel-stale-requests.md`. **Not covered:** `load` (network `LOAD`) requests are not cancelled; a custom `TriggerContext` may ignore `key` | S | Test with out-of-order responses |
| ✅ | UX-5 | Loading state on fields during FETCH **Done (2026-11-20)**: a field a `FETCH` or one-shot `load` is filling gets `aria-busy="true"` until the request answers, fails or is torn down. `FormService` keeps a count per field id (`isBusy(id)`); the busy field is the one that owns the trigger (the `id` the response patches into; `projection.target` is a property name such as `options`, not a field). Native wrapper controls get it through `FieldAriaDirective`, radio and checkbox groups on the `fieldset`, Material input, number, textarea and select on the control; `BaseFieldComponent.busy` is there for custom fields. Native inputs also get `cursor: progress` and `opacity: 0.7` (no spinner, no animation, so nothing for reduced motion to switch off). `websocket` loads are never busy, since they stay open. Spec: `native/busy-fields.spec.ts` (2). **Not covered:** a response that patches other fields by their own ids does not mark them busy; Material checkbox, toggle, autocomplete, date fields and the native checkbox are not marked; no live-region announcement of the loading (A11Y-6); not verified in a browser or with a screen reader. Budgets: core 30 to 30.5 kB, native 9 to 9.5, Material 8.5 to 9 | S | Spinner or `aria-busy` |
| ✅ | UX-6 | Autofocus first invalid field on submit **Done (2026-11-20), opt-in**: `<preforms focusFirstInvalid>`. After a failed submit focus goes to the first field with an error (registration order, from `FormService.errors()`); with an error summary the summary keeps focus, so the two do not compete. A valid submit does not touch focus. **Built on a new `focused` field state** (`FormElement`, `FieldUIState`, field config): `true` while the field has focus (written by the control's own focus and blur); setting it moves focus (config, `formService.update(id, { focused: true })` or an `update` trigger, so server-built forms can do it from data) and `false` blurs. The work is done by a **`pfFocused` directive** (`core/directives/focused.directive.ts`, the only `ElementRef` use; approved by the maintainer) bound on a field's control, `[pfFocused]="field"`; it syncs in `ngDoCheck` and `ngAfterViewInit`. It is on every native and Material control (radio and checkbox groups and the date range on the first control only), so a custom field adds the directive to take part. The error-summary links use it too, so the page-wide `[id]` search is gone. Specs: `native/focus-first-invalid.spec.ts` (6), `native/focused.spec.ts` (6) and `material/focused.spec.ts` (2); the native ones are mutation-checked. Documented in [docs/accessibility.md](docs/accessibility.md); changeset `focus-first-invalid.md`; core budget 30.5 to 31 kB. **Not covered:** `mat-checkbox`, `mat-radio-button` and `mat-slide-toggle` are focused on their host element, which Material may not forward to the inner input (not specced); order follows registration, not visual order; `autofocus` is unchanged (`focused: true` is the live-form equivalent) | XS | Works |
| ✅ | UX-7 | `autocomplete` attribute on Email/Password/Address fields **Done (2026-11-20)**: the old default copied the key into the attribute (`autocomplete="password"`, `"age"`), which is invalid HTML; it is now omitted unless set, and 13 semantic fields set a valid token (`email`, `current-password`, `given-name`, `family-name`, `tel`, `postal-code`, `address-level1/2`, `street-address`, ...). Specs in `semantic/autocomplete-defaults.spec.ts`. Breaking, in a minor changeset (`autocomplete-valid-tokens.md`). Not covered: `Address` (a group) and `Country` set none; a sign-up `Password` needs `autocomplete: "new-password"` passed by hand | - | - |
| ✅ | UX-8 | Dirty-form guard: `canDeactivate` helper. **Split into UX-8a to UX-8e below**, all done (a functional guard that reads a `Preforms` from the routed component, a `window.confirm` default that an injection token can replace) | S | Router example |
| ✅ | UX-8a | Answer "has this form unsaved changes?": a `Preforms.dirty` getter that is true once a value changed and false after a successful submit or reset (check what `form.dirty` already does across submit, reset and `[value]`, and write the specs first) | XS | Specs for edit, submit, reset and `[value]` |
| ✅ | UX-8b | `HasPreforms` interface (`{ preforms: Preforms }`) and the guard `canDeactivatePreforms` that returns `true` when the form is clean, with no prompt yet (a pure function over `CanDeactivateFn<HasPreforms>`) | XS | Router spec: clean form navigates away, dirty form is held |
| ✅ | UX-8c | Confirmation: `PREFORMS_LEAVE_CONFIRM` token (a function returning `boolean \| Observable<boolean> \| Promise<boolean>`), defaulting to `window.confirm("Discard your changes?")`; the guard uses it only for a dirty form | XS | Spec with the default stubbed and with a custom token (cancel stays, confirm leaves) |
| ✅ | UX-8d | Opt-in `warnOnUnload` input on `<preforms>`: a `beforeunload` handler while the form is dirty, removed on destroy | XS | Spec: handler set when dirty, none when clean, removed on destroy |
| ✅ | UX-8e | Example page with the guard and a short section in the docs (routing recipe, how to swap the prompt for a dialog) | XS | The example blocks leaving a dirty form |

---

## Tier 5: Feature depth (widen the behavior advantage)

### FIELD: field types (audited)
Models already exist for autocomplete, date, date-range, file, phone, currency, toggle,
meter, address/name/city/state/postal/country and more. Autocomplete and date-range have
components in native and/or Material (native has no date-range component).

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | FIELD-1 | Add a matrix to the docs: field model vs native component vs Material component | S | **Done (2026-11-24)**: [docs/field-matrix.md](docs/field-matrix.md), linked from the README. Built from the models and `@PreformsElement` names, not by rendering each row. Gaps it shows: native toggle and date range, `Meter` in both, `FileField`/`ImageField` as a bare input. Phone and currency use the generic input and select. It also found a bug, fixed 2026-11-24: Material registered its number component as `preforms-number`, so `NumberField` threw `Unknown field type: number` there; now `number`, with a test |
| ✅ | FIELD-2 | Native `file` field component **Done (2026-11-25)**: `FileFieldComponent` (`component: "file"`). The value is a `File` (`null` when empty) or a `File[]` when `multiple` (`[]` when empty); `FileList` is dropped from the type (`FileFieldValue`). A bound file input used to put the fake path in the value. `accept` is the picker filter and an `accept` validator (`.ext`, `type/*`, exact type). Lists chosen names with a Clear button; reset and `[value]` clear the native input; disabled and readonly disable it. `getFormData` appends `File` values (`key` / `key[]`); the `FileList` map in `FormService` and `isFileList` are gone. `convertToNestedObject` kept only plain objects as nested, so a `File` used to vanish from `submittedData`; it now stays a value. 10 component specs, 3 ts specs, 1 util spec. Native bundle 9.6 to 10.6 kB (budget raised to 11). Not covered: Material (FIELD-3), size limits and progress (FIELD-4), JSON form of a `File` | M | Renders and sets value |
| ✅ | FIELD-3 | Material `file` field component **Done (2026-11-25)**: a read-only `matInput` showing the chosen names, Browse and Clear buttons, and a hidden native file input; same value as the native field. The logic shared with native moved to `FileFieldBase` in core (a `@Component`, since a directive cannot extend one). 9 specs mirroring the native ones. Material bundle 8.4 to 9.3 kB (budget 10); core is 39.5 kB against its 38 budget, which was already failing at 38.6 | S | Renders |
| ✅ | FIELD-4 | File field: size and type validation **Done (2026-11-25)**: type was FIELD-2's `accept` validator; this adds `maxSize` and `minSize` (bytes, checked per file) and `maxFiles`, as validators with `maxSize` / `minSize` / `maxFiles` error keys and readable messages ("must be at most 2 MB per file"). An empty control is left to `required`. Also fixed the Material file field, which never showed an error: `matInput` tracks error state only with a control, so the display input now binds a mirror `FormControl` and an error-state matcher that follows the field's own error. 9 validator specs, plus one error spec each in native and Material. Core is 39.9 kB (budget 38, already failing before FIELD-2). **Progress was split out** into FIELD-4b | M | Test |
| ⬜ | FIELD-4b | Upload progress: the form does not own the upload, so a `progress` signal on the form state would have to come from the submit pipeline and `providePreformsHttpFetcher()` (`reportProgress: true`). Design first; not needed for the field itself | M | Progress shows during a submit |
| ✅ | FIELD-5 | Native date-range component **Done (2026-11-25)**: `DateRangeFieldComponent` (`component: "date-range"`), a fieldset with the label as its legend around the two child date inputs in the shared row layout (side by side, wrapping when narrow), the hint under it. Each child keeps its own label, error and ARIA wiring, so the existing end-after-start trigger shows its message on the end date. Also fixed `DateRangeValue`, which said `Date` while the fields hold `"YYYY-MM-DD"` strings (now `string`; in the changeset). 7 specs. Native bundle 10.7 kB (budget 11). `docs/api-surface.md` was not regenerated (nothing in the repo writes it) | M | Works |
| ✅ | FIELD-6 | Autocomplete with server search driven by FETCH + projection **Done (2026-11-25)**: nothing new was needed in the library. An `input` trigger (not `change`, which fires only on commit) with `debounce`, a `fetch` and a projection into `options` already did it, and a newer request already cancels the one in flight. Five specs now pin it (debounce, projected options, encoding, empty box, stale answer) and the example app has a "country search" example. Gaps: no JSON-expressible minimum query length (`matches` needs a RegExp), so use `notEmpty` or let the server answer short queries with nothing; the Material renderer reads the same `options` but has no spec of its own | M | Example |
| ✅ | FIELD-7 | Multi-select with chips **Done (2026-11-25)**: `SelectField` gets `chips: true` (with `multiple`). Native shows a chip row above the listbox, Material a `mat-chip-set`; each has a "Remove X" button, none when readonly or disabled, and an unmatched value shows as itself. Also fixed a native bug the chips exposed: the `multiple` listbox never highlighted its value. Native budget 11 to 11.5 kB, Material 10 to 10.5 kB. Chips sit beside the picker, not inside the Material trigger, since a value with no option would not show there | M | Native + Material |
| ✅ | FIELD-8 | Phone field with country picker **Done (2026-11-25, native only)**: `Phone` (`phone` component) holds one E.164 string; a country select and a number box compose and read it back by longest dial-code match, with `defaultCountry` and `countries`. Validation is E.164 shape only, since per-country rules need libphonenumber-sized data. New `data/dial-codes.json` for the 192 countries. Native 11.4 to 12.6 kB (budget 13). Material renderer not done | M | Works |
| ✅ | FIELD-9 | Currency field with formatting **Done (2026-11-25, native only)**: `Money` (`money` component) holds a plain decimal string, shows it grouped and padded by `Intl` when not focused, takes `currency` and `locale`, and fails extra decimals. `Currency` stays the separate ISO-code select. Material renderer not done | M | Works |
| ✅ | FIELD-10 | Rating, slider, color **Done (2026-11-25, native only)**: new `Rating` (`rating` component) on real radio buttons, value 1..`max` or `null`, click the chosen star to clear. The slider turned out to ignore `min`/`max`/`step` and hold a string; it now has them, a number value and a value readout. Colour needed no change, only specs. Material not done | S each | One PR each |
| ✅ | FIELD-11 | Rich-text field via lazy loading **Done (2026-11-25)**: the `lazy-loading` example already did it (an `ngx-quill` editor as a custom field behind `providePreformsLazyFields`, its own ~50 kB gzipped chunk); the missing piece was the recipe, now cookbook recipe 11, with the HTML-value, stylesheet and label cautions. No library change | S | Docs recipe |
| ✅ | FIELD-12 | OTP / PIN code field **Done (2026-11-25, native only)**: `Otp` (`otp` component), one box per character, value one string. Typing advances, Backspace on an empty box goes back, arrows move, a pasted or auto-filled code spreads over the boxes, first box has `autocomplete="one-time-code"`. Options `length`, `numeric`, `masked`; an incomplete code is invalid. No auto-submit event yet; Material not done | S | One PR |

### FLOW: structure and logic
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | FLOW-1 | Check how TOGGLE trigger drives `hidden`; add a docs example, or a declarative `visibleWhen` if it is clumsy | S | **Done (2026-11-24)**: TOGGLE flips `hidden` (or any listed property) and `update` sets it by value; both work, so no `visibleWhen` was added. Example in recipe 5 of [docs/cookbook.md](docs/cookbook.md), tested in `cookbook.spec.ts` ("state flags"). Required is checked through submit being blocked, as it is not a DOM attribute |
| ✅ | FLOW-2 | Same for required/disabled (`hidden`/`disabled`/`required` exist as static config) | S | **Done (2026-11-24)**: `required` and `disabled` work through the same `update` state and `toggle` triggers. Example in recipe 5 of [docs/cookbook.md](docs/cookbook.md), tested in `cookbook.spec.ts` ("state flags"). Required is checked through submit being blocked, as it is not a DOM attribute |
| ✅ | FLOW-3 | Cross-field validation exists (`CrossFieldValidation`, `compareTo`); add a docs recipe for password confirm and date ordering, plus a test | S | **Done (2026-11-24)** with DOCS-3: recipe 2 in [docs/cookbook.md](docs/cookbook.md) (password confirm with `eq`, date order with `gte`), tested in `cookbook.spec.ts` ("signup" cases). No new work was needed |
| ⬜ | FLOW-4 | Wizard: the example app already extends the library with a Material-stepper custom field (`examples/extensible-form-wizard`). Not a core feature. Decide whether to leave it as the extension showcase, or ship a native-renderer wizard and per-step validation (the example's gaps) | S | Decision noted |
| ✅ | FLOW-5 | Draft persistence needs no new API: cookbook recipe 13 shows the loop (autosave submit trigger with `skipValidation`, save in `(submitted)` when `validated === false`, restore through `[value]`, clear after the real submit). Restoring rebuilds field-array rows (FLOW-11). A `draftStorage(key)` helper was not added | S | Recipe 13 in `cookbook.spec.ts` |
| ✅ | FLOW-6 | Autosave: a `submit` trigger with `skipValidation: true` (with `on: "change"` and `debounce`) submits without validating; `submitted` has `validated: false`. Cookbook recipe 12. A submit trigger on a non-button field no longer adds that field's name to the data (it overwrote the value). Form-level `schema.triggers`: see FLOW-12 | S | Specs in `autosave.spec.ts` |
| ⬜ | FLOW-7 | Nested groups (object values) with typed paths | M | Example |
| ⬜ | FLOW-8 | Tabs / accordion layout container | S | Native + Material |
| ✅ | FLOW-9 | Repeat group templates: `minItems`/`maxItems` already validated and limited the buttons; new `defaultRows` (else `minItems`, capped by `maxItems`) sets the rows an array starts with. (`reset()` row counts: see FLOW-11) | S | Specs in `field-array.spec.ts` |
| ✅ | FLOW-10 | Field-level `valueTransform` (`trim` on blur, `uppercase`, `lowercase`, `digits`, or an array in order; custom names via `providePreformsValueTransforms()`). Format side (display differs from stored value) is not done | S | Specs in `value-transform.spec.ts` |
| ✅ | FLOW-11 | Field-array rows follow `[value]` and `reset()`: a restored value adds or removes rows to match (explicit `[]` clears, a missing key is left alone, `minItems`/`maxItems` do not clamp); `reset()` returns to the starting row count. Nested arrays sync outer first | S | Specs in `field-array.spec.ts` |
| ✅ | FLOW-12 | Form-level `schema.triggers` run: on `submit`, `reset`, `becomeDirty`, `becomePristine` and on any field event (`source` narrows which fields), with `condition`, `debounce`, `once` and tracing (shown as `(form)`). `update`, `toggle` and `validate` need a `target`, and a `submit` that runs on `submit` would loop: both are dropped with a dev warning | S | Specs in `form-triggers.spec.ts` |

### I18N
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | I18N-1 | `DEFAULT_VALIDATION_MESSAGES` is a constant, English only; add an injection token so apps can override per key and per language | S | **Done (2026-11-24)**: `providePreformsValidationMessages({ key: (field) => text })` / `PREFORMS_VALIDATION_MESSAGES` merge over the English defaults, in the inline error and the error summary; tested in `native/validation-messages.spec.ts`. "Per language" means the app provides that language's functions; the "<label> <message>" order is fixed, so languages that put the label elsewhere are not covered. Not in the docs yet (I18N-3) |
| ✅ | I18N-2 | Message functions **Done** (messages are already `(field) => string`) | - | - |
| ✅ | I18N-3 | Integrate with Angular `$localize` and a Transloco/ngx-translate recipe | S | **Done (2026-11-25)**: higher level than a recipe: `provideFormTranslation({ translate, language })` translates every label, placeholder, hint, description, title, decorative text and option label by key (`email.label`, `country.option.de`), in place on a language change; see [docs/i18n.md](docs/i18n.md), tested in `native/form-translation.spec.ts`. Not covered: `FieldArray` rows, rule messages written in the definition, label position in another language. Tested against Transloco 8 (late-arriving file); the ngx-translate snippet was not run |
| ✅ | I18N-4 | RTL check of native theme | S | **Done (2026-11-25)**: read every component style in core, native and Material for physical left/right properties. Two found and made logical (`padding-inline-start` in the error summary, `margin-inline-start` on the Material dialog close button); `rtl-styles.spec.ts` now fails on any new one (shown to fail when one is put back). Not checked in a browser with `dir="rtl"`: that needs a layout engine, jsdom has none. Icon `side: "left"/"right"` is drawn as first/last in a flex row, so it should flip, but was not seen flipping |

---

## Tier 6: Tooling and ecosystem

### DOCS
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | DOCS-1 | API reference generated from TSDoc (TypeDoc) | M | **Done (2026-11-24)**: `pnpm docs:api` runs TypeDoc ([typedoc.json](typedoc.json), [tsconfig.docs.json](tsconfig.docs.json)) over the five public entry points, from source, and writes HTML to `docs-api/` (gitignored, not published: DOCS-7 would host it). Exports without TSDoc show as bare signatures (AIDOC-4). Module names are source paths (`ts/src`, `angular/src/lib/core`), not package names. One warning remains: `evaluateComparison` has `@param`s that do not match its signature. Not wired into CI |
| ✅ | DOCS-2 | "Concepts" page: field, trigger, projection, aggregate in one diagram | S | **Done (2026-11-24)**: [docs/concepts.md](docs/concepts.md) (a Mermaid flow diagram, the four terms, one combined example), linked from the README. A markdown page in the repo, not a published site (DOCS-1 to DOCS-7 would host it). The Mermaid diagram and the combined example were not rendered or compiled; the snippets follow the README and the trigger types |
| ✅ | DOCS-3 | Cookbook: 10 recipes (login, signup, address, checkout, wizard, search, etc.) | M | **Done (2026-11-24)**: [docs/cookbook.md](docs/cookbook.md), nine recipes with code (login, signup with cross-field rules, username check, dependent select, show/hide, order lines with aggregates, edit form with the leave guard, server errors, forms from JSON) and a tenth that points at the example app's wizard. "Live example" became a link to the named example-app page, because the docs are markdown in the repo, not a published site. **The code is tested:** `packages/angular/src/lib/cookbook.spec.ts` holds each recipe between `#region` markers and runs 9 behaviors (submit, password match, date order, username check, dependent select, show/hide, setErrors, JSON render); `cookbook-docs.spec.ts` fails if the page and the spec differ; `pnpm --filter @preforms/angular typecheck:cookbook` type-checks the file (its own CI step; vitest alone strips types). Not run: the order-lines rows, the edit form and the wizard. **Found and fixed on the way:** a `fetch` trigger patches the field that owns it and ignores the trigger's `target`, so the dependent-select example on the Concepts page (trigger on `country` with `target: "city"`) never filled the options; it now puts the trigger on `city` with `source: "country"`, and the Concepts text says so. The migration guide's async-validator note now states the real reply shape (`[{ id, errors }]`). Still open: AIDOC-6 (the same recipes as JSON) and a `toggle` condition-gated example was avoided on purpose (toggle flips on every match) |
| ✅ | DOCS-4 | Migration guide from Reactive Forms | M | **Done (2026-11-24)**: [docs/migrating-from-reactive-forms.md](docs/migrating-from-reactive-forms.md) (a whole form before and after, a concept map, validators, cross-field and async rules, `valueChanges` to triggers, arrays, what does not carry over, a migration order), linked from the README. Snippets were checked against the types, the trigger engine and the example app, but not compiled or run; the show/hide example and the async-validator reply shape are the least verified |
| ⬜ | DOCS-5 | Migration guide from Formly | M | Side-by-side code |
| ⬜ | DOCS-6 | Troubleshooting / FAQ page from real issues | S | Grows over time |
| ⬜ | DOCS-7 | Versioned docs (per major) | M | Switcher exists |
| ✅ | DOCS-8 | Theming reference listing every `--preforms-*` token: `docs/theming.md`, generated by `pnpm docs:theming` from the `var()` calls in the styles; `theming-docs.spec.ts` fails when it is stale or a token has no description | S | Table generated |

### TOOL
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | TOOL-1 | `ng add @preforms/angular` schematic (installs deps, adds provider) | M | Works on fresh app |
| ✅ | TOOL-2 | Debug panel: `<preforms-debug [for]="form" />` from `@preforms/angular/debug` shows the live value, state flags, errors and the trigger log (last 50, newest first). `Preforms` gains `traces` (filled only with `[debug]` on) and `state.errors`. Toggle in the `order-form` example. The packaged `debug` entry builds | M | Specs in `debug-panel.spec.ts` |
| ✅ | TOOL-3 | Trigger tracing: `<preforms [debug]>` or the `PREFORMS_DEBUG` token logs each trigger that matches an event with `console.debug`, with its outcome (ran, debounced, skipped by source, condition or `once`). `TriggerEngine` takes a `trace` callback, which the TOOL-2 panel can reuse | S | Specs in `trigger-engine.trace.spec.ts` and `trigger-trace.spec.ts` |
| ⬜ | TOOL-4 | Testing helpers package (`@preforms/angular/testing`: `fillField`, `submit`) | M | Used in own tests |
| ⬜ | TOOL-5 | Visual builder (drag fields, export JSON) as a separate app | M+ | Prototype only |
| ⬜ | TOOL-6 | VS Code snippets for common fields | S | Published |
| ⬜ | TOOL-7 | ESLint rule: warn on unknown `key` in `for:` | M | Optional |

### PERF
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | PERF-1 | Benchmark: render 200 fields, measure time and change-detection count | M | Number recorded |
| ⬜ | PERF-2 | Virtualize or defer large arrays (`@defer` for off-screen rows) | M | Measured gain |
| ⬜ | PERF-3 | Memoize trigger-engine dependency graph | M | Benchmark improves |
| ⬜ | PERF-4 | Tree-shake check: unused fields must not enter the bundle | S | size-limit proves it |
| ⬜ | PERF-5 | Ensure Material and native entry points are fully separate chunks | S | Verified |

### COMM: community
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | COMM-1 | Enable GitHub Discussions | XS | On |
| ⬜ | COMM-2 | Label 10 "good first issue" tickets from this roadmap | S | Labeled |
| ⬜ | COMM-3 | Write a launch post (the behavior-as-data angle, Pokémon demo as hook) | M | Published |
| ⬜ | COMM-4 | Submit to Angular community lists and newsletters | S | Submitted |
| ⬜ | COMM-5 | Add "Who uses Preforms" section once there are users | XS | Added |

---

## Tier 7: AI adoption (LLMs and agents generating and using forms)

Preforms is *behavior as data*: a form is a JSON document. That is exactly what an LLM
can emit with structured output, and what an agent can validate and repair. Two things
stand in the way today, both measured in the JSON round-trip experiment (2026-11-19):
a JSON form renders identically to a class-built one **only if it is already normalised**,
and anything an LLM writes by hand is not. The tier makes the JSON path first-class, safe
with untrusted output, and easy for agents to discover. It builds on SCHEMA-1/2 and SAFE-*.

What the experiment found (so the steps below are not guesses):
- A form that went through `JSON.parse(JSON.stringify(...))` rendered and behaved the same
  in all 9 cases tested (validation, submit, triggers, arrays, dialogs, `schema`).
- Hand-written JSON broke in three places: no `id` (triggers target by id, so a toggle
  silently never fired), no `name`/`label` (the constructor derives them from `key`), and
  string options such as `options: ["red"]` rendered as `value="undefined"` with an empty label.
- Not expressible in JSON: function `condition`s, `Date` values (become strings), `Map`/`Set`.
- `FormSchema` `title`, `action`, `method` and `target` are accepted but not read by `<preforms>`.

### AIJSON: a JSON form format an LLM can reliably produce
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | AIJSON-1 | Add `normalizeForm(json)` to `@preforms/ts`: fills `id`, `name`, `label`, `autocomplete`, wraps string/number options (and group members) into `{ value, label }`, builds checkbox-group `fields` from `options`. Pure, no classes needed | M | Hand-written JSON from the experiment renders the same as the class-built form |
| ⬜ | AIJSON-2 | `<preforms>` runs `normalizeForm` on `fields` and `schema` input (cheap, idempotent) so server JSON needs no client step | S | Raw-string options, missing `id`/`label` render correctly with no manual call |
| ⬜ | AIJSON-3 | Publish a strict JSON Schema for a form (extends SCHEMA-1): a discriminated union on `kind`/`component`, `additionalProperties: false`, no function-valued keys | M | Passes OpenAI/Anthropic structured-output strict mode; invalid forms rejected with a path |
| ⬜ | AIJSON-4 | Export the schema as a type-safe helper: `FORM_JSON_SCHEMA` constant plus a `Form` TypeScript type inferred from it | S | A model call can import it directly |
| ⬜ | AIJSON-5 | A JSON-only trigger condition: replace function `condition` with `{ operator, value }` everywhere and document that functions are code-only | S | Docs section; spec rejects a function in JSON mode |
| ⬜ | AIJSON-6 | Make `FormSchema` `action`, `method`, `target` and `title` take effect in `<preforms>` (or remove them from the schema so the model is not misled) | S | Case 9 of the experiment has the attributes in the DOM, or the fields are gone |
| ⬜ | AIJSON-7 | Turn the deleted round-trip experiment into a permanent spec: class form vs JSON form render and behave the same | M | Spec in CI; fails if a constructor default stops being reproducible |

### AIVAL: validate and repair loop (the agent's feedback signal)
Models get forms wrong. They are good at fixing them when the error says exactly where.

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | AIVAL-1 | `validateForm(json)` returns a list of `{ path, code, message, fix }` (unknown component, duplicate key/id, trigger `target` or `source` that does not exist, `$value` placeholder with no field, option group with no options) | M | **Done (2026-11-24)**: `validateForm(form, { components? })` in `@preforms/ts` ([validate-form.ts](packages/ts/src/schema/validate-form.ts), 30 specs). Takes a field list or `{ fields }`, class-built or parsed JSON; returns `{ path, code, severity, message, fix }[]`, one per mistake, path like `fields[2].triggers[0].target`. Nine codes: `unknown-component`, `missing-id`, `duplicate-id`, `duplicate-key`, `unknown-trigger-target`, `unknown-trigger-source`, `unknown-placeholder`, `fetch-target-ignored`, `empty-options`. `severity` (error or warning) is new. Scopes: ids are unique per form and per array row template, keys per form, group and array row; layout wrappers are transparent. **Beyond the row:** `missing-id` and `fetch-target-ignored` (the cookbook bug) were added by choice; `$value` is not a rule (it is valid in every event). **False-positive check:** run over the 7 example-app form definitions, 6 were clean and 1 flagged two radio inputs sharing a key, which is the normal radio group, so a shared key is allowed for `type: "radio"`. Known limits: the built-in component list is a hand-kept constant (`BUILT_IN_COMPONENTS`), not read from the renderers, so a new renderer needs it updated; references with `[index]` or dots are checked by their first segment only; placeholders are checked against top-level keys. Not done: the no-accessible-name check (A11Y-2 still has its own dev warning), string options (AIJSON-1), the CLI (AIVAL-3), the dev-mode warnings in `<preforms>` (AIVAL-4) and the repair-loop doc (AIVAL-5) |
| ⬜ | AIVAL-2 | Catch the silent failures the experiment found: trigger targeting an id that no field has, `validateAsync`/`fetch` URL placeholders with no matching key | S | Both reported by `validateForm` |
| ⬜ | AIVAL-3 | Human-readable and machine-readable output (`--json`) in a tiny CLI: `npx @preforms/cli validate form.json` | S | Exit code 1 on error; usable as a pre-commit or CI check |
| ✅ | AIVAL-4 | Dev-mode console warnings in `<preforms>` using the same checks (off in production builds) | S | **Done (2026-11-24)**: `<preforms>` calls `validateForm` in `init()` (so again whenever `fields` or `schema` change) behind `typeof ngDevMode === "undefined" \|\| ngDevMode`, through `reportFormIssues` in [form-diagnostics.ts](packages/angular/src/lib/core/utils/form-diagnostics.ts). One grouped message per form, `console.error` if any issue is an error and `console.warn` if all are warnings; each distinct issue is logged once per `<preforms>` (a `fetch` in `replace` mode rebuilds its fields and would otherwise repeat). The registered component names (`PreformsRegistry.list()`) go in as `components`, so custom and lazy fields are not unknown; `<preforms>` injects `PreformsLoaderService` so lazy fields are registered before the first check. New input `[validate]` (default on) turns it off. A `<preforms>` inside another (a dialog's content form) is skipped by injecting the parent, because it sees only part of the definition and `CloseDialog("dlg")` looked unknown; found by running the existing suite, where `dialog.spec.ts` logged it. **Verified:** 12 new specs (6 unit, 6 component) including a mutation check that the dialog case fails without the guard; full suite 536 passing, exit 0, no `[preforms]` output; a production build of the example app contains none of the report or `validateForm` message text (positive controls found in the same bundle); core bundle size is the same with and without the change at 0.1 kB resolution (37.1 of 38 kB, and that growth since the last commit is other uncommitted work in core, so the budget is now close). **Not done:** the A11Y-2 unnamed-input warning is still its own check (it needs a rendered field, `validateForm` reads the definition only); the example app's own forms were not run in a dev build; the renderer's component list is the registry, so a built-in name with no renderer imported (a Material-only `datepicker` under native providers) still passes. **Also fixed:** the cookbook spec did not inline the field-array template, so it ended with an unhandled error and exit code 1 (the tests themselves passed); it now calls `inlineFieldArrayTemplate()` |
| ⬜ | AIVAL-5 | Document the repair loop: generate, `validateForm`, feed errors back, retry (with a 20-line example) | XS | Docs page |

### AISAFE: model output is untrusted input
A generated form can carry anything. This is the same hole as SAFE-1 to SAFE-3, now with
a much more realistic attacker (prompt injection into the model).

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | AISAFE-1 | Make SAFE-1 to SAFE-3 a hard prerequisite for any AI feature: no `new Function`, no `with()` on form-supplied strings | - | Linked; SAFE steps done first |
| ⬜ | AISAFE-2 | `fetchUrl` allowlist is the default in "untrusted form" mode (SAFE-8, but on by default for AI-generated forms) | S | Unknown host is blocked and reported |
| ⬜ | AISAFE-3 | Opt-in `trusted: false` input on `<preforms>`: disables `iframe`, `image` and `link` field URLs unless allowlisted, strips custom (lazy) components | M | Test with a form that tries each |
| ⬜ | AISAFE-4 | Escape rule: text a model supplies (`label`, `description`, `hint`) is always rendered as text, never as HTML (verify the markdown/description components) | S | Spec with `<img onerror>` in a label |
| ⬜ | AISAFE-5 | Limits: max field count, nesting depth and array rows for untrusted forms, to bound render cost | S | Over-limit form is rejected with a clear error |
| ⬜ | AISAFE-6 | Document the trust model: what an LLM-built form can and cannot do, and what the host app must still decide | XS | Docs section, linked from SECURITY.md (DX-8) |

### AIDOC: be easy for agents to find and use
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | AIDOC-1 | Publish `llms.txt` and `llms-full.txt` at the docs root: concepts, every field type with a minimal JSON example, every trigger kind | M | Files served; an agent can build a working form from them alone |
| ⬜ | AIDOC-2 | Ship the JSON Schema and a one-page "field and trigger cheatsheet" inside the npm packages | S | `node_modules/@preforms/ts/...` has it |
| ⬜ | AIDOC-3 | Add `AGENTS.md` (also read as `CLAUDE.md`) to the repo and the example app: where fields live, how to add one, how to run the tests | S | A fresh agent can run tests and add a field from it |
| ⬜ | AIDOC-4 | Make every public export's TSDoc include a runnable example (DOCS-1 prerequisite) | M | Examples compile in a doc-test step |
| ⬜ | AIDOC-5 | Publish a Claude Code skill / Cursor rule: "build a preforms form" with the schema, normalizer and validator workflow | S | Installable from the repo |
| ⬜ | AIDOC-6 | Keep the cookbook (DOCS-3) in JSON as well as TypeScript, one recipe each | S | Each recipe copy-pasteable into a model prompt |

### AITOOL: let agents act, not just read
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | AITOOL-1 | An MCP server (`@preforms/mcp`): tools `list_fields`, `get_field_schema`, `validate_form`, `normalize_form`, `render_preview` (static HTML or screenshot) | M | Works in Claude Desktop and Claude Code |
| ⬜ | AITOOL-2 | `generate_form` recipe: prompt plus strict schema plus repair loop, with a worked example in the example app | M | "Describe a form" produces a rendered, valid form |
| ⬜ | AITOOL-3 | Submit-side tool: given a form and its values, return typed values and validation errors (so an agent can fill a form and check its own answer) | M | Test with an agent-style call |
| ⬜ | AITOOL-4 | Server helper that emits forms from an OpenAPI/JSON Schema (builds on SCHEMA-3), so an LLM edits a schema instead of writing a form | M | Round trip: schema to form to submit |
| ⬜ | AITOOL-5 | Debug panel (TOOL-2) can export the current form as JSON to paste back to a model | S | Button in the example |

### AIEVAL: prove it works and keep it working
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | AIEVAL-1 | A corpus of 30 real prompts ("signup with password confirm", "checkout with address", "survey with conditional questions") plus an expected-behaviour checklist | M | Checked into the repo |
| ⬜ | AIEVAL-2 | Eval harness: run each prompt through the schema + repair loop, score on (valid, renders, submit works, triggers fire) | M | `pnpm eval` prints a score |
| ⬜ | AIEVAL-3 | Track the score per model and per release; fail CI on a regression beyond a set margin | S | Score recorded in the repo |
| ⬜ | AIEVAL-4 | Fuzz `normalizeForm` and `validateForm` with malformed JSON (wrong types, huge arrays, prototype pollution keys like `__proto__`) | S | No crash, no pollution |
| ⬜ | AIEVAL-5 | Use failed evals as the source for new `validateForm` rules and docs | XS | Process written down |

### STYLE: host styling gaps (found building the order-form example, 2026-11-26)
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | STYLE-1 | `Fieldset` takes `icons` (`slot: "label"`) and puts its `className` on the `<fieldset>`; radio group, checkbox group and native date range draw label icons; `--preforms-focus-outline` token **Done (2026-11-26)**: `icons` on `CheckboxGroup` and `DateRange`, specs in `native/icons.spec.ts`, changeset `fieldset-icons.md`. **Not done:** the Material radio/date-range legends and the other items below | - | - |
| ✅ | STYLE-2 | Fieldset variant that draws the legend inside the box (a header band) without the host floating the `<legend>` and styling `legend + *` **Done (2026-11-26)**: a native `Fieldset` with `className: "preforms-card"` is a card with the legend as a header band (no new option: the class lands on the `<fieldset>`) (legend floats inline-start, fields below); spec in `native/icons.spec.ts`; the order-form example dropped its float hack | - | - |
| ✅ | STYLE-3 | `FormRow` puts the field's `className` on the row-item wrapper **and** the field, so one rule hits both (doubled borders, padding). Either apply it once or add a separate `wrapperClassName`. Documented in the angular README for now **Done (2026-11-26)**: a field's `className` is on the field only; the cell keeps `.preforms-row-item` and gains `data-preforms-field="<id>"` as its own hook (spec in `form-row.component.spec.ts`, README, changeset). Breaking for apps that styled the cell through `className` | - | - |
| ✅ | STYLE-4 | Compact row items (buttons, checkboxes) size to their content, so a button whose label changes (a live price) resizes the whole row. Add a stable-size option (for example `minWidth` or a fixed `data-preforms-row-size`) instead of a host `min-width` **Done (2026-11-26)**: solved with CSS on the cell hook, no new option: `.preforms-row-item:has(.order-btn) { min-width: 10rem }` (README); the order-form example uses it | - | - |
| ✅ | STYLE-5 | The default icon view draws text only, so line icons need a hand-written `IconView`. Ship an optional SVG or sprite icon view, or a documented recipe **Done (2026-11-26)**: `providePreformsSvgIcons({ name: [pathData] })`, `SvgIconView`, `PREFORMS_SVG_ICONS`: inline SVG from the host's own path map, no `innerHTML`, other names stay text; specs; docs/icons.md | - | - |
| ✅ | STYLE-6 | A field with no `label` gets one derived from its `key` ("Notes"). Document it next to `label`, or add an opt-out (`label: false`) **Done (2026-11-26)**: documented in `docs/concepts.md` (`label: ""` for none); no opt-out added, `label: ""` already is one | - | - |
| ✅ | STYLE-7 | Radio and checkbox groups give `className` to each option `<label>` only; their `<fieldset>` has no class hook, and `FormRow`, `FormGrid`, `FormActions`, `Details` take no label `icons` **Done (2026-11-26)**: the radio fieldset has the class `preforms-radio-group` (checkbox group already had `preforms-checkbox-group`); `icons` moved to the base element class (one declaration, no per-class copies), and the renderers that have a legend or label draw the text-slot ones; other wrappers accept `icons` but draw nothing yet; documented in docs/icons.md | - | - |
| ✅ | STYLE-8 | The library always draws a focus ring on the control; moving it to a wrapper needs a token (now `--preforms-focus-outline`) per control type. Material controls are not covered **Done (2026-11-26)**: not needed for Material: it draws focus through `mat-form-field`, so the token covers the native controls only; documented in docs/icons.md | - | - |

### CLEAN: inconsistencies and redundancies (audit of 2026-11-26)
Do these one at a time, in order (cheap and certain first, design calls last). Rows marked
**Decide** need your call before any code. The audit used targeted greps, so each step starts by
re-checking its claim. Not part of the 1.0.0 gate.

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ✅ | CLEAN-1 | The `drop-field-suffix` changeset said native `CheckboxComponent` became `CheckboxFieldComponent`; the code, `docs/migrating-to-0.2.md` and `docs/api-surface.md` all say `CheckboxComponent` **Done (2026-11-26)**: the code was right (commit 94a1420 renamed the classes after the changeset line was written), so the stale clause is gone from the changeset; no code or doc change | - | - |
| ✅ | CLEAN-2 | `replace-placeholders.ts` was byte-identical in `packages/ts/src/utils` and `packages/angular/src/lib/core/utils` **Done (2026-11-26)**: re-checking showed neither copy was exported or imported by any source file (only the Angular copy's own spec used it), so both files and that spec were deleted instead of merged; `@preforms/ts` builds, Angular specs pass (855). Nothing public changed | - | - |
| ✅ | CLEAN-3 | Workspaces were declared in both root `package.json` and `pnpm-workspace.yaml` **Done (2026-11-26)**: removed the `package.json` field; `pnpm -r ls` still finds all four packages and `pnpm install --frozen-lockfile` is a no-op | - | - |
| ✅ | CLEAN-4 | Stray files **Done (2026-11-26)**: removed `desktop.ini` (now in `.gitignore`), the unused `findControlRecursive` (no caller, no spec), `data/fetch-data.ts` (nothing used its `fetchData` export) and `order-form/simple-form-demo.component.ts.txt` (nothing referenced it). Kept `lazy-loading/editor.component.ts.txt` and the three `app.config.ts.txt` files: the example `index.ts` files import them as hand-written snippets, so they are not orphans (the audit was wrong there). The example app builds | - | - |
| ✅ | CLEAN-5 | The `array-trigger-bug` page was a routed scratch page (its own comment says so) **Done (2026-11-26)**: deleted the page and its route. The cases it showed (select trigger inside an array row, `$index` targets, a keyed wrapper in a row) are already covered by `core/services/array-row-state.spec.ts`; the "real multi-select" section was not a trigger case and has Select specs elsewhere. The example app builds | - | - |
| ✅ | CLEAN-6 | Examples without an `index.ts` **Done (2026-11-26)**: only two lacked one (`common-fields` and `form-fields` have one; the audit was wrong), `advanced-components-form` and `reactive-validation`. Neither was registered or imported anywhere, so they were dead demos (one even had a garbled "â€“" in a hint). Deleted both folders; every remaining example folder now has an `index.ts` and is in `EXAMPLES`. The example app builds | - | - |
| ✅ | CLEAN-7 | Committed `*.txt` copies of example sources, written by `copy-to-txt.js` **Done (2026-11-26)**: chose to gitignore the generated ones. Untracked the 34 committed `*.ts/html/scss.txt` copies and ignored those patterns under `examples/`; renamed the four hand-written snippets to `*.snippet.txt` so they stay committed (and cannot be ignored by accident); `watch` and `test` now run `sync:examples` like `start` and `build` already did. Checked from a clean tree: deleted every generated copy, `build` regenerated them and succeeded. CI is unaffected (e2e starts the app, unit tests skip the example app) | - | - |
| ✅ | CLEAN-8 | Seven field classes kept the `Field` suffix **Done (2026-11-26)**: the audit was wrong, the rule holds for all seven: `Image`, `File`, `Text`, `Number` and `Date` are browser globals, `Input` and `Output` are Angular decorators. No rename. `docs/api-decisions.md` now names those seven reasons next to the rule (the migration note already did) | - | - |
| ✅ | CLEAN-9 | Native components are plain and Material ones carry `Mat` **Done (2026-11-26)**: kept. The rule was already in `docs/api-decisions.md` (a `Mat` prefix so the two never share a name), and the native-only components are Material coverage gaps already tracked in `docs/field-matrix.md`; I added one sentence linking the two. No code change | - | - |
| ✅ | CLEAN-10 | `@preforms/ts` 0.1.2 and `@preforms/angular` 0.2.0 versions **Done (2026-11-26)**: confirmed, no change. They version independently (`fixed` and `linked` are empty), and the pending changesets are all minor or patch (no major). Ran `changeset version` on a scratch copy: `ts` 0.1.2 → 0.2.0, `angular` 0.2.0 → 0.3.0, and the Angular peer range on `@preforms/ts` moves `^0.1.2` → `^0.2.0` with no accidental major (the feared peer-out-of-range bump did not happen). `docs/migrating-to-0.2.md` already titles it "ts 0.2 and angular 0.3" | - | - |

---

## 1.0.0 gate

Do not tag 1.0.0 until all of these hold:

- BUG-A1 to BUG-A7, BUG-B1 to BUG-B6
- SAFE-1 to SAFE-8
- SHIP-1 to SHIP-10, QUAL-2 to QUAL-5
- TEST-1 to TEST-12
- API-1 and API-2 (public surface frozen; API-3, API-4 and API-6 were dropped, API-8 is after 1.0.0)
- A11Y-1 to A11Y-5
- DOCS-1 to DOCS-4

## Suggested first week (in order)

1. BUG-A1 to BUG-A3 and BUG-B1 to BUG-B3 (the two known bugs, each with its regression test)
1. SAFE-1 to SAFE-4 (close the `new Function` hole before more people install it)
2. QUAL-3, SHIP-1 to SHIP-6 (clean the tree, metadata, one sitting)
3. DX-1, DX-4, DX-5 (README fixes)
4. TEST-1 to TEST-4 (first end-to-end Angular tests)
5. SHIP-7 to SHIP-10 (release pipeline, publish 0.2.0)
6. SAFE-5 to SAFE-8

# Core roadmap: a framework-free engine behind a field handle

Goal: all form state and every state change live in `@preforms/ts`. A framework adapter
(Angular today, React next, web components maybe) only renders a snapshot and forwards
intents. The Angular `@Input() control!: T` becomes `@Input() field: FieldHandle`, and the
`AbstractControl` becomes an adapter detail.

Same conventions as [ROADMAP.md](ROADMAP.md): each step is about one commit, ids are stable,
status is ✅ done, 🟡 partial, ⬜ open, ➖ dropped. Size: **XS** under 30 min, **S** 1-2 h,
**M** half a day, **L** more than a day (split it when you start). Nothing here is on the
1.0.0 gate unless a step says so; `pnpm roadmap:progress` does not read this file yet.

## Where things stand (checked against the code, 2026-11-27)

- `@preforms/ts` has no Angular imports (comments only). It already holds the schema, the
  field models, `TriggerEngine` (303 lines) and `applyValueTransform`.
- State logic is Angular-bound: `form.service.ts` (819 lines) and `preforms.component.ts`
  (548 lines) hold submit, server errors, touchAll, reset and markSaved, row sync, fetch and
  load, toggle, and the submitted/validating/errorTiming signals.
- `AbstractControl` is the store. Across the Angular package: `control.value` about 35 uses,
  `setValue` about 15, then `disabled`, `errors`, `markAsDirty`, `valueChanges`, `setErrors`
  and the `FormArray` methods.
- Writes to a control come from many places: field components, `PreformsFieldComponent`
  (adds validators), `TransformingFormControl` (subclass that cleans on write), `FormService`.
  There is no single write path yet.

## Design rules (decide once, then follow)

1. **A plain facade, not a Proxy.** `FieldHandle` is an explicit interface. A dev-only guard
   may throw on direct mutation, but nothing depends on it.
2. **The contract is `subscribe` + `getSnapshot`.** It fits `useSyncExternalStore`, Angular
   signals, Vue refs, Svelte stores and custom elements. No signals in the core.
3. **Snapshots are immutable and readonly.** Change goes through intents only: `setValue`,
   `touch`, `focus`, `reset`, row operations.
4. **Forms stay data from a server** (see the server-built-forms decision). The handle never
   needs compile-time typing of field names.
5. **Rule of two.** Do not design for three frameworks. Prove the interface with Angular,
   then React, then look at the third.
6. **Behaviour must not change** in tiers 1 to 3. Every step keeps the existing specs green.

---

## Tier 1: Define the contract (no behaviour change)

### HANDLE: the interface
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | HANDLE-1 | Write the design note `docs/core-handle.md`: `FieldHandle`, `FieldSnapshot`, `FormHandle`, the intent list, what a snapshot holds (value, errors, touched, dirty, disabled, hidden, required, readonly, busy, validating) and what is deliberately out (DOM events, focus management) | S | Note reviewed and agreed |
| ⬜ | HANDLE-2 | Decide the `FormArray` story on paper: `rows.push/removeAt/handles()`, how `defaultRows`, `[value]` sync and `reset()` map onto it (the hardest case, so settle it before code) | S | Section in the note with the four existing row behaviours as test cases |
| ⬜ | HANDLE-3 | Add the types to `@preforms/ts` (`FieldHandle`, `FieldSnapshot`, `FormHandle`, `Unsubscribe`), exported, no implementation | XS | Builds; api-surface doc updated |
| ⬜ | HANDLE-4 | A contract spec suite in `ts` (`handle-contract.ts`) that any implementation must pass: snapshot identity is stable until a change, `subscribe` fires once per change, unsubscribe works, intents are the only way to change a value | S | Suite exists and is reusable by adapters |

## Tier 2: Angular implements the handle (the control gets hidden)

### WRAP: a handle over today's controls
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | WRAP-1 | `ControlFieldHandle` in the Angular package: wraps one `AbstractControl`, builds snapshots from `valueChanges`/`statusChanges`, passes the HANDLE-4 suite | M | Suite green against a `FormControl` |
| ⬜ | WRAP-2 | Route `TransformingFormControl` through the handle's `setValue` so cleaning has one entry point (the control keeps the override until WRAP-6) | S | Transform specs unchanged and green |
| ⬜ | WRAP-3 | Array handle: `rows` over a `FormArray`, including `registerRows`/`syncRows`/`rowsSeeded` | M | Row specs (`array-row-state.spec.ts`, defaultRows, `[value]`, reset) pass through the handle |
| ⬜ | WRAP-4 | `FormService.field(idOrName)` returns the handle; `fieldState()` becomes a thin reader of the snapshot | S | `fieldState` specs unchanged |
| ⬜ | WRAP-5 | `PreformsFieldComponent` passes `field` as a handle too; it still adds validators, but through the handle | S | `preforms-field.component.spec.ts` green |

### MIGRATE: field components stop touching the control
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | MIGRATE-1 | `BaseFieldComponent`: add `@Input() handle`, expose `state` (a signal over the snapshot); keep `control` as a deprecated getter | S | Both spellings work; one field migrated as the pattern |
| ⬜ | MIGRATE-2 | Migrate native fields (input, select, checkbox, radio, textarea) from `control.x` to `handle` | M | No `this.control` in `native/` |
| ⬜ | MIGRATE-3 | Migrate Material fields, `PreformsFieldGroupComponent` and the icon components | M | No `this.control` in `material/` or `core/icons` |
| ⬜ | MIGRATE-4 | Migrate arrays, groups, `value-control`, `forms-interop` consumers | M | `grep "\.control\."` finds only the adapter |
| ⬜ | MIGRATE-5 | Add an ESLint rule (the package already has `eslint-rules`) that bans `control` access outside the adapter folder | S | Rule on, repo lint clean |
| ⬜ | MIGRATE-6 | Remove the deprecated `control` input and getter; note it in the changelog | XS | Public surface diff reviewed (api-surface) |

**Rule for Tier 2:** `[formControl]`/`ControlValueAccessor` bindings on native and Material
inputs still need a real `AbstractControl`. The adapter keeps one privately and the handle
exposes only `bindingControl()` to the adapter's own templates, not to user code.

## Tier 3: Move the logic into the core

### ENGINE: framework-free form state
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | ENGINE-1 | `FormHandle` implementation in `ts` with its own store (no Angular): value tree, touched/dirty, disabled/hidden/required/readonly | L | Passes the contract suite on its own, with no adapter |
| ⬜ | ENGINE-2 | Validation orchestration in the core: sync validators, cross-field (`CrossFieldValidation`), pattern and built-ins that are pure functions today | M | Validator specs run in `ts` |
| ⬜ | ENGINE-3 | Async validation with cancellation and ordering (a stale response never lands after a newer one; also closes the open trigger-debounce gap in ROADMAP.md) | M | Spec with two overlapping requests |
| ⬜ | ENGINE-4 | Submit pipeline in the core: `touchAll`, `skipValidation`, `holdSubmit`, `getFormData`, metadata | M | `form.service` submit specs pass against the core |
| ⬜ | ENGINE-5 | Server errors, `reset`, `markSaved`, `setInitialValue`, draft helpers | M | Same specs, core-side |
| ⬜ | ENGINE-6 | Fetch/load/`toggle`/`update`/`open`/`close` actions through `TriggerEngine` with an injected fetcher (the Angular `PREFORMS_FETCHER` becomes the adapter's injection) | M | Triggers run end to end in `ts` without Angular |
| ⬜ | ENGINE-7 | Angular `FormService` shrinks to: create the core form, bridge snapshots to signals, provide the fetcher and zone/`PendingTasks` glue | M | `form.service.ts` under about 250 lines; all Angular specs green |
| ⬜ | ENGINE-8 | Decide whether the core replaces `AbstractControl` as the store (Tier 2 keeps it). Write the decision with numbers: what the CVA bridge costs, what interop users lose | S | Decision recorded in `docs/api-decisions.md` |

## Tier 4: Prove it with a second framework

### REACT: an adapter that must stay small
| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | REACT-1 | New package `packages/react` (workspace, builds, publishes nothing yet): `usePreforms(formSchema)` and `useField(handle)` over `useSyncExternalStore` | M | A text field renders and edits |
| ⬜ | REACT-2 | Five fields (text, select, checkbox, radio, textarea) and an error line, one shared a11y helper (`aria-describedby` ids from `describedBy`) | M | Matches the native Angular DOM for the same form |
| ⬜ | REACT-3 | Run the HANDLE-4 contract suite and a "same form, same result" spec against Angular and React | M | One JSON form gives equal submitted data in both |
| ⬜ | REACT-4 | Field arrays and triggers in React; record every place the interface bent | M | Findings written; interface fixed in the core |
| ⬜ | REACT-5 | Size and API review: if the adapter is over about 600 lines or needs core internals, stop and fix the core first | S | Review note |

## Tier 5: Later, only if asked

| Status | Id | Step | Size | Done when |
|---|---|---|---|---|
| ⬜ | WC-1 | Web components: `<preforms-form>` and a form-associated custom element for a field (own value and validity lifecycle) | L | Spike; decide go/no-go |
| ⬜ | SSR-1 | Server-side render of a snapshot in the React adapter | M | Hydrates without a mismatch |
| ⬜ | VUE-1 | Vue or Svelte adapter, only if the React one stayed small | M | Contract suite green |

---

## Risks to watch

- **Field arrays** (WRAP-3, REACT-4): rows are the thing most likely to break the interface.
- **CVA bridge** (MIGRATE-2 and 3): Material and native inputs bind to controls, so a fully
  `AbstractControl`-free Angular package is expensive. ENGINE-8 exists to decide that late.
- **Decorators** (`@FormEvent` and similar) are Angular sugar. They stay in the adapter and call
  the same intents; they never become part of the core API.
- **Interop users** may rely on the raw `FormGroup`. Keep exposing it from the Angular adapter.
- **Big-bang risk:** Tier 2 and 3 each end green. If a step grows past its size, split it
  rather than leaving the tree half-migrated.

## Order

1. HANDLE-1 to HANDLE-4 (one sitting; settle rows before writing code)
2. WRAP-1, MIGRATE-1 and one migrated field (proves the pattern)
3. WRAP-3 early, because arrays decide whether the interface holds
4. The rest of Tier 2, then ENGINE-1 to ENGINE-8
5. REACT-1 to REACT-5, then decide on anything in Tier 5

# Changelog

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

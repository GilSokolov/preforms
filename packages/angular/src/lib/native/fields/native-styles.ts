// Shared native styles. Tokens are only read here, never declared; a consumer
// sets them on any ancestor.

export const CONTROL_STYLES = `
.preforms-input,
.preforms-select-field,
.preforms-textarea {
  box-sizing: border-box;
  width: var(--preforms-field-width, 100%);
  min-width: 0;
  padding: var(--preforms-control-pad, 0.5rem);
  border: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
  border-radius: var(--preforms-radius, 0.5rem);
  background: var(--preforms-field, Field);
    color: inherit;
  font: inherit;
}

.preforms-input:focus-visible,
.preforms-select-field:focus-visible,
.preforms-textarea:focus-visible {
  outline: var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));
  outline-offset: 1px;
}

.preforms-input[aria-invalid="true"],
.preforms-select-field[aria-invalid="true"],
.preforms-textarea[aria-invalid="true"] {
  border-color: var(--preforms-danger, #dc2626);
}

/* A field a FETCH or load is still filling: a quiet cue, no animation. */
.preforms-input[aria-busy="true"],
.preforms-select-field[aria-busy="true"],
.preforms-textarea[aria-busy="true"] {
  cursor: progress;
  opacity: 0.7;
}

/* Forced colors (Windows high contrast) replace border colors, so the red above
   disappears: mark an invalid control by thickness instead. */
@media (forced-colors: active) {
  .preforms-input[aria-invalid="true"],
  .preforms-select-field[aria-invalid="true"],
  .preforms-textarea[aria-invalid="true"] {
    border-width: 3px;
  }
}
`;

export const CHOICE_STYLES = `
.preforms-choice-group {
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
}

.preforms-choice-group > legend {
  padding: 0;
}

input[type="checkbox"],
input[type="radio"] {
  accent-color: var(--preforms-accent, AccentColor);
  color: inherit;
  font: inherit;
}

/* One option of a radio or checkbox group: the control, its label, and a description pushed to
   the far side. Padding and the checked highlight are off until a token turns them on. */
.preforms-choice {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: var(--preforms-choice-pad, 0);
  border-radius: var(--preforms-radius, 0.5rem);
}

.preforms-choice > input {
  margin: 0;
}

.preforms-choice:has(> input:checked) {
  background: var(--preforms-choice-checked, transparent);
}

.preforms-choice > .preforms-radio-description,
.preforms-choice > .preforms-checkbox-description,
.preforms-choice > .preforms-toggle-description {
  margin-inline-start: auto;
}

.preforms-checkbox-description,
.preforms-radio-description,
.preforms-toggle-description,
.preforms-field-hint,
.preforms-field-error {
  font-size: var(--preforms-font-size-sm, 0.85rem);
  line-height: var(--preforms-line-height, 1.4);
}

/* Inline <small> elements would put an error on the hint's line. */
.preforms-field-hint,
.preforms-field-live {
  display: block;
}

.preforms-checkbox-description,
.preforms-radio-description,
.preforms-toggle-description,
.preforms-field-hint {
  color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
}

.preforms-field-error {
  color: var(--preforms-danger, #dc2626);
}
`;

/* A toggle: the checkbox drawn as a track with a thumb that slides to the far end when on. The
   thumb is a background image, so it needs no pseudo-element (inputs do not get one everywhere). */
export const TOGGLE_STYLES = `
.preforms-toggle-input {
  appearance: none;
  flex: none;
  box-sizing: border-box;
  inline-size: 2.25em;
  block-size: 1.25em;
  margin: 0;
  border: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
  border-radius: var(--preforms-pill-radius, 999px);
  background-color: var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
  background-image: radial-gradient(circle closest-side, var(--preforms-surface, Canvas) 80%, transparent 85%);
  background-repeat: no-repeat;
  background-size: 1.1em 1.1em;
  background-position: left 0.05em center;
  cursor: pointer;
  transition: background-color 0.15s, background-position 0.15s;
}

.preforms-toggle-input:checked {
  border-color: var(--preforms-accent, AccentColor);
  background-color: var(--preforms-accent, AccentColor);
  background-position: right 0.05em center;
}

.preforms-toggle-input:focus-visible {
  outline: var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));
  outline-offset: 2px;
}

.preforms-toggle-input:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.preforms-toggle-input[aria-invalid="true"] {
  border-color: var(--preforms-danger, #dc2626);
}

@media (prefers-reduced-motion: reduce) {
  .preforms-toggle-input {
    transition: none;
  }
}

/* Forced colors drop the background colours, which would hide the on state: draw it with system
   colours instead. */
@media (forced-colors: active) {
  .preforms-toggle-input {
    forced-color-adjust: none;
    border-color: CanvasText;
    background-color: Canvas;
    background-image: radial-gradient(circle closest-side, CanvasText 80%, transparent 85%);
  }

  .preforms-toggle-input:checked {
    border-color: Highlight;
    background-color: Highlight;
    background-image: radial-gradient(circle closest-side, HighlightText 80%, transparent 85%);
  }
}
`;

export const FORM_FIELD_STYLES = `
.preforms-form-field {
  margin-bottom: var(--preforms-gap, 1rem);
}

.preforms-form-field-row-icons {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

/* Each side's icons stay on one line and keep their size beside a full-width control. */
.preforms-form-field-row-icons > preforms-control-icons {
  display: flex;
  flex: none;
  gap: 0.35rem;
}

.preforms-form-field-label,
.preforms-field-hint,
.preforms-field-description,
.preforms-field-checking,
.preforms-field-error {
  font-size: var(--preforms-font-size-sm, 0.85rem);
  line-height: var(--preforms-line-height, 1.4);
}

.preforms-form-field-label,
.preforms-field-checking,
.preforms-field-hint {
  color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
}

.preforms-field-description,
.preforms-field-hint,
.preforms-field-live {
  display: block;
  color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
}

.preforms-field-error {
  color: var(--preforms-danger, #dc2626);
}
`;

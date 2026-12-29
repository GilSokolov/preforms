// Shared by the native select and multiple autocomplete.
export const CHIP_STYLES = `
.preforms-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin: 0 0 0.25rem;
  padding: 0;
  list-style: none;
}
.preforms-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding-inline: 0.5rem;
  border-radius: 1rem;
  background: var(--preforms-chip-bg, #e8eaf0);
  color: var(--preforms-chip-color, #1a1a1a);
}
.preforms-chip-remove {
  border: 0;
  background: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
}
`;

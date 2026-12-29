// Writes docs/theming.md from the tokens the library reads (`pnpm docs:theming`), or with
// `--check` fails when the committed page is out of date. The docs spec runs the same check.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { collectTokens } from "./theming-tokens.mjs";

const PAGE = new URL("../docs/theming.md", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

/** What each token does. A token the library reads without an entry here fails the build. */
const DESCRIPTIONS = {
  "--preforms-accent": "Accent colour: buttons, focus rings, the tick of checkboxes and radios, and the track of an on toggle.",
  "--preforms-array-pad": "Padding inside a field-array row.",
  "--preforms-backdrop": "Colour of the dim layer behind an open dialog.",
  "--preforms-border": "Border colour of cards, fieldsets, array rows and dividers.",
  "--preforms-card-body-pad": "Padding of a card fieldset's body.",
  "--preforms-card-header": "Background of a card fieldset's header.",
  "--preforms-card-header-pad": "Padding of a card fieldset's header.",
  "--preforms-chip-bg": "Background of a selected-option chip in a multiple select.",
  "--preforms-chip-color": "Text colour of a selected-option chip.",
  "--preforms-chips-max-height": "Height at which the chips of a multiple autocomplete start to scroll.",
  "--preforms-listbox-active": "Background of the option the arrow keys are on in a multiple autocomplete.",
  "--preforms-listbox-bg": "Background of the list of a multiple autocomplete.",
  "--preforms-listbox-color": "Text colour of the list of a multiple autocomplete.",
  "--preforms-listbox-max-height": "Height at which the list of a multiple autocomplete starts to scroll.",
  "--preforms-choice-checked": "Background of a checkbox or radio choice while it is checked.",
  "--preforms-choice-pad": "Padding of a checkbox or radio choice, to make the whole row a larger target.",
  "--preforms-control-pad": "Padding inside inputs, selects, textareas and buttons.",
  "--preforms-danger": "Error colour: messages, invalid borders and the error summary.",
  "--preforms-dialog-radius": "Corner radius of a dialog. Falls back to `--preforms-radius`.",
  "--preforms-dialog-width": "Width of a dialog.",
  "--preforms-field": "Background of text controls.",
  "--preforms-field-width": "Width of a native control inside its field.",
  "--preforms-focus-outline": "The outline drawn on a focused native control (a full `outline` value).",
  "--preforms-font-size-sm": "Font size of descriptions, hints, captions and lists.",
  "--preforms-form-actions-gap": "Gap between the buttons of a `FormActions` group.",
  "--preforms-gap": "Space between fields and blocks.",
  "--preforms-icon-gap": "Gap between an icon and its text in a label, title or hint.",
  "--preforms-line-height": "Line height of descriptions, hints, captions and lists.",
  "--preforms-list-prominent-bg": "Background of a list's prominent (total) row.",
  "--preforms-list-prominent-color": "Text colour of a list's prominent (total) row.",
  "--preforms-muted": "Colour of secondary text: descriptions, hints, captions and dividers.",
  "--preforms-on-accent": "Text colour on an accent-coloured button.",
  "--preforms-pill-radius": "Corner radius of a dialog's close button and a toggle's track (fully round by default).",
  "--preforms-radius": "Corner radius of cards, buttons, array rows and images.",
  "--preforms-row-field-flex": "The `flex` of each field in a `FormRow`.",
  "--preforms-row-select-flex": "The `flex` of a select in a `FormRow`, which is narrower than other fields.",
  "--preforms-row-select-width": "Column width of a select in an aligned `FormGrid` cell.",
  "--preforms-shadow": "Shadow of a dialog.",
  "--preforms-star-off": "Colour of an unselected rating star.",
  "--preforms-star-on": "Colour of a selected rating star.",
  "--preforms-surface": "Background of dialogs and details panels, and the thumb of a native toggle.",
};

const cell = (s) => s.replace(/\|/g, "\|");

export function renderPage() {
  const tokens = collectTokens();
  const missing = [...tokens.keys()].filter((t) => !DESCRIPTIONS[t]);
  if (missing.length) throw new Error(`Add a description in scripts/theming-docs.mjs for: ${missing.join(", ")}`);
  const stale = Object.keys(DESCRIPTIONS).filter((t) => !tokens.has(t));
  if (stale.length) throw new Error(`No longer read by the library, remove from scripts/theming-docs.mjs: ${stale.join(", ")}`);

  const rows = [...tokens].map(([name, { defaults }]) => {
    const fallback = [...defaults].map((d) => `\`${cell(d)}\``).join(" or ") || "none";
    return `| \`${name}\` | ${fallback} | ${cell(DESCRIPTIONS[name])} |`;
  });

  return `# Theming

Preforms is styled with CSS custom properties, so a theme is a few lines of CSS and needs no
build step. Every token has a default, so a form looks right with none set.

<!-- This table is generated: edit scripts/theming-docs.mjs, then run \`pnpm docs:theming\`. -->

## Overriding tokens

Set tokens on any ancestor of the form. On \`:root\` they apply to every form in the app; on
a wrapper they apply to the forms inside it.

\`\`\`css
:root {
  --preforms-accent: #7c3aed;
  --preforms-radius: 0.25rem;
}

.checkout-theme {
  --preforms-gap: 0.75rem;
}
\`\`\`

The Material renderer sets \`--preforms-danger\`, \`--preforms-radius\` and \`--preforms-accent\`
from your Material theme on the error summary, so Material forms follow it without extra work.
\`demo/theming.html\` shows light, dark and overridden themes side by side.

## Tokens

The default is the fallback written in the library's styles, which is what applies when the
token is not set.

| Token | Default | What it controls |
| --- | --- | --- |
${rows.join("\n")}
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const next = renderPage();
  if (process.argv.includes("--check")) {
    const current = readFileSync(PAGE, "utf8").replace(/\r\n/g, "\n");
    if (current !== next) {
      console.error("docs/theming.md is out of date. Run `pnpm docs:theming`.");
      process.exit(1);
    }
  } else {
    writeFileSync(PAGE, next);
    console.log("Wrote docs/theming.md");
  }
}

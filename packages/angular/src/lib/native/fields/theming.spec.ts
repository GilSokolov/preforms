import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CHOICE_STYLES, CONTROL_STYLES, FORM_FIELD_STYLES, TOGGLE_STYLES } from "./native-styles";
import { describe, expect, it } from "vitest";

// Style sources are plain text; assert the token contract without a browser.
const lib = join(__dirname, "../..");
const dirs = [join(lib, "native/fields"), join(lib, "core/fields")];

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? files(join(dir, e.name))
      : /\.(ts|css|scss)$/.test(e.name) && !/\.spec\./.test(e.name)
        ? [join(dir, e.name)]
        : [],
  );
}
const sources = dirs.flatMap(files).map((f) => [f, readFileSync(f, "utf8")]);
const all = sources.map(([, s]) => s).join("\n");

const FALLBACKS: Record<string, string> = {
  "--preforms-border": "color-mix(in srgb, currentColor 25%, transparent)",
  "--preforms-radius": "0.5rem",
  "--preforms-field": "Field",
  "--preforms-surface": "Canvas",
  "--preforms-muted": "color-mix(in srgb, currentColor 60%, transparent)",
  "--preforms-danger": "#dc2626",
  "--preforms-accent": "AccentColor",
  "--preforms-on-accent": "AccentColorText",
  "--preforms-gap": "1rem",
  "--preforms-control-pad": "0.5rem",
  "--preforms-dialog-width": "min(90vw, 500px)",
  "--preforms-backdrop": "rgb(0 0 0 / 0.45)",
  "--preforms-pill-radius": "999px",
  "--preforms-array-pad": "0.5rem",
  "--preforms-font-size-sm": "0.85rem",
  "--preforms-line-height": "1.4",
  "--preforms-shadow": "0 8px 24px rgb(0 0 0 / 0.2)",
};

describe("theming tokens", () => {
  it("never declares a token (consumers set them on an ancestor)", () => {
    expect(all).not.toMatch(/^\s*--preforms-(?!row-)[a-z-]+\s*:/m);
  });

  it.each(Object.entries(FALLBACKS))(
    "%s uses its documented fallback",
    (name, fallback) => {
      const uses = all.split(`var(${name}, `).slice(1);
      expect(uses.length).toBeGreaterThan(0);
      for (const rest of uses) expect(rest.startsWith(`${fallback})`)).toBe(true);
    },
  );

  it("no longer references the removed legacy variables", () => {
    expect(all).not.toMatch(
      /--(form-description-color|form-image-radius|divider-color|divider-label-color)/,
    );
  });

  it("draws the array move buttons with currentColor and tokens", () => {
    const html = readFileSync(
      join(lib, "core/fields/advanced/field-array/array.component.html"),
      "utf8",
    );
    expect(html).toContain('stroke="currentColor"');
    expect(html).not.toContain("grey");
    expect(all).toMatch(
      /\.preforms-array-move button:focus-visible \{[^}]*var\(--preforms-accent/,
    );
  });

  it("does not depend on @angular/cdk", () => {
    const html = readFileSync(
      join(lib, "core/fields/advanced/field-array/array.component.html"),
      "utf8",
    );
    expect(html).not.toMatch(/cdk/i);
  });

  it("keeps the demo page in sync with the shipped styles", () => {
    // A Windows checkout can have CRLF line endings; the styles are written with LF.
    const demo = readFileSync(join(__dirname, "../../../../demo/theming.html"), "utf8").replace(/\r\n/g, "\n");
    for (const css of [CONTROL_STYLES, CHOICE_STYLES, TOGGLE_STYLES, FORM_FIELD_STYLES])
      expect(demo).toContain(css);
  });

  // A11Y-9: these are text checks (jsdom has no media queries); the mutation check
  // is deleting the rule, which fails the matching spec.
  describe("reduced motion and forced colors", () => {
    const src = (rel: string) => readFileSync(join(lib, rel), "utf8");

    it("every animation is switched off under prefers-reduced-motion", () => {
      for (const [file, css] of sources) {
        if (/\banimation\s*:|\btransition\s*:|@keyframes/.test(css))
          expect(css, file).toMatch(/prefers-reduced-motion:\s*reduce/);
      }
      const material = src("material/fields/dialog.component.ts");
      expect(material).toMatch(
        /prefers-reduced-motion:\s*reduce\)\s*\{[^}]*\.preforms-mat-dialog\[open\]\s*\{\s*animation:\s*none/,
      );
    });

    it("an invalid control is not marked by colour alone in forced colors", () => {
      expect(CONTROL_STYLES).toMatch(
        /@media \(forced-colors: active\)\s*\{[^@]*\.preforms-input\[aria-invalid="true"\][^}]*border-width:\s*3px/,
      );
    });

    it("dialogs keep an outline in forced colors, where the shadow is dropped", () => {
      for (const rel of [
        "native/fields/dialog.component.ts",
        "material/fields/dialog.component.ts",
      ])
        expect(src(rel), rel).toMatch(
          /@media \(forced-colors: active\)\s*\{[^}]*\{[^}]*border:\s*1px solid CanvasText/,
        );
    });
  });

  it("controls inherit colour and font", () => {
    expect(CONTROL_STYLES).toMatch(/color: inherit;/);
    expect(CONTROL_STYLES).toMatch(/font: inherit;/);
  });
});

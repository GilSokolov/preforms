import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

// I18N-4: the component styles use logical properties, so a form follows `dir="rtl"` by itself.
// This reads the source of every component under core, native and material, and fails on a
// physical left/right property that would not flip.
const PHYSICAL = [
  /\b(margin|padding)-(left|right)\s*:/,
  /\bborder-(left|right)(-\w+)?\s*:/,
  /\bborder-(top|bottom)-(left|right)-radius\s*:/,
  /(^|[\s;{])(left|right)\s*:/,
  /\btext-align\s*:\s*(left|right)\b/,
  /\bfloat\s*:\s*(left|right)\b/,
  /\btranslateX\(/,
];

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sources(path);
    return /\.ts$/.test(name) && !/\.spec\.ts$/.test(name) ? [path] : [];
  });
}

/** The CSS between the backticks of each `styles` entry, which is where the rules live. */
function css(file: string): string {
  const text = readFileSync(file, "utf-8");
  // the shared native styles are exported constants, all CSS
  if (file.endsWith("native-styles.ts")) return text;
  return [...text.matchAll(/styles:\s*\[?\s*`([\s\S]*?)`/g)].map((m) => m[1]).join("\n");
}

describe("component styles", () => {
  const files = ["core", "native", "material"].flatMap((d) => sources(resolve(__dirname, d)));

  it("finds the component sources", () => {
    expect(files.length).toBeGreaterThan(20);
  });

  it.each(files.map((f) => [f.slice(__dirname.length + 1), f]))(
    "%s uses logical properties",
    (_name, file) => {
      const styles = css(file);
      for (const pattern of PHYSICAL) expect(styles).not.toMatch(pattern);
    },
  );
});

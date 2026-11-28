import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.spec.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.spec.ts", "src/**/index.ts"],
      reporter: ["text-summary", "json-summary", "html"],
      // Just under the measured numbers (2026-11-20: 84.8 / 94.6 / 80.3 / 84.8), so a drop fails CI.
      thresholds: { statements: 82, branches: 92, functions: 78, lines: 82 },
    },
  },
});

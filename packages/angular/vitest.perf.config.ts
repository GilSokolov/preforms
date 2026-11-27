import { defineConfig } from "vitest/config";
import base from "./vitest.config";

// PERF-1: `pnpm bench` runs `src/perf/*.perf.ts`, which `pnpm test` skips. Not `mergeConfig`:
// it would add this pattern to the unit specs instead of replacing them.
export default defineConfig({
  ...base,
  test: { ...base.test, include: ["src/perf/**/*.perf.ts"] },
});

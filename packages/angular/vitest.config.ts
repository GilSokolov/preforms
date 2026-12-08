import angular from "@analogjs/vite-plugin-angular";
import { defineConfig } from "vitest/config";
import { resolve } from "path";

export default defineConfig({
  // Runs Angular's JIT transform, so signal inputs and outputs (`input()`, `output()`)
  // are registered as inputs; plain esbuild leaves them invisible to the template.
  plugins: [angular({ jit: true, tsconfig: resolve(__dirname, "tsconfig.spec.json") })],
  resolve: {
    alias: {
      "@preforms/ts": resolve(__dirname, "../ts/src/index.ts"),
      "@preforms/angular/core": resolve(__dirname, "src/lib/core/index.ts"),
      "@preforms/angular/router": resolve(__dirname, "src/lib/router/index.ts"),
      "@preforms/angular/debug": resolve(__dirname, "src/lib/debug/index.ts"),
      "@preforms/angular/testing": resolve(__dirname, "src/lib/testing/index.ts"),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.spec.ts"],
    setupFiles: ["./vitest.setup.ts"],
  },
});

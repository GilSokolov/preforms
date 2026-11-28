import { defineConfig } from "vitest/config";
import { resolve } from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@preforms/ts": resolve(__dirname, "../ts/src/index.ts"),
      "@preforms/angular/core": resolve(__dirname, "src/lib/core/index.ts"),
      "@preforms/angular/router": resolve(__dirname, "src/lib/router/index.ts"),
      "@preforms/angular/debug": resolve(__dirname, "src/lib/debug/index.ts"),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.spec.ts"],
    setupFiles: ["./vitest.setup.ts"],
  },
});

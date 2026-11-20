import { defineConfig, devices } from "@playwright/test";

// TEST-13: browser tests against the example app. `pnpm test:e2e` starts the dev
// server itself on its own port (4200 is commonly taken by other Angular apps), or
// reuses one already running there outside CI.
const PORT = 4310;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? 1 : 0,
  reporter: process.env["CI"] ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm --filter example-app start --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env["CI"],
    timeout: 240_000,
  },
});

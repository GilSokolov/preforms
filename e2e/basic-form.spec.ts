import { expect, test } from "@playwright/test";

// The example app's "basic form": a required name, an email and a Save button. The page
// prints whatever `(submittedData)` emits into the result viewer.
test.describe("basic form example", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/examples/basic-form", { waitUntil: "networkidle" });
    await expect(page.getByLabel("Full name")).toBeVisible();
  });

  test("renders the fields", async ({ page }) => {
    await expect(page.getByLabel("Full name")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByRole("button", { name: "Save" })).toBeVisible();
  });

  test("an empty submit shows the required error and emits nothing", async ({ page }) => {
    await page.getByRole("button", { name: "Save" }).click();

    await expect(page.locator(".preforms-field-error", { hasText: /required/i }).first())
      .toBeVisible();
    await expect(page.locator("result-viewer")).toHaveText("");
  });

  test("a valid submit emits the typed values", async ({ page }) => {
    await page.getByLabel("Full name").fill("Ann Lee");
    await page.getByLabel("Email").fill("ann@example.com");
    await page.getByRole("button", { name: "Save" }).click();

    const result = page.locator("result-viewer");
    await expect(result).toContainText("Ann Lee");
    await expect(result).toContainText("ann@example.com");
  });

  test("the error clears once the field is filled", async ({ page }) => {
    await page.getByRole("button", { name: "Save" }).click();
    const error = page.locator(".preforms-field-error", { hasText: /required/i }).first();
    await expect(error).toBeVisible();

    await page.getByLabel("Full name").fill("Ann");

    await expect(error).toBeHidden();
  });
});

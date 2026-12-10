import { expect, test } from "@playwright/test";

// The "Describe a form" example: a scripted stand-in for a model writes a form whose first
// version has a mistake, the repair loop sends it back, and the corrected form renders.
test.describe("describe a form example", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/examples/generate-form", { waitUntil: "networkidle" });
    await expect(page.getByLabel("Describe a form")).toBeVisible();
  });

  test("shows the problem it sent back, then renders the valid form", async ({ page }) => {
    await page.getByRole("button", { name: "Generate form" }).click();

    const attempts = page.getByRole("region", { name: "Attempts" });
    await expect(attempts).toContainText("2 problem(s)");
    await expect(attempts).toContainText("compnay");
    await expect(attempts).toContainText("Valid.");

    const form = page.getByRole("region", { name: "Generated form" });
    await expect(form.getByLabel("Email")).toBeVisible();
    await expect(form.getByRole("button", { name: "Sign up" })).toBeVisible();
  });

  test("the generated trigger works: a team plan shows the company field", async ({ page }) => {
    await page.getByRole("button", { name: "Generate form" }).click();
    const form = page.getByRole("region", { name: "Generated form" });
    await expect(form.getByLabel("Plan")).toBeVisible();
    await expect(form.getByLabel("Company")).toBeHidden();

    await form.getByLabel("Plan").selectOption("team");
    await expect(form.getByLabel("Company")).toBeVisible();
  });

  test("another description gets the other form", async ({ page }) => {
    await page.getByLabel("Describe a form").fill("A feedback survey");
    await page.getByRole("button", { name: "Generate form" }).click();
    await expect(page.getByRole("region", { name: "Generated form" }).getByLabel("Comments")).toBeVisible();
  });
});

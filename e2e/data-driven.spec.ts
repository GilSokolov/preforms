import { expect, test } from "@playwright/test";

// The "Data-driven" examples: a form from JSON, a server that checks the value, normalizeForm,
// and a class-built form read back from its own JSON.
test.describe("data-driven examples", () => {
  test("json-form renders the JSON and refuses a broken trigger target", async ({ page }) => {
    await page.goto("/examples/json-form", { waitUntil: "networkidle" });
    await expect(page.getByLabel("Email")).toBeVisible();

    const source = page.getByLabel("Form JSON");
    const json = (await source.inputValue()).replaceAll('"target": "company"', '"target": "compnay"');
    await source.fill(json);
    await page.getByRole("button", { name: "Render form" }).click();

    await expect(page.getByRole("alert")).toContainText("The form was not rendered");
    await expect(page.getByLabel("Email")).toHaveCount(0);
  });

  test("server-validation rejects a tampered request and accepts the form", async ({ page }) => {
    await page.goto("/examples/server-validation", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Send a tampered request" }).click();
    await expect(page.getByLabel("Server answer")).toContainText("Rejected");
    await expect(page.getByLabel("Server answer")).toContainText("isAdmin");

    await page.getByLabel("Email").fill("ann@example.com");
    await page.getByLabel("Age").fill("30");
    await page.getByLabel("Plan").selectOption("team");
    await page.getByRole("button", { name: "Sign up" }).click();
    await expect(page.getByLabel("Server answer")).toContainText("Accepted");
    await expect(page.locator("result-viewer")).toContainText('"age": 30');
  });

  test("normalize-form fills in ids and labels", async ({ page }) => {
    await page.goto("/examples/normalize-form", { waitUntil: "networkidle" });
    await expect(page.getByLabel("Normalized form")).toContainText('"label": "Email"');
    await expect(page.getByLabel("Normalized form")).toContainText('"id": "size"');
  });

  test("model-to-json: the form read back from its JSON submits the same value", async ({ page }) => {
    const submit = async (from: "Code" | "JSON") => {
      await page.getByRole("button", { name: from, exact: true }).click();
      await page.getByLabel("Full name").fill("Ann Lee");
      await page.getByLabel("Email").fill("ann@example.com");
      await page.getByRole("button", { name: "Save" }).click();
      await expect(page.locator("result-viewer")).toContainText("ann@example.com");
      return page.locator("result-viewer").innerText();
    };
    await page.goto("/examples/model-to-json", { waitUntil: "networkidle" });
    const fromCode = await submit("Code");
    const fromJson = await submit("JSON");
    expect(fromCode).toContain("ann@example.com");
    expect(fromJson).toBe(fromCode);
  });
});

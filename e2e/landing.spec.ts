import { expect, test } from "@playwright/test";

test("landing page loads in Arabic", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("محفظة");
});

test("legal privacy page", async ({ page }) => {
  await page.goto("/legal/privacy");
  await expect(page.locator("h1")).toContainText("الخصوصية");
});

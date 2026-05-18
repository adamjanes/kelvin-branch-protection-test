import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Kelvin/);
  await expect(page).toHaveScreenshot("home.png");
});

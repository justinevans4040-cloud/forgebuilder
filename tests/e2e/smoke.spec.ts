import { test, expect } from "@playwright/test";

/**
 * Smoke outline for generated apps. Run from examples/ai-ml after `npm run dev`:
 *   npx playwright test ../../tests/e2e/smoke.spec.ts
 * Requires Playwright installed in the example or root.
 */
test.describe.configure({ mode: "serial" });

test.skip(!process.env.FORGE_E2E, "Set FORGE_E2E=1 and start Vite on :5173");

test("onboarding → Spanish → lesson → check → TF preview → progress", async ({ page }) => {
  await page.goto("http://127.0.0.1:5173/");
  await expect(page.getByText("ForgeFront Systems")).toBeVisible();
  await page.getByRole("button", { name: "Español" }).click();
  await page.getByRole("button", { name: /Empezar|Start/ }).click();
  await page.getByRole("link", { name: /Abrir|Open/ }).click();
  await page.getByRole("button", { name: /Continuar|Continue/ }).click();
});

import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem("ff-e2e-seeded") === "1") return;
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("forgefront:learner:")) localStorage.removeItem(key);
    }
    sessionStorage.setItem("ff-e2e-seeded", "1");
  });
});

test("learning loop smoke", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("ff-company")).toHaveText("ForgeFront Systems");
  await expect(page.getByTestId("ff-emblem")).toBeVisible();
  await expect(page.getByTestId("ff-emblem-hero")).toBeVisible();
  await page.getByTestId("ff-locale-es").click();
  await page.getByTestId("ff-onboarding-cta").click();
  await expect(page.getByTestId("ff-home")).toBeVisible();
  await page.getByTestId("ff-open-lesson").click();

  for (const type of ["theory", "mental_model", "example"]) {
    await expect(page.getByTestId(`ff-lesson-block-${type}`)).toBeAttached();
    await page.getByTestId("ff-lesson-continue").click();
  }

  await expect(page.getByTestId("ff-lesson-block-simulation")).toBeAttached();
  await page.getByTestId("ff-lesson-sim-next").click();
  await page.getByTestId("ff-lesson-sim-next").click();
  await page.getByTestId("ff-lesson-continue").click();

  await page.getByTestId("ff-choice-q1-b").click();
  await page.getByTestId("ff-lesson-submit-check").click();

  await page.getByTestId("ff-lesson-tf-preview-cta").click();
  await expect(page.getByTestId("ff-lesson-tf-preview-uri")).toContainText(
    "terminalforge://launch?token=",
  );
  await page.getByTestId("ff-lesson-continue").click();

  await page.getByTestId("ff-lesson-reflection").fill("Generated-app smoke reflection");
  await page.getByTestId("ff-lesson-continue").click();

  await page.getByTestId("ff-nav-progress").click();
  await expect(page.getByTestId("ff-progress-state")).toContainText(/Dominado|Mastered/);
});

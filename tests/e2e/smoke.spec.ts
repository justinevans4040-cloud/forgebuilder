import {
  test,
  expect,
  TestIds,
  completeOnboardingSpanish,
  walkLearningLoop,
  assertProgressPersisted,
} from "./helpers";

/**
 * Golden-path smoke for ForgeBuilder subject apps.
 * This is the contract every future generated app must still pass.
 */
test.describe("ForgeFront subject-app learning loop", () => {
  test("onboarding → Spanish → lesson → check → TF preview → progress persists", async ({
    page,
  }) => {
    await completeOnboardingSpanish(page);

    const handoff = await walkLearningLoop(page);
    expect(handoff).toMatch(/^forge-tf-preview:\/\//);

    await assertProgressPersisted(page);

    // Company name must never drift in chrome
    await expect(page.getByTestId(TestIds.company)).toHaveText("ForgeFront Systems");
  });

  test("settings can switch language after onboarding", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId(TestIds.localeEn).click();
    await page.getByTestId(TestIds.onboardingCta).click();
    await page.getByTestId(TestIds.navSettings).click();
    await expect(page.getByTestId(TestIds.settings)).toBeVisible();
    await page.getByTestId(TestIds.localeEs).click();
    await expect(page.getByTestId(TestIds.navHome)).toContainText("Inicio");
  });

  test("sidebar honesty: Foundations live, planned disabled, Labs focuses TF", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByTestId(TestIds.localeEn).click();
    await page.getByTestId(TestIds.onboardingCta).click();

    const foundations = page.getByTestId(TestIds.navModule("foundations"));
    await expect(foundations).toBeVisible();
    await expect(foundations).toHaveAttribute("href", "/?module=foundations");

    const ethics = page.getByTestId(TestIds.navModule("ethics"));
    await expect(ethics).toBeVisible();
    await expect(ethics).toHaveAttribute("aria-disabled", "true");
    await expect(ethics).toContainText(/soon/i);
    await expect(ethics.locator("xpath=self::a")).toHaveCount(0);

    await page.getByTestId(TestIds.navLabs).click();
    await expect(page).toHaveURL(/\?focus=tf/);
    await expect(page.getByTestId(TestIds.homeTf)).toBeVisible();
  });
});

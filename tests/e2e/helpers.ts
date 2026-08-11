import { test as base, expect, type Page } from "@playwright/test";
import { TestIds } from "../../packages/test-utils/src/testIds.ts";

export { expect, TestIds };

/** Fresh learner storage once per browser context — not on every reload. */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(() => {
      try {
        if (sessionStorage.getItem("ff-e2e-seeded") === "1") return;
        for (const key of Object.keys(localStorage)) {
          if (key.startsWith("forgefront:learner:")) localStorage.removeItem(key);
        }
        sessionStorage.setItem("ff-e2e-seeded", "1");
      } catch {
        /* ignore */
      }
    });
    await use(page);
  },
});

export async function completeOnboardingSpanish(page: Page): Promise<void> {
  await page.goto("/");
  await expect(page.getByTestId(TestIds.company)).toHaveText("ForgeFront Systems");
  await expect(page.getByTestId(TestIds.onboarding)).toBeVisible();
  await page.getByTestId(TestIds.localeEs).click();
  await page.getByTestId(TestIds.onboardingCta).click();
  await expect(page.getByTestId(TestIds.home)).toBeVisible();
  await expect(page.getByTestId(TestIds.navHome)).toContainText("Inicio");
}

export async function walkLearningLoop(page: Page): Promise<string> {
  await page.getByTestId(TestIds.openLesson).click();
  await expect(page.getByTestId(TestIds.lesson)).toBeVisible();

  // theory → mental_model → example
  for (const type of ["theory", "mental_model", "example"] as const) {
    await expect(page.getByTestId(`ff-lesson-block-${type}`)).toBeAttached();
    await page.getByTestId(TestIds.lessonContinue).click();
  }

  // simulation: two steps then continue
  await expect(page.getByTestId("ff-lesson-block-simulation")).toBeAttached();
  await page.getByTestId(TestIds.lessonSimNext).click();
  await page.getByTestId(TestIds.lessonSimNext).click();
  await page.getByTestId(TestIds.lessonContinue).click();

  // check: correct answer is choice b
  await expect(page.getByTestId("ff-lesson-block-check")).toBeAttached();
  await page.getByTestId(TestIds.lessonChoice("q1", "b")).click();
  await page.getByTestId(TestIds.lessonSubmitCheck).click();

  // terminal forge preview
  await expect(page.getByTestId("ff-lesson-block-terminal_forge")).toBeAttached();
  await page.getByTestId(TestIds.lessonTfPreviewCta).click();
  const uri = page.getByTestId(TestIds.lessonTfPreviewUri);
  await expect(uri).toBeVisible();
  const handoff = (await uri.textContent()) ?? "";
  expect(handoff.startsWith("forge-tf-preview://")).toBeTruthy();
  await page.getByTestId(TestIds.lessonContinue).click();

  // reflection → mastered
  await expect(page.getByTestId("ff-lesson-block-reflection")).toBeAttached();
  await page.getByTestId(TestIds.lessonReflection).fill(
    "E2E foundation reflection — apply the model under pressure.",
  );
  await page.getByTestId(TestIds.lessonContinue).click();

  return handoff;
}

export async function assertProgressPersisted(page: Page): Promise<void> {
  await page.getByTestId(TestIds.navProgress).click();
  await expect(page.getByTestId(TestIds.progress)).toBeVisible();
  await expect(page.getByTestId(TestIds.progressState)).toContainText(/Dominado|Mastered/);
  await expect(page.getByTestId("ff-progress-reflection")).toContainText("E2E foundation");

  // reload — localStorage must keep state
  await page.reload();
  await expect(page.getByTestId(TestIds.progressState)).toContainText(/Dominado|Mastered/);
}

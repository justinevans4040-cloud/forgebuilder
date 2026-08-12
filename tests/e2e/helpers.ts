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
        indexedDB.deleteDatabase("forgefront-learner");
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
  await expect(page.getByTestId("ff-course-landing")).toBeVisible();
}

/** Course home → Foundations chapter opener (where Open lesson lives). */
export async function enterFirstChapter(page: Page): Promise<void> {
  const enter = page.getByTestId("ff-enter-first-module");
  if ((await enter.count()) > 0) {
    await enter.click();
  } else {
    await page.getByTestId(TestIds.navModule("foundations")).click();
  }
  await expect(page.getByTestId("ff-module-landing")).toBeVisible();
  await expect(page.getByTestId(TestIds.openLesson)).toBeVisible();
}

export async function walkLearningLoop(page: Page): Promise<string> {
  await enterFirstChapter(page);
  await page.getByTestId(TestIds.openLesson).click();
  await expect(page.getByTestId(TestIds.lesson)).toBeVisible();

  for (const type of ["theory", "mental_model", "example"] as const) {
    await expect(page.getByTestId(`ff-lesson-block-${type}`)).toBeAttached();
    await page.getByTestId(TestIds.lessonContinue).click();
  }

  await expect(page.getByTestId("ff-lesson-block-simulation")).toBeAttached();
  await page.getByTestId("ff-sim-choice-step-1-b").click();
  await page.getByTestId(TestIds.lessonSimNext).click();
  await page.getByTestId("ff-sim-choice-step-2-a").click();
  await page.getByTestId(TestIds.lessonSimNext).click();
  await page.getByTestId("ff-sim-choice-step-3-c").click();
  await page.getByTestId(TestIds.lessonSimNext).click();
  await page.getByTestId(TestIds.lessonContinue).click();

  await expect(page.getByTestId("ff-lesson-block-check")).toBeAttached();
  await page.getByTestId(TestIds.lessonChoice("q1", "b")).click();
  await page.getByTestId(TestIds.lessonChoice("q2", "c")).click();
  await page.getByTestId(TestIds.lessonChoice("q3", "a")).click();
  await page.getByTestId(TestIds.lessonChoice("q4", "b")).click();
  await page.getByTestId(TestIds.lessonChoice("q5", "c")).click();
  await page.getByTestId(TestIds.lessonSubmitCheck).click();

  await expect(page.getByTestId("ff-lesson-block-terminal_forge")).toBeAttached();
  await page.getByTestId(TestIds.lessonTfPreviewCta).click();
  const uri = page.getByTestId(TestIds.lessonTfPreviewUri);
  await expect(uri).toBeVisible();
  const handoff = (await uri.textContent()) ?? "";
  expect(handoff.includes("terminalforge://launch?token=")).toBeTruthy();
  await page.getByTestId(TestIds.lessonContinue).click();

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
  await expect(page.getByTestId(TestIds.progressState)).toContainText(
    /Comprobado|Checked|Quiz listo|Dominado|Mastered|Quedó fijo|Locked in/,
  );
  await expect(page.getByTestId("ff-progress-reflection")).toContainText("E2E foundation");

  await page.reload();
  await expect(page.getByTestId(TestIds.progressState)).toContainText(
    /Comprobado|Checked|Quiz listo|Dominado|Mastered|Quedó fijo|Locked in/,
  );
}

export async function openSecondFoundationsLesson(page: Page): Promise<void> {
  await page.getByTestId(TestIds.navModule("foundations")).click();
  await expect(page.getByTestId("ff-module-lessons")).toBeVisible();
  await expect(page.getByTestId("ff-open-lesson-types-of-ml")).toBeVisible();
  await page.getByTestId("ff-open-lesson-types-of-ml").click();
  await expect(page.getByTestId(TestIds.lesson)).toBeVisible();
  await expect(page.getByTestId("ff-lesson-id-types-of-ml")).toBeAttached();
  await expect(page.getByTestId("ff-lesson-block-theory")).toBeAttached();
}

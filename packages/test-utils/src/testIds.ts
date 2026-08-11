/**
 * Stable data-testid contract for ForgeFront subject apps.
 * Keep in sync with templates/subject-app and examples/* pages.
 * Playwright and future visual regression depend on these IDs.
 */
export const TestIds = {
  company: "ff-company",
  brand: "ff-brand",
  shell: "ff-shell",
  navHome: "ff-nav-home",
  navProgress: "ff-nav-progress",
  navSettings: "ff-nav-settings",
  onboarding: "ff-onboarding",
  localeEn: "ff-locale-en",
  localeEs: "ff-locale-es",
  onboardingCta: "ff-onboarding-cta",
  home: "ff-home",
  openLesson: "ff-open-lesson",
  lesson: "ff-lesson",
  lessonContinue: "ff-lesson-continue",
  lessonSimNext: "ff-lesson-sim-next",
  lessonSubmitCheck: "ff-lesson-submit-check",
  lessonChoice: (itemId: string, choiceId: string) =>
    `ff-choice-${itemId}-${choiceId}`,
  lessonCheckResult: "ff-lesson-check-result",
  lessonTfPreviewCta: "ff-lesson-tf-preview-cta",
  lessonTfPreviewUri: "ff-lesson-tf-preview-uri",
  lessonReflection: "ff-lesson-reflection",
  progress: "ff-progress",
  progressState: "ff-progress-state",
  settings: "ff-settings",
} as const;

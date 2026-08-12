import {
  test,
  expect,
  TestIds,
  completeOnboardingSpanish,
  walkLearningLoop,
  assertProgressPersisted,
  openSecondFoundationsLesson,
  enterFirstChapter,
} from "./helpers";

/**
 * Golden-path smoke for ForgeBuilder subject apps.
 * This is the contract every future generated app must still pass.
 */
test.describe("ForgeFront subject-app learning loop", () => {
  test("onboarding → Spanish → lesson → check → TF launch URI → progress persists", async ({
    page,
  }) => {
    await completeOnboardingSpanish(page);

    const handoff = await walkLearningLoop(page);
    expect(handoff).toMatch(/terminalforge:\/\/launch\?token=/);

    await assertProgressPersisted(page);

    await expect(page.getByTestId(TestIds.company)).toHaveText("ForgeFront Systems");
  });

  test("lesson opens as a chapter: prose leads, figure stays compact", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId(TestIds.localeEn).click();
    await page.getByTestId(TestIds.onboardingCta).click();
    await expect(page.getByTestId("ff-course-landing")).toBeVisible();
    await expect(page.getByTestId(TestIds.systemMap)).toBeVisible();
    await enterFirstChapter(page);
    await page.getByTestId(TestIds.openLesson).click();
    await expect(page.getByTestId("ff-chapter-spread")).toBeVisible();
    await expect(page.getByTestId("ff-panel-title")).toHaveText(/The idea|La idea/i);
    await expect(page.locator(".chapter-title")).toBeVisible();
    await expect(page.locator(".chapter-deck")).toBeVisible();
    const box = await page.locator(".scene-frame").boundingBox();
    expect(box).toBeTruthy();
    expect(box!.height).toBeGreaterThan(250);
    expect(box!.height).toBeLessThan(360);
    expect(box!.width).toBeGreaterThan(250);
    expect(box!.width).toBeLessThan(360);
    await expect(page.getByTestId("ff-scene-embers")).toBeAttached();
    await expect(page.getByTestId("ff-figure-caption")).toBeVisible();
    await page.getByTestId(TestIds.glossTerm("decision")).first().hover();
    await expect(page.getByTestId(TestIds.glossPop("decision")).first()).toBeVisible();
    await expect(page.getByTestId(TestIds.glossPop("decision")).first()).toContainText(/action you take|acción que tomas/i);
  });

  test("content loader renders a second foundations lesson", async ({ page }) => {
    await completeOnboardingSpanish(page);
    await openSecondFoundationsLesson(page);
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

  test("sidebar honesty: all AI/ML modules live, Labs focuses TF", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByTestId(TestIds.localeEn).click();
    await page.getByTestId(TestIds.onboardingCta).click();

    await page.getByTestId(TestIds.navHome).click();
    await expect(page.getByTestId("ff-course-landing")).toBeVisible();
    await expect(page.getByTestId("ff-landing-quote")).toBeVisible();
    await expect(page.getByTestId("ff-home-featured")).toHaveCount(0);

    const foundations = page.getByTestId(TestIds.navModule("foundations"));
    await expect(foundations).toBeVisible();
    await expect(foundations).toHaveAttribute("href", "/?module=foundations");

    for (const id of [
      "foundations",
      "data-features",
      "model-training",
      "evaluation",
      "neural-networks",
      "mlops",
      "ethics",
      "certification",
    ]) {
      const link = page.getByTestId(TestIds.navModule(id));
      await expect(link).toHaveAttribute("href", `/?module=${id}`);
    }

    await page.getByTestId(TestIds.navLabs).click();
    await expect(page).toHaveURL(/\?focus=tf/);
    await expect(page.getByTestId(TestIds.homeTf)).toBeVisible();

    await page.getByTestId(TestIds.navModule("neural-networks")).click();
    await expect(page.getByTestId("ff-active-module")).toContainText("neural-networks");
    // Course map / module switch must land at top — featured change is visible.
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeLessThan(80);
    await expect(page.getByTestId("ff-home-featured")).toBeInViewport();
    const thumbs = page.locator("[data-testid=ff-module-lessons] [data-testid^=ff-track-]");
    await expect(thumbs).toHaveCount(3);
    const kinds = await thumbs.evaluateAll((els) =>
      els.map((el) => el.getAttribute("data-testid")),
    );
    expect(new Set(kinds).size).toBe(3);
    expect(kinds).toEqual(
      expect.arrayContaining([
        "ff-track-layers",
        "ff-track-backprop",
        "ff-track-lock",
      ]),
    );
    // Featured uses hero art — never the same thumb as an Up Next card.
    await expect(
      page.locator("[data-testid=ff-home-featured] .featured-split [data-testid=ff-track-hero]"),
    ).toBeVisible();

    // Course map is text navigation — no recycled module thumbnails.
    await expect(page.getByTestId("ff-system-node-ethics")).toBeVisible();
    await expect(
      page.locator("[data-testid=ff-system-map] [data-testid^=ff-track-]"),
    ).toHaveCount(0);
    await page.getByTestId("ff-system-node-ethics").click();
    await expect(page.getByTestId("ff-active-module")).toContainText("ethics");
    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(80);

    await page.getByTestId("ff-open-lesson").click();
    await expect(page.getByTestId("ff-lesson-id-ethics-01")).toBeAttached();
    // Advance to Picture this — prose only, no recycled diamond figure.
    await page.getByTestId("ff-lesson-continue").click();
    await expect(page.getByTestId("ff-lesson-block-mental_model")).toBeAttached();
    await expect(page.getByTestId("ff-mental-model-prose")).toBeVisible();
    await expect(page.getByTestId("ff-figure-three-layers")).toHaveCount(0);

    await page.getByTestId(TestIds.navModule("neural-networks")).click();
    await page.getByTestId("ff-nav-terms").click();
    await expect(page.getByTestId("ff-terms-list")).toBeVisible();
    await expect(page.getByTestId("ff-term-card-ml")).toContainText(/Machine learning|Aprendizaje/i);
    await expect(page.getByTestId("ff-terms")).toContainText(/this app only|solo esta app/i);

    await page.getByTestId(TestIds.navModule("ethics")).click();
    await expect(page.getByTestId("ff-active-module")).toContainText("ethics");
    await expect(page.getByTestId("ff-open-lesson")).toBeVisible();

    await page.getByTestId(TestIds.navModule("certification")).click();
    await page.getByTestId("ff-open-lesson").click();
    await expect(page.getByTestId("ff-lesson-id-cert-exam-01")).toBeAttached();
    await expect(page.getByTestId("ff-cert-locked")).toBeVisible();

    await page.getByTestId(TestIds.navCredential).click();
    await expect(page.getByTestId("ff-credential-locked")).toBeVisible();
  });

  test("module exams stay locked until that module’s lessons are mastered", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByTestId(TestIds.localeEn).click();
    await page.getByTestId(TestIds.onboardingCta).click();
    await expect(page.getByTestId("ff-home-identity")).toContainText(
      "ForgeFront Systems, a Wake Industries company",
    );

    await page.getByTestId(TestIds.navModule("foundations")).click();
    await expect(page.getByTestId("ff-open-lesson-foundations-exam-01")).toContainText(
      /Locked — finish the lessons first/i,
    );
    await page.getByTestId("ff-open-lesson-foundations-exam-01").click();
    await expect(page.getByTestId("ff-lesson-id-foundations-exam-01")).toBeAttached();
    await expect(page.getByTestId("ff-exam-locked")).toBeVisible();
    await expect(page.locator(".exam-item")).toHaveCount(0);
    await expect(page.getByTestId("ff-lesson-submit-check")).toHaveCount(0);

    await page.goto("/lesson/ethics-exam-01");
    await expect(page.getByTestId("ff-lesson-id-ethics-exam-01")).toBeAttached();
    await expect(page.getByTestId("ff-exam-locked")).toBeVisible();
    await expect(page.locator(".choice")).toHaveCount(0);
  });

  test("capstone pass mints a local completion credential", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByTestId(TestIds.localeEn).click();
    await page.getByTestId(TestIds.onboardingCta).click();

    await page.evaluate(async () => {
      const key = "forgefront:learner:ai-ml";
      const raw = localStorage.getItem(key);
      if (!raw) throw new Error("missing learner snapshot");
      const snap = JSON.parse(raw) as {
        lessons: Record<string, unknown>;
      };
      const teaching = [
        "sample-lesson-01",
        "types-of-ml",
        "foundations-03",
        "foundations-04",
        "foundations-05",
        "foundations-06",
        "data-features-01",
        "data-02",
        "data-03",
        "data-04",
        "data-05",
        "model-training-01",
        "train-02",
        "train-03",
        "train-04",
        "train-05",
        "train-06",
        "evaluation-01",
        "eval-02",
        "eval-03",
        "eval-04",
        "eval-05",
        "eval-06",
        "eval-07",
        "neural-01",
        "neural-02",
        "neural-03",
        "neural-04",
        "neural-05",
        "neural-06",
        "mlops-01",
        "mlops-02",
        "mlops-03",
        "mlops-04",
        "mlops-05",
        "mlops-06",
        "mlops-07",
        "ethics-01",
        "ethics-02",
        "ethics-03",
        "ethics-04",
        "ethics-05",
        "ethics-06",
        "ethics-07",
      ];
      const exams = [
        "foundations-exam-01",
        "data-exam-01",
        "train-exam-01",
        "eval-exam-01",
        "neural-exam-01",
        "mlops-exam-01",
        "ethics-exam-01",
      ];
      snap.lessons = snap.lessons ?? {};
      for (const id of teaching) {
        snap.lessons[id] = {
          lessonId: id,
          state: "mastered",
          updatedAt: Date.now(),
          checkScore: 1,
          tfEvidencePassed: true,
          simPassed: true,
          reflection: "Seeded mastery for capstone credential e2e.",
        };
      }
      for (const id of exams) {
        snap.lessons[id] = {
          lessonId: id,
          state: "checked",
          updatedAt: Date.now(),
          checkScore: 0.9,
        };
      }
      const payload = JSON.stringify(snap);
      localStorage.setItem(key, payload);
      await new Promise<void>((resolve, reject) => {
        const req = indexedDB.open("forgefront-learner", 1);
        req.onerror = () => reject(req.error ?? new Error("idb open failed"));
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains("kv")) {
            req.result.createObjectStore("kv");
          }
        };
        req.onsuccess = () => {
          const db = req.result;
          const tx = db.transaction("kv", "readwrite");
          tx.objectStore("kv").put(payload, key);
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onerror = () => reject(tx.error ?? new Error("idb put failed"));
        };
      });
    });
    await page.reload();

    await page.getByTestId(TestIds.navModule("certification")).click();
    await page.getByTestId("ff-open-lesson").click();
    await expect(page.getByTestId("ff-lesson-id-cert-exam-01")).toBeAttached();
    await expect(page.getByTestId("ff-cert-locked")).toHaveCount(0);

    const answers: Array<[string, string]> = [
      ["q1", "b"],
      ["q2", "c"],
      ["q3", "a"],
      ["q4", "c"],
      ["q5", "a"],
      ["q6", "b"],
      ["q7", "c"],
      ["q8", "a"],
      ["q9", "b"],
      ["q10", "c"],
      ["q11", "a"],
      ["q12", "b"],
      ["q13", "c"],
      ["q14", "b"],
      ["q15", "a"],
      ["q16", "c"],
    ];
    for (const [item, choice] of answers) {
      await page.getByTestId(TestIds.lessonChoice(item, choice)).click();
    }
    await page.getByTestId(TestIds.lessonSubmitCheck).click();
    await expect(page.getByTestId("ff-open-credential")).toBeVisible();
    await page.getByTestId("ff-open-credential").click();

    await expect(page.getByTestId("ff-credential-card")).toBeVisible();
    await expect(page.getByTestId("ff-credential-serial")).toContainText(/FF-AIML-/);
    const disclaimer = (await page.getByTestId("ff-credential-disclaimer").textContent()) ?? "";
    expect(disclaimer.toLowerCase()).toContain("completion record");
    expect(disclaimer.toLowerCase()).toContain("does not replace");
    expect(disclaimer.toLowerCase()).not.toContain("not a school");
    expect(disclaimer.toLowerCase()).not.toContain("you are now certified");
    const eyebrow = (await page.getByTestId("ff-credential").locator(".eyebrow").first().textContent()) ?? "";
    expect(eyebrow.toLowerCase()).not.toContain("not a school");

    await page.getByTestId("ff-credential-name").fill("Alex Rivera");
    await page.getByTestId("ff-credential-save-name").click();
    await expect(page.getByTestId("ff-credential-holder")).toHaveText("Alex Rivera");
    await expect(page.getByTestId("ff-credential-print")).toBeVisible();
  });
});

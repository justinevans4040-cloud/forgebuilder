import { describe, expect, it } from "vitest";
import type { AppManifest, AssessmentManifest, LessonManifest, SimulationManifest } from "@forgefront/schema";
import {
  assertCertificationCurriculum,
  buildCourseCredential,
  canIssueCredential,
  certificationPrereqsMet,
  moduleExamPrereqsMet,
  mintCredentialSerial,
  resolveMasteryState,
  scoreAssessment,
  scoreSimulationStep,
} from "./index.js";

const assessment = (id: string, lessonId: string, n: number, threshold = 0.8): AssessmentManifest => ({
  id,
  lessonId,
  titleKey: "t",
  passThreshold: threshold,
  items: Array.from({ length: n }, (_, i) => ({
    id: `q${i + 1}`,
    promptKey: `p${i}`,
    explanationKey: `e${i}`,
    choices: [
      { id: "a", labelKey: "a", correct: false },
      { id: "b", labelKey: "b", correct: true },
      { id: "c", labelKey: "c", correct: false },
    ],
  })),
});

const sim = (id: string, lessonId: string): SimulationManifest => ({
  id,
  lessonId,
  titleKey: "s",
  descriptionKey: "d",
  steps: [1, 2, 3].map((n) => ({
    id: `step-${n}`,
    labelKey: `l${n}`,
    resultKey: `r${n}`,
    failKey: `f${n}`,
    choices: [
      { id: "a", labelKey: "wa", correct: false },
      { id: "b", labelKey: "ok", correct: true },
      { id: "c", labelKey: "wc", correct: false },
    ],
  })),
});

const teachingLesson = (id: string, moduleId: string): LessonManifest => ({
  id,
  moduleId,
  order: 1,
  role: "lesson",
  titleKey: "t",
  summaryKey: "s",
  estimatedMinutes: 22,
  blocks: [
    { type: "theory", id: "t1", titleKey: "tt", bodyKey: "tb" },
    { type: "mental_model", id: "m1", titleKey: "mt", bodyKey: "mb" },
    { type: "example", id: "e1", titleKey: "et", bodyKey: "eb" },
    { type: "simulation", id: "s1", titleKey: "st", simulationId: `${id}-sim` },
    { type: "check", id: "c1", titleKey: "ct", assessmentId: `${id}-check` },
    { type: "terminal_forge", id: "tf1", titleKey: "tft", scenarioId: `tf-${id}` },
    { type: "reflection", id: "r1", titleKey: "rt", promptKey: "rp" },
  ],
});

const examLesson = (id: string, moduleId: string, role: "module_exam" | "certification"): LessonManifest => ({
  id,
  moduleId,
  order: 99,
  role,
  titleKey: "t",
  summaryKey: "s",
  estimatedMinutes: 30,
  blocks: [{ type: "check", id: "c1", titleKey: "ct", assessmentId: `${id}-check` }],
});

describe("scoreAssessment", () => {
  it("fails a 3/5 at 0.8 threshold", () => {
    const a = assessment("a1", "l1", 5, 0.8);
    const result = scoreAssessment(a, { q1: "b", q2: "b", q3: "b", q4: "a", q5: "a" });
    expect(result.correct).toBe(3);
    expect(result.passed).toBe(false);
  });

  it("passes 5/5", () => {
    const a = assessment("a1", "l1", 5, 0.8);
    const result = scoreAssessment(a, { q1: "b", q2: "b", q3: "b", q4: "b", q5: "b" });
    expect(result.passed).toBe(true);
  });
});

describe("scoreSimulationStep", () => {
  it("rejects the wrong decision", () => {
    const step = sim("s", "l").steps[0]!;
    expect(scoreSimulationStep(step, "a").ok).toBe(false);
    expect(scoreSimulationStep(step, "b").ok).toBe(true);
  });
});

describe("resolveMasteryState", () => {
  it("does not master on reflection alone", () => {
    expect(
      resolveMasteryState({
        checkPassed: false,
        simPassed: true,
        tfEvidencePassed: false,
        reflectionComplete: true,
        requiresTf: true,
      }),
    ).toBe("practiced");
  });

  it("masters only after check + TF evidence + reflection", () => {
    expect(
      resolveMasteryState({
        checkPassed: true,
        simPassed: true,
        tfEvidencePassed: true,
        reflectionComplete: true,
        requiresTf: true,
      }),
    ).toBe("mastered");
  });

  it("stays checked if TF evidence is missing", () => {
    expect(
      resolveMasteryState({
        checkPassed: true,
        simPassed: true,
        tfEvidencePassed: false,
        reflectionComplete: true,
        requiresTf: true,
      }),
    ).toBe("checked");
  });
});

describe("assertCertificationCurriculum", () => {
  it("rejects a one-lesson skim module", () => {
    const manifest = {
      appId: "ai-ml",
      displayNameKey: "app.title",
      companyName: "ForgeFront Systems",
      version: "0.1.0",
      locales: ["en", "es"],
      defaultLocale: "en",
      trainingStandard: "certification",
      modules: [
        { id: "foundations", titleKey: "m", status: "live", kind: "standard", lessonIds: ["l1"] },
        { id: "certification", titleKey: "c", status: "live", kind: "certification", lessonIds: ["cert"] },
      ],
      terminalForge: { sdkContractVersion: "1.0.0", handoffPreviewOnly: false },
      packaging: {
        packageIdentityName: "x",
        publisherDisplayName: "ForgeFront Systems",
        blockedUntilResolved: [],
      },
    } as AppManifest;

    expect(() =>
      assertCertificationCurriculum({
        manifest,
        lessons: [teachingLesson("l1", "foundations"), examLesson("cert", "certification", "certification")],
        assessments: [assessment("l1-check", "l1", 5), assessment("cert-check", "cert", 16, 0.85)],
        simulations: [sim("l1-sim", "l1")],
      }),
    ).toThrow(/certification bar is 3/);
  });
});

describe("moduleExamPrereqsMet", () => {
  const manifest = {
    appId: "ai-ml",
    displayNameKey: "app.title",
    companyName: "ForgeFront Systems",
    version: "0.1.0",
    locales: ["en", "es"],
    defaultLocale: "en",
    trainingStandard: "certification",
    modules: [
      {
        id: "foundations",
        titleKey: "m",
        status: "live",
        kind: "standard",
        lessonIds: ["l1", "l2", "exam1"],
      },
      {
        id: "ethics",
        titleKey: "e",
        status: "live",
        kind: "standard",
        lessonIds: ["e1", "ethics-exam"],
      },
    ],
    terminalForge: { sdkContractVersion: "1.0.0", handoffPreviewOnly: false },
    packaging: {
      packageIdentityName: "x",
      publisherDisplayName: "ForgeFront Systems",
      blockedUntilResolved: [],
    },
  } as AppManifest;

  const lessons = [
    teachingLesson("l1", "foundations"),
    teachingLesson("l2", "foundations"),
    examLesson("exam1", "foundations", "module_exam"),
    teachingLesson("e1", "ethics"),
    examLesson("ethics-exam", "ethics", "module_exam"),
  ];

  it("stays locked with no progress", () => {
    expect(
      moduleExamPrereqsMet({
        examLessonId: "exam1",
        manifest,
        lessons,
        lessonState: {},
      }),
    ).toBe(false);
  });

  it("stays locked when teaching is only checked", () => {
    expect(
      moduleExamPrereqsMet({
        examLessonId: "exam1",
        manifest,
        lessons,
        lessonState: {
          l1: { state: "checked" },
          l2: { state: "mastered" },
        },
      }),
    ).toBe(false);
  });

  it("does not unlock ethics because foundations is done", () => {
    expect(
      moduleExamPrereqsMet({
        examLessonId: "ethics-exam",
        manifest,
        lessons,
        lessonState: {
          l1: { state: "mastered" },
          l2: { state: "mastered" },
        },
      }),
    ).toBe(false);
  });

  it("unlocks only after every teaching lesson in that module is mastered", () => {
    expect(
      moduleExamPrereqsMet({
        examLessonId: "exam1",
        manifest,
        lessons,
        lessonState: {
          l1: { state: "mastered" },
          l2: { state: "mastered" },
        },
      }),
    ).toBe(true);
  });
});

describe("certificationPrereqsMet", () => {
  const manifest = {
    appId: "ai-ml",
    displayNameKey: "app.title",
    companyName: "ForgeFront Systems",
    version: "0.1.0",
    locales: ["en", "es"],
    defaultLocale: "en",
    trainingStandard: "certification",
    modules: [
      {
        id: "foundations",
        titleKey: "m",
        status: "live",
        kind: "standard",
        lessonIds: ["l1", "exam1"],
      },
      {
        id: "certification",
        titleKey: "c",
        status: "live",
        kind: "certification",
        lessonIds: ["cert"],
      },
    ],
    terminalForge: { sdkContractVersion: "1.0.0", handoffPreviewOnly: false },
    packaging: {
      packageIdentityName: "x",
      publisherDisplayName: "ForgeFront Systems",
      blockedUntilResolved: [],
    },
  } as AppManifest;

  const lessons = [
    teachingLesson("l1", "foundations"),
    examLesson("exam1", "foundations", "module_exam"),
    examLesson("cert", "certification", "certification"),
  ];

  it("stays locked when teaching is only checked", () => {
    expect(
      certificationPrereqsMet({
        manifest,
        lessons,
        lessonState: {
          l1: { state: "checked" },
          exam1: { state: "checked" },
        },
      }),
    ).toBe(false);
  });

  it("unlocks only after teaching mastered and exam passed", () => {
    expect(
      certificationPrereqsMet({
        manifest,
        lessons,
        lessonState: {
          l1: { state: "mastered" },
          exam1: { state: "checked" },
        },
      }),
    ).toBe(true);
  });
});

describe("canIssueCredential", () => {
  it("refuses a skim without prereqs or a passing capstone", () => {
    expect(
      canIssueCredential({
        lessonRole: "certification",
        examPassed: true,
        score: 1,
        passThreshold: 0.85,
        prereqsMet: false,
      }).ok,
    ).toBe(false);
    expect(
      canIssueCredential({
        lessonRole: "certification",
        examPassed: false,
        score: 0.5,
        passThreshold: 0.85,
        prereqsMet: true,
      }).reason,
    ).toBe("exam-failed");
  });

  it("issues only once after a real capstone pass", () => {
    expect(
      canIssueCredential({
        lessonRole: "certification",
        examPassed: true,
        score: 0.875,
        passThreshold: 0.85,
        prereqsMet: true,
      }).ok,
    ).toBe(true);
    const existing = buildCourseCredential({
      appId: "ai-ml",
      examLessonId: "cert-exam-01",
      score: 0.875,
      passThreshold: 0.85,
      issuedAt: Date.UTC(2026, 7, 12),
    });
    expect(
      canIssueCredential({
        lessonRole: "certification",
        examPassed: true,
        score: 1,
        passThreshold: 0.85,
        prereqsMet: true,
        existing,
      }).reason,
    ).toBe("already-issued");
    expect(existing.serial).toMatch(/^FF-AIML-20260812-[0-9A-F]{8}$/);
    expect(
      mintCredentialSerial({
        appId: "ai-ml",
        examLessonId: "cert-exam-01",
        issuedAt: Date.UTC(2026, 7, 12),
        score: 0.875,
      }),
    ).toBe(existing.serial);
  });
});

import type {
  AppManifest,
  AssessmentManifest,
  CourseCredential,
  LessonBlock,
  LessonManifest,
  ProgressState,
  SimulationManifest,
  SimulationStep,
} from "@forgefront/schema";

const FLOW_ORDER = [
  "theory",
  "mental_model",
  "example",
  "simulation",
  "check",
  "terminal_forge",
  "reflection",
] as const;

const FULL_LESSON_TYPES: ReadonlyArray<(typeof FLOW_ORDER)[number]> = [
  "theory",
  "mental_model",
  "example",
  "simulation",
  "check",
  "terminal_forge",
  "reflection",
];

export const CERT_LESSON_MIN_ITEMS = 5;
export const CERT_EXAM_MIN_ITEMS = 8;
export const CERT_FINAL_MIN_ITEMS = 16;
export const CERT_LESSON_THRESHOLD = 0.8;
export const CERT_FINAL_THRESHOLD = 0.85;
export const CERT_REFLECTION_MIN_CHARS = 40;
export const CERT_STANDARD_LESSONS_PER_MODULE = 3;

export function assertLessonFlow(lesson: LessonManifest): void {
  const types = lesson.blocks.map((b) => b.type);
  let lastIdx = -1;
  for (const t of types) {
    const idx = FLOW_ORDER.indexOf(t as (typeof FLOW_ORDER)[number]);
    if (idx === -1) continue;
    if (idx < lastIdx) {
      throw new Error(
        `Lesson ${lesson.id}: block order violates Theory→…→Reflection (saw ${t} after later stage)`,
      );
    }
    lastIdx = idx;
  }
}

export function scoreAssessment(
  assessment: AssessmentManifest,
  answers: Record<string, string>,
): { score: number; passed: boolean; correct: number; total: number } {
  let correct = 0;
  for (const item of assessment.items) {
    const chosen = answers[item.id];
    const ok = item.choices.find((c) => c.id === chosen && c.correct);
    if (ok) correct += 1;
  }
  const total = assessment.items.length;
  const score = total === 0 ? 0 : correct / total;
  return {
    score,
    passed: score >= assessment.passThreshold,
    correct,
    total,
  };
}

export function scoreSimulationStep(
  step: SimulationStep,
  choiceId: string | undefined,
): { ok: boolean; requiresChoice: boolean } {
  if (!step.choices || step.choices.length === 0) {
    return { ok: true, requiresChoice: false };
  }
  const picked = step.choices.find((c) => c.id === choiceId);
  return { ok: Boolean(picked?.correct), requiresChoice: true };
}

export function simulationRequiresDecisions(sim: SimulationManifest): boolean {
  return sim.steps.every((step) => (step.choices?.length ?? 0) >= 2);
}

export function nextProgressAfterBlock(
  block: LessonBlock,
  checkPassed?: boolean,
): ProgressState {
  switch (block.type) {
    case "theory":
    case "mental_model":
    case "example":
      return "viewed";
    case "simulation":
      return "practiced";
    case "check":
      return checkPassed ? "checked" : "practiced";
    case "terminal_forge":
      return "practiced";
    case "reflection":
      return "checked";
    default: {
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}

export function resolveMasteryState(input: {
  checkPassed: boolean;
  simPassed: boolean;
  tfEvidencePassed: boolean;
  reflectionComplete: boolean;
  requiresTf: boolean;
}): ProgressState {
  if (!input.simPassed && !input.checkPassed) return "viewed";
  if (!input.checkPassed) return "practiced";
  const tfOk = !input.requiresTf || input.tfEvidencePassed;
  if (input.checkPassed && tfOk && input.reflectionComplete) return "mastered";
  return "checked";
}

function lessonHasBlockType(lesson: LessonManifest, type: LessonBlock["type"]): boolean {
  return lesson.blocks.some((b) => b.type === type);
}

function assertDecisionSimulation(
  lesson: LessonManifest,
  simulations: Record<string, SimulationManifest>,
): void {
  const simBlock = lesson.blocks.find((b) => b.type === "simulation");
  if (!simBlock || simBlock.type !== "simulation") {
    throw new Error(`certification lesson "${lesson.id}" is missing a simulation block`);
  }
  const sim = simulations[simBlock.simulationId];
  if (!sim) {
    throw new Error(`certification lesson "${lesson.id}" missing simulation ${simBlock.simulationId}`);
  }
  if (sim.steps.length < 3) {
    throw new Error(`certification simulation "${sim.id}" must have at least 3 decision steps`);
  }
  for (const step of sim.steps) {
    if (!step.choices || step.choices.length < 2) {
      throw new Error(`certification simulation "${sim.id}" step "${step.id}" must have decision choices`);
    }
    const correctCount = step.choices.filter((c) => c.correct).length;
    if (correctCount !== 1) {
      throw new Error(
        `certification simulation "${sim.id}" step "${step.id}" must have exactly one correct choice`,
      );
    }
    if (!step.failKey) {
      throw new Error(`certification simulation "${sim.id}" step "${step.id}" must include failKey`);
    }
  }
}

function assertAssessmentBar(
  lesson: LessonManifest,
  assessments: Record<string, AssessmentManifest>,
  minItems: number,
  minThreshold: number,
): void {
  const check = lesson.blocks.find((b) => b.type === "check");
  if (!check || check.type !== "check") {
    throw new Error(`certification unit "${lesson.id}" is missing a knowledge check`);
  }
  const assessment = assessments[check.assessmentId];
  if (!assessment) {
    throw new Error(`certification unit "${lesson.id}" missing assessment ${check.assessmentId}`);
  }
  if (assessment.items.length < minItems) {
    throw new Error(
      `certification assessment "${assessment.id}" has ${assessment.items.length} items; need >= ${minItems}`,
    );
  }
  if (assessment.passThreshold < minThreshold) {
    throw new Error(
      `certification assessment "${assessment.id}" passThreshold ${assessment.passThreshold} < ${minThreshold}`,
    );
  }
}

export function assertCertificationCurriculum(input: {
  manifest: AppManifest;
  lessons: LessonManifest[];
  assessments: AssessmentManifest[];
  simulations: SimulationManifest[];
}): void {
  if (input.manifest.trainingStandard !== "certification") return;

  const lessonsById = Object.fromEntries(input.lessons.map((l) => [l.id, l]));
  const assessmentsById = Object.fromEntries(input.assessments.map((a) => [a.id, a]));
  const simulationsById = Object.fromEntries(input.simulations.map((s) => [s.id, s]));

  const live = input.manifest.modules.filter((m) => m.status === "live");
  const certModules = live.filter((m) => m.kind === "certification");
  if (certModules.length < 1) {
    throw new Error("certification apps must include a live certification module");
  }

  const standard = live.filter((m) => m.kind !== "certification");
  if (standard.length < 1) {
    throw new Error("certification apps must include live teaching modules");
  }

  for (const mod of standard) {
    const lessons = mod.lessonIds.map((id) => lessonsById[id]).filter(Boolean) as LessonManifest[];
    const teaching = lessons.filter((l) => l.role === "lesson");
    const exams = lessons.filter((l) => l.role === "module_exam");
    if (teaching.length < CERT_STANDARD_LESSONS_PER_MODULE) {
      throw new Error(
        `module "${mod.id}" has ${teaching.length} teaching lessons; certification bar is ${CERT_STANDARD_LESSONS_PER_MODULE}`,
      );
    }
    if (exams.length < 1) {
      throw new Error(`module "${mod.id}" is missing a module exam`);
    }
    for (const lesson of teaching) {
      assertLessonFlow(lesson);
      for (const type of FULL_LESSON_TYPES) {
        if (!lessonHasBlockType(lesson, type)) {
          throw new Error(`certification lesson "${lesson.id}" missing required ${type} block`);
        }
      }
      if (lesson.estimatedMinutes < 18) {
        throw new Error(`certification lesson "${lesson.id}" estimatedMinutes must be >= 18`);
      }
      assertDecisionSimulation(lesson, simulationsById);
      assertAssessmentBar(lesson, assessmentsById, CERT_LESSON_MIN_ITEMS, CERT_LESSON_THRESHOLD);
    }
    for (const exam of exams) {
      assertAssessmentBar(exam, assessmentsById, CERT_EXAM_MIN_ITEMS, CERT_LESSON_THRESHOLD);
    }
  }

  for (const mod of certModules) {
    const lessons = mod.lessonIds.map((id) => lessonsById[id]).filter(Boolean) as LessonManifest[];
    const finals = lessons.filter((l) => l.role === "certification");
    if (finals.length < 1) {
      throw new Error(`certification module "${mod.id}" must contain a certification exam lesson`);
    }
    for (const exam of finals) {
      assertAssessmentBar(exam, assessmentsById, CERT_FINAL_MIN_ITEMS, CERT_FINAL_THRESHOLD);
    }
  }
}

/** Module exam opens only after every teaching lesson in that module is mastered. */
export function moduleExamPrereqsMet(input: {
  examLessonId: string;
  manifest: AppManifest;
  lessons: LessonManifest[];
  lessonState: Record<string, { state?: ProgressState } | undefined>;
}): boolean {
  const exam = input.lessons.find((l) => l.id === input.examLessonId);
  if (!exam || exam.role !== "module_exam") return false;
  const mod = input.manifest.modules.find((m) => m.id === exam.moduleId);
  if (!mod || mod.status !== "live") return false;
  const teaching = mod.lessonIds
    .map((id) => input.lessons.find((l) => l.id === id))
    .filter((l): l is LessonManifest => Boolean(l && l.role === "lesson"));
  if (teaching.length < 1) return false;
  return teaching.every((l) => input.lessonState[l.id]?.state === "mastered");
}

export function certificationPrereqsMet(input: {
  manifest: AppManifest;
  lessons: LessonManifest[];
  lessonState: Record<string, { state?: ProgressState } | undefined>;
}): boolean {
  const liveStandard = input.manifest.modules.filter(
    (m) => m.status === "live" && m.kind !== "certification",
  );
  if (liveStandard.length < 1) return false;
  for (const mod of liveStandard) {
    for (const lessonId of mod.lessonIds) {
      const lesson = input.lessons.find((l) => l.id === lessonId);
      if (!lesson) return false;
      const state = input.lessonState[lessonId]?.state;
      if (lesson.role === "lesson") {
        if (state !== "mastered") return false;
      } else if (state !== "checked" && state !== "mastered") {
        return false;
      }
    }
  }
  return true;
}

export type CredentialIssueGate =
  | { ok: true }
  | { ok: false; reason: "already-issued" | "not-capstone" | "prereqs" | "exam-failed" | "below-bar" };

export function canIssueCredential(input: {
  lessonRole: LessonManifest["role"];
  examPassed: boolean;
  score: number;
  passThreshold: number;
  prereqsMet: boolean;
  existing?: CourseCredential | null;
}): CredentialIssueGate {
  if (input.existing) return { ok: false, reason: "already-issued" };
  if (input.lessonRole !== "certification") return { ok: false, reason: "not-capstone" };
  if (!input.prereqsMet) return { ok: false, reason: "prereqs" };
  if (!input.examPassed) return { ok: false, reason: "exam-failed" };
  if (input.score < input.passThreshold) return { ok: false, reason: "below-bar" };
  return { ok: true };
}

export function mintCredentialSerial(input: {
  appId: string;
  examLessonId: string;
  issuedAt: number;
  score: number;
}): string {
  const slug = input.appId.replace(/[^a-z0-9]/gi, "").toUpperCase().slice(0, 10) || "COURSE";
  const day = new Date(input.issuedAt).toISOString().slice(0, 10).replaceAll("-", "");
  const seed = `${input.appId}|${input.examLessonId}|${input.issuedAt}|${input.score.toFixed(4)}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const tail = (hash >>> 0).toString(16).toUpperCase().padStart(8, "0");
  return `FF-${slug}-${day}-${tail}`;
}

export function buildCourseCredential(input: {
  appId: string;
  examLessonId: string;
  score: number;
  passThreshold: number;
  issuedAt?: number;
  holderName?: string;
}): CourseCredential {
  const issuedAt = input.issuedAt ?? Date.now();
  const holder = input.holderName?.trim().slice(0, 80);
  return {
    serial: mintCredentialSerial({
      appId: input.appId,
      examLessonId: input.examLessonId,
      issuedAt,
      score: input.score,
    }),
    appId: input.appId,
    examLessonId: input.examLessonId,
    score: input.score,
    passThreshold: input.passThreshold,
    issuedAt,
    ...(holder ? { holderName: holder } : {}),
  };
}

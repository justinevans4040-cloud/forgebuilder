import type {
  AssessmentManifest,
  LessonBlock,
  LessonManifest,
  ProgressState,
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
      return "mastered";
    default: {
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}

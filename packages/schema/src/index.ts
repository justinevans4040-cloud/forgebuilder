import { z } from "zod";

export const CompanyName = z.literal("ForgeFront Systems");
export const COMPANY_NAME = "ForgeFront Systems" as const;

export const LocaleCode = z.enum(["en", "es"]);
export type LocaleCode = z.infer<typeof LocaleCode>;

export const ProgressState = z.enum([
  "viewed",
  "practiced",
  "checked",
  "mastered",
]);
export type ProgressState = z.infer<typeof ProgressState>;

export const LessonBlock = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("theory"),
    id: z.string().min(1),
    titleKey: z.string().min(1),
    bodyKey: z.string().min(1),
  }),
  z.object({
    type: z.literal("mental_model"),
    id: z.string().min(1),
    titleKey: z.string().min(1),
    bodyKey: z.string().min(1),
  }),
  z.object({
    type: z.literal("example"),
    id: z.string().min(1),
    titleKey: z.string().min(1),
    bodyKey: z.string().min(1),
  }),
  z.object({
    type: z.literal("simulation"),
    id: z.string().min(1),
    titleKey: z.string().min(1),
    simulationId: z.string().min(1),
  }),
  z.object({
    type: z.literal("check"),
    id: z.string().min(1),
    titleKey: z.string().min(1),
    assessmentId: z.string().min(1),
  }),
  z.object({
    type: z.literal("terminal_forge"),
    id: z.string().min(1),
    titleKey: z.string().min(1),
    scenarioId: z.string().min(1),
  }),
  z.object({
    type: z.literal("reflection"),
    id: z.string().min(1),
    titleKey: z.string().min(1),
    promptKey: z.string().min(1),
  }),
]);
export type LessonBlock = z.infer<typeof LessonBlock>;

export const LessonRole = z.enum(["lesson", "module_exam", "certification"]);
export type LessonRole = z.infer<typeof LessonRole>;

export const LessonManifest = z.object({
  id: z.string().min(1),
  moduleId: z.string().min(1),
  order: z.number().int().nonnegative(),
  role: LessonRole.default("lesson"),
  titleKey: z.string().min(1),
  summaryKey: z.string().min(1),
  estimatedMinutes: z.number().positive(),
  blocks: z.array(LessonBlock).min(1),
});
export type LessonManifest = z.infer<typeof LessonManifest>;

export const AssessmentItem = z.object({
  id: z.string().min(1),
  promptKey: z.string().min(1),
  choices: z
    .array(
      z.object({
        id: z.string().min(1),
        labelKey: z.string().min(1),
        correct: z.boolean(),
      }),
    )
    .min(2),
  explanationKey: z.string().min(1),
});

export const AssessmentManifest = z.object({
  id: z.string().min(1),
  lessonId: z.string().min(1),
  titleKey: z.string().min(1),
  items: z.array(AssessmentItem).min(1),
  passThreshold: z.number().min(0).max(1).default(0.8),
});
export type AssessmentManifest = z.infer<typeof AssessmentManifest>;

export const SimulationChoice = z.object({
  id: z.string().min(1),
  labelKey: z.string().min(1),
  correct: z.boolean(),
});
export type SimulationChoice = z.infer<typeof SimulationChoice>;

export const SimulationStep = z.object({
  id: z.string().min(1),
  labelKey: z.string().min(1),
  resultKey: z.string().min(1),
  failKey: z.string().min(1).optional(),
  choices: z.array(SimulationChoice).min(2).optional(),
});
export type SimulationStep = z.infer<typeof SimulationStep>;

export const SimulationManifest = z.object({
  id: z.string().min(1),
  lessonId: z.string().min(1),
  titleKey: z.string().min(1),
  descriptionKey: z.string().min(1),
  steps: z.array(SimulationStep).min(1),
});
export type SimulationManifest = z.infer<typeof SimulationManifest>;

export const TerminalLabManifest = z.object({
  id: z.string().min(1),
  scenarioId: z.string().min(1),
  lessonId: z.string().min(1),
  titleKey: z.string().min(1),
  mode: z.enum(["practice", "test"]),
  difficulty: z.enum(["intro", "core", "challenge"]),
});
export type TerminalLabManifest = z.infer<typeof TerminalLabManifest>;

export const ModuleStatus = z.enum(["live", "planned"]);
export type ModuleStatus = z.infer<typeof ModuleStatus>;

export const ModuleKind = z.enum(["standard", "certification"]);
export type ModuleKind = z.infer<typeof ModuleKind>;

export const CurriculumModule = z
  .object({
    id: z.string().min(1),
    titleKey: z.string().min(1),
    status: ModuleStatus.default("live"),
    kind: ModuleKind.default("standard"),
    lessonIds: z.array(z.string().min(1)).default([]),
  })
  .superRefine((mod, ctx) => {
    if (mod.status === "live" && mod.lessonIds.length < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `live module "${mod.id}" must list at least one lessonId`,
        path: ["lessonIds"],
      });
    }
  });
export type CurriculumModule = z.infer<typeof CurriculumModule>;

export const AppManifest = z.object({
  appId: z
    .string()
    .regex(/^[a-z][a-z0-9-]*$/, "category id: lowercase kebab-case"),
  displayNameKey: z.string().min(1),
  companyName: CompanyName,
  version: z.string().min(1),
  locales: z.array(LocaleCode).min(1),
  defaultLocale: LocaleCode,
  trainingStandard: z.enum(["prototype", "certification"]).default("prototype"),
  modules: z.array(CurriculumModule).min(1),
  terminalForge: z.object({
    sdkContractVersion: z.string().min(1),
    handoffPreviewOnly: z.boolean().default(true),
  }),
  packaging: z.object({
    packageIdentityName: z.string().min(1),
    publisherDisplayName: CompanyName,
    blockedUntilResolved: z.array(z.string()).default([]),
  }),
});
export type AppManifest = z.infer<typeof AppManifest>;

export const LocalizationBundle = z.object({
  locale: LocaleCode,
  strings: z.record(z.string(), z.string()),
});
export type LocalizationBundle = z.infer<typeof LocalizationBundle>;

/** Local course-completion record. Not an accredited diploma or license. */
export const CourseCredential = z.object({
  serial: z.string().min(8),
  appId: z.string().min(1),
  examLessonId: z.string().min(1),
  score: z.number().min(0).max(1),
  passThreshold: z.number().min(0).max(1),
  issuedAt: z.number(),
  holderName: z.string().min(1).max(80).optional(),
});
export type CourseCredential = z.infer<typeof CourseCredential>;

export function assertCompanyName(value: string): asserts value is "ForgeFront Systems" {
  if (value !== COMPANY_NAME) {
    throw new Error(`Company name must be exactly "${COMPANY_NAME}", got "${value}"`);
  }
}

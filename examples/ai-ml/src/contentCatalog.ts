import type {
  AppManifest,
  AssessmentManifest,
  LessonManifest,
  SimulationManifest,
  TerminalLabManifest,
} from "@forgefront/schema";
import appManifestJson from "../content/app.manifest.json";

const lessonFiles = import.meta.glob("../content/lessons/*.json", {
  eager: true,
  import: "default",
}) as Record<string, LessonManifest>;

const assessmentFiles = import.meta.glob("../content/assessments/*.json", {
  eager: true,
  import: "default",
}) as Record<string, AssessmentManifest>;

const simulationFiles = import.meta.glob("../content/simulations/*.json", {
  eager: true,
  import: "default",
}) as Record<string, SimulationManifest>;

const terminalLabFiles = import.meta.glob("../content/terminal-labs/*.json", {
  eager: true,
  import: "default",
}) as Record<string, TerminalLabManifest>;

function indexById<T extends { id: string }>(files: Record<string, T>): Record<string, T> {
  const out: Record<string, T> = {};
  for (const value of Object.values(files)) {
    out[value.id] = value;
  }
  return out;
}

export interface ContentCatalog {
  manifest: AppManifest;
  lessonsById: Record<string, LessonManifest>;
  assessmentsById: Record<string, AssessmentManifest>;
  simulationsById: Record<string, SimulationManifest>;
  terminalLabsById: Record<string, TerminalLabManifest>;
}

export function loadCatalog(): ContentCatalog {
  return {
    manifest: appManifestJson as AppManifest,
    lessonsById: indexById(lessonFiles),
    assessmentsById: indexById(assessmentFiles),
    simulationsById: indexById(simulationFiles),
    terminalLabsById: indexById(terminalLabFiles),
  };
}

export function firstLiveModule(manifest: AppManifest) {
  return manifest.modules.find((m) => m.status === "live" && m.lessonIds.length > 0);
}

export function resolveModule(manifest: AppManifest, moduleId: string | null) {
  if (moduleId) {
    const found = manifest.modules.find((m) => m.id === moduleId);
    if (found) return found;
  }
  return firstLiveModule(manifest);
}

export function lessonsInModule(
  catalog: ContentCatalog,
  moduleId: string | null,
): LessonManifest[] {
  const mod = resolveModule(catalog.manifest, moduleId);
  if (!mod) return [];
  return mod.lessonIds
    .map((id) => catalog.lessonsById[id])
    .filter((l): l is LessonManifest => Boolean(l));
}

export function terminalLabForLesson(
  catalog: ContentCatalog,
  lessonId: string,
): TerminalLabManifest | undefined {
  return Object.values(catalog.terminalLabsById).find((lab) => lab.lessonId === lessonId);
}

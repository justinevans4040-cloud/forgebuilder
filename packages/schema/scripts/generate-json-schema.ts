import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { zodToJsonSchema } from "zod-to-json-schema";
import {
  AppManifest,
  AssessmentManifest,
  CourseCredential,
  CurriculumModule,
  LessonManifest,
  LocalizationBundle,
  SimulationManifest,
  TerminalLabManifest,
} from "../src/index.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(root, "../json-schema");

const schemas: Record<string, unknown> = {
  "app-manifest": AppManifest,
  "curriculum-module": CurriculumModule,
  "lesson-manifest": LessonManifest,
  "assessment-manifest": AssessmentManifest,
  "simulation-manifest": SimulationManifest,
  "terminal-lab-manifest": TerminalLabManifest,
  "localization-bundle": LocalizationBundle,
  "course-credential": CourseCredential,
};

await mkdir(outDir, { recursive: true });

for (const [name, schema] of Object.entries(schemas)) {
  const json = zodToJsonSchema(schema as never, name);
  const file = path.join(outDir, `${name}.schema.json`);
  await writeFile(file, `${JSON.stringify(json, null, 2)}\n`, "utf8");
  console.log(`wrote ${file}`);
}

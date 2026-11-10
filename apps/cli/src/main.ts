import { mkdir, readFile, readdir, writeFile, cp, access, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AppManifest, COMPANY_NAME, LessonManifest, AssessmentManifest, SimulationManifest, TerminalLabManifest, LocalizationBundle } from "@forgefront/schema";
import { assertBilingualParity } from "@forgefront/localization";
import { evaluatePackagingGate } from "@forgefront/store-packaging";
import { assertCertificationCurriculum, assertLessonFlow } from "@forgefront/lesson-engine";
import { TfScenarioManifest } from "@forgefront/terminal-forge-sdk";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function repoRoot(): string {
  // dist/ -> apps/cli -> repo root
  return path.resolve(__dirname, "../../..");
}

function templateRoot(): string {
  return path.join(repoRoot(), "templates", "subject-app");
}

export async function main(argv: string[]): Promise<void> {
  const [cmd, ...rest] = argv;
  switch (cmd) {
    case "new":
      await cmdNew(rest[0], rest.slice(1));
      break;
    case "add":
      await cmdAdd(rest);
      break;
    case "validate":
      await cmdValidate(rest[0] ?? ".");
      break;
    case "dev":
      console.log("Run: npm run dev  (inside the generated app directory)");
      break;
    case "test":
      console.log("Run: npm test  (repo root) or npm test inside an example app");
      break;
    case "build":
      if (rest[0] === "windows") {
        console.log("Run electron-builder inside the generated app after npm run build.");
        console.log("Release is BLOCKED until packaging.blockedUntilResolved is empty.");
      } else {
        console.log("Run: npm run build  (repo root or generated app)");
      }
      break;
    case "doctor":
      await cmdDoctor();
      break;
    case "help":
    case undefined:
      printHelp();
      break;
    default:
      throw new Error(`Unknown command: ${cmd}\n\n${helpText()}`);
  }
}

function printHelp(): void {
  console.log(helpText());
}

function helpText(): string {
  return `forge — ForgeFront Systems app factory

Usage:
  forge new <app-id> --subject <directory>  Scaffold from a complete subject package
  forge add <kind> <id> [moduleId]  Add lesson|assessment|simulation|terminal-lab (+ manifest)
  forge validate [path]       Validate manifests + bilingual parity
  forge doctor                Environment + company-name checks
  forge dev | test | build | build windows
`;
}

async function cmdDoctor(): Promise<void> {
  const node = process.versions.node;
  const major = Number(node.split(".")[0]);
  const okNode = major >= 20;
  console.log(`Node: ${node} ${okNode ? "OK" : "NEED >=20"}`);
  console.log(`Company: ${COMPANY_NAME}`);
  console.log(`Template: ${templateRoot()}`);
  try {
    await access(templateRoot());
    console.log("Template present: yes");
  } catch {
    console.log("Template present: NO");
    process.exitCode = 1;
  }
  if (!okNode) process.exitCode = 1;
}

async function cmdNew(appId: string | undefined, args: string[]): Promise<void> {
  if (!appId) throw new Error("Usage: forge new <app-id>");
  if (!/^[a-z][a-z0-9-]*$/.test(appId)) {
    throw new Error("app-id must be lowercase kebab-case (category id)");
  }

  if (args.length !== 2 || args[0] !== "--subject" || !args[1]) {
    throw new Error("Provide a subject package: forge new <app-id> --subject <directory>");
  }
  const subjectDir = path.resolve(args[1]);
  const subjectContent = path.join(subjectDir, "content");
  const subjectLanding = path.join(subjectDir, "landings.ts");
  const subjectManifest = JSON.parse(await readFile(path.join(subjectContent, "app.manifest.json"), "utf8")) as { appId?: string };
  if (subjectManifest.appId !== appId) throw new Error(`Subject package appId must be ${appId}`);
  await access(subjectLanding);
  await access(path.join(subjectDir, "visual"));
  await access(path.join(subjectDir, "TermsPage.tsx"));

  const outDir = path.join(repoRoot(), "examples", appId);
  try {
    await access(outDir);
    throw new Error(`Target already exists: ${outDir}`);
  } catch (e) {
    if (e instanceof Error && e.message.startsWith("Target already exists")) throw e;
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
  }

  const displayTitle = titleCase(appId);
  const vars: Record<string, string> = {
    APP_ID: appId,
    APP_TITLE: displayTitle,
    APP_PACKAGE: appId.replace(/-/g, ""),
    COMPANY_NAME,
    YEAR: String(new Date().getFullYear()),
  };

  await mkdir(path.dirname(outDir), { recursive: true });
  await copyTemplate(templateRoot(), outDir, vars);
  // A subject is a complete content package: never retain another course's lessons.
  await rm(path.join(outDir, "content"), { recursive: true, force: true });
  await cp(subjectContent, path.join(outDir, "content"), { recursive: true });
  await cp(subjectLanding, path.join(outDir, "src", "content", "landings.ts"));
  await rm(path.join(outDir, "src", "visual"), { recursive: true, force: true });
  await cp(path.join(subjectDir, "visual"), path.join(outDir, "src", "visual"), { recursive: true });
  await cp(path.join(subjectDir, "TermsPage.tsx"), path.join(outDir, "src", "pages", "TermsPage.tsx"));
  for (const name of ["public", "assets"]) {
    const from = path.join(subjectDir, name);
    try { await access(from); } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") continue;
      throw e;
    }
    await cp(from, path.join(outDir, name), { recursive: true, force: true });
  }
  console.log(`Created examples/${appId}`);
  console.log(`Next: cd examples/${appId} && npm install && npm run dev`);
}

async function copyTemplate(
  src: string,
  dest: string,
  vars: Record<string, string>,
): Promise<void> {
  await mkdir(dest, { recursive: true });
  const entries = await readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const from = path.join(src, entry.name);
    const toName = replaceVars(entry.name.replace(/__DOT__/g, "."), vars);
    const to = path.join(dest, toName);
    if (entry.isDirectory()) {
      await copyTemplate(from, to, vars);
    } else if (/\.(ico|png|jpe?g|gif|webp|woff2?|ttf|eot|bmp)$/i.test(entry.name)) {
      await cp(from, to);
    } else {
      const raw = await readFile(from, "utf8");
      await writeFile(to, replaceVars(raw, vars), "utf8");
    }
  }
}

function replaceVars(input: string, vars: Record<string, string>): string {
  let out = input;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll(`{{${k}}}`, v);
  }
  return out;
}

function titleCase(appId: string): string {
  return appId
    .split("-")
    .map((p) => p.toUpperCase())
    .join(" / ");
}

async function cmdAdd(args: string[]): Promise<void> {
  const [kind, id, moduleId] = args;
  if (!kind || !id) {
    throw new Error(
      "Usage: forge add <lesson|assessment|simulation|terminal-lab> <id> [moduleId]",
    );
  }
  if (!/^[a-z][a-z0-9-]*$/.test(id)) {
    throw new Error("id must be lowercase kebab-case");
  }

  const cwd = process.cwd();
  const contentDir = path.join(cwd, "content");
  const appId = await readAppId(cwd);

  switch (kind) {
    case "lesson": {
      await mkdir(path.join(contentDir, "lessons"), { recursive: true });
      const lessonPath = path.join(contentDir, "lessons", `${id}.json`);
      await assertNewFile(lessonPath);
      await writeFile(
        lessonPath,
        `${JSON.stringify(
          {
            id,
            moduleId: "foundations",
            order: 99,
            titleKey: `lesson.${id}.title`,
            summaryKey: `lesson.${id}.summary`,
            estimatedMinutes: 15,
            blocks: [
              {
                type: "theory",
                id: `${id}-theory`,
                titleKey: `lesson.${id}.theory.title`,
                bodyKey: `lesson.${id}.theory.body`,
              },
              {
                type: "reflection",
                id: `${id}-reflect`,
                titleKey: `lesson.${id}.reflect.title`,
                promptKey: `lesson.${id}.reflect.prompt`,
              },
            ],
          },
          null,
          2,
        )}\n`,
      );
      await upsertI18nKeys(cwd, {
        [`lesson.${id}.title`]: [`Lesson ${id}`, `Lección ${id}`],
        [`lesson.${id}.summary`]: ["Summary TBD", "Resumen pendiente"],
        [`lesson.${id}.theory.title`]: ["Theory", "Teoría"],
        [`lesson.${id}.theory.body`]: ["Body TBD", "Cuerpo pendiente"],
        [`lesson.${id}.reflect.title`]: ["Reflection", "Reflexión"],
        [`lesson.${id}.reflect.prompt`]: ["What changed?", "¿Qué cambió?"],
      });
      await attachLessonToManifest(cwd, id, moduleId);
      console.log(`Added lesson ${lessonPath}`);
      break;
    }
    case "assessment": {
      await mkdir(path.join(contentDir, "assessments"), { recursive: true });
      const file = path.join(contentDir, "assessments", `${id}.json`);
      await assertNewFile(file);
      await writeFile(
        file,
        `${JSON.stringify(
          {
            id,
            lessonId: "sample-lesson-01",
            titleKey: `assessment.${id}.title`,
            passThreshold: 0.8,
            items: [
              {
                id: "q1",
                promptKey: `assessment.${id}.q1.prompt`,
                choices: [
                  { id: "a", labelKey: `assessment.${id}.q1.a`, correct: false },
                  { id: "b", labelKey: `assessment.${id}.q1.b`, correct: true },
                ],
                explanationKey: `assessment.${id}.q1.explain`,
              },
            ],
          },
          null,
          2,
        )}\n`,
      );
      await upsertI18nKeys(cwd, {
        [`assessment.${id}.title`]: [`Check ${id}`, `Comprobación ${id}`],
        [`assessment.${id}.q1.prompt`]: ["Prompt TBD", "Pregunta pendiente"],
        [`assessment.${id}.q1.a`]: ["Option A", "Opción A"],
        [`assessment.${id}.q1.b`]: ["Option B", "Opción B"],
        [`assessment.${id}.q1.explain`]: ["Explanation TBD", "Explicación pendiente"],
      });
      console.log(`Added assessment ${file}`);
      break;
    }
    case "simulation": {
      await mkdir(path.join(contentDir, "simulations"), { recursive: true });
      const file = path.join(contentDir, "simulations", `${id}.json`);
      await assertNewFile(file);
      await writeFile(
        file,
        `${JSON.stringify(
          {
            id,
            lessonId: "sample-lesson-01",
            titleKey: `sim.${id}.title`,
            descriptionKey: `sim.${id}.desc`,
            steps: [
              {
                id: "step-1",
                labelKey: `sim.${id}.step1`,
                resultKey: `sim.${id}.result`,
              },
            ],
          },
          null,
          2,
        )}\n`,
      );
      await upsertI18nKeys(cwd, {
        [`sim.${id}.title`]: [`Simulation ${id}`, `Simulación ${id}`],
        [`sim.${id}.desc`]: ["Description TBD", "Descripción pendiente"],
        [`sim.${id}.step1`]: ["Step 1", "Paso 1"],
        [`sim.${id}.result`]: ["Done", "Listo"],
      });
      console.log(`Added simulation ${file}`);
      break;
    }
    case "terminal-lab": {
      const scenarioId = `tf-${appId}-${id}`;
      await mkdir(path.join(contentDir, "terminal-labs"), { recursive: true });
      await mkdir(path.join(contentDir, "tf-scenarios"), { recursive: true });
      const labFile = path.join(contentDir, "terminal-labs", `${id}.json`);
      const tfFile = path.join(contentDir, "tf-scenarios", `${scenarioId}.json`);
      await assertNewFile(labFile);
      await assertNewFile(tfFile);
      await writeFile(
        labFile,
        `${JSON.stringify(
          {
            id,
            scenarioId,
            lessonId: "sample-lesson-01",
            titleKey: `tf.${id}.title`,
            mode: "practice",
            difficulty: "intro",
          },
          null,
          2,
        )}\n`,
      );
      await writeFile(
        tfFile,
        `${JSON.stringify(
          {
            scenarioId,
            title: `${id} lab`,
            mode: "practice",
            difficulty: "intro",
            objectives: ["Complete the practice scenario"],
            estimatedMinutes: 15,
          },
          null,
          2,
        )}\n`,
      );
      await upsertI18nKeys(cwd, {
        [`tf.${id}.title`]: [`Terminal lab ${id}`, `Lab Terminal ${id}`],
      });
      console.log(`Added terminal-lab ${labFile}`);
      console.log(`Added TF scenario ${tfFile}`);
      break;
    }
    default:
      throw new Error(`Unknown kind: ${kind}`);
  }
}

async function attachLessonToManifest(
  cwd: string,
  lessonId: string,
  moduleId?: string,
): Promise<void> {
  const manifestPath = path.join(cwd, "content", "app.manifest.json");
  const manifest = AppManifest.parse(JSON.parse(await readFile(manifestPath, "utf8")));
  const target = moduleId
    ? manifest.modules.find((m) => m.id === moduleId)
    : manifest.modules.find((m) => m.status === "live");
  if (!target) {
    throw new Error(
      moduleId
        ? `Unknown module "${moduleId}" in app.manifest.json`
        : "No live module to attach this lesson. Pass a moduleId or promote a module to live.",
    );
  }
  if (target.status === "planned") {
    throw new Error(
      `Cannot add lesson to planned module "${target.id}". Promote it to live first.`,
    );
  }
  if (!target.lessonIds.includes(lessonId)) {
    target.lessonIds.push(lessonId);
  }
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`Manifest updated: ${target.id} ← ${lessonId}`);
}

async function readAppId(cwd: string): Promise<string> {
  try {
    const raw = JSON.parse(
      await readFile(path.join(cwd, "content", "app.manifest.json"), "utf8"),
    ) as { appId?: string };
    return raw.appId ?? "app";
  } catch {
    return "app";
  }
}

async function assertNewFile(file: string): Promise<void> {
  try {
    await access(file);
    throw new Error(`Already exists: ${file}`);
  } catch (e) {
    if (e instanceof Error && e.message.startsWith("Already exists")) throw e;
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
  }
}

async function upsertI18nKeys(
  cwd: string,
  pairs: Record<string, [string, string]>,
): Promise<void> {
  for (const locale of ["en", "es"] as const) {
    const file = path.join(cwd, "content", "i18n", `${locale}.json`);
    const bundle = JSON.parse(await readFile(file, "utf8")) as {
      locale: string;
      strings: Record<string, string>;
    };
    for (const [key, [en, es]] of Object.entries(pairs)) {
      if (!(key in bundle.strings)) {
        bundle.strings[key] = locale === "en" ? en : es;
      }
    }
    await writeFile(file, `${JSON.stringify(bundle, null, 2)}\n`, "utf8");
  }
}

async function cmdValidate(target: string): Promise<void> {
  const root = path.isAbsolute(target) ? target : path.resolve(process.cwd(), target);
  const manifestPath = path.join(root, "content", "app.manifest.json");
  const raw = JSON.parse(await readFile(manifestPath, "utf8"));
  const manifest = AppManifest.parse(raw);

  if (manifest.companyName !== COMPANY_NAME) {
    throw new Error(`Company name drift: ${manifest.companyName}`);
  }

  const en = LocalizationBundle.parse(
    JSON.parse(await readFile(path.join(root, "content", "i18n", "en.json"), "utf8")),
  );
  const es = LocalizationBundle.parse(
    JSON.parse(await readFile(path.join(root, "content", "i18n", "es.json"), "utf8")),
  );
  const parity = assertBilingualParity(en.strings, es.strings);
  if (!parity.ok) {
    throw new Error(
      `Bilingual parity failed. missingInEs=${parity.missingInEs.join(",")} emptyInEs=${parity.emptyInEs.join(",")}`,
    );
  }

  const lessonsDir = path.join(root, "content", "lessons");
  const lessonFiles = (await readdir(lessonsDir)).filter((f) => f.endsWith(".json"));
  for (const f of lessonFiles) {
    const lesson = LessonManifest.parse(
      JSON.parse(await readFile(path.join(lessonsDir, f), "utf8")),
    );
    assertLessonFlow(lesson);
  }

  const liveModules = manifest.modules.filter((m) => m.status === "live");
  const liveLessonFingerprints = new Map<string, string>();
  for (const mod of liveModules) {
    for (const lessonId of mod.lessonIds) {
      const lessonPath = path.join(lessonsDir, `${lessonId}.json`);
      try {
        await access(lessonPath);
      } catch {
        throw new Error(`live module "${mod.id}" references missing lesson file: ${lessonId}.json`);
      }
    }
    const fingerprint = [...mod.lessonIds].sort().join("|");
    if (fingerprint) {
      const prior = liveLessonFingerprints.get(fingerprint);
      if (prior) {
        throw new Error(
          `curriculum theater: live modules "${prior}" and "${mod.id}" share the same lessonIds (${fingerprint})`,
        );
      }
      liveLessonFingerprints.set(fingerprint, mod.id);
    }
  }

  const assessments: AssessmentManifest[] = [];
  const simulations: SimulationManifest[] = [];
  for (const sub of ["assessments", "simulations", "terminal-labs"] as const) {
    const dir = path.join(root, "content", sub);
    try {
      const files = (await readdir(dir)).filter((f) => f.endsWith(".json"));
      for (const f of files) {
        const data = JSON.parse(await readFile(path.join(dir, f), "utf8"));
        if (sub === "assessments") assessments.push(AssessmentManifest.parse(data));
        if (sub === "simulations") simulations.push(SimulationManifest.parse(data));
        if (sub === "terminal-labs") {
          TerminalLabManifest.parse(data);
          const tfPath = path.join(root, "content", "tf-scenarios", `${data.scenarioId}.json`);
          const tf = TfScenarioManifest.parse(JSON.parse(await readFile(tfPath, "utf8")));
          if (tf.scenarioId !== data.scenarioId) {
            throw new Error(`TF scenario id mismatch in ${f}`);
          }
        }
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") continue;
      throw e;
    }
  }

  const parsedLessons: LessonManifest[] = [];
  for (const f of lessonFiles) {
    parsedLessons.push(
      LessonManifest.parse(JSON.parse(await readFile(path.join(lessonsDir, f), "utf8"))),
    );
  }
  assertCertificationCurriculum({
    manifest,
    lessons: parsedLessons,
    assessments,
    simulations,
  });

  const gate = evaluatePackagingGate(manifest);
  console.log(`Validated ${manifest.appId} @ ${root}`);
  console.log(`Packaging canRelease=${gate.canRelease}`);
  if (gate.blockers.length) console.log(`Blockers: ${gate.blockers.join(", ")}`);
  if (gate.warnings.length) console.log(`Warnings: ${gate.warnings.join("; ")}`);
  if (!gate.canRelease) {
    console.log("(Expected) Store release blocked until placeholders resolved.");
  }
}

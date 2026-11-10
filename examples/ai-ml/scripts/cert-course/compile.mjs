import { mkdir, rm, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { foundations } from "./foundations.mjs";
import { dataFeatures } from "./data.mjs";
import { training } from "./training.mjs";
import { evaluation } from "./evaluation.mjs";
import { neural } from "./neural.mjs";
import { mlops } from "./mlops.mjs";
import { ethics } from "./ethics.mjs";
import { certification } from "./certification.mjs";
import { DEPTH } from "./depth-bodies.mjs";
import { WORKED } from "./thicken-worked.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const aiMlRoot = path.resolve(here, "../..");
const contentRoot = path.join(aiMlRoot, "content");
const tfRoot = path.resolve(aiMlRoot, "../../../terminal-forge");

const SHELL_EN = {
  "app.title": "AI / ML",
  "app.placeholderArt": "Placeholder art — final icons blocked until approved",
  "nav.home": "Home",
  "nav.progress": "Progress",
  "nav.settings": "Settings",
  "nav.credential": "Credential",
  "nav.terms": "Terms",
  "nav.labs": "Practice Labs",
  "nav.comingSoon": "(soon)",
  "nav.onboardingHint": "One tap on welcome and you’re in. No hazing.",
  "onboarding.title": "You made it. Breathe.",
  "onboarding.body": "This stuff is hard and a little scary. Good news: nobody expects you to already speak Robot. We start in human, then you practice for real. Built by ForgeFront Systems.",
  "onboarding.whyTitle": "Why the industry still wants you",
  "onboarding.stat1": "About 280,000 U.S. computer and IT openings per year are projected for 2025–2035 (BLS, 2026).",
  "onboarding.stat2": "Computer and IT occupations are projected to grow faster than average from 2025–2035 (BLS, 2026).",
  "onboarding.stat3": "59 of every 100 workers need training by 2030 — skill gaps are employers’ #1 barrier (WEF).",
  "onboarding.quote": "“The world needs a billion developers.” — Satya Nadella, Microsoft CEO",
  "onboarding.iot": "IoT history nugget: In 1999 Kevin Ashton named the “Internet of Things” while chasing missing lipstick with RFID at P&G — then helped launch MIT’s Auto-ID Center. Sensors talking to the internet started as a supply-chain puzzle.",
  "onboarding.cta": "Okay, let’s go",
  "home.eyebrow": "AI / ML · hard topic, soft landing",
  "home.tagline": "Plain English. Real practice. Proof on this device. Coffee optional. Panic optional — we vote no.",
  "home.continue": "Pick up where you left off",
  "home.levelBeginner": "Beginner-friendly",
  "home.theoryFirst": "Breathe — plain English first",
  "home.module": "Module",
  "home.tfTitle": "Terminal Forge",
  "home.tfBody": "This is the scored lab — the “show me” part. A peek link is not a pass. Your decisions are.",
  "home.tfApply": "Open the scored lab",
  "home.systemMap": "Your path",
  "home.askHint": "Gold words? Tap them. Tiny dictionary, zero shame.",
  "callout.operator": "What to do",
  "callout.fail": "Classic trap",
  "terms.eyebrow": "AI / ML · this app only",
  "terms.title": "Words, decoded",
  "terms.body": "Jargon from this course, in plain English. Each ForgeFront app keeps its own list — this one is AI / ML.",
  "module.foundations.title": "Foundations",
  "module.data.title": "Data & Features",
  "module.training.title": "Model Training",
  "module.evaluation.title": "Evaluation",
  "module.neural.title": "Neural Networks",
  "module.mlops.title": "MLOps",
  "module.ethics.title": "Ethics",
  "module.certification.title": "Certification",
  "module.labs.title": "Practice Labs",
  "lesson.continue": "Keep going",
  "lesson.finish": "Finish lesson — nice",
  "lesson.simNext": "Lock in this call",
  "lesson.simFail": "Nope — and that’s fine. Read the step and try again. Better here than on a real customer.",
  "lesson.submitCheck": "Check my answers",
  "lesson.checkPass": "Yes! {score}% — you earned that.",
  "lesson.checkFail": "Not yet ({score}%). Take another swing. Guessing is just expensive hope.",
  "lesson.tfLaunchNote": "Opens a scored Terminal Forge lab. Peeking without a pass does not count — but failing and retrying absolutely does.",
  "lesson.tfLaunchCta": "Open scored lab",
  "lesson.reflectTooShort": "Give yourself 40+ characters. A real decision beats a slogan every time.",
  "cert.locked": "Almost — finish every teaching lesson (check + scored lab + reflection) and every module exam first. Then you can take the capstone.",
  "credential.title": "Course completion credential",
  "credential.eyebrow": "ForgeFront Systems · completion record",
  "credential.kicker": "Saved on this device",
  "credential.headline": "Completed",
  "credential.courseLine": "{course} — course and capstone",
  "credential.body": "This record means the holder finished every teaching module, passed the scored Terminal Forge labs, passed every module exam, and passed the capstone exam in this app.",
  "credential.scoreLine": "Capstone score {score}% (pass bar {bar}%).",
  "credential.serial": "Serial {serial}",
  "credential.issued": "Issued {date}",
  "credential.holder": "Name on this record",
  "credential.holderPlaceholder": "Optional — stays on this device",
  "credential.holderSave": "Update name",
  "credential.anonymous": "No name on file (this device’s learner record)",
  "credential.disclaimer": "This is a local completion record saved on this device after you finish this ForgeFront course and its capstone. It does not replace a college degree, a state license, CEUs, or a third-party professional exam.",
  "credential.locked": "No badge yet — and that’s okay. Finish the lessons, exams, and capstone. Skimming does not mint a record (we checked).",
  "credential.print": "Print / save as PDF",
  "credential.open": "Open credential",
  "credential.earnedBanner": "Capstone passed. Your completion record is ready — go flex (quietly).",
  "settings.title": "Settings",
  "settings.language": "Language",
  "settings.company": "Publisher",
  "progress.title": "Progress",
  "progress.state.none": "Not yet",
  "progress.state.viewed": "Peeked in",
  "progress.state.practiced": "Tried it",
  "progress.state.checked": "Quiz done",
  "progress.state.mastered": "Locked in",
  "progress.reflection": "Your notes",
  "notepad.title": "Scratch pad",
  "notepad.hint": "Stays with you across lessons — and into Terminal Forge when you run the desktop apps.",
  "notepad.placeholder": "Dump the confusing bit here. Future-you will thank present-you.",
};

const SHELL_ES = {
  "app.title": "AI / ML",
  "app.placeholderArt": "Arte provisional — iconos finales bloqueados hasta aprobación",
  "nav.home": "Inicio",
  "nav.progress": "Progreso",
  "nav.settings": "Ajustes",
  "nav.credential": "Credencial",
  "nav.terms": "Términos",
  "nav.labs": "Laboratorios",
  "nav.comingSoon": "(pronto)",
  "nav.onboardingHint": "Un toque en la bienvenida y entras. Sin novatadas.",
  "onboarding.title": "Llegaste. Respira.",
  "onboarding.body": "Esto es difícil y da un poco de miedo. Buena noticia: nadie espera que ya hables Robot. Empezamos en humano, luego practicas de verdad. Hecho por ForgeFront Systems.",
  "onboarding.whyTitle": "Por qué la industria todavía te quiere",
  "onboarding.stat1": "Se proyectan unas 280.000 vacantes anuales de informática y TI en EE. UU. para 2025–2035 (BLS, 2026).",
  "onboarding.stat2": "Se proyecta que las ocupaciones de informática y TI crezcan más rápido que el promedio entre 2025 y 2035 (BLS, 2026).",
  "onboarding.stat3": "59 de cada 100 trabajadores necesitan formación para 2030 — las brechas de habilidades son la barrera #1 (WEF).",
  "onboarding.quote": "«El mundo necesita mil millones de desarrolladores.» — Satya Nadella, CEO de Microsoft",
  "onboarding.iot": "Historia IoT: En 1999 Kevin Ashton nombró el «Internet de las cosas» mientras buscaba labial perdido con RFID en P&G — y ayudó a lanzar el Auto-ID Center del MIT. Los sensores hablando a internet empezaron como un lío de inventario.",
  "onboarding.cta": "Va, vamos",
  "home.eyebrow": "AI / ML · tema duro, aterrizaje suave",
  "home.tagline": "Lenguaje claro. Práctica real. Prueba en este dispositivo. Café opcional. Pánico opcional — votamos que no.",
  "home.continue": "Seguir donde lo dejaste",
  "home.levelBeginner": "Amigable para principiantes",
  "home.theoryFirst": "Respira — primero en claro",
  "home.module": "Módulo",
  "home.tfTitle": "Terminal Forge",
  "home.tfBody": "Este es el laboratorio calificado — la parte de «muéstrame». Un enlace de vista previa no es un aprobado. Tus decisiones sí.",
  "home.tfApply": "Abrir el laboratorio calificado",
  "home.systemMap": "Tu camino",
  "home.askHint": "¿Palabras doradas? Tócalas. Diccionario chiquito, cero vergüenza.",
  "callout.operator": "Qué hacer",
  "callout.fail": "Trampa clásica",
  "terms.eyebrow": "AI / ML · solo esta app",
  "terms.title": "Palabras, decodificadas",
  "terms.body": "Jerga de este curso, en lenguaje claro. Cada app de ForgeFront tiene su lista — esta es AI / ML.",
  "module.foundations.title": "Fundamentos",
  "module.data.title": "Datos y características",
  "module.training.title": "Entrenamiento de modelos",
  "module.evaluation.title": "Evaluación",
  "module.neural.title": "Redes neuronales",
  "module.mlops.title": "MLOps",
  "module.ethics.title": "Ética",
  "module.certification.title": "Certificación",
  "module.labs.title": "Laboratorios",
  "lesson.continue": "Seguir",
  "lesson.finish": "Terminar lección — bien",
  "lesson.simNext": "Fijar esta llamada",
  "lesson.simFail": "Nope — y está bien. Lee el paso e inténtalo otra vez. Mejor aquí que con un cliente real.",
  "lesson.submitCheck": "Revisar mis respuestas",
  "lesson.checkPass": "¡Sí! {score}% — te lo ganaste.",
  "lesson.checkFail": "Aún no ({score}%). Otro intento. Adivinar es solo esperanza cara.",
  "lesson.tfLaunchNote": "Abre un laboratorio calificado de Terminal Forge. Mirar sin aprobar no cuenta — fallar y reintentar sí.",
  "lesson.tfLaunchCta": "Abrir laboratorio calificado",
  "lesson.reflectTooShort": "Date 40+ caracteres. Una decisión real le gana a un eslogan siempre.",
  "cert.locked": "Casi — primero termina cada lección (chequeo + lab calificado + reflexión) y cada examen de módulo. Luego puedes hacer el capstone.",
  "credential.title": "Credencial de finalización del curso",
  "credential.eyebrow": "ForgeFront Systems · registro de finalización",
  "credential.kicker": "Guardado en este dispositivo",
  "credential.headline": "Completado",
  "credential.courseLine": "{course} — curso y capstone",
  "credential.body": "Este registro significa que la persona terminó cada módulo de enseñanza, aprobó los laboratorios calificados de Terminal Forge, aprobó cada examen de módulo y aprobó el examen capstone en esta app.",
  "credential.scoreLine": "Puntaje del capstone {score}% (barra de aprobado {bar}%).",
  "credential.serial": "Serie {serial}",
  "credential.issued": "Emitido {date}",
  "credential.holder": "Nombre en este registro",
  "credential.holderPlaceholder": "Opcional — permanece en este dispositivo",
  "credential.holderSave": "Actualizar nombre",
  "credential.anonymous": "Sin nombre en el archivo (registro de este dispositivo)",
  "credential.disclaimer": "Este es un registro local de finalización guardado en este dispositivo después de completar este curso de ForgeFront y su capstone. No reemplaza un título universitario, una licencia estatal, CEUs ni un examen profesional de terceros.",
  "credential.locked": "Aún no hay insignia — y está bien. Termina lecciones, exámenes y capstone. Mirar por encima no imprime un registro (lo checamos).",
  "credential.print": "Imprimir / guardar como PDF",
  "credential.open": "Abrir credencial",
  "credential.earnedBanner": "Capstone aprobado. Tu registro está listo — presumelo (con calma).",
  "settings.title": "Ajustes",
  "settings.language": "Idioma",
  "settings.company": "Editor",
  "progress.title": "Progreso",
  "progress.state.none": "Todavía no",
  "progress.state.viewed": "Echó un vistazo",
  "progress.state.practiced": "Lo intentó",
  "progress.state.checked": "Quiz listo",
  "progress.state.mastered": "Quedó fijo",
  "progress.reflection": "Tus notas",
  "notepad.title": "Bloc de notas",
  "notepad.hint": "Te sigue entre lecciones — y a Terminal Forge cuando usas las apps de escritorio.",
  "notepad.placeholder": "Tira aquí lo confuso. El tú del futuro te lo agradece.",
};

const modules = [
  foundations,
  dataFeatures,
  training,
  evaluation,
  neural,
  mlops,
  ethics,
  certification,
];

function put(stringsEn, stringsEs, key, bilingual) {
  stringsEn[key] = bilingual.en;
  stringsEs[key] = bilingual.es;
}

async function wipeJsonDir(dir) {
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
}

async function main() {
  await wipeJsonDir(path.join(contentRoot, "lessons"));
  await wipeJsonDir(path.join(contentRoot, "assessments"));
  await wipeJsonDir(path.join(contentRoot, "simulations"));
  await wipeJsonDir(path.join(contentRoot, "terminal-labs"));
  await wipeJsonDir(path.join(contentRoot, "tf-scenarios"));

  const stringsEn = { ...SHELL_EN };
  const stringsEs = { ...SHELL_ES };
  const manifestModules = [];
  const inbound = {};
  const answerKeys = {};

  for (const mod of modules) {
    manifestModules.push({
      id: mod.id,
      titleKey: `module.${mod.navKey}.title`,
      status: "live",
      kind: mod.kind ?? "standard",
      lessonIds: mod.units.map((u) => u.id),
    });

    for (const unit of mod.units) {
      put(stringsEn, stringsEs, `lesson.${unit.id}.title`, unit.title);
      put(stringsEn, stringsEs, `lesson.${unit.id}.summary`, unit.summary);

      if (unit.kind === "exam") {
        const assessmentId = `${unit.id}-check`;
        await writeFile(
          path.join(contentRoot, "lessons", `${unit.id}.json`),
          `${JSON.stringify(
            {
              id: unit.id,
              moduleId: unit.moduleId,
              order: unit.order,
              role: unit.role,
              titleKey: `lesson.${unit.id}.title`,
              summaryKey: `lesson.${unit.id}.summary`,
              estimatedMinutes: unit.minutes,
              blocks: [
                { type: "check", id: `${unit.id}-c`, titleKey: `lesson.${unit.id}.check.title`, assessmentId },
              ],
            },
            null,
            2,
          )}\n`,
        );
        put(stringsEn, stringsEs, `lesson.${unit.id}.check.title`, {
          en: unit.role === "certification" ? "Certification exam" : "Module exam",
          es: unit.role === "certification" ? "Examen de certificación" : "Examen de módulo",
        });
        await writeAssessment(unit.id, assessmentId, unit.check, stringsEn, stringsEs, unit.role === "certification" ? 0.85 : 0.8);
        continue;
      }

      const simId = `${unit.id}-sim`;
      const assessmentId = `${unit.id}-check`;
      const labId = `${unit.id}-tf`;
      const scenarioId = unit.tf.scenarioId;
      const worked = unit.worked ?? WORKED[unit.id];
      const blocks = [
        { type: "theory", id: `${unit.id}-t`, titleKey: `lesson.${unit.id}.theory.title`, bodyKey: `lesson.${unit.id}.theory.body` },
        { type: "mental_model", id: `${unit.id}-m`, titleKey: `lesson.${unit.id}.model.title`, bodyKey: `lesson.${unit.id}.model.body` },
        { type: "example", id: `${unit.id}-e`, titleKey: `lesson.${unit.id}.example.title`, bodyKey: `lesson.${unit.id}.example.body` },
      ];
      if (worked) {
        blocks.push({
          type: "example",
          id: `${unit.id}-w`,
          titleKey: `lesson.${unit.id}.worked.title`,
          bodyKey: `lesson.${unit.id}.worked.body`,
        });
      }
      blocks.push(
        { type: "simulation", id: `${unit.id}-s`, titleKey: `lesson.${unit.id}.sim.title`, simulationId: simId },
        { type: "check", id: `${unit.id}-c`, titleKey: `lesson.${unit.id}.check.title`, assessmentId },
        { type: "terminal_forge", id: `${unit.id}-tf`, titleKey: `lesson.${unit.id}.tf.title`, scenarioId },
        { type: "reflection", id: `${unit.id}-r`, titleKey: `lesson.${unit.id}.reflect.title`, promptKey: `lesson.${unit.id}.reflect.prompt` },
      );

      await writeFile(
        path.join(contentRoot, "lessons", `${unit.id}.json`),
        `${JSON.stringify(
          {
            id: unit.id,
            moduleId: unit.moduleId,
            order: unit.order,
            role: "lesson",
            titleKey: `lesson.${unit.id}.title`,
            summaryKey: `lesson.${unit.id}.summary`,
            estimatedMinutes: unit.minutes,
            blocks,
          },
          null,
          2,
        )}\n`,
      );

      const depth = DEPTH[unit.id] ?? {};
      const theory = depth.theory ?? unit.theory;
      const model = depth.model ?? unit.model;
      const example = depth.example ?? unit.example;

      put(stringsEn, stringsEs, `lesson.${unit.id}.theory.title`, Lpair("The idea", "La idea"));
      put(stringsEn, stringsEs, `lesson.${unit.id}.theory.body`, theory);
      if (unit.theoryNote) put(stringsEn, stringsEs, `lesson.${unit.id}.theory.operator`, unit.theoryNote);
      if (unit.theoryFail) put(stringsEn, stringsEs, `lesson.${unit.id}.theory.fail`, unit.theoryFail);
      put(stringsEn, stringsEs, `lesson.${unit.id}.model.title`, Lpair("Picture this", "Imagínalo"));
      put(stringsEn, stringsEs, `lesson.${unit.id}.model.body`, model);
      if (unit.modelNote) put(stringsEn, stringsEs, `lesson.${unit.id}.model.operator`, unit.modelNote);
      put(stringsEn, stringsEs, `lesson.${unit.id}.example.title`, Lpair("In the real world", "En el mundo real"));
      put(stringsEn, stringsEs, `lesson.${unit.id}.example.body`, example);
      if (unit.exampleFail) put(stringsEn, stringsEs, `lesson.${unit.id}.example.fail`, unit.exampleFail);
      if (worked) {
        put(stringsEn, stringsEs, `lesson.${unit.id}.worked.title`, Lpair("Worked numbers", "Números trabajados"));
        put(stringsEn, stringsEs, `lesson.${unit.id}.worked.body`, worked);
      }
      put(stringsEn, stringsEs, `lesson.${unit.id}.sim.title`, Lpair("Practice call", "Práctica"));
      put(stringsEn, stringsEs, `lesson.${unit.id}.check.title`, Lpair("Quick check", "Chequeo rápido"));
      put(stringsEn, stringsEs, `lesson.${unit.id}.tf.title`, Lpair("Scored lab · Terminal Forge", "Lab calificado · Terminal Forge"));
      put(stringsEn, stringsEs, `lesson.${unit.id}.reflect.title`, Lpair("Your turn", "Tu turno"));
      put(stringsEn, stringsEs, `lesson.${unit.id}.reflect.prompt`, unit.reflect);

      put(stringsEn, stringsEs, `sim.${unit.id}.desc`, unit.sim.desc);
      put(stringsEn, stringsEs, `sim.${unit.id}.result`, unit.sim.result);
      const simSteps = unit.sim.steps.map((step, idx) => {
        const n = idx + 1;
        put(stringsEn, stringsEs, `sim.${unit.id}.step${n}`, step.prompt);
        put(stringsEn, stringsEs, `sim.${unit.id}.fail${n}`, step.fail);
        for (const c of step.choices) {
          put(stringsEn, stringsEs, `sim.${unit.id}.step${n}.${c.id}`, { en: c.en, es: c.es });
        }
        return {
          id: step.id,
          labelKey: `sim.${unit.id}.step${n}`,
          resultKey: `sim.${unit.id}.result`,
          failKey: `sim.${unit.id}.fail${n}`,
          choices: step.choices.map((c) => ({
            id: c.id,
            labelKey: `sim.${unit.id}.step${n}.${c.id}`,
            correct: c.correct,
          })),
        };
      });

      await writeFile(
        path.join(contentRoot, "simulations", `${simId}.json`),
        `${JSON.stringify(
          {
            id: simId,
            lessonId: unit.id,
            titleKey: `lesson.${unit.id}.sim.title`,
            descriptionKey: `sim.${unit.id}.desc`,
            steps: simSteps,
          },
          null,
          2,
        )}\n`,
      );

      await writeAssessment(unit.id, assessmentId, unit.check, stringsEn, stringsEs, 0.8);

      await writeFile(
        path.join(contentRoot, "terminal-labs", `${labId}.json`),
        `${JSON.stringify(
          {
            id: labId,
            scenarioId,
            lessonId: unit.id,
            titleKey: `lesson.${unit.id}.tf.title`,
            mode: "practice",
            difficulty: unit.order === 1 ? "intro" : "core",
          },
          null,
          2,
        )}\n`,
      );
      await writeFile(
        path.join(contentRoot, "tf-scenarios", `${scenarioId}.json`),
        `${JSON.stringify(
          {
            scenarioId,
            title: unit.tf.title.en,
            mode: "practice",
            difficulty: unit.order === 1 ? "intro" : "core",
            objectives: unit.tf.objectives.en,
            estimatedMinutes: 18,
          },
          null,
          2,
        )}\n`,
      );

      inbound[scenarioId] = {
        scenarioId,
        title: unit.tf.title,
        objectives: unit.tf.objectives,
        prompt: unit.tf.prompt,
        checkId: "scored-practice",
        items: unit.tf.items.map((item) => ({
          id: item.id,
          prompt: item.prompt,
          choices: item.choices.map((c) => ({
            id: c.id,
            label: { en: c.en, es: c.es },
          })),
        })),
      };
      answerKeys[scenarioId] = {
        passThreshold: 1,
        notesMin: 40,
        keys: Object.fromEntries(
          unit.tf.items.map((item) => {
            const correct = item.choices.find((c) => c.correct);
            if (!correct) throw new Error(`${scenarioId} ${item.id} missing correct choice`);
            return [item.id, correct.id];
          }),
        ),
      };
    }
  }

  await writeFile(
    path.join(contentRoot, "app.manifest.json"),
    `${JSON.stringify(
      {
        appId: "ai-ml",
        displayNameKey: "app.title",
        companyName: "ForgeFront Systems",
        version: "0.2.0",
        locales: ["en", "es"],
        defaultLocale: "en",
        trainingStandard: "certification",
        modules: manifestModules,
        terminalForge: { sdkContractVersion: "1.0.0", handoffPreviewOnly: false },
        packaging: {
          packageIdentityName: "ForgeFrontSystems.aiml.Placeholder",
          publisherDisplayName: "ForgeFront Systems",
          blockedUntilResolved: [
            "partnerCenterIdentity",
            "finalStoreIcons",
            "privacyPolicyUrl",
            "ageRatingsQuestionnaire",
          ],
        },
      },
      null,
      2,
    )}\n`,
  );

  await writeFile(
    path.join(contentRoot, "i18n", "en.json"),
    `${JSON.stringify({ locale: "en", strings: stringsEn }, null, 2)}\n`,
  );
  await writeFile(
    path.join(contentRoot, "i18n", "es.json"),
    `${JSON.stringify({ locale: "es", strings: stringsEs }, null, 2)}\n`,
  );

  await writeTfInbound(inbound, answerKeys);
  console.log(`Compiled AI/ML certification course → ${contentRoot}`);
  console.log(`TF inbound labs: ${Object.keys(inbound).length}`);
}

function Lpair(en, es) {
  return { en, es };
}

async function writeAssessment(lessonId, assessmentId, items, stringsEn, stringsEs, threshold) {
  for (const item of items) {
    put(stringsEn, stringsEs, `check.${lessonId}.${item.id}.prompt`, item.prompt);
    const explain =
      item.explain?.en?.trim() && item.explain?.es?.trim()
        ? item.explain
        : Lpair(
            `Wrong options violate the operational rule. Re-read: ${item.prompt.en}`,
            `Las opciones incorrectas violan la regla operativa. Relee: ${item.prompt.es}`,
          );
    put(stringsEn, stringsEs, `check.${lessonId}.${item.id}.explain`, explain);
    for (const c of item.choices) {
      put(stringsEn, stringsEs, `check.${lessonId}.${item.id}.${c.id}`, { en: c.en, es: c.es });
    }
  }
  await writeFile(
    path.join(contentRoot, "assessments", `${assessmentId}.json`),
    `${JSON.stringify(
      {
        id: assessmentId,
        lessonId,
        titleKey: `lesson.${lessonId}.check.title`,
        passThreshold: threshold,
        items: items.map((item) => ({
          id: item.id,
          promptKey: `check.${lessonId}.${item.id}.prompt`,
          explanationKey: `check.${lessonId}.${item.id}.explain`,
          choices: item.choices.map((c) => ({
            id: c.id,
            labelKey: `check.${lessonId}.${item.id}.${c.id}`,
            correct: c.correct,
          })),
        })),
      },
      null,
      2,
    )}\n`,
  );
}

async function writeTfInbound(inbound, answerKeys) {
  const ids = Object.keys(inbound);
  const js = `/** Allowlisted ForgeFront subject-app labs. Generated from AI/ML cert course. Not part of the 18-track rewrite. */
export const FORGEFRONT_INBOUND_SCENARIOS = ${JSON.stringify(inbound, null, 2)};

export function getInboundScenario(scenarioId) {
  return FORGEFRONT_INBOUND_SCENARIOS[scenarioId] ?? null;
}
`;
  await writeFile(path.join(tfRoot, "src", "data", "forgefrontInbound.js"), js);

  const allow = `const FORGEFRONT_INBOUND_IDS = new Set(${JSON.stringify(ids, null, 2)});

module.exports = { FORGEFRONT_INBOUND_IDS };
`;
  await writeFile(path.join(tfRoot, "electron", "inboundAllowlist.cjs"), allow);

  const keys = `/** Answer keys for ForgeFront inbound labs. Graded in main process — renderer cannot fake a pass. */
const INBOUND_LAB_KEYS = ${JSON.stringify(answerKeys, null, 2)};

function gradeInboundLab(payload) {
  const spec = INBOUND_LAB_KEYS[payload?.scenarioId];
  if (!spec) {
    return { ok: false, message: "Scenario is not a scored ForgeFront lab." };
  }
  const notes = String(payload.notes || "").trim();
  if (notes.length < spec.notesMin) {
    return {
      ok: false,
      message: \`Write a real answer in notes (at least \${spec.notesMin} characters). This is not a pass.\`,
    };
  }
  const answers = payload.answers && typeof payload.answers === "object" ? payload.answers : {};
  const ids = Object.keys(spec.keys);
  let correct = 0;
  for (const id of ids) {
    if (answers[id] === spec.keys[id]) correct += 1;
  }
  const score = ids.length === 0 ? 0 : correct / ids.length;
  if (score < spec.passThreshold) {
    return {
      ok: false,
      score,
      message: \`Lab failed (\${correct}/\${ids.length}). Fix the decisions and retry. Evidence was not sent.\`,
    };
  }
  return {
    ok: true,
    score,
    detail: \`Scored inbound lab \${correct}/\${ids.length}. Notes: \${notes.slice(0, 240)}\`,
  };
}

module.exports = { INBOUND_LAB_KEYS, gradeInboundLab };
`;
  await writeFile(path.join(tfRoot, "electron", "inboundAnswerKeys.cjs"), keys);
}

await main();

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Callout } from "@forgefront/ui-components";
import {
  CERT_REFLECTION_MIN_CHARS,
  buildCourseCredential,
  canIssueCredential,
  certificationPrereqsMet,
  moduleExamPrereqsMet,
  nextProgressAfterBlock,
  resolveMasteryState,
  scoreAssessment,
  scoreSimulationStep,
} from "@forgefront/lesson-engine";
import { LabEvidence, verifyLabEvidence } from "@forgefront/terminal-forge-sdk";
import { useLearner } from "../state";
import { applyEvidenceToProgress, launchOrPreviewTf } from "../tfLaunch";
import { LessonFigure } from "../visual/LessonFigure";
import { GlossedText } from "../visual/GlossedText";
import { TrackArt } from "../visual/TrackArt";

export function LessonPage() {
  const {
    i18n,
    lesson,
    assessment,
    simulation,
    terminalLab,
    store,
    refresh,
    snapshot,
    manifest,
    catalog,
  } = useLearner();
  const [blockIndex, setBlockIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkResult, setCheckResult] = useState<string | null>(null);
  const [checkPassed, setCheckPassed] = useState<boolean | null>(null);
  const [simStep, setSimStep] = useState(0);
  const [simChoice, setSimChoice] = useState<string | undefined>(undefined);
  const [simError, setSimError] = useState<string | null>(null);
  const [handoff, setHandoff] = useState<string | null>(null);
  const [reflection, setReflection] = useState("");
  const [reflectError, setReflectError] = useState<string | null>(null);

  const moduleMeta = manifest.modules.find((m) => m.id === lesson.moduleId);
  const chapterIndex = (moduleMeta?.lessonIds.indexOf(lesson.id) ?? -1) + 1;
  const chapterLabel =
    chapterIndex > 0
      ? snapshot.locale === "es"
        ? `Capítulo ${chapterIndex}`
        : `Chapter ${chapterIndex}`
      : null;

  const examLocked =
    lesson.role === "module_exam" &&
    !moduleExamPrereqsMet({
      examLessonId: lesson.id,
      manifest,
      lessons: Object.values(catalog.lessonsById),
      lessonState: snapshot.lessons,
    });
  const certLocked =
    lesson.role === "certification" &&
    !certificationPrereqsMet({
      manifest,
      lessons: Object.values(catalog.lessonsById),
      lessonState: snapshot.lessons,
    });

  useEffect(() => {
    setBlockIndex(0);
    setAnswers({});
    setCheckResult(null);
    setCheckPassed(null);
    setSimStep(0);
    setSimChoice(undefined);
    setSimError(null);
    setHandoff(null);
    setReflection("");
    setReflectError(null);
  }, [lesson.id]);

  useEffect(() => {
    const unsub = window.forgefront?.onLabEvidence?.(async (raw) => {
      const parsed = LabEvidence.safeParse(raw);
      if (!parsed.success) return;
      if (!(await verifyLabEvidence(parsed.data))) return;
      if (parsed.data.scenario_id !== terminalLab?.scenarioId) return;
      const passed = applyEvidenceToProgress(parsed.data) === "checked";
      store.upsertLesson({
        lessonId: lesson.id,
        state: passed ? "checked" : "practiced",
        updatedAt: Date.now(),
        tfEvidencePassed: passed,
      });
      refresh();
    });
    return () => {
      unsub?.();
    };
  }, [lesson.id, refresh, store, terminalLab?.scenarioId]);

  const block = lesson.blocks[blockIndex]!;
  const atEnd = blockIndex >= lesson.blocks.length - 1;
  const sim = useMemo(() => simulation, [simulation]);
  const currentSimStep = sim?.steps[Math.min(simStep, Math.max(sim.steps.length - 1, 0))];

  const advance = (checkPassed?: boolean) => {
    const state = nextProgressAfterBlock(block, checkPassed);
    store.upsertLesson({
      lessonId: lesson.id,
      state,
      updatedAt: Date.now(),
      checkScore: checkPassed === undefined ? undefined : checkPassed ? 1 : 0,
      reflection: block.type === "reflection" ? reflection : undefined,
    });
    refresh();
    if (!atEnd) setBlockIndex((i) => i + 1);
  };

  if (examLocked) {
    return (
      <div className="lesson-stage" data-testid="ff-lesson">
        <div data-testid={`ff-lesson-id-${lesson.id}`} hidden />
        <p className="eyebrow">{i18n.t(lesson.titleKey)}</p>
        <h2 data-testid="ff-panel-title">{i18n.t(lesson.titleKey)}</h2>
        <p className="block" data-testid="ff-exam-locked">
          {i18n.t("exam.locked")}
        </p>
      </div>
    );
  }

  if (certLocked) {
    return (
      <div className="lesson-stage" data-testid="ff-lesson">
        <div data-testid={`ff-lesson-id-${lesson.id}`} hidden />
        <p className="eyebrow">{i18n.t(lesson.titleKey)}</p>
        <h2 data-testid="ff-panel-title">{i18n.t(lesson.titleKey)}</h2>
        <p className="block" data-testid="ff-cert-locked">
          {i18n.t("cert.locked")}
        </p>
      </div>
    );
  }

  return (
    <div className="lesson-stage chapter" data-testid="ff-lesson">
      <div data-testid={`ff-lesson-id-${lesson.id}`} hidden />
      <header className="chapter-head">
        <p className="chapter-kicker">
          {moduleMeta ? i18n.t(moduleMeta.titleKey) : null}
          {moduleMeta && chapterLabel ? " · " : null}
          {chapterLabel}
        </p>
        <h1 className="chapter-title">{i18n.t(lesson.titleKey)}</h1>
        <p className="chapter-deck">{i18n.t(lesson.summaryKey)}</p>
        <ol className="lesson-pips chapter-pips" aria-label={snapshot.locale === "es" ? "Secciones" : "Sections"}>
          {lesson.blocks.map((b, idx) => (
            <li key={b.id} className={`lesson-pip${idx === blockIndex ? " active" : ""}`}>
              {i18n.t(b.titleKey)}
            </li>
          ))}
        </ol>
        <h2 className="chapter-section" data-testid="ff-panel-title">
          {i18n.t(block.titleKey)}
        </h2>
      </header>
      <div data-testid={`ff-lesson-block-${block.type}`} />

      {block.type === "theory" || block.type === "example" ? (
        <div className="chapter-spread" data-testid="ff-chapter-spread">
          <div className="chapter-prose">
            <GlossedText text={i18n.t(block.bodyKey)} locale={snapshot.locale} />
            {block.id.endsWith("-w")
              ? null
              : calloutIfPresent(
                  i18n,
                  lesson.id,
                  block.type,
                  "operator",
                  i18n.t("callout.operator"),
                )}
            {block.id.endsWith("-w")
              ? null
              : calloutIfPresent(i18n, lesson.id, block.type, "fail", i18n.t("callout.fail"))}
          </div>
          <aside className="chapter-aside" aria-label={snapshot.locale === "es" ? "Ilustración" : "Illustration"}>
            <LessonFigure
              lessonId={lesson.id}
              blockType={block.type}
              locale={snapshot.locale}
              compact
            />
          </aside>
        </div>
      ) : null}

      {block.type === "mental_model" ? (
        <div className="chapter-spread chapter-spread-prose" data-testid="ff-mental-model-prose">
          <div className="chapter-prose mental-model-card">
            <GlossedText text={i18n.t(block.bodyKey)} locale={snapshot.locale} />
            {calloutIfPresent(
              i18n,
              lesson.id,
              block.type,
              "operator",
              i18n.t("callout.operator"),
            )}
            {calloutIfPresent(i18n, lesson.id, block.type, "fail", i18n.t("callout.fail"))}
          </div>
        </div>
      ) : null}

      {block.type === "simulation" ? (
        sim && currentSimStep ? (
          <div className="sim-cinema" data-testid="ff-sim-board">
            <div className="sim-stage">
              <img className="sim-photo" src="/art/ff-sim-decision.jpg" alt="" draggable={false} />
              <div className="scene-grain" aria-hidden />
              <div className="sim-veil" aria-hidden />
              <div className="sim-panel">
                <p className="eyebrow">
                  {snapshot.locale === "es" ? "Simulación" : "Simulation"}
                </p>
                <p className="sim-prompt">{i18n.t(currentSimStep.labelKey)}</p>
                {currentSimStep.choices ? (
                  <div className="choices">
                    {currentSimStep.choices.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`choice${simChoice === c.id ? " selected" : ""}`}
                        data-testid={`ff-sim-choice-${currentSimStep.id}-${c.id}`}
                        onClick={() => {
                          setSimChoice(c.id);
                          setSimError(null);
                        }}
                      >
                        {i18n.t(c.labelKey)}
                      </button>
                    ))}
                  </div>
                ) : null}
                {simError ? (
                  <p className="block soft-nudge soft-nudge-fail" data-testid="ff-sim-fail">
                    {simError}
                  </p>
                ) : null}
                {simStep < sim.steps.length ? (
                  <Button
                    testId="ff-lesson-sim-next"
                    onClick={() => {
                      const result = scoreSimulationStep(currentSimStep, simChoice);
                      if (result.requiresChoice && !result.ok) {
                        setSimError(
                          currentSimStep.failKey
                            ? i18n.t(currentSimStep.failKey)
                            : i18n.t("lesson.simFail"),
                        );
                        return;
                      }
                      const next = simStep + 1;
                      setSimStep(next);
                      setSimChoice(undefined);
                      setSimError(null);
                      if (next >= sim.steps.length) {
                        store.upsertLesson({
                          lessonId: lesson.id,
                          state: "practiced",
                          updatedAt: Date.now(),
                          simPassed: true,
                        });
                        refresh();
                      }
                    }}
                  >
                    {i18n.t("lesson.simNext")}
                  </Button>
                ) : (
                  <p className="block">{i18n.t(sim.steps[sim.steps.length - 1]!.resultKey)}</p>
                )}
              </div>
            </div>
            <p className="block muted">{i18n.t(sim.descriptionKey)}</p>
          </div>
        ) : (
          <p className="block">Missing simulation for this lesson.</p>
        )
      ) : null}

      {block.type === "check" ? (
        assessment ? (
          <div>
            {assessment.items.map((item) => (
              <div key={item.id} className="exam-item">
                <div>{i18n.t(item.promptKey)}</div>
                <div className="choices">
                  {item.choices.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`choice${answers[item.id] === c.id ? " selected" : ""}`}
                      data-testid={`ff-choice-${item.id}-${c.id}`}
                      onClick={() => setAnswers((a) => ({ ...a, [item.id]: c.id }))}
                    >
                      {i18n.t(c.labelKey)}
                      {answers[item.id] === c.id ? " ✓" : ""}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <Button
              testId="ff-lesson-submit-check"
              onClick={() => {
                if (
                  lesson.role === "module_exam" &&
                  !moduleExamPrereqsMet({
                    examLessonId: lesson.id,
                    manifest,
                    lessons: Object.values(catalog.lessonsById),
                    lessonState: store.load().lessons,
                  })
                ) {
                  return;
                }
                const result = scoreAssessment(assessment, answers);
                setCheckResult(
                  result.passed
                    ? i18n.t("lesson.checkPass", { score: Math.round(result.score * 100) })
                    : i18n.t("lesson.checkFail", { score: Math.round(result.score * 100) }),
                );
                setCheckPassed(result.passed);
                store.upsertLesson({
                  lessonId: lesson.id,
                  state: result.passed ? "checked" : "practiced",
                  updatedAt: Date.now(),
                  checkScore: result.score,
                });
                const prereqsMet = certificationPrereqsMet({
                  manifest,
                  lessons: Object.values(catalog.lessonsById),
                  lessonState: store.load().lessons,
                });
                const gate = canIssueCredential({
                  lessonRole: lesson.role,
                  examPassed: result.passed,
                  score: result.score,
                  passThreshold: assessment.passThreshold,
                  prereqsMet,
                  existing: store.load().credential,
                });
                if (gate.ok) {
                  store.issueCredential(
                    buildCourseCredential({
                      appId: manifest.appId,
                      examLessonId: lesson.id,
                      score: result.score,
                      passThreshold: assessment.passThreshold,
                    }),
                  );
                }
                refresh();
                if (result.passed) advance(true);
              }}
            >
              {i18n.t("lesson.submitCheck")}
            </Button>
            {checkResult ? (
              <p
                className={`block soft-nudge ${checkPassed ? "soft-nudge-pass" : "soft-nudge-fail"}`}
                data-testid="ff-lesson-check-result"
              >
                {checkResult}
              </p>
            ) : null}
            {snapshot.credential && lesson.role === "certification" ? (
              <p className="block">
                <Link to="/credential" data-testid="ff-open-credential">
                  {i18n.t("credential.open")}
                </Link>
              </p>
            ) : null}
          </div>
        ) : (
          <p className="block">Missing assessment for this lesson.</p>
        )
      ) : null}

      {block.type === "terminal_forge" ? (
        <div className="tf-pad tf-cinema">
          <TrackArt kind="lab" size="hero" title={i18n.t("home.tfTitle")} />
          <div className="tf-copy">
            <p className="block">{i18n.t("lesson.tfLaunchNote")}</p>
            {!handoff ? (
              <Button
                testId="ff-lesson-tf-preview-cta"
                onClick={async () => {
                  const result = await launchOrPreviewTf({
                    appId: manifest.appId,
                    lessonId: lesson.id,
                    scenarioId: terminalLab?.scenarioId ?? block.scenarioId,
                    locale: snapshot.locale,
                    learnerId: "local-learner",
                  });
                  setHandoff(result.message);
                }}
              >
                {i18n.t("lesson.tfLaunchCta")}
              </Button>
            ) : (
              <>
                <pre className="preview-box" data-testid="ff-lesson-tf-preview-uri">
                  {handoff}
                </pre>
                <Button testId="ff-lesson-continue" onClick={() => advance()}>
                  {i18n.t("lesson.continue")}
                </Button>
              </>
            )}
          </div>
        </div>
      ) : null}

      {block.type === "reflection" ? (
        <div className="reflect-card">
          <p className="block">{i18n.t(block.promptKey)}</p>
          <textarea
            data-testid="ff-lesson-reflection"
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            rows={5}
          />
          {reflectError ? (
            <p className="block soft-nudge soft-nudge-fail" data-testid="ff-reflect-error">
              {reflectError}
            </p>
          ) : null}
        </div>
      ) : null}

      {block.type !== "check" &&
      block.type !== "terminal_forge" &&
      !(block.type === "simulation" && sim && simStep < sim.steps.length) ? (
        <div style={{ marginTop: 16 }}>
          <Button
            testId="ff-lesson-continue"
            onClick={() => {
              if (block.type === "simulation" && sim && simStep < sim.steps.length) {
                return;
              }
              if (block.type === "reflection") {
                if (reflection.trim().length < CERT_REFLECTION_MIN_CHARS) {
                  setReflectError(i18n.t("lesson.reflectTooShort"));
                  return;
                }
                const existing = snapshot.lessons[lesson.id];
                const requiresTf = lesson.blocks.some((b) => b.type === "terminal_forge");
                const state = resolveMasteryState({
                  checkPassed: (existing?.checkScore ?? 0) >= (assessment?.passThreshold ?? 0.8) || existing?.state === "checked" || existing?.state === "mastered",
                  simPassed: existing?.simPassed === true || !lesson.blocks.some((b) => b.type === "simulation"),
                  tfEvidencePassed: existing?.tfEvidencePassed === true,
                  reflectionComplete: true,
                  requiresTf,
                });
                store.upsertLesson({
                  lessonId: lesson.id,
                  state,
                  updatedAt: Date.now(),
                  reflection,
                });
                refresh();
                return;
              }
              advance();
            }}
          >
            {atEnd ? i18n.t("lesson.finish") : i18n.t("lesson.continue")}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function calloutIfPresent(
  i18n: { t: (key: string) => string },
  lessonId: string,
  blockType: string,
  kind: "operator" | "fail",
  title: string,
) {
  const prefix =
    blockType === "theory" ? "theory" : blockType === "mental_model" ? "model" : blockType === "example" ? "example" : null;
  if (!prefix) return null;
  const key = `lesson.${lessonId}.${prefix}.${kind}`;
  const text = i18n.t(key);
  if (text === key) return null;
  return (
    <Callout variant={kind === "fail" ? "fail" : "operator"} title={title}>
      {text}
    </Callout>
  );
}

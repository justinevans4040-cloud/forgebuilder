import { useMemo, useState } from "react";
import { Button, Panel } from "@forgefront/ui-components";
import { nextProgressAfterBlock, scoreAssessment } from "@forgefront/lesson-engine";
import {
  createLaunchClaims,
  encodeHandoffPreview,
} from "@forgefront/terminal-forge-sdk";
import { useLearner } from "../state";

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
  } = useLearner();
  const [blockIndex, setBlockIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkResult, setCheckResult] = useState<string | null>(null);
  const [simStep, setSimStep] = useState(0);
  const [handoff, setHandoff] = useState<string | null>(null);
  const [reflection, setReflection] = useState("");

  const block = lesson.blocks[blockIndex]!;
  const atEnd = blockIndex >= lesson.blocks.length - 1;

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

  const sim = useMemo(() => simulation, [simulation]);

  return (
    <Panel title={i18n.t(block.titleKey)} testId="ff-lesson">
      <div data-testid={`ff-lesson-block-${block.type}`} />

      {block.type === "theory" ||
      block.type === "mental_model" ||
      block.type === "example" ? (
        <p className="block">{i18n.t(block.bodyKey)}</p>
      ) : null}

      {block.type === "simulation" ? (
        <div>
          <p className="block">{i18n.t(sim.descriptionKey)}</p>
          <p className="block">
            {i18n.t(sim.steps[Math.min(simStep, sim.steps.length - 1)]!.labelKey)}
          </p>
          {simStep < sim.steps.length ? (
            <Button
              testId="ff-lesson-sim-next"
              onClick={() => {
                setSimStep((s) => s + 1);
              }}
            >
              {i18n.t("lesson.simNext")}
            </Button>
          ) : (
            <p className="block">{i18n.t(sim.steps[sim.steps.length - 1]!.resultKey)}</p>
          )}
        </div>
      ) : null}

      {block.type === "check" ? (
        <div>
          {assessment.items.map((item) => (
            <div key={item.id} style={{ marginBottom: 16 }}>
              <div>{i18n.t(item.promptKey)}</div>
              <div className="choices">
                {item.choices.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="choice"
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
              const result = scoreAssessment(assessment, answers);
              setCheckResult(
                result.passed
                  ? i18n.t("lesson.checkPass", { score: Math.round(result.score * 100) })
                  : i18n.t("lesson.checkFail", { score: Math.round(result.score * 100) }),
              );
              advance(result.passed);
            }}
          >
            {i18n.t("lesson.submitCheck")}
          </Button>
          {checkResult ? (
            <p className="block" data-testid="ff-lesson-check-result">
              {checkResult}
            </p>
          ) : null}
        </div>
      ) : null}

      {block.type === "terminal_forge" ? (
        <div>
          <p className="block">{i18n.t("lesson.tfPreviewNote")}</p>
          {!handoff ? (
            <Button
              testId="ff-lesson-tf-preview-cta"
              onClick={() => {
                const claims = createLaunchClaims({
                  appId: manifest.appId,
                  lessonId: lesson.id,
                  scenarioId: terminalLab.scenarioId,
                  mode: terminalLab.mode,
                  locale: snapshot.locale,
                });
                setHandoff(encodeHandoffPreview(claims));
              }}
            >
              {i18n.t("lesson.tfPreviewCta")}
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
      ) : null}

      {block.type === "reflection" ? (
        <div>
          <p className="block">{i18n.t(block.promptKey)}</p>
          <textarea
            data-testid="ff-lesson-reflection"
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            rows={4}
            style={{
              width: "100%",
              background: "#000",
              color: "#fff",
              border: "1px solid #2a2a2e",
            }}
          />
        </div>
      ) : null}

      {block.type !== "check" && block.type !== "terminal_forge" ? (
        <div style={{ marginTop: 16 }}>
          <Button testId="ff-lesson-continue" onClick={() => advance()}>
            {atEnd ? i18n.t("lesson.finish") : i18n.t("lesson.continue")}
          </Button>
        </div>
      ) : null}
    </Panel>
  );
}

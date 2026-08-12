import { Link, useLocation } from "react-router-dom";
import { Button } from "@forgefront/ui-components";
import { useEffect, useState } from "react";
import { useLearner } from "../state";
import { launchOrPreviewTf } from "../tfLaunch";

export function HomePage() {
  const { i18n, lesson, snapshot, manifest, store, refresh, moduleLessons, moduleId, terminalLab } =
    useLearner();
  const location = useLocation();
  const progress = snapshot.lessons[lesson.id];
  const [tfStatus, setTfStatus] = useState<string | null>(null);
  const focusTf = new URLSearchParams(location.search).get("focus") === "tf";

  useEffect(() => {
    if (!focusTf) return;
    const el = document.querySelector('[data-testid="ff-home-tf"]');
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    el?.classList.add("tf-focus");
    const t = window.setTimeout(() => el?.classList.remove("tf-focus"), 1600);
    return () => window.clearTimeout(t);
  }, [focusTf, location.search]);

  const pct =
    progress?.state === "mastered"
      ? 100
      : progress?.state === "checked"
        ? 75
        : progress?.state === "practiced"
          ? 50
          : progress?.state === "viewed"
            ? 25
            : 0;

  return (
    <div data-testid="ff-home" className="home">
      <section className="home-hero" data-testid="ff-home-hero">
        <p className="eyebrow">{i18n.t("home.eyebrow")}</p>
        <h1 className="hero-title">{i18n.t("app.title")}</h1>
        <p className="hero-line">{i18n.t("home.tagline")}</p>
      </section>

      <section className="home-featured" data-testid="ff-home-featured">
        <h2 className="section-title">{i18n.t(lesson.titleKey)}</h2>
        <p className="block muted">{i18n.t(lesson.summaryKey)}</p>
        <div className="meta-row">
          <span>{lesson.estimatedMinutes} min</span>
          <span>{i18n.t("home.levelBeginner")}</span>
          <span>{i18n.t("home.theoryFirst")}</span>
        </div>
        <div className="progress-track" aria-hidden>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="progress-label" data-testid="ff-home-progress">
          {pct}% ·{" "}
          {progress
            ? i18n.t(`progress.state.${progress.state}`)
            : i18n.t("progress.state.none")}
        </p>
        <Link to={`/lesson/${lesson.id}`} data-testid="ff-open-lesson" className="cta-link">
          <Button testId="ff-home-continue">{i18n.t("home.continue")}</Button>
        </Link>

        {moduleLessons.length > 0 ? (
          <ul className="lesson-list" data-testid="ff-module-lessons">
            {moduleLessons.map((item) => (
              <li key={item.id}>
                <Link to={`/lesson/${item.id}`} data-testid={`ff-open-lesson-${item.id}`}>
                  {i18n.t(item.titleKey)}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        {moduleId ? (
          <p className="muted" data-testid="ff-active-module">
            {i18n.t("home.module")}: {moduleId}
          </p>
        ) : null}
      </section>

      <section className="home-tf" data-testid="ff-home-tf" id="ff-home-tf">
        <h2 className="section-title">{i18n.t("home.tfTitle")}</h2>
        <p className="block muted">{i18n.t("home.tfBody")}</p>
        <div className="tf-actions">
          <Button
            testId="ff-home-tf-apply"
            onClick={async () => {
              const result = await launchOrPreviewTf({
                appId: manifest.appId,
                lessonId: lesson.id,
                scenarioId: terminalLab?.scenarioId ?? `tf-${manifest.appId}-01`,
                locale: snapshot.locale,
                learnerId: "local-learner",
              });
              setTfStatus(result.message);
              if (result.launched || result.previewUri) {
                store.upsertLesson({
                  lessonId: lesson.id,
                  state: "practiced",
                  updatedAt: Date.now(),
                });
                refresh();
              }
            }}
          >
            {i18n.t("home.tfApply")}
          </Button>
        </div>
        {tfStatus ? (
          <pre className="preview-box" data-testid="ff-home-tf-uri">
            {tfStatus}
          </pre>
        ) : null}
      </section>
    </div>
  );
}

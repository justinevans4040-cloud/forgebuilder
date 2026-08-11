import { Link, useLocation } from "react-router-dom";
import { Button } from "@forgefront/ui-components";
import {
  createLaunchClaims,
  encodeHandoffPreview,
} from "@forgefront/terminal-forge-sdk";
import { useEffect, useState } from "react";
import { useLearner } from "../state";

export function HomePage() {
  const { i18n, lesson, snapshot, manifest, store, refresh } = useLearner();
  const location = useLocation();
  const progress = snapshot.lessons[lesson.id];
  const [tfUri, setTfUri] = useState<string | null>(null);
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
      </section>

      <section className="home-tf" data-testid="ff-home-tf" id="ff-home-tf">
        <h2 className="section-title">{i18n.t("home.tfTitle")}</h2>
        <p className="block muted">{i18n.t("home.tfBody")}</p>
        <div className="tf-actions">
          <Button
            testId="ff-home-tf-apply"
            onClick={() => {
              const claims = createLaunchClaims({
                appId: manifest.appId,
                lessonId: lesson.id,
                scenarioId: `tf-${manifest.appId}-01`,
                mode: "practice",
                locale: snapshot.locale,
              });
              setTfUri(encodeHandoffPreview(claims));
              store.upsertLesson({
                lessonId: lesson.id,
                state: "practiced",
                updatedAt: Date.now(),
              });
              refresh();
            }}
          >
            {i18n.t("home.tfApply")}
          </Button>
        </div>
        {tfUri ? (
          <pre className="preview-box" data-testid="ff-home-tf-uri">
            {tfUri}
          </pre>
        ) : null}
      </section>
    </div>
  );
}

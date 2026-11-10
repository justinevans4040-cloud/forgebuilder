import { Link, useLocation } from "react-router-dom";
import { Button } from "@forgefront/ui-components";
import { useEffect, useState } from "react";
import { moduleExamPrereqsMet } from "@forgefront/lesson-engine";
import { useLearner } from "../state";
import { launchOrPreviewTf } from "../tfLaunch";
import { TrackArt, trackKindForLesson } from "../visual/TrackArt";
import {
  COURSE_LANDING,
  COURSE_STATS,
  landingForModule,
  pickLocale,
} from "../content/landings";
import { firstLiveModule, lessonsInModule } from "../contentCatalog";

export function HomePage() {
  const {
    i18n,
    lesson,
    snapshot,
    manifest,
    moduleLessons,
    moduleId,
    isCourseHome,
    terminalLab,
    catalog,
  } = useLearner();
  const location = useLocation();
  const progress = snapshot.lessons[lesson.id];
  const [tfStatus, setTfStatus] = useState<string | null>(null);
  const focusTf = new URLSearchParams(location.search).get("focus") === "tf";
  const locale = snapshot.locale === "es" ? "es" : "en";
  const firstModule = firstLiveModule(manifest);
  const landing = isCourseHome && !focusTf ? COURSE_LANDING : landingForModule(moduleId);

  useEffect(() => {
    if (focusTf) {
      const el = document.querySelector('[data-testid="ff-home-tf"]');
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      el?.classList.add("tf-focus");
      const t = window.setTimeout(() => el?.classList.remove("tf-focus"), 1600);
      return () => window.clearTimeout(t);
    }
    const jumpTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    jumpTop();
    const raf = window.requestAnimationFrame(jumpTop);
    return () => window.cancelAnimationFrame(raf);
  }, [focusTf, moduleId, location.search, isCourseHome]);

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

  const showCourseLanding = isCourseHome && !focusTf;
  const showModuleLanding = Boolean(moduleId) && !focusTf;

  return (
    <div data-testid="ff-home" className="home">
      <section className="home-hero home-hero-bleed" data-testid="ff-home-hero">
        <div className="home-hero-art" aria-hidden>
          <TrackArt kind="hero" size="hero" title={pickLocale(landing.title, locale)} />
        </div>
        <div className="home-hero-copy">
          <p className="eyebrow">{pickLocale(landing.eyebrow, locale)}</p>
          <h1 className="hero-title">{pickLocale(landing.title, locale)}</h1>
          <p className="hero-line">{pickLocale(landing.tagline, locale)}</p>
        </div>
      </section>

      {showCourseLanding ? (
        <section className="landing-panel" data-testid="ff-course-landing">
          <div className="landing-why" data-testid="ff-landing-why">
            <p className="landing-why-title">
              {locale === "es" ? "Por qué la industria todavía te quiere" : "Why the industry still wants you"}
            </p>
            <ul className="landing-stats">
              {COURSE_STATS[locale].map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <blockquote className="landing-quote" data-testid="ff-landing-quote">
            <p>“{pickLocale(landing.quote, locale)}”</p>
            <footer>— {pickLocale(landing.quoteBy, locale)}</footer>
          </blockquote>

          <div className="landing-history" data-testid="ff-landing-history">
            <p className="eyebrow">{pickLocale(landing.historyTitle, locale)}</p>
            <p className="block">{pickLocale(landing.history, locale)}</p>
          </div>

          {firstModule ? (
            <Link
              to={`/?module=${firstModule.id}`}
              data-testid="ff-enter-first-module"
              className="cta-link"
            >
              <Button testId="ff-home-enter-chapter">{pickLocale(landing.cta, locale)}</Button>
            </Link>
          ) : null}
        </section>
      ) : null}

      {showModuleLanding ? (
        <section className="landing-panel landing-panel-compact" data-testid="ff-module-landing">
          <blockquote className="landing-quote" data-testid="ff-landing-quote">
            <p>“{pickLocale(landing.quote, locale)}”</p>
            <footer>— {pickLocale(landing.quoteBy, locale)}</footer>
          </blockquote>
        </section>
      ) : null}

      {showModuleLanding || focusTf ? (
        <section className="home-featured featured-cinema" data-testid="ff-home-featured">
          <div className="featured-split">
            <TrackArt kind="hero" size="card" title={i18n.t(lesson.titleKey)} />
            <div>
              <p className="eyebrow">{i18n.t("home.theoryFirst")}</p>
              <h2 className="section-title">{i18n.t(lesson.titleKey)}</h2>
              <p className="block muted">{i18n.t(lesson.summaryKey)}</p>
              <div className="meta-row">
                <span className="meta-chip">{lesson.estimatedMinutes} min</span>
                <span className="meta-chip">{i18n.t("home.levelBeginner")}</span>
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
                <Button testId="ff-home-continue">
                  {showModuleLanding
                    ? pickLocale(landing.cta, locale)
                    : i18n.t("home.continue")}
                </Button>
              </Link>
            </div>
          </div>

          {(() => {
            const upNext = moduleLessons.filter((item) => item.id !== lesson.id);
            if (upNext.length === 0) return null;
            return (
              <>
                <p className="eyebrow" style={{ marginTop: 22 }}>
                  {locale === "es" ? "Siguiente" : "Up next"}
                </p>
                <div className="lesson-grid" data-testid="ff-module-lessons">
                  {upNext.map((item) => {
                    const state = snapshot.lessons[item.id]?.state;
                    const examLocked =
                      item.role === "module_exam" &&
                      !moduleExamPrereqsMet({
                        examLessonId: item.id,
                        manifest,
                        lessons: Object.values(catalog.lessonsById),
                        lessonState: snapshot.lessons,
                      });
                    return (
                      <Link
                        key={item.id}
                        to={`/lesson/${item.id}`}
                        className={`lesson-card lesson-card-media${examLocked ? " lesson-card-locked" : ""}`}
                        data-testid={`ff-open-lesson-${item.id}`}
                      >
                        <TrackArt kind={trackKindForLesson(item.id)} title={i18n.t(item.titleKey)} />
                        <span className="lesson-card-status">
                          {examLocked
                            ? i18n.t("exam.lockedChip")
                            : state
                              ? i18n.t(`progress.state.${state}`)
                              : i18n.t("progress.state.none")}
                        </span>
                        <span className="lesson-card-title">{i18n.t(item.titleKey)}</span>
                      </Link>
                    );
                  })}
                </div>
              </>
            );
          })()}
          {moduleId ? (
            <p className="muted" data-testid="ff-active-module">
              {i18n.t("home.module")}: {moduleId}
            </p>
          ) : null}
        </section>
      ) : null}

      {showModuleLanding ? (
        <section className="landing-panel" data-testid="ff-landing-history">
          <p className="eyebrow">{pickLocale(landing.historyTitle, locale)}</p>
          <p className="block">{pickLocale(landing.history, locale)}</p>
        </section>
      ) : null}

      <section className="course-path" data-testid="ff-system-map">
        <p className="eyebrow">{i18n.t("home.systemMap")}</p>
        <ol className="course-path-list">
          {manifest.modules
            .filter((mod) => mod.status === "live")
            .map((mod, index) => {
              const lessons = lessonsInModule(catalog, mod.id);
              const states = lessons.map((l) => snapshot.lessons[l.id]?.state);
              const mastered = states.filter((s) => s === "mastered").length;
              const started = states.some((s) => s !== undefined);
              const meta =
                locale === "es"
                  ? mastered === lessons.length && lessons.length > 0
                    ? "Completo"
                    : started
                      ? `${mastered}/${lessons.length} listas`
                      : lessons.length === 1
                        ? "1 lección"
                        : `${lessons.length} lecciones`
                  : mastered === lessons.length && lessons.length > 0
                    ? "Done"
                    : started
                      ? `${mastered}/${lessons.length} done`
                      : lessons.length === 1
                        ? "1 lesson"
                        : `${lessons.length} lessons`;
              return (
                <li key={mod.id}>
                  <Link
                    to={`/?module=${mod.id}`}
                    className={`course-path-step${moduleId === mod.id ? " active" : ""}${
                      mastered === lessons.length && lessons.length > 0 ? " done" : ""
                    }`}
                    data-testid={`ff-system-node-${mod.id}`}
                  >
                    <span className="course-path-num" aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="course-path-copy">
                      <span className="course-path-title">{i18n.t(mod.titleKey)}</span>
                      <span className="course-path-meta">{meta}</span>
                    </span>
                    <span className="course-path-go" aria-hidden>
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
        </ol>
      </section>

      {terminalLab ? (
      <section className="home-tf tf-pad featured-cinema" data-testid="ff-home-tf" id="ff-home-tf">
        <div className="featured-split">
          <TrackArt kind="lab" size="hero" title={i18n.t("home.tfTitle")} />
          <div>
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
          </div>
        </div>
      </section>

      ) : null}

      <p className="home-identity" data-testid="ff-home-identity">
        {i18n.t("home.identity")}
      </p>
    </div>
  );
}

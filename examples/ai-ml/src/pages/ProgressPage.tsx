import { Link } from "react-router-dom";
import { useLearner } from "../state";

export function ProgressPage() {
  const { i18n, snapshot, catalog } = useLearner();
  const moduleIndex = new Map(catalog.manifest.modules.map((m, i) => [m.id, i]));
  const lessons = Object.values(catalog.lessonsById).sort((a, b) => {
    const ma = moduleIndex.get(a.moduleId) ?? 99;
    const mb = moduleIndex.get(b.moduleId) ?? 99;
    if (ma !== mb) return ma - mb;
    return a.order - b.order;
  });

  return (
    <div data-testid="ff-progress">
      <p className="eyebrow">{i18n.t("progress.title")}</p>
      <h2 className="hero-title" data-testid="ff-panel-title">
        {i18n.t("progress.title")}
      </h2>
      {snapshot.credential ? (
        <p className="block" data-testid="ff-progress-credential">
          <Link to="/credential">{i18n.t("credential.earnedBanner")}</Link>
        </p>
      ) : null}
      <div className="progress-grid" data-testid="ff-progress-list">
        {lessons.map((item) => {
          const progress = snapshot.lessons[item.id];
          return (
            <div key={item.id} className="progress-row" data-testid={`ff-progress-row-${item.id}`}>
              <Link to={`/lesson/${item.id}`}>{i18n.t(item.titleKey)}</Link>
              <span
                data-testid={
                  item.id === "sample-lesson-01"
                    ? "ff-progress-state"
                    : `ff-progress-state-${item.id}`
                }
              >
                {progress
                  ? i18n.t(`progress.state.${progress.state}`)
                  : i18n.t("progress.state.none")}
              </span>
              {progress?.reflection ? (
                <p className="block" data-testid="ff-progress-reflection">
                  {i18n.t("progress.reflection")}: {progress.reflection}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { Panel } from "@forgefront/ui-components";
import { useLearner } from "../state";

export function ProgressPage() {
  const { i18n, snapshot, catalog } = useLearner();
  const lessons = Object.values(catalog.lessonsById).sort((a, b) => a.order - b.order);

  return (
    <Panel title={i18n.t("progress.title")} testId="ff-progress">
      <ul className="lesson-list" data-testid="ff-progress-list">
        {lessons.map((item) => {
          const progress = snapshot.lessons[item.id];
          return (
            <li key={item.id} data-testid={`ff-progress-row-${item.id}`}>
              <Link to={`/lesson/${item.id}`}>{i18n.t(item.titleKey)}</Link>
              {": "}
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
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

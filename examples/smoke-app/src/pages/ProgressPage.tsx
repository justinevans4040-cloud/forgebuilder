import { Panel } from "@forgefront/ui-components";
import { useLearner } from "../state";

export function ProgressPage() {
  const { i18n, snapshot, lesson } = useLearner();
  const progress = snapshot.lessons[lesson.id];
  return (
    <Panel title={i18n.t("progress.title")} testId="ff-progress">
      <p className="block" data-testid="ff-progress-state">
        {i18n.t(lesson.titleKey)}:{" "}
        {progress ? i18n.t(`progress.state.${progress.state}`) : i18n.t("progress.state.none")}
      </p>
      {progress?.reflection ? (
        <p className="block" data-testid="ff-progress-reflection">
          {i18n.t("progress.reflection")}: {progress.reflection}
        </p>
      ) : null}
    </Panel>
  );
}

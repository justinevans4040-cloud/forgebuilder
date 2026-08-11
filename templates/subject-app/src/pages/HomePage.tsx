import { Link } from "react-router-dom";
import { Panel } from "@forgefront/ui-components";
import { useLearner } from "../state";

export function HomePage() {
  const { i18n, lesson, manifest } = useLearner();
  return (
    <div data-testid="ff-home">
      <Panel title={i18n.t("home.welcome")}>
        <p className="block">{i18n.t("home.blurb")}</p>
        <p className="block">
          {i18n.t("home.module")}: {i18n.t(manifest.modules[0]!.titleKey)}
        </p>
      </Panel>
      <Panel title={i18n.t(lesson.titleKey)}>
        <p className="block">{i18n.t(lesson.summaryKey)}</p>
        <Link to={`/lesson/${lesson.id}`} data-testid="ff-open-lesson">
          {i18n.t("home.openLesson")}
        </Link>
      </Panel>
    </div>
  );
}

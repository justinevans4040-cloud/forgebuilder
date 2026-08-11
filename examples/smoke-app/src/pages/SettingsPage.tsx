import { Button, Panel } from "@forgefront/ui-components";
import { useLearner } from "../state";

export function SettingsPage() {
  const { i18n, setLocale, snapshot } = useLearner();
  return (
    <Panel title={i18n.t("settings.title")}>
      <p className="block">{i18n.t("settings.language")}</p>
      <div style={{ display: "flex", gap: 8 }}>
        <Button
          variant={snapshot.locale === "en" ? "primary" : "ghost"}
          onClick={() => setLocale("en")}
        >
          English
        </Button>
        <Button
          variant={snapshot.locale === "es" ? "primary" : "ghost"}
          onClick={() => setLocale("es")}
        >
          Español
        </Button>
      </div>
      <p className="block" style={{ marginTop: 16 }}>
        {i18n.t("settings.company")}: ForgeFront Systems
      </p>
    </Panel>
  );
}

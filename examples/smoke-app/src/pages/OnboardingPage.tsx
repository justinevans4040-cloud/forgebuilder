import { Button, Panel } from "@forgefront/ui-components";
import { useLearner } from "../state";

export function OnboardingPage() {
  const { i18n, store, refresh, setLocale, snapshot } = useLearner();

  return (
    <Panel title={i18n.t("onboarding.title")}>
      <p className="block">{i18n.t("onboarding.body")}</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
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
      <Button
        onClick={() => {
          store.completeOnboarding();
          refresh();
        }}
      >
        {i18n.t("onboarding.cta")}
      </Button>
    </Panel>
  );
}

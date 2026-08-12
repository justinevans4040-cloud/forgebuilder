import { Button, Panel } from "@forgefront/ui-components";
import { useLearner } from "../state";

export function OnboardingPage() {
  const { i18n, store, refresh, setLocale, snapshot } = useLearner();

  return (
    <Panel title={i18n.t("onboarding.title")} testId="ff-onboarding">
      <p className="block">{i18n.t("onboarding.body")}</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <Button
          testId="ff-locale-en"
          variant={snapshot.locale === "en" ? "primary" : "ghost"}
          onClick={() => setLocale("en")}
        >
          English
        </Button>
        <Button
          testId="ff-locale-es"
          variant={snapshot.locale === "es" ? "primary" : "ghost"}
          onClick={() => setLocale("es")}
        >
          Español
        </Button>
      </div>
      <Button
        testId="ff-onboarding-cta"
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

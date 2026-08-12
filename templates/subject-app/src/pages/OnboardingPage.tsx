import { Button } from "@forgefront/ui-components";
import { useLearner } from "../state";

export function OnboardingPage() {
  const { i18n, store, refresh, setLocale, snapshot } = useLearner();
  const es = snapshot.locale === "es";
  const steps = es
    ? [
        "1. Primero el porqué — en humano, no en Robot.",
        "2. Tomas la llamada en una práctica. Fallar aquí es gratis (y útil).",
        "3. Lo demuestras en un lab calificado de Terminal Forge. Sin teatro.",
      ]
    : [
        "1. First the why — in human, not in Robot.",
        "2. You make the call in practice. Failing here is free (and useful).",
        "3. You prove it in a scored Terminal Forge lab. No theater.",
      ];

  return (
    <div className="onboard onboard-cinema" data-testid="ff-onboarding">
      <div className="onboard-art" aria-hidden>
        <img
          className="onboard-emblem"
          src="/art/ff-emblem.png"
          alt=""
          data-testid="ff-emblem-hero"
          draggable={false}
        />
      </div>
      <div className="onboard-copy">
        <p className="eyebrow">ForgeFront Systems</p>
        <h1 className="hero-title">{i18n.t("onboarding.title")}</h1>
        <p className="hero-line">{i18n.t("onboarding.body")}</p>
        <div className="onboard-why" data-testid="ff-onboarding-why">
          <p className="onboard-why-title">{i18n.t("onboarding.whyTitle")}</p>
          <ul className="onboard-why-stats">
            <li>{i18n.t("onboarding.stat1")}</li>
            <li>{i18n.t("onboarding.stat2")}</li>
            <li>{i18n.t("onboarding.stat3")}</li>
          </ul>
          <blockquote className="onboard-quote">{i18n.t("onboarding.quote")}</blockquote>
          <p className="onboard-iot">{i18n.t("onboarding.iot")}</p>
        </div>
        <ol className="onboard-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div style={{ display: "flex", gap: 8, margin: "22px 0 18px" }}>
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
      </div>
    </div>
  );
}

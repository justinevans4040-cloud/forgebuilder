import { useState } from "react";
import { Button } from "@forgefront/ui-components";
import { useLearner } from "../state";
import { TrackArt } from "../visual/TrackArt";

export function CredentialPage() {
  const { i18n, snapshot, manifest, store, refresh } = useLearner();
  const cred = snapshot.credential;
  const [name, setName] = useState(cred?.holderName ?? "");

  if (!cred) {
    return (
      <div data-testid="ff-credential" className="onboard">
        <div className="onboard-copy">
          <p className="eyebrow">{i18n.t("credential.eyebrow")}</p>
          <h1 className="hero-title">{i18n.t("credential.title")}</h1>
          <p className="block" data-testid="ff-credential-locked">
            {i18n.t("credential.locked")}
          </p>
        </div>
        <TrackArt kind="lock" title={i18n.t("credential.title")} />
      </div>
    );
  }

  const issued = new Date(cred.issuedAt).toLocaleDateString(
    snapshot.locale === "es" ? "es-ES" : "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );

  return (
    <div data-testid="ff-credential">
      <p className="eyebrow no-print">{i18n.t("credential.eyebrow")}</p>
      <h1 className="no-print">{i18n.t("credential.title")}</h1>
      <p className="block muted no-print">{i18n.t("credential.earnedBanner")}</p>

      <article className="credential-card" data-testid="ff-credential-card">
        <img
          className="credential-emblem"
          src="/art/ff-emblem.png"
          alt=""
          data-testid="ff-credential-emblem"
          draggable={false}
        />
        <p className="credential-mark">ForgeFront Systems</p>
        <p className="credential-kicker">{i18n.t("credential.kicker")}</p>
        <h2 className="credential-headline">{i18n.t("credential.headline")}</h2>
        <p className="credential-course">
          {i18n.t("credential.courseLine", { course: i18n.t(manifest.displayNameKey) })}
        </p>
        <p className="credential-holder" data-testid="ff-credential-holder">
          {cred.holderName
            ? cred.holderName
            : i18n.t("credential.anonymous")}
        </p>
        <p className="credential-body">{i18n.t("credential.body")}</p>
        <p className="credential-score" data-testid="ff-credential-score">
          {i18n.t("credential.scoreLine", {
            score: Math.round(cred.score * 100),
            bar: Math.round(cred.passThreshold * 100),
          })}
        </p>
        <p className="credential-meta" data-testid="ff-credential-serial">
          {i18n.t("credential.serial", { serial: cred.serial })}
        </p>
        <p className="credential-meta">{i18n.t("credential.issued", { date: issued })}</p>
        <p className="credential-disclaimer" data-testid="ff-credential-disclaimer">
          {i18n.t("credential.disclaimer")}
        </p>
      </article>

      <div className="credential-actions no-print">
        <label className="block" htmlFor="ff-credential-name">
          {i18n.t("credential.holder")}
        </label>
        <input
          id="ff-credential-name"
          data-testid="ff-credential-name"
          value={name}
          maxLength={80}
          placeholder={i18n.t("credential.holderPlaceholder")}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="tf-actions">
          <Button
            testId="ff-credential-save-name"
            variant="ghost"
            onClick={() => {
              store.setCredentialHolderName(name);
              refresh();
            }}
          >
            {i18n.t("credential.holderSave")}
          </Button>
          <Button testId="ff-credential-print" onClick={() => window.print()}>
            {i18n.t("credential.print")}
          </Button>
        </div>
      </div>
    </div>
  );
}

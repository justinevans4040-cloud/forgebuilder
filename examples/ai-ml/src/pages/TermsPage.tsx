import { useLearner } from "../state";
import { GLOSS_COPY, type GlossId } from "../visual/glossary";

const ORDER: GlossId[] = [
  "ml",
  "decision",
  "examples",
  "input",
  "label",
  "feature",
  "model",
  "training",
  "layer",
  "neural",
  "intercept",
  "gradient",
  "regularization",
  "tree",
  "relu",
  "convolution",
  "transformer",
  "llm",
  "proxy",
  "pii",
  "calibration",
  "drift",
  "auc",
  "bayes",
  "f1",
  "check",
  "score",
  "cost",
  "leak",
];

export function TermsPage() {
  const { i18n, snapshot } = useLearner();
  const locale = snapshot.locale;

  return (
    <div data-testid="ff-terms" className="terms-page">
      <p className="eyebrow">{i18n.t("terms.eyebrow")}</p>
      <h1 className="hero-title" data-testid="ff-panel-title">
        {i18n.t("terms.title")}
      </h1>
      <p className="hero-line">{i18n.t("terms.body")}</p>
      <div className="terms-grid" data-testid="ff-terms-list">
        {ORDER.map((id) => {
          const copy = GLOSS_COPY[id][locale];
          return (
            <article key={id} className="terms-card" data-testid={`ff-term-card-${id}`}>
              <h2 className="terms-term">{copy.term}</h2>
              <p className="block">{copy.what}</p>
              <p className="muted">{copy.why}</p>
              <p className="terms-fail">{copy.fail}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

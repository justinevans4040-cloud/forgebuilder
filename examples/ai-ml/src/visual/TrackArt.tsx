export type TrackKind =
  | "hero"
  | "brain"
  | "scatter"
  | "bars"
  | "target"
  | "curve"
  | "nodes"
  | "layers"
  | "backprop"
  | "features"
  | "overfit"
  | "loop"
  | "scale"
  | "lab"
  | "lock";

const ART: Record<TrackKind, string> = {
  hero: "/art/ff-hero-atmosphere.jpg",
  brain: "/art/ff-card-brain.jpg",
  scatter: "/art/ff-card-scatter.jpg",
  bars: "/art/ff-card-bars.jpg",
  target: "/art/ff-card-target.jpg",
  curve: "/art/ff-card-curve.jpg",
  nodes: "/art/ff-card-nodes.jpg",
  layers: "/art/ff-card-layers.jpg",
  backprop: "/art/ff-card-backprop.jpg",
  features: "/art/ff-card-features.jpg",
  overfit: "/art/ff-card-overfit.jpg",
  loop: "/art/ff-card-loop.jpg",
  scale: "/art/ff-card-scale.jpg",
  lab: "/art/ff-lab-environment.jpg",
  lock: "/art/ff-card-lock.jpg",
};

/** One kind per lesson — never reuse inside the same module row. */
const LESSON_KIND: Record<string, TrackKind> = {
  "sample-lesson-01": "brain",
  "types-of-ml": "scatter",
  "foundations-03": "target",
  "foundations-04": "curve",
  "foundations-05": "bars",
  "foundations-06": "loop",
  "foundations-exam-01": "lock",

  "data-features-01": "features",
  "data-02": "bars",
  "data-03": "scatter",
  "data-04": "overfit",
  "data-05": "target",
  "data-exam-01": "lock",

  "model-training-01": "curve",
  "train-02": "overfit",
  "train-03": "target",
  "train-04": "curve",
  "train-05": "overfit",
  "train-06": "bars",
  "train-exam-01": "lock",

  "evaluation-01": "target",
  "eval-02": "bars",
  "eval-03": "curve",
  "eval-04": "features",
  "eval-05": "scatter",
  "eval-06": "overfit",
  "eval-07": "nodes",
  "eval-exam-01": "lock",

  "neural-01": "nodes",
  "neural-02": "layers",
  "neural-03": "backprop",
  "neural-04": "nodes",
  "neural-05": "layers",
  "neural-06": "brain",
  "neural-exam-01": "lock",

  "mlops-01": "loop",
  "mlops-02": "lab",
  "mlops-03": "curve",
  "mlops-04": "scatter",
  "mlops-05": "features",
  "mlops-06": "bars",
  "mlops-07": "target",
  "mlops-exam-01": "lock",

  "ethics-01": "scale",
  "ethics-02": "target",
  "ethics-03": "features",
  "ethics-04": "bars",
  "ethics-05": "features",
  "ethics-06": "target",
  "ethics-07": "loop",
  "ethics-exam-01": "lock",

  "cert-exam-01": "lock",
};

export function trackKindForLesson(lessonId: string): TrackKind {
  const mapped = LESSON_KIND[lessonId];
  if (mapped) return mapped;
  if (lessonId.includes("exam") || lessonId.includes("cert")) return "lock";
  if (lessonId.startsWith("neural")) return "nodes";
  if (lessonId.startsWith("data")) return "features";
  if (lessonId.startsWith("train") || lessonId.includes("training")) return "curve";
  if (lessonId.startsWith("eval")) return "target";
  if (lessonId.startsWith("mlops")) return "loop";
  if (lessonId.startsWith("ethics")) return "scale";
  return "brain";
}

export function trackArtSrc(kind: TrackKind): string {
  return ART[kind];
}

export function TrackArt({
  kind,
  title,
  size = "card",
}: {
  kind: TrackKind;
  title?: string;
  size?: "hero" | "card" | "thumb";
}) {
  return (
    <div
      className={`track-stage track-stage-${size}`}
      data-testid={`ff-track-${kind}`}
      aria-label={title ?? kind}
    >
      <img className="track-photo" src={ART[kind]} alt="" draggable={false} />
      <div className="track-veil" aria-hidden />
      <div className="track-grain" aria-hidden />
      <div className="track-rim" aria-hidden />
    </div>
  );
}

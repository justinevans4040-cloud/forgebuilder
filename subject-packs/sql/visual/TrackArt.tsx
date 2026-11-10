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
  "foundations-exam-01": "lock",

  "data-features-01": "features",
  "data-02": "bars",
  "data-03": "scatter",
  "data-exam-01": "lock",

  "model-training-01": "curve",
  "train-02": "overfit",
  "train-03": "target",
  "train-exam-01": "lock",

  "evaluation-01": "target",
  "eval-02": "bars",
  "eval-03": "curve",
  "eval-exam-01": "lock",

  "neural-01": "nodes",
  "neural-02": "layers",
  "neural-03": "backprop",
  "neural-exam-01": "lock",

  "mlops-01": "loop",
  "mlops-02": "lab",
  "mlops-03": "curve",
  "mlops-exam-01": "lock",

  "ethics-01": "scale",
  "ethics-02": "target",
  "ethics-03": "features",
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

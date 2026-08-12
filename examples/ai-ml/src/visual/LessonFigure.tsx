import { useEffect, useState } from "react";
import { SceneEmbers, useQuietFireSnap } from "./SceneAtmosphere";

type FigureId =
  | "decision-loop"
  | "three-layers"
  | "worked-scene"
  | "ml-types"
  | "rule-vs-ml"
  | "split-leak"
  | "fit-curve"
  | "threshold-board"
  | "neural-stack"
  | "ops-loop"
  | "stakes-scale";

type Focus = 0 | 1 | 2 | null;

const STORY: Record<
  FigureId,
  {
    art: string;
    en: { labels: [string, string, string]; beats: [string, string, string]; caption: string };
    es: { labels: [string, string, string]; beats: [string, string, string]; caption: string };
  }
> = {
  "decision-loop": {
    art: "/art/ff-lesson-decision-triangle.jpg",
    en: {
      labels: ["What you know now", "The call you make", "What the world did"],
      beats: [
        "Inputs you already have before the decision — never tomorrow’s weather, never notes written after the miss.",
        "The action. Show up or not. Approve or deny. Ship or hold. This is the product.",
        "The check in the real world. If you cannot name this, you do not have ML — you have a score.",
      ],
      caption:
        "Machine learning is this triangle: inputs you already have, a decision, and a result you can check. Not a library. Not a score.",
    },
    es: {
      labels: ["Lo que ya sabes", "La llamada que haces", "Lo que hizo el mundo"],
      beats: [
        "Entradas que ya tienes antes de decidir — nunca el clima de mañana, nunca notas escritas después.",
        "La acción. Asistir o no. Aprobar o negar. Publicar o esperar. Esto es el producto.",
        "La comprobación en el mundo real. Si no puedes nombrarla, no tienes ML — tienes un score.",
      ],
      caption:
        "El aprendizaje automático es este triángulo: entradas que ya tienes, una decisión y un resultado que puedes comprobar. No es una librería. No es un score.",
    },
  },
  "three-layers": {
    art: "/art/ff-lesson-three-layers.jpg",
    en: {
      labels: ["What it is", "How it behaves", "How you know it failed"],
      beats: [
        "Name the thing in one sentence a non-engineer can repeat.",
        "Say what changes when inputs move — the behavior, not the library.",
        "Name the failure mode you would feel in the world.",
      ],
      caption: "For any idea: say what it is, how it behaves when inputs change, and how you would notice it failed. If you cannot name the failure, you do not own the idea yet.",
    },
    es: {
      labels: ["Qué es", "Cómo se comporta", "Cómo sabes que falló"],
      beats: [
        "Nombra la cosa en una frase que un no-ingeniero pueda repetir.",
        "Di qué cambia cuando se mueven las entradas — el comportamiento, no la librería.",
        "Nombra el fallo que sentirías en el mundo.",
      ],
      caption: "Para cualquier idea: di qué es, cómo se comporta cuando cambian las entradas, y cómo notarías que falló. Si no puedes nombrar el fallo, aún no eres dueño de la idea.",
    },
  },
  "worked-scene": {
    art: "/art/ff-lesson-clinic.jpg",
    en: {
      labels: ["Hour, distance, past no-shows", "Show or no-show?", "Did they arrive?"],
      beats: [
        "Clinic inputs known before the slot: hour, distance, past misses.",
        "The call: will they show?",
        "Did they walk through the door? That is the only grade that counts.",
      ],
      caption:
        "Clinic example. Next month’s weather is not allowed. A note written after the miss is the answer key — not an input.",
    },
    es: {
      labels: ["Hora, distancia, faltas previas", "¿Asiste o no?", "¿Llegó?"],
      beats: [
        "Entradas de clínica conocidas antes: hora, distancia, faltas previas.",
        "La llamada: ¿asistirá?",
        "¿Entró por la puerta? Esa es la única nota que cuenta.",
      ],
      caption:
        "Ejemplo de clínica. El clima del mes que viene no vale. Una nota escrita después de la falta es la hoja de respuestas, no una entrada.",
    },
  },
  "ml-types": {
    art: "/art/ff-card-scatter.jpg",
    en: {
      labels: ["Supervised", "Unsupervised", "Reinforcement"],
      beats: [
        "You have labeled answers. Learn the mapping.",
        "No labels. Hunt hidden structure.",
        "Trial, reward, adjust. The world is the teacher.",
      ],
      caption: "Three kinds of machine learning. Pick by the feedback you have: labeled answers, no labels (look for groups), or trial-and-reward over time.",
    },
    es: {
      labels: ["Supervisado", "No supervisado", "Refuerzo"],
      beats: [
        "Tienes respuestas etiquetadas. Aprende el mapeo.",
        "Sin etiquetas. Caza estructura oculta.",
        "Prueba, recompensa, ajusta. El mundo es el maestro.",
      ],
      caption: "Tres tipos de aprendizaje automático. Elige por el feedback que tienes: respuestas etiquetadas, sin etiquetas (buscar grupos), o prueba-y-recompensa en el tiempo.",
    },
  },
  "rule-vs-ml": {
    art: "/art/ff-card-bars.jpg",
    en: {
      labels: ["Keep the rule", "Don’t force ML", "Name the feedback"],
      beats: [
        "If a clear rule already works, keep it.",
        "ML is not a prestige upgrade. It is for when examples beat branches.",
        "If you cannot name the feedback signal, you are not ready.",
      ],
      caption: "If a clear rule already works, you do not need a model. ML is for when examples beat hand-written branches.",
    },
    es: {
      labels: ["Quédate con la regla", "No fuerces ML", "Nombra la señal"],
      beats: [
        "Si una regla clara ya funciona, quédate con ella.",
        "ML no es un upgrade de prestigio. Es para cuando los ejemplos ganan a las ramas.",
        "Si no puedes nombrar la señal de feedback, no estás listo.",
      ],
      caption: "Si una regla clara ya funciona, no necesitas un modelo. ML es para cuando los ejemplos ganan a las ramas a mano.",
    },
  },
  "split-leak": {
    art: "/art/ff-card-bars.jpg",
    en: {
      labels: ["Train on the past", "Seal the test", "Future labels = cheat"],
      beats: [
        "Train only on what was knowable then.",
        "Seal the test set like evidence.",
        "If tomorrow’s label sneaks in, the score is fake.",
      ],
      caption: "If the correct answer sneaks into training (future data or the label itself), the test score looks great and then fails when you use the model for real.",
    },
    es: {
      labels: ["Entrena con el pasado", "Sella el test", "Etiquetas futuras = trampa"],
      beats: [
        "Entrena solo con lo que se conocía entonces.",
        "Sella el test como evidencia.",
        "Si se cuela la etiqueta de mañana, el score es falso.",
      ],
      caption: "Si la respuesta correcta se cuela en el entrenamiento (datos futuros o la etiqueta misma), el puntaje de test se ve genial y luego falla cuando usas el modelo de verdad.",
    },
  },
  "fit-curve": {
    art: "/art/ff-card-curve.jpg",
    en: {
      labels: ["Underfit", "Useful fit", "Memorize / overfit"],
      beats: [
        "Too simple — misses the real pattern.",
        "Fits well enough to help on new cases.",
        "Memorized the practice file; fails on new cases.",
      ],
      caption: "A useful fit still works on new cases. Memorizing the practice file looks perfect in training and fails on the next real day.",
    },
    es: {
      labels: ["Subajuste", "Ajuste útil", "Memoria / sobreajuste"],
      beats: [
        "Demasiado simple — pierde el patrón real.",
        "Ajusta lo bastante para ayudar en casos nuevos.",
        "Memorizó el archivo de práctica; falla en casos nuevos.",
      ],
      caption: "Un ajuste útil sigue funcionando en casos nuevos. Memorizar el archivo de práctica se ve perfecto en entrenamiento y falla el siguiente día real.",
    },
  },
  "threshold-board": {
    art: "/art/ff-card-target.jpg",
    en: {
      labels: ["Catch more", "The trade", "False alarms"],
      beats: [
        "Lower the bar — catch more true cases.",
        "Every move costs someone.",
        "Raise false alarms and operators stop trusting you.",
      ],
      caption: "Moving the threshold is a business call: who pays for a miss vs a false alarm.",
    },
    es: {
      labels: ["Cazar más", "El intercambio", "Falsas alarmas"],
      beats: [
        "Baja el umbral — cazas más casos reales.",
        "Cada movimiento le cuesta a alguien.",
        "Sube las falsas alarmas y los operadores dejan de confiar.",
      ],
      caption: "Mover el umbral es una decisión de negocio: quién paga un fallo vs una falsa alarma.",
    },
  },
  "neural-stack": {
    art: "/art/ff-card-nodes.jpg",
    en: {
      labels: ["What goes in", "Hidden layers", "What comes out"],
      beats: [
        "Facts you already have at decision time.",
        "Math steps that look for patterns in past examples — not a brain.",
        "A yes/no or which-option call you can check on new cases.",
      ],
      caption:
        "A neural net takes the facts you already have, runs them through stacked math steps, and makes a call (like pass/fail). Extra layers are not automatic smartness — you still check on new cases.",
    },
    es: {
      labels: ["Qué entra", "Capas ocultas", "Qué sale"],
      beats: [
        "Hechos que ya tienes al decidir.",
        "Pasos matemáticos que buscan patrones en ejemplos pasados — no un cerebro.",
        "Una llamada sí/no o qué-opción que puedes comprobar en casos nuevos.",
      ],
      caption:
        "Una red neuronal toma los hechos que ya tienes, los pasa por pasos matemáticos apilados y hace una llamada (como pasa/falla). Más capas no son inteligencia automática — aún compruebas en casos nuevos.",
    },
  },
  "ops-loop": {
    art: "/art/ff-card-loop.jpg",
    en: {
      labels: ["Ship", "Watch drift", "Rollback"],
      beats: [
        "Publishing starts the watch, it does not end the job.",
        "Real data shifts over time. Old scores can stop matching reality.",
        "Someone must be able to turn the model off and go back to a rule.",
      ],
      caption: "After you publish a model, watch whether real inputs and outcomes still match what you trained for. If nobody can turn it off, nobody owns it.",
    },
    es: {
      labels: ["Publicar", "Vigilar drift", "Revertir"],
      beats: [
        "Publicar empieza la vigilancia, no termina el trabajo.",
        "Los datos reales se mueven. Los puntajes viejos pueden dejar de calzar.",
        "Alguien debe poder apagar el modelo y volver a una regla.",
      ],
      caption: "Después de publicar un modelo, vigila si las entradas y resultados reales aún calzan con lo que entrenaste. Si nadie puede apagarlo, nadie es dueño.",
    },
  },
  "stakes-scale": {
    art: "/art/ff-card-scale.jpg",
    en: {
      labels: ["Who is hurt", "Proxy risk", "Be specific"],
      beats: [
        "Name who pays when the call is wrong.",
        "Stand-in numbers (proxies) can hide harm until it is too late.",
        "Write the harm in plain words — not a vague ethics slide.",
      ],
      caption: "Ethics here means naming who gets hurt when the automated call is wrong — and how they can push back.",
    },
    es: {
      labels: ["Quién se lastima", "Riesgo proxy", "Sé concreto"],
      beats: [
        "Nombra quién paga cuando la llamada está mal.",
        "Números sustitutos (proxies) pueden esconder daño hasta que es tarde.",
        "Escribe el daño en palabras claras — no una diapositiva vaga de ética.",
      ],
      caption: "Ética aquí significa nombrar a quién lastima la llamada automática cuando está mal — y cómo puede impugnar.",
    },
  },
};

/** Theory + example only — mental_model is prose (no recycled hero art). */
export function figureIdFor(lessonId: string, blockType: string): FigureId {
  if (blockType === "example") {
    if (lessonId.includes("eval")) return "threshold-board";
    if (lessonId.includes("train") || lessonId.includes("model-training")) return "fit-curve";
    if (lessonId.includes("neural")) return "neural-stack";
    if (lessonId.includes("data")) return "split-leak";
    if (lessonId.includes("ethics")) return "stakes-scale";
    if (lessonId.includes("mlops")) return "ops-loop";
    if (lessonId.includes("types")) return "ml-types";
    return "worked-scene";
  }
  // theory (and any other figure-backed block)
  if (lessonId.includes("types")) return "ml-types";
  if (lessonId.includes("ethics")) return "stakes-scale";
  if (lessonId.includes("foundations-03")) return "rule-vs-ml";
  if (lessonId.startsWith("data")) return "split-leak";
  if (lessonId.startsWith("train") || lessonId.includes("model-training")) return "fit-curve";
  if (lessonId.startsWith("eval")) return "threshold-board";
  if (lessonId.startsWith("neural")) return "neural-stack";
  if (lessonId.startsWith("mlops")) return "ops-loop";
  if (lessonId.includes("sample-lesson") || lessonId.includes("foundations")) return "decision-loop";
  return "three-layers";
}

export function LessonFigure({
  lessonId,
  blockType,
  locale,
  compact = true,
}: {
  lessonId: string;
  blockType: string;
  locale: "en" | "es";
  hint?: string;
  /** Chapter-side illustration — never a full-bleed placemat. */
  compact?: boolean;
}) {
  const id = figureIdFor(lessonId, blockType);
  const pack = STORY[id];
  const story = pack[locale];
  const [focus, setFocus] = useState<Focus>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    setFocus(null);
    setPinned(false);
  }, [id]);

  useQuietFireSnap(compact);

  const body = focus === null ? story.caption : story.beats[focus];

  return (
    <figure
      className={`scene-stage${compact ? " scene-stage-compact" : ""}`}
      data-testid={`ff-figure-${id}`}
    >
      <div className="scene-frame">
        <img className="scene-photo" src={pack.art} alt="" draggable={false} />
        <div className="scene-grain" aria-hidden />
        <div className="scene-vignette" aria-hidden />
        {compact ? <SceneEmbers /> : null}
        {!compact ? (
          <div
            className="scene-hotspots"
            role="group"
            aria-label={locale === "es" ? "Explorar la escena" : "Explore the scene"}
          >
            {([0, 1, 2] as const).map((i) => (
              <button
                key={story.labels[i]}
                type="button"
                className={`scene-hotspot scene-hotspot-${i}${focus === i ? " active" : ""}`}
                data-testid={`ff-scene-vertex-${i}`}
                onMouseEnter={() => {
                  if (!pinned) setFocus(i);
                }}
                onFocus={() => setFocus(i)}
                onMouseLeave={() => {
                  if (!pinned) setFocus(null);
                }}
                onBlur={() => {
                  if (!pinned) setFocus(null);
                }}
                onClick={() => {
                  if (focus === i && pinned) {
                    setPinned(false);
                    setFocus(null);
                  } else {
                    setPinned(true);
                    setFocus(i);
                  }
                }}
              >
                <span className="scene-hotspot-dot" />
                <span className="scene-hotspot-label">{story.labels[i]}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <figcaption className="story-caption" data-testid="ff-figure-caption">
        {body}
      </figcaption>
    </figure>
  );
}

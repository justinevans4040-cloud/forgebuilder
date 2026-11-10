export type GlossId =
  | "ml"
  | "decision"
  | "examples"
  | "cost"
  | "input"
  | "label"
  | "leak"
  | "check"
  | "model"
  | "score"
  | "training"
  | "feature"
  | "layer"
  | "neural";

type GlossCopy = { term: string; what: string; why: string; fail: string };

export const GLOSS_MATCH: { id: GlossId; en: string[]; es: string[] }[] = [
  { id: "ml", en: ["machine learning", "ML"], es: ["aprendizaje automático", "ML"] },
  { id: "neural", en: ["neural network", "neural net"], es: ["red neuronal", "redes neuronales"] },
  { id: "decision", en: ["decision"], es: ["decisión"] },
  { id: "examples", en: ["examples"], es: ["ejemplos"] },
  { id: "training", en: ["training"], es: ["entrenamiento"] },
  { id: "feature", en: ["features", "feature"], es: ["características", "característica"] },
  { id: "layer", en: ["layers", "layer"], es: ["capas", "capa"] },
  { id: "leak", en: ["leakage", "leak"], es: ["fuga"] },
  { id: "label", en: ["label"], es: ["etiqueta"] },
  { id: "input", en: ["inputs", "input"], es: ["entradas", "entrada"] },
  { id: "check", en: ["check"], es: ["comprobación"] },
  { id: "model", en: ["model"], es: ["modelo"] },
  { id: "score", en: ["score"], es: ["score"] },
  { id: "cost", en: ["cost"], es: ["costo"] },
];

export const GLOSS_COPY: Record<GlossId, { en: GlossCopy; es: GlossCopy }> = {
  ml: {
    en: {
      term: "Machine learning",
      what: "Software that gets better at a decision by looking at past examples, instead of writing every rule by hand.",
      why: "You still choose the problem. The tool only fits what you defined.",
      fail: "Installing a library without naming the decision, the inputs, and the error is just decoration.",
    },
    es: {
      term: "Aprendizaje automático",
      what: "Software que mejora una decisión mirando ejemplos del pasado, en vez de escribir cada regla a mano.",
      why: "Tú eliges el problema. La herramienta solo ajusta lo que definiste.",
      fail: "Instalar una librería sin nombrar la decisión, las entradas y el error es solo decoración.",
    },
  },
  neural: {
    en: {
      term: "Neural network",
      what: "A stack of simple math layers that turn inputs into a decision. Still a decision machine — not magic.",
      why: "More layers only help if you can check the output in the real world.",
      fail: "Calling it 'deep' does not replace naming who gets hurt when it is wrong.",
    },
    es: {
      term: "Red neuronal",
      what: "Una pila de capas matemáticas simples que convierten entradas en una decisión. Sigue siendo una máquina de decisión — no magia.",
      why: "Más capas solo ayudan si puedes comprobar la salida en el mundo real.",
      fail: "Llamarla «profunda» no reemplaza nombrar a quién lastima cuando falla.",
    },
  },
  decision: {
    en: {
      term: "Decision",
      what: "The action you take: yes/no, how many, which order, which route — something a person or system can act on.",
      why: "If you cannot name the action, you are decorating a dashboard.",
      fail: "“Use AI” is not a decision. “How many units to reorder” is.",
    },
    es: {
      term: "Decisión",
      what: "La acción que tomas: sí/no, cuántos, qué orden, qué ruta — algo sobre lo que una persona o sistema puede actuar.",
      why: "Si no puedes nombrar la acción, estás decorando un tablero.",
      fail: "«Usar IA» no es una decisión. «Cuántas unidades reponer» sí lo es.",
    },
  },
  examples: {
    en: {
      term: "Examples",
      what: "Past cases with the information you would have had at decision time, plus what actually happened.",
      why: "The model only learns from this history.",
      fail: "Answers that arrive after the decision are not fair examples — they are the answer key.",
    },
    es: {
      term: "Ejemplos",
      what: "Casos pasados con la información que sí tendrías al decidir, más lo que realmente ocurrió.",
      why: "El modelo solo aprende de esta historia.",
      fail: "Respuestas que llegan después de la decisión no son ejemplos justos — son la hoja de respuestas.",
    },
  },
  training: {
    en: {
      term: "Training",
      what: "The process of adjusting a model so it matches past examples as well as it can.",
      why: "Training is practice on history. The real test is tomorrow’s day.",
      fail: "A perfect fit on homework that fails the next real day is overfit — memorization, not skill.",
    },
    es: {
      term: "Entrenamiento",
      what: "El proceso de ajustar un modelo para que coincida lo mejor posible con ejemplos pasados.",
      why: "Entrenar es practicar con la historia. La prueba real es el día de mañana.",
      fail: "Un ajuste perfecto en la tarea que falla el siguiente día real es sobreajuste — memoria, no habilidad.",
    },
  },
  feature: {
    en: {
      term: "Feature",
      what: "One piece of information you feed the model — hour, distance, past misses — that was knowable before the call.",
      why: "Bad features make confident wrong answers.",
      fail: "Anything that only exists after the outcome is not a feature. It is cheating.",
    },
    es: {
      term: "Característica",
      what: "Un dato que le das al modelo — hora, distancia, faltas previas — que se conocía antes de la llamada.",
      why: "Malas características producen respuestas seguras pero incorrectas.",
      fail: "Lo que solo existe después del resultado no es una característica. Es hacer trampa.",
    },
  },
  layer: {
    en: {
      term: "Layer",
      what: "One step in a neural net that transforms the numbers it receives before passing them on.",
      why: "Layers build a representation. You still need a check in the world.",
      fail: "Stacking layers without a real check is theater with more math.",
    },
    es: {
      term: "Capa",
      what: "Un paso en una red neuronal que transforma los números que recibe antes de pasarlos.",
      why: "Las capas construyen una representación. Aún necesitas una comprobación en el mundo.",
      fail: "Apilar capas sin una comprobación real es teatro con más matemáticas.",
    },
  },
  cost: {
    en: {
      term: "Cost",
      what: "Which wrong answer hurts more: a false alarm vs a miss. That trade is the product.",
      why: "A metric without a cost is a vanity number.",
      fail: "Chasing accuracy while a miss bankrupts you is negligence with a score.",
    },
    es: {
      term: "Costo",
      what: "Qué error duele más: una falsa alarma vs un fallo no visto. Ese intercambio es el producto.",
      why: "Una métrica sin costo es un número vanidoso.",
      fail: "Perseguir accuracy mientras un fallo te quiebra es negligencia con un score.",
    },
  },
  input: {
    en: {
      term: "Input",
      what: "Information you actually have at the moment you must decide — not later, not in hindsight.",
      why: "Timing is the honesty test for every feature.",
      fail: "If it arrives after the decision, it is leakage or the label.",
    },
    es: {
      term: "Entrada",
      what: "Información que sí tienes en el momento de decidir — no después, no con retrospectiva.",
      why: "El tiempo es la prueba de honestidad de cada característica.",
      fail: "Si llega después de la decisión, es fuga o la etiqueta.",
    },
  },
  label: {
    en: {
      term: "Label",
      what: "What actually happened afterward: arrived / stocked out / defaulted.",
      why: "You learn against reality, not against a slide.",
      fail: "Writing the label into the inputs is cheating, even if the notebook looks clean.",
    },
    es: {
      term: "Etiqueta",
      what: "Lo que realmente ocurrió después: llegó / hubo quiebre / incumplió.",
      why: "Aprendes contra la realidad, no contra una diapositiva.",
      fail: "Meter la etiqueta en las entradas es hacer trampa, aunque el notebook se vea limpio.",
    },
  },
  leak: {
    en: {
      term: "Leakage",
      what: "Future information or the answer itself sneaking into the training data.",
      why: "It makes scores look great and then dies when you ship.",
      fail: "A sealed test set does not save you if training already saw the answer.",
    },
    es: {
      term: "Fuga",
      what: "Información futura o la respuesta misma colándose en los datos de entrenamiento.",
      why: "Hace que los scores se vean geniales y luego mueren al publicar.",
      fail: "Un test sellado no te salva si el entrenamiento ya vio la respuesta.",
    },
  },
  check: {
    en: {
      term: "Check",
      what: "How you would know the decision failed in the real world — not only in the notebook.",
      why: "No check, no understanding. A score is not a check.",
      fail: "Training loss going down is not proof the warehouse stopped stocking out.",
    },
    es: {
      term: "Comprobación",
      what: "Cómo sabrías que la decisión falló en el mundo real — no solo en el notebook.",
      why: "Sin comprobación no hay comprensión. Un score no es una comprobación.",
      fail: "Que baje la pérdida de entrenamiento no prueba que el almacén dejó de quebrar stock.",
    },
  },
  model: {
    en: {
      term: "Model",
      what: "The fitted mapping from allowed inputs to a decision. It comes after you name the problem.",
      why: "A fancier model cannot rescue a dishonest problem statement.",
      fail: "Shopping for architectures before naming the error is how quiet failures ship.",
    },
    es: {
      term: "Modelo",
      what: "El mapeo ajustado de entradas permitidas a una decisión. Viene después de nombrar el problema.",
      why: "Un modelo más sofisticado no rescata un problema mal planteado.",
      fail: "Elegir arquitectura antes de nombrar el error es cómo se publican fallos silenciosos.",
    },
  },
  score: {
    en: {
      term: "Score",
      what: "A number the model emits. Treat it as a claim about the world, not a grade on your homework.",
      why: "Scores can look finished while the decision is still wrong.",
      fail: "A confident score on leaked information is a lie with decimal places.",
    },
    es: {
      term: "Score",
      what: "Un número que emite el modelo. Trátalo como una afirmación sobre el mundo, no como una nota.",
      why: "Los scores pueden parecer terminados mientras la decisión sigue mal.",
      fail: "Un score seguro sobre información filtrada es una mentira con decimales.",
    },
  },
};

export function glossCopy(id: GlossId, locale: "en" | "es"): GlossCopy {
  return GLOSS_COPY[id][locale];
}

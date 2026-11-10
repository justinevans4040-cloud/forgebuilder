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
  | "neural"
  | "intercept"
  | "gradient"
  | "regularization"
  | "tree"
  | "relu"
  | "convolution"
  | "transformer"
  | "llm"
  | "proxy"
  | "pii"
  | "calibration"
  | "drift"
  | "auc"
  | "bayes"
  | "f1";

type GlossCopy = { term: string; what: string; why: string; fail: string };

export const GLOSS_MATCH: { id: GlossId; en: string[]; es: string[] }[] = [
  { id: "ml", en: ["machine learning", "ML"], es: ["aprendizaje automático", "ML"] },
  { id: "neural", en: ["neural network", "neural net"], es: ["red neuronal", "redes neuronales"] },
  { id: "llm", en: ["large language model", "LLM"], es: ["modelo grande de lenguaje", "LLM"] },
  { id: "calibration", en: ["calibration", "calibrated"], es: ["calibración", "calibrado"] },
  { id: "drift", en: ["concept drift", "data drift", "drift"], es: ["drift de concepto", "drift de datos", "drift"] },
  { id: "auc", en: ["AUC", "ROC"], es: ["AUC", "ROC"] },
  { id: "bayes", en: ["base rate"], es: ["tasa base"] },
  { id: "f1", en: ["F1"], es: ["F1"] },
  { id: "proxy", en: ["proxy"], es: ["proxy"] },
  { id: "pii", en: ["PII"], es: ["PII"] },
  { id: "transformer", en: ["transformer"], es: ["transformer"] },
  { id: "convolution", en: ["convolution", "convolutional"], es: ["convolución", "convolucional"] },
  { id: "relu", en: ["ReLU"], es: ["ReLU"] },
  { id: "regularization", en: ["regularization"], es: ["regularización"] },
  { id: "gradient", en: ["gradient descent"], es: ["descenso por gradiente"] },
  { id: "intercept", en: ["intercept"], es: ["intercepto"] },
  { id: "tree", en: ["decision tree"], es: ["árbol de decisión"] },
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
  intercept: {
    en: {
      term: "Intercept",
      what: "The linear model’s guess when every feature is zero.",
      why: "It is a real number with units — not a personality.",
      fail: "Skipping the intercept and then being shocked the guess is wrong at zero.",
    },
    es: {
      term: "Intercepto",
      what: "La conjetura del modelo lineal cuando toda característica es cero.",
      why: "Es un número real con unidades — no una personalidad.",
      fail: "Saltar el intercepto y luego sorprenderte de que la conjetura falle en cero.",
    },
  },
  gradient: {
    en: {
      term: "Gradient descent",
      what: "Nudge each weight a little to make the loss smaller, then repeat on train.",
      why: "That loop is training. A library is this loop at scale.",
      fail: "Running it on test until the score looks pretty.",
    },
    es: {
      term: "Descenso por gradiente",
      what: "Empuja cada peso un poco para bajar la pérdida, luego repite en train.",
      why: "Ese loop es entrenar. Una librería es este loop a escala.",
      fail: "Correrlo en test hasta que el score se vea bonito.",
    },
  },
  regularization: {
    en: {
      term: "Regularization",
      what: "A tax on large weights so memorizing train is more expensive.",
      why: "It is a brake on capacity, not a fairness certificate.",
      fail: "Turning it off so the model can “express itself” — that is noise with a megaphone.",
    },
    es: {
      term: "Regularización",
      what: "Un impuesto a pesos grandes para que memorizar train sea más caro.",
      why: "Es un freno de capacidad, no un certificado de equidad.",
      fail: "Apagarla para que el modelo «se exprese» — eso es ruido con megáfono.",
    },
  },
  tree: {
    en: {
      term: "Decision tree",
      what: "A flowchart of feature questions that ends in a leaf (an average or a majority class).",
      why: "It can model “weekend AND after 5” without you building that column by hand.",
      fail: "A 40-level tree with one row per leaf is a lookup table.",
    },
    es: {
      term: "Árbol de decisión",
      what: "Un flujograma de preguntas de características que termina en una hoja (promedio o clase mayoritaria).",
      why: "Puede modelar «fin de semana Y después de las 5» sin que armes esa columna a mano.",
      fail: "Un árbol de 40 niveles con una fila por hoja es una tabla de búsqueda.",
    },
  },
  relu: {
    en: {
      term: "ReLU",
      what: "An activation: keep positive numbers, emit 0 for negatives. A bend after a weighted sum.",
      why: "Stacked bends let a net draw curves instead of one straight line.",
      fail: "Stacking ReLUs and calling it understanding.",
    },
    es: {
      term: "ReLU",
      what: "Una activación: deja los positivos, emite 0 en los negativos. Una doblez después de una suma ponderada.",
      why: "Doblar apilado deja que una red dibuje curvas en vez de una sola recta.",
      fail: "Apilar ReLUs y llamarlo comprensión.",
    },
  },
  convolution: {
    en: {
      term: "Convolution",
      what: "A small filter that slides over a grid (like pixels) and reuses the same weights everywhere.",
      why: "The same scratch detector can fire in the corner or the center.",
      fail: "Using a CNN on a customer spreadsheet because it sounds like vision.",
    },
    es: {
      term: "Convolución",
      what: "Un filtro chico que se desliza sobre una grilla (como píxeles) y reusa los mismos pesos en todos lados.",
      why: "El mismo detector de rayón puede disparar en la esquina o en el centro.",
      fail: "Usar una CNN en una hoja de clientes porque suena a visión.",
    },
  },
  transformer: {
    en: {
      term: "Transformer",
      what: "An architecture that stacks attention and feed-forward layers. Used in modern language models.",
      why: "It is a design, not a synonym for smart.",
      fail: "Saying “we used a transformer” as if that were a check.",
    },
    es: {
      term: "Transformer",
      what: "Una arquitectura que apila atención y capas feed-forward. Se usa en modelos de lenguaje modernos.",
      why: "Es un diseño, no un sinónimo de inteligente.",
      fail: "Decir «usamos un transformer» como si eso fuera un check.",
    },
  },
  llm: {
    en: {
      term: "Large language model",
      what: "A next-token guesser trained at large scale. Fluent is not the same as true.",
      why: "Use it to draft. Do not let it silently decide a number or a yes/no with a cost.",
      fail: "Sending a confident paragraph with a fake citation.",
    },
    es: {
      term: "Modelo grande de lenguaje",
      what: "Un adivinador del siguiente token entrenado a gran escala. Fluido no es lo mismo que verdadero.",
      why: "Úsalo para redactar. No lo dejes decidir en silencio un número o un sí/no con costo.",
      fail: "Enviar un párrafo seguro con una cita falsa.",
    },
  },
  proxy: {
    en: {
      term: "Proxy",
      what: "A stand-in feature that can still sort people like the protected attribute you deleted.",
      why: "Deleting the race column and keeping postcode is not a fix.",
      fail: "A green fairness slide on a proxy plus rotten labels.",
    },
    es: {
      term: "Proxy",
      what: "Una característica sustituta que igual puede ordenar a la gente como el atributo protegido que borraste.",
      why: "Borrar la columna de raza y dejar el código postal no es un arreglo.",
      fail: "Una slide verde de equidad sobre un proxy y etiquetas podridas.",
    },
  },
  pii: {
    en: {
      term: "PII",
      what: "Information that points at a person: name, email, ID, face, exact address, device ID.",
      why: "If the decision does not need it, do not collect it.",
      fail: "A file named anon_v3 that still has emails.",
    },
    es: {
      term: "PII",
      what: "Información que apunta a una persona: nombre, email, ID, cara, dirección exacta, ID de dispositivo.",
      why: "Si la decisión no lo necesita, no lo juntes.",
      fail: "Un archivo llamado anon_v3 que todavía tiene emails.",
    },
  },
  calibration: {
    en: {
      term: "Calibration",
      what: "When a printed 0.70 actually happens about 70% of the time in that score bucket.",
      why: "Ranking people is not the same as an honest percent on a screen.",
      fail: "A UI that says 73% with no bucket check is a dressed-up guess.",
    },
    es: {
      term: "Calibración",
      what: "Cuando un 0.70 impreso realmente ocurre cerca del 70% de las veces en esa cubeta de score.",
      why: "Rankear gente no es lo mismo que un por ciento honesto en una pantalla.",
      fail: "Una UI que dice 73% sin check de cubetas es una conjetura vestida.",
    },
  },
  drift: {
    en: {
      term: "Drift",
      what: "The live world no longer matches the fit: inputs moved (data drift) or the rule itself moved (concept drift).",
      why: "Yesterday’s notebook can look fine while today’s decisions rot.",
      fail: "Watching only train loss while June scams walk past a winter model.",
    },
    es: {
      term: "Drift",
      what: "El mundo en vivo ya no calza con el ajuste: se movieron las entradas (drift de datos) o se movió la regla (drift de concepto).",
      why: "El notebook de ayer puede verse bien mientras las decisiones de hoy se pudren.",
      fail: "Mirar solo la pérdida de train mientras las estafas de junio pasan frente a un modelo de invierno.",
    },
  },
  auc: {
    en: {
      term: "AUC / ROC",
      what: "A curve of catch-rate vs false-alarm rate across thresholds. AUC is the area — not the desk you can staff.",
      why: "You live at one operating point, not in the average of every threshold.",
      fail: "Shipping on AUC 0.90 while the night shift drowns in flags.",
    },
    es: {
      term: "AUC / ROC",
      what: "Una curva de tasa de caza vs tasa de falsa alarma a través de umbrales. AUC es el área — no el escritorio que puedes staffear.",
      why: "Vives en un punto operativo, no en el promedio de todos los umbrales.",
      fail: "Publicar por AUC 0.90 mientras el turno de noche se ahoga en flags.",
    },
  },
  bayes: {
    en: {
      term: "Base rate",
      what: "How common the thing is before you look at a test. Rare events make pretty tests look smarter than they are.",
      why: "A 90% test on a 1% event is mostly false alarms until you count the people.",
      fail: "Quoting “90% accurate” without writing true flags vs false flags.",
    },
    es: {
      term: "Tasa base",
      what: "Qué tan común es la cosa antes de mirar un test. Los eventos raros hacen que tests bonitos se vean más listos de lo que son.",
      why: "Un test del 90% en un evento del 1% es sobre todo falsas alarmas hasta que cuentas a la gente.",
      fail: "Citar «90% preciso» sin escribir flags ciertos vs flags falsos.",
    },
  },
  f1: {
    en: {
      term: "F1",
      what: "A blend of precision and recall. Homework-useful. Not a dollar and not a harm.",
      why: "If one error is ten times costlier, F1 can look fine while you fail the job.",
      fail: "Celebrating a higher F1 while the costly misses got worse.",
    },
    es: {
      term: "F1",
      what: "Una mezcla de precisión y recall. Útil de tarea. No es un dólar ni un daño.",
      why: "Si un error es diez veces más caro, F1 puede verse bien mientras fallas el trabajo.",
      fail: "Celebrar un F1 más alto mientras los misses caros empeoraron.",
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
      what: "One step in a neural net that changes the numbers it gets, then passes them on.",
      why: "Layers help build a sketch (representation). You still need a real-world check.",
      fail: "More layers without a check is just more math — not more understanding.",
    },
    es: {
      term: "Capa",
      what: "Un paso en una red neuronal que cambia los números que recibe y luego los pasa.",
      why: "Las capas ayudan a armar un bosquejo (representación). Aún necesitas una comprobación real.",
      fail: "Más capas sin comprobación es solo más matemáticas — no más comprensión.",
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

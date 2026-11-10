import { L, choice, mcq, simStep, teaching, exam, tfLab } from "./lib.mjs";
import { extraFoundations } from "./extra-lessons.mjs";
import { extraFoundationsMore } from "./extra-ops.mjs";

export const foundations = {
  id: "foundations",
  navKey: "foundations",
  kind: "standard",
  units: [
    teaching({
      id: "sample-lesson-01",
      moduleId: "foundations",
      order: 1,
      minutes: 26,
      title: L("1.1 What machine learning actually is", "1.1 Qué es realmente el aprendizaje automático"),
      summary: L(
        "A program is ML when it improves a decision from examples. You still own the problem, the wrong-answer definition, and the data you are allowed to use.",
        "Un programa es ML cuando mejora una decisión a partir de ejemplos. Tú sigues siendo dueño del problema, de qué cuenta como error y de los datos permitidos.",
      ),
      theory: L(
        "Machine learning is not a library and it is not magic. It is a way to improve a decision using examples instead of writing every rule by hand. You still have to say what is being decided, what counts as wrong, and which information you are allowed to use at decision time. If you cannot name those three, installing scikit-learn will not save you.\n\nThe model only sees what you feed it. If the feed is the wrong problem, the fit is a confident wrong answer. Both conventional software and ML can fail silently. A model can still print a plausible score even when its inputs or assumptions are wrong. That is why the problem statement is the first artifact, not the fifth.\n\nTreat the score as a claim about the world, not a grade on your notebook. If you cannot say who pays when the decision is wrong, you are not ready to train. You are decorating a guess.",
        "El aprendizaje automático no es una librería ni magia. Es una forma de mejorar una decisión usando ejemplos en vez de escribir cada regla a mano. Aún debes decir qué se decide, qué cuenta como error y qué información puedes usar al decidir. Si no puedes nombrar esas tres cosas, instalar scikit-learn no te salva.\n\nEl modelo solo ve lo que le das. Si la entrada es el problema equivocado, el ajuste es una respuesta incorrecta con confianza. Tanto el software convencional como el ML pueden fallar en silencio. Un modelo puede producir un score plausible aunque sus entradas o supuestos sean incorrectos. Por eso el enunciado del problema es el primer artefacto, no el quinto.\n\nTrata el score como una afirmación sobre el mundo, no como una nota en tu notebook. Si no puedes decir quién paga cuando la decisión es incorrecta, no estás listo para entrenar. Estás decorando una conjetura.",
      ),
      theoryNote: L(
        "Name the decision, the allowed inputs, and the error that hurts before you import anything. That card is the product.",
        "Nombra la decisión, las entradas permitidas y el error que duele antes de importar nada. Esa tarjeta es el producto.",
      ),
      theoryFail: L(
        "Silent wrong answers look like dashboards. If you cannot name the check, you do not have ML yet — you have a score.",
        "Las respuestas incorrectas silenciosas parecen tableros. Si no puedes nombrar la comprobación, aún no tienes ML: tienes un score.",
      ),
      model: L(
        "Hold three layers at once: concept (what is learned), behavior (how inputs become a decision), and check (how you would know it failed under pressure). If you cannot name the check, you do not understand the concept yet.\n\nWrite them on one card before you touch a notebook. The card is the product. The notebook is downstream. Hover the underlined terms and the scene hotspots — they are the same three layers, not decoration.",
        "Sostén tres capas a la vez: concepto (qué se aprende), conducta (cómo las entradas se vuelven decisión) y comprobación (cómo sabrías que falló bajo presión). Si no puedes nombrar la comprobación, aún no entiendes el concepto.\n\nEscríbelas en una tarjeta antes de abrir un notebook. La tarjeta es el producto. El notebook viene después. Pasa el cursor por los términos subrayados y los puntos de la escena: son las mismas tres capas, no decoración.",
      ),
      modelNote: L(
        "If a layer is missing, stop. Do not compensate with a fancier model.",
        "Si falta una capa, párate. No lo compenses con un modelo más vistoso.",
      ),
      example: L(
        "A clinic wants to flag likely no-shows. Inputs you would actually have before the appointment: hour, prior no-show count, travel distance. The decision is show / no-show. The observable result is whether the patient arrived.\n\nThe actual weather observed next month is not an input you have at booking time. A forecast issued before booking could be available, but it must be evaluated as a forecast. A note written after the missed visit is not an input either — it is the label wearing a disguise. That is leakage: future information pretending to be a feature.\n\nIf the clinic cannot say which error hurts more (false alarm vs missed no-show), they are not ready to train. Cost is part of the problem, not a slide at the end.",
        "Una clínica quiere marcar inasistencias probables. Entradas que sí tendrías antes de la cita: hora, inasistencias previas, distancia. La decisión es asiste / no asiste. El resultado observable es si la persona llegó.\n\nEl clima real observado el mes siguiente no es una entrada disponible al reservar. Un pronóstico emitido antes de reservar podría estar disponible, pero debe evaluarse como pronóstico. Una nota escrita después de la falta tampoco: es la etiqueta disfrazada. Eso es fuga: información futura fingiendo ser una característica.\n\nSi la clínica no puede decir qué error duele más (falsa alarma vs inasistencia no vista), no está lista para entrenar. El costo es parte del problema, no una diapositiva al final.",
      ),
      exampleFail: L(
        "Using the no-show note written after the visit is not clever feature work. It is training on the answer key.",
        "Usar la nota de inasistencia escrita después de la visita no es una característica inteligente. Es entrenar con la hoja de respuestas.",
      ),
      sim: {
        desc: L(
          "Frame one real prediction problem before any library call. Wrong framing fails the step.",
          "Enmarca un problema real de predicción antes de cualquier librería. Un marco falso falla el paso.",
        ),
        result: L(
          "You named decision, allowed inputs, and observable result — the only honest start.",
          "Nombraste decisión, entradas permitidas y resultado observable — el único inicio honesto.",
        ),
        steps: [
          simStep(
            "step-1",
            "A warehouse wants fewer stockouts. What is the decision?",
            "Un almacén quiere menos quiebres de stock. ¿Cuál es la decisión?",
            "The decision is an action you take with a yes/no or amount — not a vibe about 'using AI'.",
            "La decisión es una acción con sí/no o cantidad — no una vibra de «usar IA».",
            [
              choice("a", "Buy a bigger GPU", "Comprar una GPU más grande", false),
              choice("b", "How many units to reorder of each SKU before the next truck", "Cuántas unidades reponer de cada SKU antes del siguiente camión", true),
              choice("c", "Write a mission statement about innovation", "Escribir una misión sobre innovación", false),
            ],
          ),
          simStep(
            "step-2",
            "Which input would you actually have at reorder time?",
            "¿Qué entrada sí tendrías al momento de reponer?",
            "If it arrives after the decision, it is not an input. It is leakage or the label.",
            "Si llega después de la decisión, no es entrada. Es fuga o la etiqueta.",
            [
              choice("a", "On-hand units and sales in the last 14 days", "Unidades en mano y ventas de los últimos 14 días", true),
              choice("b", "The stockout that will happen next Thursday", "El quiebre que ocurrirá el jueves que viene", false),
              choice("c", "A consultant’s hindsight memo after the quarter closes", "Un memo a posteriori cuando cierra el trimestre", false),
            ],
          ),
          simStep(
            "step-3",
            "What observable result tells you the decision was wrong?",
            "¿Qué resultado observable dice que la decisión fue incorrecta?",
            "A score in a notebook is not the result. The world is.",
            "Un score en el notebook no es el resultado. El mundo sí.",
            [
              choice("a", "Training loss went down", "La pérdida de entrenamiento bajó", false),
              choice("b", "The slide deck looked confident", "La presentación se vio segura", false),
              choice("c", "You still stocked out, or you overbought and spoilage spiked", "Aún hubo quiebre, o compraste de más y se disparó el merma", true),
            ],
          ),
        ],
      },
      check: [
        mcq(
          "q1",
          "Which step belongs after you can name concept, behavior, and check?",
          "¿Qué paso sigue cuando ya puedes nombrar concepto, conducta y comprobación?",
          "Examples and simulation connect understanding to a real decision. Skipping to a high-stakes deploy is how quiet failures ship.",
          "Ejemplos y simulación unen comprensión con una decisión real. Saltar a un deploy de alto riesgo es cómo se publican fallos silenciosos.",
          [
            choice("a", "Skip straight to a high-stakes production test", "Saltar directo a una prueba de producción de alto riesgo", false),
            choice("b", "Work a concrete example, then simulate the decision", "Trabajar un ejemplo concreto y luego simular la decisión", true),
            choice("c", "Memorize library names only", "Memorizar solo nombres de librerías", false),
          ],
        ),
        mcq(
          "q2",
          "A system is machine learning when it:",
          "Un sistema es aprendizaje automático cuando:",
          "Hand-written rules are software. ML improves the decision from examples. Both can be useful; they are not the same.",
          "Las reglas a mano son software. ML mejora la decisión con ejemplos. Ambos sirven; no son lo mismo.",
          [
            choice("a", "Uses Python", "Usa Python", false),
            choice("b", "Has a dashboard", "Tiene un tablero", false),
            choice("c", "Improves a decision from examples instead of encoding every rule by hand", "Mejora una decisión con ejemplos en vez de codificar cada regla a mano", true),
          ],
        ),
        mcq(
          "q3",
          "If you cannot name what counts as a wrong answer, you should:",
          "Si no puedes nombrar qué cuenta como respuesta incorrecta, debes:",
          "Wrong-answer definition is part of the problem. Fitting without it just automates confusion.",
          "Definir el error es parte del problema. Ajustar sin eso automatiza la confusión.",
          [
            choice("a", "Refuse to train until that definition exists", "Negarte a entrenar hasta que exista esa definición", true),
            choice("b", "Train anyway and hope the metric is obvious later", "Entrenar igual y esperar que la métrica se vuelva obvia", false),
            choice("c", "Pick the fanciest architecture to compensate", "Elegir la arquitectura más vistosa para compensar", false),
          ],
        ),
        mcq(
          "q4",
          "An input you will not have at decision time is:",
          "Una entrada que no tendrás al momento de decidir es:",
          "Timing is the test. Future information is leakage, not a feature.",
          "El tiempo es la prueba. Información futura es fuga, no una característica.",
          [
            choice("a", "A valid feature", "Una característica válida", false),
            choice("b", "Leakage or the label in disguise", "Fuga o la etiqueta disfrazada", true),
            choice("c", "Proof the model is deep", "Prueba de que el modelo es profundo", false),
          ],
        ),
        mcq(
          "q5",
          "Why can ML fail quietly compared with classical software?",
          "¿Por qué ML puede fallar en silencio comparado con software clásico?",
          "A missing branch often crashes. A wrong fit can still emit a number and look done.",
          "Una rama faltante suele romper. Un ajuste incorrecto aún puede emitir un número y parecer listo.",
          [
            choice("a", "Because GPUs hide errors", "Porque las GPU esconden errores", false),
            choice("b", "Because Python has no types", "Porque Python no tiene tipos", false),
            choice("c", "Because a wrong fit can still print a confident score", "Porque un ajuste incorrecto aún puede imprimir un score seguro", true),
          ],
        ),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-foundations-01",
        title: L("AI / ML foundations scored lab", "Laboratorio calificado de fundamentos AI / ML"),
        objectives: {
          en: ["Frame a prediction problem before touching a library", "Name inputs, decision, and observable result"],
          es: ["Enmarca un problema de predicción antes de usar una librería", "Nombra entradas, decisión y resultado observable"],
        },
        prompt: L(
          "Answer the three lab items, then in notes name one real decision from your life or work with inputs and observable result (40+ characters).",
          "Responde los tres ítems y en notas nombra una decisión real de tu vida o trabajo con entradas y resultado observable (40+ caracteres).",
        ),
        items: [
          mcq(
            "q1",
            "The first artifact of an ML project is:",
            "El primer artefacto de un proyecto ML es:",
            "",
            "",
            [
              choice("a", "A trained pickle file", "Un pickle entrenado", false),
              choice("b", "A problem card: decision, allowed inputs, wrong-answer definition", "Una tarjeta de problema: decisión, entradas permitidas, definición de error", true),
              choice("c", "A logo for the model", "Un logo para el modelo", false),
            ],
          ),
          mcq(
            "q2",
            "Which is a legal input for a same-day no-show flag?",
            "¿Cuál es una entrada legal para una alerta de inasistencia el mismo día?",
            "",
            "",
            [
              choice("a", "Prior no-shows known at booking", "Inasistencias previas conocidas al reservar", true),
              choice("b", "The nurse’s note written after the miss", "La nota de enfermería escrita después de la falta", false),
              choice("c", "Next month’s influenza forecast used as if it were already observed", "El pronóstico de gripe del mes siguiente usado como si ya se hubiera observado", false),
            ],
          ),
          mcq(
            "q3",
            "The observable result must be:",
            "El resultado observable debe ser:",
            "",
            "",
            [
              choice("a", "A loss number from the training loop", "Un número de pérdida del loop de entrenamiento", false),
              choice("b", "Whatever the PM likes in a demo", "Lo que le guste al PM en una demo", false),
              choice("c", "Something you can see in the world after the decision", "Algo que puedas ver en el mundo después de la decisión", true),
            ],
          ),
        ],
      }),
      reflect: L(
        "Name a real decision you will treat as a learning problem this week. What are the inputs, the decision, and the observable result? Which error would hurt more?",
        "Nombra una decisión real que tratarás como problema de aprendizaje esta semana. ¿Cuáles son las entradas, la decisión y el resultado observable? ¿Qué error dolería más?",
      ),
    }),
    teaching({
      id: "types-of-ml",
      moduleId: "foundations",
      order: 2,
      minutes: 24,
      title: L("1.2 Types of machine learning", "1.2 Tipos de aprendizaje automático"),
      summary: L(
        "Supervised, unsupervised, and reinforcement — pick by the feedback signal, not by hype.",
        "Supervisado, no supervisado y por refuerzo — elige por la señal de feedback, no por la moda.",
      ),
      theory: L(
        "The type of ML is a claim about the feedback you have, not about how impressive the demo looks. Supervised learning needs labeled examples of the target. Unsupervised learning looks for structure without a target label — clusters, compressions, anomalies relative to a background. Reinforcement learning improves a sequence of actions from a reward signal over time. If you cannot name the feedback signal, you cannot choose a type honestly. Mixing them up wastes months: people call a clustering project 'AI strategy' and then wonder why there is no decision attached. People also relabel business rules as RL because a blog said agents. Name the signal first.",
        "El tipo de ML es una afirmación sobre el feedback que tienes, no sobre lo impresionante de la demo. El supervisado necesita ejemplos etiquetados del objetivo. El no supervisado busca estructura sin etiqueta — clusters, compresiones, anomalías respecto a un fondo. El refuerzo mejora una secuencia de acciones con una recompensa en el tiempo. Si no puedes nombrar la señal de feedback, no puedes elegir el tipo con honestidad. Mezclarlos pierde meses: llaman «estrategia de IA» a un clustering y luego no hay decisión. También relabelan reglas de negocio como RL porque un blog habló de agentes. Nombra la señal primero.",
      ),
      model: L(
        "Ask: what comes back after I act? A known label → supervised. No label, only structure → unsupervised. A delayed reward on a sequence of moves → reinforcement. If the 'reward' is a human clicking thumbs-up on a slide, that is not RL. That is a meeting.",
        "Pregunta: ¿qué vuelve después de actuar? Una etiqueta conocida → supervisado. Sin etiqueta, solo estructura → no supervisado. Una recompensa tardía sobre una secuencia → refuerzo. Si la «recompensa» es un humano dando like a una diapositiva, eso no es RL. Eso es una reunión.",
      ),
      example: L(
        "Fraud flag from historical chargebacks: supervised. Segmenting customers with no target spend label: unsupervised. A warehouse robot choosing pick paths that get a reward when the order finishes: RL. Using k-means and then pretending the cluster id is a credit decision without a label or a cost: that is unsupervised theater wearing a supervised hat.",
        "Alerta de fraude con chargebacks históricos: supervisado. Segmentar clientes sin etiqueta de gasto: no supervisado. Un robot de almacén eligiendo rutas con recompensa al terminar el pedido: RL. Usar k-means y pretender que el id de cluster es una decisión de crédito sin etiqueta ni costo: teatro no supervisado con sombrero supervisado.",
      ),
      sim: {
        desc: L("Match the feedback signal to the type. Hype answers fail.", "Empareja la señal de feedback con el tipo. Las respuestas de hype fallan."),
        result: L("You picked type by signal, not by branding.", "Elegiste el tipo por la señal, no por la marca."),
        steps: [
          simStep(
            "step-1",
            "You have 20,000 emails labeled spam / not spam. Type?",
            "Tienes 20,000 correos etiquetados spam / no spam. ¿Tipo?",
            "A known target label is supervised.",
            "Una etiqueta objetivo conocida es supervisado.",
            [
              choice("a", "Reinforcement — because email is a sequence", "Refuerzo — porque el correo es una secuencia", false),
              choice("b", "Supervised — the label already exists", "Supervisado — la etiqueta ya existe", true),
              choice("c", "Unsupervised — there are many words", "No supervisado — hay muchas palabras", false),
            ],
          ),
          simStep(
            "step-2",
            "You want groups of similar support tickets with no resolution code yet. Type?",
            "Quieres grupos de tickets similares sin código de resolución aún. ¿Tipo?",
            "No target label means you are looking at structure, not a named decision yet.",
            "Sin etiqueta objetivo estás viendo estructura, no una decisión nombrada.",
            [
              choice("a", "Unsupervised structure search", "Búsqueda de estructura no supervisada", true),
              choice("b", "Supervised classification", "Clasificación supervisada", false),
              choice("c", "RL because agents are trendy", "RL porque los agentes están de moda", false),
            ],
          ),
          simStep(
            "step-3",
            "A game-playing program tries moves and only learns after the match score. Type?",
            "Un programa de juego prueba jugadas y solo aprende tras el marcador. ¿Tipo?",
            "Delayed reward on a sequence of actions is RL.",
            "Recompensa tardía sobre una secuencia de acciones es RL.",
            [
              choice("a", "Supervised — the board is labeled", "Supervisado — el tablero está etiquetado", false),
              choice("b", "Unsupervised clustering of pixels", "Clustering no supervisado de píxeles", false),
              choice("c", "Reinforcement learning", "Aprendizaje por refuerzo", true),
            ],
          ),
        ],
      },
      check: [
        mcq("q1", "Supervised learning requires:", "El aprendizaje supervisado requiere:", "No label, no supervised target.", "Sin etiqueta no hay objetivo supervisado.", [
          choice("a", "A reward from the environment after a long episode only", "Solo una recompensa del entorno tras un episodio largo", false),
          choice("b", "Labeled examples of the target", "Ejemplos etiquetados del objetivo", true),
          choice("c", "A transformer, always", "Un transformer, siempre", false),
        ]),
        mcq("q2", "Unsupervised learning is honest when:", "El no supervisado es honesto cuando:", "It does not pretend a cluster is a labeled decision.", "No finge que un cluster es una decisión etiquetada.", [
          choice("a", "You treat cluster ids as approved credit decisions with no cost model", "Tratas ids de cluster como crédito aprobado sin modelo de costo", false),
          choice("b", "You only look for structure, compression, or anomalies without a target label", "Solo buscas estructura, compresión o anomalías sin etiqueta objetivo", true),
          choice("c", "You hide the labels to make the demo cooler", "Escondes las etiquetas para que la demo se vea mejor", false),
        ]),
        mcq("q3", "Reinforcement learning needs:", "El aprendizaje por refuerzo necesita:", "A sequence of actions plus a reward signal over time.", "Una secuencia de acciones más una señal de recompensa en el tiempo.", [
          choice("a", "A static labeled table and nothing else", "Una tabla etiquetada estática y nada más", false),
          choice("b", "A marketing slogan about agents", "Un eslogan de marketing sobre agentes", false),
          choice("c", "Actions over time and a reward signal", "Acciones en el tiempo y una señal de recompensa", true),
        ]),
        mcq("q4", "If you cannot name the feedback signal, you should:", "Si no puedes nombrar la señal de feedback, debes:", "Type choice without a signal is branding.", "Elegir tipo sin señal es branding.", [
          choice("a", "Stop and name the signal before choosing a type", "Parar y nombrar la señal antes de elegir tipo", true),
          choice("b", "Default to the most popular GitHub repo", "Ir al repo más popular de GitHub", false),
          choice("c", "Call it AI and move on", "Llamarlo IA y seguir", false),
        ]),
        mcq("q5", "Using k-means output as a firing decision without labels or costs is:", "Usar la salida de k-means como decisión de despido sin etiquetas ni costos es:", "Unsupervised theater in a high-stakes hat.", "Teatro no supervisado con sombrero de alto riesgo.", [
          choice("a", "Standard unsupervised practice", "Práctica no supervisada estándar", false),
          choice("b", "A complete RL pipeline", "Un pipeline RL completo", false),
          choice("c", "Dishonest type mixing — you invented a supervised decision you did not earn", "Mezcla deshonesta de tipos — inventaste una decisión supervisada que no ganaste", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-types-01",
        title: L("Types of ML scored lab", "Laboratorio calificado de tipos de ML"),
        objectives: {
          en: ["Pick type from the feedback signal", "Reject hype labels"],
          es: ["Elige el tipo desde la señal de feedback", "Rechaza etiquetas de hype"],
        },
        prompt: L("Score the items, then in notes name the feedback signal for a real problem you have (40+ characters).", "Califica los ítems y en notas nombra la señal de feedback de un problema real (40+ caracteres)."),
        items: [
          mcq("q1", "Historical loan default labels →", "Etiquetas históricas de impago →", "", "", [
            choice("a", "Unsupervised only", "Solo no supervisado", false),
            choice("b", "Supervised", "Supervisado", true),
            choice("c", "RL because money is involved", "RL porque hay dinero", false),
          ]),
          mcq("q2", "Find unusual login patterns with no fraud labels yet →", "Encontrar logins raros sin etiquetas de fraude aún →", "", "", [
            choice("a", "Unsupervised anomaly / structure", "Anomalía / estructura no supervisada", true),
            choice("b", "Supervised default", "Supervisado por defecto", false),
            choice("c", "RL agent", "Agente RL", false),
          ]),
          mcq("q3", "A robot arm gets a reward when the part is seated →", "Un brazo robot recibe recompensa al asentar la pieza →", "", "", [
            choice("a", "Supervised CSV training", "Entrenamiento supervisado con CSV", false),
            choice("b", "Unsupervised clustering", "Clustering no supervisado", false),
            choice("c", "Reinforcement learning", "Aprendizaje por refuerzo", true),
          ]),
        ],
      }),
      reflect: L(
        "Which type matches the next problem you will actually work on, and what is the feedback signal? If you cannot name the signal, you do not have a type yet.",
        "¿Qué tipo corresponde al siguiente problema real, y cuál es la señal de feedback? Si no puedes nombrar la señal, aún no tienes un tipo.",
      ),
    }),
    teaching({
      id: "foundations-03",
      moduleId: "foundations",
      order: 3,
      minutes: 22,
      title: L("1.3 When not to use machine learning", "1.3 Cuándo no usar aprendizaje automático"),
      summary: L(
        "ML is the wrong tool when a clear rule already works, when your data cannot support the decision, or when you cannot check if you were wrong. Saying no is professional.",
        "ML es la herramienta incorrecta cuando una regla clara ya funciona, cuando tus datos no sostienen la decisión, o cuando no puedes comprobar si fallaste. Decir no es profesional.",
      ),
      theory: L(
        "Not every decision deserves a model. If a five-line rule is stable and auditable, a model is overhead and opacity. If you cannot observe the outcome, you cannot learn. If the historical labels are the old policy’s scars, the model will copy the scars. If the cost of a silent miss is catastrophic and you have no contest path, you are exporting harm. The mature move is often: keep the rule, collect better labels, or do not automate. 'We have data' is not a reason. Data without a check is landfill.",
        "No toda decisión merece un modelo. Si una regla de cinco líneas es estable y auditable, el modelo es costo y opacidad. Si no puedes observar el resultado, no puedes aprender. Si las etiquetas históricas son cicatrices de la política vieja, el modelo copiará las cicatrices. Si el costo de un fallo silencioso es catastrófico y no hay vía de impugnación, estás exportando daño. Lo maduro suele ser: quédate con la regla, junta mejores etiquetas, o no automatices. «Tenemos datos» no es una razón. Datos sin comprobación son basurero.",
      ),
      model: L(
        "Four stop signs: (1) a clear rule already works, (2) no observable outcome, (3) labels encode the old injustice, (4) nobody can contest the automated hit. Any one stop sign is enough to refuse ML this week.",
        "Cuatro señales de alto: (1) ya funciona una regla clara, (2) no hay resultado observable, (3) las etiquetas codifican la injusticia vieja, (4) nadie puede impugnar el golpe automático. Una sola señal basta para rechazar ML esta semana.",
      ),
      example: L(
        "A hospital wants to 'predict' which billing codes to use. Coders already follow a published manual. A model that copies last year’s coding quirks will automate noncompliance. Better: keep the manual, audit exceptions. Another case: predicting 'employee quality' from who was promoted under a biased manager. The labels are the bias. Do not train. Fix the promotion process.",
        "Un hospital quiere «predecir» códigos de facturación. Las personas ya siguen un manual publicado. Un modelo que copia rarezas del año pasado automatiza el incumplimiento. Mejor: quédate con el manual, audita excepciones. Otro caso: predecir «calidad de empleado» con quienes fueron ascendidos por un manager sesgado. Las etiquetas son el sesgo. No entrenes. Arregla el proceso de ascensos.",
      ),
      sim: {
        desc: L("Decide whether to train, keep a rule, or refuse. Wrong ambition fails.", "Decide si entrenar, quedar con una regla o rechazar. La ambición incorrecta falla."),
        result: L("You treated 'no model' as a valid professional outcome.", "Trataste «sin modelo» como un resultado profesional válido."),
        steps: [
          simStep("step-1", "Password length must be ≥ 12. Use ML?", "La contraseña debe tener ≥ 12. ¿Usar ML?", "A stable published rule should stay a rule.", "Una regla publicada y estable debe seguir siendo regla.", [
            choice("a", "Yes — neural nets are better at security", "Sí — las redes son mejores en seguridad", false),
            choice("b", "No — keep the explicit rule and test it", "No — quédate con la regla explícita y teséala", true),
            choice("c", "Unsupervised cluster the passwords", "Hacer clustering no supervisado de contraseñas", false),
          ]),
          simStep("step-2", "You cannot observe whether a 'high potential' label was true. Train?", "No puedes observar si la etiqueta de «alto potencial» era cierta. ¿Entrenar?", "No observable outcome means you cannot learn.", "Sin resultado observable no puedes aprender.", [
            choice("a", "Refuse until you can observe an outcome", "Rechazar hasta poder observar un resultado", true),
            choice("b", "Train on manager vibes", "Entrenar con vibra de managers", false),
            choice("c", "Ship anyway for the roadmap", "Publicar igual por el roadmap", false),
          ]),
          simStep("step-3", "Historical 'hire' labels match a racist proxy. Next step?", "Las etiquetas históricas de contratación calzan con un proxy racista. ¿Siguiente paso?", "Do not copy the scar. Fix the process.", "No copies la cicatriz. Arregla el proceso.", [
            choice("a", "Fit a deeper net to 'correct' it automatically", "Ajustar una red más profunda para «corregirlo» solo", false),
            choice("b", "Balance the classes and ship", "Balancear clases y publicar", false),
            choice("c", "Do not train on those labels; change hiring evidence", "No entrenar con esas etiquetas; cambiar la evidencia de contratación", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "A stable, auditable five-line rule should usually:", "Una regla estable y auditable de cinco líneas suele:", "ML adds opacity without a learning problem.", "ML suma opacidad sin un problema de aprendizaje.", [
          choice("a", "Be replaced by a model so the team looks modern", "Reemplazarse por un modelo para verse modernos", false),
          choice("b", "Stay a rule", "Seguir siendo una regla", true),
          choice("c", "Be hidden inside an embedding", "Esconderse dentro de un embedding", false),
        ]),
        mcq("q2", "If outcomes cannot be observed, ML is:", "Si no se pueden observar resultados, ML es:", "Learning needs a check in the world.", "Aprender necesita una comprobación en el mundo.", [
          choice("a", "Still fine if the dataset is large", "Aún bien si el dataset es grande", false),
          choice("b", "A research toy at best — not a product decision engine", "Como mucho un juguete de investigación — no un motor de decisión", true),
          choice("c", "Solved by unsupervised learning automatically", "Resuelto automáticamente con no supervisado", false),
        ]),
        mcq("q3", "Labels that encode an old injustice will:", "Las etiquetas que codifican una injusticia vieja:", "The fit copies the scar.", "El ajuste copia la cicatriz.", [
          choice("a", "Teach the model to copy that injustice", "Enseñan al modelo a copiar esa injusticia", true),
          choice("b", "Cancel out if you use dropout", "Se anulan si usas dropout", false),
          choice("c", "Be fixed by a prettier UI", "Se arreglan con una UI más bonita", false),
        ]),
        mcq("q4", "Saying no to ML this quarter is:", "Decir no a ML este trimestre es:", "Professional judgment, not fear of math.", "Juicio profesional, no miedo a la matemática.", [
          choice("a", "Failure", "Un fracaso", false),
          choice("b", "Only allowed for executives", "Solo permitido a ejecutivos", false),
          choice("c", "A valid engineering outcome", "Un resultado de ingeniería válido", true),
        ]),
        mcq("q5", "'We have data' by itself means:", "«Tenemos datos» por sí solo significa:", "Data is not a problem statement.", "Los datos no son un enunciado del problema.", [
          choice("a", "You are required to train", "Estás obligado a entrenar", false),
          choice("b", "Nothing until you have a decision, a check, and allowed inputs", "Nada hasta tener decisión, comprobación y entradas permitidas", true),
          choice("c", "Unsupervised is mandatory", "El no supervisado es obligatorio", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-foundations-03",
        title: L("When-not-to-use-ML scored lab", "Laboratorio calificado de cuándo no usar ML"),
        objectives: {
          en: ["Recognize stop signs", "Choose rule, wait, or refuse"],
          es: ["Reconocer señales de alto", "Elegir regla, esperar o rechazar"],
        },
        prompt: L("Score the items. In notes, name one stop sign in a real org you know (40+ characters).", "Califica los ítems. En notas, nombra una señal de alto en una organización real (40+ caracteres)."),
        items: [
          mcq("q1", "Published password policy →", "Política publicada de contraseñas →", "", "", [
            choice("a", "Train a net", "Entrenar una red", false),
            choice("b", "Keep the rule", "Quedarte con la regla", true),
            choice("c", "RL agent for typing", "Agente RL para teclear", false),
          ]),
          mcq("q2", "No way to see if the prediction was true →", "No hay forma de ver si la predicción fue cierta →", "", "", [
            choice("a", "Refuse / wait for an observable", "Rechazar / esperar un observable", true),
            choice("b", "Train harder", "Entrenar más fuerte", false),
            choice("c", "Use more dashboards", "Usar más tableros", false),
          ]),
          mcq("q3", "Promotion labels from a biased manager →", "Etiquetas de ascenso de un manager sesgado →", "", "", [
            choice("a", "Great supervised data", "Excelentes datos supervisados", false),
            choice("b", "Fine after oversampling", "Bien después de oversampling", false),
            choice("c", "Do not train; fix the process", "No entrenar; arreglar el proceso", true),
          ]),
        ],
      }),
      reflect: L(
        "Where will you refuse ML this month, and which stop sign is doing the work?",
        "¿Dónde rechazarás ML este mes, y qué señal de alto está haciendo el trabajo?",
      ),
    }),
    ...extraFoundations,
    ...extraFoundationsMore,
    exam({
      id: "foundations-exam-01",
      moduleId: "foundations",
      order: 7,
      minutes: 30,
      title: L("Foundations module exam", "Examen del módulo de fundamentos"),
      summary: L(
        "Ten questions. 80% to pass. No library trivia — problem framing, types, stop signs, and base rates.",
        "Diez preguntas. 80% para aprobar. Sin trivia de librerías — marco del problema, tipos, señales de alto y tasas base.",
      ),
      check: [
        mcq("q1", "ML improves a decision primarily by:", "ML mejora una decisión principalmente:", "Examples, not vibes.", "Ejemplos, no vibra.", [
          choice("a", "Replacing the need to define wrong answers", "Reemplazando la necesidad de definir errores", false),
          choice("b", "Learning from examples instead of encoding every rule", "Aprendiendo de ejemplos en vez de codificar cada regla", true),
          choice("c", "Guaranteeing fairness automatically", "Garantizando equidad en automático", false),
        ]),
        mcq("q2", "Allowed inputs are those you:", "Las entradas permitidas son las que:", "Timing test.", "Prueba de tiempo.", [
          choice("a", "Wish you had after the outcome", "Desearías tener después del resultado", false),
          choice("b", "Actually have at decision time", "Realmente tienes al decidir", true),
          choice("c", "Can scrape from anywhere including the future", "Puedes scrapear de cualquier lado incluido el futuro", false),
        ]),
        mcq("q3", "Spam / not-spam labels are:", "Etiquetas spam / no spam son:", "Supervised.", "Supervisado.", [
          choice("a", "Reinforcement rewards", "Recompensas de refuerzo", false),
          choice("b", "Unsupervised clusters", "Clusters no supervisados", false),
          choice("c", "A supervised target", "Un objetivo supervisado", true),
        ]),
        mcq("q4", "Clustering without a target is:", "Clustering sin objetivo es:", "Unsupervised.", "No supervisado.", [
          choice("a", "Unsupervised", "No supervisado", true),
          choice("b", "Supervised classification", "Clasificación supervisada", false),
          choice("c", "RL", "RL", false),
        ]),
        mcq("q5", "A robot rewarded when the part seats is:", "Un robot recompensado al asentar la pieza es:", "RL.", "RL.", [
          choice("a", "Supervised CSV learning", "Aprendizaje supervisado con CSV", false),
          choice("b", "Unsupervised only", "Solo no supervisado", false),
          choice("c", "Reinforcement learning", "Aprendizaje por refuerzo", true),
        ]),
        mcq("q6", "A stable published rule should:", "Una regla publicada y estable debe:", "Stay a rule.", "Seguir siendo regla.", [
          choice("a", "Usually remain a rule", "Suele permanecer como regla", true),
          choice("b", "Always become a neural net", "Siempre volverse una red neuronal", false),
          choice("c", "Be deleted so ML has room", "Borrarse para dejar espacio a ML", false),
        ]),
        mcq("q7", "No observable outcome means:", "Sin resultado observable significa:", "You cannot learn.", "No puedes aprender.", [
          choice("a", "Bigger batch size will fix it", "Un batch más grande lo arregla", false),
          choice("b", "You cannot honestly learn", "No puedes aprender con honestidad", true),
          choice("c", "Use more GPUs", "Usa más GPU", false),
        ]),
        mcq("q8", "Biased historical hire labels should be:", "Las etiquetas sesgadas de contratación deben:", "Not trained on.", "No entrenarse con ellas.", [
          choice("a", "Fed straight into a production ranker", "Meterse directo a un ranker de producción", false),
          choice("b", "Oversampled until the ROC looks nice", "Hacer oversampling hasta que el ROC se vea bonito", false),
          choice("c", "Rejected as training targets until the process is fixed", "Rechazadas como objetivos de entrenamiento hasta arreglar el proceso", true),
        ]),
        mcq("q9", "1,000 people, 1% sick, 9 true flags and 99 false flags. P(sick|flag) ≈", "1.000 personas, 1% enfermas, 9 flags ciertos y 99 falsos. P(enferma|flag) ≈", "9/108 ≈ 8%.", "9/108 ≈ 8%.", [
          choice("a", "90%", "90%", false),
          choice("b", "About 8%", "Cerca del 8%", true),
          choice("c", "1%", "1%", false),
        ]),
        mcq("q10", "A “90% accurate” test on a rare event is unusable until you:", "Un test «90% preciso» en un evento raro no sirve hasta que:", "Count the four buckets.", "Cuentes las cuatro cubetas.", [
          choice("a", "Count base rate, true flags, and false flags", "Cuentes tasa base, flags ciertos y flags falsos", true),
          choice("b", "Average it with AUC", "Lo promedies con AUC", false),
          choice("c", "Put it in a transformer", "Lo metas en un transformer", false),
        ]),
      ],
    }),
  ],
};

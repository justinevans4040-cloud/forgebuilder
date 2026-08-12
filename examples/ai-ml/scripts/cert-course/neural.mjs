import { L, choice, mcq, simStep, teaching, exam, tfLab } from "./lib.mjs";
import { extraNeural } from "./extra-lessons.mjs";

export const neural = {
  id: "neural-networks",
  navKey: "neural",
  kind: "standard",
  units: [
    teaching({
      id: "neural-01",
      moduleId: "neural-networks",
      order: 1,
      minutes: 24,
      title: L("5.1 What a neural net actually does", "5.1 Qué hace realmente una red neuronal"),
      summary: L(
        "A neural net takes numbers in and helps make a yes/no (or which-option) call. Extra layers are not automatic smartness.",
        "Una red neuronal toma números y ayuda a decidir sí/no (o qué opción). Más capas no son inteligencia automática.",
      ),
      theory: L(
        "Think of a neural net like a stack of simple math steps. Stuff goes in (numbers you already have). Stuff comes out (a decision you can act on — like “defect / no defect”).\n\nThe middle steps build a rough sketch of patterns from past examples. That sketch is called a representation. Fancy word. Simple idea: an internal sketch of “what usually goes with what.”\n\nMore layers means more room to copy patterns — including bad ones or noise in your file. More layers does not mean the computer “understands” the world like a person.\n\nBefore you add another layer, write down: what goes in, what decision comes out, and how you will check you were wrong on new cases.",
        "Piensa en una red neuronal como una pila de pasos matemáticos simples. Entra información (números que ya tienes). Sale una decisión (sí/no, defecto/no defecto).\n\nLos pasos del medio arman un bosquejo de patrones con ejemplos del pasado. Ese bosquejo se llama representación. Palabra fancy. Idea simple: un dibujo interno de «qué suele ir con qué».\n\nMás capas = más espacio para copiar patrones — también los malos o el ruido de tu archivo. Más capas no significa que la computadora «entienda» el mundo como una persona.\n\nAntes de agregar otra capa, escribe: qué entra, qué decisión sale, y cómo comprobarás que fallaste en casos nuevos.",
      ),
      model: L(
        "Hold three boxes in your head:\n\n1) Input — the facts you already have at decision time.\n2) Representation — the internal sketch the model builds from training.\n3) Output — the call you make (approve, reject, route A vs B).\n\nIf you cannot fill those three boxes in plain words, stop stacking layers. The middle is not magic. It is only useful if the output still helps a real decision you can check.\n\nWrite the three boxes for your problem on a sticky note before you open a notebook.",
        "Sostén tres cajas en la cabeza:\n\n1) Entrada — hechos que ya tienes al decidir.\n2) Representación — el bosquejo interno que el modelo arma al entrenar.\n3) Salida — la llamada que haces (aprobar, rechazar, ruta A vs B).\n\nSi no puedes llenar esas tres cajas con palabras claras, deja de apilar capas. El medio no es magia. Solo sirve si la salida ayuda a una decisión real que puedes comprobar.\n\nEscribe las tres cajas de tu problema en una nota antes de abrir un notebook.",
      ),
      example: L(
        "Factory photos: pixels go in. The model says “scratch / no scratch.” A person spot-checks a sample every shift. That is a real check.\n\nIf lighting changes and nobody checks, the notebook can still look “accurate” while the line ships bad parts. The sketch (representation) went stale. The decision still needed a human check.",
        "Fotos de fábrica: entran píxeles. El modelo dice «rayón / no rayón». Una persona revisa una muestra cada turno. Esa es una comprobación real.\n\nSi cambia la luz y nadie revisa, el notebook puede verse «preciso» mientras la línea manda piezas malas. El bosquejo (representación) se puso viejo. La decisión igual necesitaba una comprobación humana.",
      ),
      sim: {
        desc: L("Map input → representation → output without treating depth as magic.", "Mapea entrada → representación → salida sin tratar la profundidad como magia."),
        result: L("You described a net as a transform, not a mind.", "Describiste una red como transform, no como mente."),
        steps: [
          simStep("step-1", "Digit classifier input units are:", "Las unidades de entrada de un clasificador de dígitos son:", "Pixels / image measurements.", "Píxeles / mediciones de imagen.", [
            choice("a", "Medical diagnoses", "Diagnósticos médicos", false),
            choice("b", "Pixel (or image) measurements", "Mediciones de píxeles (o imagen)", true),
            choice("c", "The user's life story", "La historia de vida del usuario", false),
          ]),
          simStep("step-2", "Adding layers is justified when:", "Agregar capas se justifica cuando:", "Named representation + test check.", "Representación nombrada + check de test.", [
            choice("a", "You can name a representation a shallow model cannot capture, and you still hold out a test", "Puedes nombrar una representación que un modelo poco profundo no captura, y aún reservar test", true),
            choice("b", "You want it to sound advanced", "Quieres que suene avanzado", false),
            choice("c", "Train loss hit zero", "La pérdida de train llegó a cero", false),
          ]),
          simStep("step-3", "Cats-in, medical-advice-out is:", "Gatos-entran, consejo-médico-sale es:", "Mismatched decision.", "Decisión desajustada.", [
            choice("a", "General intelligence", "Inteligencia general", false),
            choice("b", "A valid transfer", "Una transferencia válida", false),
            choice("c", "A mismatched decision, not a mind", "Una decisión desajustada, no una mente", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Adding more layers is justified when:", "Agregar más capas se justifica cuando:", "Reason + test check.", "Razón + check de test.", [
          choice("a", "You want the model to sound more advanced", "Quieres que el modelo suene más avanzado", false),
          choice("b", "You can name a representation a shallow model cannot capture, and you still hold out a test", "Puedes nombrar una representación que un modelo poco profundo no captura, y aún reservar test", true),
          choice("c", "Training loss reached zero", "La pérdida de train llegó a cero", false),
        ]),
        mcq("q2", "A neural net primarily:", "Una red neuronal principalmente:", "Transforms numbers to a decision.", "Transforma números en una decisión.", [
          choice("a", "Transforms inputs through stacked functions into a decision", "Transforma entradas con funciones apiladas en una decisión", true),
          choice("b", "Understands the world like a person", "Entiende el mundo como una persona", false),
          choice("c", "Removes the need for labels", "Quita la necesidad de etiquetas", false),
        ]),
        mcq("q3", "Depth is:", "La profundidad es:", "Capacity.", "Capacidad.", [
          choice("a", "Proof of understanding", "Prueba de comprensión", false),
          choice("b", "A capacity choice that can also memorize noise", "Una elección de capacidad que también puede memorizar ruido", true),
          choice("c", "Illegal in production", "Ilegal en producción", false),
        ]),
        mcq("q4", "If you cannot name input and output decision:", "Si no puedes nombrar entrada y decisión de salida:", "Stop.", "Para.", [
          choice("a", "Stop — you cannot check what you cannot name", "Para — no puedes comprobar lo que no puedes nombrar", true),
          choice("b", "Add ten more layers", "Agrega diez capas más", false),
          choice("c", "Switch to unsupervised automatically", "Pasa a no supervisado en automático", false),
        ]),
        mcq("q5", "Digits model given cat photos for medical advice:", "Modelo de dígitos con fotos de gatos para consejo médico:", "Mismatch.", "Desajuste.", [
          choice("a", "Has become a doctor", "Se volvió doctor", false),
          choice("b", "Is fine if GPU is large", "Está bien si la GPU es grande", false),
          choice("c", "Mismatched the decision", "Desajustó la decisión", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-neural-01",
        title: L("Neural transform scored lab", "Laboratorio calificado de transform neuronal"),
        objectives: { en: ["Name input and output", "Reject depth-as-magic"], es: ["Nombrar entrada y salida", "Rechazar profundidad-como-magia"] },
        prompt: L("Score the items. In notes: input units, output decision, one thing depth cannot invent (40+).", "Califica. En notas: unidades de entrada, decisión de salida, una cosa que la profundidad no puede inventar (40+)."),
        items: [
          mcq("q1", "Net structure is basically:", "La estructura de la red es básicamente:", "", "", [
            choice("a", "A person", "Una persona", false),
            choice("b", "Stacked transforms: in → representation → decision", "Transforms apilados: entra → representación → decisión", true),
            choice("c", "A legal contract", "Un contrato legal", false),
          ]),
          mcq("q2", "More layers automatically means:", "Más capas automáticamente significa:", "", "", [
            choice("a", "Nothing — capacity can memorize", "Nada — la capacidad puede memorizar", true),
            choice("b", "More understanding", "Más comprensión", false),
            choice("c", "Fairness", "Equidad", false),
          ]),
          mcq("q3", "Mismatched output decision is:", "Una decisión de salida desajustada es:", "", "", [
            choice("a", "AGI", "AGI", false),
            choice("b", "A valid medical device", "Un dispositivo médico válido", false),
            choice("c", "Failure of problem framing, not a miracle", "Fallo de marco del problema, no un milagro", true),
          ]),
        ],
      }),
      reflect: L("Name the input, the output decision, and one thing a deeper net still would not know about your problem.", "Nombra la entrada, la decisión de salida y una cosa que una red más profunda aún no sabría de tu problema."),
    }),
    teaching({
      id: "neural-02",
      moduleId: "neural-networks",
      order: 2,
      minutes: 22,
      title: L("5.2 Capacity, memorization, and checks", "5.2 Capacidad, memorización y comprobaciones"),
      summary: L(
        "A bigger model can memorize homework. You only know it learned something useful if it still works on new cases you held back.",
        "Un modelo más grande puede memorizar la tarea. Solo sabes que aprendió algo útil si sigue funcionando en casos nuevos que reservaste.",
      ),
      theory: L(
        "“Capacity” means how flexible the model is — how many different patterns it can copy from your training file.\n\nMore flexibility sounds good. It also means the model can memorize quirks that will not show up tomorrow. That is overfit: great on homework, weak on the next real day.\n\nSimple brakes help: stop training early, keep the model smaller, or add rules that punish wild fits. Those brakes are not magic. You still need a sealed test set you do not peek at while you tune.\n\nIf you keep changing settings until the test looks pretty, you burned the test. You no longer have an honest grade.",
        "«Capacidad» significa cuán flexible es el modelo — cuántos patrones distintos puede copiar de tu archivo de entrenamiento.\n\nMás flexibilidad suena bien. También significa que puede memorizar rarezas que mañana no aparecerán. Eso es sobreajuste: genial en la tarea, débil el siguiente día real.\n\nAyudan frenos simples: parar el entrenamiento temprano, dejar el modelo más chico, o reglas que castiguen ajustes locos. Esos frenos no son magia. Aún necesitas un set de test sellado que no mires mientras ajustas.\n\nSi sigues cambiando ajustes hasta que el test se vea bonito, quemaste el test. Ya no tienes una nota honesta.",
      ),
      model: L(
        "Bigger model → more ways to memorize.\nBrakes + a held-out check → maybe a useful pattern.\nBrakes with no check → you still do not know.\n\nAsk: did we earn skill on new cases, or did we only look careful?\n\nWrite two lines: what brake you will use, and what sealed check you will trust.",
        "Modelo más grande → más formas de memorizar.\nFrenos + una comprobación reservada → quizá un patrón útil.\nFrenos sin comprobación → todavía no sabes.\n\nPregunta: ¿ganamos habilidad en casos nuevos, o solo parecimos cuidadosos?\n\nEscribe dos líneas: qué freno usarás, y qué comprobación sellada vas a confiar.",
      ),
      example: L(
        "A huge model trained on 200 labeled hospital photos can recite those 200 and fail at the next hospital. A smaller model, stop-early on a validation slice, and one sealed hospital test is the adult move. Bragging about “billions of parameters” is not evidence.",
        "Un modelo enorme entrenado en 200 fotos de hospital etiquetadas puede recitar esas 200 y fallar en el siguiente hospital. Un modelo más chico, parar temprano en validación, y un test de hospital sellado es la movida adulta. Presumir «miles de millones de parámetros» no es evidencia.",
      ),
      sim: {
        desc: L("Treat capacity as a risk unless checked.", "Trata la capacidad como riesgo salvo que se compruebe."),
        result: L("You used constraints plus a sealed check, not parameter pride.", "Usaste restricciones más un check sellado, no orgullo de parámetros."),
        steps: [
          simStep("step-1", "Huge net + tiny labeled set without a check tends to:", "Red enorme + set etiquetado diminuto sin check tiende a:", "Memorize.", "Memorizar.", [
            choice("a", "Discover medicine", "Descubrir medicina", false),
            choice("b", "Memorize train", "Memorizar train", true),
            choice("c", "Guarantee fairness", "Garantizar equidad", false),
          ]),
          simStep("step-2", "Regularization without a held-out check is:", "Regularización sin check reservado es:", "Still unproven.", "Sigue sin prueba.", [
            choice("a", "Still unproven — you need a check", "Sigue sin prueba — necesitas un check", true),
            choice("b", "Automatically enough", "Automáticamente suficiente", false),
            choice("c", "Illegal", "Ilegal", false),
          ]),
          simStep("step-3", "Tuning dropout on the test set:", "Tunear dropout en el test:", "Burns test.", "Quema el test.", [
            choice("a", "Is best practice", "Es buena práctica", false),
            choice("b", "Cleans leakage", "Limpia la fuga", false),
            choice("c", "Burns the test", "Quema el test", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Extra depth/width without a check often:", "Profundidad/ancho extra sin check suele:", "Memorize.", "Memorizar.", [
          choice("a", "Creates understanding", "Crea comprensión", false),
          choice("b", "Memorizes train noise", "Memoriza ruido de train", true),
          choice("c", "Removes labels", "Quita etiquetas", false),
        ]),
        mcq("q2", "Regularization is:", "La regularización es:", "A constraint + still needs a check.", "Una restricción y aún necesita check.", [
          choice("a", "A constraint that still needs a held-out check", "Una restricción que aún necesita check reservado", true),
          choice("b", "Fairness automatic", "Equidad automática", false),
          choice("c", "A replacement for data", "Un reemplazo de datos", false),
        ]),
        mcq("q3", "Early stopping should watch:", "Early stopping debe mirar:", "Validation, not test.", "Validación, no test.", [
          choice("a", "Test until it peaks", "Test hasta que haga pico", false),
          choice("b", "Validation, then evaluate test once", "Validación, luego evaluar test una vez", true),
          choice("c", "GPU fans", "Ventiladores de GPU", false),
        ]),
        mcq("q4", "Parameter count bragging:", "Presumir conteo de parámetros:", "Not evidence.", "No es evidencia.", [
          choice("a", "Proves intelligence", "Prueba inteligencia", false),
          choice("b", "Is required in production", "Es obligatorio en producción", false),
          choice("c", "Is not evidence of a good decision", "No es evidencia de una buena decisión", true),
        ]),
        mcq("q5", "Tiny labeled medical set + giant net:", "Set médico etiquetado diminuto + red gigante:", "Danger.", "Peligro.", [
          choice("a", "High risk of memorization without a sealed external check", "Alto riesgo de memorización sin check externo sellado", true),
          choice("b", "Ideal", "Ideal", false),
          choice("c", "Automatically generalizes across hospitals", "Generaliza solo entre hospitales", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-neural-02",
        title: L("Capacity check scored lab", "Laboratorio calificado de chequeo de capacidad"),
        objectives: { en: ["Treat capacity as risk", "Regularize with a real check"], es: ["Tratar capacidad como riesgo", "Regularizar con un check real"] },
        prompt: L("Score the items. In notes, name one constraint and one sealed check you will use (40+).", "Califica. En notas, nombra una restricción y un check sellado que usarás (40+)."),
        items: [
          mcq("q1", "Huge net, tiny labels, no check →", "Red enorme, pocas etiquetas, sin check →", "", "", [
            choice("a", "Understanding", "Comprensión", false),
            choice("b", "Likely memorization", "Memorización probable", true),
            choice("c", "Fairness complete", "Equidad completa", false),
          ]),
          mcq("q2", "Tune regularization on:", "Tunear regularización en:", "", "", [
            choice("a", "Validation, not test", "Validación, no test", true),
            choice("b", "Test until pretty", "Test hasta que se vea bonito", false),
            choice("c", "Production logs only", "Solo logs de producción", false),
          ]),
          mcq("q3", "Parameter count alone:", "El conteo de parámetros solo:", "", "", [
            choice("a", "Is the score", "Es el score", false),
            choice("b", "Replaces evaluation", "Reemplaza la evaluación", false),
            choice("c", "Is not a decision metric", "No es una métrica de decisión", true),
          ]),
        ],
      }),
      reflect: L("What constraint and what sealed check will you use before adding capacity to your next net?", "¿Qué restricción y qué check sellado usarás antes de agregar capacidad a tu próxima red?"),
    }),
    teaching({
      id: "neural-03",
      moduleId: "neural-networks",
      order: 3,
      minutes: 22,
      title: L("5.3 What the middle of the net is (and isn’t)", "5.3 Qué es el medio de la red (y qué no)"),
      summary: L(
        "The middle of the net is just patterns learned from your examples. Useful only for a decision you named and can test — not a mind, and it cannot invent answers you never labeled.",
        "El medio de la red son solo patrones aprendidos de tus ejemplos. Útil solo para una decisión que nombraste y puedes probar — no una mente, y no inventa respuestas que nunca etiquetaste.",
      ),
      theory: L(
        "A representation is just the compressed pattern the model built from training data — like an internal sketch of “what usually goes with what.”\n\nThat sketch is useful only if it helps a decision you named (for example: “will this package be late?”). A pretty pattern that does not improve the call is decoration.\n\nIt also has to survive a check: it still works on new cases you did not train on. If it only looks smart on the homework file, it failed.\n\nIt is not a soul. The model did not “understand” the world. And it does not invent missing labels. If you never labeled what “theft” or “good hire” means honestly, the sketch cannot magically create that truth.\n\nOne-liner: a useful pattern for a specific decision you can test — not magic intelligence, and not a substitute for real answers in your data.\n\nPeople sometimes call a number-list version of that sketch an “embedding.” Same rule: useful only for a named decision you can check. It still cannot invent labels you never collected.",
        "Una representación es solo el patrón comprimido que el modelo armó con los datos de entrenamiento — como un bosquejo interno de «qué suele ir con qué».\n\nEse bosquejo solo sirve si ayuda a una decisión que nombraste (por ejemplo: «¿este paquete llegará tarde?»). Un patrón bonito que no mejora la llamada es decoración.\n\nTambién tiene que sobrevivir una comprobación: seguir funcionando en casos nuevos con los que no entrenó. Si solo se ve inteligente en el archivo de tarea, falló.\n\nNo es un alma. El modelo no «entendió» el mundo. Y no inventa etiquetas faltantes. Si nunca etiquetaste con honestidad qué es «robo» o «buen candidato», el bosquejo no puede crear esa verdad por magia.\n\nEn una línea: un patrón útil para una decisión concreta que puedes probar — no inteligencia mágica, y no un reemplazo de respuestas reales en tus datos.\n\nA veces llaman «embedding» a una versión en lista de números de ese bosquejo. Misma regla: solo sirve para una decisión nombrada que puedes comprobar. Todavía no inventa etiquetas que nunca colectaste.",
      ),
      model: L(
        "Ask three questions about any “smart middle” of a model:\n\n1) What decision is this for — in plain words?\n2) How will we check it on new cases?\n3) Did we actually label the answers we claim it knows?\n\nIf any answer is blank, you do not have magic. You have a sketch without a job.\n\nReuse an old sketch on a new job only after you write the new decision and the new check. Otherwise you are borrowing decorations.\n\nCard to fill: old job → new decision → new check.",
        "Haz tres preguntas sobre cualquier «medio inteligente» de un modelo:\n\n1) ¿Para qué decisión es — en palabras claras?\n2) ¿Cómo lo comprobaremos en casos nuevos?\n3) ¿Etiquetamos de verdad las respuestas que dice conocer?\n\nSi alguna respuesta está en blanco, no tienes magia. Tienes un bosquejo sin trabajo.\n\nReutiliza un bosquejo viejo en un trabajo nuevo solo después de escribir la nueva decisión y la nueva comprobación. Si no, estás prestando decoraciones.\n\nTarjeta: trabajo viejo → nueva decisión → nueva comprobación.",
      ),
      example: L(
        "A camera model trained to sort fruit gets reused to “detect theft.” Different decision. Different costs. No new labels for theft. No new check. The old sketch was about fruit, not stealing.\n\nHonest path: define what counts as theft, label real cases, name who gets hurt when it is wrong, and test on new video. Until then it is a research doodle — not a security policy.",
        "Un modelo de cámara entrenado para clasificar fruta se reutiliza para «detectar robos». Decisión distinta. Costos distintos. Sin etiquetas nuevas de robo. Sin comprobación nueva. El bosquejo viejo era de fruta, no de robar.\n\nCamino honesto: define qué cuenta como robo, etiqueta casos reales, nombra a quién lastima cuando falla, y prueba con video nuevo. Hasta entonces es un garabato de investigación — no una política de seguridad.",
      ),
      sim: {
        desc: L("Accept transfer only with a named decision and check.", "Acepta transferencia solo con decisión nombrada y check."),
        result: L("You treated the sketch as a tool, not a mind.", "Trataste el bosquejo como herramienta, no como mente."),
        steps: [
          simStep("step-1", "An “embedding” (number-list sketch) is mainly:", "Un «embedding» (bosquejo en lista de números) es sobre todo:", "Numbers that help a training job.", "Números que ayudan a un trabajo de entrenamiento.", [
            choice("a", "A mind or soul", "Una mente o un alma", false),
            choice("b", "A list of numbers that helped a training job", "Una lista de números que ayudó a un trabajo de entrenamiento", true),
            choice("c", "Proof someone agreed", "Prueba de que alguien estuvo de acuerdo", false),
          ]),
          simStep("step-2", "Reusing an old sketch on a new job is honest when:", "Reutilizar un bosquejo viejo en un trabajo nuevo es honesto cuando:", "Related job + your check.", "Trabajo relacionado + tu check.", [
            choice("a", "The old job is related AND you check your new decision", "El trabajo viejo es relacionado Y compruebas tu nueva decisión", true),
            choice("b", "A blog said it was fine", "Un blog dijo que estaba bien", false),
            choice("c", "The number list is long", "La lista de números es larga", false),
          ]),
          simStep("step-3", "Internet-comment sketch → prison release decision, no local labels:", "Bosquejo de comentarios de internet → decisión de libertad, sin etiquetas locales:", "Refuse.", "Rechaza.", [
            choice("a", "Fine if free to download", "Bien si es gratis de descargar", false),
            choice("b", "Automatic fairness", "Equidad automática", false),
            choice("c", "Refuse — wrong job, no local check", "Rechaza — trabajo equivocado, sin check local", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "An embedding is:", "Un embedding es:", "A number list for a training job.", "Una lista de números para un trabajo de entrenamiento.", [
          choice("a", "True meaning of the world", "El significado verdadero del mundo", false),
          choice("b", "A list of numbers that helped a training job", "Una lista de números que ayudó a un trabajo de entrenamiento", true),
          choice("c", "A legal right", "Un derecho legal", false),
        ]),
        mcq("q2", "Reusing a sketch from another job needs:", "Reutilizar un bosquejo de otro trabajo necesita:", "Related job + your check.", "Trabajo relacionado + tu check.", [
          choice("a", "A related old job and a check on your new decision", "Un trabajo viejo relacionado y un check en tu nueva decisión", true),
          choice("b", "Only a big download", "Solo una descarga grande", false),
          choice("c", "Deleting your labels", "Borrar tus etiquetas", false),
        ]),
        mcq("q3", "Can a sketch invent medical labels you never collected?", "¿Puede un bosquejo inventar etiquetas médicas que nunca colectaste?", "No.", "No.", [
          choice("a", "Yes — that is the point", "Sí — ese es el punto", false),
          choice("b", "Only if the list is long", "Solo si la lista es larga", false),
          choice("c", "No — it cannot invent labels you never collected", "No — no inventa etiquetas que nunca colectaste", true),
        ]),
        mcq("q4", "Borrowing a sketch for a high-stakes call with no local check is:", "Prestar un bosquejo para una llamada de alto riesgo sin check local es:", "Unsafe.", "Inseguro.", [
          choice("a", "Unsafe / not okay", "Inseguro / no está bien", true),
          choice("b", "Best practice", "Mejor práctica", false),
          choice("c", "Required by GPUs", "Lo exigen las GPU", false),
        ]),
        mcq("q5", "A useful representation means:", "Una representación útil significa:", "Helps named decision + survives check.", "Ayuda a la decisión nombrada + sobrevive el check.", [
          choice("a", "It has a cool name", "Tiene un nombre cool", false),
          choice("b", "It came from a famous lab", "Vino de un lab famoso", false),
          choice("c", "It helps your named decision and survives your check", "Ayuda a tu decisión nombrada y sobrevive tu check", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-neural-03",
        title: L("Representation honesty scored lab", "Laboratorio calificado de honestidad de representación"),
        objectives: { en: ["Define sketch without magic", "Require local check before reuse"], es: ["Definir bosquejo sin magia", "Exigir check local antes de reutilizar"] },
        prompt: L("Score the items. In notes, name one reuse you would refuse and why (40+).", "Califica. En notas, nombra una reutilización que rechazarías y por qué (40+)."),
        items: [
          mcq("q1", "Embedding =", "Embedding =", "", "", [
            choice("a", "A soul", "Un alma", false),
            choice("b", "A number list for a training job", "Una lista de números para un trabajo de entrenamiento", true),
            choice("c", "Proof of consent", "Prueba de consentimiento", false),
          ]),
          mcq("q2", "Honest reuse needs:", "La reutilización honesta necesita:", "", "", [
            choice("a", "Your decision + your check", "Tu decisión + tu check", true),
            choice("b", "Only stars on GitHub", "Solo estrellas en GitHub", false),
            choice("c", "No labels ever", "Nunca etiquetas", false),
          ]),
          mcq("q3", "Borrowed sketch → high-stakes choice, no local labels:", "Bosquejo prestado → elección de alto riesgo, sin etiquetas locales:", "", "", [
            choice("a", "Ship it", "Publícalo", false),
            choice("b", "Science complete", "Ciencia completa", false),
            choice("c", "Refuse", "Rechaza", true),
          ]),
        ],
      }),
      reflect: L("Which borrowed sketch would you refuse for a high-stakes decision, and what check is missing?", "¿Qué bosquejo prestado rechazarías para una decisión de alto riesgo, y qué check falta?"),
    }),
    ...extraNeural,
    exam({
      id: "neural-exam-01",
      moduleId: "neural-networks",
      order: 7,
      title: L("Neural Networks module exam", "Examen del módulo de redes neuronales"),
      summary: L("Eight questions on nets, size, brakes, sketches, and reuse.", "Ocho preguntas sobre redes, tamaño, frenos, bosquejos y reutilización."),
      check: [
        mcq("q1", "A net is basically:", "Una red es básicamente:", "", "", [
          choice("a", "A person", "Una persona", false),
          choice("b", "Stacked steps toward a decision", "Pasos apilados hacia una decisión", true),
          choice("c", "A contract", "Un contrato", false),
        ]),
        mcq("q2", "More layers automatically:", "Más capas automáticamente:", "", "", [
          choice("a", "Mean more understanding", "Significan más comprensión", false),
          choice("b", "Mean nothing without a check — can memorize", "No significan nada sin check — pueden memorizar", true),
          choice("c", "Guarantee fairness", "Garantizan equidad", false),
        ]),
        mcq("q3", "Input/output unnamed →", "Entrada/salida sin nombrar →", "", "", [
          choice("a", "Stop stacking", "Deja de apilar", true),
          choice("b", "Add layers", "Agrega capas", false),
          choice("c", "Ship", "Publica", false),
        ]),
        mcq("q4", "Huge net + tiny labels:", "Red enorme + pocas etiquetas:", "", "", [
          choice("a", "Ideal", "Ideal", false),
          choice("b", "Memorization risk", "Riesgo de memorización", true),
          choice("c", "Automatic transfer", "Transfer automático", false),
        ]),
        mcq("q5", "Brakes (regularization) still need:", "Los frenos (regularización) aún necesitan:", "", "", [
          choice("a", "A held-out check", "Un check reservado", true),
          choice("b", "No data", "Nada de datos", false),
          choice("c", "A bigger GPU only", "Solo una GPU más grande", false),
        ]),
        mcq("q6", "Tune settings on the test set:", "Ajustar opciones en el set de test:", "", "", [
          choice("a", "Best practice", "Mejor práctica", false),
          choice("b", "Burns the test", "Quema el test", true),
          choice("c", "Fixes ethics", "Arregla la ética", false),
        ]),
        mcq("q7", "An embedding is:", "Un embedding es:", "", "", [
          choice("a", "A mind or soul", "Una mente o un alma", false),
          choice("b", "A number list for a training job", "Una lista de números para un trabajo de entrenamiento", true),
          choice("c", "Proof of consent", "Prueba de consentimiento", false),
        ]),
        mcq("q8", "Reuse without a local check into high stakes:", "Reutilizar sin check local en alto riesgo:", "", "", [
          choice("a", "Fine", "Bien", false),
          choice("b", "Required", "Obligatorio", false),
          choice("c", "Refuse", "Rechazar", true),
        ]),
      ],
    }),
  ],
};

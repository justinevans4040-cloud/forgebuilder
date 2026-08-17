import { L, choice, mcq, simStep, teaching, exam, tfLab } from "./lib.mjs";
import { extraTraining } from "./extra-lessons.mjs";

export const training = {
  id: "model-training",
  navKey: "training",
  kind: "standard",
  units: [
    teaching({
      id: "model-training-01",
      moduleId: "model-training",
      order: 1,
      minutes: 24,
      title: L("3.1 Training vs memorizing", "3.1 Entrenar vs memorizar"),
      summary: L(
        "Fitting updates internal weights from examples. High train / weak test is memorization, not learning.",
        "Ajustar actualiza pesos internos con ejemplos. Train alto / test débil es memorización, no aprendizaje.",
      ),
      theory: L(
        "Training is a loop: show inputs, compare prediction to the label, adjust. That is not understanding and it is not magic. If the model only repeats the training rows, it memorized. You only know it learned if it still works on examples it did not train on. Holding out a test slice before you fit is the check. Fitting on everything and then 'testing' on a slice you already used is theater. Both-low scores usually mean weak features or the wrong model class — that is underfitting, not a badge of honesty.",
        "Entrenar es un loop: mostrar entradas, comparar predicción con etiqueta, ajustar. Eso no es comprensión ni magia. Si el modelo solo repite las filas de train, memorizó. Solo sabes que aprendió si sigue funcionando en ejemplos con los que no entrenó. Reservar un slice de test antes de ajustar es la comprobación. Ajustar con todo y luego «testear» un slice que ya usaste es teatro. Scores bajos en ambos suelen ser features débiles o clase de modelo incorrecta — subajuste, no una medalla de honestidad.",
      ),
      model: L(
        "Split first. Fit on train only. Compare train score to test score. Train high / test low → overfit. Both low → underfit or bad features. Both solid → you may have learned something worth evaluating further.",
        "Parte primero. Ajusta solo en train. Compara score de train con test. Train alto / test bajo → sobreajuste. Ambos bajos → subajuste o malas features. Ambos sólidos → puede que hayas aprendido algo que vale evaluar más.",
      ),
      example: L(
        "800 loan files: almost perfect on those 800. 200 new files from the same process: collapse. That is overfitting. Holding out the 200 before you fit is the check. Fitting all 1000 then testing a slice you already used is not a check.",
        "800 expedientes: casi perfecto en esos 800. 200 nuevos del mismo proceso: se cae. Eso es sobreajuste. Reservar los 200 antes de ajustar es la comprobación. Ajustar los 1000 y testear un slice ya usado no es comprobación.",
      ),
      sim: {
        desc: L("Walk a tiny train/test split before any fit.", "Camina un split train/test mínimo antes de ajustar."),
        result: L("You practiced split-then-fit and named overfit vs underfit.", "Practicaste partir-luego-ajustar y nombraste sobreajuste vs subajuste."),
        steps: [
          simStep("step-1", "You have 1000 rows. First move?", "Tienes 1000 filas. ¿Primer movimiento?", "Hold out test before fit.", "Reserva test antes de ajustar.", [
            choice("a", "Fit on all 1000 then celebrate train score", "Ajustar en las 1000 y celebrar el score de train", false),
            choice("b", "Hold out a test slice and do not look at it while fitting", "Reservar un slice de test y no mirarlo mientras ajustas", true),
            choice("c", "Delete the labels so it is unsupervised", "Borrar etiquetas para que sea no supervisado", false),
          ]),
          simStep("step-2", "Train 0.99 / test 0.61 means:", "Train 0.99 / test 0.61 significa:", "Overfit.", "Sobreajuste.", [
            choice("a", "The model learned the world", "El modelo aprendió el mundo", false),
            choice("b", "You should ship immediately", "Debes publicar ya", false),
            choice("c", "Memorization — overfit", "Memorización — sobreajuste", true),
          ]),
          simStep("step-3", "Train 0.55 / test 0.54 means:", "Train 0.55 / test 0.54 significa:", "Underfit or weak features.", "Subajuste o features débiles.", [
            choice("a", "Underfit or weak features — not a victory", "Subajuste o features débiles — no es victoria", true),
            choice("b", "Perfect generalization", "Generalización perfecta", false),
            choice("c", "Leakage success", "Éxito de fuga", false),
          ]),
        ],
      },
      check: [
        mcq("q1", "Treat a result as overfitting when:", "Trata un resultado como sobreajuste cuando:", "Train strong, test weak.", "Train fuerte, test débil.", [
          choice("a", "Train and test are both low", "Train y test están ambos bajos", false),
          choice("b", "Train is strong and test is weak", "Train es fuerte y test es débil", true),
          choice("c", "The model uses numeric features", "El modelo usa features numéricas", false),
        ]),
        mcq("q2", "Training updates:", "Entrenar actualiza:", "Internal parameters from examples.", "Parámetros internos con ejemplos.", [
          choice("a", "The business policy automatically", "La política de negocio en automático", false),
          choice("b", "Nothing — it only plots", "Nada — solo grafica", false),
          choice("c", "Internal weights/parameters from labeled examples", "Pesos/parámetros internos con ejemplos etiquetados", true),
        ]),
        mcq("q3", "You should hold out test:", "Debes reservar test:", "Before fitting.", "Antes de ajustar.", [
          choice("a", "Before you fit", "Antes de ajustar", true),
          choice("b", "After you like the train score", "Después de que te guste el score de train", false),
          choice("c", "Never, if n is small", "Nunca, si n es pequeño", false),
        ]),
        mcq("q4", "Both train and test low usually means:", "Train y test bajos suelen significar:", "Underfit / weak features.", "Subajuste / features débiles.", [
          choice("a", "You have achieved AGI", "Lograste AGI", false),
          choice("b", "Underfitting or bad features", "Subajuste o malas features", true),
          choice("c", "The test was too honest", "El test fue demasiado honesto", false),
        ]),
        mcq("q5", "Fitting all data then testing a used slice is:", "Ajustar todos los datos y testear un slice usado es:", "Not a check.", "No es comprobación.", [
          choice("a", "A gold-standard check", "Una comprobación de oro", false),
          choice("b", "Required for deep nets", "Obligatorio en redes profundas", false),
          choice("c", "Not a check", "No es una comprobación", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-train-01",
        title: L("Train vs memorize scored lab", "Laboratorio calificado de entrenar vs memorizar"),
        objectives: { en: ["Hold out first", "Name overfit vs underfit"], es: ["Reservar primero", "Nombrar sobreajuste vs subajuste"] },
        prompt: L("Score the items. In notes: 1000 rows — how many test, when you fit, what train-high/test-low means (40+).", "Califica. En notas: 1000 filas — cuántas test, cuándo ajustas, qué significa train alto/test bajo (40+)."),
        items: [
          mcq("q1", "First step with 1000 labeled rows:", "Primer paso con 1000 filas etiquetadas:", "", "", [
            choice("a", "Fit all of them", "Ajustarlas todas", false),
            choice("b", "Hold out test before any fit", "Reservar test antes de ajustar", true),
            choice("c", "Delete 900 rows for speed", "Borrar 900 filas por velocidad", false),
          ]),
          mcq("q2", "Train high, test low:", "Train alto, test bajo:", "", "", [
            choice("a", "Overfit", "Sobreajuste", true),
            choice("b", "Underfit", "Subajuste", false),
            choice("c", "Proof of intelligence", "Prueba de inteligencia", false),
          ]),
          mcq("q3", "Both low:", "Ambos bajos:", "", "", [
            choice("a", "Ship it", "Publícalo", false),
            choice("b", "Perfect calibration", "Calibración perfecta", false),
            choice("c", "Underfit or weak features", "Subajuste o features débiles", true),
          ]),
        ],
      }),
      reflect: L("On your next real fit, what will you hold out before training, and how will you know you overfit?", "En tu próximo ajuste real, ¿qué reservarás antes de entrenar y cómo sabrás que sobreajustaste?"),
    }),
    teaching({
      id: "train-02",
      moduleId: "model-training",
      order: 2,
      minutes: 22,
      title: L("3.2 What 'fit' actually updates", "3.2 Qué actualiza realmente el «fit»"),
      summary: L(
        "Loss measures mismatch to labels. Driving loss to zero on train can be memorization. Loss is not understanding.",
        "La pérdida mide el desajuste con las etiquetas. Llevar la pérdida a cero en train puede ser memorización. La pérdida no es comprensión.",
      ),
      theory: L(
        "A loss function is a score of how far predictions sit from labels. Gradient-style updates nudge parameters to reduce that score on the train batch. That is mechanics. It does not mean the model learned the causal story, the legal constraint, or the thing you care about in production. Zero train loss can mean it memorized noise. A pretty loss curve without a held-out check is a screensaver. If you change the loss, you change what 'wrong' means — that is a product choice, not a math afterthought.",
        "Una función de pérdida puntúa qué tan lejos están las predicciones de las etiquetas. Las actualizaciones tipo gradiente empujan parámetros para bajar ese puntaje en el batch de train. Eso es mecánica. No significa que el modelo haya aprendido la historia causal, el límite legal o lo que te importa en producción. Pérdida de train en cero puede ser memorizar ruido. Una curva bonita sin comprobación reservada es un protector de pantalla. Si cambias la pérdida, cambias qué significa «equivocado» — eso es una elección de producto, no un apéndice matemático.",
      ),
      model: L(
        "Loss = how you defined wrong on train. Update = nudge to reduce that. Check = still wrong? on data you did not train on. Never confuse the three.",
        "Pérdida = cómo definiste el error en train. Actualización = empujón para reducirla. Comprobación = ¿sigue mal? en datos con los que no entrenaste. No confundas las tres.",
      ),
      example: L(
        "Classification with accuracy-as-loss-proxy on 95% 'no fraud' will happily predict 'no' always and look accurate. Switching to a loss that punishes missed fraud more is a policy choice about who pays. Plotting train loss to zero while test fraud-catch falls is memorization with a glow.",
        "Clasificar con accuracy como proxy de pérdida en 95% «sin fraude» predice «no» siempre y se ve preciso. Cambiar a una pérdida que castigue más el fraude no visto es una política sobre quién paga. Bajar la pérdida de train a cero mientras cae la captura de fraude en test es memorización con brillo.",
      ),
      sim: {
        desc: L("Separate loss mechanics from product meaning.", "Separa la mecánica de la pérdida del significado de producto."),
        result: L("You refused to treat train loss as understanding.", "Rechazaste tratar la pérdida de train como comprensión."),
        steps: [
          simStep("step-1", "Zero train loss guarantees:", "Pérdida de train en cero garantiza:", "Nothing about the world.", "Nada sobre el mundo.", [
            choice("a", "The model understands the domain", "El modelo entiende el dominio", false),
            choice("b", "Nothing by itself — it may have memorized", "Nada por sí sola — puede haber memorizado", true),
            choice("c", "Fairness", "Equidad", false),
          ]),
          simStep("step-2", "Changing the loss function is primarily:", "Cambiar la función de pérdida es principalmente:", "A product/policy choice.", "Una elección de producto/política.", [
            choice("a", "A product choice about which errors cost more", "Una elección de producto sobre qué errores cuestan más", true),
            choice("b", "A GPU setting", "Un ajuste de GPU", false),
            choice("c", "Illegal in production", "Ilegal en producción", false),
          ]),
          simStep("step-3", "A beautiful train-loss curve without a held-out check is:", "Una curva hermosa de pérdida de train sin check reservado es:", "A screensaver.", "Un protector de pantalla.", [
            choice("a", "Proof of mastery", "Prueba de dominio", false),
            choice("b", "Enough to ship", "Suficiente para publicar", false),
            choice("c", "Not evidence of learning", "No es evidencia de aprendizaje", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Loss measures:", "La pérdida mide:", "Mismatch to labels on the data you compute it on.", "Desajuste con etiquetas en los datos donde la calculas.", [
          choice("a", "How much the CEO likes the demo", "Cuánto le gusta la demo al CEO", false),
          choice("b", "Mismatch between predictions and labels on that dataset", "Desajuste entre predicciones y etiquetas en ese dataset", true),
          choice("c", "Causal truth", "Verdad causal", false),
        ]),
        mcq("q2", "Parameter updates exist to:", "Las actualizaciones de parámetros existen para:", "Reduce train loss.", "Reducir pérdida de train.", [
          choice("a", "Reduce the chosen train loss", "Reducir la pérdida de train elegida", true),
          choice("b", "Rewrite the law", "Reescribir la ley", false),
          choice("c", "Guarantee test performance", "Garantizar desempeño en test", false),
        ]),
        mcq("q3", "Zero train loss can be:", "Pérdida de train en cero puede ser:", "Memorization.", "Memorización.", [
          choice("a", "Impossible", "Imposible", false),
          choice("b", "Proof of intelligence", "Prueba de inteligencia", false),
          choice("c", "Memorization of train rows / noise", "Memorización de filas / ruido de train", true),
        ]),
        mcq("q4", "Picking a loss that punishes false negatives more is:", "Elegir una pérdida que castigue más los falsos negativos es:", "Policy.", "Política.", [
          choice("a", "A policy choice about who is hurt", "Una elección de política sobre quién se lastima", true),
          choice("b", "Always wrong", "Siempre incorrecto", false),
          choice("c", "Only for neural nets", "Solo para redes neuronales", false),
        ]),
        mcq("q5", "Train-loss plots without a held-out check:", "Gráficas de pérdida de train sin check reservado:", "Not evidence.", "No son evidencia.", [
          choice("a", "Replace evaluation", "Reemplazan la evaluación", false),
          choice("b", "Are required screenshots for Store", "Son capturas obligatorias de Store", false),
          choice("c", "Are not evidence the model learned", "No son evidencia de que el modelo aprendió", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-train-02",
        title: L("Loss vs understanding scored lab", "Laboratorio calificado de pérdida vs comprensión"),
        objectives: { en: ["Define loss as a policy", "Reject zero-train-loss theater"], es: ["Definir la pérdida como política", "Rechazar teatro de pérdida-cero"] },
        prompt: L("Score the items. In notes, name which error your next loss should punish more and why (40+).", "Califica. En notas, nombra qué error debe castigar más tu próxima pérdida y por qué (40+)."),
        items: [
          mcq("q1", "Loss is computed against:", "La pérdida se calcula contra:", "", "", [
            choice("a", "Brand guidelines", "Guías de marca", false),
            choice("b", "Labels on the data you evaluate", "Etiquetas en los datos que evalúas", true),
            choice("c", "GPU temperature", "Temperatura de GPU", false),
          ]),
          mcq("q2", "Zero train loss means:", "Pérdida de train en cero significa:", "", "", [
            choice("a", "Maybe memorized — check test", "Quizá memorizó — revisa test", true),
            choice("b", "Ship", "Publica", false),
            choice("c", "Causal discovery complete", "Descubrimiento causal completo", false),
          ]),
          mcq("q3", "Changing loss to punish missed fraud more is:", "Cambiar la pérdida para castigar más el fraude no visto es:", "", "", [
            choice("a", "Just a plot style", "Solo un estilo de gráfica", false),
            choice("b", "Illegal", "Ilegal", false),
            choice("c", "A product/policy choice", "Una elección de producto/política", true),
          ]),
        ],
      }),
      reflect: L("Which error should your next loss punish more, who pays for that choice, and how will you check it outside train?", "¿Qué error debe castigar más tu próxima pérdida, quién paga esa elección y cómo lo comprobarás fuera de train?"),
    }),
    teaching({
      id: "train-03",
      moduleId: "model-training",
      order: 3,
      minutes: 22,
      title: L("3.3 Hyperparameters vs cheating the test", "3.3 Hiperparámetros vs hacer trampa con el test"),
      summary: L(
        "Tuning on test is overfitting with extra steps. Use a validation split (or time-aware CV) and keep test sealed.",
        "Tunear en test es sobreajustar con pasos extra. Usa un split de validación (o CV con tiempo) y deja el test sellado.",
      ),
      theory: L(
        "Hyperparameters are the knobs you set before a fit: depth, regularization strength, learning rate, class weights. Searching those knobs on the test set teaches you which knob memorizes that particular test. That is not science. The honest pattern: train / validation / test. Fit and tune using train+validation only. Touch test once at the end. If you burn test, get a new sealed slice or admit you only have validation. Time-aware problems need time-aware validation, not random k-fold that leaks the future.",
        "Los hiperparámetros son perillas que fijas antes de un fit: profundidad, regularización, learning rate, pesos de clase. Buscar esas perillas en el test te enseña qué perilla memoriza ese test. Eso no es ciencia. El patrón honesto: train / validación / test. Ajusta y tunear solo con train+validación. Toca test una vez al final. Si quemas test, consigue un slice nuevo sellado o admite que solo tienes validación. Problemas con tiempo necesitan validación con tiempo, no un k-fold aleatorio que filtre el futuro.",
      ),
      model: L(
        "Knobs → validation. One look at test. If you looked twice, it is not test. Write it down.",
        "Perillas → validación. Una mirada al test. Si miraste dos veces, ya no es test. Escríbelo.",
      ),
      example: L(
        "You try 40 random forests on the test hospital until AUC is 0.91, then report 0.91 as unseen performance. You reported the best of 40 peeks. Honest: tune on other hospitals, test the winner once on the held-out hospital.",
        "Pruebas 40 random forests en el hospital de test hasta AUC 0.91 y reportas 0.91 como no visto. Reportaste lo mejor de 40 miradas. Honesto: tunear en otros hospitales, testear el ganador una vez en el hospital reservado.",
      ),
      sim: {
        desc: L("Keep test sealed while you tune.", "Mantén el test sellado mientras tuneas."),
        result: L("You used validation for knobs and test once.", "Usaste validación para perillas y test una vez."),
        steps: [
          simStep("step-1", "Where do you search learning rates?", "¿Dónde buscas learning rates?", "Validation.", "Validación.", [
            choice("a", "On the test set until it looks good", "En el test hasta que se vea bien", false),
            choice("b", "On a validation split, not test", "En un split de validación, no test", true),
            choice("c", "In production A/B with no logging", "En A/B de producción sin logs", false),
          ]),
          simStep("step-2", "You already peeked test 12 times. Now test is:", "Ya miraste test 12 veces. Ahora test es:", "Burned.", "Quemado.", [
            choice("a", "Still unused", "Sigue sin usarse", false),
            choice("b", "More accurate", "Más preciso", false),
            choice("c", "Burned — get a new sealed slice or admit it", "Quemado — consigue un slice sellado nuevo o admítelo", true),
          ]),
          simStep("step-3", "Time-series hyperparameter search should:", "La búsqueda de hiperparámetros en series de tiempo debe:", "Respect time.", "Respetar el tiempo.", [
            choice("a", "Use time-aware validation, not random k-fold that leaks future", "Usar validación con tiempo, no k-fold aleatorio que filtre futuro", true),
            choice("b", "Always shuffle days", "Siempre barajar días", false),
            choice("c", "Tune in production only", "Tunear solo en producción", false),
          ]),
        ],
      },
      check: [
        mcq("q1", "Hyperparameters are:", "Los hiperparámetros son:", "Knobs set before/around the fit.", "Perillas antes/alrededor del fit.", [
          choice("a", "The labels", "Las etiquetas", false),
          choice("b", "Knobs like depth, learning rate, regularization", "Perillas como profundidad, learning rate, regularización", true),
          choice("c", "The GPU brand", "La marca de GPU", false),
        ]),
        mcq("q2", "Tuning on test:", "Tunear en test:", "Overfitting the test.", "Sobreajustar el test.", [
          choice("a", "Is overfitting the test", "Es sobreajustar el test", true),
          choice("b", "Is required by most papers", "Lo exigen la mayoría de papers", false),
          choice("c", "Fixes underfitting automatically", "Arregla el subajuste solo", false),
        ]),
        mcq("q3", "Honest layout is:", "El diseño honesto es:", "Train / val / test.", "Train / val / test.", [
          choice("a", "Train / validation / sealed test", "Train / validación / test sellado", true),
          choice("b", "Test / test / test", "Test / test / test", false),
          choice("c", "One CSV forever", "Un CSV para siempre", false),
        ]),
        mcq("q4", "After burning test you should:", "Después de quemar test debes:", "New slice or honesty.", "Slice nuevo u honestidad.", [
          choice("a", "Report the best peek as unseen", "Reportar la mejor mirada como no vista", false),
          choice("b", "Hide the peeks in an appendix", "Esconder las miradas en un apéndice", false),
          choice("c", "Get a new sealed slice or admit you only have validation", "Conseguir un slice sellado nuevo o admitir que solo tienes validación", true),
        ]),
        mcq("q5", "Random k-fold on future-leaking time data:", "K-fold aleatorio en datos de tiempo que filtran futuro:", "Dishonest.", "Deshonesto.", [
          choice("a", "Is the gold standard for sales forecasts", "Es el estándar de oro en pronósticos de ventas", false),
          choice("b", "Can leak the future into training folds", "Puede filtrar el futuro a los folds de train", true),
          choice("c", "Removes the need for a label", "Quita la necesidad de etiqueta", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-train-03",
        title: L("Sealed test scored lab", "Laboratorio calificado de test sellado"),
        objectives: { en: ["Tune on validation", "Keep test sealed"], es: ["Tunear en validación", "Mantener test sellado"] },
        prompt: L("Score the items. In notes, describe how you will keep one slice sealed on your next project (40+).", "Califica. En notas, describe cómo mantendrás un slice sellado en tu próximo proyecto (40+)."),
        items: [
          mcq("q1", "Search knobs on:", "Buscar perillas en:", "", "", [
            choice("a", "Test", "Test", false),
            choice("b", "Validation", "Validación", true),
            choice("c", "Production only", "Solo producción", false),
          ]),
          mcq("q2", "12 peeks at test →", "12 miradas a test →", "", "", [
            choice("a", "Test burned", "Test quemado", true),
            choice("b", "Better science", "Mejor ciencia", false),
            choice("c", "Unsupervised bonus", "Bonus no supervisado", false),
          ]),
          mcq("q3", "Time-series CV should:", "La CV de series de tiempo debe:", "", "", [
            choice("a", "Shuffle all days", "Barajar todos los días", false),
            choice("b", "Ignore order", "Ignorar el orden", false),
            choice("c", "Respect time order", "Respetar el orden temporal", true),
          ]),
        ],
      }),
      reflect: L("How will you keep one slice sealed on your next project, and what would count as accidentally burning it?", "¿Cómo mantendrás un slice sellado en tu próximo proyecto, y qué contaría como quemarlo por accidente?"),
    }),
    ...extraTraining,
    exam({
      id: "train-exam-01",
      moduleId: "model-training",
      order: 7,
      title: L("Model Training module exam", "Examen del módulo de entrenamiento"),
      summary: L("Eight questions on split-then-fit, loss, overfit, and sealed tests.", "Ocho preguntas sobre partir-luego-ajustar, pérdida, sobreajuste y tests sellados."),
      check: [
        mcq("q1", "Overfitting looks like:", "El sobreajuste se ve así:", "", "", [
          choice("a", "Both scores low", "Ambos scores bajos", false),
          choice("b", "Train strong, test weak", "Train fuerte, test débil", true),
          choice("c", "Test stronger than train always", "Test siempre más fuerte que train", false),
        ]),
        mcq("q2", "Hold out test:", "Reserva test:", "", "", [
          choice("a", "After you like train", "Después de que te guste train", false),
          choice("b", "Before you fit", "Antes de ajustar", true),
          choice("c", "Never", "Nunca", false),
        ]),
        mcq("q3", "Both scores low:", "Ambos scores bajos:", "", "", [
          choice("a", "Underfit or weak features", "Subajuste o features débiles", true),
          choice("b", "Victory", "Victoria", false),
          choice("c", "Proof of RL", "Prueba de RL", false),
        ]),
        mcq("q4", "Loss measures:", "La pérdida mide:", "", "", [
          choice("a", "Brand love", "Amor de marca", false),
          choice("b", "Causal truth automatically", "Verdad causal en automático", false),
          choice("c", "Mismatch to labels on that data", "Desajuste con etiquetas en esos datos", true),
        ]),
        mcq("q5", "Zero train loss:", "Pérdida de train en cero:", "", "", [
          choice("a", "May be memorization", "Puede ser memorización", true),
          choice("b", "Guarantees production", "Garantiza producción", false),
          choice("c", "Removes ethics", "Elimina la ética", false),
        ]),
        mcq("q6", "Hyperparameters should be tuned on:", "Los hiperparámetros deben tunearse en:", "", "", [
          choice("a", "Test", "Test", false),
          choice("b", "Validation", "Validación", true),
          choice("c", "The CEO laptop", "La laptop del CEO", false),
        ]),
        mcq("q7", "Peeking test many times:", "Mirar test muchas veces:", "", "", [
          choice("a", "Burns it", "Lo quema", true),
          choice("b", "Cleans it", "Lo limpia", false),
          choice("c", "Is unsupervised", "Es no supervisado", false),
        ]),
        mcq("q8", "Time-series tuning should:", "El tuneo en series de tiempo debe:", "", "", [
          choice("a", "Shuffle freely", "Barajar libremente", false),
          choice("b", "Ignore dates", "Ignorar fechas", false),
          choice("c", "Respect time order", "Respetar el orden temporal", true),
        ]),
      ],
    }),
  ],
};

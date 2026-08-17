import { L, choice, mcq, simStep, teaching, exam, tfLab } from "./lib.mjs";
import { extraEval } from "./extra-ops.mjs";

export const evaluation = {
  id: "evaluation",
  navKey: "evaluation",
  kind: "standard",
  units: [
    teaching({
      id: "evaluation-01",
      moduleId: "evaluation",
      order: 1,
      minutes: 24,
      title: L("4.1 Evaluation is not one number", "4.1 La evaluación no es un solo número"),
      summary: L(
        "Accuracy can hide the error that hurts people. Read false positives and false negatives for the decision you are making.",
        "Accuracy puede esconder el error que lastima. Lee falsos positivos y falsos negativos para la decisión que estás tomando.",
      ),
      theory: L(
        "Evaluation asks: on examples the model did not train on, which mistakes did it make? A single score collapses that. False positive: you acted when you should not have. False negative: you missed something you should have caught. Which one costs more depends on the job, not the library. Majority classes inflate accuracy. If 95% of patients show up, a model that always says 'will show' looks accurate and still fails staffing. Name the four cells in plain language before you pick a metric.",
        "Evaluar pregunta: en ejemplos con los que no entrenó, ¿qué errores cometió? Un solo score aplasta eso. Falso positivo: actuaste cuando no debías. Falso negativo: fallaste algo que debías cazar. Cuál cuesta más depende del trabajo, no de la librería. Las clases mayoritarias inflan accuracy. Si el 95% asiste, un modelo que siempre dice «asistirá» se ve preciso y aun así falla la plantilla. Nombra las cuatro celdas en lenguaje claro antes de elegir métrica.",
      ),
      model: L(
        "Four cells: true positive, false positive, true negative, false negative. Name the human decision in each cell. Then pick a metric. If you cannot say who pays for a false positive, you are not ready to ship the number.",
        "Cuatro celdas: verdadero positivo, falso positivo, verdadero negativo, falso negativo. Nombra la decisión humana en cada celda. Luego elige métrica. Si no puedes decir quién paga un falso positivo, no estás listo para publicar el número.",
      ),
      example: L(
        "No-show flag almost always 'will show' looks accurate because most people show up. It still misses the people who do not. High accuracy, useless for staffing. Precision and recall exist so you can see that split instead of celebrating the easy majority.",
        "Una alerta de inasistencia que casi siempre dice «asistirá» se ve precisa porque la mayoría llega. Aún falla a quienes no llegan. Accuracy alto, inútil para plantilla. Precisión y recall existen para ver esa división en vez de celebrar la mayoría fácil.",
      ),
      sim: {
        desc: L("Read a tiny confusion matrix for a real decision.", "Lee una matriz de confusión mínima para una decisión real."),
        result: L("You evaluated the decision, not just a score.", "Evaluaste la decisión, no solo un score."),
        steps: [
          simStep("step-1", "Staffing no-shows: always predict 'will show'. Accuracy can be high while:", "Plantilla e inasistencias: siempre predecir «asistirá». Accuracy puede ser alto mientras:", "You miss the costly no-shows.", "Fallos las inasistencias costosas.", [
            choice("a", "You automatically catch every no-show", "Cazas automáticamente cada inasistencia", false),
            choice("b", "You miss almost all actual no-shows (false negatives)", "Fallos casi todas las inasistencias reales (falsos negativos)", true),
            choice("c", "The GPU overheats", "La GPU se sobrecalienta", false),
          ]),
          simStep("step-2", "False positive in a fraud freeze means:", "Falso positivo en un congelamiento por fraude significa:", "You froze a good customer.", "Congelaste a un buen cliente.", [
            choice("a", "You froze a legitimate customer", "Congelaste a un cliente legítimo", true),
            choice("b", "You missed a real fraud", "Se te escapó un fraude real", false),
            choice("c", "Train loss hit zero", "La pérdida de train llegó a cero", false),
          ]),
          simStep("step-3", "Before picking a metric you must:", "Antes de elegir una métrica debes:", "Name who pays for each error.", "Nombrar quién paga cada error.", [
            choice("a", "Buy a bigger model", "Comprar un modelo más grande", false),
            choice("b", "Average all metrics into one vanity score", "Promediar todas las métricas en un score vanidoso", false),
            choice("c", "Name who is hurt by FP vs FN in plain language", "Nombrar quién se lastima con FP vs FN en lenguaje claro", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "High accuracy can still be a bad evaluation when:", "Un accuracy alto aún puede ser mala evaluación cuando:", "Costly rare errors hide.", "Se esconden errores raros y costosos.", [
          choice("a", "The model uses more than three features", "El modelo usa más de tres features", false),
          choice("b", "The costly error is rare and the score hides it", "El error costoso es raro y el score lo esconde", true),
          choice("c", "The test set is smaller than train", "El test es más chico que train", false),
        ]),
        mcq("q2", "False negative means:", "Falso negativo significa:", "You missed a real positive.", "Fallaste un positivo real.", [
          choice("a", "You predicted positive and were wrong", "Predijiste positivo y estabas mal", false),
          choice("b", "You predicted negative and missed a real positive", "Predijiste negativo y fallaste un positivo real", true),
          choice("c", "The row was unlabeled", "La fila no tenía etiqueta", false),
        ]),
        mcq("q3", "False positive means:", "Falso positivo significa:", "You acted when you should not.", "Actuaste cuando no debías.", [
          choice("a", "You acted / predicted positive when you should not", "Actuaste / predijiste positivo cuando no debías", true),
          choice("b", "You missed the event", "Fallaste el evento", false),
          choice("c", "The split was random", "El split fue aleatorio", false),
        ]),
        mcq("q4", "Before choosing a metric:", "Antes de elegir métrica:", "Name the cells.", "Nombra las celdas.", [
          choice("a", "Name the four cells in plain language and who pays", "Nombra las cuatro celdas en claro y quién paga", true),
          choice("b", "Pick the one that looks biggest", "Elige la que se vea más grande", false),
          choice("c", "Always use accuracy", "Usa siempre accuracy", false),
        ]),
        mcq("q5", "A majority-class predictor can look accurate because:", "Un predictor de la clase mayoritaria puede verse preciso porque:", "Base rate.", "Tasa base.", [
          choice("a", "It discovered causal structure", "Descubrió estructura causal", false),
          choice("b", "Deep learning", "Deep learning", false),
          choice("c", "Most rows already have that label", "La mayoría de filas ya tienen esa etiqueta", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-eval-01",
        title: L("Confusion-matrix scored lab", "Laboratorio calificado de matriz de confusión"),
        objectives: { en: ["Name FP vs FN", "Refuse one-number theater"], es: ["Nombrar FP vs FN", "Rechazar teatro de un número"] },
        prompt: L("Score the items. In notes, pick a real decision and name which error costs more (40+).", "Califica. En notas, elige una decisión real y nombra qué error cuesta más (40+)."),
        items: [
          mcq("q1", "Always predicting the majority class inflates:", "Siempre predecir la clase mayoritaria infla:", "", "", [
            choice("a", "Causal validity", "Validez causal", false),
            choice("b", "Accuracy", "Accuracy", true),
            choice("c", "Contest rights", "Derechos de impugnación", false),
          ]),
          mcq("q2", "False positive in fraud freeze:", "Falso positivo al congelar por fraude:", "", "", [
            choice("a", "Hurt a good customer", "Lastima a un buen cliente", true),
            choice("b", "Missed fraud", "Fraude no visto", false),
            choice("c", "A GPU issue", "Un problema de GPU", false),
          ]),
          mcq("q3", "Start evaluation by:", "Empieza la evaluación:", "", "", [
            choice("a", "Picking the largest leaderboard number", "Eligiendo el número más grande del leaderboard", false),
            choice("b", "Deleting the test set", "Borrando el test", false),
            choice("c", "Naming the four cells and who pays", "Nombrando las cuatro celdas y quién paga", true),
          ]),
        ],
      }),
      reflect: L("For your next real decision, which mistake is worse — acting when you should not, or missing something you should catch — and why?", "En tu próxima decisión real, ¿qué error es peor — actuar cuando no debes, o fallar algo que debías cazar — y por qué?"),
    }),
    teaching({
      id: "eval-02",
      moduleId: "evaluation",
      order: 2,
      minutes: 22,
      title: L("4.2 Precision, recall, and threshold as policy", "4.2 Precisión, recall y umbral como política"),
      summary: L(
        "Precision: of the alarms you raised, how many were real. Recall: of the real events, how many you caught. The cutoff (threshold) is a policy choice — not a magic 0.5.",
        "Precisión: de las alarmas que lanzaste, cuántas eran reales. Recall: de los eventos reales, cuántos cazaste. El corte (umbral) es una elección de política — no un 0.5 mágico.",
      ),
      theory: L(
        "Precision asks: when we sounded the alarm, how often were we right? Recall asks: of the things that were really true, how many alarms did we raise? You usually cannot max both. Moving the threshold trades them. A lower threshold catches more (higher recall) and usually more false alarms (lower precision). That trade is who waits, who is delayed, who is searched, who is funded. 0.5 is not a moral law. It is a starting point that you must justify with costs.",
        "Precisión pregunta: cuando sonamos la alarma, ¿cuántas veces teníamos razón? Recall pregunta: de lo que sí era cierto, ¿cuántas alarmas levantamos? Casi nunca maximizas ambas. Mover el umbral las intercambia. Un umbral más bajo caza más (mayor recall) y suele traer más falsas alarmas (menor precisión). Ese intercambio es quién espera, a quién retrasan, a quién revisan, a quién financian. 0.5 no es una ley moral. Es un punto de partida que debes justificar con costos.",
      ),
      model: L(
        "Alarms vs events. Precision = alarms that were real / all alarms. Recall = events caught / all real events. Threshold slides the trade. Write the human cost of sliding it.",
        "Alarmas vs eventos. Precisión = alarmas reales / todas las alarmas. Recall = eventos cazados / todos los eventos reales. El umbral desliza el intercambio. Escribe el costo humano de deslizarlo.",
      ),
      example: L(
        "Cancer screen: missing a real cancer (low recall) can kill. Extra follow-up scans (lower precision) cost money and anxiety but may be the right trade. A spam filter that flags half your invoices (low precision) can freeze a business even if recall of true spam is high.",
        "Tamiz de cáncer: fallar un cáncer real (bajo recall) puede matar. Escaneos extra (menor precisión) cuestan dinero y ansiedad pero pueden ser el intercambio correcto. Un filtro de spam que marca la mitad de tus facturas (baja precisión) puede congelar un negocio aunque el recall del spam real sea alto.",
      ),
      sim: {
        desc: L("Treat threshold as policy, not a default.", "Trata el umbral como política, no como default."),
        result: L("You named the precision/recall trade in human terms.", "Nombraste el intercambio precisión/recall en términos humanos."),
        steps: [
          simStep("step-1", "Raising recall usually:", "Subir recall suele:", "More catches, more false alarms.", "Más cazas, más falsas alarmas.", [
            choice("a", "Requires a higher threshold always", "Requiere siempre un umbral más alto", false),
            choice("b", "Catches more real events and often more false alarms", "Caza más eventos reales y a menudo más falsas alarmas", true),
            choice("c", "Deletes the label", "Borra la etiqueta", false),
          ]),
          simStep("step-2", "0.5 threshold is:", "El umbral 0.5 es:", "A starting point.", "Un punto de partida.", [
            choice("a", "A starting point you must justify with costs", "Un punto de partida que debes justificar con costos", true),
            choice("b", "A moral law", "Una ley moral", false),
            choice("c", "Illegal to change", "Ilegal de cambiar", false),
          ]),
          simStep("step-3", "Precision is about:", "La precisión trata de:", "Alarms that were real.", "Alarmas que eran reales.", [
            choice("a", "All real events in the world", "Todos los eventos reales del mundo", false),
            choice("b", "Train loss only", "Solo pérdida de train", false),
            choice("c", "How often your alarms were actually true", "Qué tan seguido tus alarmas eran realmente ciertas", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Recall is:", "Recall es:", "Of real events, fraction caught.", "De los eventos reales, fracción cazada.", [
          choice("a", "Alarms that were true / all alarms", "Alarmas ciertas / todas las alarmas", false),
          choice("b", "Real events caught / all real events", "Eventos reales cazados / todos los eventos reales", true),
          choice("c", "Train accuracy", "Accuracy de train", false),
        ]),
        mcq("q2", "Precision is:", "Precisión es:", "Of alarms, fraction true.", "De las alarmas, fracción ciertas.", [
          choice("a", "Alarms that were true / all alarms", "Alarmas ciertas / todas las alarmas", true),
          choice("b", "All negatives correctly ignored", "Todos los negativos bien ignorados", false),
          choice("c", "GPU utilization", "Uso de GPU", false),
        ]),
        mcq("q3", "Lowering threshold typically:", "Bajar el umbral suele:", "More recall, less precision.", "Más recall, menos precisión.", [
          choice("a", "Raises recall and often lowers precision", "Sube recall y a menudo baja precisión", true),
          choice("b", "Always improves both", "Siempre mejora ambas", false),
          choice("c", "Deletes false positives magically", "Borra falsos positivos por magia", false),
        ]),
        mcq("q4", "Threshold selection is:", "Elegir umbral es:", "Policy.", "Política.", [
          choice("a", "A library default you must never touch", "Un default de librería que nunca debes tocar", false),
          choice("b", "Only for unsupervised models", "Solo para modelos no supervisados", false),
          choice("c", "A policy choice about who is delayed, searched, or funded", "Una elección de política sobre a quién retrasan, revisan o financian", true),
        ]),
        mcq("q5", "High recall spam filter with terrible precision can:", "Un filtro spam de alto recall y pésima precisión puede:", "Freeze real work.", "Congelar trabajo real.", [
          choice("a", "Freeze legitimate work with false alarms", "Congelar trabajo legítimo con falsas alarmas", true),
          choice("b", "Only help", "Solo ayudar", false),
          choice("c", "Prove the model is deep", "Probar que el modelo es profundo", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-eval-02",
        title: L("Threshold policy scored lab", "Laboratorio calificado de política de umbral"),
        objectives: { en: ["Define precision vs recall", "Treat 0.5 as unjustified until costs are named"], es: ["Definir precisión vs recall", "Tratar 0.5 como injustificado hasta nombrar costos"] },
        prompt: L("Score the items. In notes, say which way you would move threshold for a real alarm and who pays (40+).", "Califica. En notas, di hacia dónde moverías el umbral en una alarma real y quién paga (40+)."),
        items: [
          mcq("q1", "Recall =", "Recall =", "", "", [
            choice("a", "True alarms / all alarms", "Alarmas ciertas / todas las alarmas", false),
            choice("b", "Caught events / all real events", "Eventos cazados / todos los reales", true),
            choice("c", "Parameters updated", "Parámetros actualizados", false),
          ]),
          mcq("q2", "Precision =", "Precisión =", "", "", [
            choice("a", "True alarms / all alarms", "Alarmas ciertas / todas las alarmas", true),
            choice("b", "Caught events / all real events", "Eventos cazados / todos los reales", false),
            choice("c", "Epoch count", "Conteo de épocas", false),
          ]),
          mcq("q3", "0.5 is:", "0.5 es:", "", "", [
            choice("a", "Sacred", "Sagrado", false),
            choice("b", "Illegal to change", "Ilegal de cambiar", false),
            choice("c", "A starting point, not a law", "Un punto de partida, no una ley", true),
          ]),
        ],
      }),
      reflect: L("For a real alarm you know, which way would you move the threshold, and who pays for that move?", "En una alarma real que conozcas, ¿hacia dónde moverías el umbral y quién paga ese movimiento?"),
    }),
    teaching({
      id: "eval-03",
      moduleId: "evaluation",
      order: 3,
      minutes: 22,
      title: L("4.3 Imbalance and honest baselines", "4.3 Desbalance y baselines honestos"),
      summary: L(
        "Always beat a dumb baseline: majority class, last-period copy, simple rule. If you cannot, you did not earn the model.",
        "Siempre vence un baseline tonto: clase mayoritaria, copia del período previo, regla simple. Si no puedes, no te ganaste el modelo.",
      ),
      theory: L(
        "Class imbalance is normal. Fraud, failure, disease, churn — the interesting class is often rare. Accuracy then becomes a trap. The first comparator is a dummy: always predict the majority, or always predict last week's number. If your model cannot beat that dummy on the errors that matter, you have a science fair project, not a product. Report the dummy next to the model. Hide the dummy and you are performing.",
        "El desbalance de clases es normal. Fraude, falla, enfermedad, churn — la clase interesante suele ser rara. Entonces accuracy es una trampa. El primer comparador es un dummy: siempre predecir la mayoría, o siempre el número de la semana pasada. Si tu modelo no puede vencer ese dummy en los errores que importan, tienes un proyecto de feria, no un producto. Reporta el dummy junto al modelo. Esconde el dummy y estás actuando.",
      ),
      model: L(
        "Dummy first. Then model. If dummy wins on the costly error, stop celebrating. Change features, threshold, or the decision — not the press release.",
        "Dummy primero. Luego el modelo. Si el dummy gana en el error costoso, deja de celebrar. Cambia features, umbral o la decisión — no el comunicado.",
      ),
      example: L(
        "1% fraud. Majority dummy is 99% accurate. A model at 98.7% 'accuracy' lost to the dummy and still might catch more fraud — you would only know if you reported recall/precision against the dummy, not accuracy alone. Sales: a model that loses to 'same as last week' has not earned complexity.",
        "1% fraude. El dummy mayoritario es 99% accurate. Un modelo con 98.7% de «accuracy» perdió contra el dummy y aún podría cazar más fraude — solo lo sabrías si reportas recall/precisión contra el dummy, no accuracy solo. Ventas: un modelo que pierde contra «igual que la semana pasada» no se ganó la complejidad.",
      ),
      sim: {
        desc: L("Put the dummy on the table before the model.", "Pon el dummy sobre la mesa antes del modelo."),
        result: L("You refused to report a model without a baseline.", "Rechazaste reportar un modelo sin baseline."),
        steps: [
          simStep("step-1", "1% fraud. Majority dummy accuracy is about:", "1% fraude. Accuracy del dummy mayoritario es cerca de:", "99%.", "99%.", [
            choice("a", "1%", "1%", false),
            choice("b", "99%", "99%", true),
            choice("c", "50% always", "50% siempre", false),
          ]),
          simStep("step-2", "If the dummy beats you on the costly error, you should:", "Si el dummy te gana en el error costoso, debes:", "Stop celebrating.", "Dejar de celebrar.", [
            choice("a", "Stop celebrating and change features, threshold, or the decision", "Dejar de celebrar y cambiar features, umbral o la decisión", true),
            choice("b", "Ship for the roadmap", "Publicar por el roadmap", false),
            choice("c", "Hide the dummy", "Esconder el dummy", false),
          ]),
          simStep("step-3", "A weekly demand model must at least beat:", "Un modelo de demanda semanal debe al menos vencer:", "Last week copy.", "La copia de la semana pasada.", [
            choice("a", "A random number generator only", "Solo un generador aleatorio", false),
            choice("b", "The CEO’s horoscope", "El horóscopo del CEO", false),
            choice("c", "A last-period / naive seasonal copy", "Una copia del período previo / naive estacional", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "A majority dummy on a 99/1 problem scores about:", "Un dummy mayoritario en un problema 99/1 puntúa cerca de:", "99% accuracy.", "99% accuracy.", [
          choice("a", "50%", "50%", false),
          choice("b", "99% accuracy", "99% de accuracy", true),
          choice("c", "0%", "0%", false),
        ]),
        mcq("q2", "If you cannot beat a dummy on the costly error:", "Si no puedes vencer un dummy en el error costoso:", "You did not earn the model.", "No te ganaste el modelo.", [
          choice("a", "You did not earn the model yet", "Aún no te ganaste el modelo", true),
          choice("b", "You should still ship for optics", "Aún así publica por imagen", false),
          choice("c", "Switch to unsupervised immediately", "Pasa a no supervisado ya", false),
        ]),
        mcq("q3", "Always report:", "Siempre reporta:", "Dummy next to model.", "Dummy junto al modelo.", [
          choice("a", "Only the model’s vanity score", "Solo el score vanidoso del modelo", false),
          choice("b", "The dummy baseline next to the model", "El dummy baseline junto al modelo", true),
          choice("c", "GPU brand", "Marca de GPU", false),
        ]),
        mcq("q4", "Imbalance makes accuracy dangerous because:", "El desbalance hace peligroso el accuracy porque:", "Majority hides the rare miss.", "La mayoría esconde el fallo raro.", [
          choice("a", "Python cannot divide", "Python no puede dividir", false),
          choice("b", "Images cannot be labeled", "Las imágenes no se pueden etiquetar", false),
          choice("c", "The majority class inflates a single score while rare misses hide", "La clase mayoritaria infla un solo score y esconde fallos raros", true),
        ]),
        mcq("q5", "'Same as last week' is:", "«Igual que la semana pasada» es:", "A real baseline.", "Un baseline real.", [
          choice("a", "A real baseline for many forecasts", "Un baseline real para muchos pronósticos", true),
          choice("b", "Too dumb to mention", "Demasiado tonto para mencionarlo", false),
          choice("c", "Illegal in finance", "Ilegal en finanzas", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-eval-03",
        title: L("Baseline scored lab", "Laboratorio calificado de baseline"),
        objectives: { en: ["Name a dummy", "Refuse accuracy-only on rare events"], es: ["Nombrar un dummy", "Rechazar solo-accuracy en eventos raros"] },
        prompt: L("Score the items. In notes, name the dummy you will report next to your next model (40+).", "Califica. En notas, nombra el dummy que reportarás junto a tu próximo modelo (40+)."),
        items: [
          mcq("q1", "1% event, always predict negative → accuracy ~", "Evento 1%, siempre predecir negativo → accuracy ~", "", "", [
            choice("a", "1%", "1%", false),
            choice("b", "99%", "99%", true),
            choice("c", "50%", "50%", false),
          ]),
          mcq("q2", "Cannot beat dummy on costly error →", "No puedes vencer dummy en error costoso →", "", "", [
            choice("a", "Do not ship the celebration", "No publiques la celebración", true),
            choice("b", "Ship anyway", "Publica igual", false),
            choice("c", "Delete labels", "Borra etiquetas", false),
          ]),
          mcq("q3", "Forecast dummy often is:", "El dummy de pronóstico suele ser:", "", "", [
            choice("a", "A random forest with 500 trees", "Un random forest de 500 árboles", false),
            choice("b", "BERT", "BERT", false),
            choice("c", "Last period / naive seasonal copy", "Período previo / copia naive estacional", true),
          ]),
        ],
      }),
      reflect: L("What dummy will you report next to your next model, and what happens if the dummy wins?", "¿Qué dummy reportarás junto a tu próximo modelo, y qué pasa si el dummy gana?"),
    }),
    ...extraEval,
    exam({
      id: "eval-exam-01",
      moduleId: "evaluation",
      order: 8,
      title: L("Evaluation module exam", "Examen del módulo de evaluación"),
      summary: L("Twelve questions on cells, arithmetic, ROC, calibration, F1, baselines.", "Doce preguntas sobre celdas, aritmética, ROC, calibración, F1 y baselines."),
      check: [
        mcq("q1", "False negative =", "Falso negativo =", "", "", [
          choice("a", "Alarm when nothing happened", "Alarma cuando no pasó nada", false),
          choice("b", "Missed a real event", "Fallaste un evento real", true),
          choice("c", "A GPU warning", "Un aviso de GPU", false),
        ]),
        mcq("q2", "False positive =", "Falso positivo =", "", "", [
          choice("a", "Acted / alarmed when you should not", "Actuaste / alarmaste cuando no debías", true),
          choice("b", "Missed the event", "Fallaste el evento", false),
          choice("c", "Unlabeled row", "Fila sin etiqueta", false),
        ]),
        mcq("q3", "Accuracy on a 95% majority can hide:", "Accuracy en una mayoría de 95% puede esconder:", "", "", [
          choice("a", "Costly rare misses", "Fallos raros y costosos", true),
          choice("b", "Python versions", "Versiones de Python", false),
          choice("c", "Disk space", "Espacio en disco", false),
        ]),
        mcq("q4", "Recall =", "Recall =", "", "", [
          choice("a", "True alarms / all alarms", "Alarmas ciertas / todas las alarmas", false),
          choice("b", "Caught / all real events", "Cazados / todos los eventos reales", true),
          choice("c", "Parameters", "Parámetros", false),
        ]),
        mcq("q5", "Precision =", "Precisión =", "", "", [
          choice("a", "True alarms / all alarms", "Alarmas ciertas / todas las alarmas", true),
          choice("b", "Caught / all real events", "Cazados / todos los eventos reales", false),
          choice("c", "Epochs", "Épocas", false),
        ]),
        mcq("q6", "Threshold is:", "El umbral es:", "", "", [
          choice("a", "Sacred 0.5", "0.5 sagrado", false),
          choice("b", "A policy knob", "Una perilla de política", true),
          choice("c", "Only for RL", "Solo para RL", false),
        ]),
        mcq("q7", "Majority dummy on 1% fraud ≈", "Dummy mayoritario en 1% fraude ≈", "", "", [
          choice("a", "99% accuracy", "99% accuracy", true),
          choice("b", "1% accuracy", "1% accuracy", false),
          choice("c", "50%", "50%", false),
        ]),
        mcq("q8", "If dummy wins on the costly error:", "Si el dummy gana en el error costoso:", "", "", [
          choice("a", "Ship the model", "Publica el modelo", false),
          choice("b", "Hide the dummy", "Esconde el dummy", false),
          choice("c", "You have not earned the model", "No te has ganado el modelo", true),
        ]),
        mcq("q9", "TP=8, FP=12. Precision?", "TP=8, FP=12. ¿Precisión?", "", "", [
          choice("a", "0.40", "0.40", true),
          choice("b", "0.80", "0.80", false),
          choice("c", "0.86", "0.86", false),
        ]),
        mcq("q10", "ROC x-axis is:", "El eje x de ROC es:", "", "", [
          choice("a", "Accuracy", "Accuracy", false),
          choice("b", "False positive rate", "Tasa de falsos positivos", true),
          choice("c", "Learning rate", "Learning rate", false),
        ]),
        mcq("q11", "100 people scored ~0.7, 40 events. The 0.7 is:", "100 personas con score ~0.7, 40 eventos. El 0.7 está:", "", "", [
          choice("a", "Calibrated", "Calibrado", false),
          choice("b", "Overconfident", "Con exceso de confianza", true),
          choice("c", "A legal guarantee", "Una garantía legal", false),
        ]),
        mcq("q12", "F1 went up, costly misses went up. You:", "F1 subió, los misses caros subieron. Tú:", "", "", [
          choice("a", "Succeeded", "Tuviste éxito", false),
          choice("b", "Optimized the wrong number", "Optimizaste el número equivocado", true),
          choice("c", "Proved calibration", "Probaste calibración", false),
        ]),
      ],
    }),
  ],
};

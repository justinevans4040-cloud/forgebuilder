import { L, choice, mcq, exam } from "./lib.mjs";

export const certification = {
  id: "certification",
  navKey: "certification",
  kind: "certification",
  units: [
    exam({
      id: "cert-exam-01",
      moduleId: "certification",
      order: 1,
      minutes: 45,
      role: "certification",
      title: L("AI / ML certification exam", "Examen de certificación AI / ML"),
      summary: L(
        "Twenty-four transfer scenarios. 85% to pass. Locked until every teaching lesson is Mastered and every module exam is passed. Pass this capstone to earn a completion record on this device.",
        "Veinticuatro escenarios de transferencia. 85% para aprobar. Bloqueado hasta que cada lección de enseñanza esté en Mastered y cada examen de módulo esté aprobado. Aprueba este capstone para ganar un registro de finalización en este dispositivo.",
      ),
      check: [
        mcq("q1", "A clinic wants 'AI' for no-shows but cannot say what a wrong flag costs. You:", "Una clínica quiere «IA» para inasistencias pero no puede decir qué cuesta un flag incorrecto. Tú:", "No problem card, no train.", "Sin tarjeta de problema, no entrenes.", [
          choice("a", "Train a deep net anyway", "Entrenar una red profunda igual", false),
          choice("b", "Refuse until they name decision, allowed inputs, and wrong-answer cost", "Rechazar hasta que nombren decisión, entradas permitidas y costo del error", true),
          choice("c", "Use unsupervised clustering on names", "Usar clustering no supervisado de nombres", false),
        ]),
        mcq("q2", "You have chargeback labels for fraud. Type?", "Tienes etiquetas de chargeback para fraude. ¿Tipo?", "Supervised.", "Supervisado.", [
          choice("a", "RL because money moves over time", "RL porque el dinero se mueve en el tiempo", false),
          choice("b", "Unsupervised only", "Solo no supervisado", false),
          choice("c", "Supervised — a labeled target exists", "Supervisado — existe un objetivo etiquetado", true),
        ]),
        mcq("q3", "Password policy is 'length ≥ 12'. Use ML?", "La política de contraseñas es «largo ≥ 12». ¿Usar ML?", "Keep the rule.", "Quedarte con la regla.", [
          choice("a", "Keep the explicit rule", "Quedarte con la regla explícita", true),
          choice("b", "Replace it with a transformer", "Reemplazarla con un transformer", false),
          choice("c", "RL agent for typing", "Agente RL para teclear", false),
        ]),
        mcq("q4", "At origination you include days_past_due measured 90 days later. That column is:", "Al originar incluyes days_past_due medido 90 días después. Esa columna es:", "Leakage.", "Fuga.", [
          choice("a", "A great feature", "Una gran característica", false),
          choice("b", "The label", "La etiqueta", false),
          choice("c", "Leakage", "Fuga", true),
        ]),
        mcq("q5", "10 visits per patient; you randomly split visits. Risk?", "10 visitas por paciente; partes visitas al azar. ¿Riesgo?", "Same patient both sides.", "El mismo paciente en ambos lados.", [
          choice("a", "Same patient leaks into train and test", "El mismo paciente se filtra a train y test", true),
          choice("b", "None if n is large", "Ninguno si n es grande", false),
          choice("c", "Only a GPU issue", "Solo un tema de GPU", false),
        ]),
        mcq("q6", "You impute medians on the full CSV then split. You:", "Imputas medianas en el CSV completo y luego partes. Tú:", "Leaked test into train.", "Filtraste test a train.", [
          choice("a", "Followed best practice", "Seguiste la mejor práctica", false),
          choice("b", "Leaked test information into train", "Filtraste información de test a train", true),
          choice("c", "Removed the need for labels", "Quitaste la necesidad de etiquetas", false),
        ]),
        mcq("q7", "Train 0.98 / test 0.60 after a random forest. Call it:", "Train 0.98 / test 0.60 tras un random forest. Llámalo:", "Overfit.", "Sobreajuste.", [
          choice("a", "General intelligence", "Inteligencia general", false),
          choice("b", "Underfit", "Subajuste", false),
          choice("c", "Overfit / memorization", "Sobreajuste / memorización", true),
        ]),
        mcq("q8", "You tried 30 depths on the test hospital until AUC peaked. That test is:", "Probaste 30 profundidades en el hospital de test hasta que el AUC hizo pico. Ese test está:", "Burned.", "Quemado.", [
          choice("a", "Burned", "Quemado", true),
          choice("b", "Still sealed", "Sigue sellado", false),
          choice("c", "More scientific", "Más científico", false),
        ]),
        mcq("q9", "95% show-up rate; model always says 'will show'. Accuracy is high because:", "95% de asistencia; el modelo siempre dice «asistirá». Accuracy alto porque:", "Majority dummy.", "Dummy mayoritario.", [
          choice("a", "It learned travel physics", "Aprendió física del viaje", false),
          choice("b", "The majority class inflates a single score", "La clase mayoritaria infla un solo score", true),
          choice("c", "Recall of no-shows is automatically high", "El recall de inasistencias es alto en automático", false),
        ]),
        mcq("q10", "You care about catching rare fraud. Threshold work is:", "Te importa cazar fraude raro. El trabajo de umbral es:", "Policy.", "Política.", [
          choice("a", "A sacred 0.5", "Un 0.5 sagrado", false),
          choice("b", "Illegal to change", "Ilegal de cambiar", false),
          choice("c", "A policy trade between recall and false alarms", "Un intercambio de política entre recall y falsas alarmas", true),
        ]),
        mcq("q11", "1% fraud dummy accuracy is about:", "Accuracy del dummy con 1% fraude es cerca de:", "99%.", "99%.", [
          choice("a", "99%", "99%", true),
          choice("b", "1%", "1%", false),
          choice("c", "50%", "50%", false),
        ]),
        mcq("q12", "A deeper net on 150 labeled x-rays without a sealed external hospital check most likely:", "Una red más profunda en 150 rayos X etiquetados sin check externo sellado de hospital probablemente:", "Memorizes.", "Memoriza.", [
          choice("a", "Understands anatomy", "Entiende anatomía", false),
          choice("b", "Memorizes the 150", "Memoriza los 150", true),
          choice("c", "Is automatically clinically valid", "Es válido clínicamente en automático", false),
        ]),
        mcq("q13", "An ImageNet embedding used for parole with no local labeled check is:", "Un embedding de ImageNet usado para libertad condicional sin check etiquetado local es:", "Refuse.", "Rechazar.", [
          choice("a", "Fine transfer", "Transferencia válida", false),
          choice("b", "Required SOTA", "SOTA obligatorio", false),
          choice("c", "A mismatched high-stakes transfer you should refuse", "Una transferencia de alto riesgo desajustada que debes rechazar", true),
        ]),
        mcq("q14", "June scam patterns vs a winter fraud model, train loss unchanged. This is:", "Patrones de estafa de junio vs modelo de fraude de invierno, pérdida de train igual. Esto es:", "Drift / ops.", "Drift / ops.", [
          choice("a", "Proof the notebook is still right", "Prueba de que el notebook sigue bien", false),
          choice("b", "Drift / operations — the world moved", "Drift / operaciones — el mundo se movió", true),
          choice("c", "A Python vs R issue", "Un tema de Python vs R", false),
        ]),
        mcq("q15", "Nobody is on-call and nobody can disable the model. You shipped:", "Nadie de guardia y nadie puede desactivar el modelo. Publicaste:", "A dare.", "Un desafío.", [
          choice("a", "A dare, not a system", "Un desafío, no un sistema", true),
          choice("b", "Autonomous excellence", "Excelencia autónoma", false),
          choice("c", "Complete compliance", "Compliance completo", false),
        ]),
        mcq("q16", "A hiring model swaps postcode for highly correlated commute time and shows a pretty fairness score on old biased promotions. You:", "Un modelo de contratación cambia CP por tiempo de commute muy correlacionado y muestra un score de equidad bonito sobre ascensos sesgados viejos. Tú:", "Theater.", "Teatro.", [
          choice("a", "Celebrate fairness complete", "Celebrar equidad completa", false),
          choice("b", "Ship because the slide is green", "Publicar porque la slide está verde", false),
          choice("c", "Call it fairness theater: proxy swap + rotten label metric", "Llamarlo teatro de equidad: swap de proxy + métrica con etiqueta podrida", true),
        ]),
        mcq("q17", "Intercept 10, weight 4, feature 3. Linear prediction?", "Intercepto 10, peso 4, característica 3. ¿Predicción lineal?", "10+12=22.", "10+12=22.", [
          choice("a", "22", "22", true),
          choice("b", "7", "7", false),
          choice("c", "40", "40", false),
        ]),
        mcq("q18", "Guess 5, truth 8. Squared error?", "Conjetura 5, verdad 8. ¿Error al cuadrado?", "9.", "9.", [
          choice("a", "3", "3", false),
          choice("b", "9", "9", true),
          choice("c", "13", "13", false),
        ]),
        mcq("q19", "An LLM’s usual training job is:", "El trabajo usual de entrenamiento de un LLM es:", "Next token.", "Siguiente token.", [
          choice("a", "Prove legal claims", "Probar reclamos legales", false),
          choice("b", "Guess the next token", "Adivinar el siguiente token", true),
          choice("c", "Guarantee warehouse counts", "Garantizar conteos de almacén", false),
        ]),
        mcq("q20", "Group A 80% selected, group B 40% selected. Ratio B/A?", "Grupo A 80% seleccionado, B 40%. ¿Razón B/A?", "0.5.", "0.5.", [
          choice("a", "0.50", "0.50", true),
          choice("b", "2.00", "2.00", false),
          choice("c", "0.80", "0.80", false),
        ]),
        mcq("q21", "TP=8, FP=12, FN=2. Recall?", "TP=8, FP=12, FN=2. ¿Recall?", "8/10=0.80.", "8/10=0.80.", [
          choice("a", "0.40", "0.40", false),
          choice("b", "0.80", "0.80", true),
          choice("c", "0.86", "0.86", false),
        ]),
        mcq("q22", "1,000 people, 1% event, 9 true flags + 99 false. P(real|flag) ≈", "1.000 personas, evento 1%, 9 flags ciertos + 99 falsos. P(real|flag) ≈", "8%.", "8%.", [
          choice("a", "About 8%", "Cerca del 8%", true),
          choice("b", "90%", "90%", false),
          choice("c", "99%", "99%", false),
        ]),
        mcq("q23", "Train used log(amount), serve sends raw cents. This is:", "Train usó log(monto), serve manda centavos crudos. Esto es:", "Skew.", "Sesgo.", [
          choice("a", "Concept drift", "Drift de concepto", false),
          choice("b", "Train/serve skew", "Sesgo train/serve", true),
          choice("c", "A fairness win", "Un win de equidad", false),
        ]),
        mcq("q24", "100 people scored ~0.7, 40 events. The printed 70% is:", "100 personas con score ~0.7, 40 eventos. El 70% impreso está:", "Overconfident.", "Exceso de confianza.", [
          choice("a", "Calibrated", "Calibrado", false),
          choice("b", "Overconfident", "Con exceso de confianza", true),
          choice("c", "A legal guarantee", "Una garantía legal", false),
        ]),
      ],
    }),
  ],
};

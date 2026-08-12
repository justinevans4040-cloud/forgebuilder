import { L, choice, mcq, simStep, teaching, exam, tfLab } from "./lib.mjs";
import { extraMlops } from "./extra-ops.mjs";

export const mlops = {
  id: "mlops",
  navKey: "mlops",
  kind: "standard",
  units: [
    teaching({
      id: "mlops-01",
      moduleId: "mlops",
      order: 1,
      minutes: 22,
      title: L("6.1 After it ships", "6.1 Después de publicar"),
      summary: L(
        "A model in production is an owned system. Data changes, people change, and yesterday’s fit can quietly go wrong. Drift is not a training bug.",
        "Un modelo en producción es un sistema con dueño. Los datos cambian, la gente cambia, y el ajuste de ayer puede fallar en silencio. El drift no es un bug de entrenamiento.",
      ),
      theory: L(
        "MLOps is the work after the notebook: who runs the model, how you know it still matches reality, and what you do when it does not. Drift is when the world moves and the fit does not. That is not a training-script bug. It is operations. A monitor that only watches train loss is watching the wrong room. If any owner is 'nobody', it will fail in silence.",
        "MLOps es el trabajo después del notebook: quién opera el modelo, cómo sabes que aún calza con la realidad y qué haces cuando no. Drift es cuando el mundo se mueve y el ajuste no. No es un bug del script de train. Es operaciones. Un monitor que solo mira la pérdida de train mira el cuarto equivocado. Si algún dueño es «nadie», fallará en silencio.",
      ),
      model: L(
        "Three owners: data, model, decision. Name them. Name one drift signal that is not train loss. Name who can pull the plug.",
        "Tres dueños: datos, modelo, decisión. Nómbralos. Nombra una señal de drift que no sea pérdida de train. Nombra quién puede tirar del enchufe.",
      ),
      example: L(
        "A fraud model trained last winter starts missing new scam patterns in June. Notebook accuracy is unchanged because you are not scoring June. Production volume shifted. The fix is detection and a retraining loop with an owner, not a bigger net in the original file.",
        "Un modelo de fraude entrenado el invierno pasado empieza a fallar nuevos patrones de estafa en junio. El accuracy del notebook no cambia porque no estás puntuando junio. El volumen de producción se movió. La solución es detección y un loop de reentrenamiento con dueño, no una red más grande en el archivo original.",
      ),
      sim: {
        desc: L("Walk a shipped model when the world moves.", "Camina un modelo publicado cuando el mundo se mueve."),
        result: L("You treated the model as an owned system.", "Trataste el modelo como un sistema con dueño."),
        steps: [
          simStep("step-1", "After ship, the model must have:", "Después de publicar, el modelo debe tener:", "An owner.", "Un dueño.", [
            choice("a", "Only a slide deck", "Solo un deck de slides", false),
            choice("b", "A named owner for data, model, and decision", "Dueños nombrados para datos, modelo y decisión", true),
            choice("c", "Infinite uptime with nobody on call", "Uptime infinito sin nadie de guardia", false),
          ]),
          simStep("step-2", "Drift is mainly:", "El drift es principalmente:", "World moved.", "El mundo se movió.", [
            choice("a", "A bug in the original training script", "Un bug en el script original de train", false),
            choice("b", "Using Python instead of R", "Usar Python en vez de R", false),
            choice("c", "The world changing so yesterday’s fit no longer matches reality", "El mundo cambiando de modo que el ajuste de ayer ya no calza", true),
          ]),
          simStep("step-3", "Watching only train loss in production:", "Mirar solo la pérdida de train en producción:", "Wrong room.", "Cuarto equivocado.", [
            choice("a", "Watches the wrong room", "Mira el cuarto equivocado", true),
            choice("b", "Is complete MLOps", "Es MLOps completo", false),
            choice("c", "Detects June fraud automatically", "Detecta fraude de junio en automático", false),
          ]),
        ],
      },
      check: [
        mcq("q1", "Drift is mainly:", "El drift es principalmente:", "World moved.", "El mundo se movió.", [
          choice("a", "A bug in the original training script", "Un bug en el script original de train", false),
          choice("b", "The world changing so yesterday’s fit no longer matches reality", "El mundo cambiando de modo que el ajuste de ayer ya no calza", true),
          choice("c", "Using Python instead of R", "Usar Python en vez de R", false),
        ]),
        mcq("q2", "MLOps starts:", "MLOps empieza:", "After the notebook.", "Después del notebook.", [
          choice("a", "After the notebook, with owners and monitors", "Después del notebook, con dueños y monitores", true),
          choice("b", "Only during hyperparameter search", "Solo durante la búsqueda de hiperparámetros", false),
          choice("c", "When the logo is approved", "Cuando se aprueba el logo", false),
        ]),
        mcq("q3", "If an owner is 'nobody':", "Si un dueño es «nadie»:", "Silent failure.", "Fallo silencioso.", [
          choice("a", "The system is extra reliable", "El sistema es extra confiable", false),
          choice("b", "Legal has signed off automatically", "Legal ya firmó en automático", false),
          choice("c", "It will fail in silence", "Fallará en silencio", true),
        ]),
        mcq("q4", "Train-loss-only monitors:", "Monitores solo de pérdida de train:", "Wrong room.", "Cuarto equivocado.", [
          choice("a", "Watch the wrong room for production drift", "Miran el cuarto equivocado para drift de producción", true),
          choice("b", "Are sufficient", "Son suficientes", false),
          choice("c", "Replace owners", "Reemplazan dueños", false),
        ]),
        mcq("q5", "New June fraud patterns with a winter model:", "Nuevos patrones de fraude en junio con un modelo de invierno:", "Ops problem.", "Problema de ops.", [
          choice("a", "Are fixed by a prettier notebook theme", "Se arreglan con un tema más bonito del notebook", false),
          choice("b", "Are an operations/detection/retrain problem with an owner", "Son un problema de operaciones/detección/retrain con dueño", true),
          choice("c", "Cannot happen", "No pueden pasar", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-mlops-01",
        title: L("Owners and drift scored lab", "Laboratorio calificado de dueños y drift"),
        objectives: { en: ["Name owners", "Spot drift that is not train loss"], es: ["Nombrar dueños", "Detectar drift que no es pérdida de train"] },
        prompt: L("Score the items. In notes, name the owner after ship and one drift signal that is not train loss (40+).", "Califica. En notas, nombra al dueño después de publicar y una señal de drift que no sea pérdida de train (40+)."),
        items: [
          mcq("q1", "After ship you need:", "Después de publicar necesitas:", "", "", [
            choice("a", "Nobody on call", "Nadie de guardia", false),
            choice("b", "Named owners", "Dueños nombrados", true),
            choice("c", "Only a GIF", "Solo un GIF", false),
          ]),
          mcq("q2", "Drift ≠", "Drift ≠", "", "", [
            choice("a", "A training-script typo by definition", "Un typo del script de train por definición", true),
            choice("b", "The world moving", "El mundo moviéndose", false),
            choice("c", "An ops issue", "Un tema de ops", false),
          ]),
          mcq("q3", "Train-loss monitor in prod:", "Monitor de pérdida de train en prod:", "", "", [
            choice("a", "Complete", "Completo", false),
            choice("b", "Best possible", "Lo mejor posible", false),
            choice("c", "Wrong room", "Cuarto equivocado", true),
          ]),
        ],
      }),
      reflect: L("Who owns your next model after it ships, and what signal would tell you the world moved?", "¿Quién es dueño de tu próximo modelo después de publicarlo, y qué señal te diría que el mundo se movió?"),
    }),
    teaching({
      id: "mlops-02",
      moduleId: "mlops",
      order: 2,
      minutes: 22,
      title: L("6.2 Monitor the room that matters", "6.2 Monitorea el cuarto que importa"),
      summary: L(
        "Watch input shift, decision volume, and outcome rates — not just train loss. Alerts need humans attached.",
        "Mira el corrimiento de entradas, el volumen de decisiones y las tasas de resultado — no solo la pérdida de train. Las alertas necesitan humanos.",
      ),
      theory: L(
        "Useful monitors look like production: are today’s inputs unlike train? Did decision volume spike or die? Did the outcome rate (default, no-show, fraud catch, click) move? Those are drift candidates. Logging predictions without joining outcomes is a museum, not a monitor. An alert that pages nobody is decoration. Define thresholds with the decision owner, not only the data scientist.",
        "Los monitores útiles se parecen a producción: ¿las entradas de hoy no parecen a train? ¿El volumen de decisiones se disparó o murió? ¿Se movió la tasa de resultado (impago, inasistencia, captura de fraude, click)? Esos son candidatos a drift. Loguear predicciones sin unir resultados es un museo, no un monitor. Una alerta que no pagina a nadie es decoración. Define umbrales con el dueño de la decisión, no solo con la persona de datos.",
      ),
      model: L(
        "Inputs / volume / outcomes / human on-call. If any box is empty, you are not monitoring.",
        "Entradas / volumen / resultados / humano de guardia. Si alguna caja está vacía, no estás monitoreando.",
      ),
      example: L(
        "A hiring screen’s score distribution shifts after a new job board dump — input shift. Offers sent per week crash — volume. Offer-accept rate collapses — outcome. Train loss on last quarter’s file stays flat. Only the first three tell you to stop.",
        "La distribución de scores de un tamiz de contratación se mueve tras un dump de un job board nuevo — corrimiento de entradas. Las ofertas semanales se caen — volumen. La tasa de aceptación se derrumba — resultado. La pérdida de train del archivo del trimestre pasado sigue plana. Solo las primeras tres te dicen que pares.",
      ),
      sim: {
        desc: L("Pick monitors that see production, not the notebook.", "Elige monitores que vean producción, no el notebook."),
        result: L("You attached alerts to humans and outcomes.", "Pegaste alertas a humanos y a resultados."),
        steps: [
          simStep("step-1", "Best production signal among these:", "La mejor señal de producción entre estas:", "Outcomes / inputs / volume.", "Resultados / entradas / volumen.", [
            choice("a", "Yesterday’s train loss on the old file", "La pérdida de train de ayer en el archivo viejo", false),
            choice("b", "Today’s input shift + outcome rate", "El corrimiento de entradas de hoy + tasa de resultado", true),
            choice("c", "Number of stars on the repo", "Estrellas del repo", false),
          ]),
          simStep("step-2", "Predictions logged with no outcomes joined:", "Predicciones logueadas sin unir resultados:", "Museum.", "Museo.", [
            choice("a", "A museum, not a monitor", "Un museo, no un monitor", true),
            choice("b", "Complete MLOps", "MLOps completo", false),
            choice("c", "Automatic retraining fuel", "Combustible automático de retrain", false),
          ]),
          simStep("step-3", "An alert with no on-call human is:", "Una alerta sin humano de guardia es:", "Decoration.", "Decoración.", [
            choice("a", "Fine", "Bien", false),
            choice("b", "A legal shield", "Un escudo legal", false),
            choice("c", "Decoration", "Decoración", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Production monitors should include:", "Los monitores de producción deben incluir:", "Inputs, volume, outcomes.", "Entradas, volumen, resultados.", [
          choice("a", "Only train loss", "Solo pérdida de train", false),
          choice("b", "Input shift, decision volume, and outcomes", "Corrimiento de entradas, volumen de decisiones y resultados", true),
          choice("c", "Only the CEO Slack mood", "Solo el humor del CEO en Slack", false),
        ]),
        mcq("q2", "Logs without outcomes are:", "Logs sin resultados son:", "Incomplete.", "Incompletos.", [
          choice("a", "A museum, not a full monitor", "Un museo, no un monitor completo", true),
          choice("b", "Sufficient forever", "Suficientes para siempre", false),
          choice("c", "Better than labels", "Mejores que etiquetas", false),
        ]),
        mcq("q3", "Alert thresholds should be set with:", "Los umbrales de alerta deben fijarse con:", "Decision owner.", "Dueño de la decisión.", [
          choice("a", "The intern only", "Solo el intern", false),
          choice("b", "A random number generator", "Un generador aleatorio", false),
          choice("c", "The decision owner, not only the model builder", "El dueño de la decisión, no solo quien armó el modelo", true),
        ]),
        mcq("q4", "No on-call for model alerts means:", "Sin guardia para alertas del modelo significa:", "Nobody will act.", "Nadie actuará.", [
          choice("a", "Nobody reliable will act", "Nadie confiable actuará", true),
          choice("b", "The model pages itself", "El modelo se pagina solo", false),
          choice("c", "Drift cannot happen", "El drift no puede pasar", false),
        ]),
        mcq("q5", "Score distribution shift after a new data dump is:", "Un corrimiento de la distribución de scores tras un dump nuevo es:", "Input shift.", "Corrimiento de entradas.", [
          choice("a", "Proof the model is deeper", "Prueba de que el modelo es más profundo", false),
          choice("b", "An input-shift signal worth investigating", "Una señal de corrimiento de entradas que vale investigar", true),
          choice("c", "Always harmless", "Siempre inofensivo", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-mlops-02",
        title: L("Monitoring scored lab", "Laboratorio calificado de monitoreo"),
        objectives: { en: ["Choose production signals", "Attach humans to alerts"], es: ["Elegir señales de producción", "Pegar humanos a las alertas"] },
        prompt: L("Score the items. In notes, list one input, one volume, and one outcome monitor for a real system (40+).", "Califica. En notas, lista un monitor de entrada, uno de volumen y uno de resultado para un sistema real (40+)."),
        items: [
          mcq("q1", "Watch in prod:", "Mirar en prod:", "", "", [
            choice("a", "Only train loss", "Solo pérdida de train", false),
            choice("b", "Inputs, volume, outcomes", "Entradas, volumen, resultados", true),
            choice("c", "Only README badges", "Solo badges del README", false),
          ]),
          mcq("q2", "Predictions without outcomes:", "Predicciones sin resultados:", "", "", [
            choice("a", "Incomplete monitoring", "Monitoreo incompleto", true),
            choice("b", "Done", "Listo", false),
            choice("c", "Better than checks", "Mejor que checks", false),
          ]),
          mcq("q3", "Alerts need:", "Las alertas necesitan:", "", "", [
            choice("a", "A nicer color", "Un color más lindo", false),
            choice("b", "To be hidden from ops", "Esconderse de ops", false),
            choice("c", "A human on-call", "Un humano de guardia", true),
          ]),
        ],
      }),
      reflect: L("Name one input monitor, one volume monitor, and one outcome monitor for a system you know — and who is paged.", "Nombra un monitor de entradas, uno de volumen y uno de resultado de un sistema que conozcas — y a quién se pagina."),
    }),
    teaching({
      id: "mlops-03",
      moduleId: "mlops",
      order: 3,
      minutes: 22,
      title: L("6.3 Retrain, rollback, pull the plug", "6.3 Reentrenar, revertir, tirar del enchufe"),
      summary: L(
        "A retrain loop without rollback is a trap. Someone must have authority to disable the model and revert to a rule.",
        "Un loop de retrain sin rollback es una trampa. Alguien debe tener autoridad para apagar el modelo y volver a una regla.",
      ),
      theory: L(
        "Retraining on a schedule can help if new labeled outcomes exist and the split stays honest. Retraining on garbage labels or leaked columns just refreshes the failure. Rollback means you can restore the last known-good model or a documented rule in minutes, not a quarter. Pull-the-plug authority must sit with a named role before the incident, not in a group chat during the incident. If legal/ops cannot stop the model, you did not ship a system — you shipped a dare.",
        "Reentrenar con calendario puede ayudar si hay resultados etiquetados nuevos y el split sigue honesto. Reentrenar con etiquetas basura o columnas filtradas solo refresca el fallo. Rollback significa restaurar el último modelo bueno o una regla documentada en minutos, no en un trimestre. La autoridad de tirar del enchufe debe estar en un rol nombrado antes del incidente, no en un chat durante el incidente. Si legal/ops no pueden parar el modelo, no publicaste un sistema — publicaste un desafío.",
      ),
      model: L(
        "Retrain only on honest new labels. Keep last-good + rule. Name who can disable. Practice the rollback once.",
        "Reentrenar solo con etiquetas nuevas honestas. Guarda last-good + regla. Nombra quién puede desactivar. Practica el rollback una vez.",
      ),
      example: L(
        "Chatbot starts giving medical dosage advice after a silent prompt change. The on-call disables the tool in nine minutes and reverts to a scripted disclaimer flow. That is ops. A team that must file a ticket to a vendor for three days is not ready.",
        "Un chatbot empieza a dar dosis médicas tras un cambio silencioso de prompt. La guardia desactiva la herramienta en nueve minutos y vuelve a un flujo de descargo escrito. Eso es ops. Un equipo que debe abrir ticket a un vendor por tres días no está listo.",
      ),
      sim: {
        desc: L("Demand rollback and plug-pull authority before celebrating retrain.", "Exige rollback y autoridad de enchufe antes de celebrar el retrain."),
        result: L("You refused a retrain loop that cannot revert.", "Rechazaste un loop de retrain que no puede revertir."),
        steps: [
          simStep("step-1", "Retrain on leaked columns:", "Reentrenar con columnas filtradas:", "Refreshes failure.", "Refresca el fallo.", [
            choice("a", "Fixes production", "Arregla producción", false),
            choice("b", "Refreshes the same failure", "Refresca el mismo fallo", true),
            choice("c", "Is required weekly", "Es obligatorio semanal", false),
          ]),
          simStep("step-2", "Rollback must be possible in:", "El rollback debe ser posible en:", "Minutes, not a quarter.", "Minutos, no un trimestre.", [
            choice("a", "Minutes, to last-good or a documented rule", "Minutos, al last-good o a una regla documentada", true),
            choice("b", "The next annual planning cycle", "El próximo ciclo anual de planning", false),
            choice("c", "Never, once shipped", "Nunca, una vez publicado", false),
          ]),
          simStep("step-3", "Plug-pull authority should be:", "La autoridad de enchufe debe estar:", "Named before incident.", "Nombrada antes del incidente.", [
            choice("a", "Invented in Slack during the outage", "Inventada en Slack durante la caída", false),
            choice("b", "Held only by an offshore vendor with a 3-day SLA", "Solo en un vendor offshore con SLA de 3 días", false),
            choice("c", "A named role, practiced before the incident", "Un rol nombrado, practicado antes del incidente", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Retrain without honest new labels:", "Reentrenar sin etiquetas nuevas honestas:", "Garbage in.", "Basura entra.", [
          choice("a", "Always improves the model", "Siempre mejora el modelo", false),
          choice("b", "Can refresh the same failure", "Puede refrescar el mismo fallo", true),
          choice("c", "Replaces rollback", "Reemplaza el rollback", false),
        ]),
        mcq("q2", "A retrain loop needs:", "Un loop de retrain necesita:", "Rollback.", "Rollback.", [
          choice("a", "A way to roll back quickly", "Una forma de revertir rápido", true),
          choice("b", "Only more GPUs", "Solo más GPU", false),
          choice("c", "A new brand name", "Un nombre de marca nuevo", false),
        ]),
        mcq("q3", "Pull-the-plug authority:", "Autoridad de tirar del enchufe:", "Named beforehand.", "Nombrada de antemano.", [
          choice("a", "Can wait until the lawsuit", "Puede esperar hasta la demanda", false),
          choice("b", "Should be a named role before the incident", "Debe ser un rol nombrado antes del incidente", true),
          choice("c", "Belongs to the model itself", "Le pertenece al modelo mismo", false),
        ]),
        mcq("q4", "Last-known-good + documented rule:", "Last-known-good + regla documentada:", "Your parachute.", "Tu paracaídas.", [
          choice("a", "Is your parachute", "Es tu paracaídas", true),
          choice("b", "Is optional decoration", "Es decoración opcional", false),
          choice("c", "Slows down real companies", "Frena a las empresas reales", false),
        ]),
        mcq("q5", "If ops cannot disable the model:", "Si ops no puede desactivar el modelo:", "You shipped a dare.", "Publicaste un desafío.", [
          choice("a", "You have achieved autonomy", "Lograste autonomía", false),
          choice("b", "Compliance is complete", "El compliance está completo", false),
          choice("c", "You shipped a dare, not a system", "Publicaste un desafío, no un sistema", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-mlops-03",
        title: L("Rollback scored lab", "Laboratorio calificado de rollback"),
        objectives: { en: ["Require rollback", "Name plug-pull authority"], es: ["Exigir rollback", "Nombrar autoridad de enchufe"] },
        prompt: L("Score the items. In notes, name who can disable your next model and what you revert to (40+).", "Califica. En notas, nombra quién puede desactivar tu próximo modelo y a qué reviertes (40+)."),
        items: [
          mcq("q1", "Retrain on leaked columns:", "Reentrenar con columnas filtradas:", "", "", [
            choice("a", "Success", "Éxito", false),
            choice("b", "Refreshes failure", "Refresca el fallo", true),
            choice("c", "Required by law", "Lo exige la ley", false),
          ]),
          mcq("q2", "Rollback timing:", "Tiempo de rollback:", "", "", [
            choice("a", "Minutes", "Minutos", true),
            choice("b", "Next fiscal year", "El próximo año fiscal", false),
            choice("c", "Never", "Nunca", false),
          ]),
          mcq("q3", "Plug-pull role:", "Rol de enchufe:", "", "", [
            choice("a", "Invent during outage", "Inventar durante la caída", false),
            choice("b", "Leave unnamed", "Dejarlo sin nombre", false),
            choice("c", "Name it before the incident", "Nombrarlo antes del incidente", true),
          ]),
        ],
      }),
      reflect: L("Who can disable your next model, what do you revert to, and have you practiced that path once?", "¿Quién puede desactivar tu próximo modelo, a qué reviertes, y practicaste ese camino una vez?"),
    }),
    ...extraMlops,
    exam({
      id: "mlops-exam-01",
      moduleId: "mlops",
      order: 8,
      title: L("MLOps module exam", "Examen del módulo de MLOps"),
      summary: L("Twelve questions on owners, drift types, skew, batch/online, shadow/canary/rollback.", "Doce preguntas sobre dueños, tipos de drift, sesgo, lote/en línea, sombra/canary/rollback."),
      check: [
        mcq("q1", "Drift is:", "El drift es:", "", "", [
          choice("a", "A train-script typo by definition", "Un typo del script de train por definición", false),
          choice("b", "The world moving away from yesterday’s fit", "El mundo alejándose del ajuste de ayer", true),
          choice("c", "A GPU driver", "Un driver de GPU", false),
        ]),
        mcq("q2", "Owners needed:", "Dueños necesarios:", "", "", [
          choice("a", "Data, model, decision", "Datos, modelo, decisión", true),
          choice("b", "Only marketing", "Solo marketing", false),
          choice("c", "Nobody", "Nadie", false),
        ]),
        mcq("q3", "Train-loss-only prod monitor:", "Monitor de prod solo con pérdida de train:", "", "", [
          choice("a", "Wrong room", "Cuarto equivocado", true),
          choice("b", "Complete", "Completo", false),
          choice("c", "A legal requirement", "Un requisito legal", false),
        ]),
        mcq("q4", "Prod signals include:", "Las señales de prod incluyen:", "", "", [
          choice("a", "Repo stars", "Estrellas del repo", false),
          choice("b", "Inputs, volume, outcomes", "Entradas, volumen, resultados", true),
          choice("c", "Font size", "Tamaño de fuente", false),
        ]),
        mcq("q5", "Alerts without on-call:", "Alertas sin guardia:", "", "", [
          choice("a", "Decoration", "Decoración", true),
          choice("b", "Best practice", "Mejor práctica", false),
          choice("c", "Automatic rollback", "Rollback automático", false),
        ]),
        mcq("q6", "Retrain on garbage labels:", "Reentrenar con etiquetas basura:", "", "", [
          choice("a", "Always helps", "Siempre ayuda", false),
          choice("b", "Refreshes failure", "Refresca el fallo", true),
          choice("c", "Fixes leakage", "Arregla la fuga", false),
        ]),
        mcq("q7", "Rollback should take:", "El rollback debería tomar:", "", "", [
          choice("a", "A fiscal quarter", "Un trimestre fiscal", false),
          choice("b", "Minutes", "Minutos", true),
          choice("c", "Until the vendor wakes", "Hasta que despierte el vendor", false),
        ]),
        mcq("q8", "No one can disable the model:", "Nadie puede desactivar el modelo:", "", "", [
          choice("a", "Ideal autonomy", "Autonomía ideal", false),
          choice("b", "Compliant", "En compliance", false),
          choice("c", "You shipped a dare", "Publicaste un desafío", true),
        ]),
        mcq("q9", "Same inputs, new scam, different defaults. This is:", "Mismas entradas, estafa nueva, impagos distintos. Esto es:", "", "", [
          choice("a", "Concept drift", "Drift de concepto", true),
          choice("b", "Only a missing scaler", "Solo un scaler faltante", false),
          choice("c", "Proof the notebook is still right", "Prueba de que el notebook sigue bien", false),
        ]),
        mcq("q10", "Train log(income), serve raw income:", "Train log(ingreso), serve ingreso crudo:", "", "", [
          choice("a", "Concept drift", "Drift de concepto", false),
          choice("b", "Train/serve skew", "Sesgo train/serve", true),
          choice("c", "Fairness", "Equidad", false),
        ]),
        mcq("q11", "Freeze-this-charge in the click needs:", "Congelar-este-cargo en el clic necesita:", "", "", [
          choice("a", "Only a weekly CSV", "Solo un CSV semanal", false),
          choice("b", "Online scoring with a named timeout fallback", "Scoring en línea con fallback de timeout nombrado", true),
          choice("c", "AUC as the fallback", "AUC como fallback", false),
        ]),
        mcq("q12", "Sane ship order:", "Orden de un ship sano:", "", "", [
          choice("a", "Shadow, then canary, then more traffic", "Sombra, luego canary, luego más tráfico", true),
          choice("b", "100% Friday, ticket Monday", "100% viernes, ticket lunes", false),
          choice("c", "Delete the old model first", "Borrar el modelo viejo primero", false),
        ]),
      ],
    }),
  ],
};

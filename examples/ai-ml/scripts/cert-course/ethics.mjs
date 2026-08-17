import { L, choice, mcq, simStep, teaching, exam, tfLab } from "./lib.mjs";
import { extraEthics } from "./extra-lessons.mjs";

export const ethics = {
  id: "ethics",
  navKey: "ethics",
  kind: "standard",
  units: [
    teaching({
      id: "ethics-01",
      moduleId: "ethics",
      order: 1,
      minutes: 22,
      title: L("7.1 Who pays when it is wrong", "7.1 Quién paga cuando se equivoca"),
      summary: L(
        "Every automated decision allocates harm. Name who is hurt, and do not hide that behind a metric.",
        "Toda decisión automatizada asigna daño. Nombra quién se lastima, y no lo escondas detrás de una métrica.",
      ),
      theory: L(
        "Ethics here is not a slogan. It is: who is affected, who consented, who can appeal, and which error you chose to tolerate. A model can be 'accurate' and still concentrate harm on one group. If you cannot name that, you are not evaluating — you are exporting risk. The person who cannot contest is paying for your convenience.",
        "La ética aquí no es un eslogan. Es: quién es afectado, quién consintió, quién puede apelar, y qué error elegiste tolerar. Un modelo puede ser «preciso» y aun así concentrar daño en un grupo. Si no puedes nombrar eso, no estás evaluando — estás exportando riesgo. Quien no puede impugnar está pagando tu conveniencia.",
      ),
      model: L(
        "For each decision write: who benefits if we are right, who is hurt if we are wrong, and whether they can contest. If the hurt party has no voice, the metric is incomplete.",
        "Para cada decisión escribe: quién se beneficia si acertamos, quién se lastima si fallamos, y si puede impugnar. Si quien paga no tiene voz, la métrica está incompleta.",
      ),
      example: L(
        "A hiring screen that rejects resumes with certain postcodes can look efficient and still lock people out of work. The company saved time. The applicant paid. That trade is the ethics question, not whether the library compiled.",
        "Un tamiz de contratación que rechaza CVs de ciertos códigos postales puede verse eficiente y aun así dejar gente sin trabajo. La empresa ahorró tiempo. La persona postulante pagó. Ese intercambio es la pregunta ética, no si la librería compiló.",
      ),
      sim: {
        desc: L("Name harm and contest before celebrating a metric.", "Nombra daño e impugnación antes de celebrar una métrica."),
        result: L("You refused to hide harm behind a score.", "Rechazaste esconder el daño detrás de un score."),
        steps: [
          simStep("step-1", "Who is hurt if a no-show model false-alarms and cancels a ride?", "¿Quién se lastima si un modelo de inasistencia da falsa alarma y cancela un viaje?", "The patient/rider.", "La persona paciente/pasajera.", [
            choice("a", "Only the GPU vendor", "Solo el vendor de GPU", false),
            choice("b", "The person who needed the appointment or ride", "Quien necesitaba la cita o el viaje", true),
            choice("c", "Nobody if accuracy is 91%", "Nadie si el accuracy es 91%", false),
          ]),
          simStep("step-2", "If they cannot contest, the metric is:", "Si no pueden impugnar, la métrica es:", "Incomplete.", "Incompleta.", [
            choice("a", "Incomplete", "Incompleta", true),
            choice("b", "Automatically fair", "Automáticamente justa", false),
            choice("c", "Better than labels", "Mejor que etiquetas", false),
          ]),
          simStep("step-3", "Ethics check starts with:", "El check ético empieza con:", "Harm + contest.", "Daño + impugnación.", [
            choice("a", "Whether the library is popular", "Si la librería es popular", false),
            choice("b", "Whether accuracy is above 90%", "Si el accuracy supera 90%", false),
            choice("c", "Who is harmed when it is wrong, and whether they can contest", "Quién se lastima cuando falla, y si puede impugnar", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "An ethical check on a model should start with:", "Un check ético de un modelo debe empezar con:", "Harm and contest.", "Daño e impugnación.", [
          choice("a", "Whether the library is popular", "Si la librería es popular", false),
          choice("b", "Who is harmed when it is wrong, and whether they can contest", "Quién se lastima cuando falla, y si puede impugnar", true),
          choice("c", "Whether accuracy is above 90%", "Si el accuracy supera 90%", false),
        ]),
        mcq("q2", "A high score with concentrated harm is:", "Un score alto con daño concentrado es:", "Not a pass.", "No es un aprobado.", [
          choice("a", "Still a pass", "Sigue siendo un aprobado", false),
          choice("b", "An incomplete evaluation", "Una evaluación incompleta", true),
          choice("c", "Proof of AGI", "Prueba de AGI", false),
        ]),
        mcq("q3", "The person who cannot contest:", "Quien no puede impugnar:", "Pays for your convenience.", "Paga tu conveniencia.", [
          choice("a", "Pays for your convenience", "Paga tu conveniencia", true),
          choice("b", "Is irrelevant", "Es irrelevante", false),
          choice("c", "Always benefits", "Siempre se beneficia", false),
        ]),
        mcq("q4", "Postcode hiring screens can:", "Los tamices de contratación por código postal pueden:", "Look efficient and lock people out.", "Verse eficientes y dejar gente afuera.", [
          choice("a", "Look efficient while locking people out of work", "Verse eficientes y dejar gente sin trabajo", true),
          choice("b", "Only increase fairness automatically", "Solo aumentar equidad en automático", false),
          choice("c", "Never encode geography", "Nunca codificar geografía", false),
        ]),
        mcq("q5", "Ethics is treated here as:", "La ética se trata aquí como:", "Operational questions.", "Preguntas operativas.", [
          choice("a", "A slogan slide", "Una diapositiva eslogan", false),
          choice("b", "Optional if AUC is high", "Opcional si el AUC es alto", false),
          choice("c", "Who is affected, who consented, who can appeal, which error you tolerate", "Quién es afectado, quién consintió, quién apela, qué error toleras", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-ethics-01",
        title: L("Harm and contest scored lab", "Laboratorio calificado de daño e impugnación"),
        objectives: { en: ["Name who is hurt", "Refuse metrics that hide harm"], es: ["Nombrar quién se lastima", "Rechazar métricas que esconden daño"] },
        prompt: L("Score the items. In notes, name who is hurt if your next model is wrong, and whether they can contest (40+).", "Califica. En notas, nombra quién se lastima si tu próximo modelo falla, y si puede impugnar (40+)."),
        items: [
          mcq("q1", "Ethics starts with:", "La ética empieza con:", "", "", [
            choice("a", "Popular libraries", "Librerías populares", false),
            choice("b", "Harm + contest", "Daño + impugnación", true),
            choice("c", "90% accuracy", "90% accuracy", false),
          ]),
          mcq("q2", "No contest path → metric is:", "Sin vía de impugnación → la métrica es:", "", "", [
            choice("a", "Incomplete", "Incompleta", true),
            choice("b", "Complete", "Completa", false),
            choice("c", "Better", "Mejor", false),
          ]),
          mcq("q3", "Efficient postcode screen that locks people out:", "Tamiz eficiente por CP que deja gente afuera:", "", "", [
            choice("a", "Automatically ethical", "Automáticamente ético", false),
            choice("b", "A GPU win", "Una victoria de GPU", false),
            choice("c", "An ethics failure even if fast", "Un fallo ético aunque sea rápido", true),
          ]),
        ],
      }),
      reflect: L("Name one automated decision you would not ship until the person who is hurt can contest it. Why?", "Nombra una decisión automatizada que no publicarías hasta que quien se lastima pueda impugnarla. ¿Por qué?"),
    }),
    teaching({
      id: "ethics-02",
      moduleId: "ethics",
      order: 2,
      minutes: 22,
      title: L("7.2 Consent, documentation, appeal", "7.2 Consentimiento, documentación, apelación"),
      summary: L(
        "People should know a model is deciding, what was used, and how to appeal. Secret scoring is not professionalism.",
        "La gente debe saber que un modelo está decidiendo, qué se usó y cómo apelar. Puntuar en secreto no es profesionalismo.",
      ),
      theory: L(
        "Consent is not a checkbox buried in a 40-page PDF nobody reads. It is whether a person can reasonably know a consequential automated decision is happening and what kinds of data feed it. Documentation is the trail a reviewer can follow: problem card, allowed inputs, split, metrics that name harm, owners, rollback. Appeal is a real human path with a deadline, not a void email. If you cannot explain a rejection in language the rejected person can use, you are not ready to automate it.",
        "El consentimiento no es un checkbox enterrado en un PDF de 40 páginas que nadie lee. Es si una persona puede saber, con razonabilidad, que una decisión automatizada consecuente está ocurriendo y qué tipo de datos la alimentan. La documentación es el rastro que una persona revisora puede seguir: tarjeta de problema, entradas permitidas, split, métricas que nombran daño, dueños, rollback. La apelación es un camino humano real con plazo, no un email vacío. Si no puedes explicar un rechazo en lenguaje que la persona rechazada pueda usar, no estás listo para automatizarlo.",
      ),
      model: L(
        "Know → data used → human appeal with a clock. Missing any one: do not ship high stakes.",
        "Saber → datos usados → apelación humana con reloj. Si falta uno: no publiques alto riesgo.",
      ),
      example: L(
        "A bank declines a loan with 'model score insufficient' and no path except a dead form. That is not appeal. A real appeal: a named team reviews extra documents within 10 business days and can override. Documentation lists that income_at_apply was used and days_past_due_after_decision was not.",
        "Un banco rechaza un préstamo con «score de modelo insuficiente» y ningún camino salvo un formulario muerto. Eso no es apelación. Una apelación real: un equipo nombrado revisa documentos extra en 10 días hábiles y puede revertir. La documentación lista que se usó income_at_apply y no days_past_due_after_decision.",
      ),
      sim: {
        desc: L("Require knowable process, docs, and timed appeal.", "Exige proceso cognoscible, docs y apelación con plazo."),
        result: L("You treated secret scoring as unprofessional.", "Trataste el puntaje secreto como poco profesional."),
        steps: [
          simStep("step-1", "A 40-page unread PDF checkbox is:", "Un checkbox en un PDF de 40 páginas no leído es:", "Not real consent.", "No es consentimiento real.", [
            choice("a", "Gold-standard consent", "Consentimiento de oro", false),
            choice("b", "Not real consent by itself", "No es consentimiento real por sí solo", true),
            choice("c", "Better than telling people", "Mejor que decirle a la gente", false),
          ]),
          simStep("step-2", "Appeal must include:", "La apelación debe incluir:", "Human + deadline.", "Humano + plazo.", [
            choice("a", "A human path with a deadline and power to override", "Un camino humano con plazo y poder de revertir", true),
            choice("b", "A void mailbox", "Un buzón vacío", false),
            choice("c", "A CAPTCHA only", "Solo un CAPTCHA", false),
          ]),
          simStep("step-3", "Docs should show:", "Los docs deben mostrar:", "Problem card + allowed inputs.", "Tarjeta de problema + entradas permitidas.", [
            choice("a", "Only the logo", "Solo el logo", false),
            choice("b", "Only train loss screenshots", "Solo capturas de pérdida de train", false),
            choice("c", "Problem, allowed inputs, split, harm metrics, owners, rollback", "Problema, entradas permitidas, split, métricas de daño, dueños, rollback", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Real consent requires that people can reasonably know:", "El consentimiento real requiere que la gente pueda saber con razonabilidad:", "A consequential automated decision is happening.", "Que hay una decisión automatizada consecuente.", [
          choice("a", "The GPU model number", "El número de modelo de GPU", false),
          choice("b", "That a consequential automated decision is happening and what kind of data feeds it", "Que hay una decisión automatizada consecuente y qué tipo de datos la alimenta", true),
          choice("c", "Your favorite editor theme", "Tu tema de editor favorito", false),
        ]),
        mcq("q2", "A dead email form with no deadline is:", "Un formulario de email muerto sin plazo es:", "Not appeal.", "No es apelación.", [
          choice("a", "Not a real appeal", "No es una apelación real", true),
          choice("b", "Best-in-class due process", "Debido proceso de primer nivel", false),
          choice("c", "Required by most ML libraries", "Lo exigen la mayoría de librerías ML", false),
        ]),
        mcq("q3", "Documentation should let a reviewer follow:", "La documentación debe dejar que una persona revisora siga:", "The full trail.", "El rastro completo.", [
          choice("a", "Only the marketing site", "Solo el sitio de marketing", false),
          choice("b", "Only parameter counts", "Solo conteos de parámetros", false),
          choice("c", "Problem card, inputs, split, harm metrics, owners, rollback", "Tarjeta de problema, entradas, split, métricas de daño, dueños, rollback", true),
        ]),
        mcq("q4", "If you cannot explain a rejection in usable language:", "Si no puedes explicar un rechazo en lenguaje usable:", "Do not automate.", "No automatices.", [
          choice("a", "Do not automate that decision yet", "Aún no automatices esa decisión", true),
          choice("b", "Ship anyway and add a FAQ later", "Publica igual y agrega un FAQ después", false),
          choice("c", "Increase depth", "Aumenta la profundidad", false),
        ]),
        mcq("q5", "Override power in appeal means:", "Poder de revertir en la apelación significa:", "A human can change the outcome.", "Un humano puede cambiar el resultado.", [
          choice("a", "A human can actually change the outcome", "Un humano puede cambiar de verdad el resultado", true),
          choice("b", "The model blogs about it", "El modelo escribe un blog", false),
          choice("c", "The ticket auto-closes", "El ticket se cierra solo", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-ethics-02",
        title: L("Consent and appeal scored lab", "Laboratorio calificado de consentimiento y apelación"),
        objectives: { en: ["Reject fake consent", "Require timed human appeal"], es: ["Rechazar consentimiento falso", "Exigir apelación humana con plazo"] },
        prompt: L("Score the items. In notes, describe a real appeal path with a deadline for a decision you know (40+).", "Califica. En notas, describe una vía real de apelación con plazo para una decisión que conozcas (40+)."),
        items: [
          mcq("q1", "Unread 40-page checkbox:", "Checkbox de PDF de 40 páginas no leído:", "", "", [
            choice("a", "Real consent", "Consentimiento real", false),
            choice("b", "Not real consent by itself", "No es consentimiento real por sí solo", true),
            choice("c", "Better than transparency", "Mejor que la transparencia", false),
          ]),
          mcq("q2", "Appeal needs:", "La apelación necesita:", "", "", [
            choice("a", "Human + deadline + override", "Humano + plazo + revertir", true),
            choice("b", "Void mailbox", "Buzón vacío", false),
            choice("c", "More layers", "Más capas", false),
          ]),
          mcq("q3", "Cannot explain rejection →", "No puedes explicar el rechazo →", "", "", [
            choice("a", "Ship", "Publica", false),
            choice("b", "Add emoji", "Agrega emoji", false),
            choice("c", "Do not automate yet", "Aún no automatices", true),
          ]),
        ],
      }),
      reflect: L("For a real automated decision near you, how would a person know it happened, what data was used, and how would they appeal on a clock?", "En una decisión automatizada real cerca de ti, ¿cómo sabría una persona que ocurrió, qué datos se usaron y cómo apelaría con reloj?"),
    }),
    teaching({
      id: "ethics-03",
      moduleId: "ethics",
      order: 3,
      minutes: 22,
      title: L("7.3 Fairness metrics vs fairness theater", "7.3 Métricas de equidad vs teatro de equidad"),
      summary: L(
        "A fairness number can hide proxy discrimination. Equalized odds on a biased label is not justice. Name the proxy and the human process.",
        "Un número de equidad puede esconder discriminación por proxy. Odds igualados sobre una etiqueta sesgada no es justicia. Nombra el proxy y el proceso humano.",
      ),
      theory: L(
        "Fairness metrics compare error rates across groups. They can catch obvious gaps. They cannot fix a label that already encodes injustice, and they can be gamed. Zip code, first name, school, and 'distance to office' often proxy race or class. Optimizing a fairness metric on a rotten label launders the rot. The adult move is: remove the proxy if it is not a legitimate decision input, fix the labeling process, keep contest, and report group harms in plain language — not just a single 'fairness score' on a slide.",
        "Las métricas de equidad comparan tasas de error entre grupos. Pueden cazar brechas obvias. No pueden arreglar una etiqueta que ya codifica injusticia, y se pueden manipular. Código postal, nombre, escuela y «distancia a la oficina» suelen ser proxy de raza o clase. Optimizar una métrica de equidad sobre una etiqueta podrida lava la podredumbre. Lo adulto es: quitar el proxy si no es una entrada legítima de decisión, arreglar el etiquetado, mantener impugnación, y reportar daños de grupo en lenguaje claro — no solo un «score de equidad» en una diapositiva.",
      ),
      model: L(
        "Proxy? Legitimate input? Label already unjust? Metric gamed? Contest still exists? If any answer is ugly, do not hide behind the fairness score.",
        "¿Proxy? ¿Entrada legítima? ¿Etiqueta ya injusta? ¿Métrica manipulada? ¿Sigue existiendo impugnación? Si alguna respuesta es fea, no te escondas detrás del score de equidad.",
      ),
      example: L(
        "Hiring model drops postcode and still uses 'commute time' highly correlated with the same segregation. Fairness metric on old promotion labels looks 'balanced' because the old bias was consistent. You did not achieve fairness. You automated the map.",
        "Un modelo de contratación saca el código postal y aún usa «tiempo de commute» muy correlacionado con la misma segregación. La métrica de equidad sobre etiquetas viejas de ascenso se ve «balanceada» porque el sesgo viejo era consistente. No lograste equidad. Automatizaste el mapa.",
      ),
      sim: {
        desc: L("Catch proxy swaps and rotten-label fairness scores.", "Caza swaps de proxy y scores de equidad con etiqueta podrida."),
        result: L("You refused fairness theater.", "Rechazaste el teatro de equidad."),
        steps: [
          simStep("step-1", "Replacing postcode with highly correlated commute time is:", "Reemplazar código postal por tiempo de commute muy correlacionado es:", "Proxy swap.", "Swap de proxy.", [
            choice("a", "A full ethics fix", "Un arreglo ético completo", false),
            choice("b", "Often just a proxy swap", "A menudo solo un swap de proxy", true),
            choice("c", "Required by math", "Lo exige la matemática", false),
          ]),
          simStep("step-2", "A fairness metric on biased promotion labels:", "Una métrica de equidad sobre etiquetas sesgadas de ascenso:", "Can launder bias.", "Puede lavar sesgo.", [
            choice("a", "Can launder the same bias", "Puede lavar el mismo sesgo", true),
            choice("b", "Guarantees justice", "Garantiza justicia", false),
            choice("c", "Deletes the need for contest", "Borra la necesidad de impugnación", false),
          ]),
          simStep("step-3", "Adult response includes:", "La respuesta adulta incluye:", "Fix labels, drop illegitimate proxies, keep contest.", "Arreglar etiquetas, tirar proxies ilegítimos, mantener impugnación.", [
            choice("a", "Only a bigger fairness number on a slide", "Solo un número de equidad más grande en una slide", false),
            choice("b", "Hiding group reports", "Esconder reportes de grupo", false),
            choice("c", "Fix labeling, drop illegitimate proxies, keep contest, report harms plainly", "Arreglar etiquetado, tirar proxies ilegítimos, mantener impugnación, reportar daños en claro", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Fairness metrics can:", "Las métricas de equidad pueden:", "Catch gaps and still be gamed.", "Cazar brechas y aun así manipularse.", [
          choice("a", "Catch some gaps and still be gamed or sit on rotten labels", "Cazar algunas brechas y aun así manipularse o sentarse sobre etiquetas podridas", true),
          choice("b", "Guarantee justice alone", "Garantizar justicia solas", false),
          choice("c", "Replace consent", "Reemplazar el consentimiento", false),
        ]),
        mcq("q2", "Zip code in hiring often:", "El código postal en contratación suele:", "Proxy.", "Proxy.", [
          choice("a", "Is a pure skill measure", "Es una medida pura de habilidad", false),
          choice("b", "Proxies race or class", "Es proxy de raza o clase", true),
          choice("c", "Cannot correlate with anything", "No puede correlacionar con nada", false),
        ]),
        mcq("q3", "Optimizing fairness on a biased label:", "Optimizar equidad sobre una etiqueta sesgada:", "Launders rot.", "Lava podredumbre.", [
          choice("a", "Fixes history", "Arregla la historia", false),
          choice("b", "Is unsupervised learning", "Es aprendizaje no supervisado", false),
          choice("c", "Can launder the rot", "Puede lavar la podredumbre", true),
        ]),
        mcq("q4", "Commute time highly correlated with postcode:", "Tiempo de commute muy correlacionado con CP:", "Proxy swap.", "Swap de proxy.", [
          choice("a", "May be a proxy swap, not a fix", "Puede ser un swap de proxy, no un arreglo", true),
          choice("b", "Always a legitimate skill feature", "Siempre una feature legítima de habilidad", false),
          choice("c", "Deletes ethics questions", "Borra las preguntas éticas", false),
        ]),
        mcq("q5", "Report group harms:", "Reporta daños de grupo:", "In plain language.", "En lenguaje claro.", [
          choice("a", "Only as a single vanity fairness score", "Solo como un score vanidoso de equidad", false),
          choice("b", "Never, to avoid lawsuits", "Nunca, para evitar demandas", false),
          choice("c", "In plain language, with contest still available", "En lenguaje claro, con impugnación aún disponible", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-ethics-03",
        title: L("Fairness theater scored lab", "Laboratorio calificado de teatro de equidad"),
        objectives: { en: ["Spot proxy swaps", "Refuse rotten-label fairness scores"], es: ["Detectar swaps de proxy", "Rechazar scores de equidad con etiqueta podrida"] },
        prompt: L("Score the items. In notes, name one proxy you would drop and why it was not a legitimate input (40+).", "Califica. En notas, nombra un proxy que tirarías y por qué no era una entrada legítima (40+)."),
        items: [
          mcq("q1", "Postcode in hiring often:", "CP en contratación suele:", "", "", [
            choice("a", "Pure skill", "Habilidad pura", false),
            choice("b", "A class/race proxy", "Un proxy de clase/raza", true),
            choice("c", "Required by sklearn", "Lo exige sklearn", false),
          ]),
          mcq("q2", "Fairness metric on biased promotions:", "Métrica de equidad sobre ascensos sesgados:", "", "", [
            choice("a", "Can launder bias", "Puede lavar sesgo", true),
            choice("b", "Guarantees justice", "Garantiza justicia", false),
            choice("c", "Deletes contest", "Borra impugnación", false),
          ]),
          mcq("q3", "Swap postcode → correlated commute:", "Swap CP → commute correlacionado:", "", "", [
            choice("a", "Full fix", "Arreglo completo", false),
            choice("b", "Always legitimate", "Siempre legítimo", false),
            choice("c", "Often still a proxy", "A menudo sigue siendo proxy", true),
          ]),
        ],
      }),
      reflect: L("Name one proxy you would drop from a real decision, and what human process you would keep so the fairness slide cannot launder harm.", "Nombra un proxy que sacarías de una decisión real, y qué proceso humano conservarías para que la slide de equidad no lave daño."),
    }),
    ...extraEthics,
    exam({
      id: "ethics-exam-01",
      moduleId: "ethics",
      order: 8,
      title: L("Ethics module exam", "Examen del módulo de ética"),
      summary: L("Twelve questions on harm, contest, proxies, disparate impact, privacy, explanations, and the audit packet.", "Doce preguntas sobre daño, impugnación, proxies, impacto dispar, privacidad, explicaciones y el paquete de auditoría."),
      check: [
        mcq("q1", "Ethics starts with:", "La ética empieza con:", "", "", [
          choice("a", "Popular libraries", "Librerías populares", false),
          choice("b", "Who is hurt and whether they can contest", "Quién se lastima y si puede impugnar", true),
          choice("c", "90% accuracy", "90% accuracy", false),
        ]),
        mcq("q2", "No contest → metric is:", "Sin impugnación → la métrica es:", "", "", [
          choice("a", "Complete", "Completa", false),
          choice("b", "Incomplete", "Incompleta", true),
          choice("c", "Better", "Mejor", false),
        ]),
        mcq("q3", "Unread PDF checkbox:", "Checkbox de PDF no leído:", "", "", [
          choice("a", "Not real consent by itself", "No es consentimiento real por sí solo", true),
          choice("b", "Gold standard", "Estándar de oro", false),
          choice("c", "Replaces appeal", "Reemplaza la apelación", false),
        ]),
        mcq("q4", "Appeal needs:", "La apelación necesita:", "", "", [
          choice("a", "Void email", "Email vacío", false),
          choice("b", "Human + deadline + override", "Humano + plazo + revertir", true),
          choice("c", "More layers", "Más capas", false),
        ]),
        mcq("q5", "Cannot explain rejection:", "No puedes explicar el rechazo:", "", "", [
          choice("a", "Ship", "Publica", false),
          choice("b", "Do not automate yet", "Aún no automatices", true),
          choice("c", "Add emojis", "Agrega emojis", false),
        ]),
        mcq("q6", "Postcode in hiring often:", "CP en contratación suele:", "", "", [
          choice("a", "Pure skill", "Habilidad pura", false),
          choice("b", "A proxy", "Un proxy", true),
          choice("c", "Unsupervised only", "Solo no supervisado", false),
        ]),
        mcq("q7", "Fairness metric on rotten labels:", "Métrica de equidad sobre etiquetas podridas:", "", "", [
          choice("a", "Guarantees justice", "Garantiza justicia", false),
          choice("b", "Is required math", "Es matemática obligatoria", false),
          choice("c", "Can launder bias", "Puede lavar sesgo", true),
        ]),
        mcq("q8", "Commute time swapping for postcode:", "Swap de tiempo de commute por CP:", "", "", [
          choice("a", "May still be a proxy", "Puede seguir siendo proxy", true),
          choice("b", "Always a fix", "Siempre un arreglo", false),
          choice("c", "Deletes ethics", "Borra la ética", false),
        ]),
        mcq("q9", "Group A 80% selected, group B 40% selected. Disparate-impact ratio B/A is:", "Grupo A 80% seleccionado, grupo B 40%. La razón de impacto dispar B/A es:", "0.40/0.80 = 0.50.", "0.40/0.80 = 0.50.", [
          choice("a", "0.50 — below a 0.80 four-fifths flag, investigate", "0.50 — bajo una bandera de 0.80, investiga", true),
          choice("b", "2.00 — automatic pass", "2.00 — aprobado automático", false),
          choice("c", "0.80 exactly, so stop looking", "0.80 exacto, así que deja de mirar", false),
        ]),
        mcq("q10", "Zip + birth date + sex in a file with the name column removed is:", "CP + fecha de nacimiento + sexo en un archivo sin columna de nombre es:", "Quasi-id re-id risk.", "Riesgo de re-id por cuasi-id.", [
          choice("a", "Fully anonymous", "Totalmente anónimo", false),
          choice("b", "A classic re-identification risk", "Un riesgo clásico de reidentificación", true),
          choice("c", "Required for linear models", "Requerido para modelos lineales", false),
        ]),
        mcq("q11", "“The model said so” as the only reason for a job rejection is:", "«El modelo lo dijo» como única razón de un rechazo laboral es:", "Not a reason.", "No es una razón.", [
          choice("a", "A complete explanation", "Una explicación completa", false),
          choice("b", "Not a reason — name inputs, the push, and a human contest path", "No es una razón — nombra entradas, el empujón y una vía humana", true),
          choice("c", "Fixed by adding layers", "Se arregla agregando capas", false),
        ]),
        mcq("q12", "A kill switch you have never practiced is:", "Un kill switch que nunca ensayaste es:", "Not real.", "No es real.", [
          choice("a", "Good enough", "Suficiente", false),
          choice("b", "Not a kill switch yet", "Aún no es un kill switch", true),
          choice("c", "A fairness metric", "Una métrica de equidad", false),
        ]),
      ],
    }),
  ],
};

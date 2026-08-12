import { L, choice, mcq, simStep, teaching, exam, tfLab } from "./lib.mjs";
import { extraData } from "./extra-lessons.mjs";
import { extraDataMore } from "./extra-ops.mjs";

export const dataFeatures = {
  id: "data-features",
  navKey: "data",
  kind: "standard",
  units: [
    teaching({
      id: "data-features-01",
      moduleId: "data-features",
      order: 1,
      minutes: 26,
      title: L("2.1 Features, labels, and leakage", "2.1 Características, etiquetas y fuga"),
      summary: L(
        "A feature is allowed at prediction time. A label is what you predict. Leakage is future or label-in-disguise. Catch it before you fit.",
        "Una característica está permitida al predecir. La etiqueta es lo que predices. La fuga es futuro o la etiqueta disfrazada. Cázala antes de ajustar.",
      ),
      theory: L(
        "Every column must survive two questions. Would I have this value at the moment I must decide? If no, it is not a feature. Did this column get computed using the label or using information from after the decision? If yes, it is leakage. Fitting on leaked columns looks brilliant in the notebook and dies in production because production does not get to peek. Numeric type, missingness, and 'it correlated hard' do not make a column legal. Timing does. The label wearing another name — default_flag copied into risk_score_final — is still the label.",
        "Cada columna debe sobrevivir dos preguntas. ¿Tendría este valor en el momento de decidir? Si no, no es característica. ¿Se calculó con la etiqueta o con información posterior a la decisión? Si sí, es fuga. Ajustar con columnas filtradas se ve brillante en el notebook y muere en producción porque producción no puede asomarse. El tipo numérico, los nulos y «correlacionó fuerte» no legalizan una columna. El tiempo sí. La etiqueta con otro nombre — default_flag copiado a risk_score_final — sigue siendo la etiqueta.",
      ),
      model: L(
        "Draw three buckets on paper: FEATURE, LABEL, LEAK. Sort every column once. If you argue for ten minutes about a column, it is probably leak. When in doubt, drop it and write why.",
        "Dibuja tres cubetas: CARACTERÍSTICA, ETIQUETA, FUGA. Clasifica cada columna una vez. Si discutes diez minutos, probablemente es fuga. En la duda, tírala y escribe por qué.",
      ),
      example: L(
        "Loan default: income_at_apply is a feature. default_flag is the label. days_past_due_after_decision is leakage — you would not have it when you approve or deny. A 'risk grade' assigned by a human after seeing the default is leakage too. Including it makes the model look like a prophet.",
        "Impago: income_at_apply es característica. default_flag es la etiqueta. days_past_due_after_decision es fuga — no la tendrías al aprobar o negar. Un «grado de riesgo» asignado por un humano después de ver el impago también es fuga. Incluirlo hace que el modelo parezca profeta.",
      ),
      sim: {
        desc: L("Sort columns. Leakage answers fail.", "Clasifica columnas. Las fugas fallan."),
        result: L("You separated features, labels, and leaks.", "Separaste características, etiquetas y fugas."),
        steps: [
          simStep("step-1", "Column: default_flag on a loan table. Bucket?", "Columna: default_flag en una tabla de préstamos. ¿Cubeta?", "That is the thing you predict.", "Eso es lo que predices.", [
            choice("a", "Feature", "Característica", false),
            choice("b", "Label", "Etiqueta", true),
            choice("c", "Leakage", "Fuga", false),
          ]),
          simStep("step-2", "Column: income reported on the application. Bucket?", "Columna: ingreso declarado en la solicitud. ¿Cubeta?", "Available at decision time.", "Disponible al decidir.", [
            choice("a", "Feature", "Característica", true),
            choice("b", "Label", "Etiqueta", false),
            choice("c", "Leakage", "Fuga", false),
          ]),
          simStep("step-3", "Column: days past due 90 days after origination, used to predict default at origination. Bucket?", "Columna: días de mora 90 días después de originar, usada para predecir impago al originar. ¿Cubeta?", "Future information.", "Información futura.", [
            choice("a", "Feature", "Característica", false),
            choice("b", "Label", "Etiqueta", false),
            choice("c", "Leakage", "Fuga", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "A column is leakage when it:", "Una columna es fuga cuando:", "Timing and hidden labels, not dtype.", "Tiempo y etiquetas ocultas, no el tipo.", [
          choice("a", "Is numeric instead of categorical", "Es numérica en vez de categórica", false),
          choice("b", "Would not be available at real decision time, or secretly contains the label", "No estaría disponible al decidir, o contiene la etiqueta en secreto", true),
          choice("c", "Has missing values", "Tiene valores faltantes", false),
        ]),
        mcq("q2", "The label is:", "La etiqueta es:", "The prediction target.", "El objetivo a predecir.", [
          choice("a", "Any correlated column", "Cualquier columna correlacionada", false),
          choice("b", "Only text columns", "Solo columnas de texto", false),
          choice("c", "The thing you are trying to predict", "Lo que intentas predecir", true),
        ]),
        mcq("q3", "A feature must be:", "Una característica debe ser:", "Known at decision time.", "Conocida al decidir.", [
          choice("a", "Known at the moment you must decide", "Conocida en el momento de decidir", true),
          choice("b", "Whatever improves train accuracy", "Lo que mejore el accuracy de train", false),
          choice("c", "The label under another name", "La etiqueta con otro nombre", false),
        ]),
        mcq("q4", "If a column makes the notebook look perfect and production collapse, suspect:", "Si una columna hace perfecto el notebook y derrumba producción, sospecha:", "Leakage.", "Fuga.", [
          choice("a", "Not enough epochs", "Pocas épocas", false),
          choice("b", "Leakage", "Fuga", true),
          choice("c", "Wrong font in the dashboard", "Fuente incorrecta en el tablero", false),
        ]),
        mcq("q5", "When unsure about a suspicious column, the professional move is:", "Si una columna es sospechosa, lo profesional es:", "Drop and document.", "Tirar y documentar.", [
          choice("a", "Keep it because correlation is high", "Dejarla porque la correlación es alta", false),
          choice("b", "Ask the GPU", "Preguntarle a la GPU", false),
          choice("c", "Drop it and write why", "Tirarla y escribir por qué", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-data-01",
        title: L("Features vs leakage scored lab", "Laboratorio calificado de características vs fuga"),
        objectives: { en: ["Separate feature, label, leak", "Refuse future columns"], es: ["Separar característica, etiqueta, fuga", "Rechazar columnas futuras"] },
        prompt: L("Score the items. In notes, name one column you almost treated as a feature that would not exist at decision time (40+ characters).", "Califica. En notas, nombra una columna que casi trataste como característica y no existiría al decidir (40+)."),
        items: [
          mcq("q1", "income_at_apply →", "income_at_apply →", "", "", [
            choice("a", "Leak", "Fuga", false),
            choice("b", "Feature", "Característica", true),
            choice("c", "Label", "Etiqueta", false),
          ]),
          mcq("q2", "default_flag →", "default_flag →", "", "", [
            choice("a", "Label", "Etiqueta", true),
            choice("b", "Feature", "Característica", false),
            choice("c", "Always a feature if numeric", "Siempre característica si es numérica", false),
          ]),
          mcq("q3", "days_past_due_after_decision →", "days_past_due_after_decision →", "", "", [
            choice("a", "Feature", "Característica", false),
            choice("b", "Harmless extra signal", "Señal extra inofensiva", false),
            choice("c", "Leakage", "Fuga", true),
          ]),
        ],
      }),
      reflect: L("List one column you almost treated as a feature that would not exist at decision time, and what bucket it belongs in.", "Lista una columna que casi trataste como característica y no existiría al decidir, y a qué cubeta pertenece."),
    }),
    teaching({
      id: "data-02",
      moduleId: "data-features",
      order: 2,
      minutes: 24,
      title: L("2.2 How to split train and test without cheating", "2.2 Cómo partir train y test sin hacer trampa"),
      summary: L(
        "Shuffling every row and grabbing 20% for “test” often cheats. If real cases arrive later in time, or from a new store/hospital/user, split that way — so the score means something.",
        "Barajar todas las filas y tomar 20% de “test” a menudo hace trampa. Si los casos reales llegan más tarde, o de una tienda/hospital/usuario nuevo, parte así — para que el puntaje signifique algo.",
      ),
      theory: L(
        "A test set is not a random handful of rows you already stared at. It is a stand-in for tomorrow. If tomorrow is later in time, split by time. If tomorrow is a new hospital, new store, or new user, split by that group — otherwise the model memorizes the group and you call it generalization. Shuffling all rows and taking 20% is only honest when each row is an independent draw from the same future. Credit, medicine, sensors, and accounts almost never are. Leakage also sneaks in through the split: the same person in train and test, or a future week in train.",
        "Un test no es un puñado aleatorio de filas que ya miraste. Es un sustituto del mañana. Si el mañana es más tarde, parte por tiempo. Si el mañana es un hospital, tienda o usuario nuevo, parte por ese grupo — si no, el modelo memoriza el grupo y lo llamas generalización. Barajar y tomar 20% solo es honesto cuando cada fila es un sorteo independiente del mismo futuro. Crédito, medicina, sensores y cuentas casi nunca lo son. La fuga también entra por el split: la misma persona en train y test, o una semana futura en train.",
      ),
      model: L(
        "Ask: what unit arrives in production? Row, patient, store, day? Split on that unit. Never tune on the test unit. If you peeked, it is not a test anymore.",
        "Pregunta: ¿qué unidad llega a producción? ¿Fila, paciente, tienda, día? Parte en esa unidad. Nunca ajustes sobre la unidad de test. Si miraste, ya no es test.",
      ),
      example: L(
        "You predict next-week sales. Training on January–June mixed with random July rows, then 'testing' on other July rows, lets the model see July patterns. Honest split: train through June, test July. Another: 10 visits per patient. Random visit split puts the same patient on both sides. Split by patient id.",
        "Predices ventas de la próxima semana. Entrenar enero–junio mezclado con filas aleatorias de julio y «testear» otras de julio deja ver patrones de julio. Split honesto: train hasta junio, test julio. Otro: 10 visitas por paciente. Un split aleatorio de visitas pone al mismo paciente en ambos lados. Parte por id de paciente.",
      ),
      sim: {
        desc: L("Choose the honest split. Convenience splits fail.", "Elige el split honesto. Los splits cómodos fallan."),
        result: L("You split the way production arrives.", "Partiste como llega la producción."),
        steps: [
          simStep("step-1", "Next-month churn for a subscription. Honest test?", "Churn del mes siguiente en una suscripción. ¿Test honesto?", "Time-aware.", "Consciente del tiempo.", [
            choice("a", "Shuffle all months together", "Barajar todos los meses juntos", false),
            choice("b", "Train on earlier months, test on a later month", "Train en meses previos, test en un mes posterior", true),
            choice("c", "Test on the same users you tuned on", "Testear en los mismos usuarios con los que tunaste", false),
          ]),
          simStep("step-2", "10 lab results per patient. Split unit?", "10 labos por paciente. ¿Unidad de split?", "Patient, not row.", "Paciente, no fila.", [
            choice("a", "Patient id", "Id de paciente", true),
            choice("b", "Random lab row", "Fila de labo al azar", false),
            choice("c", "Whatever makes AUC highest", "Lo que suba más el AUC", false),
          ]),
          simStep("step-3", "You already used the test store to pick features. Now it is:", "Ya usaste la tienda de test para elegir features. Ahora es:", "Peeking burns the test.", "Mirar quema el test.", [
            choice("a", "Still a clean test", "Sigue siendo un test limpio", false),
            choice("b", "A slightly used test but fine", "Un test un poco usado pero bien", false),
            choice("c", "No longer a test — you need a new held-out unit", "Ya no es test — necesitas una unidad nueva reservada", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "A test set stands in for:", "Un test representa:", "Tomorrow, not a shuffled yesterday.", "El mañana, no un ayer barajado.", [
          choice("a", "Rows you already overfit", "Filas que ya sobreajustaste", false),
          choice("b", "How new cases will show up later (by time or by group)", "Cómo aparecerán casos nuevos después (por tiempo o por grupo)", true),
          choice("c", "The training loss curve", "La curva de pérdida de train", false),
        ]),
        mcq("q2", "When time matters, split:", "Cuando importa el tiempo, parte:", "By time.", "Por tiempo.", [
          choice("a", "By time, train past / test future", "Por tiempo, train pasado / test futuro", true),
          choice("b", "By random row always", "Siempre por fila aleatoria", false),
          choice("c", "By whichever split looks best after 20 tries", "Por el split que se vea mejor tras 20 intentos", false),
        ]),
        mcq("q3", "Repeated rows from the same person should usually split by:", "Filas repetidas de la misma persona suelen partirse por:", "The person.", "La persona.", [
          choice("a", "Each row independently", "Cada fila independiente", false),
          choice("b", "The person / group id", "El id de persona / grupo", true),
          choice("c", "Alphabet of the name", "El alfabeto del nombre", false),
        ]),
        mcq("q4", "Peeking at test to choose features means:", "Mirar el test para elegir features significa:", "Test is burned.", "El test está quemado.", [
          choice("a", "You get a free extra 2% AUC", "Ganas 2% extra de AUC gratis", false),
          choice("b", "Nothing if you do not tell anyone", "Nada si no se lo dices a nadie", false),
          choice("c", "The test is burned", "El test está quemado", true),
        ]),
        mcq("q5", "Random 80/20 is honest only if:", "80/20 aleatorio es honesto solo si:", "Rows independent, same future.", "Filas independientes, mismo futuro.", [
          choice("a", "Each row is an independent draw from the same future", "Cada fila es un sorteo independiente del mismo futuro", true),
          choice("b", "You always prefer it for speed", "Siempre lo prefieres por velocidad", false),
          choice("c", "The boss likes round numbers", "Al jefe le gustan los números redondos", false),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-data-02",
        title: L("Honest splits scored lab", "Laboratorio calificado de splits honestos"),
        objectives: { en: ["Pick split unit", "Reject burned tests"], es: ["Elegir unidad de split", "Rechazar tests quemados"] },
        prompt: L("Score the items. In notes, name the production unit for a real dataset you know (40+).", "Califica. En notas, nombra la unidad de producción de un dataset real (40+)."),
        items: [
          mcq("q1", "Weekly demand forecast → split by", "Pronóstico semanal de demanda → partir por", "", "", [
            choice("a", "Random row", "Fila aleatoria", false),
            choice("b", "Time (past / future weeks)", "Tiempo (semanas pasadas / futuras)", true),
            choice("c", "Whoever shouts loudest", "Quien grite más", false),
          ]),
          mcq("q2", "Many visits per patient → split by", "Muchas visitas por paciente → partir por", "", "", [
            choice("a", "Patient", "Paciente", true),
            choice("b", "Visit row", "Fila de visita", false),
            choice("c", "Lab machine serial only", "Solo serie de la máquina de lab", false),
          ]),
          mcq("q3", "You tuned hyperparameters on the test hospital. The test is:", "Tunaste hiperparámetros en el hospital de test. El test está:", "", "", [
            choice("a", "Still valid", "Sigue válido", false),
            choice("b", "Valid if AUC is high", "Válido si el AUC es alto", false),
            choice("c", "Burned", "Quemado", true),
          ]),
        ],
      }),
      reflect: L("For your next real table, what unit arrives in production, and how will you split so the test is still a test?", "En tu próxima tabla real, ¿qué unidad llega a producción y cómo partirás para que el test siga siendo test?"),
    }),
    teaching({
      id: "data-03",
      moduleId: "data-features",
      order: 3,
      minutes: 22,
      title: L("2.3 Missingness and sneaky leakage", "2.3 Faltantes y fugas disimuladas"),
      summary: L(
        "Missing values are information. Imputing with the label, or with post-decision fields, is leakage with extra steps.",
        "Los faltantes son información. Imputar con la etiqueta, o con campos post-decisión, es fuga con pasos extra.",
      ),
      theory: L(
        "Missingness can mean 'the applicant refused', 'the sensor died', or 'we only measure this after we already decided'. Those are different stories. Filling nulls with the label mean, or with a field that only exists after approval, teaches the model the decision you already made. Median-impute inside the full table before splitting leaks test information into train. The honest order: split first, then learn imputation only from train, then apply that rule to test. A missingness indicator is often a legal feature if you would know it was missing at decision time.",
        "Un faltante puede significar «la persona se negó», «el sensor murió» o «solo medimos esto después de decidir». Son historias distintas. Llenar nulos con la media de la etiqueta, o con un campo que solo existe después de aprobar, enseña al modelo la decisión ya tomada. Imputar la mediana en la tabla completa antes del split filtra información de test a train. El orden honesto: primero split, luego aprender imputación solo en train, luego aplicar esa regla a test. Un indicador de faltante suele ser característica legal si al decidir sabrías que faltaba.",
      ),
      model: L(
        "Null story → indicator? → impute only from train → never from label or future. Write the story or drop the column.",
        "Historia del nulo → ¿indicador? → imputar solo desde train → nunca desde etiqueta o futuro. Escribe la historia o tira la columna.",
      ),
      example: L(
        "Credit: income missing often means self-employed and skipped the box — that is a signal you have at apply time. 'Collections balance' filled only after default is not. Imputing income with the average income of defaulters is label leakage. Computing median income on all rows including test, then training, peeks.",
        "Crédito: ingreso faltante a menudo significa autónomo que saltó la casilla — señal que tienes al solicitar. «Saldo en cobranza» llenado solo después del impago no. Imputar ingreso con el promedio de quienes impagaron es fuga de etiqueta. Calcular la mediana de ingreso en todas las filas incluido test y luego entrenar es asomarse.",
      ),
      sim: {
        desc: L("Handle missingness without leaking. Peeking fails.", "Trata faltantes sin fugar. Asomarse falla."),
        result: L("You split first and refused label/future fills.", "Partiste primero y rechazaste rellenos con etiqueta/futuro."),
        steps: [
          simStep("step-1", "When do you fit the imputer?", "¿Cuándo ajustas el imputador?", "After split, train only.", "Después del split, solo train.", [
            choice("a", "On the whole table before splitting", "En toda la tabla antes de partir", false),
            choice("b", "On train only after the split", "Solo en train después del split", true),
            choice("c", "On test so it 'matches production'", "En test para que «calce con producción»", false),
          ]),
          simStep("step-2", "Fill missing income with mean income of known defaulters?", "¿Llenar ingreso faltante con la media de impagos conocidos?", "That is the label leaking into a feature.", "Eso es la etiqueta filtrándose a una característica.", [
            choice("a", "No — that leaks the label", "No — eso filtra la etiqueta", true),
            choice("b", "Yes — it is very predictive", "Sí — predice muy bien", false),
            choice("c", "Yes if you scale afterwards", "Sí si luego escalas", false),
          ]),
          simStep("step-3", "You know at apply time that income was blank. Legal?", "Al solicitar sabes que el ingreso venía vacío. ¿Legal?", "Missingness indicator at decision time is OK.", "El indicador de faltante al decidir está bien.", [
            choice("a", "Illegal always", "Siempre ilegal", false),
            choice("b", "Only if you also include the future collections field", "Solo si también incluyes el campo futuro de cobranza", false),
            choice("c", "A missingness indicator can be a legal feature", "Un indicador de faltante puede ser característica legal", true),
          ]),
        ],
      },
      check: [
        mcq("q1", "Impute using the full table before split:", "Imputar con la tabla completa antes del split:", "Peeks test.", "Se asoma al test.", [
          choice("a", "Is a best practice", "Es una buena práctica", false),
          choice("b", "Leaks test information into train", "Filtra información de test a train", true),
          choice("c", "Only matters for images", "Solo importa en imágenes", false),
        ]),
        mcq("q2", "Filling a feature with label statistics is:", "Rellenar una característica con estadísticas de la etiqueta es:", "Label leakage.", "Fuga de etiqueta.", [
          choice("a", "Label leakage", "Fuga de etiqueta", true),
          choice("b", "Regularization", "Regularización", false),
          choice("c", "Unsupervised learning", "Aprendizaje no supervisado", false),
        ]),
        mcq("q3", "A missingness indicator is legal when:", "Un indicador de faltante es legal cuando:", "You would know it was missing at decision time.", "Sabrías que faltaba al decidir.", [
          choice("a", "You would know it was missing at decision time", "Sabrías que faltaba al decidir", true),
          choice("b", "You compute it after the outcome", "Lo calculas después del resultado", false),
          choice("c", "It uses the label mean", "Usa la media de la etiqueta", false),
        ]),
        mcq("q4", "Post-decision collections fields used at origination are:", "Campos de cobranza post-decisión usados al originar son:", "Leakage.", "Fuga.", [
          choice("a", "Great features", "Excelentes características", false),
          choice("b", "Required for AUC", "Obligatorios para el AUC", false),
          choice("c", "Leakage", "Fuga", true),
        ]),
        mcq("q5", "Honest order is:", "El orden honesto es:", "Split, then impute from train.", "Split, luego imputar desde train.", [
          choice("a", "Impute → split → fit", "Imputar → partir → ajustar", false),
          choice("b", "Fit → then invent a test set", "Ajustar → luego inventar un test", false),
          choice("c", "Split → impute from train → apply to test → fit on train", "Partir → imputar desde train → aplicar a test → ajustar en train", true),
        ]),
      ],
      tf: tfLab({
        scenarioId: "tf-ai-ml-data-03",
        title: L("Missingness scored lab", "Laboratorio calificado de faltantes"),
        objectives: { en: ["Split before impute", "Refuse label-based fills"], es: ["Partir antes de imputar", "Rechazar rellenos con etiqueta"] },
        prompt: L("Score the items. In notes, describe one null in a real table and what it meant (40+).", "Califica. En notas, describe un nulo de una tabla real y qué significaba (40+)."),
        items: [
          mcq("q1", "Fit imputer on", "Ajustar imputador en", "", "", [
            choice("a", "Whole CSV first", "Todo el CSV primero", false),
            choice("b", "Train after split", "Train después del split", true),
            choice("c", "Test only", "Solo test", false),
          ]),
          mcq("q2", "Fill with mean of the positive label class?", "¿Rellenar con la media de la clase positiva?", "", "", [
            choice("a", "No — label leakage", "No — fuga de etiqueta", true),
            choice("b", "Yes always", "Sí siempre", false),
            choice("c", "Yes if n > 1000", "Sí si n > 1000", false),
          ]),
          mcq("q3", "Missing-at-apply indicator", "Indicador de faltante al solicitar", "", "", [
            choice("a", "Always illegal", "Siempre ilegal", false),
            choice("b", "Same as using post-default collections", "Igual que usar cobranza post-impago", false),
            choice("c", "Can be a legal feature", "Puede ser característica legal", true),
          ]),
        ],
      }),
      reflect: L("Name one null in a dataset you know. What did it mean, and would you know that meaning at decision time?", "Nombra un nulo de un dataset que conozcas. ¿Qué significaba, y sabrías ese significado al decidir?"),
    }),
    ...extraData,
    ...extraDataMore,
    exam({
      id: "data-exam-01",
      moduleId: "data-features",
      order: 6,
      title: L("Data & Features module exam", "Examen del módulo de datos y características"),
      summary: L("Ten questions on features, labels, leakage, splits, missingness, clustering, and PCA.", "Diez preguntas sobre características, etiquetas, fuga, splits, faltantes, clustering y PCA."),
      check: [
        mcq("q1", "A feature must be available:", "Una característica debe estar disponible:", "", "", [
          choice("a", "Sometime after the outcome", "Algún momento después del resultado", false),
          choice("b", "At decision time", "Al momento de decidir", true),
          choice("c", "Only in the notebook", "Solo en el notebook", false),
        ]),
        mcq("q2", "The label is:", "La etiqueta es:", "", "", [
          choice("a", "Any high-correlation column", "Cualquier columna de alta correlación", false),
          choice("b", "The prediction target", "El objetivo a predecir", true),
          choice("c", "The GPU temperature", "La temperatura de la GPU", false),
        ]),
        mcq("q3", "days_past_due after the decision used at origination is:", "days_past_due después de la decisión usado al originar es:", "", "", [
          choice("a", "A feature", "Una característica", false),
          choice("b", "Unsupervised structure", "Estructura no supervisada", false),
          choice("c", "Leakage", "Fuga", true),
        ]),
        mcq("q4", "Time-based outcomes should split by:", "Resultados en el tiempo deben partirse por:", "", "", [
          choice("a", "Time", "Tiempo", true),
          choice("b", "Random row always", "Siempre fila aleatoria", false),
          choice("c", "Alphabetical id", "Id alfabético", false),
        ]),
        mcq("q5", "Many rows per patient: split by:", "Muchas filas por paciente: partir por:", "", "", [
          choice("a", "Each lab row", "Cada fila de lab", false),
          choice("b", "Patient", "Paciente", true),
          choice("c", "The printer name", "El nombre de la impresora", false),
        ]),
        mcq("q6", "Tuning on test:", "Tunear en test:", "", "", [
          choice("a", "Burns the test", "Quema el test", true),
          choice("b", "Is required by scikit-learn", "Lo exige scikit-learn", false),
          choice("c", "Fixes leakage", "Arregla la fuga", false),
        ]),
        mcq("q7", "Impute before split:", "Imputar antes del split:", "", "", [
          choice("a", "Best practice", "Buena práctica", false),
          choice("b", "Leaks test into train", "Filtra test a train", true),
          choice("c", "Removes the need for a label", "Quita la necesidad de etiqueta", false),
        ]),
        mcq("q8", "Filling features with label means is:", "Rellenar características con medias de la etiqueta es:", "", "", [
          choice("a", "Regularization", "Regularización", false),
          choice("b", "A missingness indicator", "Un indicador de faltante", false),
          choice("c", "Label leakage", "Fuga de etiqueta", true),
        ]),
        mcq("q9", "k-means without a target is:", "k-means sin objetivo es:", "", "", [
          choice("a", "A labeled yes/no you can ship", "Un sí/no etiquetado que puedes publicar", false),
          choice("b", "Unsupervised grouping — not automatically a decision", "Agrupación no supervisada — no automáticamente una decisión", true),
          choice("c", "Reinforcement learning", "Aprendizaje por refuerzo", false),
        ]),
        mcq("q10", "Renaming cluster 2 to “high risk” with no labeled check is:", "Renombrar el cluster 2 a «alto riesgo» sin check etiquetado es:", "", "", [
          choice("a", "Science", "Ciencia", false),
          choice("b", "Required for PCA", "Requerido para PCA", false),
          choice("c", "Inventing a label", "Inventar una etiqueta", true),
        ]),
      ],
    }),
  ],
};

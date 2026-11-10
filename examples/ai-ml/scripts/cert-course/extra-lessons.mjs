import { L, choice, mcq, simStep, teaching, scoredLab } from "./lib.mjs";

export function q(id, en, es, whyEn, whyEs, a, b, c, correct) {
  const opts = [
    choice("a", a[0], a[1], correct === "a"),
    choice("b", b[0], b[1], correct === "b"),
    choice("c", c[0], c[1], correct === "c"),
  ];
  return mcq(id, en, es, whyEn, whyEs, opts);
}

export function step(id, en, es, failEn, failEs, a, b, c, correct) {
  return simStep(id, en, es, failEn, failEs, [
    choice("a", a[0], a[1], correct === "a"),
    choice("b", b[0], b[1], correct === "b"),
    choice("c", c[0], c[1], correct === "c"),
  ]);
}

export const extraFoundations = [
  teaching({
    id: "foundations-04",
    moduleId: "foundations",
    order: 4,
    minutes: 32,
    title: L("1.4 How a linear model actually predicts", "1.4 Cómo predice de verdad un modelo lineal"),
    summary: L(
      "A linear model is a weighted sum: intercept plus each feature times its weight. You can compute one by hand.",
      "Un modelo lineal es una suma ponderada: intercepto más cada característica por su peso. Puedes calcular uno a mano.",
    ),
    theory: L(
      "The simplest useful model in this field is a straight-line guess. You pick numbers called weights. For one feature it looks like:\n\nprediction = intercept + (weight × feature)\n\nThe intercept is the guess when the feature is zero. The weight is how much the guess moves when the feature goes up by one.\n\nWorked example. A shop wants a same-day sales guess from “hours open so far.” Intercept = 40 (they usually have $40 even at hour 0 from pre-orders). Weight = 12 (each extra hour of being open has been worth about $12). At hour 5: 40 + 12×5 = 100. That is the model’s guess. Not a vibe. A number you can check against the register.\n\nTwo features is the same idea with more terms: intercept + w1×hours + w2×is_weekend. If is_weekend is 1 on Saturday and 0 otherwise, and w2 is 30, Saturday at hour 5 is 40 + 12×5 + 30×1 = 130.\n\nTraining is how those weights get chosen: show past days, see how wrong the guess was, nudge the weights. You will do that loop in Model Training. Today you only need this: a linear model is not a personality. It is arithmetic you can write on a napkin.\n\nLogistic regression is the same weighted sum, then a squash that forces the answer into a 0–1 range so you can treat it as “chance of yes.” The squash does not make it a mind. It makes a number you can threshold.\n\nIf you cannot write the napkin formula for your problem — even with fake weights — you do not understand the model yet. The library is just doing this arithmetic at scale.",
      "El modelo útil más simple de este campo es una conjetura en línea recta. Eliges números llamados pesos. Con una característica se ve así:\n\npredicción = intercepto + (peso × característica)\n\nEl intercepto es la conjetura cuando la característica es cero. El peso es cuánto se mueve la conjetura cuando la característica sube uno.\n\nEjemplo. Una tienda quiere adivinar ventas del día con «horas abierta hasta ahora». Intercepto = 40 (suelen tener $40 en preventa). Peso = 12 (cada hora extra ha valido unos $12). A la hora 5: 40 + 12×5 = 100. Esa es la conjetura del modelo. No una vibra. Un número que puedes checar en caja.\n\nDos características es la misma idea con más términos: intercepto + w1×horas + w2×es_fin_de_semana. Si es_fin_de_semana es 1 el sábado y 0 si no, y w2 es 30, sábado a la hora 5 es 40 + 12×5 + 30×1 = 130.\n\nEntrenar es cómo se eligen esos pesos: mostrar días pasados, ver qué tan mal estuvo la conjetura, empujar los pesos. Eso lo haces en Entrenamiento. Hoy solo necesitas esto: un modelo lineal no es una personalidad. Es aritmética que cabe en una servilleta.\n\nLa regresión logística es la misma suma ponderada, luego un aplastado que fuerza la respuesta a 0–1 para tratarla como «chance de sí». El aplastado no la vuelve una mente. Hace un número al que puedes poner umbral.\n\nSi no puedes escribir la fórmula de servilleta de tu problema — aunque sea con pesos inventados — aún no entiendes el modelo. La librería solo hace esta aritmética a escala.",
    ),
    theoryNote: L(
      "Write intercept + weight × feature with real units before you import a library.",
      "Escribe intercepto + peso × característica con unidades reales antes de importar una librería.",
    ),
    theoryFail: L(
      "Calling LinearRegression() without being able to compute one row by hand is cargo-cult.",
      "Llamar LinearRegression() sin poder calcular una fila a mano es culto cargo.",
    ),
    model: L(
      "Napkin card:\n\n1) Intercept — guess when every feature is 0.\n2) One weight per feature — “if this goes up by 1, the guess moves by ___.”\n3) Sum them. That is the prediction (or the number you squash to 0–1).\n\nIf a feature’s weight is 0, the model is ignoring it. If you cannot say the unit of the weight (“dollars per hour”), the formula is not done.\n\nCommon mistake: treating the weight as “importance” without checking the feature’s scale. A weight of 0.01 on income-in-cents can matter more than a weight of 8 on “number of pets.”",
      "Tarjeta de servilleta:\n\n1) Intercepto — conjetura cuando toda característica es 0.\n2) Un peso por característica — «si esto sube 1, la conjetura se mueve ___».\n3) Súmalos. Esa es la predicción (o el número que aplastas a 0–1).\n\nSi el peso de una característica es 0, el modelo la ignora. Si no puedes decir la unidad del peso («dólares por hora»), la fórmula no está lista.\n\nError común: tratar el peso como «importancia» sin mirar la escala. Un peso de 0.01 en ingreso-en-centavos puede importar más que un peso de 8 en «número de mascotas».",
    ),
    modelNote: L("Units on the weight, or the number is a costume.", "Unidades en el peso, o el número es un disfraz."),
    example: L(
      "Clinic no-shows. Features you have at booking: travel_minutes and prior_misses. Suppose intercept = −1.2, weight_travel = 0.01, weight_misses = 0.4. A patient 20 minutes away with 2 prior misses: −1.2 + 0.01×20 + 0.4×2 = −0.2. Squash that toward 0–1 and you get a probability-ish number. Then you pick a threshold (next module) for “call them / don’t.”\n\nIf someone adds “did_they_miss_this_visit” as a feature, the napkin still “works” — and it is cheating, because that number did not exist at booking. Arithmetic does not save you from leakage.\n\nWalk one row from a job you want: intercept, two weights, one prediction. If you cannot finish the arithmetic, the example did not land.",
      "Inasistencias en clínica. Características al reservar: minutos_viaje y faltas_previas. Supón intercepto = −1.2, peso_viaje = 0.01, peso_faltas = 0.4. Paciente a 20 minutos con 2 faltas: −1.2 + 0.01×20 + 0.4×2 = −0.2. Aplasta hacia 0–1 y tienes un número tipo probabilidad. Luego eliges umbral (siguiente módulo) para «llamar / no».\n\nSi alguien mete «faltó_esta_visita» como característica, la servilleta «funciona» — y es trampa, porque ese número no existía al reservar. La aritmética no te salva de la fuga.\n\nCamina una fila de un trabajo que quieres: intercepto, dos pesos, una predicción. Si no puedes terminar la cuenta, el ejemplo no pegó.",
    ),
    exampleFail: L(
      "A huge weight on a leaked column is not a better model. It is a louder cheat.",
      "Un peso enorme en una columna filtrada no es un mejor modelo. Es una trampa más ruidosa.",
    ),
    sim: {
      desc: L("Compute a linear prediction. Calculator answers only.", "Calcula una predicción lineal. Solo respuestas de calculadora."),
      result: L("You computed a weighted sum instead of waving at a library.", "Calculaste una suma ponderada en vez de saludar a una librería."),
      steps: [
        step("step-1", "Intercept 10, weight 3, feature 4. Prediction?", "Intercepto 10, peso 3, característica 4. ¿Predicción?", "10 + 3×4 = 22.", "10 + 3×4 = 22.", ["22", "22"], ["7", "7"], ["34", "34"], "a"),
        step("step-2", "Same, plus a second feature 1 with weight −5. Prediction?", "Igual, más una segunda característica 1 con peso −5. ¿Predicción?", "22 + (−5)×1 = 17.", "22 + (−5)×1 = 17.", ["27", "27"], ["17", "17"], ["−5", "−5"], "b"),
        step("step-3", "A weight of 0 on “hours open” means the model:", "Un peso de 0 en «horas abierta» significa que el modelo:", "It ignores that feature.", "Ignora esa característica.", ["Thinks hours are sacred", "Cree que las horas son sagradas"], ["Will crash", "Se va a romper"], ["Ignores hours open", "Ignora horas abierta"], "c"),
      ],
    },
    check: [
      q("q1", "A linear model’s prediction (before any squash) is:", "La predicción de un modelo lineal (antes de aplastar) es:", "Weighted sum.", "Suma ponderada.", ["A personality score", "Un score de personalidad"], ["Intercept plus each feature times its weight", "Intercepto más cada característica por su peso"], ["Always 0 or 1", "Siempre 0 o 1"], "b"),
      q("q2", "Intercept 5, weight 2, feature 10. Prediction?", "Intercepto 5, peso 2, característica 10. ¿Predicción?", "5+20=25.", "5+20=25.", ["25", "25"], ["17", "17"], ["50", "50"], "a"),
      q("q3", "Logistic regression adds:", "La regresión logística agrega:", "A 0–1 squash, not a mind.", "Un aplastado 0–1, no una mente.", ["A brain", "Un cerebro"], ["A squash of the weighted sum into 0–1", "Un aplastado de la suma ponderada a 0–1"], ["Automatic fairness", "Equidad automática"], "b"),
      q("q4", "A weight’s unit should be:", "La unidad de un peso debe ser:", "Output-unit per feature-unit.", "Unidad de salida por unidad de característica.", ["Whatever looks big", "Lo que se vea grande"], ["Named: output unit per feature unit", "Nombrada: unidad de salida por unidad de característica"], ["Always percent", "Siempre por ciento"], "b"),
      q("q5", "Weight 0 on a legal feature means:", "Peso 0 en una característica legal significa:", "Ignored, not illegal.", "Ignorada, no ilegal.", ["The column leaked", "La columna filtró"], ["The model is unused that column", "El modelo no usa esa columna"], ["You must delete the dataset", "Debes borrar el dataset"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-foundations-04", "Linear model scored lab", "Laboratorio calificado de modelo lineal", [
      q("q1", "prediction = 8 + 2×x. If x=3, prediction is:", "predicción = 8 + 2×x. Si x=3, la predicción es:", "", "", ["14", "14"], ["5", "5"], ["24", "24"], "a"),
      q("q2", "The intercept is the prediction when:", "El intercepto es la predicción cuando:", "", "", ["The GPU is warm", "La GPU está caliente"], ["Every feature is 0", "Toda característica es 0"], ["The label is 1", "La etiqueta es 1"], "b"),
      q("q3", "You cannot write the napkin formula. You should:", "No puedes escribir la fórmula de servilleta. Debes:", "", "", ["Ship anyway", "Publicar igual"], ["Add ten layers", "Agregar diez capas"], ["Stop — you do not own the model yet", "Parar — aún no eres dueño del modelo"], "c"),
    ]),
    reflect: L(
      "Write intercept + two weights for a real guess you care about. Compute one row by hand. What units are on each weight?",
      "Escribe intercepto + dos pesos para una conjetura real que te importe. Calcula una fila a mano. ¿Qué unidades tiene cada peso?",
    ),
  }),
  teaching({
    id: "foundations-05",
    moduleId: "foundations",
    order: 5,
    minutes: 28,
    title: L("1.5 Regression, classification, ranking", "1.5 Regresión, clasificación, ranking"),
    summary: L(
      "The output type is the job. A number, a yes/no (or which-class), or an ordered list are not interchangeable.",
      "El tipo de salida es el trabajo. Un número, un sí/no (o qué clase) o una lista ordenada no son intercambiables.",
    ),
    theory: L(
      "Once you can write a weighted sum, you still have to say what kind of answer the world needs.\n\nRegression: the answer is a number with units — dollars, minutes, milligrams, how many units to reorder. You check it with error in those units (how far off), not with “accuracy percent.”\n\nClassification: the answer is a category — spam / not, defect / not, which of three routes. Under the hood you often still get a number (a score or a probability-ish value). The decision is the category you pick after a threshold or an argmax. Accuracy can lie when one class is rare.\n\nRanking: the answer is an order — which ten products to show first, which résumé to read next. Being “right” on item #47 may not matter if the top three are wrong.\n\nPeople wreck projects by mixing these. They train a classifier and then report “the model predicted 73.2” as if that were a dollar forecast. They train a regressor on 0/1 labels and then wonder why 0.47 is not a policy. They optimize click-through on a ranked list and call it “accuracy.”\n\nPick the output type from the decision, not from the first tutorial you found. If the warehouse needs a count, that is regression. If the clinic needs call / don’t call, that is classification plus a threshold you own. If the store needs a shelf order, that is ranking.",
      "Cuando ya puedes escribir una suma ponderada, aún debes decir qué tipo de respuesta necesita el mundo.\n\nRegresión: la respuesta es un número con unidades — dólares, minutos, miligramos, cuántas unidades reponer. Lo compruebas con error en esas unidades (qué tan lejos), no con «porcentaje de acierto».\n\nClasificación: la respuesta es una categoría — spam / no, defecto / no, cuál de tres rutas. Por debajo a menudo sigue habiendo un número (un score o algo tipo probabilidad). La decisión es la categoría que eliges tras un umbral o un argmax. El accuracy miente cuando una clase es rara.\n\nRanking: la respuesta es un orden — qué diez productos mostrar primero, qué CV leer después. Acertar el ítem #47 puede no importar si los tres de arriba están mal.\n\nLa gente rompe proyectos mezclando esto. Entrenan un clasificador y reportan «el modelo predijo 73.2» como si fuera un pronóstico en dólares. Entrenan un regresor con etiquetas 0/1 y se preguntan por qué 0.47 no es una política. Optimizan clics en una lista y lo llaman «accuracy».\n\nElige el tipo de salida desde la decisión, no desde el primer tutorial. Si el almacén necesita un conteo, es regresión. Si la clínica necesita llamar / no llamar, es clasificación más un umbral que tú dueñas. Si la tienda necesita un orden de anaquel, es ranking.",
    ),
    theoryNote: L("Name the output type in the same sentence as the decision.", "Nombra el tipo de salida en la misma frase que la decisión."),
    theoryFail: L("A percent on a dollar problem is a costume. Units first.", "Un porcentaje en un problema de dólares es un disfraz. Primero las unidades."),
    model: L(
      "Three buckets on the card:\n\nNUMBER (regression) — check with error in units.\nCATEGORY (classification) — check with the mistakes that hurt (false alarm vs miss), not a single accuracy.\nORDER (ranking) — check whether the top of the list is usable.\n\nIf you cannot pick one bucket, you do not have a job yet. “AI” is not a bucket.",
      "Tres cubetas en la tarjeta:\n\nNÚMERO (regresión) — comprueba con error en unidades.\nCATEGORÍA (clasificación) — comprueba con los errores que duelen (falsa alarma vs miss), no un solo accuracy.\nORDEN (ranking) — comprueba si lo de arriba de la lista sirve.\n\nSi no puedes elegir cubeta, aún no tienes trabajo. «IA» no es una cubeta.",
    ),
    example: L(
      "Same warehouse, three jobs. “How many units of SKU-9 to put on the next truck?” — regression, check in units. “Will SKU-9 stock out before Friday — yes/no?” — classification, and you must say which error is worse. “Which 20 SKUs should the picker hit first?” — ranking; a perfect guess on SKU #400 does not save a bad top twenty.\n\nIf a vendor demo shows one accuracy number for all three, they are selling a slide, not a system.",
      "El mismo almacén, tres trabajos. «¿Cuántas unidades del SKU-9 van en el siguiente camión?» — regresión, check en unidades. «¿Se agotará el SKU-9 antes del viernes — sí/no?» — clasificación, y debes decir qué error es peor. «¿Cuáles 20 SKUs debe picar primero el picker?» — ranking; un acierto perfecto en el SKU #400 no salva un top veinte malo.\n\nSi la demo de un vendor muestra un solo accuracy para los tres, venden una diapositiva, no un sistema.",
    ),
    sim: {
      desc: L("Match the decision to regression, classification, or ranking.", "Empareja la decisión con regresión, clasificación o ranking."),
      result: L("You picked output type from the decision.", "Elegiste el tipo de salida desde la decisión."),
      steps: [
        step("step-1", "“How many minutes until this bus arrives?” is:", "«¿En cuántos minutos llega este bus?» es:", "A number with units.", "Un número con unidades.", ["Classification", "Clasificación"], ["Regression", "Regresión"], ["Ranking only", "Solo ranking"], "b"),
        step("step-2", "“Is this email spam?” is:", "«¿Este correo es spam?» es:", "A category.", "Una categoría.", ["Regression in dollars", "Regresión en dólares"], ["Ranking of 10,000 emails as the only output", "Ranking de 10,000 correos como única salida"], ["Classification", "Clasificación"], "c"),
        step("step-3", "“Which 8 jobs should a recruiter open first?” is:", "«¿Cuáles 8 vacantes debe abrir primero un reclutador?» es:", "An order.", "Un orden.", ["Ranking", "Ranking"], ["Regression of a single salary", "Regresión de un solo salario"], ["A fairness certificate", "Un certificado de equidad"], "a"),
      ],
    },
    check: [
      q("q1", "Regression’s check should be in:", "El check de regresión debe estar en:", "Units of the number.", "Unidades del número.", ["Accuracy percent only", "Solo porcentaje de acierto"], ["The same units as the number you predicted", "Las mismas unidades del número que predijiste"], ["GPU temperature", "Temperatura de GPU"], "b"),
      q("q2", "Classification outputs a category. The number underneath is:", "La clasificación sale como categoría. El número debajo es:", "A score you still have to turn into a policy.", "Un score que aún debes volver política.", ["Already a dollar forecast", "Ya un pronóstico en dólares"], ["A score you still threshold or argmax", "Un score al que aún pones umbral o argmax"], ["Proof of understanding", "Prueba de comprensión"], "b"),
      q("q3", "Ranking cares most about:", "El ranking más le importa:", "The top of the list.", "Lo de arriba de la lista.", ["Whether item #47 is exactly right", "Si el ítem #47 está exacto"], ["Whether the top of the list is usable", "Si lo de arriba de la lista sirve"], ["Train loss hitting zero", "Que la pérdida de train llegue a cero"], "b"),
      q("q4", "Predicting 0/1 labels with a regressor and shipping 0.47 as policy is:", "Predecir etiquetas 0/1 con un regresor y publicar 0.47 como política es:", "A missing threshold.", "Falta umbral.", ["Fine if the notebook is pretty", "Bien si el notebook está bonito"], ["A missing decision rule — 0.47 is not a yes/no", "Falta regla de decisión — 0.47 no es sí/no"], ["Automatic ranking", "Ranking automático"], "b"),
      q("q5", "Pick output type from:", "Elige el tipo de salida desde:", "The decision.", "La decisión.", ["The first Kaggle notebook you saw", "El primer notebook de Kaggle que viste"], ["The decision the world actually needs", "La decisión que el mundo sí necesita"], ["Whatever the GPU likes", "Lo que le guste a la GPU"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-foundations-05", "Output-type scored lab", "Laboratorio calificado de tipo de salida", [
      q("q1", "“How many units to reorder” is:", "«Cuántas unidades reponer» es:", "", "", ["Regression", "Regresión"], ["Classification without a number", "Clasificación sin número"], ["A transformer by default", "Un transformer por defecto"], "a"),
      q("q2", "Accuracy percent on a dollar forecast is:", "Accuracy en porciento sobre un pronóstico en dólares es:", "", "", ["The right check", "El check correcto"], ["The wrong kind of check", "El tipo de check equivocado"], ["Required by law", "Requerido por ley"], "b"),
      q("q3", "A ranked list of 20 SKUs is a success when:", "Una lista rankeada de 20 SKUs es un éxito cuando:", "", "", ["SKU #400 is perfect", "El SKU #400 está perfecto"], ["The picker can use the top of the list", "El picker puede usar lo de arriba de la lista"], ["Train accuracy is 100%", "El accuracy de train es 100%"], "b"),
    ]),
    reflect: L(
      "Name one real job near you. Is the answer a number, a category, or an order? What would a wrong check look like?",
      "Nombra un trabajo real cerca de ti. ¿La respuesta es un número, una categoría o un orden? ¿Cómo se vería un check equivocado?",
    ),
  }),
];

export const extraData = [
  teaching({
    id: "data-04",
    moduleId: "data-features",
    order: 4,
    minutes: 30,
    title: L("2.4 Scaling, encoding, and why units fight", "2.4 Escalado, encoding y por qué pelean las unidades"),
    summary: L(
      "Linear models care about scale. Categories need an honest encoding. Fit those rules on train only.",
      "A los modelos lineales les importa la escala. Las categorías necesitan un encoding honesto. Ajusta esas reglas solo en train.",
    ),
    theory: L(
      "A linear model adds weight × feature. If one column is income in cents (1_200_000) and another is “number of kids” (2), a weight of 0.001 on income can dominate a weight of 4 on kids — or the opposite — for reasons that have nothing to do with the world. Scaling puts features on a comparable footing so the weights are not just “who had the bigger raw number.”\n\nA common scale: subtract the train mean, divide by the train spread (standard deviation). Do that with numbers computed on train only. If you compute the mean on the whole table including test, you leaked test into the recipe.\n\nCategories are not numbers. “City = Austin” is not 3.2. One-hot encoding makes a 0/1 column per category you actually see in train. A new city at apply-time is not a secret extra column you invent from test. It is “unknown” — handle it on purpose (a dedicated unknown bucket, or a refusal).\n\nTrees (later) care less about scale. Linear models and neural nets care a lot. If you skip this and the linear model “doesn’t work,” you may have fed it a unit war, not a mystery.\n\nWrite the recipe: which columns get scaled, which get one-hot, and “fit on train, apply to test.” If that sentence is missing, the pipeline is a vibe.",
      "Un modelo lineal suma peso × característica. Si una columna es ingreso en centavos (1_200_000) y otra es «número de hijos» (2), un peso de 0.001 en ingreso puede dominar un peso de 4 en hijos — o al revés — por razones que no tienen que ver con el mundo. Escalar pone las características en un piso comparable para que los pesos no sean solo «quién tenía el número crudo más grande».\n\nUna escala común: resta la media de train, divide por la dispersión de train (desviación estándar). Hazlo con números calculados solo en train. Si calculas la media en toda la tabla incluyendo test, filtraste test a la receta.\n\nLas categorías no son números. «Ciudad = Austin» no es 3.2. One-hot hace una columna 0/1 por categoría que sí ves en train. Una ciudad nueva al aplicar no es una columna secreta que inventas desde test. Es «desconocida» — trátala a propósito (un cubo unknown, o un rechazo).\n\nLos árboles (luego) les importa menos la escala. A los lineales y a las redes les importa mucho. Si te saltas esto y el lineal «no funciona», puede que le hayas dado una guerra de unidades, no un misterio.\n\nEscribe la receta: qué columnas se escalan, cuáles van one-hot, y «ajusta en train, aplica a test». Si falta esa frase, el pipeline es una vibra.",
    ),
    theoryNote: L("Fit scalers and encoders on train. Apply them. Never refit on test.", "Ajusta scalers y encoders en train. Aplícalos. Nunca reajustes en test."),
    theoryFail: L("Min-max on the full CSV including test is quiet leakage.", "Min-max en el CSV completo incluyendo test es fuga silenciosa."),
    model: L(
      "Recipe card:\n\nNUMERIC → scale with train mean/spread.\nCATEGORY → one-hot from train values; unknown at apply is a named bucket or a refuse.\nLABEL → never scale into the features.\n\nOrder: split first, then fit the recipe on train, then transform test with the frozen recipe.",
      "Tarjeta de receta:\n\nNUMÉRICO → escala con media/dispersión de train.\nCATEGORÍA → one-hot de valores de train; unknown al aplicar es cubo nombrado o rechazo.\nETIQUETA → nunca la escalas hacia las características.\n\nOrden: primero split, luego ajusta la receta en train, luego transforma test con la receta congelada.",
    ),
    example: L(
      "Loan file. Income in dollars, credit inquiries as a count, state as text. Split by application month. On train only: scale income and inquiries; one-hot the states that appeared in train; map a brand-new state in test to “other.” If you one-hot using states that only exist in test, you built a column the model never learned — and you peeked.\n\nA teammate min-max scaled income on all rows before the split because “that’s what the blog did.” Test information is now inside the train features. The notebook looks tidy. The check is dead.",
      "Expediente de crédito. Ingreso en dólares, consultas como conteo, estado como texto. Parte por mes de solicitud. Solo en train: escala ingreso y consultas; one-hot de estados que salieron en train; un estado nuevo en test va a «other». Si haces one-hot con estados que solo existen en test, construiste una columna que el modelo nunca aprendió — y miraste.\n\nUn compañero hizo min-max del ingreso en todas las filas antes del split porque «así estaba el blog». La información de test ya está dentro de las features de train. El notebook se ve limpio. El check está muerto.",
    ),
    sim: {
      desc: L("Keep scale/encode honest: train-only recipes.", "Mantén escala/encode honestos: recetas solo de train."),
      result: L("You froze the recipe on train.", "Congelaste la receta en train."),
      steps: [
        step("step-1", "When do you compute the mean for scaling?", "¿Cuándo calculas la media para escalar?", "Train only, after the split.", "Solo train, después del split.", ["On the full CSV including test", "En el CSV completo incluyendo test"], ["On train after you split", "En train después de partir"], ["After you like the test score", "Después de que te guste el score de test"], "b"),
        step("step-2", "A city that never appeared in train shows up at apply. You:", "Una ciudad que nunca salió en train aparece al aplicar. Tú:", "Unknown bucket or refuse — not a new one-hot from test.", "Cubo unknown o rechazo — no un one-hot nuevo desde test.", ["Add a new one-hot column from test and refit", "Agregas one-hot nuevo desde test y reajustas"], ["Map it to a planned unknown/other bucket (or refuse)", "La mapeas a un cubo unknown/other planeado (o rechazas)"], ["Set the label to 1", "Pones la etiqueta en 1"], "b"),
        step("step-3", "Trees vs linear models on raw dollars vs counts:", "Árboles vs lineales con dólares crudos vs conteos:", "Linear models care more about scale.", "A los lineales les importa más la escala.", ["Linear models usually care more about scale than trees", "A los lineales suele importarles más la escala que a los árboles"], ["Neither ever cares", "A ninguno le importa"], ["Only GPUs care", "Solo les importa a las GPU"], "a"),
      ],
    },
    check: [
      q("q1", "Scaling should be fit:", "El escalado debe ajustarse:", "Train only.", "Solo train.", ["On train after the split", "En train después del split"], ["On train+test together for “stability”", "En train+test juntos por «estabilidad»"], ["On the label", "En la etiqueta"], "a"),
      q("q2", "One-hot encoding turns a category into:", "One-hot convierte una categoría en:", "0/1 columns from train values.", "Columnas 0/1 de valores de train.", ["A single 3.2", "Un solo 3.2"], ["0/1 columns for values seen in train", "Columnas 0/1 para valores vistos en train"], ["The label", "La etiqueta"], "b"),
      q("q3", "Computing min/max on the whole file before splitting is:", "Calcular min/max en todo el archivo antes de partir es:", "Leakage.", "Fuga.", ["A best practice", "Una mejor práctica"], ["Leakage of test into the recipe", "Fuga de test hacia la receta"], ["Required for trees", "Requerido para árboles"], "b"),
      q("q4", "A brand-new category at apply time should:", "Una categoría nueva al aplicar debe:", "Unknown or refuse.", "Unknown o rechazo.", ["Silently become a new train column", "Volverse en silencio una columna nueva de train"], ["Hit a planned unknown bucket or a refuse path", "Caer en un cubo unknown planeado o en un rechazo"], ["Set the intercept to 0", "Poner el intercepto en 0"], "b"),
      q("q5", "Why scale for a linear model?", "¿Por qué escalar en un lineal?", "So weights are not a unit war.", "Para que los pesos no sean una guerra de unidades.", ["So weights are not dominated by whoever had the bigger raw units", "Para que los pesos no los domine quien tenía unidades crudas más grandes"], ["Because trees require it", "Porque los árboles lo exigen"], ["To hide leakage", "Para esconder fuga"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-data-04", "Scale and encode scored lab", "Laboratorio calificado de escala y encoding", [
      q("q1", "Fit the scaler:", "Ajusta el scaler:", "", "", ["On test first", "En test primero"], ["On train only", "Solo en train"], ["On the label mean", "En la media de la etiqueta"], "b"),
      q("q2", "One-hot a state using test-only values is:", "Hacer one-hot de un estado con valores solo de test es:", "", "", ["Peeking", "Mirar"], ["Required", "Requerido"], ["Unsupervised", "No supervisado"], "a"),
      q("q3", "Income in cents vs kids as a count, unscaled, in a linear model:", "Ingreso en centavos vs hijos como conteo, sin escalar, en un lineal:", "", "", ["Always fair", "Siempre justo"], ["Can become a unit war the weights cannot honestly referee", "Puede volverse una guerra de unidades que los pesos no pueden arbitrar con honestidad"], ["Illegal in Python", "Ilegal en Python"], "b"),
    ]),
    reflect: L(
      "On a table you know: which columns would you scale, which would you one-hot, and when would you fit that recipe?",
      "En una tabla que conozcas: ¿qué columnas escalarías, cuáles irían one-hot, y cuándo ajustarías esa receta?",
    ),
  }),
];

export const extraTraining = [
  teaching({
    id: "train-04",
    moduleId: "model-training",
    order: 4,
    minutes: 32,
    title: L("3.4 Loss and gradient descent (with numbers)", "3.4 Pérdida y descenso por gradiente (con números)"),
    summary: L(
      "Loss is how wrong the guess was. Gradient descent nudges weights to make that wrongness smaller — on train, not by magic.",
      "La pérdida es qué tan mal estuvo la conjetura. El descenso por gradiente empuja pesos para achicar ese error — en train, no por magia.",
    ),
    theory: L(
      "You already know a linear guess: intercept + weight × feature. Training is how those numbers move.\n\nLoss is a score for “how wrong.” For a number-guess (regression), a simple loss is squared error: (prediction − truth)². If you guessed 6 and the truth is 10, error is −4, squared loss is 16. Guess 9, loss is 1. Smaller is better on that row.\n\nGradient descent is a stubborn nudge. Look at how loss changes if you wiggle a weight. Move the weight a little in the direction that would have made loss smaller. Repeat. The “little” is the learning rate. Too big: you jump over the good region. Too small: you crawl forever.\n\nTiny walk. Feature x=3, truth y=10, current weight w=2, intercept=0. Prediction = 6. Loss = (6−10)² = 16. The guess is too low, so you want a bigger weight. After a nudge, w might become 2.4. New prediction 7.2. Still low, still nudging. That is the loop. A library is this loop on a lot of rows.\n\nThis loop does not know your warehouse. It only sees the loss you defined on the rows you fed it. If the loss ignores the expensive error, descent will happily optimize the cheap one.\n\nYou still split first. Descent on all rows including test is not training. It is peeking with extra steps.",
      "Ya conoces una conjetura lineal: intercepto + peso × característica. Entrenar es cómo se mueven esos números.\n\nLa pérdida es un score de «qué tan mal». Para adivinar un número (regresión), una pérdida simple es error al cuadrado: (predicción − verdad)². Si conjeturaste 6 y la verdad es 10, el error es −4, la pérdida al cuadrado es 16. Conjetura 9, pérdida 1. Más chico es mejor en esa fila.\n\nEl descenso por gradiente es un empujón terco. Mira cómo cambia la pérdida si mueves un peso. Mueve el peso un poco hacia donde la pérdida habría sido menor. Repite. El «poco» es la tasa de aprendizaje. Muy grande: te saltas la zona buena. Muy chica: gateas forever.\n\nCaminata chica. Característica x=3, verdad y=10, peso actual w=2, intercepto=0. Predicción = 6. Pérdida = (6−10)² = 16. La conjetura está baja, quieres un peso más grande. Tras un empujón, w puede ser 2.4. Nueva predicción 7.2. Sigue baja, sigue empujando. Ese es el loop. Una librería es este loop en muchas filas.\n\nEste loop no conoce tu almacén. Solo ve la pérdida que definiste en las filas que le diste. Si la pérdida ignora el error caro, el descenso optimizará feliz el barato.\n\nAún partes primero. Descenso en todas las filas incluyendo test no es entrenar. Es mirar con pasos extra.",
    ),
    theoryNote: L("Name the loss in units of the mistake you care about, then let descent run on train.", "Nombra la pérdida en unidades del error que te importa, luego deja correr el descenso en train."),
    theoryFail: L("A tiny train loss with a wrecked test is memorization with a fancy name.", "Una pérdida de train chica con test destrozado es memorización con nombre fancy."),
    model: L(
      "Loop on a sticky note:\n\n1) Predict with current weights.\n2) Compute loss vs the label.\n3) Nudge each weight a little to reduce that loss.\n4) Repeat on train. Stop using a sealed check, not when train loss hits zero.\n\nLearning rate too big → bouncing. Too small → nap. Wrong loss → the wrong mistake gets optimized.",
      "Loop en una nota:\n\n1) Predice con los pesos actuales.\n2) Calcula pérdida vs la etiqueta.\n3) Empuja cada peso un poco para bajar esa pérdida.\n4) Repite en train. Para con un check sellado, no cuando la pérdida de train llegue a cero.\n\nTasa muy grande → rebote. Muy chica → siesta. Pérdida equivocada → se optimiza el error equivocado.",
    ),
    example: L(
      "Delivery-time guess. Truth is 40 minutes. Model says 25. Squared error is 225. The business actually hates late more than early. If your loss treats 15 minutes early the same as 15 minutes late, descent will not learn “don’t be late.” You need a loss (or a weight on late errors) that matches who pays.\n\nA team celebrated train loss going to 0.01. Test deliveries were still 20 minutes off. Descent did its job on the rows it saw. It did not see tomorrow.",
      "Conjetura de tiempo de entrega. Verdad 40 minutos. El modelo dice 25. Error al cuadrado 225. Al negocio le duele más el retraso que el adelanto. Si tu pérdida trata 15 minutos temprano igual que 15 tarde, el descenso no aprenderá «no llegues tarde». Necesitas una pérdida (o un peso en errores tarde) que calce con quién paga.\n\nUn equipo celebró pérdida de train en 0.01. En test las entregas seguían 20 minutos mal. El descenso hizo su trabajo en las filas que vio. No vio el mañana.",
    ),
    sim: {
      desc: L("Compute a loss and say which way to nudge.", "Calcula una pérdida y di hacia dónde empujar."),
      result: L("You treated descent as arithmetic, not a mood.", "Trataste el descenso como aritmética, no como un humor."),
      steps: [
        step("step-1", "Guess 4, truth 7. Squared error?", "Conjetura 4, verdad 7. ¿Error al cuadrado?", "(4−7)² = 9.", "(4−7)² = 9.", ["3", "3"], ["9", "9"], ["11", "11"], "b"),
        step("step-2", "Guess too low. For a positive feature, you usually nudge the weight:", "Conjetura demasiado baja. Con característica positiva, sueles empujar el peso:", "Up, so the guess grows.", "Hacia arriba, para que crezca la conjetura.", ["Down", "Hacia abajo"], ["To zero always", "Siempre a cero"], ["Up", "Hacia arriba"], "c"),
        step("step-3", "Train loss tiny, test wrecked means:", "Pérdida de train chica, test destrozado significa:", "Memorized train.", "Memorizó train.", ["The learning rate is morally good", "La tasa de aprendizaje es moralmente buena"], ["Memorization — descent did not see tomorrow", "Memorización — el descenso no vio el mañana"], ["Ship", "Publica"], "b"),
      ],
    },
    check: [
      q("q1", "Squared error for guess 10, truth 6 is:", "Error al cuadrado si conjetura 10 y verdad 6 es:", "16.", "16.", ["4", "4"], ["16", "16"], ["60", "60"], "b"),
      q("q2", "Gradient descent nudges weights to:", "El descenso por gradiente empuja pesos para:", "Reduce the loss you defined.", "Bajar la pérdida que definiste.", ["Reduce the loss you defined (on the data you gave it)", "Bajar la pérdida que definiste (en los datos que le diste)"], ["Understand the warehouse", "Entender el almacén"], ["Guarantee a good test", "Garantizar un buen test"], "a"),
      q("q3", "Learning rate too large tends to:", "Una tasa de aprendizaje muy grande tiende a:", "Overshoot.", "Pasarse.", ["Overshoot and bounce", "Pasarse y rebotar"], ["Always find the global truth", "Siempre hallar la verdad global"], ["Delete leakage", "Borrar la fuga"], "a"),
      q("q4", "If late is worse than early, a symmetric squared error:", "Si tarde es peor que temprano, un error al cuadrado simétrico:", "Optimizes the wrong pain.", "Optimiza el dolor equivocado.", ["Automatically respects that", "Lo respeta en automático"], ["Treats both the same — so it may not learn “don’t be late”", "Trata ambos igual — así que puede no aprender «no llegues tarde»"], ["Is illegal", "Es ilegal"], "b"),
      q("q5", "Run descent:", "Corre el descenso:", "On train, after split.", "En train, después del split.", ["On train after you split", "En train después de partir"], ["On test until it looks good", "En test hasta que se vea bien"], ["On the label only", "Solo en la etiqueta"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-train-04", "Loss and descent scored lab", "Laboratorio calificado de pérdida y descenso", [
      q("q1", "Guess 1, truth 4. Squared error?", "Conjetura 1, verdad 4. ¿Error al cuadrado?", "", "", ["3", "3"], ["9", "9"], ["5", "5"], "b"),
      q("q2", "Descent sees:", "El descenso ve:", "", "", ["Your loss on the rows you fed it", "Tu pérdida en las filas que le diste"], ["The true causal graph", "El grafo causal verdadero"], ["Next quarter automatically", "El próximo trimestre en automático"], "a"),
      q("q3", "Stop training when:", "Para de entrenar cuando:", "", "", ["Train loss is exactly 0", "La pérdida de train es exactamente 0"], ["A sealed check says further train gains are not helping the world you care about", "Un check sellado dice que más ganancias en train no ayudan al mundo que te importa"], ["The GPU is bored", "La GPU está aburrida"], "b"),
    ]),
    reflect: L(
      "For a real number you would guess: what is one row’s guess vs truth, what is the squared error, and which mistake should cost more?",
      "Para un número real que adivinarías: ¿cuál es conjetura vs verdad en una fila, cuál es el error al cuadrado, y qué error debería costar más?",
    ),
  }),
  teaching({
    id: "train-05",
    moduleId: "model-training",
    order: 5,
    minutes: 28,
    title: L("3.5 Regularization: shrinking so it cannot memorize as easily", "3.5 Regularización: encoger para que no memorice tan fácil"),
    summary: L(
      "A penalty on big weights makes the model prefer simpler guesses. It is a brake, not a moral victory.",
      "Una penalización a pesos grandes hace que el modelo prefiera conjeturas más simples. Es un freno, no una victoria moral.",
    ),
    theory: L(
      "If a linear model has lots of features, it can assign a wild weight to a noisy column and “explain” train perfectly. Regularization adds a tax on large weights so the cheap story is “keep weights smaller unless they really help.”\n\nL2 (ridge) taxes the square of weights — it shrinks them toward zero but rarely makes them exactly zero. L1 (lasso) taxes the absolute value — it can drive some weights to exactly zero, which is a built-in “ignore this column.” Elastic net mixes both.\n\nThe tax strength is a hyperparameter. Too weak: you still memorize. Too strong: everything shrinks toward a dull guess (underfit). You pick it on a validation slice, not on the sealed test.\n\nRegularization is not ethics. A shrunk model can still be unfair or leaked. It is a capacity brake.\n\nNeural nets use cousins of this idea (weight decay, dropout). Same job: make memorizing the training file more expensive.",
      "Si un modelo lineal tiene muchas características, puede ponerle un peso salvaje a una columna ruidosa y «explicar» train perfecto. La regularización pone un impuesto a pesos grandes para que la historia barata sea «mantén pesos más chicos salvo que de verdad ayuden».\n\nL2 (ridge) cobra el cuadrado de los pesos — los encoge hacia cero pero rara vez los deja en cero exacto. L1 (lasso) cobra el valor absoluto — puede dejar algunos pesos en cero exacto, un «ignora esta columna» de fábrica. Elastic net mezcla ambos.\n\nLa fuerza del impuesto es un hiperparámetro. Muy débil: igual memorizas. Muy fuerte: todo se encoge hacia una conjetura sosa (subajuste). Lo eliges en un slice de validación, no en el test sellado.\n\nLa regularización no es ética. Un modelo encogido igual puede ser injusto o filtrado. Es un freno de capacidad.\n\nLas redes usan primos de esta idea (weight decay, dropout). El mismo trabajo: hacer más caro memorizar el archivo de train.",
    ),
    theoryNote: L("Tune the tax on validation. Do not celebrate a tiny train loss after turning the tax off.", "Ajusta el impuesto en validación. No celebres una pérdida de train chica después de apagar el impuesto."),
    theoryFail: L("L1 is not a fairness tool. Zeroing a proxy can still leave a louder proxy.", "L1 no es una herramienta de equidad. Poner en cero un proxy puede dejar otro más ruidoso."),
    model: L(
      "Picture a budget: every large weight costs extra. The model may only “spend” on columns that reduce loss enough to justify the tax.\n\nL2 = shrink. L1 = shrink and maybe drop. Strength too high = bland underfit. Strength too low = the noisy column still gets a megaphone.",
      "Imagina un presupuesto: cada peso grande cuesta extra. El modelo solo «gasta» en columnas que bajen la pérdida lo suficiente para pagar el impuesto.\n\nL2 = encoger. L1 = encoger y tal vez tirar. Fuerza muy alta = subajuste soso. Fuerza muy baja = la columna ruidosa igual tiene megáfono.",
    ),
    example: L(
      "A marketing table has 400 sparse flags. Without a tax, a linear model memorizes rare flags that appeared three times in train. With a moderate L2, those wild weights shrink and test stops looking cursed. With huge L1, half the flags go to zero — including one you actually needed. Validation is how you notice.\n\nA team turned regularization off “so the model can express itself.” Train soared. Test fell over. The model expressed the noise.",
      "Una tabla de marketing tiene 400 flags ralos. Sin impuesto, un lineal memoriza flags raros que salieron tres veces en train. Con un L2 moderado, esos pesos salvajes se encogen y el test deja de verse maldito. Con L1 enorme, la mitad de los flags van a cero — incluido uno que sí necesitabas. La validación es cómo te das cuenta.\n\nUn equipo apagó la regularización «para que el modelo se exprese». Train se disparó. Test se cayó. El modelo expresó el ruido.",
    ),
    sim: {
      desc: L("Pick the brake that matches the failure.", "Elige el freno que calza con el fallo."),
      result: L("You treated regularization as a tax, not a vibe.", "Trataste la regularización como un impuesto, no como una vibra."),
      steps: [
        step("step-1", "Wild weights on rare flags, train perfect, test bad. First brake to try:", "Pesos salvajes en flags raros, train perfecto, test mal. Primer freno a probar:", "A weight tax (regularization), plus a sealed check.", "Un impuesto a pesos (regularización), más un check sellado.", ["Delete the test set", "Borrar el test"], ["Regularization (a tax on large weights)", "Regularización (impuesto a pesos grandes)"], ["Add the label as a feature", "Agregar la etiqueta como característica"], "b"),
        step("step-2", "L1 vs L2: which can zero a weight exactly?", "L1 vs L2: ¿cuál puede dejar un peso en cero exacto?", "L1.", "L1.", ["L2 only", "Solo L2"], ["Neither", "Ninguno"], ["L1", "L1"], "c"),
        step("step-3", "Tune the tax strength on:", "Ajusta la fuerza del impuesto en:", "Validation, not sealed test.", "Validación, no el test sellado.", ["The sealed test until it looks pretty", "El test sellado hasta que se vea bonito"], ["A validation slice", "Un slice de validación"], ["Production logs live", "Logs de producción en vivo"], "b"),
      ],
    },
    check: [
      q("q1", "Regularization’s job is to:", "El trabajo de la regularización es:", "Tax large weights.", "Cobrar pesos grandes.", ["Tax large weights so memorizing train is more expensive", "Cobrar pesos grandes para que memorizar train sea más caro"], ["Prove fairness", "Probar equidad"], ["Replace a test set", "Reemplazar un test"], "a"),
      q("q2", "L2 typically:", "L2 típicamente:", "Shrinks, rarely zeros.", "Encoge, rara vez pone en cero.", ["Zeros many weights exactly", "Pone muchos pesos en cero exacto"], ["Shrinks weights toward zero", "Encoge pesos hacia cero"], ["Deletes the intercept always", "Siempre borra el intercepto"], "b"),
      q("q3", "Too much regularization looks like:", "Demasiada regularización se ve como:", "Underfit.", "Subajuste.", ["Underfit — a dull guess", "Subajuste — una conjetura sosa"], ["Perfect test forever", "Test perfecto para siempre"], ["Leakage success", "Éxito de fuga"], "a"),
      q("q4", "Dropout / weight decay in nets are:", "Dropout / weight decay en redes son:", "Cousins of the same brake.", "Primos del mismo freno.", ["Proof the net understands", "Prueba de que la red entiende"], ["Cousins of regularization — memorizing train costs more", "Primos de la regularización — memorizar train cuesta más"], ["A substitute for labels", "Un sustituto de etiquetas"], "b"),
      q("q5", "Turning regularization off to “let it express itself” often:", "Apagar la regularización para «dejarlo expresarse» a menudo:", "Memorizes noise.", "Memoriza ruido.", ["Fixes leakage", "Arregla la fuga"], ["Lets the model memorize noise", "Deja que el modelo memorice ruido"], ["Is required by logistic regression", "Lo exige la regresión logística"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-train-05", "Regularization scored lab", "Laboratorio calificado de regularización", [
      q("q1", "A tax on large weights is called:", "Un impuesto a pesos grandes se llama:", "", "", ["Regularization", "Regularización"], ["Reinforcement", "Refuerzo"], ["Ranking", "Ranking"], "a"),
      q("q2", "Pick the tax strength on:", "Elige la fuerza del impuesto en:", "", "", ["Sealed test", "Test sellado"], ["Validation", "Validación"], ["The CEO’s birthday", "El cumpleaños del CEO"], "b"),
      q("q3", "Regularization replaces:", "La regularización reemplaza:", "", "", ["Nothing — you still need an honest split and a real check", "Nada — igual necesitas un split honesto y un check real"], ["Ethics review", "Revisión ética"], ["The need for features", "La necesidad de características"], "a"),
    ]),
    reflect: L(
      "On a wide table you know: which noisy columns would you want a tax to shrink, and how would you know you over-shrunk?",
      "En una tabla ancha que conozcas: ¿qué columnas ruidosas querrías que un impuesto encogiera, y cómo sabrías que encogiste de más?",
    ),
  }),
  teaching({
    id: "train-06",
    moduleId: "model-training",
    order: 6,
    minutes: 32,
    title: L("3.6 Trees, forests, and boosting", "3.6 Árboles, bosques y boosting"),
    summary: L(
      "A tree asks yes/no questions and lands in a leaf. A forest votes. Boosting lets the next tree fix the last tree’s misses.",
      "Un árbol hace preguntas sí/no y cae en una hoja. Un bosque vota. El boosting deja que el siguiente árbol arregle los misses del anterior.",
    ),
    theory: L(
      "A decision tree is a flowchart the data wrote. At each split it asks a question like “hours_open > 4?” Yes goes left, no goes right, until a leaf. The leaf’s answer is usually the average (regression) or the majority class (classification) of the training rows that landed there.\n\nTrees can model “if weekend AND after 5pm” without you multiplying those columns by hand. They also overfit: a deep tree can give each row its own leaf. That is memorization with branches.\n\nA random forest grows many trees on different slices/columns and averages their votes. One overfit tree is loud. Fifty slightly different trees are a committee.\n\nBoosting (gradient boosting, XGBoost-class tools) builds trees in sequence. The next tree is trained to fix what the current committee still gets wrong. It is powerful and easy to overfit if you add trees forever. You still need a validation slice and a sealed test.\n\nTrees care less about scaling than linear models. They still care about leakage, honest splits, and the decision. A boosted leak is a faster leak.\n\nWhen to prefer trees: mixed types, messy interactions, you want a strong tabular baseline before you reach for a net. When to prefer linear: you need a napkin formula, a tiny data set, or a story like “each extra hour adds about $12.”",
      "Un árbol de decisión es un flujograma que escribieron los datos. En cada corte pregunta algo como «¿horas_abierta > 4?». Sí va a la izquierda, no a la derecha, hasta una hoja. La respuesta de la hoja suele ser el promedio (regresión) o la clase mayoritaria (clasificación) de las filas de train que cayeron ahí.\n\nLos árboles pueden modelar «si fin de semana Y después de las 5» sin que tú multipliques esas columnas a mano. También sobreajustan: un árbol profundo puede darle a cada fila su propia hoja. Eso es memorización con ramas.\n\nUn random forest crece muchos árboles en distintos slices/columnas y promedia sus votos. Un árbol sobreajustado es ruidoso. Cincuenta árboles un poco distintos son un comité.\n\nBoosting (gradient boosting, herramientas tipo XGBoost) arma árboles en secuencia. El siguiente se entrena para arreglar lo que el comité aún falla. Es poderoso y fácil de sobreajustar si agregas árboles forever. Igual necesitas validación y test sellado.\n\nA los árboles les importa menos el escalado que a los lineales. Igual les importa la fuga, los splits honestos y la decisión. Un leak con boosting es un leak más rápido.\n\nCuándo preferir árboles: tipos mezclados, interacciones revueltas, quieres un baseline tabular fuerte antes de ir a una red. Cuándo preferir lineal: necesitas fórmula de servilleta, pocos datos, o una historia tipo «cada hora extra suma unos $12».",
    ),
    theoryNote: L("Use a tree/forest as a serious tabular baseline. Then ask whether a net earns its extra complexity.", "Usa un árbol/bosque como baseline tabular serio. Luego pregunta si una red se gana su complejidad extra."),
    theoryFail: L("A 40-level tree with one row per leaf is a lookup table, not a model.", "Un árbol de 40 niveles con una fila por hoja es una tabla de búsqueda, no un modelo."),
    model: L(
      "One tree = questions until a leaf.\nMany trees voting = forest.\nNext tree fixing leftovers = boosting.\n\nDepth / number of trees are capacity. Capacity without a sealed check is a memorization machine.\n\nLinear = napkin. Tree = flowchart. Forest/boost = committee. Pick on purpose.",
      "Un árbol = preguntas hasta una hoja.\nMuchos árboles votando = bosque.\nSiguiente árbol arreglando restos = boosting.\n\nProfundidad / número de árboles son capacidad. Capacidad sin check sellado es una máquina de memorizar.\n\nLineal = servilleta. Árbol = flujograma. Bosque/boost = comité. Elige a propósito.",
    ),
    example: L(
      "Same-day sales. A tree might split “is_weekend?” then “hour > 16?” and land on a leaf that averages $180. A linear model would need you to invent the weekend×hour column. A forest averages many such flowcharts so one weird holiday in train cannot own the answer.\n\nA team grew 5,000 boosting rounds until train was perfect. Validation had already peaked at round 120. They shipped round 5,000 because the log looked “more trained.” Test was worse than the linear napkin. More trees was not more true.",
      "Ventas del día. Un árbol podría partir «¿es_fin_de_semana?» y luego «¿hora > 16?» y caer en una hoja que promedia $180. Un lineal necesitaría que inventes la columna fin_de_semana×hora. Un bosque promedia muchos flujogramas para que un feriado raro en train no sea dueño de la respuesta.\n\nUn equipo creció 5,000 rondas de boosting hasta que train quedó perfecto. La validación ya había pico en la ronda 120. Publicaron la 5,000 porque el log se veía «más entrenado». El test fue peor que la servilleta lineal. Más árboles no fue más verdad.",
    ),
    sim: {
      desc: L("Tell tree, forest, and boosting apart — and when to stop adding trees.", "Distingue árbol, bosque y boosting — y cuándo dejar de agregar árboles."),
      result: L("You picked a flowchart vs a committee on purpose.", "Elegiste flujograma vs comité a propósito."),
      steps: [
        step("step-1", "A single flowchart of feature questions ending in a leaf is:", "Un solo flujograma de preguntas de características que termina en una hoja es:", "A decision tree.", "Un árbol de decisión.", ["A transformer", "Un transformer"], ["A decision tree", "Un árbol de decisión"], ["Gradient descent itself", "El descenso por gradiente en sí"], "b"),
        step("step-2", "Many trees voting to average out one noisy tree is:", "Muchos árboles votando para promediar un árbol ruidoso es:", "A forest.", "Un bosque.", ["A random forest (committee)", "Un random forest (comité)"], ["Logistic squash only", "Solo el aplastado logístico"], ["Leakage", "Fuga"], "a"),
        step("step-3", "Validation peaked at 120 boosting rounds. You should ship:", "La validación pico en 120 rondas de boosting. Debes publicar:", "Near the peak, not “more trained.”", "Cerca del pico, no «más entrenado».", ["Round 5,000 because the log is longer", "La ronda 5,000 porque el log es más largo"], ["A model near the validation peak", "Un modelo cerca del pico de validación"], ["No model ever", "Ningún modelo nunca"], "b"),
      ],
    },
    check: [
      q("q1", "A tree leaf’s regression answer is usually:", "La respuesta de regresión de una hoja suele ser:", "Average of rows in the leaf.", "Promedio de filas en la hoja.", ["The average of training rows that landed there", "El promedio de filas de train que cayeron ahí"], ["Always the intercept of a linear model", "Siempre el intercepto de un lineal"], ["A random GPU number", "Un número aleatorio de GPU"], "a"),
      q("q2", "Deep trees overfit by:", "Los árboles profundos sobreajustan al:", "One row per leaf.", "Una fila por hoja.", ["Sharing one leaf for the whole dataset always", "Compartir una hoja para todo el dataset siempre"], ["Giving tiny groups (even one row) their own leaf", "Dar a grupos chicos (hasta una fila) su propia hoja"], ["Scaling features", "Escalar características"], "b"),
      q("q3", "Boosting builds the next tree to:", "Boosting arma el siguiente árbol para:", "Fix leftover errors.", "Arreglar errores que quedan.", ["Fix what the current committee still gets wrong", "Arreglar lo que el comité actual aún falla"], ["Delete the test set", "Borrar el test"], ["Guarantee fairness", "Garantizar equidad"], "a"),
      q("q4", "Prefer a linear napkin when you need:", "Prefiere una servilleta lineal cuando necesitas:", "A story in units.", "Una historia en unidades.", ["A story like “each extra hour adds about $12”", "Una historia tipo «cada hora extra suma unos $12»"], ["Maximum interaction hunting with no check", "Cazar interacciones al máximo sin check"], ["A 40-level lookup table", "Una tabla de búsqueda de 40 niveles"], "a"),
      q("q5", "A boosted model trained on leaked columns is:", "Un modelo con boosting entrenado en columnas filtradas es:", "A faster leak.", "Un leak más rápido.", ["Safe because trees are “nonlinear”", "Seguro porque los árboles son «no lineales»"], ["Still a leak — usually a faster one", "Sigue siendo fuga — suele ser más rápida"], ["Unsupervised", "No supervisado"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-train-06", "Trees and boosting scored lab", "Laboratorio calificado de árboles y boosting", [
      q("q1", "Weekend AND after 5pm without hand-built columns is easiest in:", "Fin de semana Y después de las 5 sin columnas a mano es más fácil en:", "", "", ["A tree-style split", "Un corte estilo árbol"], ["A one-weight linear model with no extra feature", "Un lineal de un peso sin característica extra"], ["A random number", "Un número aleatorio"], "a"),
      q("q2", "A forest is:", "Un bosque es:", "", "", ["One infinitely deep tree", "Un árbol infinitamente profundo"], ["Many trees whose votes are combined", "Muchos árboles cuyos votos se combinan"], ["A neural net with extra GPUs", "Una red con GPU extra"], "b"),
      q("q3", "More boosting rounds after validation peaked:", "Más rondas de boosting después del pico de validación:", "", "", ["Are required", "Son obligatorias"], ["Often overfit", "A menudo sobreajustan"], ["Remove leakage", "Quitan la fuga"], "b"),
    ]),
    reflect: L(
      "For a table you know: would you start with a linear napkin or a tree/forest baseline, and what would make you stop adding trees?",
      "Para una tabla que conozcas: ¿empezarías con servilleta lineal o con baseline de árbol/bosque, y qué te haría dejar de agregar árboles?",
    ),
  }),
];

export const extraNeural = [
  teaching({
    id: "neural-04",
    moduleId: "neural-networks",
    order: 4,
    minutes: 32,
    title: L("5.4 Neurons, activations, and backpropagation", "5.4 Neuronas, activaciones y backpropagation"),
    summary: L(
      "A neuron is a weighted sum plus a bend. Backprop sends the error backward so every weight can take a nudge.",
      "Una neurona es una suma ponderada más una doblez. Backprop manda el error hacia atrás para que cada peso reciba un empujón.",
    ),
    theory: L(
      "A single neuron is the linear model you already computed, plus a bend called an activation. Weighted sum first: z = intercept + w1×x1 + w2×x2. Then activation: a common one is ReLU — if z is positive, keep it; if z is negative, emit 0. That bend is why stacked neurons can draw curves instead of one straight line.\n\nA layer is a bunch of neurons looking at the same inputs with different weights. Stack layers and you get a net. The last layer’s numbers become the decision (a guess, or a squash toward classes).\n\nBackpropagation is gradient descent with extra bookkeeping. You compute loss at the output, then send “how much this was wrong” backward through each layer so every weight gets a nudge. Same idea as the tiny walk in 3.4 — just more weights.\n\nNone of this is understanding. It is a pile of nudges. If the labels are leaked or the loss ignores the expensive error, backprop will diligently learn the wrong job.\n\nVanishing/exploding gradients are what it feels like when the backward signal dies or blows up in a deep stack. People pick activations, normalization, and residual links to keep that signal usable. That is engineering, not sentience.",
      "Una sola neurona es el modelo lineal que ya calculaste, más una doblez llamada activación. Primero la suma ponderada: z = intercepto + w1×x1 + w2×x2. Luego la activación: una común es ReLU — si z es positivo, déjalo; si es negativo, emite 0. Esa doblez es por qué neuronas apiladas pueden dibujar curvas en vez de una sola recta.\n\nUna capa es un montón de neuronas mirando las mismas entradas con pesos distintos. Apila capas y tienes una red. Los números de la última capa se vuelven la decisión (una conjetura, o un aplastado hacia clases).\n\nBackpropagation es descenso por gradiente con contabilidad extra. Calculas la pérdida a la salida, luego mandas «qué tanto estuvo mal» hacia atrás por cada capa para que cada peso reciba un empujón. La misma idea de la caminata de 3.4 — solo más pesos.\n\nNada de esto es comprensión. Es un montón de empujones. Si las etiquetas filtraron o la pérdida ignora el error caro, backprop aprenderá con diligencia el trabajo equivocado.\n\nGradientes que se desvanecen o explotan es lo que se siente cuando la señal de atrás se muere o se infla en una pila profunda. La gente elige activaciones, normalización y conexiones residuales para que esa señal sirva. Eso es ingeniería, no consciencia.",
    ),
    theoryNote: L("Write one neuron by hand (sum + ReLU) before you stack seven layers.", "Escribe una neurona a mano (suma + ReLU) antes de apilar siete capas."),
    theoryFail: L("“We used backprop” is not a check. Tomorrow’s cases are the check.", "«Usamos backprop» no es un check. Los casos de mañana sí lo son."),
    model: L(
      "One neuron card:\n\nz = intercept + weights · inputs\na = ReLU(z)  →  max(z, 0)\n\nStack those. At the end, compute loss. Send the error backward (backprop). Nudge. Repeat on train.\n\nIf you cannot compute one ReLU neuron, a 50-layer diagram is a poster.",
      "Tarjeta de una neurona:\n\nz = intercepto + pesos · entradas\na = ReLU(z)  →  max(z, 0)\n\nApila eso. Al final, calcula pérdida. Manda el error hacia atrás (backprop). Empuja. Repite en train.\n\nSi no puedes calcular una neurona ReLU, un diagrama de 50 capas es un póster.",
    ),
    example: L(
      "z = −2 + 3×1 + 1×0 = 1. ReLU(1) = 1. Another neuron: z = 4 + (−5)×1 = −1. ReLU(−1) = 0. That second neuron is “off” for this row. A layer is many of those in parallel.\n\nA factory-scratch net that backprops on photos taken only in daylight will look brilliant in the notebook and fail on the night shift. The math ran. The world moved.",
      "z = −2 + 3×1 + 1×0 = 1. ReLU(1) = 1. Otra neurona: z = 4 + (−5)×1 = −1. ReLU(−1) = 0. Esa segunda neurona está «apagada» en esta fila. Una capa es muchas de esas en paralelo.\n\nUna red de rayones de fábrica que hace backprop solo con fotos de día se ve brillante en el notebook y falla en el turno de noche. La matemática corrió. El mundo se movió.",
    ),
    sim: {
      desc: L("Compute one neuron, then say what backprop is for.", "Calcula una neurona, luego di para qué es backprop."),
      result: L("You computed a ReLU and named backprop as a nudge, not a mind.", "Calculaste un ReLU y nombraste backprop como empujón, no como mente."),
      steps: [
        step("step-1", "z = 2 + (−4)×1. ReLU(z) is:", "z = 2 + (−4)×1. ReLU(z) es:", "z=−2, ReLU=0.", "z=−2, ReLU=0.", ["−2", "−2"], ["0", "0"], ["2", "2"], "b"),
        step("step-2", "z = 0.5. ReLU(z) is:", "z = 0.5. ReLU(z) es:", "Keep the positive.", "Deja lo positivo.", ["0", "0"], ["0.5", "0.5"], ["−0.5", "−0.5"], "b"),
        step("step-3", "Backprop exists to:", "Backprop existe para:", "Send error backward so weights can nudge.", "Mandar el error atrás para que los pesos empujen.", ["Make the net a person", "Volver la red una persona"], ["Send the output error backward so each weight can take a nudge", "Mandar el error de salida hacia atrás para que cada peso reciba un empujón"], ["Delete the need for labels", "Borrar la necesidad de etiquetas"], "b"),
      ],
    },
    check: [
      q("q1", "A neuron is:", "Una neurona es:", "Sum plus activation.", "Suma más activación.", ["A weighted sum plus an activation", "Una suma ponderada más una activación"], ["A legal contract", "Un contrato legal"], ["Always a transformer", "Siempre un transformer"], "a"),
      q("q2", "ReLU(−3) is:", "ReLU(−3) es:", "0.", "0.", ["−3", "−3"], ["0", "0"], ["3", "3"], "b"),
      q("q3", "Backpropagation is:", "Backpropagation es:", "GD with a backward pass.", "GD con pase atrás.", ["Gradient descent with a backward pass of the error", "Descenso por gradiente con un pase atrás del error"], ["Proof of understanding", "Prueba de comprensión"], ["A substitute for a test set", "Un sustituto de un test"], "a"),
      q("q4", "Stacking layers lets nets:", "Apilar capas deja que las redes:", "Bend, not become people.", "Doblar, no volverse personas.", ["Draw more flexible input→output maps than one straight line", "Dibujar mapas entrada→salida más flexibles que una sola recta"], ["Skip labels", "Saltar etiquetas"], ["Guarantee night-shift photos work", "Garantizar que las fotos del turno de noche sirvan"], "a"),
      q("q5", "If the loss ignores the expensive error, backprop will:", "Si la pérdida ignora el error caro, backprop:", "Learn the cheap job.", "Aprenderá el trabajo barato.", ["Refuse to train", "Se negará a entrenar"], ["Diligently optimize the cheap error", "Optimizará con diligencia el error barato"], ["Call a human automatically", "Llamará a un humano en automático"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-neural-04", "Neuron and backprop scored lab", "Laboratorio calificado de neurona y backprop", [
      q("q1", "z=3, ReLU(z)=", "z=3, ReLU(z)=", "", "", ["0", "0"], ["3", "3"], ["−3", "−3"], "b"),
      q("q2", "A layer is:", "Una capa es:", "", "", ["Many neurons on the same inputs with different weights", "Muchas neuronas sobre las mismas entradas con pesos distintos"], ["One CSV column", "Una columna de CSV"], ["The test set", "El test"], "a"),
      q("q3", "Backprop without an honest loss is:", "Backprop sin una pérdida honesta es:", "", "", ["Still wisdom", "Igual sabiduría"], ["A diligent way to learn the wrong job", "Una forma diligente de aprender el trabajo equivocado"], ["Illegal", "Ilegal"], "b"),
    ]),
    reflect: L(
      "Compute one ReLU neuron for a tiny example from your world (invent weights). Then say what error you would send backward.",
      "Calcula una neurona ReLU para un ejemplo chico de tu mundo (inventa pesos). Luego di qué error mandarías hacia atrás.",
    ),
  }),
  teaching({
    id: "neural-05",
    moduleId: "neural-networks",
    order: 5,
    minutes: 30,
    title: L("5.5 Images: convolution (why a net can find a scratch anywhere)", "5.5 Imágenes: convolución (por qué una red puede hallar un rayón en cualquier lado)"),
    summary: L(
      "A convolution is a small filter that slides. The same scratch detector can fire in the corner or the center.",
      "Una convolución es un filtro chico que se desliza. El mismo detector de rayón puede disparar en la esquina o en el centro.",
    ),
    theory: L(
      "Pixels are a grid. If you flatten a 200×200 photo into 40,000 separate features, a plain linear model has to relearn “scratch” in every location. That is a waste, and it memorizes lighting in one corner.\n\nA convolutional filter is a tiny patch of weights (say 3×3) that slides across the image. At each stop it does a weighted sum of the local pixels. If the filter is a “dark line” detector, it can fire wherever that pattern appears. Weight sharing: the same 9 numbers are reused everywhere.\n\nStack convolutional layers and later filters can combine “edge” into “scratch-shaped blob.” Pooling (taking a max in a small window) makes the sketch a little robust to a shift of a few pixels.\n\nCNNs still need labels, an honest split (by part, by shift, by camera — not by random pixel row), and a check on the lighting you will actually see. A net that only saw daylight will not “understand night.” It never saw night.\n\nIf your problem is not a grid (most spreadsheets), a CNN is the wrong tool. Use tables tools for tables.",
      "Los píxeles son una grilla. Si aplastas una foto 200×200 en 40,000 características sueltas, un lineal tiene que reaprender «rayón» en cada lugar. Es un desperdicio, y memoriza la luz de una esquina.\n\nUn filtro convolucional es un parche chico de pesos (digamos 3×3) que se desliza por la imagen. En cada parada hace una suma ponderada de los píxeles locales. Si el filtro es un detector de «línea oscura», puede disparar donde aparezca ese patrón. Pesos compartidos: los mismos 9 números se reusan en todos lados.\n\nApila capas convolucionales y filtros más tarde pueden juntar «borde» en «mancha con forma de rayón». Pooling (tomar el máximo en una ventanita) hace el bosquejo un poco robusto a un corrimiento de pocos píxeles.\n\nLas CNN igual necesitan etiquetas, un split honesto (por pieza, por turno, por cámara — no por fila aleatoria de píxeles) y un check con la luz que sí vas a ver. Una red que solo vio de día no «entiende la noche». Nunca vio la noche.\n\nSi tu problema no es una grilla (la mayoría de las hojas de cálculo), una CNN es la herramienta equivocada. Usa herramientas de tablas para tablas.",
    ),
    theoryNote: L("Name the grid (pixels, not spreadsheet rows) before you reach for convolution.", "Nombra la grilla (píxeles, no filas de Excel) antes de ir a convolución."),
    theoryFail: L("A CNN on a customer table is a costume. Convolution wants a grid.", "Una CNN sobre una tabla de clientes es un disfraz. La convolución quiere una grilla."),
    model: L(
      "Filter = a tiny reusable detector.\nSlide = try it everywhere.\nStack = detectors of detectors.\nCheck = new lighting, new camera, new shift — not the same 200 photos shuffled.",
      "Filtro = un detector chico reutilizable.\nDeslizar = probarlo en todos lados.\nApilar = detectores de detectores.\nCheck = luz nueva, cámara nueva, turno nuevo — no las mismas 200 fotos barajadas.",
    ),
    example: L(
      "Line camera above a metal part. A 3×3 filter learns a dark streak. It fires on a scratch in the upper left and the lower right because the same weights slide. If you only train on parts from Station A’s camera and test on Station A’s camera, you have not tested Station B’s cheaper lens.\n\nA team flattened photos, trained a huge dense net, and called it computer vision. It memorized the conveyor’s bolt in the corner of every “defect” photo. Convolution would still need an honest split — but at least it would not need a new scratch detector per pixel.",
      "Cámara en línea sobre una pieza de metal. Un filtro 3×3 aprende una raya oscura. Dispara en un rayón arriba a la izquierda y abajo a la derecha porque los mismos pesos se deslizan. Si solo entrenas con la cámara de la estación A y testeas con la A, no testeaste el lente más barato de la B.\n\nUn equipo aplastó fotos, entrenó una red densa enorme y lo llamó visión por computadora. Memorizó el tornillo de la banda en la esquina de cada foto «defectuosa». La convolución igual necesitaría un split honesto — pero al menos no necesitaría un detector de rayón nuevo por píxel.",
    ),
    sim: {
      desc: L("Say what convolution reuses, and what it cannot invent.", "Di qué reusa la convolución, y qué no puede inventar."),
      result: L("You treated a CNN as a sliding detector, not a pair of eyes.", "Trataste una CNN como un detector que se desliza, no como un par de ojos."),
      steps: [
        step("step-1", "A 3×3 filter sliding over an image is:", "Un filtro 3×3 deslizándose sobre una imagen es:", "Convolution.", "Convolución.", ["A random forest", "Un random forest"], ["Convolution (a local weighted sum, reused)", "Convolución (suma ponderada local, reusada)"], ["A test set", "Un test"], "b"),
        step("step-2", "Weight sharing means:", "Pesos compartidos significa:", "Same detector everywhere.", "El mismo detector en todos lados.", ["The same filter weights are reused at every location", "Los mismos pesos del filtro se reusan en cada lugar"], ["Every pixel gets a unique unrelated model", "Cada píxel tiene un modelo único sin relación"], ["Labels are optional", "Las etiquetas son opcionales"], "a"),
        step("step-3", "Train daylight, deploy night, no night photos in train:", "Entrena de día, despliega de noche, sin fotos de noche en train:", "The net did not see night.", "La red no vio la noche.", ["The CNN will understand night anyway", "La CNN entenderá la noche igual"], ["You never showed night — do not expect night", "Nunca mostraste noche — no esperes noche"], ["Pooling fixes lighting", "El pooling arregla la luz"], "b"),
      ],
    },
    check: [
      q("q1", "Convolution is useful because:", "La convolución sirve porque:", "Local reuse.", "Reuso local.", ["A small filter can detect the same pattern in many places", "Un filtro chico puede detectar el mismo patrón en muchos lugares"], ["It removes the need for labels", "Quita la necesidad de etiquetas"], ["It works best on spreadsheet IDs", "Funciona mejor en IDs de Excel"], "a"),
      q("q2", "Flattening a photo into 40,000 unrelated features:", "Aplastar una foto en 40,000 características sin relación:", "Loses locality.", "Pierde localidad.", ["Keeps the “same scratch anywhere” inductive bias", "Conserva el sesgo de «el mismo rayón en cualquier lado»"], ["Forces the model to relearn the pattern at every location", "Obliga al modelo a reaprender el patrón en cada lugar"], ["Is required for CNNs", "Es requerido para CNN"], "b"),
      q("q3", "A CNN on a customer CSV is usually:", "Una CNN sobre un CSV de clientes suele ser:", "Wrong tool.", "Herramienta equivocada.", ["The wrong tool — convolution wants a grid", "La herramienta equivocada — la convolución quiere una grilla"], ["Required by law", "Requerido por ley"], ["A substitute for leakage checks", "Un sustituto de checks de fuga"], "a"),
      q("q4", "Split image models by:", "Parte modelos de imagen por:", "Camera/shift/part, not pixel rows.", "Cámara/turno/pieza, no filas de píxeles.", ["Random pixel order", "Orden aleatorio de píxeles"], ["The unit that arrives in production (part, camera, shift)", "La unidad que llega en producción (pieza, cámara, turno)"], ["Alphabetical filename always", "Siempre nombre de archivo alfabético"], "b"),
      q("q5", "Pooling mainly helps with:", "El pooling ayuda sobre todo con:", "Small shifts.", "Corrimientos chicos.", ["Tiny translations of a pattern", "Traslaciones chicas de un patrón"], ["Fairness certificates", "Certificados de equidad"], ["Inventing night from day", "Inventar noche a partir del día"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-neural-05", "Convolution scored lab", "Laboratorio calificado de convolución", [
      q("q1", "A sliding 3×3 weighted patch is:", "Un parche 3×3 ponderado que se desliza es:", "", "", ["A convolution filter", "Un filtro de convolución"], ["An intercept-only model", "Un modelo solo de intercepto"], ["A ranker of SKUs", "Un ranker de SKUs"], "a"),
      q("q2", "Same scratch, two corners, shared weights:", "El mismo rayón, dos esquinas, pesos compartidos:", "", "", ["The detector can fire in both places without a new model per pixel", "El detector puede disparar en ambos lados sin un modelo nuevo por píxel"], ["Impossible", "Imposible"], ["Only works if you flatten first", "Solo funciona si aplastas primero"], "a"),
      q("q3", "No night photos in train, night shift in production:", "Sin fotos de noche en train, turno de noche en producción:", "", "", ["Expect failure until you show night (or refuse the shift)", "Espera fallo hasta que muestres noche (o rechaza el turno)"], ["CNNs hallucinate night safely", "Las CNN alucinan noche con seguridad"], ["Just add pooling", "Solo agrega pooling"], "a"),
    ]),
    reflect: L(
      "If you had a camera on a real process: what unit would you split on, and what lighting/camera change would you refuse to claim you handled?",
      "Si tuvieras una cámara en un proceso real: ¿con qué unidad partirías, y qué cambio de luz/cámara te negarías a decir que ya manejas?",
    ),
  }),
  teaching({
    id: "neural-06",
    moduleId: "neural-networks",
    order: 6,
    minutes: 34,
    title: L("5.6 Attention, transformers, and what an LLM actually is", "5.6 Atención, transformers y qué es realmente un LLM"),
    summary: L(
      "An LLM is a next-token guesser with attention. Fluent is not the same as true. You still own the decision and the check.",
      "Un LLM es un adivinador del siguiente token con atención. Fluido no es lo mismo que verdadero. Tú sigues dueño de la decisión y del check.",
    ),
    theory: L(
      "Text is chopped into tokens — pieces of words, not mystical thoughts. A language model’s training job, at heart, is: given the tokens so far, guess the next one. Do that on a huge pile of text and you get a system that can continue a sentence. That is not a database of facts. It is a fluent guesser.\n\nAttention is a way for each token to look at other tokens and decide which ones matter right now. In “The deposit was returned because the customer never _” the blank cares more about “never” and “returned” than about “the.” Transformers are the architecture that stacks attention + feed-forward layers and scales it up. “Transformer” is not a synonym for “smart.”\n\nA large language model is trained at large scale to model language. Many modern LLMs use transformers and may receive additional instruction or preference training to improve their behavior. It can draft, summarize, and write code-shaped text. It can also invent citations, ignore your policy, and sound sure while being wrong.\n\nIf the job is a warehouse reorder number, an LLM is usually the wrong core model. If the job is “draft a reply the human will edit,” it can be a tool — with a human check. Retrieval (giving it documents to look at) can ground it; it still can misread them.\n\nDo not confuse next-token fluency with a classification you can threshold, a regression in units, or a ranking you can audit. You can wrap an LLM around those jobs. You still need the job.",
      "El texto se parte en tokens — pedazos de palabras, no pensamientos místicos. El trabajo de entrenamiento de un modelo de lenguaje, en el fondo, es: dados los tokens hasta ahora, adivina el siguiente. Hazlo en un montón enorme de texto y tienes un sistema que puede continuar una frase. Eso no es una base de datos de hechos. Es un adivinador fluido.\n\nLa atención es una forma de que cada token mire otros tokens y decida cuáles importan ahora. En «El depósito se devolvió porque el cliente nunca _» el blanco le importa más «nunca» y «devolvió» que «el». Los transformers son la arquitectura que apila atención + capas feed-forward y lo escala. «Transformer» no es sinónimo de «inteligente».\n\nUn modelo grande de lenguaje se entrena a gran escala para modelar el lenguaje. Muchos LLM modernos usan transformers y pueden recibir entrenamiento adicional con instrucciones o preferencias para mejorar su comportamiento. Puede redactar, resumir y escribir texto con forma de código. También puede inventar citas, ignorar tu política y sonar seguro estando mal.\n\nSi el trabajo es un número de reposición de almacén, un LLM suele ser el modelo núcleo equivocado. Si el trabajo es «redacta una respuesta que un humano editará», puede ser una herramienta — con check humano. La recuperación (darle documentos para mirar) puede anclarlo; igual puede leerlos mal.\n\nNo confundas fluidez de siguiente-token con una clasificación a la que puedes poner umbral, una regresión en unidades o un ranking que puedes auditar. Puedes envolver un LLM alrededor de esos trabajos. Igual necesitas el trabajo.",
    ),
    theoryNote: L("If the world needs a number or a yes/no with a cost, start with that model. Use an LLM as a writer, not as a silent oracle.", "Si el mundo necesita un número o un sí/no con costo, empieza con ese modelo. Usa un LLM como redactor, no como oráculo silencioso."),
    theoryFail: L("A confident paragraph is not evidence. Invented citations are a known failure mode.", "Un párrafo seguro no es evidencia. Las citas inventadas son un modo de fallo conocido."),
    model: L(
      "Token = a chunk of text.\nJob in training = guess the next chunk.\nAttention = which other chunks matter for this one.\nLLM = that idea at large scale, often chat-tuned.\n\nCheck = a human, a retrieved document you actually opened, or a real downstream metric — not “it sounded right.”",
      "Token = un pedazo de texto.\nTrabajo en entrenamiento = adivinar el siguiente pedazo.\nAtención = qué otros pedazos importan para este.\nLLM = esa idea a gran escala, a menudo afinado para chat.\n\nCheck = un humano, un documento recuperado que sí abriste, o una métrica real de abajo — no «sonó bien».",
    ),
    example: L(
      "A clinic wants “AI” to deny claims. An LLM that writes a fluent denial letter is not a claims model. The decision is approve/deny with a cost and an appeal path. That is classification (or rules) plus documentation. The letter can be drafted by an LLM after the decision, with a human sending it.\n\nA support team uses an LLM with a search box over the policy PDF (retrieval). It still quotes a paragraph that does not apply to this state. The fluent sentence was next-token. The check is: open the PDF, confirm the paragraph, then send.\n\nA warehouse chatbot that “knows inventory” without a query to the inventory system is improvising. Connect the system of record, or refuse the answer.",
      "Una clínica quiere «IA» para negar reclamos. Un LLM que escribe una carta de negación fluida no es un modelo de reclamos. La decisión es aprobar/negar con costo y vía de apelación. Eso es clasificación (o reglas) más documentación. La carta la puede redactar un LLM después de la decisión, con un humano enviándola.\n\nUn equipo de soporte usa un LLM con buscador sobre el PDF de política (recuperación). Igual cita un párrafo que no aplica a este estado. La frase fluida fue siguiente-token. El check es: abre el PDF, confirma el párrafo, luego envía.\n\nUn chatbot de almacén que «conoce el inventario» sin consultar el sistema de inventario está improvisando. Conecta el sistema de registro, o rechaza la respuesta.",
    ),
    sim: {
      desc: L("Separate next-token fluency from a decision you can check.", "Separa la fluidez de siguiente-token de una decisión que puedes comprobar."),
      result: L("You refused the oracle costume.", "Rechazaste el disfraz de oráculo."),
      steps: [
        step("step-1", "The core training job of a language model is:", "El trabajo núcleo de entrenamiento de un modelo de lenguaje es:", "Next token.", "Siguiente token.", ["Prove legal claims", "Probar reclamos legales"], ["Guess the next token given the tokens so far", "Adivinar el siguiente token dados los tokens hasta ahora"], ["Query a guaranteed truth database", "Consultar una base de verdad garantizada"], "b"),
        step("step-2", "Attention lets a token:", "La atención deja que un token:", "Weight other tokens.", "Ponderar otros tokens.", ["Skip the need for any data", "Saltar la necesidad de datos"], ["Look at other tokens and weight which matter now", "Mirar otros tokens y ponderar cuáles importan ahora"], ["Always cite real court cases", "Citar siempre casos reales de corte"], "b"),
        step("step-3", "An LLM drafts a denial with a fake citation. You:", "Un LLM redacta una negación con una cita falsa. Tú:", "Do not send. Check or refuse.", "No envíes. Check o rechaza.", ["Send it — fluency is evidence", "Envíala — la fluidez es evidencia"], ["Hold the send — verify or drop the citation", "Detén el envío — verifica o tira la cita"], ["Add more layers", "Agrega más capas"], "b"),
      ],
    },
    check: [
      q("q1", "A token is:", "Un token es:", "A text chunk.", "Un pedazo de texto.", ["A chunk of text the model reads/writes", "Un pedazo de texto que el modelo lee/escribe"], ["A proof of truth", "Una prueba de verdad"], ["A warehouse SKU always", "Siempre un SKU de almacén"], "a"),
      q("q2", "A transformer is:", "Un transformer es:", "An architecture.", "Una arquitectura.", ["A synonym for “conscious”", "Un sinónimo de «consciente»"], ["An architecture that stacks attention and feed-forward layers", "Una arquitectura que apila atención y capas feed-forward"], ["A replacement for a test set", "Un reemplazo de un test"], "b"),
      q("q3", "An LLM sounding sure while wrong is:", "Un LLM sonando seguro estando mal es:", "A known mode.", "Un modo conocido.", ["Impossible after chat-tuning", "Imposible después del ajuste de chat"], ["A known failure mode — fluency ≠ true", "Un modo de fallo conocido — fluidez ≠ verdadero"], ["Proof retrieval is on", "Prueba de que hay retrieval"], "b"),
      q("q4", "For “how many units to reorder,” the core model should usually be:", "Para «cuántas unidades reponer», el modelo núcleo suele ser:", "A number model.", "Un modelo de número.", ["A tabular/number model you can check in units", "Un modelo tabular/numérico que puedes checar en unidades"], ["An LLM with no inventory query", "Un LLM sin consulta de inventario"], ["Whatever writes the nicest paragraph", "Lo que escriba el párrafo más bonito"], "a"),
      q("q5", "Retrieval (giving the model documents) means:", "Recuperación (darle documentos al modelo) significa:", "Grounding help, not a guarantee.", "Ayuda para anclar, no una garantía.", ["It cannot misread them", "No puede leerlos mal"], ["It may be more grounded — you still verify the quote", "Puede estar más anclado — igual verificas la cita"], ["Citations are now legally true", "Las citas ahora son legalmente verdaderas"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-neural-06", "LLM honesty scored lab", "Laboratorio calificado de honestidad de LLM", [
      q("q1", "Next-token prediction is:", "Predecir el siguiente token es:", "", "", ["The usual training job of a language model", "El trabajo usual de entrenamiento de un modelo de lenguaje"], ["A warehouse physics engine", "Un motor de física de almacén"], ["A fairness certificate", "Un certificado de equidad"], "a"),
      q("q2", "Fluent denial letter vs approve/deny decision:", "Carta de negación fluida vs decisión aprobar/negar:", "", "", ["The letter is not the decision system", "La carta no es el sistema de decisión"], ["The letter replaces the classifier", "La carta reemplaza al clasificador"], ["Fake citations are required", "Las citas falsas son requeridas"], "a"),
      q("q3", "Chatbot “knows inventory” with no system query:", "Chatbot que «conoce el inventario» sin consultar el sistema:", "", "", ["Improvising — refuse or connect the system of record", "Improvisando — rechaza o conecta el sistema de registro"], ["Fine if the prose is confident", "Bien si la prosa es segura"], ["A CNN will fix it", "Una CNN lo arregla"], "a"),
    ]),
    reflect: L(
      "Name one place you would let an LLM draft, and one place you would refuse to let it decide. What is the check in the draft case?",
      "Nombra un lugar donde dejarías que un LLM redacte, y uno donde te negarías a dejarlo decidir. ¿Cuál es el check en el caso de redacción?",
    ),
  }),
];

export const extraEthics = [
  teaching({
    id: "ethics-04",
    moduleId: "ethics",
    order: 4,
    minutes: 34,
    title: L("7.4 Protected attributes, proxies, and disparate impact (with numbers)", "7.4 Atributos protegidos, proxies e impacto dispar (con números)"),
    summary: L(
      "A fairness slide is not a proof. Compute selection rates. A proxy can carry the same harm as the attribute you deleted.",
      "Una slide de equidad no es una prueba. Calcula tasas de selección. Un proxy puede cargar el mismo daño que el atributo que borraste.",
    ),
    theory: L(
      "A protected attribute is a category the law (and basic decency) treats as off-limits for the decision: race, sex, religion, disability, and similar. Deleting the column is not a fix if the rest of the table still encodes it.\n\nA proxy is a stand-in. Postcode, commute time, first name, school, “distance from downtown,” even a credit-file field that tracks neighborhood. If the proxy is highly correlated with the protected attribute, the model can still sort people the same way. You did not remove the harm. You hid the column.\n\nDisparate impact is a rate comparison, not a vibe. Selection rate = selected / eligible in that group. The four-fifths rule of thumb: if group B’s selection rate is less than 80% of group A’s, that is a red flag to investigate — not a courtroom verdict by itself, and not a license to ignore it.\n\nWorked example. 100 people in group A, 80 selected → 80%. 100 in group B, 40 selected → 40%. Ratio = 40/80 = 0.50. That is below 0.80. You now owe an investigation: is the difference the job, or a proxy, or rotten labels from last decade’s biased promotions?\n\nDemographic parity says “select at similar rates.” Equalized odds says “among people who actually could do the job (or actually defaulted), error rates should be similar.” Those two can disagree. A metric can look green while the labels are last year’s discrimination. Math on rotten labels launders harm.\n\nIf you cannot compute the two rates on a napkin, you do not have a fairness check. You have a slide.",
      "Un atributo protegido es una categoría que la ley (y la decencia) trata como fuera de la decisión: raza, sexo, religión, discapacidad y similares. Borrar la columna no es un arreglo si el resto de la tabla igual la codifica.\n\nUn proxy es un sustituto. Código postal, tiempo de commute, nombre, escuela, «distancia al centro», hasta un campo de crédito que sigue al barrio. Si el proxy correlaciona fuerte con el atributo protegido, el modelo igual puede ordenar a la gente igual. No quitaste el daño. Escondiste la columna.\n\nEl impacto dispar es una comparación de tasas, no una vibra. Tasa de selección = seleccionados / elegibles en ese grupo. La regla de cuatro quintos: si la tasa del grupo B es menos del 80% de la del A, es una bandera roja para investigar — no un veredicto de tribunal por sí sola, y no una licencia para ignorarla.\n\nEjemplo. 100 personas en el grupo A, 80 seleccionadas → 80%. 100 en B, 40 seleccionadas → 40%. Razón = 40/80 = 0.50. Está bajo 0.80. Ahora debes investigar: ¿la diferencia es el trabajo, un proxy, o etiquetas podridas de ascensos sesgados de la década pasada?\n\nParidad demográfica dice «selecciona a tasas parecidas». Igualdad de oportunidades (equalized odds) dice «entre quienes sí podían hacer el trabajo (o sí incumplieron), las tasas de error deben ser parecidas». Esas dos pueden pelear. Una métrica puede verse verde con etiquetas que son la discriminación del año pasado. Matemática sobre etiquetas podridas lava daño.\n\nSi no puedes calcular las dos tasas en una servilleta, no tienes un check de equidad. Tienes una slide.",
    ),
    theoryNote: L(
      "Compute both selection rates and the ratio before you trust a fairness dashboard.",
      "Calcula ambas tasas de selección y la razón antes de confiar en un tablero de equidad.",
    ),
    theoryFail: L(
      "Deleting race and keeping postcode is not “we don’t use protected attributes.” It is a costume.",
      "Borrar raza y dejar el código postal no es «no usamos atributos protegidos». Es un disfraz.",
    ),
    model: L(
      "Napkin:\n\nRate_A = selected_A / eligible_A\nRate_B = selected_B / eligible_B\nRatio = Rate_B / Rate_A\n\nIf ratio < 0.80, stop celebrating. Investigate proxies and labels.\n\nThen ask: did we measure the actual job, or last year’s biased outcome?",
      "Servilleta:\n\nTasa_A = seleccionados_A / elegibles_A\nTasa_B = seleccionados_B / elegibles_B\nRazón = Tasa_B / Tasa_A\n\nSi la razón < 0.80, deja de celebrar. Investiga proxies y etiquetas.\n\nLuego pregunta: ¿medimos el trabajo real, o el resultado sesgado del año pasado?",
    ),
    example: L(
      "Hiring screen. Group A: 200 applicants, 100 offers → 50%. Group B: 50 applicants, 10 offers → 20%. Ratio = 20/50 = 0.40. Below 0.80.\n\nThe vendor deleted “race,” kept “commute minutes,” and showed a green demographic-parity chart on last year’s promotions (which already favored group A). That is fairness theater: proxy in, rotten labels in, slide out.\n\nA real check would: drop or justify the proxy, measure error rates among people who actually succeeded on the job, and keep a human appeal with a clock.",
      "Tamiz de contratación. Grupo A: 200 postulantes, 100 ofertas → 50%. Grupo B: 50 postulantes, 10 ofertas → 20%. Razón = 20/50 = 0.40. Bajo 0.80.\n\nEl vendor borró «raza», dejó «minutos de commute» y mostró un gráfico verde de paridad sobre ascensos del año pasado (que ya favorecían al grupo A). Eso es teatro de equidad: proxy adentro, etiquetas podridas adentro, slide afuera.\n\nUn check real: tira o justifica el proxy, mide tasas de error entre quienes sí tuvieron éxito en el trabajo, y conserva una apelación humana con reloj.",
    ),
    sim: {
      desc: L("Compute a disparate-impact ratio. Then name the proxy trap.", "Calcula una razón de impacto dispar. Luego nombra la trampa del proxy."),
      result: L("You treated fairness as arithmetic plus rotten-label suspicion, not a vibe.", "Trataste la equidad como aritmética más sospecha de etiquetas podridas, no como vibra."),
      steps: [
        step("step-1", "A: 80/100 selected. B: 40/100 selected. Ratio B/A?", "A: 80/100 seleccionados. B: 40/100. ¿Razón B/A?", "0.40/0.80 = 0.50.", "0.40/0.80 = 0.50.", ["0.50", "0.50"], ["0.80", "0.80"], ["2.00", "2.00"], "a"),
        step("step-2", "That ratio vs a 0.80 four-fifths flag:", "Esa razón vs una bandera de cuatro quintos 0.80:", "Below — investigate.", "Por debajo — investiga.", ["Above — ship", "Por encima — publica"], ["Below — investigate before celebrating", "Por debajo — investiga antes de celebrar"], ["Undefined because Python", "Indefinida porque Python"], "b"),
        step("step-3", "Delete race, keep highly correlated postcode. You:", "Borras raza, dejas CP muy correlacionado. Tú:", "Still a proxy.", "Sigue siendo proxy.", ["Removed protected attributes, job done", "Quitaste atributos protegidos, listo"], ["Often kept a proxy — the harm can remain", "A menudo dejaste un proxy — el daño puede quedar"], ["Made the model unsupervised", "Volviste el modelo no supervisado"], "b"),
      ],
    },
    check: [
      q("q1", "Selection rate is:", "La tasa de selección es:", "selected/eligible in the group.", "seleccionados/elegibles en el grupo.", ["Selected divided by eligible in that group", "Seleccionados entre elegibles en ese grupo"], ["Train loss", "Pérdida de train"], ["GPU utilization", "Uso de GPU"], "a"),
      q("q2", "80% vs 40% selection. Ratio B/A is:", "80% vs 40% de selección. La razón B/A es:", "0.5.", "0.5.", ["0.50", "0.50"], ["1.20", "1.20"], ["0.80", "0.80"], "a"),
      q("q3", "A proxy is:", "Un proxy es:", "A stand-in that can carry the same sort.", "Un sustituto que puede cargar el mismo orden.", ["A stand-in feature that can still sort like the protected attribute", "Una característica sustituta que igual puede ordenar como el atributo protegido"], ["Always illegal math", "Siempre matemática ilegal"], ["A type of neural layer", "Un tipo de capa neuronal"], "a"),
      q("q4", "Fairness metric on last year’s biased promotions:", "Métrica de equidad sobre ascensos sesgados del año pasado:", "Can launder harm.", "Puede lavar daño.", ["Guarantees justice", "Garantiza justicia"], ["Can look green while laundering the old bias", "Puede verse verde mientras lava el sesgo viejo"], ["Deletes the need for appeal", "Borra la necesidad de apelación"], "b"),
      q("q5", "Four-fifths (0.80) is:", "Cuatro quintos (0.80) es:", "A flag to investigate.", "Una bandera para investigar.", ["A courtroom verdict by itself", "Un veredicto de tribunal por sí solo"], ["A red-flag threshold to investigate, not a trophy", "Un umbral de bandera roja para investigar, no un trofeo"], ["Required GPU batch size", "Tamaño de batch de GPU requerido"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-ethics-04", "Disparate impact scored lab", "Laboratorio calificado de impacto dispar", [
      q("q1", "A: 50% selected, B: 20% selected. Ratio B/A?", "A: 50% seleccionados, B: 20%. ¿Razón B/A?", "", "", ["0.40", "0.40"], ["0.70", "0.70"], ["2.50", "2.50"], "a"),
      q("q2", "Highly correlated commute time after deleting postcode is often:", "Tiempo de commute muy correlacionado después de borrar CP suele ser:", "", "", ["A proxy", "Un proxy"], ["Proof of fairness", "Prueba de equidad"], ["Unsupervised clustering", "Clustering no supervisado"], "a"),
      q("q3", "A green fairness slide on rotten labels means:", "Una slide verde de equidad sobre etiquetas podridas significa:", "", "", ["You still have to inspect labels and proxies", "Igual debes inspeccionar etiquetas y proxies"], ["The audit is over", "La auditoría terminó"], ["Ship tonight", "Publica esta noche"], "a"),
    ]),
    reflect: L(
      "Pick a real screening decision. Compute two fake-but-plausible selection rates. What proxy would you hunt, and what rotten label would make a green metric a lie?",
      "Elige una decisión real de tamiz. Calcula dos tasas de selección plausibles. ¿Qué proxy cazarías, y qué etiqueta podrida haría que una métrica verde sea mentira?",
    ),
  }),
  teaching({
    id: "ethics-05",
    moduleId: "ethics",
    order: 5,
    minutes: 32,
    title: L("7.5 Privacy: PII, quasi-identifiers, and fake anonymization", "7.5 Privacidad: PII, cuasi-identificadores y anonimización falsa"),
    summary: L(
      "Stripping a name is not anonymity. Zip + birth date + sex re-identified most Americans. Collect less. Know the purpose. Lock the keys.",
      "Quitar el nombre no es anonimato. CP + fecha de nacimiento + sexo reidentificó a la mayoría de estadounidenses. Junta menos. Conoce el propósito. Cierra las llaves.",
    ),
    theory: L(
      "PII is information that points at a person: name, email, phone, government ID, exact address, a photo of a face, a device ID. If you do not need it for the decision, do not collect it. That is data minimization. Purpose limitation: use it for the job you stated, not a second project you thought of later.\n\nQuasi-identifiers are fields that are not a name but still pick someone out in combination. Famous result (Latanya Sweeney): zip code + birth date + sex was enough to uniquely identify a large share of the U.S. population. A “de-identified” hospital file with those three can still be a person. Joining with a public voter roll is how re-identification actually happens.\n\nAggregates can leak too. “There is 1 person in this zip with this rare diagnosis” is a pointing finger. Small cells in a table are a privacy bug.\n\nDifferential privacy is a recipe that adds carefully designed noise so one person’s presence barely changes the published statistic. It is not a sticker you slap on a CSV. It is a math budget (epsilon): smaller epsilon = more privacy, less exact stats. If someone says “we used DP” and cannot say what was noised and what the budget was, treat it as marketing.\n\nAccess control is still the boring half: who can pull the raw file, whether it is encrypted at rest, whether logs of access exist. A model trained on a dump in a Slack channel is a privacy incident with extra steps.\n\nConsent is not a 40-page PDF checkbox nobody reads. It is: they knew this use, they could refuse without losing a service they were entitled to, and you can prove what you collected.",
      "PII es información que apunta a una persona: nombre, email, teléfono, ID de gobierno, dirección exacta, foto de cara, ID de dispositivo. Si no la necesitas para la decisión, no la juntes. Eso es minimización. Limitación de propósito: úsala para el trabajo que dijiste, no para un segundo proyecto que se te ocurrió después.\n\nLos cuasi-identificadores no son un nombre pero igual señalan a alguien en combinación. Resultado famoso (Latanya Sweeney): código postal + fecha de nacimiento + sexo bastó para identificar de forma única a una gran parte de la población de EE. UU. Un archivo «desidentificado» de hospital con esos tres igual puede ser una persona. Cruzarlo con un padrón público es cómo ocurre la reidentificación.\n\nLos agregados también filtran. «Hay 1 persona en este CP con este diagnóstico raro» es un dedo señalando. Celdas chicas en una tabla son un bug de privacidad.\n\nLa privacidad diferencial es una receta que agrega ruido diseñado para que la presencia de una persona casi no cambie la estadística publicada. No es una sticker en un CSV. Es un presupuesto matemático (epsilon): epsilon más chico = más privacidad, stats menos exactas. Si alguien dice «usamos DP» y no puede decir qué se ruidó y cuál era el presupuesto, trátalo como marketing.\n\nEl control de acceso sigue siendo la mitad aburrida: quién puede bajar el archivo crudo, si está cifrado en reposo, si hay logs de acceso. Un modelo entrenado con un dump en un canal de Slack es un incidente de privacidad con pasos extra.\n\nEl consentimiento no es un checkbox de PDF de 40 páginas que nadie lee. Es: sabían este uso, podían negarse sin perder un servicio al que tenían derecho, y puedes probar qué juntaste.",
    ),
    theoryNote: L(
      "List every field. Mark PII / quasi-id / needed-for-decision. Drop the rest before you fit.",
      "Lista cada campo. Marca PII / cuasi-id / necesario-para-la-decisión. Tira el resto antes de ajustar.",
    ),
    theoryFail: L(
      "“We hashed the name” while keeping zip, birth date, and sex is not anonymization.",
      "«Hasheamos el nombre» y dejamos CP, fecha de nacimiento y sexo no es anonimización.",
    ),
    model: L(
      "Three buckets on the card:\n\nNEED — required at decision time for this purpose.\nPII / QUASI — can point at a person alone or in combo. Encrypt, restrict, or drop.\nNO — drop. Do not “keep just in case.”\n\nRe-id test: could a determined intern join this to a public list and name someone? If yes, it is not anonymous.",
      "Tres cubetas en la tarjeta:\n\nNECESITA — requerido al decidir para este propósito.\nPII / CUASI — puede señalar a una persona sola o en combo. Cifra, restringe o tira.\nNO — tira. No «guardar por si acaso».\n\nTest de re-id: ¿un intern empeñoso podría cruzar esto con una lista pública y nombrar a alguien? Si sí, no es anónimo.",
    ),
    example: L(
      "A clinic wants a no-show model. Need: appointment hour, prior misses, travel minutes. Not need: full street address, SSN, free-text nurse gossip. Zip + birth date + sex in the “anonymous research extract” is how a journalist names a patient.\n\nA team put the training CSV in a shared drive titled “anon_v3.” It still had emails. That is not a version number. That is an incident.\n\nIf a vendor says the LLM “doesn’t store prompts” but your staff pasted a full medical chart into a public chatbot, the policy PDF did not save you.",
      "Una clínica quiere un modelo de inasistencias. Necesita: hora de cita, faltas previas, minutos de viaje. No necesita: dirección completa, SSN, chisme de enfermería en texto libre. CP + fecha de nacimiento + sexo en el «extracto anónimo de investigación» es cómo un periodista nombra a un paciente.\n\nUn equipo puso el CSV de train en un drive compartido titulado «anon_v3». Todavía tenía emails. Eso no es un número de versión. Es un incidente.\n\nSi un vendor dice que el LLM «no guarda prompts» pero tu gente pegó un expediente médico completo en un chatbot público, el PDF de política no te salvó.",
    ),
    sim: {
      desc: L("Tell PII from quasi-identifiers. Refuse fake anonymization.", "Distingue PII de cuasi-identificadores. Rechaza la anonimización falsa."),
      result: L("You treated anonymity as a re-id test, not a filename.", "Trataste el anonimato como un test de re-id, no como un nombre de archivo."),
      steps: [
        step("step-1", "Zip + birth date + sex in a “de-identified” file is:", "CP + fecha de nacimiento + sexo en un archivo «desidentificado» es:", "A re-id risk.", "Un riesgo de re-id.", ["Anonymous because the name column is gone", "Anónimo porque ya no está la columna de nombre"], ["A classic quasi-identifier combo — re-id risk", "Un combo clásico de cuasi-identificadores — riesgo de re-id"], ["Required for linear models", "Requerido para modelos lineales"], "b"),
        step("step-2", "A field you do not need for the decision should be:", "Un campo que no necesitas para la decisión debe:", "Dropped.", "Tirarse.", ["Kept “just in case”", "Guardarse «por si acaso»"], ["Dropped (minimization)", "Tirarse (minimización)"], ["Pasted into a public LLM", "Pegarse en un LLM público"], "b"),
        step("step-3", "“We used differential privacy” with no epsilon and no description of what was noised:", "«Usamos privacidad diferencial» sin epsilon y sin decir qué se ruidó:", "Marketing.", "Marketing.", ["A complete proof", "Una prueba completa"], ["Treat as marketing until they can name the budget and the query", "Trátalo como marketing hasta que nombren el presupuesto y la consulta"], ["Better than encryption", "Mejor que cifrado"], "b"),
      ],
    },
    check: [
      q("q1", "Data minimization means:", "Minimización de datos significa:", "Collect only what the decision needs.", "Junta solo lo que la decisión necesita.", ["Collect only what you need for the stated decision", "Juntar solo lo que necesitas para la decisión declarada"], ["Keep every column forever", "Guardar cada columna para siempre"], ["Hash nothing", "No hashear nada"], "a"),
      q("q2", "Sweeney’s zip + birth date + sex result showed:", "El resultado de Sweeney (CP + fecha + sexo) mostró:", "Quasi-ids re-identify.", "Los cuasi-ids reidentifican.", ["Names are the only risk", "Los nombres son el único riesgo"], ["Those three together can uniquely identify many people", "Esos tres juntos pueden identificar de forma única a mucha gente"], ["Hospital data is automatically anonymous", "Los datos de hospital son anónimos en automático"], "b"),
      q("q3", "Purpose limitation means:", "Limitación de propósito significa:", "Stated use only.", "Solo el uso declarado.", ["Use the data for the job you stated, not a surprise second project", "Usar los datos para el trabajo que dijiste, no para un segundo proyecto sorpresa"], ["Any later use is fine if the model is accurate", "Cualquier uso posterior está bien si el modelo es preciso"], ["Share in Slack if the filename says anon", "Compartir en Slack si el archivo dice anon"], "a"),
      q("q4", "A 1-person cell in a published table is:", "Una celda de 1 persona en una tabla publicada es:", "A pointing finger.", "Un dedo señalando.", ["Safe aggregation", "Agregación segura"], ["A re-id / pointing-finger risk", "Un riesgo de re-id / dedo señalando"], ["Required for boosting", "Requerido para boosting"], "b"),
      q("q5", "Pasting a medical chart into a public chatbot is:", "Pegar un expediente médico en un chatbot público es:", "An incident.", "Un incidente.", ["Fine if the vendor’s homepage says “private”", "Bien si la homepage del vendor dice «privado»"], ["A privacy incident — the chart left your control", "Un incidente de privacidad — el expediente salió de tu control"], ["Differential privacy", "Privacidad diferencial"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-ethics-05", "Privacy scored lab", "Laboratorio calificado de privacidad", [
      q("q1", "Name, SSN, face photo are:", "Nombre, SSN, foto de cara son:", "", "", ["PII", "PII"], ["Always safe aggregates", "Agregados siempre seguros"], ["Hyperparameters", "Hiperparámetros"], "a"),
      q("q2", "Dropping the name column but keeping zip, DOB, and sex:", "Tirar la columna de nombre pero dejar CP, fecha de nacimiento y sexo:", "", "", ["Is not a complete anonymization", "No es una anonimización completa"], ["Satisfies every privacy law automatically", "Cumple toda ley de privacidad en automático"], ["Is required for CNNs", "Es requerido para CNN"], "a"),
      q("q3", "A field not needed for the decision should be:", "Un campo no necesario para la decisión debe:", "", "", ["Dropped before fit", "Tirarse antes de ajustar"], ["Sent to a public LLM for “enrichment”", "Mandarse a un LLM público para «enriquecer»"], ["Used as the label", "Usarse como etiqueta"], "a"),
    ]),
    reflect: L(
      "On a dataset you know: list three fields to drop, one quasi-identifier combo that could re-id someone, and where the raw file actually lives.",
      "En un dataset que conozcas: lista tres campos a tirar, un combo de cuasi-identificadores que podría reidentificar a alguien, y dónde vive de verdad el archivo crudo.",
    ),
  }),
  teaching({
    id: "ethics-06",
    moduleId: "ethics",
    order: 6,
    minutes: 30,
    title: L("7.6 Explainability: why the score moved — and what that is not", "7.6 Explicabilidad: por qué se movió el score — y qué no es eso"),
    summary: L(
      "An explanation is a story about which inputs pushed the score. It is not proof the model is fair, true, or legal. If you cannot explain a rejection, do not fully automate it.",
      "Una explicación es una historia sobre qué entradas empujaron el score. No es prueba de que el modelo sea justo, verdadero o legal. Si no puedes explicar un rechazo, no lo automatices del todo.",
    ),
    theory: L(
      "People will ask “why did I get denied?” You need an answer in the same units as the decision, not a 200-layer diagram.\n\nA linear model is already a story: “each extra prior miss added 0.4 to the score.” That is why the napkin in 1.4 matters for ethics, not just for math class.\n\nFor trees and nets, people use attribution tools (the family that includes SHAP-style explanations): they estimate how much each feature pushed this one prediction up or down versus a baseline. That is useful. It is also easy to misuse. Attribution is not causality. “Income was important” does not mean “raising income would have changed the world.” It means “in this model, on this row, that feature moved the number.”\n\nExplanations can be gamed. If you drop race and the explanation highlights commute time, you may have explained a proxy. A pretty force plot does not make the proxy legal.\n\nGlobal importance (“income matters most on average”) can hide that the model uses a proxy only for one group. Always look at a few real denied rows, not just a bar chart.\n\nIf a human cannot tell the person, in plain language, which inputs were used and how to contest, you do not have an explanation process. You have a notebook screenshot.\n\nHigh-stakes denials (credit, housing, jobs, benefits, medical routing) need: the data used, a reason you could defend, a human who can override on a clock. “The model said so” is not a reason.",
      "La gente preguntará «¿por qué me negaron?». Necesitas una respuesta en las mismas unidades de la decisión, no un diagrama de 200 capas.\n\nUn modelo lineal ya es una historia: «cada falta previa extra sumó 0.4 al score». Por eso la servilleta de 1.4 importa para ética, no solo para la clase de mates.\n\nPara árboles y redes, la gente usa herramientas de atribución (la familia que incluye explicaciones estilo SHAP): estiman cuánto empujó cada característica esta predicción hacia arriba o abajo vs un baseline. Eso sirve. También es fácil de malusar. Atribución no es causalidad. «El ingreso fue importante» no significa «subir el ingreso habría cambiado el mundo». Significa «en este modelo, en esta fila, esa característica movió el número».\n\nLas explicaciones se pueden trucar. Si tiras raza y la explicación destaca tiempo de commute, puede que hayas explicado un proxy. Un force plot bonito no vuelve legal el proxy.\n\nLa importancia global («el ingreso importa más en promedio») puede esconder que el modelo usa un proxy solo para un grupo. Mira siempre unas filas reales de negados, no solo un gráfico de barras.\n\nSi un humano no puede decirle a la persona, en claro, qué entradas se usaron y cómo impugnar, no tienes un proceso de explicación. Tienes un screenshot de notebook.\n\nLas negaciones de alto riesgo (crédito, vivienda, empleo, beneficios, triaje médico) necesitan: los datos usados, una razón que puedas defender, un humano que pueda revertir con reloj. «El modelo lo dijo» no es una razón.",
    ),
    theoryNote: L(
      "Practice explaining one real denial in two sentences before you ship the model.",
      "Practica explicar una negación real en dos frases antes de publicar el modelo.",
    ),
    theoryFail: L(
      "A SHAP plot of a leaked feature is an explanation of a cheat.",
      "Un plot SHAP de una característica filtrada es la explicación de una trampa.",
    ),
    model: L(
      "Two-sentence card for a denial:\n\n1) We used these inputs (list). We did not use these (list).\n2) The score moved mainly because of X and Y. You can contest by [human + deadline].\n\nIf sentence 2 is “the neural net is deep,” you are not ready.",
      "Tarjeta de dos frases para una negación:\n\n1) Usamos estas entradas (lista). No usamos estas (lista).\n2) El score se movió sobre todo por X e Y. Puedes impugnar con [humano + plazo].\n\nSi la frase 2 es «la red es profunda», no estás listo.",
    ),
    example: L(
      "Loan denial. Linear story: “debt-to-income was 0.62; each 0.10 added 8 points; you landed under the cutoff we published.” Contest: a human underwriter within 7 days.\n\nBlack-box story that fails: “SHAP says commute time +0.3.” Commute time is a postcode proxy. The plot is honest about the model and dishonest about the job.\n\nA hospital triage net that cannot say which vitals pushed a “step-down” score should not auto-discharge. Keep the human in the loop.",
      "Negación de crédito. Historia lineal: «deuda/ingreso era 0.62; cada 0.10 sumó 8 puntos; quedaste bajo el corte que publicamos». Impugnación: un analista humano en 7 días.\n\nHistoria caja-negra que falla: «SHAP dice tiempo de commute +0.3». El commute es un proxy de CP. El plot es honesto sobre el modelo y deshonesto sobre el trabajo.\n\nUna red de triaje hospitalario que no puede decir qué vitales empujaron un score de «bajar de nivel» no debe dar de alta en automático. Deja al humano en el loop.",
    ),
    sim: {
      desc: L("Separate a usable reason from a plot that hides a proxy.", "Separa una razón usable de un plot que esconde un proxy."),
      result: L("You refused “the model said so” as a reason.", "Rechazaste «el modelo lo dijo» como razón."),
      steps: [
        step("step-1", "A linear weight you can state in units is:", "Un peso lineal que puedes decir en unidades es:", "A usable reason.", "Una razón usable.", ["A usable explanation of how the score moved", "Una explicación usable de cómo se movió el score"], ["Proof of fairness", "Prueba de equidad"], ["A substitute for a test set", "Un sustituto de un test"], "a"),
        step("step-2", "Feature attribution (SHAP-style) tells you:", "La atribución de características (estilo SHAP) te dice:", "What moved this score, not causality.", "Qué movió este score, no causalidad.", ["What would happen if you changed the world", "Qué pasaría si cambiaras el mundo"], ["How much each input moved this prediction vs a baseline — not automatic causality", "Cuánto movió cada entrada esta predicción vs un baseline — no causalidad automática"], ["That the model is legal", "Que el modelo es legal"], "b"),
        step("step-3", "“The model said so” as the only reason for a job rejection:", "«El modelo lo dijo» como única razón de un rechazo laboral:", "Not enough.", "No basta.", ["Enough if accuracy is 91%", "Basta si el accuracy es 91%"], ["Not a reason — name inputs, the push, and a human contest path", "No es una razón — nombra entradas, el empujón y una vía humana de impugnación"], ["Fixed by adding layers", "Se arregla agregando capas"], "b"),
      ],
    },
    check: [
      q("q1", "An explanation should name:", "Una explicación debe nombrar:", "Inputs that moved the score.", "Entradas que movieron el score.", ["Which inputs pushed this decision, in language a person can contest", "Qué entradas empujaron esta decisión, en lenguaje que una persona pueda impugnar"], ["Only the GPU model name", "Solo el nombre del modelo de GPU"], ["The CEO’s favorite library", "La librería favorita del CEO"], "a"),
      q("q2", "Attribution is not:", "La atribución no es:", "Causality or fairness.", "Causalidad ni equidad.", ["Automatic proof of causality or fairness", "Prueba automática de causalidad o equidad"], ["A way to see which features moved a score", "Una forma de ver qué características movieron un score"], ["Useful on a linear napkin", "Útil en una servilleta lineal"], "a"),
      q("q3", "A SHAP highlight on commute time after you dropped postcode:", "Un highlight SHAP en tiempo de commute después de tirar CP:", "May explain a proxy.", "Puede explicar un proxy.", ["Proves the model is fair", "Prueba que el modelo es justo"], ["May be explaining a proxy", "Puede estar explicando un proxy"], ["Deletes PII", "Borra PII"], "b"),
      q("q4", "If you cannot explain a high-stakes rejection:", "Si no puedes explicar un rechazo de alto riesgo:", "Do not fully automate.", "No automatices del todo.", ["Ship anyway", "Publica igual"], ["Do not fully automate yet — keep a human override", "Aún no automatices del todo — conserva un override humano"], ["Add dropout", "Agrega dropout"], "b"),
      q("q5", "Global importance bars alone can hide:", "Las barras de importancia global solas pueden esconder:", "Group-specific proxies.", "Proxies de un grupo.", ["That a proxy is used mainly on one group", "Que un proxy se usa sobre todo en un grupo"], ["Train loss", "Pérdida de train"], ["The intercept", "El intercepto"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-ethics-06", "Explainability scored lab", "Laboratorio calificado de explicabilidad", [
      q("q1", "“The model said so” is:", "«El modelo lo dijo» es:", "", "", ["Not a complete reason for a high-stakes denial", "No es una razón completa para una negación de alto riesgo"], ["The gold standard", "El estándar de oro"], ["A type of convolution", "Un tipo de convolución"], "a"),
      q("q2", "A linear weight in real units is useful because:", "Un peso lineal en unidades reales sirve porque:", "", "", ["You can say how the score moved without a 200-layer poster", "Puedes decir cómo se movió el score sin un póster de 200 capas"], ["It guarantees no proxies", "Garantiza que no hay proxies"], ["It replaces consent", "Reemplaza el consentimiento"], "a"),
      q("q3", "Attribution on a leaked feature:", "Atribución sobre una característica filtrada:", "", "", ["Explains a cheat", "Explica una trampa"], ["Makes leakage legal", "Vuelve legal la fuga"], ["Is required by ReLU", "Lo exige ReLU"], "a"),
    ]),
    reflect: L(
      "Write two sentences for a denial in a domain you know: inputs used, what pushed the score, who contests and by when.",
      "Escribe dos frases para una negación en un dominio que conozcas: entradas usadas, qué empujó el score, quién impugna y para cuándo.",
    ),
  }),
  teaching({
    id: "ethics-07",
    moduleId: "ethics",
    order: 7,
    minutes: 28,
    title: L("7.7 The audit packet: model card, lineage, kill switch", "7.7 El paquete de auditoría: model card, linaje, kill switch"),
    summary: L(
      "If you cannot hand an auditor a packet — what it is, what data, who owns it, how to shut it off — you did not ship a system. You shipped a dare.",
      "Si no puedes entregar a un auditor un paquete — qué es, qué datos, quién es dueño, cómo apagarlo — no publicaste un sistema. Publicaste un desafío.",
    ),
    theory: L(
      "A model card (the idea popularized by Mitchell et al.) is a one- to few-page record: what the model is for, what it is not for, what data it saw, known failure slices, metrics with the dummy baseline, who to call. It is not a marketing one-pager. If “not for” is empty, the card is a costume.\n\nData lineage: where the table came from, when it was pulled, who can access the raw file, how long you keep it, whether it includes PII. “The CSV on my laptop” is not lineage. It is a future incident report.\n\nOwners: a named human (or role) for the model after it ships, a named human who can disable it, an on-call path. If those names are “the vendor,” you do not own the decision.\n\nKill switch: a practiced way to stop the automated decision and fall back to a rule or a human queue. If you have never rehearsed it, you do not have it.\n\nRetention: how long scores and inputs are stored, and whether a person can get a copy or a deletion where the law requires it.\n\nThis packet is what a serious cert exam and a serious regulator both poke at. A fairness slide without a card, lineage, owner, and kill switch is still theater.",
      "Una model card (la idea popularizada por Mitchell et al.) es un registro de una a pocas páginas: para qué es el modelo, para qué no, qué datos vio, fallos conocidos, métricas con el dummy, a quién llamar. No es un one-pager de marketing. Si «para qué no» está vacío, la card es un disfraz.\n\nLinaje de datos: de dónde salió la tabla, cuándo se bajó, quién accede al archivo crudo, cuánto tiempo la guardas, si incluye PII. «El CSV en mi laptop» no es linaje. Es un futuro reporte de incidente.\n\nDueños: un humano (o rol) nombrado para el modelo después de publicar, un humano nombrado que puede desactivarlo, un camino de guardia. Si esos nombres son «el vendor», no eres dueño de la decisión.\n\nKill switch: una forma practicada de parar la decisión automática y caer a una regla o a una cola humana. Si nunca la ensayaste, no la tienes.\n\nRetención: cuánto tiempo se guardan scores y entradas, y si una persona puede pedir copia o borrado donde la ley lo pide.\n\nEste paquete es lo que un examen serio de certificación y un regulador serio pinchan. Una slide de equidad sin card, linaje, dueño y kill switch sigue siendo teatro.",
    ),
    theoryNote: L(
      "Fill the packet before the launch party. Empty “not for” means you have not thought.",
      "Llena el paquete antes de la fiesta de lanzamiento. Un «para qué no» vacío significa que no pensaste.",
    ),
    theoryFail: L(
      "A vendor slide deck is not a model card. A Slack @channel is not on-call.",
      "Un deck de vendor no es una model card. Un @canal de Slack no es guardia.",
    ),
    model: L(
      "Packet checklist:\n\n1) Purpose / not-for\n2) Data source + date + PII fields\n3) Metrics vs dummy, plus known failure slices\n4) Owner + disable person + on-call\n5) Kill switch you have practiced once\n6) How a person contests, and the clock\n\nIf any line is blank, you are not ready to automate.",
      "Checklist del paquete:\n\n1) Propósito / para-qué-no\n2) Fuente de datos + fecha + campos PII\n3) Métricas vs dummy, más fallos conocidos\n4) Dueño + quien desactiva + guardia\n5) Kill switch que ensayaste una vez\n6) Cómo impugna una persona, y el reloj\n\nSi alguna línea está en blanco, no estás listo para automatizar.",
    ),
    example: L(
      "A no-show model ships. Card says: purpose = same-day reminder calls; not-for = denying care. Data = appointments from 2023–2025, no SSN, zip kept (flagged as quasi-id). Dummy = always-call. Failure slice = new clinic site. Owner = ops lead. Disable = same person, 15-minute rehearsal last Tuesday. Contest = front desk can restore the appointment immediately.\n\nA counterexample: the only document is a Notion page titled “AI strategy,” the CSV is in a intern’s Downloads folder, and disabling the model requires the vendor’s sales engineer in another timezone. That is a dare.",
      "Un modelo de inasistencias se publica. La card dice: propósito = llamadas de recordatorio el mismo día; para-qué-no = negar atención. Datos = citas 2023–2025, sin SSN, CP se queda (marcado como cuasi-id). Dummy = siempre-llamar. Fallo conocido = sede nueva. Dueño = lead de ops. Desactivar = la misma persona, ensayo de 15 minutos el martes. Impugnar = recepción puede restaurar la cita al momento.\n\nContraejemplo: el único documento es una página de Notion titulada «estrategia de IA», el CSV está en Descargas de un intern, y desactivar el modelo requiere al sales engineer del vendor en otro huso. Eso es un desafío.",
    ),
    sim: {
      desc: L("Refuse a launch that has no packet.", "Rechaza un lanzamiento sin paquete."),
      result: L("You treated the packet as the product, not the party.", "Trataste el paquete como el producto, no como la fiesta."),
      steps: [
        step("step-1", "A model card must include:", "Una model card debe incluir:", "Purpose and not-for.", "Propósito y para-qué-no.", ["Purpose and explicit not-for uses", "Propósito y usos para-qué-no explícitos"], ["Only the library logo", "Solo el logo de la librería"], ["The CEO’s blood type", "El tipo de sangre del CEO"], "a"),
        step("step-2", "Raw CSV only on an intern laptop means:", "CSV crudo solo en la laptop de un intern significa:", "No lineage.", "Sin linaje.", ["Excellent lineage", "Linaje excelente"], ["You do not have lineage — you have an incident waiting", "No tienes linaje — tienes un incidente esperando"], ["Differential privacy", "Privacidad diferencial"], "b"),
        step("step-3", "Never rehearsed disable path:", "Nunca ensayaste el camino de desactivar:", "You don’t have a kill switch.", "No tienes kill switch.", ["You still have a kill switch “in theory”", "Igual tienes kill switch «en teoría»"], ["You do not have a kill switch", "No tienes kill switch"], ["On-call is optional if accuracy is high", "La guardia es opcional si el accuracy es alto"], "b"),
      ],
    },
    check: [
      q("q1", "A model card’s “not for” line is empty. That means:", "La línea «para qué no» de la model card está vacía. Eso significa:", "You have not scoped it.", "No lo acotaste.", ["The model is general intelligence", "El modelo es inteligencia general"], ["You have not scoped the system", "No acotaste el sistema"], ["Compliance is complete", "El compliance está completo"], "b"),
      q("q2", "Lineage must say:", "El linaje debe decir:", "Where, when, who, PII.", "Dónde, cuándo, quién, PII.", ["Where the data came from, when, who can access it, whether it has PII", "De dónde salieron los datos, cuándo, quién accede, si hay PII"], ["Only the accuracy number", "Solo el número de accuracy"], ["The favorite activation", "La activación favorita"], "a"),
      q("q3", "A kill switch you have never practiced is:", "Un kill switch que nunca ensayaste es:", "Not real.", "No es real.", ["Good enough for production", "Suficiente para producción"], ["Not a kill switch yet", "Aún no es un kill switch"], ["A type of boosting", "Un tipo de boosting"], "b"),
      q("q4", "Owner = “the vendor” means:", "Dueño = «el vendor» significa:", "You don’t own the decision.", "No eres dueño de la decisión.", ["You own the decision", "Eres dueño de la decisión"], ["You do not own the decision", "No eres dueño de la decisión"], ["Fairness is automatic", "La equidad es automática"], "b"),
      q("q5", "A fairness slide with no card, no lineage, no disable person is:", "Una slide de equidad sin card, sin linaje, sin quien desactive es:", "Theater.", "Teatro.", ["A complete audit packet", "Un paquete de auditoría completo"], ["Still theater", "Sigue siendo teatro"], ["Required for ReLU", "Requerido para ReLU"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-ethics-07", "Audit packet scored lab", "Laboratorio calificado de paquete de auditoría", [
      q("q1", "Before launch you need:", "Antes de lanzar necesitas:", "", "", ["Purpose/not-for, lineage, owner, practiced kill switch, contest clock", "Propósito/para-qué-no, linaje, dueño, kill switch ensayado, reloj de impugnación"], ["Only a high train score", "Solo un score alto de train"], ["A longer Notion strategy page", "Una página más larga de estrategia en Notion"], "a"),
      q("q2", "CSV in Downloads with no access log is:", "CSV en Descargas sin log de acceso es:", "", "", ["Not lineage", "No es linaje"], ["A model card", "Una model card"], ["Differential privacy", "Privacidad diferencial"], "a"),
      q("q3", "Disable requires a vendor in another timezone, unrehearsed:", "Desactivar requiere un vendor en otro huso, sin ensayar:", "", "", ["A dare, not a kill switch", "Un desafío, no un kill switch"], ["Best practice", "Mejor práctica"], ["Equalized odds", "Equalized odds"], "a"),
    ]),
    reflect: L(
      "Fill the six-line packet for a system you know (or want). Which line is currently blank in real life?",
      "Llena el paquete de seis líneas para un sistema que conozcas (o quieras). ¿Qué línea está en blanco hoy en la vida real?",
    ),
  }),
];

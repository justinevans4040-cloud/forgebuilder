import { L, teaching, scoredLab } from "./lib.mjs";
import { q, step } from "./extra-lessons.mjs";

export const extraFoundationsMore = [
  teaching({
    id: "foundations-06",
    moduleId: "foundations",
    order: 6,
    minutes: 32,
    title: L("1.6 Base rates and why a “90% test” still lies", "1.6 Tasas base y por qué un «test del 90%» igual miente"),
    summary: L(
      "A rare event plus a pretty test still yields a lot of false alarms. Count the people, then divide.",
      "Un evento raro más un test bonito igual produce muchas falsas alarmas. Cuenta a la gente, luego divide.",
    ),
    theory: L(
      "Base rate is how common the thing is before you look at a test. If 1% of people have a condition, a “90% accurate” test is not a 90% chance you have it when the test fires.\n\nWork 1,000 people. 10 are sick (1%). A test that catches 90% of the sick finds 9 of them. The same test that wrongly flags 10% of the healthy flags 99 of the 990 healthy people. Now you have 9 true alarms and 99 false alarms. Of the 108 people who tested positive, only 9/108 ≈ 8% are actually sick.\n\nThat is Bayes in a napkin: start with how common it is, then update with how the test behaves on the sick and on the healthy. Sensitivity (catch rate on the sick) and specificity (quiet rate on the healthy) are two different numbers. Marketing that collapses them into “90% accurate” is hiding the 99 false alarms.\n\nThis is why rare fraud, rare disease, and rare no-shows make pretty tests look smarter than they are. The model is not lying about the test. You are lying to yourself about the base rate.\n\nIf you cannot write the four counts — sick, healthy, true positives, false positives — you do not own the test yet.",
      "La tasa base es qué tan común es la cosa antes de mirar un test. Si el 1% tiene una condición, un test «90% preciso» no es un 90% de chance de tenerla cuando el test dispara.\n\nTrabaja 1.000 personas. 10 están enfermas (1%). Un test que caza el 90% de las enfermas encuentra 9. El mismo test que marca mal al 10% de las sanas marca 99 de las 990 sanas. Ahora tienes 9 alarmas ciertas y 99 falsas. De las 108 que dieron positivo, solo 9/108 ≈ 8% están realmente enfermas.\n\nEso es Bayes en servilleta: empieza por qué tan común es, luego actualiza con cómo se comporta el test en enfermos y en sanos. Sensibilidad (tasa de caza en enfermos) y especificidad (tasa de silencio en sanos) son dos números distintos. El marketing que los aplasta en «90% preciso» esconde las 99 falsas alarmas.\n\nPor eso el fraude raro, la enfermedad rara y las inasistencias raras hacen que tests bonitos se vean más listos de lo que son. El modelo no miente sobre el test. Tú te mientes sobre la tasa base.\n\nSi no puedes escribir los cuatro conteos — enfermos, sanos, verdaderos positivos, falsos positivos — aún no eres dueño del test.",
    ),
    theoryNote: L("Count the people in each bucket before you quote a percent.", "Cuenta a la gente en cada cubeta antes de citar un por ciento."),
    theoryFail: L("“90% accurate” on a 1% event is a slogan, not a probability.", "«90% preciso» en un evento del 1% es un eslogan, no una probabilidad."),
    model: L(
      "Napkin:\n\n1) How many people? How many actually have it?\n2) How many of those does the test catch?\n3) How many healthy people does it wrongly flag?\n4) Chance it is real given a flag = true flags / all flags.\n\nIf step 1 is “rare,” step 4 is usually much smaller than the marketing number.",
      "Servilleta:\n\n1) ¿Cuánta gente? ¿Cuántos realmente lo tienen?\n2) ¿A cuántos de esos caza el test?\n3) ¿A cuántos sanos marca mal?\n4) Chance de que sea real dado un flag = flags ciertos / todos los flags.\n\nSi el paso 1 es «raro», el paso 4 suele ser mucho más chico que el número de marketing.",
    ),
    example: L(
      "A warehouse “defect detector” is 95% sensitive and 95% specific. Defects are 2 in 100 boxes. Of 1,000 boxes: 20 defects, 19 caught; 980 good, 49 false alarms. Of 68 flags, 19/68 ≈ 28% are real defects. If each false alarm stops the line for 10 minutes, you just bought a lot of downtime for a “95%” slide.\n\nA hiring screen that “is 90% accurate” on a role where 3% of applicants are a true fit has the same shape. Count first.",
      "Un «detector de defectos» de almacén es 95% sensible y 95% específico. Los defectos son 2 de 100 cajas. De 1.000 cajas: 20 defectos, 19 cazados; 980 buenas, 49 falsas alarmas. De 68 flags, 19/68 ≈ 28% son defectos reales. Si cada falsa alarma para la línea 10 minutos, acabas de comprar mucho downtime por una slide del «95%».\n\nUn filtro de contratación «90% preciso» en un rol donde el 3% de aplicantes es un fit real tiene la misma forma. Cuenta primero.",
    ),
    sim: {
      desc: L("Count people, then divide. No slogans.", "Cuenta gente, luego divide. Sin eslóganes."),
      result: L("You used the base rate instead of the brochure.", "Usaste la tasa base en vez del folleto."),
      steps: [
        step("step-1", "1,000 people, 1% sick, test catches 90% of sick. True positives?", "1.000 personas, 1% enfermas, el test caza 90% de enfermas. ¿Verdaderos positivos?", "10 sick × 0.9 = 9.", "10 enfermas × 0.9 = 9.", ["9", "9"], ["90", "90"], ["1", "1"], "a"),
        step("step-2", "Same setup, test flags 10% of the healthy. False positives?", "Mismo caso, el test marca 10% de las sanas. ¿Falsos positivos?", "990 × 0.10 = 99.", "990 × 0.10 = 99.", ["10", "10"], ["99", "99"], ["900", "900"], "b"),
        step("step-3", "9 true + 99 false flags. Chance a flag is real?", "9 ciertos + 99 flags falsos. ¿Chance de que un flag sea real?", "9/108 ≈ 8%.", "9/108 ≈ 8%.", ["90%", "90%"], ["About 8%", "Cerca del 8%"], ["50%", "50%"], "b"),
      ],
    },
    check: [
      q("q1", "Base rate is:", "La tasa base es:", "How common before the test.", "Qué tan común antes del test.", ["How pretty the ROC looks", "Qué tan bonito se ve el ROC"], ["How common the event is before you look at the test", "Qué tan común es el evento antes de mirar el test"], ["Always 50%", "Siempre 50%"], "b"),
      q("q2", "1% event, 90% catch on sick, 10% false flag on healthy. A positive is usually:", "Evento 1%, 90% de caza en enfermos, 10% flag falso en sanos. Un positivo suele ser:", "A false alarm.", "Una falsa alarma.", ["A sure diagnosis", "Un diagnóstico seguro"], ["More often a false alarm than a true case", "Más a menudo una falsa alarma que un caso cierto"], ["Proof of 90% probability", "Prueba de probabilidad 90%"], "b"),
      q("q3", "Sensitivity is:", "La sensibilidad es:", "Catch rate on the real cases.", "Tasa de caza en los casos reales.", ["Catch rate among people who actually have it", "Tasa de caza entre quienes sí lo tienen"], ["Quiet rate among the healthy", "Tasa de silencio entre los sanos"], ["Accuracy on the brochure", "Accuracy del folleto"], "a"),
      q("q4", "You cannot write the four counts. You should:", "No puedes escribir los cuatro conteos. Debes:", "Stop quoting the percent.", "Dejar de citar el por ciento.", ["Quote 90% anyway", "Citar 90% igual"], ["Stop — you do not own the test yet", "Parar — aún no eres dueño del test"], ["Average sensitivity and specificity", "Promediar sensibilidad y especificidad"], "b"),
      q("q5", "Rare fraud plus a “highly accurate” detector most often produces:", "Fraude raro más un detector «muy preciso» suele producir:", "Lots of false alarms.", "Muchas falsas alarmas.", ["Zero false alarms", "Cero falsas alarmas"], ["A pile of false alarms unless you count them", "Un montón de falsas alarmas salvo que las cuentes"], ["Automatic legal safety", "Seguridad legal automática"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-foundations-06", "Base-rate scored lab", "Laboratorio calificado de tasa base", [
      q("q1", "Of 108 flags (9 true, 99 false), P(real|flag) is about:", "De 108 flags (9 ciertos, 99 falsos), P(real|flag) es cerca de:", "", "", ["8%", "8%"], ["90%", "90%"], ["99%", "99%"], "a"),
      q("q2", "“90% accurate” hid:", "«90% preciso» escondió:", "", "", ["The 99 false alarms", "Las 99 falsas alarmas"], ["The GPU brand", "La marca de GPU"], ["The intercept", "El intercepto"], "a"),
      q("q3", "Before quoting a test percent you must know:", "Antes de citar el por ciento de un test debes saber:", "", "", ["The base rate and both error directions", "La tasa base y ambos sentidos de error"], ["Only the library name", "Solo el nombre de la librería"], ["The CEO’s favorite metric", "La métrica favorita del CEO"], "a"),
    ]),
    reflect: L(
      "Pick a rare event you care about. Write 1,000 people, how many have it, how many true flags, how many false flags. What percent of flags are real?",
      "Elige un evento raro que te importe. Escribe 1.000 personas, cuántas lo tienen, cuántos flags ciertos, cuántos falsos. ¿Qué por ciento de flags son reales?",
    ),
  }),
];

export const extraDataMore = [
  teaching({
    id: "data-05",
    moduleId: "data-features",
    order: 5,
    minutes: 30,
    title: L("2.5 Clustering and PCA are not a labeled decision", "2.5 Clustering y PCA no son una decisión etiquetada"),
    summary: L(
      "Unsupervised tools find structure. They do not name the action. Do not ship a cluster as if it were a yes/no.",
      "Las herramientas no supervisadas encuentran estructura. No nombran la acción. No publiques un cluster como si fuera un sí/no.",
    ),
    theory: L(
      "Clustering groups rows that look similar. Nobody handed it a label. “These five customers sit near each other in the numbers” is not “this customer will churn.” If you later name a cluster “high risk” because it feels spicy, you invented a label without a check.\n\nPCA (and cousins) compress correlated numbers into fewer axes. If height and inseam move together, one axis can carry most of that story. Compression is not understanding, and it is not permission to drop the original meaning. If you cannot say what the first axis is in human units, you have a pretty plot, not a feature you own.\n\nUse these tools to explore: “are there obvious groups? are ten dollar-columns really two stories?” Then go back to a labeled decision if you need a yes/no. Mixing the explore step with the ship step is how “segment 3” becomes a silent policy.\n\nDistance in clustering cares about scale — the same unit war as linear models. PCA on raw cents vs counts will worship the biggest raw number.",
      "Clustering agrupa filas que se parecen. Nadie le dio una etiqueta. «Estos cinco clientes están cerca en los números» no es «este cliente va a hacer churn». Si luego nombras un cluster «alto riesgo» porque se siente picante, inventaste una etiqueta sin comprobación.\n\nPCA (y primas) comprimen números correlacionados en menos ejes. Si altura y entrepierna se mueven juntas, un eje puede cargar casi toda esa historia. Comprimir no es entender, y no es permiso para tirar el significado original. Si no puedes decir qué es el primer eje en unidades humanas, tienes un plot bonito, no una característica de la que eres dueño.\n\nUsa estas herramientas para explorar: «¿hay grupos obvios? ¿diez columnas de dólares son en realidad dos historias?» Luego vuelve a una decisión etiquetada si necesitas un sí/no. Mezclar el paso de explorar con el de publicar es cómo «segmento 3» se vuelve una política silenciosa.\n\nLa distancia en clustering le importa la escala — la misma guerra de unidades que a los lineales. PCA en centavos crudos vs conteos adorará el número crudo más grande.",
    ),
    theoryNote: L("Explore with clusters. Ship with a named decision and a label you can check.", "Explora con clusters. Publica con una decisión nombrada y una etiqueta que puedas comprobar."),
    theoryFail: L("Renaming cluster 4 to “fraud” is not a model. It is a vibe with a color.", "Renombrar el cluster 4 a «fraude» no es un modelo. Es una vibra con color."),
    model: L(
      "Two boxes:\n\nEXPLORE — clustering / PCA, no action yet.\nDECIDE — a label, a cost, a check.\n\nIf a slide jumps from “we found 4 clusters” to “auto-deny cluster 2,” you skipped the second box.",
      "Dos cajas:\n\nEXPLORAR — clustering / PCA, aún sin acción.\nDECIDIR — una etiqueta, un costo, una comprobación.\n\nSi una slide salta de «encontramos 4 clusters» a «auto-negar cluster 2», te saltaste la segunda caja.",
    ),
    example: L(
      "A retailer runs k-means on spend, visits, and zip. Cluster 2 is “suburban, medium spend.” Marketing names it “loyal.” Six months later they auto-email cluster 2 a discount. Nobody checked whether those people actually return. The cluster was a map. The email was a decision without a label.\n\nPCA on 12 correlated lab values: the first axis is “everything is a bit high together.” Useful for a doctor’s glance. Illegal as a silent hire/fire score.",
      "Un retailer corre k-means con gasto, visitas y CP. El cluster 2 es «suburbano, gasto medio». Marketing lo nombra «leal». Seis meses después auto-envían un descuento al cluster 2. Nadie comprobó si esa gente realmente vuelve. El cluster era un mapa. El email fue una decisión sin etiqueta.\n\nPCA en 12 valores de lab correlacionados: el primer eje es «todo está un poco alto junto». Útil para una mirada médica. Ilegal como score silencioso de contratar/despedir.",
    ),
    sim: {
      desc: L("Keep explore tools from becoming silent policy.", "Que las herramientas de explorar no se vuelvan política silenciosa."),
      result: L("You refused to ship a renamed cluster as a decision.", "Rechazaste publicar un cluster renombrado como decisión."),
      steps: [
        step("step-1", "k-means groups rows by:", "k-means agrupa filas por:", "Similarity, not a label.", "Similitud, no una etiqueta.", ["A human-provided yes/no label", "Una etiqueta sí/no humana"], ["How close the numbers sit, with no target required", "Qué tan cerca están los números, sin objetivo requerido"], ["The GPU temperature", "La temperatura de la GPU"], "b"),
        step("step-2", "PCA’s first axis is most honestly:", "El primer eje de PCA es más honestamente:", "A compression of correlated numbers.", "Una compresión de números correlacionados.", ["A compression of correlated inputs — meaning still needs a human sentence", "Una compresión de entradas correlacionadas — el significado aún necesita una frase humana"], ["Proof of causality", "Prueba de causalidad"], ["A legal decision", "Una decisión legal"], "a"),
        step("step-3", "Auto-denying “cluster 2” with no labeled check is:", "Auto-negar el «cluster 2» sin check etiquetado es:", "A vibe policy.", "Una política de vibra.", ["Fine unsupervised MLOps", "MLOps no supervisado correcto"], ["A decision you invented without a check", "Una decisión que inventaste sin comprobación"], ["Required for PCA", "Requerido para PCA"], "b"),
      ],
    },
    check: [
      q("q1", "Clustering without a target is:", "Clustering sin objetivo es:", "Unsupervised structure.", "Estructura no supervisada.", ["A labeled yes/no", "Un sí/no etiquetado"], ["Unsupervised grouping", "Agrupación no supervisada"], ["Reinforcement learning", "Aprendizaje por refuerzo"], "b"),
      q("q2", "PCA is mainly:", "PCA es principalmente:", "Compression.", "Compresión.", ["A way to compress correlated numbers", "Una forma de comprimir números correlacionados"], ["A fairness certificate", "Un certificado de equidad"], ["A kill switch", "Un kill switch"], "a"),
      q("q3", "Renaming a cluster “high risk” without labels is:", "Renombrar un cluster «alto riesgo» sin etiquetas es:", "Inventing a label.", "Inventar una etiqueta.", ["Science", "Ciencia"], ["Inventing a label without a check", "Inventar una etiqueta sin comprobación"], ["Required by k-means", "Lo exige k-means"], "b"),
      q("q4", "Distance-based clustering on unscaled cents vs counts:", "Clustering por distancia en centavos vs conteos sin escalar:", "Unit war.", "Guerra de unidades.", ["Is always fair", "Siempre es justo"], ["Can worship the biggest raw units", "Puede adorar las unidades crudas más grandes"], ["Ignores scale forever", "Ignora la escala para siempre"], "b"),
      q("q5", "After you explore clusters you still need, to ship a yes/no:", "Después de explorar clusters aún necesitas, para publicar un sí/no:", "A labeled decision and a check.", "Una decisión etiquetada y un check.", ["A labeled decision, a cost, and a check", "Una decisión etiquetada, un costo y un check"], ["Only a prettier color palette", "Solo una paleta más bonita"], ["More clusters", "Más clusters"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-data-05", "Unsupervised scored lab", "Laboratorio calificado no supervisado", [
      q("q1", "A cluster is:", "Un cluster es:", "", "", ["A group by similarity, not automatically a decision", "Un grupo por similitud, no automáticamente una decisión"], ["A legal deny", "Un rechazo legal"], ["The label", "La etiqueta"], "a"),
      q("q2", "PCA without a human sentence for the axis is:", "PCA sin una frase humana para el eje es:", "", "", ["A plot you do not own yet", "Un plot del que aún no eres dueño"], ["A shipped policy", "Una política publicada"], ["PII", "PII"], "a"),
      q("q3", "To turn exploration into a product you need:", "Para volver exploración en producto necesitas:", "", "", ["A checkable label and a named action", "Una etiqueta comprobable y una acción nombrada"], ["Only more clusters", "Solo más clusters"], ["A bigger k", "Un k más grande"], "a"),
    ]),
    reflect: L(
      "Name one clustering or PCA plot you have seen (or would run). What decision would be illegal to attach to it without a new labeled check?",
      "Nombra un plot de clustering o PCA que hayas visto (o correrías). ¿Qué decisión sería ilegal colgarle sin un check etiquetado nuevo?",
    ),
  }),
];

export const extraEval = [
  teaching({
    id: "eval-04",
    moduleId: "evaluation",
    order: 4,
    minutes: 32,
    title: L("4.4 Confusion-matrix arithmetic you can do by hand", "4.4 Aritmética de matriz de confusión que puedes hacer a mano"),
    summary: L(
      "Accuracy, precision, and recall are fractions from four counts. If you cannot compute them, you do not own the metric.",
      "Accuracy, precisión y recall son fracciones de cuatro conteos. Si no puedes calcularlas, no eres dueño de la métrica.",
    ),
    theory: L(
      "Write four numbers. Nothing else is a confusion matrix.\n\nTrue positive (TP): you said yes, it was yes.\nFalse positive (FP): you said yes, it was no.\nFalse negative (FN): you said no, it was yes.\nTrue negative (TN): you said no, it was no.\n\n100 people, 10 actually sick. The model flags 20. Of those 20, 8 are really sick. Then:\nTP = 8\nFP = 12 (the other flags)\nFN = 2 (10 sick minus 8 caught)\nTN = 78 (80 healthy minus 12 false flags)\nCheck: 8+12+2+78 = 100.\n\nAccuracy = (TP+TN)/all = 86/100 = 0.86\nPrecision = TP/(TP+FP) = 8/20 = 0.40  (when we alarm, how often right)\nRecall = TP/(TP+FN) = 8/10 = 0.80  (of the sick, how many we caught)\n\nThe 0.86 looks fine. The 0.40 says most alarms are wrong. If you only quote accuracy, you are performing.\n\nSpecificity = TN/(TN+FP) = 78/90 ≈ 0.87 (of the healthy, how many we left alone).\n\nIf any cell is missing, stop. A library that prints F1 from a mystery matrix is not a substitute for the four counts.",
      "Escribe cuatro números. Nada más es una matriz de confusión.\n\nVerdadero positivo (TP): dijiste sí, era sí.\nFalso positivo (FP): dijiste sí, era no.\nFalso negativo (FN): dijiste no, era sí.\nVerdadero negativo (TN): dijiste no, era no.\n\n100 personas, 10 realmente enfermas. El modelo marca 20. De esas 20, 8 sí están enfermas. Entonces:\nTP = 8\nFP = 12 (los otros flags)\nFN = 2 (10 enfermas menos 8 cazadas)\nTN = 78 (80 sanas menos 12 flags falsos)\nChequeo: 8+12+2+78 = 100.\n\nAccuracy = (TP+TN)/todos = 86/100 = 0.86\nPrecisión = TP/(TP+FP) = 8/20 = 0.40  (cuando alarmamos, qué tan seguido acertamos)\nRecall = TP/(TP+FN) = 8/10 = 0.80  (de las enfermas, cuántas cazamos)\n\nEl 0.86 se ve bien. El 0.40 dice que la mayoría de alarmas están mal. Si solo citas accuracy, estás actuando.\n\nEspecificidad = TN/(TN+FP) = 78/90 ≈ 0.87 (de las sanas, a cuántas dejamos en paz).\n\nSi falta una celda, párate. Una librería que imprime F1 de una matriz misterio no sustituye los cuatro conteos.",
    ),
    theoryNote: L("Four counts first. Fractions second. Never the reverse.", "Primero cuatro conteos. Luego fracciones. Nunca al revés."),
    theoryFail: L("Quoting 86% accuracy while hiding 12 false alarms is a costume.", "Citar 86% de accuracy escondiendo 12 falsas alarmas es un disfraz."),
    model: L(
      "Grid:\n\n          Predicted yes    Predicted no\nReal yes     TP                FN\nReal no      FP                TN\n\nPrecision uses the predicted-yes column. Recall uses the real-yes row. Accuracy uses the diagonal over everything.",
      "Grilla:\n\n          Predijo sí     Predijo no\nReal sí      TP              FN\nReal no      FP              TN\n\nLa precisión usa la columna predijo-sí. El recall usa la fila real-sí. Accuracy usa la diagonal sobre todo.",
    ),
    example: L(
      "Fraud: 1,000 transactions, 20 frauds. Model flags 50. 15 of the flags are real fraud.\nTP=15, FP=35, FN=5, TN=945.\nAccuracy = 960/1000 = 0.96 (looks heroic).\nPrecision = 15/50 = 0.30 (most flags waste an analyst).\nRecall = 15/20 = 0.75 (you still missed 5 frauds).\nIf each missed fraud costs $2,000 and each false flag costs 20 minutes, the 0.96 is not the product. The 5 and the 35 are.",
      "Fraude: 1.000 transacciones, 20 fraudes. El modelo marca 50. 15 de los flags son fraude real.\nTP=15, FP=35, FN=5, TN=945.\nAccuracy = 960/1000 = 0.96 (se ve heroico).\nPrecisión = 15/50 = 0.30 (la mayoría de flags queman un analista).\nRecall = 15/20 = 0.75 (aún se te escaparon 5 fraudes).\nSi cada fraude fallado cuesta $2.000 y cada flag falso cuesta 20 minutos, el 0.96 no es el producto. Los 5 y los 35 sí.",
    ),
    sim: {
      desc: L("Compute cells, then the fractions.", "Calcula celdas, luego las fracciones."),
      result: L("You owned the four counts.", "Fuiste dueño de los cuatro conteos."),
      steps: [
        step("step-1", "10 sick, 8 caught, 20 flags. FP?", "10 enfermas, 8 cazadas, 20 flags. ¿FP?", "20−8=12.", "20−8=12.", ["2", "2"], ["12", "12"], ["8", "8"], "b"),
        step("step-2", "TP=8, FP=12. Precision?", "TP=8, FP=12. ¿Precisión?", "8/20=0.40.", "8/20=0.40.", ["0.40", "0.40"], ["0.80", "0.80"], ["0.86", "0.86"], "a"),
        step("step-3", "TP=8, FN=2. Recall?", "TP=8, FN=2. ¿Recall?", "8/10=0.80.", "8/10=0.80.", ["0.40", "0.40"], ["0.86", "0.86"], ["0.80", "0.80"], "c"),
      ],
    },
    check: [
      q("q1", "Precision is:", "La precisión es:", "TP / alarms.", "TP / alarmas.", ["TP / (TP+FP)", "TP / (TP+FP)"], ["TP / (TP+FN)", "TP / (TP+FN)"], ["(TP+TN)/all", "(TP+TN)/todos"], "a"),
      q("q2", "Recall is:", "El recall es:", "Caught / all real yes.", "Cazados / todos los sí reales.", ["TP / (TP+FP)", "TP / (TP+FP)"], ["TP / (TP+FN)", "TP / (TP+FN)"], ["TN / (TN+FP)", "TN / (TN+FP)"], "b"),
      q("q3", "TP=8, TN=78, n=100. Accuracy?", "TP=8, TN=78, n=100. ¿Accuracy?", "0.86.", "0.86.", ["0.40", "0.40"], ["0.86", "0.86"], ["0.08", "0.08"], "b"),
      q("q4", "FN is:", "FN es:", "Missed real yes.", "Sí real fallado.", ["Said yes, was no", "Dijiste sí, era no"], ["Said no, was yes", "Dijiste no, era sí"], ["Said no, was no", "Dijiste no, era no"], "b"),
      q("q5", "If you cannot fill TP, FP, FN, TN you should:", "Si no puedes llenar TP, FP, FN, TN debes:", "Refuse the metric.", "Rechazar la métrica.", ["Quote F1 from a blog", "Citar F1 de un blog"], ["Refuse to quote the metric", "Rechazar citar la métrica"], ["Average precision and recall in your head", "Promediar precisión y recall de cabeza"], "b"),
    ],
    tf: scoredLab("tf-ai-ml-eval-04", "Matrix arithmetic scored lab", "Laboratorio calificado de aritmética de matriz", [
      q("q1", "TP=15, FP=35. Precision?", "TP=15, FP=35. ¿Precisión?", "", "", ["0.30", "0.30"], ["0.75", "0.75"], ["0.96", "0.96"], "a"),
      q("q2", "TP=15, FN=5. Recall?", "TP=15, FN=5. ¿Recall?", "", "", ["0.30", "0.30"], ["0.75", "0.75"], ["1.00", "1.00"], "b"),
      q("q3", "Four cells must sum to:", "Las cuatro celdas deben sumar:", "", "", ["The number of people you scored", "El número de personas que puntuaste"], ["Always 1", "Siempre 1"], ["The learning rate", "El learning rate"], "a"),
    ]),
    reflect: L(
      "Write TP, FP, FN, TN for a decision you care about (invent honest counts if you must). Compute accuracy, precision, and recall. Which number would you be tempted to hide?",
      "Escribe TP, FP, FN, TN para una decisión que te importe (inventa conteos honestos si hace falta). Calcula accuracy, precisión y recall. ¿Qué número te tentaría esconder?",
    ),
  }),
  teaching({
    id: "eval-05",
    moduleId: "evaluation",
    order: 5,
    minutes: 30,
    title: L("4.5 ROC, AUC, and what a curve is not allowed to hide", "4.5 ROC, AUC y lo que una curva no puede esconder"),
    summary: L(
      "ROC plots catch-rate against false-alarm rate as you slide the threshold. AUC is one area. It is not a cost.",
      "ROC grafica tasa de caza contra tasa de falsa alarma al deslizar el umbral. AUC es un área. No es un costo.",
    ),
    theory: L(
      "Every threshold is a different confusion matrix. ROC is the trail of those matrices: x = false positive rate = FP/(FP+TN), y = true positive rate = recall = TP/(TP+FN).\n\nA coin-flip model hugs the diagonal. A useful model bows toward the top-left (catch more without flooding false alarms). AUC is the area under that curve — roughly, the chance a random real-yes scores higher than a random real-no.\n\nAUC 0.90 can still be a terrible product. It averages over every threshold, including ones you will never use. If your desk can only handle 12 false alarms a day, you live at one point on the curve, not in the area.\n\nROC also ignores how rare the event is. Two problems with 1% vs 40% base rate can share an AUC and have wildly different precision at the threshold you actually pick.\n\nRead the curve at the operating point you can staff. If you cannot name that point, AUC is a trophy.",
      "Cada umbral es una matriz de confusión distinta. ROC es el rastro de esas matrices: x = tasa de falsos positivos = FP/(FP+TN), y = tasa de verdaderos positivos = recall = TP/(TP+FN).\n\nUn modelo de moneda se pega a la diagonal. Un modelo útil se curva hacia arriba-izquierda (cazar más sin inundar de falsas alarmas). AUC es el área bajo esa curva — a grandes rasgos, la chance de que un sí-real al azar tenga score más alto que un no-real al azar.\n\nAUC 0.90 igual puede ser un producto terrible. Promedia todos los umbrales, incluidos los que nunca usarás. Si tu escritorio solo aguanta 12 falsas alarmas al día, vives en un punto de la curva, no en el área.\n\nROC también ignora qué tan raro es el evento. Dos problemas con tasa base 1% vs 40% pueden compartir AUC y tener precisión salvajemente distinta en el umbral que sí eliges.\n\nLee la curva en el punto operativo que puedes staffear. Si no puedes nombrar ese punto, AUC es un trofeo.",
    ),
    theoryNote: L("Name the threshold you can staff. Then read that point, not only AUC.", "Nombra el umbral que puedes staffear. Luego lee ese punto, no solo el AUC."),
    theoryFail: L("Shipping on AUC while the desk drowns is a curve-shaped shrug.", "Publicar por AUC mientras el escritorio se ahoga es un encogimiento con forma de curva."),
    model: L(
      "X = false-alarm rate among the healthy. Y = catch rate among the real events. One dot per threshold. AUC = area. Operating point = the dot you can actually live with.",
      "X = tasa de falsa alarma entre los sanos. Y = tasa de caza entre los eventos reales. Un punto por umbral. AUC = área. Punto operativo = el punto con el que realmente puedes vivir.",
    ),
    example: L(
      "Three thresholds on the same 100-person, 10-sick file:\nAt 0.9: TPR 0.40, FPR 0.02 (quiet desk, missed most).\nAt 0.5: TPR 0.80, FPR 0.13 (the 8/12 matrix from 4.4).\nAt 0.1: TPR 0.95, FPR 0.50 (almost everyone flagged).\nAUC might be 0.88. Night-shift staffing only works near 0.9. Quoting 0.88 without the 0.9 point is hiding the product.",
      "Tres umbrales en el mismo archivo de 100 personas, 10 enfermas:\nEn 0.9: TPR 0.40, FPR 0.02 (escritorio quieto, fallaste la mayoría).\nEn 0.5: TPR 0.80, FPR 0.13 (la matriz 8/12 de 4.4).\nEn 0.1: TPR 0.95, FPR 0.50 (casi todos marcados).\nAUC podría ser 0.88. El turno de noche solo funciona cerca de 0.9. Citar 0.88 sin el punto 0.9 es esconder el producto.",
    ),
    sim: {
      desc: L("Read a curve as thresholds, not as a trophy.", "Lee una curva como umbrales, no como trofeo."),
      result: L("You picked an operating point, not an area.", "Elegiste un punto operativo, no un área."),
      steps: [
        step("step-1", "ROC x-axis is:", "El eje x de ROC es:", "False positive rate.", "Tasa de falsos positivos.", ["Precision", "Precisión"], ["False positive rate among the real-no", "Tasa de falsos positivos entre los no-reales"], ["Base rate", "Tasa base"], "b"),
        step("step-2", "AUC 0.90 with a desk that can only take 5 flags/day means you must:", "AUC 0.90 con un escritorio que solo aguanta 5 flags/día significa que debes:", "Read the point you can staff.", "Leer el punto que puedes staffear.", ["Ship on AUC alone", "Publicar solo con AUC"], ["Read the operating point you can staff", "Leer el punto operativo que puedes staffear"], ["Lower AUC on purpose", "Bajar el AUC a propósito"], "b"),
        step("step-3", "ROC ignores:", "ROC ignora:", "How rare the event is.", "Qué tan raro es el evento.", ["How rare the event is (base rate / precision at a point)", "Qué tan raro es el evento (tasa base / precisión en un punto)"], ["False positive rate", "La tasa de falsos positivos"], ["True positive rate", "La tasa de verdaderos positivos"], "a"),
      ],
    },
    check: [
      q("q1", "A ROC curve is:", "Una curva ROC es:", "TPR vs FPR across thresholds.", "TPR vs FPR a través de umbrales.", ["TPR vs FPR as you slide the threshold", "TPR vs FPR al deslizar el umbral"], ["A legal certificate", "Un certificado legal"], ["Train loss", "Pérdida de train"], "a"),
      q("q2", "AUC is roughly:", "AUC es a grandes rasgos:", "Ranking chance.", "Chance de ranking.", ["The chance a random yes scores higher than a random no", "La chance de que un sí al azar tenga score más alto que un no al azar"], ["The cost of a miss", "El costo de un miss"], ["Always the operating point", "Siempre el punto operativo"], "a"),
      q("q3", "High AUC can still fail if:", "Un AUC alto igual puede fallar si:", "You cannot staff the point you need.", "No puedes staffear el punto que necesitas.", ["The desk cannot live at any useful point on the curve", "El escritorio no puede vivir en ningún punto útil de la curva"], ["Python is 3.11", "Python es 3.11"], ["You reported dummy accuracy too", "También reportaste accuracy del dummy"], "a"),
      q("q4", "Coin-flip ROC hugs:", "El ROC de una moneda se pega a:", "The diagonal.", "La diagonal.", ["The top-left corner", "La esquina arriba-izquierda"], ["The diagonal", "La diagonal"], ["AUC = 1", "AUC = 1"], "b"),
      q("q5", "Before celebrating AUC you name:", "Antes de celebrar AUC nombras:", "The staffed threshold.", "El umbral staffeado.", ["The threshold you can actually operate", "El umbral que realmente puedes operar"], ["The GPU", "La GPU"], ["The cluster id", "El id del cluster"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-eval-05", "ROC scored lab", "Laboratorio calificado de ROC", [
      q("q1", "ROC y-axis is:", "El eje y de ROC es:", "", "", ["Recall / TPR", "Recall / TPR"], ["Accuracy", "Accuracy"], ["Learning rate", "Learning rate"], "a"),
      q("q2", "AUC averages:", "AUC promedia:", "", "", ["Thresholds you may never use", "Umbrales que quizá nunca uses"], ["Only the staffed point", "Solo el punto staffeado"], ["PII fields", "Campos PII"], "a"),
      q("q3", "Same AUC, 1% vs 40% base rate:", "Mismo AUC, tasa base 1% vs 40%:", "", "", ["Precision at your threshold can still be wildly different", "La precisión en tu umbral igual puede ser salvajemente distinta"], ["Precision is guaranteed identical", "La precisión está garantizada idéntica"], ["ROC is illegal", "ROC es ilegal"], "a"),
    ]),
    reflect: L(
      "For a real alert desk: how many false alarms per day can you staff? Which threshold (even a guess) lives there — and what AUC would hide that?",
      "Para un escritorio de alertas real: ¿cuántas falsas alarmas por día puedes staffear? ¿Qué umbral (aunque sea un guess) vive ahí — y qué AUC escondería eso?",
    ),
  }),
  teaching({
    id: "eval-06",
    moduleId: "evaluation",
    order: 6,
    minutes: 30,
    title: L("4.6 Calibration: 0.7 has to mean about 70%", "4.6 Calibración: 0.7 tiene que significar cerca del 70%"),
    summary: L(
      "A score used as a probability must match reality in buckets. Ranking well is not the same as being honest about chance.",
      "Un score usado como probabilidad debe calzar con la realidad en cubetas. Rankear bien no es lo mismo que ser honesto sobre la chance.",
    ),
    theory: L(
      "If you tell a nurse “this patient is 0.70 likely to no-show,” then among many patients with scores near 0.70, about 70% should actually no-show. If only 40% do, the number is a costume. That mismatch is miscalibration.\n\nROC/AUC can look great while calibration is rotten: the model ranks the risky people above the safe ones, but every number is too cocky (or too shy). Ranking helps you sort a list. Calibration matters when a human treats the number as a chance — staffing, cash, informed consent.\n\nCheck: dump scores into buckets (0.0–0.1, 0.1–0.2, …). In the 0.6–0.7 bucket, what fraction actually happened? Plot predicted vs observed. A diagonal is honest. A bow above the diagonal is overconfident.\n\nFixing calibration (Platt scaling, isotonic, or just not quoting the raw score as a percent) is a product choice. Do it on validation, not by peeking at test until the plot looks cute.\n\nIf the UI says “70%” and you never bucket-checked, you shipped a vibe.",
      "Si le dices a una enfermera «este paciente tiene 0.70 de chance de faltar», entonces entre muchos pacientes con scores cerca de 0.70, cerca del 70% debería faltar de verdad. Si solo el 40% falta, el número es un disfraz. Ese desajuste es mala calibración.\n\nROC/AUC puede verse genial con calibración podrida: el modelo rankea a los riesgosos sobre los seguros, pero cada número es demasiado creído (o demasiado tímido). Rankear ayuda a ordenar una lista. La calibración importa cuando un humano trata el número como chance — plantilla, plata, consentimiento informado.\n\nCheck: tira scores a cubetas (0.0–0.1, 0.1–0.2, …). En la cubeta 0.6–0.7, ¿qué fracción pasó de verdad? Grafica predicho vs observado. Una diagonal es honesta. Un arco sobre la diagonal es exceso de confianza.\n\nArreglar calibración (Platt, isotónico, o simplemente no citar el score crudo como por ciento) es una elección de producto. Hazlo en validación, no mirando test hasta que el plot se vea lindo.\n\nSi la UI dice «70%» y nunca chequeaste por cubetas, publicaste una vibra.",
    ),
    theoryNote: L("Bucket the scores. Compare predicted percent to observed percent.", "Agrupa los scores. Compara el por ciento predicho con el observado."),
    theoryFail: L("A slick 0.73 in the UI with no bucket check is a dressed-up guess.", "Un 0.73 elegante en la UI sin check de cubetas es una conjetura vestida."),
    model: L(
      "Two jobs:\n\nRANK — who is riskier than whom (AUC can help).\nCHANCE — does 0.7 happen ~70% of the time (calibration).\n\nIf the screen shows a percent, you signed up for the second job.",
      "Dos trabajos:\n\nRANK — quién es más riesgoso que quién (AUC puede ayudar).\nCHANCE — ¿0.7 pasa ~70% de las veces (calibración).\n\nSi la pantalla muestra un por ciento, te apuntaste al segundo trabajo.",
    ),
    example: L(
      "100 patients scored 0.70 ± 0.05. 40 actually no-show. The UI said ~70%. Reality was 40%. The ranking might still be useful (those 100 were riskier than the 0.10 bucket). The percent was a lie. Either recalibrate, or stop printing percents and print a rank/band (“higher than usual”).\n\nWeather apps that say 30% rain and it rains 30% of those days are calibrated. A fraud score of 0.9 that is fraud 20% of the time is not.",
      "100 pacientes con score 0.70 ± 0.05. 40 realmente faltan. La UI dijo ~70%. La realidad fue 40%. El ranking igual puede servir (esos 100 eran más riesgosos que la cubeta 0.10). El por ciento fue una mentira. O recalibras, o dejas de imprimir por cientos e imprimes un rango/banda («más alto que lo usual»).\n\nLas apps del clima que dicen 30% de lluvia y llueve el 30% de esos días están calibradas. Un score de fraude 0.9 que es fraude el 20% de las veces no lo está.",
    ),
    sim: {
      desc: L("Treat a printed percent as a claim you must bucket-check.", "Trata un por ciento impreso como un claim que debes checar por cubetas."),
      result: L("You separated ranking from chance.", "Separaste ranking de chance."),
      steps: [
        step("step-1", "100 people scored ~0.7, 40 events. The 0.7 is:", "100 personas con score ~0.7, 40 eventos. El 0.7 está:", "Overconfident.", "Exceso de confianza.", ["Calibrated", "Calibrado"], ["Overconfident", "Con exceso de confianza"], ["A legal guarantee", "Una garantía legal"], "b"),
        step("step-2", "Great AUC plus rotten calibration means the model:", "Gran AUC más calibración podrida significa que el modelo:", "Ranks, but percents lie.", "Rankea, pero los por cientos mienten.", ["Ranks usefully but the printed chance is dishonest", "Rankea útil pero la chance impresa es deshonesta"], ["Is fair automatically", "Es justo en automático"], ["Needs more clusters", "Necesita más clusters"], "a"),
        step("step-3", "If the UI prints a percent you must:", "Si la UI imprime un por ciento debes:", "Bucket-check it.", "Checarlo por cubetas.", ["Assume 0.5 is sacred", "Asumir que 0.5 es sagrado"], ["Bucket-check predicted vs observed", "Checar por cubetas predicho vs observado"], ["Hide the dummy", "Esconder el dummy"], "b"),
      ],
    },
    check: [
      q("q1", "Calibration asks:", "La calibración pregunta:", "Does 0.7 happen ~70%?", "¿0.7 pasa ~70%?", ["Whether 0.7-scored cases happen about 70% of the time", "Si los casos con 0.7 ocurren cerca del 70% de las veces"], ["Whether AUC is 1", "Si el AUC es 1"], ["Whether you used ReLU", "Si usaste ReLU"], "a"),
      q("q2", "AUC can be high while calibration is bad because:", "AUC puede ser alto con calibración mala porque:", "Ranking ≠ chance.", "Rankear ≠ chance.", ["Ranking people is not the same as honest percents", "Rankear gente no es lo mismo que por cientos honestos"], ["Python forbids both", "Python prohíbe ambos"], ["Base rate is always 50%", "La tasa base siempre es 50%"], "a"),
      q("q3", "A reliability plot compares:", "Un plot de confiabilidad compara:", "Predicted vs observed in buckets.", "Predicho vs observado en cubetas.", ["Predicted percent vs observed percent in score buckets", "Por ciento predicho vs observado en cubetas de score"], ["Train loss vs GPU temp", "Pérdida de train vs temp de GPU"], ["Cluster colors", "Colores de cluster"], "a"),
      q("q4", "Overconfident scores sit:", "Los scores con exceso de confianza quedan:", "Above the diagonal.", "Sobre la diagonal.", ["On the dummy", "En el dummy"], ["Above the perfect diagonal (predicted > observed)", "Sobre la diagonal perfecta (predicho > observado)"], ["At AUC 0.5", "En AUC 0.5"], "b"),
      q("q5", "If you cannot bucket-check, the honest UI is:", "Si no puedes checar por cubetas, la UI honesta es:", "A band, not a fake percent.", "Una banda, no un por ciento falso.", ["A rank/band, not a fake 73%", "Un rango/banda, no un 73% falso"], ["More decimal places", "Más decimales"], ["The word “AI”", "La palabra «IA»"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-eval-06", "Calibration scored lab", "Laboratorio calificado de calibración", [
      q("q1", "70% printed, 40% observed in that bucket:", "70% impreso, 40% observado en esa cubeta:", "", "", ["Miscalibrated / overconfident", "Mal calibrado / exceso de confianza"], ["Perfect", "Perfecto"], ["A ROC axis", "Un eje ROC"], "a"),
      q("q2", "When a human treats the score as a chance you need:", "Cuando un humano trata el score como chance necesitas:", "", "", ["A calibration check, not only AUC", "Un check de calibración, no solo AUC"], ["More layers", "Más capas"], ["A cluster name", "Un nombre de cluster"], "a"),
      q("q3", "Recalibrate using:", "Recalibra usando:", "", "", ["Validation, not test shopping", "Validación, no shopping de test"], ["The sealed test until the plot is cute", "El test sellado hasta que el plot se vea lindo"], ["The label mean of the whole CSV", "La media de etiqueta de todo el CSV"], "a"),
    ]),
    reflect: L(
      "Does your next model’s UI print a percent? How would you bucket-check it — and what would you show instead if you cannot?",
      "¿La UI de tu próximo modelo imprime un por ciento? ¿Cómo lo checarías por cubetas — y qué mostrarías si no puedes?",
    ),
  }),
  teaching({
    id: "eval-07",
    moduleId: "evaluation",
    order: 7,
    minutes: 28,
    title: L("4.7 F1 is a compromise — it can hide the costly error", "4.7 F1 es un compromiso — puede esconder el error caro"),
    summary: L(
      "F1 blends precision and recall. If one error is ten times costlier, F1 can look “fine” while you fail the job.",
      "F1 mezcla precisión y recall. Si un error es diez veces más caro, F1 puede verse «bien» mientras fallas el trabajo.",
    ),
    theory: L(
      "F1 is the harmonic mean of precision and recall: 2 × P × R / (P + R). It punishes you if either side is terrible. That is useful as a single homework number. It is not a cost.\n\nFrom 4.4: P=0.40, R=0.80. F1 = 2×0.40×0.80 / (0.40+0.80) = 0.64/1.20 ≈ 0.53. A teammate can say “F1 is 0.53, not bad.” Meanwhile each false negative costs $10,000 and each false positive costs $50. You are optimizing a blend that treats those as cousins.\n\nWeighted F1, class weights, and “just maximize F1 on validation” still do not name dollars or harm. If the costly cell is FN, you may accept ugly precision to buy recall. If the costly cell is FP (a freeze on a good customer), you may accept missed fraud to keep the desk sane. F1 will scold both choices even when they are right.\n\nReport F1 if you want a compact homework score. Next to it, report the costly cell’s count and a dummy. If F1 improved while the costly cell got worse, you optimized the wrong number.",
      "F1 es la media armónica de precisión y recall: 2 × P × R / (P + R). Te castiga si un lado está terrible. Eso sirve como un solo número de tarea. No es un costo.\n\nDe 4.4: P=0.40, R=0.80. F1 = 2×0.40×0.80 / (0.40+0.80) = 0.64/1.20 ≈ 0.53. Un compañero puede decir «F1 es 0.53, no está mal». Mientras tanto cada falso negativo cuesta $10.000 y cada falso positivo $50. Estás optimizando una mezcla que trata esos como primos.\n\nF1 ponderado, pesos de clase y «maximiza F1 en validación» igual no nombran dólares ni daño. Si la celda cara es FN, puedes aceptar precisión fea para comprar recall. Si la celda cara es FP (congelar a un buen cliente), puedes aceptar fraude fallado para que el escritorio no enloquezca. F1 regañará ambas elecciones aunque sean correctas.\n\nReporta F1 si quieres un score compacto de tarea. Al lado, reporta el conteo de la celda cara y un dummy. Si F1 mejoró mientras la celda cara empeoró, optimizaste el número equivocado.",
    ),
    theoryNote: L("Put the costly cell’s count next to F1, or F1 is homework.", "Pon el conteo de la celda cara junto al F1, o el F1 es tarea."),
    theoryFail: L("A leaderboard F1 that moved the costly error the wrong way is a trophy on a fire.", "Un F1 de leaderboard que movió el error caro al lado equivocado es un trofeo sobre un incendio."),
    model: L(
      "F1 = blend of P and R. Cost = which cell hurts. If those disagree, cost wins. Write both numbers on the same slide.",
      "F1 = mezcla de P y R. Costo = qué celda duele. Si no coinciden, gana el costo. Escribe ambos números en la misma slide.",
    ),
    example: L(
      "Cancer screen: miss (FN) is catastrophic. A model with P=0.20, R=0.95 has F1 ≈ 0.33 — “low.” A pickier model with P=0.80, R=0.40 has F1 ≈ 0.53 — “better” on the homework, worse on the job if you cannot miss. The clinician does not eat F1.\n\nSpam filter on invoices: FP freezes cash. High-recall/low-precision looks like a nice F1 and a dead accounts-payable queue.",
      "Tamiz de cáncer: fallar (FN) es catastrófico. Un modelo con P=0.20, R=0.95 tiene F1 ≈ 0.33 — «bajo». Un modelo más picky con P=0.80, R=0.40 tiene F1 ≈ 0.53 — «mejor» en la tarea, peor en el trabajo si no puedes fallar. El clínico no se come el F1.\n\nFiltro de spam en facturas: FP congela la plata. Alto-recall/baja-precisión se ve como un F1 lindo y una cola de cuentas por pagar muerta.",
    ),
    sim: {
      desc: L("Refuse F1 as a substitute for the costly cell.", "Rechaza F1 como sustituto de la celda cara."),
      result: L("You kept cost next to the blend.", "Dejaste el costo junto a la mezcla."),
      steps: [
        step("step-1", "P=0.40, R=0.80. F1 is about:", "P=0.40, R=0.80. F1 es cerca de:", "0.53.", "0.53.", ["0.53", "0.53"], ["1.20", "1.20"], ["0.32", "0.32"], "a"),
        step("step-2", "FN costs $10k, FP costs $50. You should optimize:", "FN cuesta $10k, FP cuesta $50. Debes optimizar:", "The costly cell, not F1 alone.", "La celda cara, no solo F1.", ["F1 only", "Solo F1"], ["The costly cell’s count (and say so)", "El conteo de la celda cara (y decirlo)"], ["AUC only", "Solo AUC"], "b"),
        step("step-3", "F1 went up, costly misses went up. You:", "F1 subió, los misses caros subieron. Tú:", "Failed the job.", "Fallaste el trabajo.", ["Succeeded", "Tuviste éxito"], ["Optimized the wrong number", "Optimizaste el número equivocado"], ["Proved calibration", "Probaste calibración"], "b"),
      ],
    },
    check: [
      q("q1", "F1 is:", "F1 es:", "Harmonic mean of P and R.", "Media armónica de P y R.", ["2PR/(P+R)", "2PR/(P+R)"], ["Accuracy on the majority", "Accuracy en la mayoría"], ["AUC", "AUC"], "a"),
      q("q2", "F1 is not:", "F1 no es:", "A cost.", "Un costo.", ["A dollar or harm cost", "Un costo en dólares o daño"], ["A blend of precision and recall", "Una mezcla de precisión y recall"], ["A homework number", "Un número de tarea"], "a"),
      q("q3", "If FN is ten times costlier than FP, maximizing F1 can:", "Si FN es diez veces más caro que FP, maximizar F1 puede:", "Hide the job.", "Esconder el trabajo.", ["Hide a worse costly cell behind a prettier blend", "Esconder una celda cara peor detrás de una mezcla más linda"], ["Guarantee safety", "Garantizar seguridad"], ["Fix leakage", "Arreglar la fuga"], "a"),
      q("q4", "Always report next to F1:", "Siempre reporta junto a F1:", "Costly cell + dummy.", "Celda cara + dummy.", ["The costly cell’s count and a dummy", "El conteo de la celda cara y un dummy"], ["The GPU model", "El modelo de GPU"], ["Cluster 2’s color", "El color del cluster 2"], "a"),
      q("q5", "A higher F1 with more costly misses is:", "Un F1 más alto con más misses caros es:", "A failed product.", "Un producto fallido.", ["A failed job with a better homework score", "Un trabajo fallido con mejor score de tarea"], ["Proof you should ship", "Prueba de que debes publicar"], ["Calibration", "Calibración"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-eval-07", "F1 scored lab", "Laboratorio calificado de F1", [
      q("q1", "2×0.4×0.8/(0.4+0.8) ≈", "2×0.4×0.8/(0.4+0.8) ≈", "", "", ["0.53", "0.53"], ["1.2", "1.2"], ["0.32", "0.32"], "a"),
      q("q2", "F1 improved, costly FN got worse. Verdict:", "F1 mejoró, FN caro empeoró. Veredicto:", "", "", ["Wrong number optimized", "Número equivocado optimizado"], ["Ship", "Publicar"], ["AUC is 1", "AUC es 1"], "a"),
      q("q3", "Pick the metric after you:", "Elige la métrica después de:", "", "", ["Name which cell costs more", "Nombrar qué celda cuesta más"], ["Maximize F1 by habit", "Maximizar F1 por costumbre"], ["Hide the dummy", "Esconder el dummy"], "a"),
    ]),
    reflect: L(
      "Name P, R, and F1 for a made-up but honest matrix. Which error is costlier, and would F1 push you the wrong way?",
      "Nombra P, R y F1 para una matriz inventada pero honesta. ¿Qué error es más caro, y F1 te empujaría al lado equivocado?",
    ),
  }),
];

export const extraMlops = [
  teaching({
    id: "mlops-04",
    moduleId: "mlops",
    order: 4,
    minutes: 30,
    title: L("6.4 Data drift vs concept drift — two different fires", "6.4 Drift de datos vs drift de concepto — dos incendios distintos"),
    summary: L(
      "Inputs can move while the world-rule stays. Or the world-rule can move while inputs look familiar. You treat them differently.",
      "Las entradas pueden moverse mientras la regla del mundo se queda. O la regla del mundo puede moverse mientras las entradas se ven familiares. Se tratan distinto.",
    ),
    theory: L(
      "Data drift (covariate shift): the mix of inputs changes. More weekend shoppers. A new clinic site. Income in the file is suddenly in cents. The relationship from inputs to label might still be the same — you are just seeing a different crowd. Detection: watch input distributions (means, missingness, new categories). Fix: maybe reweight, maybe retrain on the new mix, maybe refuse rows you have never seen.\n\nConcept drift: the meaning changed. The same income now predicts default differently because a new scam or a new law showed up. Inputs look “normal.” Outcomes do not. Detection: watch the label vs prediction over time, not just the input histogram. Fix: new labels, new training window, maybe a different decision. Retraining on last year’s labels will polish the old concept.\n\nA monitor that only watches feature means will miss concept drift. A monitor that only watches accuracy will miss a slow input shift until the costly cell blows.\n\nWrite which fire you think you have before you hit retrain. Retrain is not a personality. It is a response to a named fire.",
      "Drift de datos (covariate shift): cambia la mezcla de entradas. Más compradores de fin de semana. Una sede nueva. El ingreso de pronto viene en centavos. La relación de entradas a etiqueta igual puede ser la misma — solo ves otra muchedumbre. Detección: mira distribuciones de entradas (medias, faltantes, categorías nuevas). Arreglo: tal vez reponderar, tal vez reentrenar con la mezcla nueva, tal vez rechazar filas que nunca viste.\n\nDrift de concepto: cambió el significado. El mismo ingreso ahora predice impago distinto porque apareció una estafa nueva o una ley nueva. Las entradas se ven «normales». Los resultados no. Detección: mira etiqueta vs predicción en el tiempo, no solo el histograma de entradas. Arreglo: etiquetas nuevas, ventana nueva de train, tal vez otra decisión. Reentrenar con etiquetas del año pasado pulirá el concepto viejo.\n\nUn monitor que solo mira medias de features fallará el drift de concepto. Un monitor que solo mira accuracy fallará un shift lento de entradas hasta que explote la celda cara.\n\nEscribe qué incendio crees que tienes antes de apretar retrain. Retrain no es una personalidad. Es una respuesta a un incendio nombrado.",
    ),
    theoryNote: L("Name the fire: inputs moved, or the world-rule moved.", "Nombra el incendio: se movieron las entradas, o se movió la regla del mundo."),
    theoryFail: L("Retraining on last year’s labels during concept drift is polishing a dead map.", "Reentrenar con etiquetas del año pasado durante drift de concepto es pulir un mapa muerto."),
    model: L(
      "Two alarms:\n\nINPUT ALARM — “this crowd is not the crowd we trained on.”\nOUTCOME ALARM — “same crowd, different results.”\n\nIf you only have one alarm, you will fight the wrong fire half the time.",
      "Dos alarmas:\n\nALARMA DE ENTRADA — «esta muchedumbre no es la que entrenamos».\nALARMA DE RESULTADO — «misma muchedumbre, resultados distintos».\n\nSi solo tienes una alarma, pelearás el incendio equivocado la mitad de las veces.",
    ),
    example: L(
      "Data drift: a clinic opens a second site. Travel_minutes doubles. No-show rate given travel might still be the same. The model sees unfamiliar distances and panics. Fix: include the new site in train, or cap/refuse extreme travel until you have labels.\n\nConcept drift: a new rideshare promo makes travel_minutes stop meaning what it did. Same distances, different no-show behavior. Input histograms look fine. Outcome vs prediction rot. Fix: fresh labels, not a prettier scaler.",
      "Drift de datos: la clínica abre una segunda sede. travel_minutes se duplica. La tasa de inasistencia dado el viaje igual puede ser la misma. El modelo ve distancias desconocidas y entra en pánico. Arreglo: incluir la sede nueva en train, o capar/rechazar viajes extremos hasta tener etiquetas.\n\nDrift de concepto: una promo nueva de rideshare hace que travel_minutes deje de significar lo que significaba. Mismas distancias, distinta inasistencia. Los histogramas de entrada se ven bien. Predicción vs resultado se pudre. Arreglo: etiquetas frescas, no un scaler más lindo.",
    ),
    sim: {
      desc: L("Pick the fire before you retrain.", "Elige el incendio antes de reentrenar."),
      result: L("You named data drift vs concept drift.", "Nombraste drift de datos vs drift de concepto."),
      steps: [
        step("step-1", "New clinic site, travel_minutes never seen, outcomes still match the old rule. Likely:", "Sede nueva, travel_minutes nunca visto, resultados aún calzan la regla vieja. Probable:", "Data drift.", "Drift de datos.", ["Data drift / new mix of inputs", "Drift de datos / nueva mezcla de entradas"], ["Concept drift / the rule changed", "Drift de concepto / cambió la regla"], ["A GPU issue", "Un tema de GPU"], "a"),
        step("step-2", "Inputs look the same, default rate given income flipped after a new scam. Likely:", "Las entradas se ven igual, la tasa de impago dado ingreso se volteó tras una estafa nueva. Probable:", "Concept drift.", "Drift de concepto.", ["Only a missing scaler", "Solo un scaler faltante"], ["Concept drift", "Drift de concepto"], ["Proof the notebook is still right", "Prueba de que el notebook sigue bien"], "b"),
        step("step-3", "Watching only feature means will miss:", "Mirar solo medias de features fallará:", "Concept drift.", "Drift de concepto.", ["Concept drift (outcomes moved)", "Drift de concepto (se movieron los resultados)"], ["All possible fires", "Todos los incendios posibles"], ["Unit wars forever", "Guerras de unidades para siempre"], "a"),
      ],
    },
    check: [
      q("q1", "Data drift is mainly:", "El drift de datos es principalmente:", "The input mix moved.", "Se movió la mezcla de entradas.", ["The mix of inputs changed", "Cambió la mezcla de entradas"], ["The GPU driver", "El driver de GPU"], ["A fairness slide", "Una slide de equidad"], "a"),
      q("q2", "Concept drift is mainly:", "El drift de concepto es principalmente:", "The world-rule moved.", "Se movió la regla del mundo.", ["The same inputs now map to different outcomes", "Las mismas entradas ahora mapean a resultados distintos"], ["A new font", "Una fuente nueva"], ["Always fixed by scaling", "Siempre se arregla escalando"], "a"),
      q("q3", "Input-only monitors miss:", "Los monitores solo de entradas fallan:", "Concept drift.", "Drift de concepto.", ["Concept drift", "Drift de concepto"], ["New categories", "Categorías nuevas"], ["Missingness", "Faltantes"], "a"),
      q("q4", "Retrain on last year’s labels during concept drift:", "Reentrenar con etiquetas del año pasado durante drift de concepto:", "Polishes a dead map.", "Pule un mapa muerto.", ["Polishes the old concept", "Pule el concepto viejo"], ["Fixes the new scam automatically", "Arregla la estafa nueva en automático"], ["Is the only legal option", "Es la única opción legal"], "a"),
      q("q5", "Before hitting retrain, write:", "Antes de apretar retrain, escribe:", "Which fire.", "Qué incendio.", ["Which fire you think you have", "Qué incendio crees que tienes"], ["The cluster color", "El color del cluster"], ["A bigger F1 target", "Un F1 objetivo más grande"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-mlops-04", "Drift-type scored lab", "Laboratorio calificado de tipo de drift", [
      q("q1", "Unfamiliar new site distances, old rule still holds:", "Distancias nuevas de sede desconocida, la regla vieja aún vale:", "", "", ["Data drift", "Drift de datos"], ["Concept drift", "Drift de concepto"], ["PII", "PII"], "a"),
      q("q2", "Same inputs, new law, different defaults:", "Mismas entradas, ley nueva, impagos distintos:", "", "", ["Concept drift", "Drift de concepto"], ["Only a unit war", "Solo una guerra de unidades"], ["AUC", "AUC"], "a"),
      q("q3", "You need both:", "Necesitas ambas:", "", "", ["Input monitors and outcome monitors", "Monitores de entrada y de resultado"], ["Only train loss", "Solo pérdida de train"], ["Only AUC", "Solo AUC"], "a"),
    ]),
    reflect: L(
      "For a model you know: what would data drift look like this quarter, and what would concept drift look like? Which monitor would catch each?",
      "Para un modelo que conozcas: ¿cómo se vería el drift de datos este trimestre, y cómo el de concepto? ¿Qué monitor cazaría cada uno?",
    ),
  }),
  teaching({
    id: "mlops-05",
    moduleId: "mlops",
    order: 5,
    minutes: 28,
    title: L("6.5 Train/serve skew — the silent twin pipeline", "6.5 Sesgo train/serve — el pipeline gemelo silencioso"),
    summary: L(
      "If production computes a feature differently than training did, you are scoring a stranger. Match the recipes or refuse.",
      "Si producción calcula una característica distinto a como lo hizo el entrenamiento, estás puntuando a un extraño. Iguala las recetas o rechaza.",
    ),
    theory: L(
      "Train/serve skew is when the live system does not compute the same features, in the same units, with the same missingness rules, as the training table. The model is not “drifting.” You are feeding it a different language.\n\nClassic hits: train used log(income), serve sends raw income. Train filled missing travel with train-median 22, serve fills with 0. Train one-hot had 12 states, serve invented a 13th column and shifted the rest. Train clocks were local time, serve is UTC. Train dropped bots, serve scores bots.\n\nThis is not concept drift. The world did not change. Your two pipelines did. Detection: log a sample of live feature vectors next to what training would have produced for the same raw event. Diff them. If you cannot replay a production event through the training recipe, you do not have one system. You have a dare.\n\nFix: one feature code path, or a frozen recipe file both sides read. Tests that fail the build when a column moves. “We’ll remember” is not a recipe.",
      "El sesgo train/serve es cuando el sistema en vivo no calcula las mismas características, en las mismas unidades, con las mismas reglas de faltantes, que la tabla de train. El modelo no está «en drift». Le estás hablando otro idioma.\n\nClásicos: train usó log(ingreso), serve manda ingreso crudo. Train rellenó viaje faltante con mediana de train 22, serve rellena con 0. Train one-hot tenía 12 estados, serve inventó una 13ª columna y corrió el resto. Train usaba hora local, serve es UTC. Train tiró bots, serve puntúa bots.\n\nEsto no es drift de concepto. El mundo no cambió. Tus dos pipelines sí. Detección: registra una muestra de vectores de features en vivo junto a lo que el recetario de train habría producido para el mismo evento crudo. Haz diff. Si no puedes rejugir un evento de producción por la receta de train, no tienes un sistema. Tienes un desafío.\n\nArreglo: un solo camino de código de features, o un archivo de receta congelado que leen ambos lados. Tests que fallan el build si una columna se mueve. «Nos acordaremos» no es una receta.",
    ),
    theoryNote: L("Replay one live event through the training recipe. Diff the vector.", "Rejugá un evento en vivo por la receta de train. Diff del vector."),
    theoryFail: L("Two notebooks and a shrug is how 0.9 in train becomes garbage at noon.", "Dos notebooks y un encogimiento es cómo 0.9 en train se vuelve basura al mediodía."),
    model: L(
      "One recipe card both sides must obey: units, logs, fills, clocks, who is dropped. If serve cannot point at that card, skew is already happening.",
      "Una tarjeta de receta que ambos lados deben obedecer: unidades, logs, rellenos, relojes, a quién se tira. Si serve no puede señalar esa tarjeta, el sesgo ya está pasando.",
    ),
    example: L(
      "Fraud model trained on amount_usd. Engineer in serve sends amount_cents “to be more precise.” Every live score is nonsense. Dashboards still show last week’s batch accuracy because the batch job uses the training recipe. Two truths. One of them is a lie in production.\n\nFix that shipped: a shared feature function, a test that amount 19.99 → the same vector in train and serve, and an alert if live mean(amount) jumps 100×.",
      "Modelo de fraude entrenado con amount_usd. El engineer en serve manda amount_cents «para ser más preciso». Cada score en vivo es basura. Los tableros aún muestran el accuracy del batch de la semana porque el job de batch usa la receta de train. Dos verdades. Una es mentira en producción.\n\nArreglo que sí se publicó: una función de features compartida, un test de que 19.99 → el mismo vector en train y serve, y una alerta si mean(amount) en vivo salta 100×.",
    ),
    sim: {
      desc: L("Catch a twin pipeline before you blame drift.", "Caza un pipeline gemelo antes de culpar al drift."),
      result: L("You demanded one recipe.", "Exigiste una receta."),
      steps: [
        step("step-1", "Train log(income), serve raw income. This is:", "Train log(ingreso), serve ingreso crudo. Esto es:", "Train/serve skew.", "Sesgo train/serve.", ["Concept drift", "Drift de concepto"], ["Train/serve skew", "Sesgo train/serve"], ["Fairness", "Equidad"], "b"),
        step("step-2", "How do you prove skew?", "¿Cómo pruebas el sesgo?", "Replay and diff.", "Rejugá y haz diff.", ["Replay a live event through the train recipe and diff", "Rejugá un evento en vivo por la receta de train y haz diff"], ["Look only at train loss", "Mirar solo la pérdida de train"], ["Add more trees", "Agregar más árboles"], "a"),
        step("step-3", "Two notebooks “we’ll remember” is:", "Dos notebooks «nos acordaremos» es:", "A dare.", "Un desafío.", ["A recipe", "Una receta"], ["A dare, not a system", "Un desafío, no un sistema"], ["Calibration", "Calibración"], "b"),
      ],
    },
    check: [
      q("q1", "Train/serve skew is:", "El sesgo train/serve es:", "Different feature recipes.", "Recetas de features distintas.", ["Live features computed differently than train", "Features en vivo calculadas distinto que en train"], ["Always concept drift", "Siempre drift de concepto"], ["A type of ReLU", "Un tipo de ReLU"], "a"),
      q("q2", "amount_usd in train, amount_cents in serve:", "amount_usd en train, amount_cents en serve:", "Skew.", "Sesgo.", ["Skew — the model sees a stranger", "Sesgo — el modelo ve a un extraño"], ["Better precision automatically", "Mejor precisión en automático"], ["Required for AUC", "Requerido para AUC"], "a"),
      q("q3", "Prove one system by:", "Prueba un solo sistema:", "Replay + diff.", "Rejugá + diff.", ["Replaying a prod event through the train recipe", "Rejugando un evento de prod por la receta de train"], ["A longer Notion page", "Una página más larga de Notion"], ["Hiding the dummy", "Escondiendo el dummy"], "a"),
      q("q4", "Batch accuracy using the train recipe while live uses another is:", "Accuracy de batch con receta de train mientras en vivo usa otra es:", "Two truths.", "Dos verdades.", ["Two truths — one of them is a live lie", "Dos verdades — una es mentira en vivo"], ["Complete MLOps", "MLOps completo"], ["Calibration", "Calibración"], "a"),
      q("q5", "The fix is:", "El arreglo es:", "One shared recipe.", "Una receta compartida.", ["One feature path or frozen recipe both sides read", "Un camino de features o receta congelada que leen ambos"], ["More epochs", "Más épocas"], ["A bigger F1", "Un F1 más grande"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-mlops-05", "Skew scored lab", "Laboratorio calificado de sesgo train/serve", [
      q("q1", "Fill missing with 22 in train, 0 in serve:", "Rellenar faltante con 22 en train, 0 en serve:", "", "", ["Skew", "Sesgo"], ["Bayes", "Bayes"], ["A kill switch", "Un kill switch"], "a"),
      q("q2", "You cannot replay prod through the train recipe:", "No puedes rejugir prod por la receta de train:", "", "", ["You do not have one system", "No tienes un sistema"], ["You have perfect lineage", "Tienes linaje perfecto"], ["AUC is 1", "AUC es 1"], "a"),
      q("q3", "Best prevention:", "Mejor prevención:", "", "", ["Shared feature code plus a test that vectors match", "Código de features compartido más un test de que los vectores calzan"], ["Two heroic notebooks", "Dos notebooks heroicos"], ["Retrain daily on leaked columns", "Reentrenar diario con columnas filtradas"], "a"),
    ]),
    reflect: L(
      "Name one feature in a system you know that could be computed two ways. How would you catch that in a week?",
      "Nombra una característica de un sistema que conozcas que podría calcularse de dos formas. ¿Cómo lo cazarías en una semana?",
    ),
  }),
  teaching({
    id: "mlops-06",
    moduleId: "mlops",
    order: 6,
    minutes: 28,
    title: L("6.6 Batch vs online scoring — pick the clock", "6.6 Scoring por lote vs en línea — elige el reloj"),
    summary: L(
      "Nightly scores and per-request scores are different products. Latency, freshness, and failure modes change.",
      "Scores nocturnos y scores por request son productos distintos. Cambian latencia, frescura y modos de fallo.",
    ),
    theory: L(
      "Batch scoring: you run the model on a table on a clock (hourly, nightly). Good when the decision can wait — tomorrow’s staffing list, a weekly risk ranking. Failure mode: the job did not run, and nobody noticed until the list was yesterday. You need a freshness SLA (“scores older than 26 hours are invalid”) and a page if the job dies.\n\nOnline scoring: each request gets a score now. Good when the decision is in the click — freeze this charge, route this ticket. Failure mode: timeout, fallback, or silently scoring with a stale feature. You need a latency budget, a named fallback (deny, allow, last batch score), and a kill switch that does not require a nightly job.\n\nDo not “just put the notebook in an API” without the fallback. Do not “just batch it” if a human is waiting on the other end of the request.\n\nHybrid is common: batch the heavy features nightly, online the last-mile score. That hybrid is two clocks. Write both. If either clock is “whenever,” you will page at 3 a.m. without a runbook.",
      "Scoring por lote: corres el modelo sobre una tabla en un reloj (cada hora, cada noche). Sirve cuando la decisión puede esperar — la lista de plantilla de mañana, un ranking semanal de riesgo. Modo de fallo: el job no corrió y nadie se dio cuenta hasta que la lista era de ayer. Necesitas un SLA de frescura («scores de más de 26 horas no valen») y un page si el job muere.\n\nScoring en línea: cada request recibe un score ahora. Sirve cuando la decisión está en el clic — congelar este cargo, rutea este ticket. Modo de fallo: timeout, fallback, o puntuar en silencio con una feature vieja. Necesitas presupuesto de latencia, un fallback nombrado (negar, permitir, último score de lote) y un kill switch que no dependa de un job nocturno.\n\nNo «pongas el notebook en una API» sin el fallback. No «lo hagas batch» si un humano espera al otro lado del request.\n\nHíbrido es común: lote de features pesadas de noche, score de último tramo en línea. Ese híbrido es dos relojes. Escribe ambos. Si algún reloj es «cuando sea», vas a paginar a las 3 a.m. sin runbook.",
    ),
    theoryNote: L("Write the clock, the freshness/latency budget, and the fallback.", "Escribe el reloj, el presupuesto de frescura/latencia y el fallback."),
    theoryFail: L("An API with no fallback is a freeze waiting for a timeout.", "Una API sin fallback es un congelamiento esperando un timeout."),
    model: L(
      "Card:\n\nCLOCK — batch hour vs per request.\nBUDGET — max age or max milliseconds.\nFALLBACK — what happens when the score is late or missing.\nOWNER — who gets the page.",
      "Tarjeta:\n\nRELOJ — hora de lote vs por request.\nPRESUPUESTO — edad máxima o milisegundos máximos.\nFALLBACK — qué pasa cuando el score llega tarde o falta.\nDUEÑO — quién recibe el page.",
    ),
    example: L(
      "Staffing no-shows: a 5 a.m. batch is fine. If the job fails, use yesterday’s list and page ops — do not invent online scoring at 5:02 because someone saw a blog.\n\nCard freeze: online. If the model times out, the named fallback is “do not freeze” (or “freeze only if rule X”), written before Black Friday. A silent timeout that defaults to freeze is how you lock payroll by accident.",
      "Plantilla de inasistencias: un lote a las 5 a.m. está bien. Si el job falla, usa la lista de ayer y pagina a ops — no inventes scoring en línea a las 5:02 porque alguien vio un blog.\n\nCongelar una tarjeta: en línea. Si el modelo hace timeout, el fallback nombrado es «no congelar» (o «congelar solo si regla X»), escrito antes de Black Friday. Un timeout silencioso que por defecto congela es cómo trabas la nómina por accidente.",
    ),
    sim: {
      desc: L("Match the clock to the decision.", "Casa el reloj con la decisión."),
      result: L("You named batch vs online and a fallback.", "Nombraste lote vs en línea y un fallback."),
      steps: [
        step("step-1", "Tomorrow’s staffing list usually wants:", "La lista de plantilla de mañana suele querer:", "Batch + freshness SLA.", "Lote + SLA de frescura.", ["A 5 a.m. batch with a freshness SLA", "Un lote a las 5 a.m. con SLA de frescura"], ["A 3 ms online score for every historical row", "Un score en línea de 3 ms para cada fila histórica"], ["No owner", "Sin dueño"], "a"),
        step("step-2", "Freeze-this-charge wants:", "Congelar-este-cargo quiere:", "Online + named fallback.", "En línea + fallback nombrado.", ["Only a weekly CSV on a laptop", "Solo un CSV semanal en una laptop"], ["Online scoring with a named timeout fallback", "Scoring en línea con fallback de timeout nombrado"], ["AUC as the fallback", "AUC como fallback"], "b"),
        step("step-3", "Silent timeout that defaults to freeze is:", "Timeout silencioso que por defecto congela es:", "A dare.", "Un desafío.", ["A dare", "Un desafío"], ["Best practice", "Mejor práctica"], ["Calibration", "Calibración"], "a"),
      ],
    },
    check: [
      q("q1", "Batch scoring runs:", "El scoring por lote corre:", "On a clock, on a table.", "En un reloj, sobre una tabla.", ["On a schedule over a table", "En un horario sobre una tabla"], ["Only inside a transformer", "Solo dentro de un transformer"], ["Without an owner", "Sin dueño"], "a"),
      q("q2", "Online scoring runs:", "El scoring en línea corre:", "Per request, now.", "Por request, ahora.", ["Per request with a latency budget", "Por request con presupuesto de latencia"], ["Once a fiscal year", "Una vez por año fiscal"], ["Only on GPUs", "Solo en GPUs"], "a"),
      q("q3", "A freshness SLA says:", "Un SLA de frescura dice:", "When a score is too old.", "Cuándo un score es demasiado viejo.", ["When a batch score is too old to use", "Cuándo un score de lote es demasiado viejo para usarse"], ["The F1 target", "El F1 objetivo"], ["The cluster k", "El k del cluster"], "a"),
      q("q4", "Timeout without a named fallback is:", "Timeout sin fallback nombrado es:", "A freeze waiting to happen.", "Un congelamiento esperando pasar.", ["A dare", "Un desafío"], ["Complete MLOps", "MLOps completo"], ["A ROC point", "Un punto ROC"], "a"),
      q("q5", "Hybrid batch features + online score means:", "Features en lote + score en línea significa:", "Two clocks.", "Dos relojes.", ["You must write both clocks", "Debes escribir ambos relojes"], ["You can skip owners", "Puedes saltarte dueños"], ["Skew is impossible", "El sesgo es imposible"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-mlops-06", "Batch/online scored lab", "Laboratorio calificado de lote/en línea", [
      q("q1", "Weekly ranking of stores can be:", "Un ranking semanal de tiendas puede ser:", "", "", ["Batch", "Lote"], ["Must be 3 ms online", "Debe ser 3 ms en línea"], ["Unsupervised only", "Solo no supervisado"], "a"),
      q("q2", "Approve-this-loan in the click needs:", "Aprobar-este-préstamo en el clic necesita:", "", "", ["Online + fallback", "En línea + fallback"], ["Only a monthly PDF", "Solo un PDF mensual"], ["PCA as fallback", "PCA como fallback"], "a"),
      q("q3", "Job failed, no page, yesterday’s list used silently:", "Job falló, sin page, lista de ayer usada en silencio:", "", "", ["You lacked a freshness SLA / owner", "Te faltó SLA de frescura / dueño"], ["Perfect ops", "Ops perfecto"], ["Calibration", "Calibración"], "a"),
    ]),
    reflect: L(
      "For your next model: batch, online, or hybrid? Write the clock, the budget, and the fallback in one sentence each.",
      "Para tu próximo modelo: ¿lote, en línea o híbrido? Escribe el reloj, el presupuesto y el fallback en una frase cada uno.",
    ),
  }),
  teaching({
    id: "mlops-07",
    moduleId: "mlops",
    order: 7,
    minutes: 30,
    title: L("6.7 Shadow, canary, rollback — how you survive a bad ship", "6.7 Sombra, canary, rollback — cómo sobrevives un mal ship"),
    summary: L(
      "Score without acting, then bleed traffic, then pull back in minutes. A ship without those three is a dare.",
      "Puntúa sin actuar, luego sangra tráfico, luego tira atrás en minutos. Un ship sin esos tres es un desafío.",
    ),
    theory: L(
      "Shadow: the new model scores live traffic but the old decision still ships. You compare. Nobody is hurt by the new scores yet. You are checking skew, latency, and “would we have frozen this card?” If you cannot shadow, you are guessing.\n\nCanary: a small slice of live decisions (1%, 5%) uses the new model. You watch the costly cell, not only AUC. If false freezes spike, you stop the bleed. Canary without a metric on the costly cell is a party.\n\nRollback: you can put the previous model (or the rule fallback) back in minutes, with a named person, without a vendor in another timezone. If rollback is “file a ticket,” you do not have rollback.\n\nOrder: shadow until the diffs look honest → canary until the costly cell is not worse → then more traffic. Skipping to 100% because the notebook won is how incidents get names.\n\nPractice the rollback once on a quiet day. An unrehearsed rollback is a wish.",
      "Sombra: el modelo nuevo puntúa tráfico en vivo pero la decisión vieja sigue saliendo. Comparas. Nadie se lastima aún con los scores nuevos. Estás checando sesgo, latencia y «¿habríamos congelado esta tarjeta?». Si no puedes hacer sombra, estás adivinando.\n\nCanary: una tajada chica de decisiones en vivo (1%, 5%) usa el modelo nuevo. Miras la celda cara, no solo AUC. Si disparan los congelamientos falsos, paras el sangrado. Canary sin métrica en la celda cara es una fiesta.\n\nRollback: puedes poner el modelo previo (o el fallback de regla) en minutos, con una persona nombrada, sin un vendor en otro huso. Si rollback es «abre un ticket», no tienes rollback.\n\nOrden: sombra hasta que los diffs se vean honestos → canary hasta que la celda cara no esté peor → luego más tráfico. Saltar a 100% porque ganó el notebook es cómo los incidentes ganan nombre.\n\nEnsayá el rollback una vez en un día quieto. Un rollback sin ensayar es un deseo.",
    ),
    theoryNote: L("Shadow → canary on the costly cell → rollback in minutes, rehearsed.", "Sombra → canary en la celda cara → rollback en minutos, ensayado."),
    theoryFail: L("100% cutover from a notebook win, with rollback as a ticket, is a named incident.", "Cutover 100% por un win de notebook, con rollback como ticket, es un incidente con nombre."),
    model: L(
      "Three doors:\n\nSHADOW — score, don’t act.\nCANARY — act for a small %; watch the costly cell.\nROLLBACK — previous decision in minutes, person named, rehearsed.",
      "Tres puertas:\n\nSOMBRA — puntúa, no actúes.\nCANARY — actúa para un % chico; mira la celda cara.\nROLLBACK — decisión previa en minutos, persona nombrada, ensayado.",
    ),
    example: L(
      "New fraud model. Week 1: shadow. You learn serve was sending cents. You fix skew before anyone is frozen. Week 2: 5% canary. False freezes +18% vs control. You roll back in 8 minutes because you rehearsed Tuesday. The notebook’s AUC was 0.94. The costly cell still got a vote.\n\nCounterexample: Friday 100% deploy, rollback is “email the vendor,” on-call is an intern. That is not MLOps. That is a weekend.",
      "Modelo nuevo de fraude. Semana 1: sombra. Aprendés que serve mandaba centavos. Arreglás el sesgo antes de que congelen a alguien. Semana 2: canary 5%. Congelamientos falsos +18% vs control. Rollback en 8 minutos porque ensayaste el martes. El AUC del notebook era 0.94. La celda cara igual votó.\n\nContraejemplo: deploy 100% un viernes, rollback es «email al vendor», la guardia es un intern. Eso no es MLOps. Eso es un fin de semana.",
    ),
    sim: {
      desc: L("Refuse a 100% cutover without the three doors.", "Rechaza un cutover 100% sin las tres puertas."),
      result: L("You required shadow, canary, and rehearsed rollback.", "Exigiste sombra, canary y rollback ensayado."),
      steps: [
        step("step-1", "Shadow means:", "Sombra significa:", "Score, don’t act.", "Puntúa, no actúes.", ["The new model scores but the old decision still ships", "El modelo nuevo puntúa pero la decisión vieja sigue saliendo"], ["100% of users get the new model", "El 100% de usuarios recibe el modelo nuevo"], ["You delete the old model first", "Borras el modelo viejo primero"], "a"),
        step("step-2", "Canary must watch:", "Canary debe mirar:", "The costly cell.", "La celda cara.", ["Only AUC", "Solo AUC"], ["The costly cell vs control", "La celda cara vs control"], ["Repo stars", "Estrellas del repo"], "b"),
        step("step-3", "Rollback as “email the vendor” is:", "Rollback como «email al vendor» es:", "Not rollback.", "No es rollback.", ["Not rollback", "No es rollback"], ["Best practice", "Mejor práctica"], ["A type of PCA", "Un tipo de PCA"], "a"),
      ],
    },
    check: [
      q("q1", "Shadow is for:", "La sombra sirve para:", "Finding skew/latency before harm.", "Cazar sesgo/latencia antes del daño.", ["Comparing live scores without changing the decision yet", "Comparar scores en vivo sin cambiar aún la decisión"], ["Skipping monitors", "Saltarse monitores"], ["Hiding the dummy", "Esconder el dummy"], "a"),
      q("q2", "Canary is:", "Canary es:", "A small live slice.", "Una tajada chica en vivo.", ["A small percent of live decisions on the new model", "Un por ciento chico de decisiones en vivo en el modelo nuevo"], ["A cluster name", "Un nombre de cluster"], ["Always 100%", "Siempre 100%"], "a"),
      q("q3", "Rollback must be:", "El rollback debe ser:", "Minutes, named, rehearsed.", "Minutos, nombrado, ensayado.", ["Minutes, with a named person, rehearsed once", "Minutos, con persona nombrada, ensayado una vez"], ["A ticket next quarter", "Un ticket el próximo trimestre"], ["Optional if AUC is high", "Opcional si el AUC es alto"], "a"),
      q("q4", "Skip shadow because the notebook won:", "Saltar sombra porque ganó el notebook:", "How incidents get names.", "Cómo los incidentes ganan nombre.", ["Is how incidents get names", "Es cómo los incidentes ganan nombre"], ["Required by F1", "Lo exige F1"], ["A freshness SLA", "Un SLA de frescura"], "a"),
      q("q5", "Canary AUC up, costly false freezes up. You:", "AUC de canary sube, congelamientos falsos caros suben. Tú:", "Roll back.", "Haces rollback.", ["Roll back", "Haces rollback"], ["Go to 100%", "Pasas a 100%"], ["Delete labels", "Borras etiquetas"], "a"),
    ],
    tf: scoredLab("tf-ai-ml-mlops-07", "Ship-survive scored lab", "Laboratorio calificado de sobrevivir el ship", [
      q("q1", "Order of a sane ship:", "Orden de un ship sano:", "", "", ["Shadow, then canary, then more traffic", "Sombra, luego canary, luego más tráfico"], ["100% Friday, ticket Monday", "100% viernes, ticket lunes"], ["Delete the old model first", "Borrar el modelo viejo primero"], "a"),
      q("q2", "Unrehearsed rollback is:", "Un rollback sin ensayar es:", "", "", ["A wish, not a rollback", "Un deseo, no un rollback"], ["Complete", "Completo"], ["Calibration", "Calibración"], "a"),
      q("q3", "Canary without the costly cell is:", "Canary sin la celda cara es:", "", "", ["A party", "Una fiesta"], ["Science", "Ciencia"], ["A base rate", "Una tasa base"], "a"),
    ]),
    reflect: L(
      "Write shadow / canary % / rollback person for a system you want to ship. Which of the three is currently missing in real life?",
      "Escribe sombra / % canary / persona de rollback para un sistema que quieras publicar. ¿Cuál de los tres falta hoy en la vida real?",
    ),
  }),
];

/** Course + chapter landings: quote + history, same humor as shell chrome. */

export type LandingCopy = {
  eyebrow: { en: string; es: string };
  title: { en: string; es: string };
  tagline: { en: string; es: string };
  quote: { en: string; es: string };
  quoteBy: { en: string; es: string };
  historyTitle: { en: string; es: string };
  history: { en: string; es: string };
  cta: { en: string; es: string };
};

export const COURSE_LANDING: LandingCopy = {
  eyebrow: {
    en: "AI / ML · hard topic, soft landing",
    es: "AI / ML · tema duro, aterrizaje suave",
  },
  title: { en: "AI / ML", es: "AI / ML" },
  tagline: {
    en: "Plain English. Real practice. Proof on this device. Coffee optional. Panic optional — we vote no.",
    es: "Lenguaje claro. Práctica real. Prueba en este dispositivo. Café opcional. Pánico opcional — votamos que no.",
  },
  quote: {
    en: "There can be a billion developers. In fact, the world needs a billion developers.",
    es: "Puede haber mil millones de desarrolladores. De hecho, el mundo necesita mil millones de desarrolladores.",
  },
  quoteBy: {
    en: "Satya Nadella · Microsoft CEO",
    es: "Satya Nadella · CEO de Microsoft",
  },
  historyTitle: {
    en: "A tiny history (so you don’t feel late)",
    es: "Una historia corta (para que no te sientas tarde)",
  },
  history: {
    en: "1999: Kevin Ashton names the “Internet of Things” while chasing missing lipstick with RFID at P&G — then helps launch MIT’s Auto-ID Center. Sensors talking to the internet started as a supply-chain headache, not a TED flex. You’re not behind. You’re early enough.",
    es: "1999: Kevin Ashton nombra el «Internet de las cosas» mientras busca labial perdido con RFID en P&G — y ayuda a lanzar el Auto-ID Center del MIT. Los sensores hablando a internet empezaron como un lío de inventario, no como un TED. No vas tarde. Vas a tiempo.",
  },
  cta: {
    en: "Enter Foundations",
    es: "Entrar a Fundamentos",
  },
};

export const MODULE_LANDINGS: Record<string, LandingCopy> = {
  foundations: {
    eyebrow: { en: "Chapter 1 · Foundations", es: "Capítulo 1 · Fundamentos" },
    title: { en: "Foundations", es: "Fundamentos" },
    tagline: {
      en: "Before the fancy tools: name the decision, the inputs you already have, and what a wrong answer costs.",
      es: "Antes de las herramientas fancy: nombra la decisión, las entradas que ya tienes, y qué cuesta un error.",
    },
    quote: {
      en: "It’s kind of like saying, should you learn to multiply, just because computers are really good at it?",
      es: "Es como decir: ¿deberías aprender a multiplicar solo porque las computadoras son muy buenas en eso?",
    },
    quoteBy: { en: "Bill Gates", es: "Bill Gates" },
    historyTitle: { en: "History nugget", es: "Dato de historia" },
    history: {
      en: "Machine learning got its name in the 1950s (Arthur Samuel’s checkers work). The hype is new. The idea — programs that improve from examples — is older than most of our careers.",
      es: "El aprendizaje automático recibió su nombre en los 1950 (las damas de Arthur Samuel). El hype es nuevo. La idea — programas que mejoran con ejemplos — es más vieja que la mayoría de nuestras carreras.",
    },
    cta: { en: "Open first lesson", es: "Abrir primera lección" },
  },
  "data-features": {
    eyebrow: { en: "Chapter 2 · Data & Features", es: "Capítulo 2 · Datos y características" },
    title: { en: "Data & Features", es: "Datos y características" },
    tagline: {
      en: "Only feed the model facts it was allowed to know at decision time. Future answers sneaking into training will make the score look great and then fail for real.",
      es: "Solo dale al modelo hechos que sí podía conocer al decidir. Si se cuelan respuestas futuras en el entrenamiento, el puntaje se ve genial y luego falla de verdad.",
    },
    quote: {
      en: "In the twentieth century, computers were brains without senses — they only knew what we told them.",
      es: "En el siglo XX, las computadoras eran cerebros sin sentidos — solo sabían lo que les contábamos.",
    },
    quoteBy: { en: "Kevin Ashton · on why sensors (and features) matter", es: "Kevin Ashton · por qué importan sensores (y características)" },
    historyTitle: { en: "History nugget", es: "Dato de historia" },
    history: {
      en: "The barcode made inventory look perfect — until it wasn’t. RFID and IoT were invented because “we scanned it once” is not the same as “we know where it is.” Features have the same trap.",
      es: "El código de barras hizo que el inventario pareciera perfecto — hasta que no. RFID e IoT nacieron porque «lo escaneamos una vez» no es «sabemos dónde está». Las características tienen la misma trampa.",
    },
    cta: { en: "Open first lesson", es: "Abrir primera lección" },
  },
  "model-training": {
    eyebrow: { en: "Chapter 3 · Model Training", es: "Capítulo 3 · Entrenamiento" },
    title: { en: "Model Training", es: "Entrenamiento de modelos" },
    tagline: {
      en: "Training means practicing on past examples. Doing great on that practice file is not the same as working on new cases tomorrow.",
      es: "Entrenar significa practicar con ejemplos del pasado. Ir bien en ese archivo de práctica no es lo mismo que funcionar en casos nuevos mañana.",
    },
    quote: {
      en: "It is vital that we upskill everyone… There will be more jobs. But every job will be augmented by AI.",
      es: "Es vital que capacitamos a todos… Habrá más empleos. Pero cada empleo será aumentado por IA.",
    },
    quoteBy: { en: "Jensen Huang · NVIDIA CEO", es: "Jensen Huang · CEO de NVIDIA" },
    historyTitle: { en: "History nugget", es: "Dato de historia" },
    history: {
      en: "Gradient descent — the “walk downhill to a better fit” idea — showed up in the 1800s in math form. Modern training is that old idea with GPUs and bigger files. You’re learning a classic, not a fad.",
      es: "El descenso de gradiente — la idea de «bajar la ladera hacia un mejor ajuste» — apareció en forma matemática en el 1800. El entrenamiento moderno es esa idea vieja con GPU y archivos más grandes. Aprendes un clásico, no una moda.",
    },
    cta: { en: "Open first lesson", es: "Abrir primera lección" },
  },
  evaluation: {
    eyebrow: { en: "Chapter 4 · Evaluation", es: "Capítulo 4 · Evaluación" },
    title: { en: "Evaluation", es: "Evaluación" },
    tagline: {
      en: "A high percentage that never meets real cases is not proof. Measure the mistakes that actually hurt people or the business.",
      es: "Un porcentaje alto que nunca toca casos reales no es prueba. Mide los errores que de verdad lastiman a personas o al negocio.",
    },
    quote: {
      en: "In the age of AI, we must prepare… to be AI creators, not just consumers.",
      es: "En la era de la IA, debemos prepararnos… para ser creadores de IA, no solo consumidores.",
    },
    quoteBy: {
      en: "Letter from 250+ CEOs (incl. Nadella, Chesky, Khosrowshahi)",
      es: "Carta de 250+ CEOs (incl. Nadella, Chesky, Khosrowshahi)",
    },
    historyTitle: { en: "History nugget", es: "Dato de historia" },
    history: {
      en: "Holdout tests — keep some data secret so you don’t grade your own homework — became standard because researchers kept fooling themselves. Same trap, new dashboards.",
      es: "Los tests reservados — guardar datos secretos para no calificar tu propia tarea — se volvieron estándar porque los investigadores se engañaban solos. Misma trampa, nuevos tableros.",
    },
    cta: { en: "Open first lesson", es: "Abrir primera lección" },
  },
  "neural-networks": {
    eyebrow: { en: "Chapter 5 · Neural Networks", es: "Capítulo 5 · Redes neuronales" },
    title: { en: "Neural Networks", es: "Redes neuronales" },
    tagline: {
      en: "A neural net is stacked math that turns known facts into a yes/no (or which-option) call. More layers are not automatic smartness — you prove it on new cases.",
      es: "Una red neuronal es matemática apilada que convierte hechos conocidos en una llamada sí/no (o qué opción). Más capas no son inteligencia automática — lo demuestras en casos nuevos.",
    },
    quote: {
      en: "Now anyone can be a software developer, but it’s also raising the ceiling… so these codebases… are not black boxes.",
      es: "Ahora cualquiera puede ser desarrollador de software, pero también sube el techo… para que esos códigos… no sean cajas negras.",
    },
    quoteBy: { en: "Satya Nadella · on AI tools + real skill", es: "Satya Nadella · sobre herramientas de IA + habilidad real" },
    historyTitle: { en: "History nugget", es: "Dato de historia" },
    history: {
      en: "1943: McCulloch & Pitts sketch a math “neuron.” 1980s: backprop makes deep stacks trainable. 2012: ImageNet proves the sketch scales. The buzzwords are new. The stack of math steps is not.",
      es: "1943: McCulloch y Pitts dibujan una «neurona» matemática. 1980s: backprop hace entrenables las pilas profundas. 2012: ImageNet prueba que el bosquejo escala. Las palabras de moda son nuevas. La pila de pasos matemáticos no.",
    },
    cta: { en: "Open first lesson", es: "Abrir primera lección" },
  },
  mlops: {
    eyebrow: { en: "Chapter 6 · MLOps", es: "Capítulo 6 · MLOps" },
    title: { en: "MLOps", es: "MLOps" },
    tagline: {
      en: "Publishing a model is not the end. After that, real data changes — and yesterday’s good score can stop matching reality unless someone watches.",
      es: "Publicar un modelo no es el final. Después, los datos reales cambian — y el buen puntaje de ayer puede dejar de calzar con la realidad si nadie vigila.",
    },
    quote: {
      en: "Everyone’s jobs will change… Some people will lose jobs. But many new jobs will be created.",
      es: "Los trabajos de todos cambiarán… Algunos perderán empleos. Pero se crearán muchos nuevos.",
    },
    quoteBy: { en: "Jensen Huang", es: "Jensen Huang" },
    historyTitle: { en: "History nugget", es: "Dato de historia" },
    history: {
      en: "“MLOps” is a young word for an old ops truth: if nobody owns the live system, it fails at 2 a.m. while the notebook still looks perfect. Same lesson factories learned with machines decades ago.",
      es: "«MLOps» es una palabra joven para una verdad vieja de operaciones: si nadie es dueño del sistema en vivo, falla a las 2 a.m. mientras el notebook se ve perfecto. La misma lección que las fábricas aprendieron con máquinas hace décadas.",
    },
    cta: { en: "Open first lesson", es: "Abrir primera lección" },
  },
  ethics: {
    eyebrow: { en: "Chapter 7 · Ethics", es: "Capítulo 7 · Ética" },
    title: { en: "Ethics", es: "Ética" },
    tagline: {
      en: "Name who gets hurt when the automated call is wrong. If you cannot answer that, you are not ready to ship it.",
      es: "Nombra a quién lastima cuando la llamada automática está mal. Si no puedes responder eso, no estás listo para publicarla.",
    },
    quote: {
      en: "You have to know what to do when it is ambiguous, when it is uncertain. Bringing clarity is super, super important.",
      es: "Tienes que saber qué hacer cuando es ambiguo, cuando es incierto. Traer claridad es súper, súper importante.",
    },
    quoteBy: { en: "Satya Nadella · on human judgment in the AI boom", es: "Satya Nadella · sobre el juicio humano en el boom de IA" },
    historyTitle: { en: "History nugget", es: "Dato de historia" },
    history: {
      en: "Ashton’s IoT essay warned that computers sensing the world change power and privacy — not just logistics. Ethics isn’t a slide at the end. It’s the same chapter as the sensors and the scores.",
      es: "El ensayo de Ashton sobre IoT advirtió que computadoras que sienten el mundo cambian poder y privacidad — no solo logística. La ética no es una diapositiva al final. Es el mismo capítulo que los sensores y los scores.",
    },
    cta: { en: "Open first lesson", es: "Abrir primera lección" },
  },
  certification: {
    eyebrow: { en: "Chapter 8 · Certification", es: "Capítulo 8 · Certificación" },
    title: { en: "Certification", es: "Certificación" },
    tagline: {
      en: "Finish every lesson, lab, and module exam. Then take the capstone. Passing earns a completion record saved on this device.",
      es: "Termina cada lección, lab y examen de módulo. Luego haz el capstone. Aprobar gana un registro de finalización guardado en este dispositivo.",
    },
    quote: {
      en: "The best protection against displacement is to understand the new medium… and transform yourself in-job.",
      es: "La mejor protección contra el desplazamiento es entender el nuevo medio… y transformarte en el trabajo.",
    },
    quoteBy: { en: "Satya Nadella", es: "Satya Nadella" },
    historyTitle: { en: "History nugget", es: "Dato de historia" },
    history: {
      en: "Credentials used to mean “I sat in a room.” Yours means “I finished the checks, labs, and exams on this device.” Local proof. Honest about what it is — and what it isn’t.",
      es: "Antes una credencial significaba «me senté en un salón». La tuya significa «terminé chequeos, labs y exámenes en este dispositivo». Prueba local. Honesta sobre lo que es — y lo que no.",
    },
    cta: { en: "Open capstone path", es: "Abrir camino al capstone" },
  },
};

export const COURSE_STATS = {
  en: [
    "About 280,000 U.S. computer and IT openings per year are projected for 2025–2035 (BLS, 2026).",
    "Computer and IT occupations are projected to grow faster than average from 2025–2035 (BLS, 2026).",
    "59 of every 100 workers need training by 2030 — skill gaps are employers’ #1 barrier (WEF).",
  ],
  es: [
    "Se proyectan unas 280.000 vacantes anuales de informática y TI en EE. UU. para 2025–2035 (BLS, 2026).",
    "Se proyecta que las ocupaciones de informática y TI crezcan más rápido que el promedio entre 2025 y 2035 (BLS, 2026).",
    "59 de cada 100 trabajadores necesitan formación para 2030 — las brechas de habilidades son la barrera #1 (WEF).",
  ],
};

export function landingForModule(moduleId: string | null | undefined): LandingCopy {
  if (moduleId && MODULE_LANDINGS[moduleId]) return MODULE_LANDINGS[moduleId]!;
  return COURSE_LANDING;
}

export function pickLocale<T extends { en: string; es: string }>(
  pair: T,
  locale: string,
): string {
  return locale === "es" ? pair.es : pair.en;
}

/** Shared emitters for the AI/ML certification course compiler. */

export function L(en, es) {
  return { en, es };
}

export function choice(id, en, es, correct) {
  return { id, en, es, correct: Boolean(correct) };
}

export function mcq(id, promptEn, promptEs, explainEn, explainEs, choices) {
  return {
    id,
    prompt: L(promptEn, promptEs),
    explain: L(explainEn, explainEs),
    choices,
  };
}

export function simStep(id, promptEn, promptEs, failEn, failEs, choices) {
  return {
    id,
    prompt: L(promptEn, promptEs),
    fail: L(failEn, failEs),
    choices,
  };
}

export function teaching({
  id,
  moduleId,
  order,
  minutes = 24,
  title,
  summary,
  theory,
  model,
  example,
  theoryNote,
  theoryFail,
  modelNote,
  exampleFail,
  sim,
  check,
  tf,
  reflect,
  worked,
}) {
  if (check.length < 5) throw new Error(`${id}: need 5 check items`);
  if (sim.steps.length < 3) throw new Error(`${id}: need 3 sim steps`);
  return {
    kind: "teaching",
    id,
    moduleId,
    order,
    minutes,
    title,
    summary,
    theory,
    model,
    example,
    worked,
    theoryNote,
    theoryFail,
    modelNote,
    exampleFail,
    sim,
    check,
    tf,
    reflect,
  };
}

export function exam({ id, moduleId, order, minutes = 28, role = "module_exam", title, summary, check }) {
  const min = role === "certification" ? 16 : 8;
  if (check.length < min) throw new Error(`${id}: exam needs >= ${min} items`);
  return { kind: "exam", id, moduleId, order, minutes, role, title, summary, check };
}

export function tfLab({ scenarioId, title, objectives, prompt, items }) {
  if (items.length < 3) throw new Error(`${scenarioId}: TF lab needs 3 scored items`);
  return { scenarioId, title, objectives, prompt, items };
}

export function scoredLab(scenarioId, titleEn, titleEs, items) {
  return tfLab({
    scenarioId,
    title: L(titleEn, titleEs),
    objectives: {
      en: ["Apply the method on a concrete case", "Refuse the hype answer"],
      es: ["Aplica el método en un caso concreto", "Rechaza la respuesta de hype"],
    },
    prompt: L(
      "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres).",
    ),
    items,
  });
}

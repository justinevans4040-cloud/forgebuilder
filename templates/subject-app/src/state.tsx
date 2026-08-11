import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  LearnerStateStore,
  type LearnerSnapshot,
} from "@forgefront/learner-state";
import { I18n } from "@forgefront/localization";
import type { AppManifest, AssessmentManifest, LessonManifest, SimulationManifest, TerminalLabManifest } from "@forgefront/schema";
import appManifest from "../content/app.manifest.json";
import lessonJson from "../content/lessons/sample-lesson-01.json";
import assessmentJson from "../content/assessments/sample-check-01.json";
import simulationJson from "../content/simulations/sample-sim-01.json";
import terminalLabJson from "../content/terminal-labs/sample-tf-01.json";
import en from "../content/i18n/en.json";
import es from "../content/i18n/es.json";

const APP_ID = "{{APP_ID}}";

type Ctx = {
  ready: boolean;
  snapshot: LearnerSnapshot;
  i18n: I18n;
  store: LearnerStateStore;
  manifest: AppManifest;
  lesson: LessonManifest;
  assessment: AssessmentManifest;
  simulation: SimulationManifest;
  terminalLab: TerminalLabManifest;
  refresh: () => void;
  setLocale: (locale: "en" | "es") => void;
};

const LearnerCtx = createContext<Ctx | null>(null);

function browserStorage() {
  return {
    getItem: (k: string) => localStorage.getItem(k),
    setItem: (k: string, v: string) => localStorage.setItem(k, v),
    removeItem: (k: string) => localStorage.removeItem(k),
  };
}

export function LearnerProvider({ children }: { children: ReactNode }) {
  const store = useMemo(() => new LearnerStateStore(APP_ID, browserStorage()), []);
  const [snapshot, setSnapshot] = useState<LearnerSnapshot>(() => store.load());
  const [ready, setReady] = useState(false);

  const i18n = useMemo(
    () => new I18n([en, es] as never, snapshot.locale),
    // re-create when locale changes
    [snapshot.locale],
  );

  useEffect(() => {
    i18n.setLocale(snapshot.locale);
    setReady(true);
  }, [i18n, snapshot.locale]);

  const value: Ctx = {
    ready,
    snapshot,
    i18n,
    store,
    manifest: appManifest as AppManifest,
    lesson: lessonJson as LessonManifest,
    assessment: assessmentJson as AssessmentManifest,
    simulation: simulationJson as SimulationManifest,
    terminalLab: terminalLabJson as TerminalLabManifest,
    refresh: () => setSnapshot(store.load()),
    setLocale: (locale) => setSnapshot(store.setLocale(locale)),
  };

  return <LearnerCtx.Provider value={value}>{children}</LearnerCtx.Provider>;
}

export function useLearner(): Ctx {
  const ctx = useContext(LearnerCtx);
  if (!ctx) throw new Error("useLearner outside provider");
  return ctx;
}

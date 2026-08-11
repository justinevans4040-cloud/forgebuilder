import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  HybridBrowserStorage,
  LearnerStateStore,
  storageKey,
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

export function LearnerProvider({ children }: { children: ReactNode }) {
  const hybrid = useMemo(() => new HybridBrowserStorage(), []);
  const store = useMemo(() => new LearnerStateStore(APP_ID, hybrid), [hybrid]);
  const [snapshot, setSnapshot] = useState<LearnerSnapshot>(() => store.load());
  const [ready, setReady] = useState(false);

  const i18n = useMemo(
    () => new I18n([en, es] as never, snapshot.locale),
    [snapshot.locale],
  );

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const key = storageKey(APP_ID);
      await hybrid.migrateFromLocalStorageIfNeeded([key]);
      await hybrid.hydrateKeyFromIndexedDb(key);
      if (cancelled) return;
      setSnapshot(store.load());
      i18n.setLocale(store.load().locale);
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [hybrid, store, i18n]);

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

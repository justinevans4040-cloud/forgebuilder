import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import {
  HybridBrowserStorage,
  LearnerStateStore,
  storageKey,
  type LearnerSnapshot,
} from "@forgefront/learner-state";
import { I18n } from "@forgefront/localization";
import type {
  AppManifest,
  AssessmentManifest,
  LessonManifest,
  SimulationManifest,
  TerminalLabManifest,
} from "@forgefront/schema";
import en from "../content/i18n/en.json";
import es from "../content/i18n/es.json";
import {
  loadCatalog,
  lessonsInModule,
  resolveModule,
  terminalLabForLesson,
  type ContentCatalog,
} from "./contentCatalog";

const APP_ID = "{{APP_ID}}";

type Ctx = {
  ready: boolean;
  snapshot: LearnerSnapshot;
  i18n: I18n;
  store: LearnerStateStore;
  manifest: AppManifest;
  catalog: ContentCatalog;
  moduleId: string | null;
  /** True when `/` with no `?module=` — course landing, not a chapter opener. */
  isCourseHome: boolean;
  lesson: LessonManifest;
  moduleLessons: LessonManifest[];
  assessment: AssessmentManifest | null;
  simulation: SimulationManifest | null;
  terminalLab: TerminalLabManifest | null;
  refresh: () => void;
  setLocale: (locale: "en" | "es") => void;
};

const LearnerCtx = createContext<Ctx | null>(null);

export function LearnerProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const catalog = useMemo(() => loadCatalog(), []);
  const hybrid = useMemo(() => new HybridBrowserStorage(), []);
  const store = useMemo(() => new LearnerStateStore(APP_ID, hybrid), [hybrid]);
  const [snapshot, setSnapshot] = useState<LearnerSnapshot>(() => store.load());
  const [ready, setReady] = useState(false);

  const pathLessonId = /^\/lesson\/([^/?#]+)$/.exec(location.pathname)?.[1];
  const lessonFromPath = pathLessonId
    ? catalog.lessonsById[decodeURIComponent(pathLessonId)]
    : undefined;
  const moduleQuery = new URLSearchParams(location.search).get("module");
  const isCourseHome =
    location.pathname === "/" && !moduleQuery && location.search.indexOf("focus=tf") === -1;
  const moduleParam = moduleQuery ?? lessonFromPath?.moduleId ?? null;
  const activeModule = moduleParam
    ? resolveModule(catalog.manifest, moduleParam)
    : isCourseHome
      ? null
      : resolveModule(catalog.manifest, null);
  const fallbackModule = resolveModule(catalog.manifest, null);
  const moduleLessons = lessonsInModule(
    catalog,
    activeModule?.id ?? fallbackModule?.id ?? null,
  );
  const lessonId = lessonFromPath?.id ?? (activeModule ? moduleLessons[0]?.id : moduleLessons[0]?.id);
  const lesson =
    (lessonId ? catalog.lessonsById[lessonId] : undefined) ??
    moduleLessons[0] ??
    Object.values(catalog.lessonsById)[0];

  const checkBlock = lesson?.blocks.find((b) => b.type === "check");
  const simBlock = lesson?.blocks.find((b) => b.type === "simulation");
  const assessment =
    checkBlock && checkBlock.type === "check"
      ? (catalog.assessmentsById[checkBlock.assessmentId] ?? null)
      : null;
  const simulation =
    simBlock && simBlock.type === "simulation"
      ? (catalog.simulationsById[simBlock.simulationId] ?? null)
      : null;
  const terminalLab = lesson ? (terminalLabForLesson(catalog, lesson.id) ?? null) : null;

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

  if (!lesson) {
    throw new Error("No lessons in catalog — add content/lessons/*.json");
  }

  const value: Ctx = {
    ready,
    snapshot,
    i18n,
    store,
    manifest: catalog.manifest,
    catalog,
    moduleId: activeModule?.id ?? null,
    isCourseHome,
    lesson,
    moduleLessons,
    assessment,
    simulation,
    terminalLab,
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

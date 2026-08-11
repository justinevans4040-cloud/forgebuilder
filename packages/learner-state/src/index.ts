import { ProgressState } from "@forgefront/schema";
import { z } from "zod";

export const LessonProgress = z.object({
  lessonId: z.string(),
  state: ProgressState,
  updatedAt: z.number(),
  checkScore: z.number().min(0).max(1).optional(),
  reflection: z.string().optional(),
});
export type LessonProgress = z.infer<typeof LessonProgress>;

export const LearnerSnapshot = z.object({
  appId: z.string(),
  locale: z.enum(["en", "es"]),
  onboardingComplete: z.boolean(),
  lessons: z.record(z.string(), LessonProgress),
  version: z.literal(1),
});
export type LearnerSnapshot = z.infer<typeof LearnerSnapshot>;

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export class MemoryStorage implements StorageAdapter {
  private data = new Map<string, string>();
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
}

function storageKey(appId: string): string {
  return `forgefront:learner:${appId}`;
}

export function createEmptySnapshot(
  appId: string,
  locale: "en" | "es" = "en",
): LearnerSnapshot {
  return {
    appId,
    locale,
    onboardingComplete: false,
    lessons: {},
    version: 1,
  };
}

export class LearnerStateStore {
  constructor(
    private appId: string,
    private storage: StorageAdapter,
  ) {}

  load(): LearnerSnapshot {
    const raw = this.storage.getItem(storageKey(this.appId));
    if (!raw) return createEmptySnapshot(this.appId);
    try {
      return LearnerSnapshot.parse(JSON.parse(raw));
    } catch {
      return createEmptySnapshot(this.appId);
    }
  }

  save(snapshot: LearnerSnapshot): void {
    const parsed = LearnerSnapshot.parse(snapshot);
    this.storage.setItem(storageKey(this.appId), JSON.stringify(parsed));
  }

  setLocale(locale: "en" | "es"): LearnerSnapshot {
    const snap = this.load();
    snap.locale = locale;
    this.save(snap);
    return snap;
  }

  completeOnboarding(): LearnerSnapshot {
    const snap = this.load();
    snap.onboardingComplete = true;
    this.save(snap);
    return snap;
  }

  upsertLesson(progress: LessonProgress): LearnerSnapshot {
    const snap = this.load();
    const existing = snap.lessons[progress.lessonId];
    const ranked = rankState(existing?.state, progress.state);
    snap.lessons[progress.lessonId] = {
      ...existing,
      ...progress,
      state: ranked,
      updatedAt: Date.now(),
    };
    this.save(snap);
    return snap;
  }
}

const ORDER: Record<z.infer<typeof ProgressState>, number> = {
  viewed: 1,
  practiced: 2,
  checked: 3,
  mastered: 4,
};

function rankState(
  current: z.infer<typeof ProgressState> | undefined,
  next: z.infer<typeof ProgressState>,
): z.infer<typeof ProgressState> {
  if (!current) return next;
  return ORDER[next] >= ORDER[current] ? next : current;
}

import { CourseCredential, ProgressState } from "@forgefront/schema";
import { z } from "zod";

export const LessonProgress = z.object({
  lessonId: z.string(),
  state: ProgressState,
  updatedAt: z.number(),
  checkScore: z.number().min(0).max(1).optional(),
  reflection: z.string().optional(),
  tfEvidencePassed: z.boolean().optional(),
  simPassed: z.boolean().optional(),
});
export type LessonProgress = z.infer<typeof LessonProgress>;

export const LearnerSnapshot = z.object({
  appId: z.string(),
  locale: z.enum(["en", "es"]),
  onboardingComplete: z.boolean(),
  lessons: z.record(z.string(), LessonProgress),
  credential: CourseCredential.optional(),
  version: z.literal(1),
});
export type LearnerSnapshot = z.infer<typeof LearnerSnapshot>;

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface AsyncStorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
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

const IDB_NAME = "forgefront-learner";
const IDB_STORE = "kv";
const IDB_VERSION = 1;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("indexedDB open failed"));
  });
}

/** Durable async store — preferred long-term learner persistence. */
export class IndexedDbStorage implements AsyncStorageAdapter {
  async getItem(key: string): Promise<string | null> {
    const db = await openDb();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => {
          const v = req.result;
          resolve(typeof v === "string" ? v : v == null ? null : String(v));
        };
        req.onerror = () => reject(req.error ?? new Error("idb get failed"));
      });
    } finally {
      db.close();
    }
  }

  async setItem(key: string, value: string): Promise<void> {
    const db = await openDb();
    try {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        const req = tx.objectStore(IDB_STORE).put(value, key);
        req.onerror = () => reject(req.error ?? new Error("idb put failed"));
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("idb put tx failed"));
        tx.onabort = () => reject(tx.error ?? new Error("idb put aborted"));
      });
    } finally {
      db.close();
    }
  }

  async removeItem(key: string): Promise<void> {
    const db = await openDb();
    try {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        const req = tx.objectStore(IDB_STORE).delete(key);
        req.onerror = () => reject(req.error ?? new Error("idb delete failed"));
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("idb delete tx failed"));
        tx.onabort = () => reject(tx.error ?? new Error("idb delete aborted"));
      });
    } finally {
      db.close();
    }
  }
}

/**
 * Sync adapter for React/tests: localStorage write-through + IndexedDB mirror.
 * Migrates localStorage → IDB once when IDB is empty.
 */
export class HybridBrowserStorage implements StorageAdapter {
  private idb = new IndexedDbStorage();
  private migrated = false;
  private mirrorChain: Promise<void> = Promise.resolve();

  constructor(private readonly memoryFallback = new MemoryStorage()) {}

  private ls(): Storage | null {
    try {
      if (typeof localStorage === "undefined") return null;
      return localStorage;
    } catch {
      return null;
    }
  }

  private enqueueMirror(op: () => Promise<void>): void {
    this.mirrorChain = this.mirrorChain.then(op).catch(() => {
      /* mirror best-effort */
    });
  }

  /** Await pending IndexedDB mirrors (tests / shutdown). */
  async flush(): Promise<void> {
    await this.mirrorChain;
  }

  getItem(key: string): string | null {
    const ls = this.ls();
    if (ls) return ls.getItem(key);
    return this.memoryFallback.getItem(key);
  }

  setItem(key: string, value: string): void {
    const ls = this.ls();
    if (ls) ls.setItem(key, value);
    else this.memoryFallback.setItem(key, value);
    this.enqueueMirror(() => this.idb.setItem(key, value));
  }

  removeItem(key: string): void {
    const ls = this.ls();
    if (ls) ls.removeItem(key);
    else this.memoryFallback.removeItem(key);
    this.enqueueMirror(() => this.idb.removeItem(key));
  }

  /** Call once at app boot before relying on durability. */
  async migrateFromLocalStorageIfNeeded(keys: string[]): Promise<void> {
    if (this.migrated) return;
    this.migrated = true;
    for (const key of keys) {
      const existing = await this.idb.getItem(key);
      if (existing != null) continue;
      const fromLs = this.getItem(key);
      if (fromLs != null) await this.idb.setItem(key, fromLs);
    }
  }

  async hydrateKeyFromIndexedDb(key: string): Promise<string | null> {
    await this.flush();
    const fromIdb = await this.idb.getItem(key);
    if (fromIdb == null) return this.getItem(key);
    const ls = this.ls();
    if (ls) ls.setItem(key, fromIdb);
    else this.memoryFallback.setItem(key, fromIdb);
    return fromIdb;
  }
}

export function storageKey(appId: string): string {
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

  /** First successful capstone only. Serial does not change on retake. */
  issueCredential(credential: CourseCredential): LearnerSnapshot {
    const snap = this.load();
    if (snap.credential) return snap;
    snap.credential = CourseCredential.parse(credential);
    this.save(snap);
    return snap;
  }

  setCredentialHolderName(name: string): LearnerSnapshot {
    const snap = this.load();
    if (!snap.credential) return snap;
    const trimmed = name.trim().slice(0, 80);
    snap.credential = {
      ...snap.credential,
      holderName: trimmed.length > 0 ? trimmed : undefined,
    };
    this.save(snap);
    return snap;
  }
}

export class AsyncLearnerStateStore {
  constructor(
    private appId: string,
    private storage: AsyncStorageAdapter,
  ) {}

  async load(): Promise<LearnerSnapshot> {
    const raw = await this.storage.getItem(storageKey(this.appId));
    if (!raw) return createEmptySnapshot(this.appId);
    try {
      return LearnerSnapshot.parse(JSON.parse(raw));
    } catch {
      return createEmptySnapshot(this.appId);
    }
  }

  async save(snapshot: LearnerSnapshot): Promise<void> {
    const parsed = LearnerSnapshot.parse(snapshot);
    await this.storage.setItem(storageKey(this.appId), JSON.stringify(parsed));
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

import { describe, expect, it, beforeEach } from "vitest";
import "fake-indexeddb/auto";
import {
  AsyncLearnerStateStore,
  HybridBrowserStorage,
  IndexedDbStorage,
  LearnerStateStore,
  MemoryStorage,
  storageKey,
} from "./index.js";

describe("LearnerStateStore", () => {
  it("persists progress and never regresses state", () => {
    const store = new LearnerStateStore("ai-ml", new MemoryStorage());
    store.upsertLesson({
      lessonId: "l1",
      state: "checked",
      updatedAt: 1,
      checkScore: 0.8,
    });
    store.upsertLesson({
      lessonId: "l1",
      state: "viewed",
      updatedAt: 2,
    });
    const snap = store.load();
    expect(snap.lessons.l1?.state).toBe("checked");
  });

  it("mints a credential once and keeps the serial", () => {
    const store = new LearnerStateStore("ai-ml", new MemoryStorage());
    const first = store.issueCredential({
      serial: "FF-AIML-20260812-DEADBEEF",
      appId: "ai-ml",
      examLessonId: "cert-exam-01",
      score: 0.94,
      passThreshold: 0.85,
      issuedAt: 1,
    });
    expect(first.credential?.serial).toBe("FF-AIML-20260812-DEADBEEF");
    store.issueCredential({
      serial: "FF-AIML-SHOULD-NOT-STICK",
      appId: "ai-ml",
      examLessonId: "cert-exam-01",
      score: 1,
      passThreshold: 0.85,
      issuedAt: 2,
    });
    store.setCredentialHolderName("  Alex Rivera  ");
    const snap = store.load();
    expect(snap.credential?.serial).toBe("FF-AIML-20260812-DEADBEEF");
    expect(snap.credential?.holderName).toBe("Alex Rivera");
  });
});

describe("IndexedDbStorage", () => {
  beforeEach(async () => {
    await new Promise<void>((resolve, reject) => {
      const req = indexedDB.deleteDatabase("forgefront-learner");
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
      req.onblocked = () => resolve();
    });
  });

  it("round-trips async learner snapshots", async () => {
    const idb = new IndexedDbStorage();
    const store = new AsyncLearnerStateStore("ai-ml", idb);
    await store.save({
      appId: "ai-ml",
      locale: "es",
      onboardingComplete: true,
      lessons: {
        l1: { lessonId: "l1", state: "mastered", updatedAt: 1 },
      },
      version: 1,
    });
    const loaded = await store.load();
    expect(loaded.locale).toBe("es");
    expect(loaded.lessons.l1?.state).toBe("mastered");
  });

  it("hybrid setItem mirrors into IndexedDB", async () => {
    const key = storageKey("ai-ml");
    const hybrid = new HybridBrowserStorage();
    hybrid.setItem(
      key,
      JSON.stringify({
        appId: "ai-ml",
        locale: "en",
        onboardingComplete: true,
        lessons: {},
        version: 1,
      }),
    );
    await hybrid.flush();
    const idb = new IndexedDbStorage();
    const raw = await idb.getItem(key);
    expect(raw).toContain("onboardingComplete");
  });
});

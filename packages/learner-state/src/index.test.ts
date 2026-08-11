import { describe, expect, it } from "vitest";
import { LearnerStateStore, MemoryStorage } from "./index.js";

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
});

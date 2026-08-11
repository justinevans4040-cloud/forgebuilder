# Learner persistence

- **Sync API:** `LearnerStateStore` + `StorageAdapter` (Memory / Hybrid)
- **Durable path:** `IndexedDbStorage` + `AsyncLearnerStateStore`
- **Browser default:** `HybridBrowserStorage` — localStorage write-through, IndexedDB mirror, migrate/hydrate on boot

Do not regress progress ranks (viewed → practiced → checked → mastered).

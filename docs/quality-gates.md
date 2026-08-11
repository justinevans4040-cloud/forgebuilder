# Quality gates

Required before claiming a vertical slice works:

1. `npm install`
2. `npm run build` (packages + CLI)
3. `npm run lint` (tsc project references / typecheck)
4. `npm run test:unit`
5. `forge new ai-ml` (or regenerate)
6. `forge validate examples/ai-ml`
7. Packaging gate reports `canRelease=false` while blockers remain (expected)
8. Company name exactly `ForgeFront Systems` everywhere
9. No edits to Python Pal, SpeakEasy, or Terminal Forge repos

Playwright smoke (optional when browser deps installed): `tests/e2e` — onboarding, Spanish toggle, lesson, check, TF preview, progress persist.

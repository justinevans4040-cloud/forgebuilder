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
9. No edits to Python Pal or SpeakEasy. Terminal Forge inbound wiring lives in the cloned TF repo only (protocol + allowlist), not an 18-track rewrite.

Playwright smoke (required for `check:full`): `npm run smoketest` — onboarding, Spanish, full lesson loop, check, signed `terminalforge://` launch URI, two foundations lessons, Data & Features live, progress persist + reload. See `docs/playwright.md`.

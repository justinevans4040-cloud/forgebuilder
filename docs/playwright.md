# Playwright E2E foundation

ForgeBuilder treats Playwright as a **product contract**, not a one-off check.

## Layers

| Layer | Path | Role |
|-------|------|------|
| Factory golden path | `tests/e2e/` + root `playwright.config.ts` | Must stay green on `examples/ai-ml` |
| Generated app suite | `templates/subject-app/e2e/` (copied by `forge new`) | Each app can run `npm run smoketest` alone |
| Stable selectors | `packages/test-utils` → `TestIds` + `data-testid` in UI | Prefer testids over copy/CSS |

## Commands

```bash
npm run build
npx playwright install chromium   # once per machine
npm run smoketest                 # factory golden path
```

Per app:

```bash
cd examples/ai-ml
npm run smoketest
```

## Contract covered

1. Onboarding
2. Spanish locale
3. Full lesson loop (theory → … → reflection)
4. Knowledge check
5. Terminal Forge **preview** handoff URI
6. Progress persisted across reload
7. Company name exactly `ForgeFront Systems`

## Rules for future apps

- Add `data-testid` via `TestIds` — do not scrape translated strings for critical asserts (except intentional locale checks).
- Keep `workers: 1` for learner-state localStorage until multi-profile isolation exists.
- Seed localStorage wipe **once per context** (`sessionStorage` gate) so reload persistence tests stay valid.
- TF handoff encode/decode must stay browser-safe (no Node-only `Buffer` in renderer paths).
- Failures upload `playwright-report/` in CI.

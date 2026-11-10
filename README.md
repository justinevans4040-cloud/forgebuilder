# ForgeBuilder

Internal **ForgeFront Systems** app factory. Generate subject learning apps from a shared foundation.

```bash
npm install
npm run build
npm run forge -- new <app-id> --subject <subject-package-directory>
npm run check
npx playwright install chromium
npm run smoketest
```

Company name is exactly **ForgeFront Systems**. Category ids (e.g. `ai-ml`) are not commercial product names.

## What this does

- `forge new <app-id> --subject <directory>` scaffolds bilingual Electron/React apps from a supplied subject package under `examples/`
- Shared packages: schema, design tokens (red/black/white), lesson engine, learner state, TF SDK (preview handoff only), store packaging gates
- `forge validate` checks manifests, lesson flow, bilingual EN/ES parity, packaging blockers

## What this does not do

- Does not modify Python Pal, SpeakEasy, or Terminal Forge
- Does not submit to Microsoft Store / Partner Center
- Does not launch Terminal Forge — handoff is preview-token only until TF rebuild integrates

## Docs

- `docs/architecture.md`
- `docs/cli.md`
- `docs/quality-gates.md`

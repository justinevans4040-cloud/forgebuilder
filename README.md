# ForgeBuilder

Internal **ForgeFront Systems** app factory. Generate subject learning apps from a shared foundation.

```bash
npm install
npm run build
npx forge new ai-ml
npm run check
npx playwright install chromium
npm run smoketest
```

Company name is exactly **ForgeFront Systems**. Category ids (e.g. `ai-ml`) are not commercial product names.

## What this does

- `forge new <app-id>` scaffolds bilingual Electron/React apps under `examples/`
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

## Repository Operations Template
This repository follows the standard operating files: STATUS.md, ROADMAP.md, CHANGELOG.md, CONTRIBUTING.md, SECURITY.md, GOVERNANCE.md, and REPO_TEMPLATE.md.

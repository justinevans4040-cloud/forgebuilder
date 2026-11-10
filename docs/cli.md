# CLI

```
forge new <app-id> --subject <directory>
forge add lesson|assessment|simulation|terminal-lab <id>
forge validate [path]
forge doctor
forge dev | test | build | build windows
```

After `npm run build` at repo root, run via `npm run forge -- <args>` or `node apps/cli/dist/bin.js`.

## Subject packages

`forge new <app-id> --subject <directory>` creates a subject app from an authored package. The directory must contain `content/` (with an `app.manifest.json` whose appId matches), `landings.ts`, `visual/`, and `TermsPage.tsx`. It can also contain `public/` and `assets/` for subject artwork. The content and visual directories replace the template copies so lessons and glossary artwork from AI/ML are not silently carried into a different subject. Learner progress uses the new app ID.

The package must contain the actual bilingual curriculum, assessments, simulations, and compatible Terminal Forge scenarios. Generation copies supplied materials; it does not invent or verify a finished course. Run `forge validate examples/<app-id>`, build the generated app, and verify its Terminal Forge integration before calling the course ready.

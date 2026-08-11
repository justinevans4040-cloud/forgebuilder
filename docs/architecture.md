# Architecture

ForgeBuilder is a monorepo factory:

| Path | Role |
|------|------|
| `apps/cli` | `forge` CLI |
| `packages/*` | Shared foundation |
| `templates/subject-app` | Scaffold copied by `forge new` |
| `examples/<app-id>` | Generated vertical slices |

## Learning loop

Theory → mental model → example → simulation → check → Terminal Forge practice (preview) → reflection.

## Dual-build note

Spine (learning platform blueprint) still targets Data Analytics as the first commercial template. This factory’s first required generated example is category id `ai-ml`. Use `forge new data-analytics` when that vertical is ready — do not treat `ai-ml` as the commercial product name.

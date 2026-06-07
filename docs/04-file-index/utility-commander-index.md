# Utility Commander Index

## Purpose
Index the `setup-token` and `agents` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/utilityCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerUtilityCommands(program)` after plugin command registration and before the feature-gated `auto-mode` group.
- `restored-src/src/startup/utilityCommands.ts` registers `setup-token` and `agents` in that order.
- `setup-token` dynamically imports `setupTokenHandler` from `restored-src/src/cli/handlers/util.tsx`.
- `setup-token` dynamically imports `createRoot` from `restored-src/src/ink.ts` and passes `getBaseRenderOptions(false)` from `restored-src/src/utils/renderOptions.ts`.
- `agents` dynamically imports `agentsHandler` from `restored-src/src/cli/handlers/agents.ts` and exits with `process.exit(0)`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 6 | `setup-token` | `program.command('setup-token')` | `setupTokenHandler` from `restored-src/src/cli/handlers/util.tsx`. |
| 17 | `agents` | `program.command('agents')` | `agentsHandler` from `restored-src/src/cli/handlers/agents.ts`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 17 | `agents` | `--setting-sources <sources>` |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 11 | `setup-token` | Dynamic imports `../cli/handlers/util.js` and `../ink.js`. |
| 12 | `setup-token` | Creates the Ink root with `getBaseRenderOptions(false)`. |
| 20 | `agents` | Dynamic import `../cli/handlers/agents.js`. |
| 22 | `agents` | Explicitly exits after the handler with `process.exit(0)`. |

## Refactor Notes
- Keep this helper after plugin registration and before `auto-mode` registration to preserve the current root command order.
- Handler behavior lives in `restored-src/src/cli/handlers/util.tsx` and `restored-src/src/cli/handlers/agents.ts`; this helper should stay limited to Commander registration and handler wiring.
- `restored-src/src/main.tsx` still uses `getBaseRenderOptions(false)` in a later command group, so the existing `main.tsx` import should not be removed until that later group is split or rechecked.

## Open Questions
- Whether a runtime `claude setup-token --help` or `claude agents --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.

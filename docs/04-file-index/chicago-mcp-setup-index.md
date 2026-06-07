# Chicago MCP Setup Index

## Purpose
Index the Chicago/Computer Use MCP setup helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/chicagoMcpSetup.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareChicagoMcpSetup(...)` at line 950 after enterprise MCP compatibility validation.
- `restored-src/src/startup/chicagoMcpSetup.ts` imports `feature`, `getIsNonInteractiveSession`, `ScopedMcpServerConfig`, `logForDebugging`, `errorMessage`, and `getPlatform`.
- `restored-src/src/startup/chicagoMcpSetup.ts` keeps the Computer Use gate and setup imports dynamic.
- `restored-src/src/main.tsx` still owns `setAdditionalDirectoriesForClaudeMd(addDir)` after Chicago MCP setup.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 8 | `prepareChicagoMcpSetup` | Applies gated Chicago/Computer Use MCP setup, mutates allowed tools, and returns updated dynamic MCP config. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 23 | feature/platform/session guard | Skips setup unless `CHICAGO_MCP` is enabled, platform is macOS, and the session is interactive. |
| 28 | dynamic gates import | Keeps Computer Use gate import inside the guarded path. |
| 29 | `getChicagoEnabled` check | Applies subscription, GrowthBook, and ant dogfooding gate logic from `gates.ts`. |
| 30 | dynamic setup import | Keeps Computer Use setup import inside the enabled path. |
| 31 | `setupComputerUseMCP` | Gets dynamic MCP config and allowed tools for Computer Use. |
| 32 | config merge | Preserves original dynamic MCP config merge order. |
| 36 | allowed tool mutation | Preserves original `allowedTools.push(...)` side effect. |
| 38 | non-fatal catch | Preserves silent setup failure behavior with debug logging only. |

## Refactor Notes
- Keep this helper called after enterprise MCP compatibility validation.
- Keep dynamic imports inside the guarded helper body.

## Open Questions
- Whether channel flag parsing should be extracted next remains unconfirmed.

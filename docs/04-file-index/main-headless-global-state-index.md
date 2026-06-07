# Main Headless Global State Index

## Purpose
Index the headless session persistence and SDK beta global-state helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessGlobalState.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareHeadlessGlobalState(...)` at line 197.
- `restored-src/src/main.tsx` calls `prepareHeadlessGlobalState(...)` at line 1572 before connecting headless MCP servers.
- `restored-src/src/startup/headlessGlobalState.ts` imports `setSdkBetas(...)` and `setSessionPersistenceDisabled(...)` from `restored-src/src/bootstrap/state.ts`.
- `restored-src/src/startup/headlessGlobalState.ts` imports `filterAllowedSdkBetas(...)` from `restored-src/src/utils/betas.ts`.
- `restored-src/src/bootstrap/state.ts` exports `setSdkBetas(...)` at line 860.
- `restored-src/src/bootstrap/state.ts` exports `setSessionPersistenceDisabled(...)` at line 1325.
- `restored-src/src/utils/betas.ts` exports `filterAllowedSdkBetas(...)` at line 64.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 7 | `prepareHeadlessGlobalState` | Applies headless session-persistence and SDK beta global-state setup. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 1 | state imports | Moves global state setters out of `main.tsx`. |
| 5 | beta filter import | Moves SDK beta filtering dependency out of `main.tsx`. |
| 11 | session persistence input | Accepts the CLI `sessionPersistence` value. |
| 12 | betas input | Accepts SDK beta strings from CLI options. |
| 15 | persistence condition | Preserves `sessionPersistence === false`. |
| 16 | persistence setter | Preserves `setSessionPersistenceDisabled(true)`. |
| 21 | beta setter | Preserves `setSdkBetas(filterAllowedSdkBetas(betas))`. |

## Refactor Notes
- Keep this helper before `connectHeadlessMcpServers(...)` in the headless branch.
- Keep MCP connection, print runtime import, run options, and run invocation in their existing helpers.
- Future extraction can target the surrounding headless store setup or session persistence wiring only after line-level dependencies are mapped.

## Open Questions
- Whether interactive-mode SDK beta setup should use the same helper has not been verified.

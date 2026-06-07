# Main Headless Command Store Index

## Purpose
Index the headless command filtering, initial state construction, and store creation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessCommandStore.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareHeadlessCommandStore(...)` at line 195.
- `restored-src/src/main.tsx` calls `prepareHeadlessCommandStore(...)` at line 1537 after non-interactive force-login org validation.
- `restored-src/src/main.tsx` passes the returned `headlessStore` into `kickOffHeadlessPermissionChecks(...)` at line 1553.
- `restored-src/src/main.tsx` passes the returned `commandsHeadless` into `startHeadlessRun(...)` at line 1602.
- `restored-src/src/startup/headlessCommandStore.ts` imports `prepareHeadlessCommands(...)` from `restored-src/src/startup/headlessCommands.ts`.
- `restored-src/src/startup/headlessCommandStore.ts` imports `prepareHeadlessInitialState(...)` from `restored-src/src/startup/headlessInitialState.ts`.
- `restored-src/src/startup/headlessCommandStore.ts` imports `createStore(...)` from `restored-src/src/state/store.ts`.
- `restored-src/src/startup/headlessCommandStore.ts` imports `onChangeAppState(...)` from `restored-src/src/state/onChangeAppState.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 10 | `prepareHeadlessCommandStore` | Builds headless command list and app-state store for print mode. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 7 | command helper import | Reuses existing headless command filtering behavior. |
| 8 | initial state helper import | Reuses existing headless initial state construction behavior. |
| 22 | commands input | Accepts the full command list before headless filtering. |
| 23 | slash-command flag input | Preserves `disableSlashCommands` behavior. |
| 24 | MCP clients input | Preserves initial MCP clients state. |
| 25 | MCP commands input | Preserves initial MCP commands state. |
| 26 | MCP tools input | Preserves initial MCP tools state. |
| 36 | command filtering | Calls `prepareHeadlessCommands(...)` with the original inputs. |
| 40 | initial state construction | Calls `prepareHeadlessInitialState(...)` with the original inputs. |
| 53 | store creation | Preserves `createStore(headlessInitialState, onChangeAppState)`. |

## Refactor Notes
- Keep permission checks outside this helper; they mutate the returned store asynchronously.
- Keep global state setup outside this helper; it does not depend on command or store construction.
- A later split can target force-login validation or the remaining headless runtime launch sequence.

## Open Questions
- Whether the `headlessStore` consumers should be grouped into a higher-level launch helper has not been verified.

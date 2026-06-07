# Main Headless Initial State Index

## Purpose
Index the headless initial `AppState` construction helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessInitialState.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareHeadlessInitialState(...)` at line 195.
- `restored-src/src/main.tsx` calls `prepareHeadlessInitialState(...)` at line 1551 after headless command filtering and before `createStore(...)`.
- `restored-src/src/main.tsx` creates the headless store at line 1563 with `createStore(headlessInitialState, onChangeAppState)`.
- `restored-src/src/startup/headlessInitialState.ts` imports `AppState` and `getDefaultAppState` from `restored-src/src/state/AppStateStore.ts`.
- `restored-src/src/startup/headlessInitialState.ts` imports `ToolPermissionContext` from `restored-src/src/Tool.ts`.
- `restored-src/src/startup/headlessInitialState.ts` imports `ModelSetting` from `restored-src/src/utils/model/model.ts`.
- `restored-src/src/startup/headlessInitialState.ts` keeps the KAIROS feature gate around `kairosEnabled`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 15 | `prepareHeadlessInitialState` | Builds the non-interactive initial `AppState` from default state, MCP state, permission context, effort, fast mode, advisor model, and KAIROS state. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 34 | default state | Starts from `getDefaultAppState()` to preserve default fields. |
| 37 | MCP merge | Replaces headless MCP clients, commands, and tools while preserving other default MCP fields. |
| 44 | effort state | Resolves CLI effort override or initial effort setting. |
| 45 | fast-mode gate | Adds `fastMode` only when fast mode is enabled. |
| 48 | advisor model | Adds `advisorModel` only when advisor mode is enabled and a model exists. |
| 52 | KAIROS state | Adds `kairosEnabled` only behind the KAIROS feature gate. |

## Refactor Notes
- Keep store creation in `restored-src/src/main.tsx` until bypass-permission and auto-mode gate checks are mapped.
- Keep this helper separate from interactive initial state construction because headless state injects MCP/tool/permission fields differently.

## Open Questions
- Whether headless store creation and immediate post-store permission checks should become a sibling helper remains unconfirmed.

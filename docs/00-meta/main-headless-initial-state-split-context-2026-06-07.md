# Main Headless Initial State Split Context - 2026-06-07

## Purpose
Record the context for extracting headless initial `AppState` creation from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` created `defaultState` and `headlessInitialState` at lines 1550-1578.
- The block runs in the non-interactive branch after `prepareHeadlessCommands(...)` and before `createStore(headlessInitialState, onChangeAppState)`.
- The block calls `getDefaultAppState()` from `restored-src/src/state/AppStateStore.ts`.
- `restored-src/src/state/AppStateStore.ts` exports `AppState`, `getDefaultAppState`, and `IDLE_SPECULATION_STATE`.
- The block injects MCP clients, commands, and tools into `headlessInitialState.mcp`.
- The block sets `toolPermissionContext`, `effortValue`, optional `fastMode`, optional `advisorModel`, and optional `kairosEnabled`.
- `parseEffortValue()` and `getInitialEffortSetting()` are exported by `restored-src/src/utils/effort.ts`.
- `isFastModeEnabled()` and `getInitialFastModeSetting()` are exported by `restored-src/src/utils/fastMode.ts`.
- `isAdvisorEnabled()` is exported by `restored-src/src/utils/advisor.ts`.

## Constraints
- Preserve the default-state merge order.
- Preserve the MCP nested merge shape.
- Preserve optional `fastMode`, `advisorModel`, and KAIROS-gated `kairosEnabled` fields.
- Keep `createStore(..., onChangeAppState)` in `restored-src/src/main.tsx` for this split.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move construction of headless initial `AppState` into a focused startup helper and update line indexes/handoff docs.

## Risks
- Changing default-state merge order can drop default fields or stale nested MCP state.
- Removing the KAIROS feature gate can expose assistant mode state in builds where the feature should be eliminated.
- Moving store creation at the same time would broaden the behavioral surface of this split.

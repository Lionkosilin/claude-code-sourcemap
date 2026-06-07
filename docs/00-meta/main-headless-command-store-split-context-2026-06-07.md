# Main Headless Command Store Split Context - 2026-06-07

## Purpose
Record the context for extracting headless command filtering, initial state construction, and store creation from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` imports `createStore(...)` from `restored-src/src/state/store.ts`.
- `restored-src/src/main.tsx` imports `onChangeAppState(...)` from `restored-src/src/state/onChangeAppState.ts`.
- `restored-src/src/main.tsx` imports `prepareHeadlessCommands(...)` from `restored-src/src/startup/headlessCommands.ts`.
- `restored-src/src/main.tsx` imports `prepareHeadlessInitialState(...)` from `restored-src/src/startup/headlessInitialState.ts`.
- `restored-src/src/main.tsx` prepares `commandsHeadless` at lines 1542-1545.
- `restored-src/src/main.tsx` prepares `headlessInitialState` at lines 1546-1556.
- `restored-src/src/main.tsx` creates `headlessStore` at line 1558.
- `restored-src/src/startup/headlessCommands.ts` exports `prepareHeadlessCommands(...)` at line 3.
- `restored-src/src/startup/headlessInitialState.ts` exports `prepareHeadlessInitialState(...)` at line 15.
- `restored-src/src/state/store.ts` exports `createStore(...)` at line 9.
- `restored-src/src/state/onChangeAppState.ts` exports `onChangeAppState(...)` at line 43.
- After this split, `restored-src/src/main.tsx` imports `prepareHeadlessCommandStore(...)` at line 195.
- After this split, `restored-src/src/main.tsx` calls `prepareHeadlessCommandStore(...)` at line 1537.
- After this split, `restored-src/src/startup/headlessCommandStore.ts` exports `prepareHeadlessCommandStore(...)` at line 10.

## Constraints
- Preserve the existing command filtering behavior from `prepareHeadlessCommands(...)`.
- Preserve the existing initial state construction behavior from `prepareHeadlessInitialState(...)`.
- Preserve `createStore(headlessInitialState, onChangeAppState)`.
- Return both `commandsHeadless` and `headlessStore`; downstream permission checks, MCP connect, and `runHeadless(...)` still consume them separately.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move headless command/state/store preparation into a focused startup helper and update indexes so future agents can locate the behavior by file and line.

## Risks
- Changing store creation could bypass `onChangeAppState(...)` and break metadata/permission-mode sync.
- Changing command filtering order or inputs could alter non-interactive command availability.
- Hiding too much of the headless branch in this helper would broaden verification risk.

## Open Questions
- Whether later work should combine permission checks and global-state setup into the same headless preparation helper is unconfirmed.

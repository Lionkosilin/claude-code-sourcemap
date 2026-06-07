# Main Headless Session Start Hooks Split Context - 2026-06-07

## Purpose
Record the context for extracting headless `SessionStart` hook pre-kick logic from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` imports `processSessionStartHooks(...)` and `processSetupHooks(...)` from `restored-src/src/utils/sessionStart.ts`.
- `restored-src/src/main.tsx` starts headless `SessionStart` hooks at line 1538 when `options.continue`, `options.resume`, `teleport`, and `setupTrigger` are all falsy.
- `restored-src/src/main.tsx` suppresses transient unhandled rejection on the hook promise at line 1542.
- `restored-src/src/main.tsx` passes `sessionStartHooksPromise` into `prepareHeadlessRunOptions(...)` at line 1611.
- `restored-src/src/utils/sessionStart.ts` exports `processSessionStartHooks(...)` at line 35.
- `restored-src/src/cli/print.ts` documents that `loadInitialMessages(...)` joins the pre-kicked `sessionStartHooksPromise`.
- After this split, `restored-src/src/main.tsx` imports `startHeadlessSessionStartHooks(...)` at line 198.
- After this split, `restored-src/src/main.tsx` calls `startHeadlessSessionStartHooks(...)` at line 1531.
- After this split, `restored-src/src/startup/headlessSessionStartHooks.ts` exports `startHeadlessSessionStartHooks(...)` at line 7.

## Constraints
- Preserve the exact guard: skip pre-kick when `continue`, `resume`, `teleport`, or `setupTrigger` is set.
- Preserve the exact `processSessionStartHooks('startup')` call.
- Preserve `sessionStartHooksPromise?.catch(() => {})`.
- Keep setup hook execution and `initOnly` behavior outside this helper.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move headless `SessionStart` hook pre-kick logic into a focused startup helper and update indexes so future agents can find the behavior by file and line.

## Risks
- Removing the `.catch(() => {})` suppression could reintroduce transient global unhandled rejection handling.
- Starting hooks for continue/resume/teleport/setup paths could duplicate hook execution or change startup behavior.
- Awaiting the promise in `main.tsx` would defeat the overlap with MCP connect and print import.

## Open Questions
- Whether interactive-mode deferred hook setup should share a helper is unconfirmed.

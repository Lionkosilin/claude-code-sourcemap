# Main Headless Session Start Hooks Index

## Purpose
Index the headless `SessionStart` hook pre-kick helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessSessionStartHooks.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `startHeadlessSessionStartHooks(...)` at line 198.
- `restored-src/src/main.tsx` calls `startHeadlessSessionStartHooks(...)` at line 1531 before force-login org validation.
- `restored-src/src/main.tsx` passes the returned `sessionStartHooksPromise` into `prepareHeadlessRunOptions(...)` at line 1605.
- `restored-src/src/startup/headlessSessionStartHooks.ts` imports `processSessionStartHooks(...)` from `restored-src/src/utils/sessionStart.ts`.
- `restored-src/src/utils/sessionStart.ts` exports `processSessionStartHooks(...)` at line 35.
- `restored-src/src/cli/print.ts` uses `sessionStartHooksPromise` in the headless runtime options type at line 490.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 7 | `startHeadlessSessionStartHooks` | Starts `SessionStart` hooks early for eligible headless startup paths and returns the promise for later joining. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 1 | hook import | Moves the direct `processSessionStartHooks(...)` call out of `main.tsx` for the headless path. |
| 3 | promise type | Derives the promise type from the real `processSessionStartHooks(...)` return type. |
| 13 | continue guard input | Preserves the continue-path skip condition. |
| 14 | resume guard input | Preserves the resume-path skip condition. |
| 15 | teleport guard input | Preserves the teleport-path skip condition. |
| 16 | setup guard input | Preserves the setup-trigger skip condition. |
| 18 | skip guard | Returns `undefined` when any guarded path is active. |
| 22 | hook pre-kick | Preserves `processSessionStartHooks('startup')`. |
| 26 | rejection suppression | Preserves transient unhandled-rejection suppression before `loadInitialMessages(...)` joins the promise. |

## Refactor Notes
- Keep this helper before `validateNonInteractiveForceLoginOrg()` so hook subprocess startup continues to overlap later work.
- Keep `processSetupHooks(...)` in `restored-src/src/main.tsx`; setup paths are separate and still used there.
- Future extraction can target force-login validation or headless command/state/store preparation after mapping dependencies.

## Open Questions
- Whether the interactive deferred hook promise at `restored-src/src/main.tsx` line 1369 should eventually share a helper has not been verified.

# Main Fresh Session Launch Index

## Purpose
This file records the compatible extraction of the final fresh-session fallback launch path from `restored-src/src/main.tsx` into `restored-src/src/startup/freshSessionLaunch.ts`.

## Source Facts
- `restored-src/src/main.tsx:181` imports `launchFreshSession` from `./startup/freshSessionLaunch.js`.
- `restored-src/src/main.tsx:1893` keeps the final fallback branch.
- `restored-src/src/main.tsx:1894` computes the optional fresh-session mode for coordinator mode persistence.
- `restored-src/src/main.tsx:1895` calls `launchFreshSession(...)`.
- `restored-src/src/main.tsx:1899` through `restored-src/src/main.tsx:1911` pass session config, hook data, activation callbacks, deep-link fields, and renderer dependencies.
- `restored-src/src/startup/freshSessionLaunch.ts:1` imports `launchRepl(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:2` imports `saveMode(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:3` imports `profileCheckpoint(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:4` imports `prepareFreshSessionInitialMessages(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:12` exports `launchFreshSession(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:51` creates `pendingHookMessages`.
- `restored-src/src/startup/freshSessionLaunch.ts:53` records `profileCheckpoint('action_after_hooks')`.
- `restored-src/src/startup/freshSessionLaunch.ts:55` and `restored-src/src/startup/freshSessionLaunch.ts:56` call activation helpers.
- `restored-src/src/startup/freshSessionLaunch.ts:59` through `restored-src/src/startup/freshSessionLaunch.ts:60` persist fresh-session mode when provided.
- `restored-src/src/startup/freshSessionLaunch.ts:63` calls `prepareFreshSessionInitialMessages(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:71` launches the REPL with `initialMessages` and `pendingHookMessages`.

## Key Files
- `restored-src/src/main.tsx`: retains the fallback branch and computes the coordinator/normal mode value.
- `restored-src/src/startup/freshSessionLaunch.ts`: owns pending hook message handling, action-after-hooks checkpoint, activation callbacks, mode persistence, fresh initial messages, and REPL launch.
- `restored-src/src/startup/freshSessionMessages.ts`: prepares deep-link and hook initial messages.
- `restored-src/src/utils/sessionStorage.ts`: provides `saveMode(...)`.
- `restored-src/src/replLauncher.tsx`: provides `launchRepl(...)`.

## Main Interfaces
- `launchFreshSession(...)` is exported from `restored-src/src/startup/freshSessionLaunch.ts`.
- The helper accepts `sessionConfig`, hook promise, hook messages, app props, and renderer dependencies typed from `launchRepl(...)` and `prepareFreshSessionInitialMessages(...)`.
- The helper accepts activation callbacks so `main.tsx` keeps ownership of `maybeActivateProactive(...)` and `maybeActivateBrief(...)`.
- The helper accepts `freshSessionMode?: 'coordinator' | 'normal'`; `main.tsx` still owns the coordinator feature gate and module access.

## Runtime Flow
1. `main.tsx` reaches the final fallback branch.
2. `main.tsx` computes `freshSessionMode` only when coordinator mode is feature-enabled.
3. `main.tsx` calls `launchFreshSession(...)`.
4. The helper creates `pendingHookMessages` only when hooks are still pending and no hook messages are already available.
5. The helper records the `action_after_hooks` checkpoint.
6. The helper activates proactive and brief modes.
7. The helper persists coordinator/normal mode when a mode value is provided.
8. The helper prepares fresh initial messages from deep-link data and hook messages.
9. The helper launches the REPL with `sessionConfig`, `initialMessages`, and `pendingHookMessages`.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream message preparation: `restored-src/src/startup/freshSessionMessages.ts`.
- Downstream session metadata cache: `restored-src/src/utils/sessionStorage.ts`.
- Downstream startup profiler: `restored-src/src/utils/startupProfiler.ts`.
- Downstream REPL launcher: `restored-src/src/replLauncher.tsx`.

## Risks
- `pendingHookMessages` must remain an unresolved promise passed to REPL so the UI can render before `SessionStart` hooks finish.
- Activation must stay before fresh-session REPL launch.
- `sessionConfig` must be spread before `initialMessages` and `pendingHookMessages`.
- Coordinator module access remains in `main.tsx`; moving it into the helper would need a separate circular-import review.

## Refactor Notes
- Keep `prepareFreshSessionInitialMessages(...)` separate; it is a pure message assembly helper already indexed by `docs/04-file-index/main-fresh-session-messages-index.md`.
- Later splits can target SSH launch after the missing SSH dynamic import source/signature gap is resolved.

## Open Questions
- No local smoke test for the fresh interactive REPL path has been identified.

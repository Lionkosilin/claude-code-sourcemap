# Main Fresh Session Launch Split Context - 2026-06-07

## Purpose
Extract the fresh-session fallback launch branch from `restored-src/src/main.tsx` into a focused startup helper while preserving the current `main.tsx` facade behavior.

## Source Facts
- `restored-src/src/main.tsx:1893` keeps the final fresh-session fallback branch.
- `restored-src/src/main.tsx:1894` computes `freshSessionMode`.
- `restored-src/src/main.tsx:1895` calls `launchFreshSession(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:51` creates `pendingHookMessages`.
- `restored-src/src/startup/freshSessionLaunch.ts:53` records `profileCheckpoint('action_after_hooks')`.
- `restored-src/src/startup/freshSessionLaunch.ts:55` and `restored-src/src/startup/freshSessionLaunch.ts:56` activate proactive and brief modes.
- `restored-src/src/startup/freshSessionLaunch.ts:59` through `restored-src/src/startup/freshSessionLaunch.ts:60` persist coordinator/normal mode for fresh sessions.
- `restored-src/src/startup/freshSessionLaunch.ts:63` calls `prepareFreshSessionInitialMessages(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:71` launches the REPL with `initialMessages` and `pendingHookMessages`.
- `restored-src/src/startup/freshSessionMessages.ts:9` exports `prepareFreshSessionInitialMessages(...)`.

## Constraints
- Preserve `main()` and `startDeferredPrefetches()` exports.
- Keep `main.tsx` as the branch orchestration facade.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.
- Preserve unresolved hook promise behavior for `pendingHookMessages`.
- Preserve activation order before fresh-session REPL launch.
- Preserve fresh-session mode persistence semantics.

## Primary Goal
The final fresh-session fallback launch body now lives in `restored-src/src/startup/freshSessionLaunch.ts`; remaining work for this split is handoff updates, generated-index refresh, and verification evidence.

## Non-Goals
- Do not split the SSH launch branch.
- Do not change `prepareFreshSessionInitialMessages(...)` behavior.
- Do not move `maybeActivateProactive(...)` or `maybeActivateBrief(...)` implementations.

## Open Questions
- Whether a runtime smoke test exists for a fresh interactive session is still unconfirmed.

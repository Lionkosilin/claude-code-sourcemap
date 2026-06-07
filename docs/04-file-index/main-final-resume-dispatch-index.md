# Main Final Resume Dispatch Index

## Purpose
This file records the compatible extraction of final resume launch/chooser dispatch argument assembly from `restored-src/src/main.tsx` into `restored-src/src/startup/finalResumeDispatch.ts`.

## Source Facts
- `restored-src/src/main.tsx:183` imports `launchFinalResumeDispatch` from `./startup/finalResumeDispatch.js`.
- `restored-src/src/main.tsx:2046` calls `launchFinalResumeDispatch(...)`.
- `restored-src/src/main.tsx:2048` passes `getFpsMetrics`.
- `restored-src/src/main.tsx:2049` passes `stats`.
- `restored-src/src/main.tsx:2050` passes `initialState`.
- `restored-src/src/main.tsx:2051` passes `sessionConfig`.
- `restored-src/src/main.tsx:2055` passes `searchTerm`.
- `restored-src/src/main.tsx:2056` passes `options.forkSession`.
- `restored-src/src/main.tsx:2057` passes `filterByPr`.
- `restored-src/src/main.tsx:2058` passes `options` as activation state.
- `restored-src/src/main.tsx:2059` and `restored-src/src/main.tsx:2060` pass `maybeActivateProactive` and `maybeActivateBrief`.
- `restored-src/src/startup/finalResumeDispatch.ts:1` imports `launchResumeDataOrChooser(...)`.
- `restored-src/src/startup/finalResumeDispatch.ts:5` exports `launchFinalResumeDispatch(...)`.
- `restored-src/src/startup/finalResumeDispatch.ts:38` calls `launchResumeDataOrChooser(...)`.
- `restored-src/src/startup/finalResumeDispatch.ts:40` builds `appProps`.
- `restored-src/src/startup/finalResumeDispatch.ts:50` maps `searchTerm` to `initialSearchQuery`.
- `restored-src/src/startup/finalResumeDispatch.ts:53` and `restored-src/src/startup/finalResumeDispatch.ts:54` preserve activation callback timing.

## Key Files
- `restored-src/src/main.tsx`: retains resume branch orchestration and passes current runtime values into final resume dispatch.
- `restored-src/src/startup/finalResumeDispatch.ts`: owns final resume dispatch argument assembly.
- `restored-src/src/startup/resumeLaunchDispatch.ts`: owns lower-level resumed REPL launch and chooser fallback behavior.

## Main Interfaces
- `launchFinalResumeDispatch(...)` is exported from `restored-src/src/startup/finalResumeDispatch.ts`.
- The helper accepts root/app/session/resume values plus activation callbacks and `activationOptions`.
- The helper calls `launchResumeDataOrChooser(...)` with `appProps`, `initialSearchQuery`, and activation closures.

## Runtime Flow
1. `main.tsx` prepares resume inputs, loads resume sources, and waits for file downloads.
2. `main.tsx` calls `launchFinalResumeDispatch(...)`.
3. The helper builds `appProps` from `getFpsMetrics`, `stats`, and `initialState`.
4. The helper maps `searchTerm` to `initialSearchQuery`.
5. The helper wraps activation callbacks around `activationOptions`.
6. `resumeLaunchDispatch.ts` performs the lower-level resumed REPL or chooser fallback launch.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream dispatcher: `restored-src/src/startup/resumeLaunchDispatch.ts`.
- Downstream launch APIs are still owned by `resumeLaunchDispatch.ts`: `restored-src/src/replLauncher.tsx` and `restored-src/src/dialogLaunchers.tsx`.

## Risks
- Activation callbacks must remain closures so proactive/brief activation occurs only when resumed data launches.
- `sessionConfig` must be passed through without mutation.
- This helper is intentionally thin; future refactors should avoid duplicating `launchResumeDataOrChooser(...)` behavior here.

## Refactor Notes
- The resume branch in `main.tsx` is now reduced to orchestration and calls to startup helpers.
- Later splits can target broader default root action body helpers outside the resume branch.

## Open Questions
- Whether `launchResumeDataOrChooser(...)` should eventually be renamed after this wrapper exists is not decided.

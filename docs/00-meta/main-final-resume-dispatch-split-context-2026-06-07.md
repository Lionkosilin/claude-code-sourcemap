# Main Final Resume Dispatch Split Context - 2026-06-07

## Purpose
Record context for the completed extraction of final resume launch/chooser dispatch parameter assembly from `restored-src/src/main.tsx` into a focused startup helper.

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
- `restored-src/src/startup/finalResumeDispatch.ts:5` exports `launchFinalResumeDispatch(...)`.
- `restored-src/src/startup/finalResumeDispatch.ts:38` calls `launchResumeDataOrChooser(...)`.
- `restored-src/src/startup/finalResumeDispatch.ts:50` maps `searchTerm` to `initialSearchQuery`.
- `restored-src/src/startup/finalResumeDispatch.ts:53` and `restored-src/src/startup/finalResumeDispatch.ts:54` wrap activation callbacks around `activationOptions`.
- `restored-src/src/startup/resumeLaunchDispatch.ts:39` exports `launchResumeDataOrChooser(...)`.
- `restored-src/src/startup/resumeLaunchDispatch.ts:75` launches the resumed REPL when resume data exists.
- `restored-src/src/startup/resumeLaunchDispatch.ts:101` launches the resume chooser fallback.

## Constraints
- Preserve `maybeActivateProactive(options)` and `maybeActivateBrief(options)` closure timing before resumed REPL launch.
- Preserve `searchTerm` to `initialSearchQuery` mapping.
- Preserve `filterByPr` and `forkSession` passthrough to chooser options.
- Do not change `resumeLaunchDispatch.ts` internal REPL/chooser behavior in this split.
- Do not move fresh-session launch behavior in this split.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.

## Primary Goal
The final resume dispatch parameter assembly now lives in `restored-src/src/startup/finalResumeDispatch.ts` while `restored-src/src/main.tsx` remains the compatibility facade.

## Risks
- This split adds a thin wrapper around an existing resume dispatch helper; it should not obscure the existing `launchResumeDataOrChooser(...)` runtime contract.
- The activation callbacks are idempotent in surrounding startup code, but their call timing still matters for resumed REPL startup.
- `sessionConfig` is shared with fresh-session launch; only pass it through, do not mutate it in the new helper.

## Open Questions
- Whether `launchResumeDataOrChooser(...)` itself should eventually be renamed or absorbed by the new final dispatch helper is not decided in this split.

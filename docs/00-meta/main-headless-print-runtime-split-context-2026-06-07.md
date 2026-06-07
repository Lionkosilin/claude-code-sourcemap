# Main Headless Print Runtime Split Context - 2026-06-07

## Purpose
Record the context for extracting headless deferred prefetch, session telemetry, and print runtime import from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` starts headless deferred prefetches at lines 1584-1595 after `connectHeadlessMcpServers(...)`.
- The block guards deferred work with `!isBareMode()` at line 1589.
- The block calls `startDeferredPrefetches()` at line 1590.
- The block dynamically imports `./utils/backgroundHousekeeping.js` at line 1591 and starts background housekeeping.
- The branch for `"external" === 'ant'` dynamically imports `./utils/sdkHeapDumpMonitor.js` at line 1593.
- The block calls `logSessionTelemetry()` at line 1596.
- The block wraps dynamic print import with `profileCheckpoint('before_print_import')` at line 1597 and `profileCheckpoint('after_print_import')` at line 1601.
- After this split, `restored-src/src/main.tsx` imports `prepareHeadlessPrintRuntime(...)` at line 195 and calls it at line 1585.
- `restored-src/src/startup/headlessPrintRuntime.ts` exports `prepareHeadlessPrintRuntime(...)` at line 9.
- `runHeadless(...)` is exported by `restored-src/src/cli/print.ts` at line 455.
- `startDeferredPrefetches(...)` is exported by `restored-src/src/startup/deferredPrefetches.ts`.
- `logSessionTelemetry(...)` is exported by `restored-src/src/startup/telemetry.ts`.

## Constraints
- Preserve the `!isBareMode()` guard around deferred prefetch and housekeeping.
- Preserve the fire-and-forget dynamic imports for background housekeeping and SDK heap monitor.
- Preserve session telemetry before the print runtime import.
- Preserve `before_print_import` and `after_print_import` profiler checkpoint ordering.
- Do not move the long `runHeadless(...)` invocation in this split.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move headless deferred prefetch, session telemetry, and dynamic print import into a focused startup helper, then update line indexes and handoff docs.

## Risks
- Moving `runHeadless(...)` at the same time would broaden the argument-surface risk.
- Awaiting background housekeeping would change headless startup latency.
- Removing the bare-mode guard would add overhead to scripted simple calls.

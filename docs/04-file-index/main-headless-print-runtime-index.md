# Main Headless Print Runtime Index

## Purpose
Index the headless deferred prefetch, session telemetry, and print runtime import helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessPrintRuntime.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareHeadlessPrintRuntime(...)` at line 195.
- `restored-src/src/main.tsx` calls `prepareHeadlessPrintRuntime(...)` at line 1585 after headless MCP connection and before `runHeadless(...)`.
- `restored-src/src/main.tsx` keeps the long `runHeadless(...)` invocation at line 1586.
- `restored-src/src/startup/headlessPrintRuntime.ts` imports `isBareMode(...)` from `restored-src/src/utils/envUtils.ts`.
- `restored-src/src/startup/headlessPrintRuntime.ts` imports `profileCheckpoint(...)` from `restored-src/src/utils/startupProfiler.ts`.
- `restored-src/src/startup/headlessPrintRuntime.ts` imports `startDeferredPrefetches(...)` from `restored-src/src/startup/deferredPrefetches.ts`.
- `restored-src/src/startup/headlessPrintRuntime.ts` imports `logSessionTelemetry(...)` from `restored-src/src/startup/telemetry.ts`.
- `restored-src/src/cli/print.ts` exports `runHeadless(...)` at line 455.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 9 | `prepareHeadlessPrintRuntime` | Starts headless deferred runtime work, logs session telemetry, imports `runHeadless(...)`, and returns it to `main.tsx`. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 10 | bare-mode guard | Skips deferred prefetch and housekeeping in bare/simple mode. |
| 11 | deferred prefetch | Calls `startDeferredPrefetches()` for headless mode before print runtime import. |
| 12 | housekeeping import | Fire-and-forget dynamic import for background housekeeping. |
| 15 | SDK monitor branch | Preserves the existing `"external" === 'ant'` branch around SDK heap monitoring. |
| 22 | session telemetry | Calls `logSessionTelemetry()` before importing the print runtime. |
| 23 | pre-import checkpoint | Marks `before_print_import`. |
| 24 | print import | Dynamically imports `runHeadless(...)` from `src/cli/print.js`. |
| 25 | post-import checkpoint | Marks `after_print_import`. |
| 26 | return runner | Returns `runHeadless(...)` so `main.tsx` keeps the execution call site. |

## Refactor Notes
- Keep this helper after headless MCP connection and before the `runHeadless(...)` invocation.
- Keep `runHeadless(...)` arguments in `main.tsx` until the launch option object is mapped separately.
- Keep background dynamic imports fire-and-forget.

## Open Questions
- Whether the next split should extract the long `runHeadless(...)` argument assembly remains unconfirmed.

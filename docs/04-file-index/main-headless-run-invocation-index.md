# Main Headless Run Invocation Index

## Purpose
Index the headless `runHeadless(...)` positional invocation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessRunInvocation.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `startHeadlessRun(...)` at line 197.
- `restored-src/src/main.tsx` calls `startHeadlessRun(...)` at line 1617 after preparing the print runtime and run options.
- `restored-src/src/startup/headlessRunInvocation.ts` imports `HeadlessPrintRunner` from `restored-src/src/startup/headlessPrintRuntime.ts`.
- `restored-src/src/startup/headlessRunInvocation.ts` imports `HeadlessRunOptions` from `restored-src/src/startup/headlessRunOptions.ts`.
- `restored-src/src/cli/print.ts` exports `runHeadless(...)` at line 455.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 4 | `startHeadlessRun` | Starts the headless print runner with named inputs while preserving the original positional argument order. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 1 | runner type import | Derives positional argument types from the real `runHeadless(...)` export. |
| 2 | options type import | Reuses the extracted options type from `headlessRunOptions.ts`. |
| 15 | runner input | Accepts the already loaded headless runner returned by `prepareHeadlessPrintRuntime(...)`. |
| 16 | prompt input | Preserves `runHeadless(...)` parameter 1. |
| 17 | app-state getter | Preserves `runHeadless(...)` parameter 2. |
| 18 | app-state setter | Preserves `runHeadless(...)` parameter 3. |
| 19 | commands input | Preserves `runHeadless(...)` parameter 4. |
| 20 | tools input | Preserves `runHeadless(...)` parameter 5. |
| 21 | SDK MCP configs input | Preserves `runHeadless(...)` parameter 6. |
| 22 | agents input | Preserves `runHeadless(...)` parameter 7. |
| 23 | options input | Preserves `runHeadless(...)` parameter 8. |
| 25 | fire-and-forget call | Preserves the original `void runHeadless(...)` behavior. |

## Refactor Notes
- Keep this helper focused on invocation only; option construction belongs in `restored-src/src/startup/headlessRunOptions.ts`.
- Keep `prepareHeadlessPrintRuntime(...)` separate because it performs prefetch, telemetry, and dynamic import work.
- A later higher-level headless launch helper should only be attempted after settings/session persistence and SDK beta setup are mapped.

## Open Questions
- Whether the surrounding session persistence and SDK beta setup should become the next headless branch helper is unconfirmed.

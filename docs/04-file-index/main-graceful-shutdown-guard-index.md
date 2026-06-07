# Main Graceful Shutdown Guard Index

## Purpose
Index the graceful-shutdown early-return guard extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/gracefulShutdownGuard.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `shouldSkipAfterGracefulShutdown(...)` at line 192.
- `restored-src/src/main.tsx` calls `shouldSkipAfterGracefulShutdown(...)` at line 1238 after interactive setup work and before LSP initialization.
- `restored-src/src/startup/gracefulShutdownGuard.ts` imports `logForDebugging(...)` from `restored-src/src/utils/debug.ts`.
- `restored-src/src/utils/gracefulShutdown.ts` sets `process.exitCode` in `gracefulShutdownSync(...)` at line 347.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 3 | `shouldSkipAfterGracefulShutdown` | Returns whether startup should stop because graceful shutdown has already set `process.exitCode`. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 1 | debug import | Reuses the existing debug logging path. |
| 4 | exit-code check | Preserves the original `process.exitCode` guard, inverted for early false return. |
| 6 | debug log | Preserves the original graceful-shutdown skip message. |
| 7 | skip signal | Returns `true` so `main.tsx` can keep the explicit early return. |

## Refactor Notes
- Keep the helper before LSP initialization and interactive settings validation.
- Do not replace this with `isShuttingDown()` without proving equivalence to `process.exitCode`.
- A later split can target the startup background prefetch block after settings validation.

## Open Questions
- Whether other `process.exitCode` checks should be centralized has not been audited.

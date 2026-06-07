# Main Graceful Shutdown Guard Split Context - 2026-06-07

## Purpose
Record the context for extracting the graceful-shutdown early-return guard from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` calls `validateInteractiveForceLoginOrg(root)` at line 1230 before the guard.
- `restored-src/src/main.tsx` checks `process.exitCode !== undefined` at line 1237.
- `restored-src/src/main.tsx` logs `Graceful shutdown initiated, skipping further initialization` at line 1238.
- `restored-src/src/main.tsx` returns at line 1239 when the guard is active.
- `restored-src/src/main.tsx` calls `initializeLspServerManager()` at line 1246 after the guard.
- `restored-src/src/main.tsx` calls `showInteractiveSettingsValidationDialog(...)` at line 1248 after LSP initialization.
- `restored-src/src/utils/gracefulShutdown.ts` sets `process.exitCode` in `gracefulShutdownSync(...)` at line 347.

## Constraints
- Preserve the guard position after interactive setup/trust work and before LSP, settings validation, API-prefetch, and other trust-sensitive startup.
- Preserve the exact `process.exitCode !== undefined` condition.
- Preserve the debug log message.
- Keep the helper synchronous and side-effect-limited.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move the graceful-shutdown guard into a focused startup helper and update indexes so future agents can locate the trust-protection behavior by file and line.

## Risks
- Moving the guard later could allow trust-sensitive initialization after a rejected trust dialog.
- Changing the condition to `isShuttingDown()` would not be equivalent because `gracefulShutdownSync(...)` explicitly uses `process.exitCode` as observable state.
- Moving surrounding LSP or settings validation code with the guard would broaden the behavioral surface.

## Open Questions
- Whether startup background prefetches after settings validation should become the next focused helper is unconfirmed.

# Main Graceful Shutdown Guard Split Technical Checklist - 2026-06-07

## Task
Extract the graceful-shutdown early-return guard from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `gracefulShutdownSync(...)` sets `process.exitCode`.
- ✅ Confirm the current guard uses `process.exitCode !== undefined`.
- ✅ Confirm the guard runs before LSP initialization and settings validation.
- ✅ Create a new startup helper for the graceful-shutdown guard.
- ✅ Replace the inline guard in `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- The source block returns from `main.tsx` when `process.exitCode !== undefined`.
- The source block logs a debug message before returning.
- The guard protects later trust-sensitive startup work.

## Implementation Notes
- Export `shouldSkipAfterGracefulShutdown()` from `restored-src/src/startup/gracefulShutdownGuard.ts`.
- Keep the helper return type `boolean`.
- Keep the helper dependent only on `process.exitCode` and `logForDebugging(...)`.
- Keep comments in `main.tsx` around the call site because they explain the trust boundary.

## Verification Evidence
- ✅ `restored-src/src/startup/gracefulShutdownGuard.ts` exports `shouldSkipAfterGracefulShutdown(): boolean`.
- ✅ `restored-src/src/main.tsx` imports `shouldSkipAfterGracefulShutdown(...)` at line 192 and calls it at line 1238.
- ✅ `restored-src/src/utils/gracefulShutdown.ts` exports `gracefulShutdownSync(...)` at line 336 and documents `process.exitCode` as the observable state at line 346.
- ✅ Generated source indexes were regenerated for 1955 `.ts` and `.tsx` files.
- ✅ Generated index validation passed for 7820 file sections and 42603 anchors.
- ✅ Focused index validation passed for 60 files and 89 source line refs.
- ✅ Docs path validation passed for 266 Markdown files and 5577 repository path refs.
- ✅ Placeholder scan over the touched docs had no matches for configured placeholder markers.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.

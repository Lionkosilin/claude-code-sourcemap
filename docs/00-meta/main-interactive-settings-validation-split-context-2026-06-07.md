# Main Interactive Settings Validation Split Context - 2026-06-07

## Purpose
Record the context for extracting the interactive settings validation dialog from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` checks `process.exitCode !== undefined` at lines 1236-1239 before any later trust-sensitive startup work.
- `restored-src/src/main.tsx` calls `initializeLspServerManager()` at line 1245 after the graceful-shutdown guard.
- `restored-src/src/main.tsx` shows settings validation errors only when `!isNonInteractiveSession` at lines 1249-1260.
- `restored-src/src/main.tsx` calls `getSettingsWithErrors()` at line 1252.
- `restored-src/src/main.tsx` filters out MCP config errors with `!e.mcpErrorMetadata` at line 1253.
- `restored-src/src/main.tsx` calls `launchInvalidSettingsDialog(root, ...)` at line 1255 when non-MCP errors exist.
- `restored-src/src/main.tsx` passes `onExit: () => gracefulShutdownSync(1)` at line 1257.
- `restored-src/src/dialogLaunchers.tsx` exports `launchInvalidSettingsDialog(...)` at line 44.
- `restored-src/src/utils/settings/settings.ts` exports `getSettingsWithErrors()` at line 856.

## Constraints
- Keep the graceful-shutdown guard in `main.tsx`; it protects later work from running after trust rejection.
- Keep settings validation after `initializeLspServerManager()` unless a separate source audit proves the order can change.
- Preserve interactive-only behavior; non-interactive sessions must not show the dialog.
- Preserve MCP-error filtering because MCP config errors are handled separately and should not block settings loading.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move the interactive invalid-settings dialog handling into a focused startup helper and update indexes so future agents can locate the behavior by file and line.

## Risks
- Moving the dialog before the graceful-shutdown guard could run code after trust rejection.
- Removing the MCP-error filter could show duplicated or inappropriate settings errors.
- Changing the `onExit` callback could alter shutdown status.

## Open Questions
- Whether the graceful-shutdown guard itself should become a separate helper is unconfirmed.

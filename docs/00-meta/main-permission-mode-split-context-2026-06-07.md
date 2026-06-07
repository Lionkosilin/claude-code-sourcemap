# Main Permission Mode Split Context - 2026-06-07

## Purpose
Record the context for extracting root action permission mode preparation from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after teammate prompt addendum composition.
- The block calls `initialPermissionModeFromCLI({ permissionModeCli, dangerouslySkipPermissions })`.
- The block stores whether the resolved mode is `bypassPermissions` through `setSessionBypassPermissionsMode(...)`.
- Under `feature('TRANSCRIPT_CLASSIFIER')`, the block sets `autoModeFlagCli` when `--enable-auto-mode`, `--permission-mode auto`, resolved auto mode, or default auto mode indicates user intent.
- Later code still uses `permissionMode` and `permissionModeNotification`.

## Constraints
- Preserve the `TRANSCRIPT_CLASSIFIER` feature gate.
- Preserve the lazy `autoModeStateModule` loading boundary in `restored-src/src/main.tsx`.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only permission mode preparation into a focused startup helper and keep later permission context initialization in `restored-src/src/main.tsx`.

## Risks
- Importing `autoModeState` directly would change lazy feature-gated loading behavior.
- Moving later tool permission context initialization would pull in tool list parsing and auto-mode gate verification, increasing scope.

## Open Questions
- Whether later tool permission context initialization should become a separate helper remains unconfirmed.

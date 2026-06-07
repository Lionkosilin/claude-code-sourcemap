# Main Headless Permission Checks Split Context - 2026-06-07

## Purpose
Record the context for extracting headless post-store permission checks from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` created `headlessStore` at line 1563 and then started bypass-permission and auto-mode checks at lines 1567-1584.
- The block runs in the non-interactive branch after `createStore(headlessInitialState, onChangeAppState)` and before session persistence setup.
- After this split, `restored-src/src/main.tsx` imports `kickOffHeadlessPermissionChecks(...)` at line 196 and calls it at line 1565.
- `restored-src/src/startup/headlessPermissionChecks.ts` contains the extracted `kickOffHeadlessPermissionChecks(...)` helper at line 9.
- The bypass-permission branch calls `checkAndDisableBypassPermissions(toolPermissionContext)` from `restored-src/src/utils/permissions/permissionSetup.ts`.
- The auto-mode branch is gated by `feature('TRANSCRIPT_CLASSIFIER')` and calls `verifyAutoModeGateAccess(toolPermissionContext, headlessStore.getState().fastMode)`.
- The auto-mode branch applies `updateContext(prev.toolPermissionContext)` through `headlessStore.setState(...)`.
- `restored-src/src/state/AppStateStore.ts` exports `AppStateStore`.
- `restored-src/src/Tool.ts` exports `ToolPermissionContext`.

## Constraints
- Preserve fire-and-forget behavior for both permission checks.
- Preserve the bypass condition: `toolPermissionContext.mode === 'bypassPermissions' || allowDangerouslySkipPermissions`.
- Preserve the `TRANSCRIPT_CLASSIFIER` feature gate around auto-mode verification.
- Preserve the store update shape and identity check.
- Do not move MCP connection/store update code in this split.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move headless post-store permission checks into a focused startup helper and update line indexes/handoff docs.

## Risks
- Awaiting the checks would alter startup timing.
- Moving the feature gate or store update could change auto-mode availability correction behavior.
- Broadening the helper to own MCP/store setup would make the split harder to verify.

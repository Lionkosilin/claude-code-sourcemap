# Main Headless Permission Checks Index

## Purpose
Index the headless post-store permission checks extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessPermissionChecks.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `kickOffHeadlessPermissionChecks(...)` at line 196.
- `restored-src/src/main.tsx` creates the headless store at line 1563 with `createStore(headlessInitialState, onChangeAppState)`.
- `restored-src/src/main.tsx` calls `kickOffHeadlessPermissionChecks(...)` at line 1565 before session persistence setup.
- `restored-src/src/startup/headlessPermissionChecks.ts` imports `ToolPermissionContext` from `restored-src/src/Tool.ts`.
- `restored-src/src/startup/headlessPermissionChecks.ts` imports `AppStateStore` from `restored-src/src/state/AppStateStore.ts`.
- `restored-src/src/startup/headlessPermissionChecks.ts` imports `checkAndDisableBypassPermissions(...)` and `verifyAutoModeGateAccess(...)` from `restored-src/src/utils/permissions/permissionSetup.ts`.
- `restored-src/src/utils/permissions/permissionSetup.ts` exports `verifyAutoModeGateAccess(...)` at line 1078 and `checkAndDisableBypassPermissions(...)` at line 1411.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 9 | `kickOffHeadlessPermissionChecks` | Starts non-blocking bypass-permission and auto-mode availability checks for the headless store. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 19 | bypass condition | Runs the bypass check only when the context is already `bypassPermissions` or `allowDangerouslySkipPermissions` is true. |
| 23 | bypass check | Fire-and-forget call to `checkAndDisableBypassPermissions(toolPermissionContext)`. |
| 27 | auto-mode feature gate | Runs auto-mode verification only when `feature('TRANSCRIPT_CLASSIFIER')` is enabled. |
| 28 | auto-mode check | Fire-and-forget call to `verifyAutoModeGateAccess(toolPermissionContext, headlessStore.getState().fastMode)`. |
| 32 | store update | Applies the returned `updateContext(...)` function through `headlessStore.setState(...)`. |
| 34 | identity guard | Returns the previous state when the permission context identity is unchanged. |

## Refactor Notes
- Keep this helper separate from `prepareHeadlessInitialState(...)`; one builds state, the other starts async post-store checks.
- Do not await either permission check because the original code intentionally let startup continue.
- Do not move later MCP connection or session persistence blocks into this helper.

## Open Questions
- Whether headless store creation itself should be moved into a wrapper remains unconfirmed.

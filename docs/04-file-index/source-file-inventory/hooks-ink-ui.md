# Source File Inventory: hooks-ink-ui

## Purpose
List file roles, important anchors, and dependency groups for files in the `hooks-ink-ui` group.

## Source Facts
- Files in this group: 203.
- Files with detected feature anchors: 203.
- Files with detected public surface: 203.
- Source lines in this group: 45023.

## Files

### `hooks/fileSuggestions.ts`

- Source: `restored-src/src/hooks/fileSuggestions.ts`
- Lines: 811
- Role: Inference: React hook or stateful UI integration for hooks.
- Public surface: line 47 `onIndexBuildComplete`; line 84 `clearFileSuggestionCaches`; line 111 `pathListSignature`; line 393 `getDirectoryNames`; line 403 `getDirectoryNamesAsync`; line 523 `getPathsForSuggestions`; line 587 `findLongestCommonPrefix`; line 636 `startBackgroundCacheRefresh`; line 715 `generateFileSuggestions`; line 789 `applyFileSuggestion`
- Internal dependencies: `relative` (17), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | constant | `fileIndex` |
| 36 | 0 | function | `getFileIndex` |
| 47 | 0 | export constant | `onIndexBuildComplete` |
| 84 | 0 | export function | `clearFileSuggestionCaches` |
| 111 | 0 | export function | `pathListSignature` |
| 393 | 0 | export function | `getDirectoryNames` |
| 403 | 0 | export async function | `getDirectoryNamesAsync` |
| 523 | 0 | export async function | `getPathsForSuggestions` |
| 587 | 0 | export function | `findLongestCommonPrefix` |
| 636 | 0 | export function | `startBackgroundCacheRefresh` |
| 715 | 0 | export async function | `generateFileSuggestions` |
| 789 | 0 | export function | `applyFileSuggestion` |

### `hooks/notifs/useAutoModeUnavailableNotification.ts`

- Source: `restored-src/src/hooks/notifs/useAutoModeUnavailableNotification.ts`
- Lines: 56
- Role: Inference: React component or UI helper for hooks/notifs.
- Public surface: line 19 `useAutoModeUnavailableNotification`
- Internal dependencies: `relative` (5), `context` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `useAutoModeUnavailableNotification` |
| 28 | 1 | method/function body | `useEffect` |

### `hooks/notifs/useCanSwitchToExistingSubscription.tsx`

- Source: `restored-src/src/hooks/notifs/useCanSwitchToExistingSubscription.tsx`
- Lines: 59
- Role: Inference: Ink/React UI surface for hooks/notifs.
- Public surface: line 13 `useCanSwitchToExistingSubscription`
- Internal dependencies: `relative` (4), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `MAX_SHOW_COUNT` |
| 13 | 0 | export function | `useCanSwitchToExistingSubscription` |
| 21 | 0 | async function | `_temp2` |
| 37 | 0 | function | `_temp` |
| 43 | 0 | async function | `getExistingClaudeSubscription` |

### `hooks/notifs/useDeprecationWarningNotification.tsx`

- Source: `restored-src/src/hooks/notifs/useDeprecationWarningNotification.tsx`
- Lines: 43
- Role: Inference: React component or UI helper for hooks/notifs.
- Public surface: line 6 `useDeprecationWarningNotification`
- Internal dependencies: `context` (1), `relative` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `useDeprecationWarningNotification` |

### `hooks/notifs/useFastModeNotification.tsx`

- Source: `restored-src/src/hooks/notifs/useFastModeNotification.tsx`
- Lines: 161
- Role: Inference: React component or UI helper for hooks/notifs.
- Public surface: line 12 `useFastModeNotification`
- Internal dependencies: `utils` (2), `context` (1), `relative` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `COOLDOWN_STARTED_KEY` |
| 9 | 0 | constant | `COOLDOWN_EXPIRED_KEY` |
| 10 | 0 | constant | `ORG_CHANGED_KEY` |
| 11 | 0 | constant | `OVERAGE_REJECTED_KEY` |
| 12 | 0 | export function | `useFastModeNotification` |
| 139 | 0 | function | `_temp3` |
| 145 | 0 | function | `_temp2` |
| 151 | 0 | function | `_temp` |
| 154 | 0 | function | `getCooldownMessage` |

### `hooks/notifs/useIDEStatusIndicator.tsx`

- Source: `restored-src/src/hooks/notifs/useIDEStatusIndicator.tsx`
- Lines: 185
- Role: Inference: Ink/React UI surface for hooks/notifs.
- Public surface: line 17 `useIDEStatusIndicator`
- Internal dependencies: `relative` (3), `utils` (2), `context` (1), `ink.js` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `MAX_IDE_HINT_SHOW_COUNT` |
| 12 | 0 | type | `Props` |
| 17 | 0 | export function | `useIDEStatusIndicator` |
| 166 | 0 | function | `_temp2` |
| 180 | 0 | function | `_temp` |

### `hooks/notifs/useInstallMessages.tsx`

- Source: `restored-src/src/hooks/notifs/useInstallMessages.tsx`
- Lines: 25
- Role: Inference: React hook or stateful UI integration for hooks/notifs.
- Public surface: line 3 `useInstallMessages`
- Internal dependencies: `relative` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `useInstallMessages` |
| 6 | 0 | async function | `_temp2` |
| 10 | 0 | function | `_temp` |

### `hooks/notifs/useLspInitializationNotification.tsx`

- Source: `restored-src/src/hooks/notifs/useLspInitializationNotification.tsx`
- Lines: 142
- Role: Inference: Ink/React UI surface for hooks/notifs.
- Public surface: line 22 `useLspInitializationNotification`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `LSP_POLL_INTERVAL_MS` |
| 22 | 0 | export function | `useLspInitializationNotification` |
| 134 | 0 | function | `_temp2` |
| 140 | 0 | function | `_temp` |

### `hooks/notifs/useMcpConnectivityStatus.tsx`

- Source: `restored-src/src/hooks/notifs/useMcpConnectivityStatus.tsx`
- Lines: 87
- Role: Inference: Ink/React UI surface for hooks/notifs.
- Public surface: line 13 `useMcpConnectivityStatus`
- Internal dependencies: `relative` (4), `context` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 12 | 0 | constant | `EMPTY_MCP_CLIENTS` |
| 13 | 0 | export function | `useMcpConnectivityStatus` |
| 76 | 0 | function | `_temp4` |
| 79 | 0 | function | `_temp3` |
| 82 | 0 | function | `_temp2` |
| 85 | 0 | function | `_temp` |

### `hooks/notifs/useModelMigrationNotifications.tsx`

- Source: `restored-src/src/hooks/notifs/useModelMigrationNotifications.tsx`
- Lines: 51
- Role: Inference: React hook or stateful UI integration for hooks/notifs.
- Public surface: line 35 `useModelMigrationNotifications`
- Internal dependencies: `context` (1), `relative` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `MIGRATIONS` |
| 35 | 0 | export function | `useModelMigrationNotifications` |
| 38 | 0 | function | `_temp` |
| 49 | 0 | function | `recent` |

### `hooks/notifs/useNpmDeprecationNotification.tsx`

- Source: `restored-src/src/hooks/notifs/useNpmDeprecationNotification.tsx`
- Lines: 24
- Role: Inference: React hook or stateful UI integration for hooks/notifs.
- Public surface: line 6 `useNpmDeprecationNotification`
- Internal dependencies: `utils` (3), `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `NPM_DEPRECATION_MESSAGE` |
| 6 | 0 | export function | `useNpmDeprecationNotification` |
| 9 | 0 | async function | `_temp` |

### `hooks/notifs/usePluginAutoupdateNotification.tsx`

- Source: `restored-src/src/hooks/notifs/usePluginAutoupdateNotification.tsx`
- Lines: 82
- Role: Inference: Ink/React UI surface for hooks/notifs.
- Public surface: line 14 `usePluginAutoupdateNotification`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export function | `usePluginAutoupdateNotification` |
| 79 | 0 | function | `_temp` |

### `hooks/notifs/usePluginInstallationStatus.tsx`

- Source: `restored-src/src/hooks/notifs/usePluginInstallationStatus.tsx`
- Lines: 127
- Role: Inference: Ink/React UI surface for hooks/notifs.
- Public surface: line 10 `usePluginInstallationStatus`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `usePluginInstallationStatus` |
| 119 | 0 | function | `_temp3` |
| 122 | 0 | function | `_temp2` |
| 125 | 0 | function | `_temp` |

### `hooks/notifs/useRateLimitWarningNotification.tsx`

- Source: `restored-src/src/hooks/notifs/useRateLimitWarningNotification.tsx`
- Lines: 113
- Role: Inference: Ink/React UI surface for hooks/notifs.
- Public surface: line 11 `useRateLimitWarningNotification`
- Internal dependencies: `services` (2), `utils` (2), `context` (1), `ink.js` (1), `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `useRateLimitWarningNotification` |

### `hooks/notifs/useSettingsErrors.tsx`

- Source: `restored-src/src/hooks/notifs/useSettingsErrors.tsx`
- Lines: 68
- Role: Inference: React component or UI helper for hooks/notifs.
- Public surface: line 9 `useSettingsErrors`
- Internal dependencies: `relative` (4), `context` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `SETTINGS_ERRORS_NOTIFICATION_KEY` |
| 9 | 0 | export function | `useSettingsErrors` |
| 63 | 0 | function | `_temp` |

### `hooks/notifs/useStartupNotification.ts`

- Source: `restored-src/src/hooks/notifs/useStartupNotification.ts`
- Lines: 41
- Role: Inference: React component or UI helper for hooks/notifs.
- Public surface: line 19 `useStartupNotification`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `Notification` |
| 9 | 0 | type | `Result` |
| 19 | 0 | export function | `useStartupNotification` |
| 27 | 1 | method/function body | `useEffect` |

### `hooks/notifs/useTeammateShutdownNotification.ts`

- Source: `restored-src/src/hooks/notifs/useTeammateShutdownNotification.ts`
- Lines: 78
- Role: Inference: React component or UI helper for hooks/notifs.
- Public surface: line 54 `useTeammateLifecycleNotification`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `Notification` |
| 10 | 0 | function | `parseCount` |
| 18 | 0 | function | `foldSpawn` |
| 22 | 0 | function | `makeSpawnNotif` |
| 32 | 0 | function | `foldShutdown` |
| 39 | 0 | function | `makeShutdownNotif` |
| 54 | 0 | export function | `useTeammateLifecycleNotification` |
| 60 | 1 | method/function body | `useEffect` |

### `hooks/renderPlaceholder.ts`

- Source: `restored-src/src/hooks/renderPlaceholder.ts`
- Lines: 51
- Role: Inference: React hook or stateful UI integration for hooks.
- Public surface: line 13 `renderPlaceholder`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `PlaceholderRendererProps` |
| 13 | 0 | export function | `renderPlaceholder` |

### `hooks/toolPermission/handlers/coordinatorHandler.ts`

- Source: `restored-src/src/hooks/toolPermission/handlers/coordinatorHandler.ts`
- Lines: 65
- Role: Inference: React hook or stateful UI integration for hooks/toolPermission/handlers.
- Public surface: line 64 `handleCoordinatorPermission`; line 65 `CoordinatorPermissionParams`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `CoordinatorPermissionParams` |
| 26 | 0 | async function | `handleCoordinatorPermission` |
| 64 | 0 | re-export | `handleCoordinatorPermission` |
| 65 | 0 | type re-export | `CoordinatorPermissionParams` |

### `hooks/toolPermission/handlers/interactiveHandler.ts`

- Source: `restored-src/src/hooks/toolPermission/handlers/interactiveHandler.ts`
- Lines: 536
- Role: Inference: React hook or stateful UI integration for hooks/toolPermission/handlers.
- Public surface: line 535 `handleInteractivePermission`; line 536 `InteractivePermissionParams`
- Internal dependencies: `relative` (13), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 1 | type | `ChannelPermissionRequestParams` |
| 34 | 0 | type | `InteractivePermissionParams` |
| 57 | 0 | function | `handleInteractivePermission` |
| 86 | 1 | function | `clearClassifierIndicator` |
| 108 | 2 | method/function body | `onUserInteraction` |
| 123 | 2 | method/function body | `onDismissCheckmark` |
| 137 | 2 | method/function body | `onAbort` |
| 183 | 2 | method/function body | `onReject` |
| 204 | 2 | method/function body | `recheckPermission` |
| 414 | 2 | method/function body | `void` |
| 535 | 0 | re-export | `handleInteractivePermission` |
| 536 | 0 | type re-export | `InteractivePermissionParams` |

### `hooks/toolPermission/handlers/swarmWorkerHandler.ts`

- Source: `restored-src/src/hooks/toolPermission/handlers/swarmWorkerHandler.ts`
- Lines: 159
- Role: Inference: React hook or stateful UI integration for hooks/toolPermission/handlers.
- Public surface: line 158 `handleSwarmWorkerPermission`; line 159 `SwarmWorkerPermissionParams`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `SwarmWorkerPermissionParams` |
| 40 | 0 | async function | `handleSwarmWorkerPermission` |
| 61 | 2 | function constant | `clearPendingRequest` |
| 109 | 4 | method/function body | `onReject` |
| 158 | 0 | re-export | `handleSwarmWorkerPermission` |
| 159 | 0 | type re-export | `SwarmWorkerPermissionParams` |

### `hooks/toolPermission/PermissionContext.ts`

- Source: `restored-src/src/hooks/toolPermission/PermissionContext.ts`
- Lines: 388
- Role: Inference: React hook or stateful UI integration for hooks/toolPermission.
- Public surface: line 381 `createPermissionContext`; line 381 `createPermissionQueueOps`; line 381 `createResolveOnce`; line 382 `PermissionApprovalSource`; line 382 `PermissionContext`; line 382 `PermissionQueueOps`; line 382 `PermissionRejectionSource`; line 382 `ResolveOnce`
- Internal dependencies: `relative` (14), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 42 | 1 | type | `PermissionDecisionArgs` |
| 45 | 0 | type | `PermissionApprovalSource` |
| 50 | 0 | type | `PermissionRejectionSource` |
| 57 | 0 | type | `PermissionQueueOps` |
| 58 | 1 | interface/type method signature | `push` |
| 63 | 0 | type | `ResolveOnce` |
| 75 | 0 | function | `createResolveOnce` |
| 96 | 0 | function | `createPermissionContext` |
| 350 | 0 | type | `PermissionContext` |
| 357 | 0 | function | `createPermissionQueueOps` |
| 381 | 0 | re-export | `createPermissionContext` |

### `hooks/toolPermission/permissionLogging.ts`

- Source: `restored-src/src/hooks/toolPermission/permissionLogging.ts`
- Lines: 238
- Role: Inference: React hook or stateful UI integration for hooks/toolPermission.
- Public surface: line 237 `buildCodeEditToolAttributes`; line 237 `isCodeEditingTool`; line 237 `logPermissionDecision`; line 238 `PermissionDecisionArgs`; line 238 `PermissionLogContext`
- Internal dependencies: `relative` (6), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `PermissionLogContext` |
| 29 | 0 | type | `PermissionDecisionArgs` |
| 33 | 0 | constant | `CODE_EDITING_TOOLS` |
| 35 | 0 | function | `isCodeEditingTool` |
| 41 | 0 | async function | `buildCodeEditToolAttributes` |
| 68 | 0 | function | `sourceToString` |
| 91 | 0 | function | `baseMetadata` |
| 107 | 0 | function | `logApprovalEvent` |
| 152 | 0 | function | `logRejectionEvent` |
| 181 | 0 | function | `logPermissionDecision` |
| 237 | 0 | re-export | `isCodeEditingTool` |
| 238 | 0 | type re-export | `PermissionLogContext` |

### `hooks/unifiedSuggestions.ts`

- Source: `restored-src/src/hooks/unifiedSuggestions.ts`
- Lines: 202
- Role: Inference: React hook or stateful UI integration for hooks.
- Public surface: line 111 `generateUnifiedSuggestions`
- Internal dependencies: `utils` (3), `tools` (2), `components` (1), `hooks` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `FileSuggestionSource` |
| 21 | 0 | type | `McpResourceSuggestionSource` |
| 30 | 0 | type | `AgentSuggestionSource` |
| 38 | 0 | type | `SuggestionSource` |
| 46 | 0 | function | `createSuggestionFromSource` |
| 70 | 0 | constant | `MAX_UNIFIED_SUGGESTIONS` |
| 71 | 0 | constant | `DESCRIPTION_MAX_LENGTH` |
| 73 | 0 | function | `truncateDescription` |
| 77 | 0 | function | `generateAgentSuggestions` |
| 111 | 0 | export async function | `generateUnifiedSuggestions` |
| 161 | 1 | type | `ScoredSource` |

### `hooks/useAfterFirstRender.ts`

- Source: `restored-src/src/hooks/useAfterFirstRender.ts`
- Lines: 17
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 4 `useAfterFirstRender`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `useAfterFirstRender` |
| 5 | 1 | method/function body | `useEffect` |

### `hooks/useApiKeyVerification.ts`

- Source: `restored-src/src/hooks/useApiKeyVerification.ts`
- Lines: 84
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 11 `VerificationStatus`; line 18 `ApiKeyVerificationResult`; line 24 `useApiKeyVerification`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `VerificationStatus` |
| 18 | 0 | export type | `ApiKeyVerificationResult` |
| 20 | 1 | object function property | `reverify` |
| 24 | 0 | export function | `useApiKeyVerification` |

### `hooks/useArrowKeyHistory.tsx`

- Source: `restored-src/src/hooks/useArrowKeyHistory.tsx`
- Lines: 228
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 10 `HistoryMode`; line 63 `useArrowKeyHistory`
- Internal dependencies: `relative` (6), `components` (1), `context` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `HistoryMode` |
| 13 | 0 | constant | `HISTORY_CHUNK_SIZE` |
| 17 | 0 | constant | `pendingLoad` |
| 18 | 0 | constant | `pendingLoadTarget` |
| 19 | 0 | constant | `pendingLoadModeFilter` |
| 20 | 0 | async function | `loadHistoryEntries` |
| 63 | 0 | export function | `useArrowKeyHistory` |
| 65 | 1 | object function property | `setHistoryIndex` |
| 66 | 1 | object function property | `onHistoryUp` |
| 67 | 1 | object function property | `onHistoryDown` |
| 68 | 1 | object function property | `resetHistory` |
| 69 | 1 | object function property | `dismissSearchHint` |

### `hooks/useAssistantHistory.ts`

- Source: `restored-src/src/hooks/useAssistantHistory.ts`
- Lines: 250
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 72 `useAssistantHistory`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `RefObject` |
| 13 | 1 | type | `HistoryAuthCtx` |
| 14 | 1 | type | `HistoryPage` |
| 22 | 0 | type | `Props` |
| 32 | 0 | type | `Result` |
| 38 | 0 | constant | `PREFETCH_THRESHOLD_ROWS` |
| 42 | 0 | constant | `MAX_FILL_PAGES` |
| 44 | 0 | constant | `SENTINEL_LOADING` |
| 45 | 0 | constant | `SENTINEL_LOADING_FAILED` |
| 47 | 0 | constant | `SENTINEL_START` |
| 50 | 0 | function | `pageToMessages` |
| 72 | 0 | export function | `useAssistantHistory` |

### `hooks/useAwaySummary.ts`

- Source: `restored-src/src/hooks/useAwaySummary.ts`
- Lines: 125
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 32 `useAwaySummary`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `BLUR_DELAY_MS` |
| 14 | 0 | type | `SetMessages` |
| 16 | 0 | function | `hasSummarySinceLastUserTurn` |
| 32 | 0 | export function | `useAwaySummary` |
| 53 | 1 | method/function body | `useEffect` |
| 57 | 2 | function | `clearTimer` |
| 64 | 2 | function | `abortInFlight` |
| 69 | 2 | async function | `generate` |
| 83 | 2 | function | `onBlurTimerFire` |
| 92 | 2 | function | `onFocusChange` |
| 119 | 1 | method/function body | `useEffect` |

### `hooks/useBackgroundTaskNavigation.ts`

- Source: `restored-src/src/hooks/useBackgroundTaskNavigation.ts`
- Lines: 251
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 67 `useBackgroundTaskNavigation`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `AppState` |
| 19 | 1 | type | `InProcessTeammateTaskState` |
| 26 | 0 | function | `stepTeammateSelection` |
| 67 | 0 | export function | `useBackgroundTaskNavigation` |
| 89 | 1 | method/function body | `useEffect` |
| 135 | 1 | function constant | `getSelectedTeammate` |
| 147 | 1 | function constant | `handleKeyDown` |
| 246 | 1 | method/function body | `useInput` |

### `hooks/useBlink.ts`

- Source: `restored-src/src/hooks/useBlink.ts`
- Lines: 34
- Role: Inference: React hook or stateful UI integration for hooks.
- Public surface: line 22 `useBlink`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `BLINK_INTERVAL_MS` |
| 22 | 0 | export function | `useBlink` |

### `hooks/useCancelRequest.ts`

- Source: `restored-src/src/hooks/useCancelRequest.ts`
- Lines: 276
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 63 `CancelRequestHandler`
- Internal dependencies: `relative` (14), `services` (2), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | constant | `KILL_AGENTS_CONFIRM_WINDOW_MS` |
| 40 | 0 | type | `CancelRequestHandlerProps` |
| 42 | 1 | object function property | `f` |
| 44 | 1 | object function property | `onCancel` |
| 45 | 1 | object function property | `onAgentsKilled` |
| 63 | 0 | export function | `CancelRequestHandler` |

### `hooks/useCanUseTool.tsx`

- Source: `restored-src/src/hooks/useCanUseTool.tsx`
- Lines: 203
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 27 `CanUseToolFn`; line 203 `default`
- Internal dependencies: `relative` (19), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export type | `CanUseToolFn` |
| 28 | 0 | function | `useCanUseTool` |
| 192 | 0 | function | `_temp2` |
| 197 | 0 | function | `_temp` |
| 203 | 0 | export default | `default` |

### `hooks/useChromeExtensionNotification.tsx`

- Source: `restored-src/src/hooks/useChromeExtensionNotification.tsx`
- Lines: 49
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 16 `useChromeExtensionNotification`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | function | `getChromeFlag` |
| 16 | 0 | export function | `useChromeExtensionNotification` |
| 19 | 0 | async function | `_temp` |

### `hooks/useClaudeCodeHintRecommendation.tsx`

- Source: `restored-src/src/hooks/useClaudeCodeHintRecommendation.tsx`
- Lines: 128
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 24 `useClaudeCodeHintRecommendation`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `UseClaudeCodeHintRecommendationResult` |
| 22 | 1 | object function property | `handleResponse` |
| 24 | 0 | export function | `useClaudeCodeHintRecommendation` |
| 42 | 3 | method/function body | `tryResolve` |

### `hooks/useClipboardImageHint.ts`

- Source: `restored-src/src/hooks/useClipboardImageHint.ts`
- Lines: 77
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 19 `useClipboardImageHint`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `NOTIFICATION_KEY` |
| 8 | 0 | constant | `FOCUS_CHECK_DEBOUNCE_MS` |
| 10 | 0 | constant | `HINT_COOLDOWN_MS` |
| 19 | 0 | export function | `useClipboardImageHint` |
| 28 | 1 | method/function body | `useEffect` |

### `hooks/useCommandKeybindings.tsx`

- Source: `restored-src/src/hooks/useCommandKeybindings.tsx`
- Lines: 107
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 37 `CommandKeybindingHandlers`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Props` |
| 26 | 0 | constant | `NOOP_HELPERS` |
| 27 | 1 | object function property | `setCursorOffset` |
| 28 | 1 | object function property | `clearBuffer` |
| 29 | 1 | object function property | `resetHistory` |
| 37 | 0 | export function | `CommandKeybindingHandlers` |

### `hooks/useCommandQueue.ts`

- Source: `restored-src/src/hooks/useCommandQueue.ts`
- Lines: 15
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 13 `useCommandQueue`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `useCommandQueue` |

### `hooks/useCopyOnSelect.ts`

- Source: `restored-src/src/hooks/useCopyOnSelect.ts`
- Lines: 98
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 26 `useCopyOnSelect`; line 93 `useSelectionBgColor`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Selection` |
| 26 | 0 | export function | `useCopyOnSelect` |
| 41 | 1 | method/function body | `useEffect` |
| 93 | 0 | export function | `useSelectionBgColor` |
| 95 | 1 | method/function body | `useEffect` |

### `hooks/useDeferredHookMessages.ts`

- Source: `restored-src/src/hooks/useDeferredHookMessages.ts`
- Lines: 46
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 12 `useDeferredHookMessages`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `useDeferredHookMessages` |
| 19 | 1 | method/function body | `useEffect` |

### `hooks/useDiffData.ts`

- Source: `restored-src/src/hooks/useDiffData.ts`
- Lines: 110
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 12 `DiffFile`; line 23 `DiffData`; line 34 `useDiffData`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `GitDiffResult` |
| 7 | 1 | type | `GitDiffStats` |
| 10 | 0 | constant | `MAX_LINES_PER_FILE` |
| 12 | 0 | export type | `DiffFile` |
| 23 | 0 | export type | `DiffData` |
| 34 | 0 | export function | `useDiffData` |
| 42 | 1 | method/function body | `useEffect` |
| 45 | 2 | async function | `loadDiffData` |

### `hooks/useDiffInIDE.ts`

- Source: `restored-src/src/hooks/useDiffInIDE.ts`
- Lines: 379
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 46 `useDiffInIDE`; line 170 `computeEditsFromContents`
- Internal dependencies: `relative` (12), `utils` (2), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | type | `Props` |
| 46 | 0 | export function | `useDiffInIDE` |
| 53 | 1 | object function property | `closeTabInIDE` |
| 77 | 1 | async function | `showDiff` |
| 140 | 1 | method/function body | `useEffect` |
| 170 | 0 | export function | `computeEditsFromContents` |
| 216 | 0 | async function | `showDiffInIDE` |
| 234 | 1 | async function | `cleanup` |
| 329 | 0 | async function | `closeTabInIDE` |
| 346 | 0 | function | `isClosedMessage` |
| 358 | 0 | function | `isRejectedMessage` |
| 370 | 0 | function | `isSaveMessage` |

### `hooks/useDirectConnect.ts`

- Source: `restored-src/src/hooks/useDirectConnect.ts`
- Lines: 229
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 39 `useDirectConnect`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 1 | type | `DirectConnectConfig` |
| 24 | 0 | type | `UseDirectConnectResult` |
| 26 | 1 | object function property | `sendMessage` |
| 27 | 1 | object function property | `cancelRequest` |
| 28 | 1 | object function property | `disconnect` |
| 31 | 0 | type | `UseDirectConnectProps` |
| 34 | 1 | object function property | `setIsLoading` |
| 39 | 0 | export function | `useDirectConnect` |
| 54 | 1 | method/function body | `useEffect` |
| 58 | 1 | method/function body | `useEffect` |
| 67 | 3 | object function property | `onMessage` |
| 87 | 3 | object function property | `onPermissionRequest` |

### `hooks/useDoublePress.ts`

- Source: `restored-src/src/hooks/useDoublePress.ts`
- Lines: 62
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 6 `DOUBLE_PRESS_TIMEOUT_MS`; line 8 `useDoublePress`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export constant | `DOUBLE_PRESS_TIMEOUT_MS` |
| 8 | 0 | export function | `useDoublePress` |
| 24 | 1 | method/function body | `useEffect` |

### `hooks/useDynamicConfig.ts`

- Source: `restored-src/src/hooks/useDynamicConfig.ts`
- Lines: 22
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 8 `useDynamicConfig`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `useDynamicConfig` |

### `hooks/useElapsedTime.ts`

- Source: `restored-src/src/hooks/useElapsedTime.ts`
- Lines: 37
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 17 `useElapsedTime`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export function | `useElapsedTime` |
| 24 | 1 | function constant | `get` |

### `hooks/useExitOnCtrlCD.ts`

- Source: `restored-src/src/hooks/useExitOnCtrlCD.ts`
- Lines: 95
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 6 `ExitState`; line 45 `useExitOnCtrlCD`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `ExitState` |
| 11 | 0 | type | `KeybindingOptions` |
| 16 | 0 | type | `UseKeybindingsHook` |
| 45 | 0 | export function | `useExitOnCtrlCD` |

### `hooks/useExitOnCtrlCDWithKeybindings.ts`

- Source: `restored-src/src/hooks/useExitOnCtrlCDWithKeybindings.ts`
- Lines: 24
- Role: Inference: React hook or stateful UI integration for hooks.
- Public surface: line 4 `ExitState`; line 18 `useExitOnCtrlCDWithKeybindings`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type re-export | `ExitState` |
| 18 | 0 | export function | `useExitOnCtrlCDWithKeybindings` |

### `hooks/useFileHistorySnapshotInit.ts`

- Source: `restored-src/src/hooks/useFileHistorySnapshotInit.ts`
- Lines: 25
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 9 `useFileHistorySnapshotInit`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `FileHistorySnapshot` |
| 4 | 1 | type | `FileHistoryState` |
| 9 | 0 | export function | `useFileHistorySnapshotInit` |
| 16 | 1 | method/function body | `useEffect` |

### `hooks/useGlobalKeybindings.tsx`

- Source: `restored-src/src/hooks/useGlobalKeybindings.tsx`
- Lines: 248
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 36 `GlobalKeybindingHandlers`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Props` |
| 36 | 0 | export function | `GlobalKeybindingHandlers` |
| 94 | 1 | interface/type method signature | `useAppState` |
| 199 | 1 | method/function body | `useKeybinding` |

### `hooks/useHistorySearch.ts`

- Source: `restored-src/src/hooks/useHistorySearch.ts`
- Lines: 303
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 15 `useHistorySearch`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `useHistorySearch` |
| 29 | 1 | object function property | `setHistoryQuery` |
| 32 | 1 | object function property | `handleKeyDown` |
| 262 | 1 | function constant | `handleKeyDown` |
| 286 | 1 | method/function body | `useEffect` |

### `hooks/useIdeAtMentioned.ts`

- Source: `restored-src/src/hooks/useIdeAtMentioned.ts`
- Lines: 76
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 10 `IDEAtMentioned`; line 33 `useIdeAtMentioned`
- Internal dependencies: `relative` (3), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `IDEAtMentioned` |
| 16 | 0 | constant | `NOTIFICATION_METHOD` |
| 18 | 0 | constant | `AtMentionedSchema` |
| 33 | 0 | export function | `useIdeAtMentioned` |
| 39 | 1 | method/function body | `useEffect` |

### `hooks/useIdeConnectionStatus.ts`

- Source: `restored-src/src/hooks/useIdeConnectionStatus.ts`
- Lines: 33
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 4 `IdeStatus`; line 11 `useIdeConnectionStatus`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `IdeStatus` |
| 6 | 0 | type | `IdeConnectionResult` |
| 11 | 0 | export function | `useIdeConnectionStatus` |

### `hooks/useIDEIntegration.tsx`

- Source: `restored-src/src/hooks/useIDEIntegration.tsx`
- Lines: 69
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 15 `useIDEIntegration`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `UseIDEIntegrationProps` |
| 15 | 0 | export function | `useIDEIntegration` |
| 28 | 3 | function constant | `addIde` |
| 33 | 4 | function constant | `autoConnectEnabled` |

### `hooks/useIdeLogging.ts`

- Source: `restored-src/src/hooks/useIdeLogging.ts`
- Lines: 41
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 18 `useIdeLogging`
- Internal dependencies: `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `LogEventSchema` |
| 18 | 0 | export function | `useIdeLogging` |
| 19 | 1 | method/function body | `useEffect` |

### `hooks/useIdeSelection.ts`

- Source: `restored-src/src/hooks/useIdeSelection.ts`
- Lines: 150
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 10 `SelectionPoint`; line 15 `SelectionData`; line 24 `IDESelection`; line 59 `useIdeSelection`
- Internal dependencies: `relative` (3), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `SelectionPoint` |
| 15 | 0 | export type | `SelectionData` |
| 24 | 0 | export type | `IDESelection` |
| 32 | 0 | constant | `SelectionChangedSchema` |
| 59 | 0 | export function | `useIdeSelection` |
| 66 | 1 | method/function body | `useEffect` |
| 91 | 2 | function constant | `selectionChangeHandler` |

### `hooks/useInboxPoller.ts`

- Source: `restored-src/src/hooks/useInboxPoller.ts`
- Lines: 969
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 126 `useInboxPoller`
- Internal dependencies: `relative` (27)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `AppState` |
| 64 | 1 | type | `TeammateMessage` |
| 81 | 0 | function | `getAgentNameToPoll` |
| 107 | 0 | constant | `INBOX_POLL_INTERVAL_MS` |
| 109 | 0 | type | `Props` |
| 115 | 1 | object function property | `onSubmitMessage` |
| 126 | 0 | export function | `useInboxPoller` |
| 200 | 2 | function constant | `markRead` |
| 294 | 6 | method/function body | `onUserInteraction` |
| 823 | 2 | function constant | `queueMessages` |
| 876 | 1 | method/function body | `useEffect` |
| 958 | 1 | method/function body | `useEffect` |

### `hooks/useInputBuffer.ts`

- Source: `restored-src/src/hooks/useInputBuffer.ts`
- Lines: 132
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 4 `BufferEntry`; line 11 `UseInputBufferProps`; line 16 `UseInputBufferResult`; line 27 `useInputBuffer`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `BufferEntry` |
| 11 | 0 | export type | `UseInputBufferProps` |
| 16 | 0 | export type | `UseInputBufferResult` |
| 22 | 1 | object function property | `undo` |
| 24 | 1 | object function property | `clearBuffer` |
| 27 | 0 | export function | `useInputBuffer` |

### `hooks/useIssueFlagBanner.ts`

- Source: `restored-src/src/hooks/useIssueFlagBanner.ts`
- Lines: 133
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 45 `isSessionContainerCompatible`; line 74 `hasFrictionSignal`; line 92 `useIssueFlagBanner`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `EXTERNAL_COMMAND_PATTERNS` |
| 27 | 0 | constant | `FRICTION_PATTERNS` |
| 45 | 0 | export function | `isSessionContainerCompatible` |
| 63 | 4 | function constant | `input` |
| 64 | 4 | function constant | `command` |
| 74 | 0 | export function | `hasFrictionSignal` |
| 89 | 0 | constant | `MIN_SUBMIT_COUNT` |
| 90 | 0 | constant | `COOLDOWN_MS` |
| 92 | 0 | export function | `useIssueFlagBanner` |

### `hooks/useLogMessages.ts`

- Source: `restored-src/src/hooks/useLogMessages.ts`
- Lines: 119
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 19 `useLogMessages`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `useLogMessages` |
| 34 | 1 | method/function body | `useEffect` |

### `hooks/useLspPluginRecommendation.tsx`

- Source: `restored-src/src/hooks/useLspPluginRecommendation.tsx`
- Lines: 193
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 30 `LspRecommendationState`; line 41 `useLspPluginRecommendation`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | constant | `TIMEOUT_THRESHOLD_MS` |
| 30 | 0 | export type | `LspRecommendationState` |
| 37 | 0 | type | `UseLspPluginRecommendationResult` |
| 39 | 1 | object function property | `handleResponse` |
| 41 | 0 | export function | `useLspPluginRecommendation` |
| 64 | 3 | method/function body | `tryResolve` |
| 182 | 0 | function | `_temp2` |
| 191 | 0 | function | `_temp` |

### `hooks/useMailboxBridge.ts`

- Source: `restored-src/src/hooks/useMailboxBridge.ts`
- Lines: 21
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 9 `useMailboxBridge`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `Props` |
| 6 | 1 | object function property | `onSubmitMessage` |
| 9 | 0 | export function | `useMailboxBridge` |
| 16 | 1 | method/function body | `useEffect` |

### `hooks/useMainLoopModel.ts`

- Source: `restored-src/src/hooks/useMainLoopModel.ts`
- Lines: 34
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 13 `useMainLoopModel`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `ModelName` |
| 13 | 0 | export function | `useMainLoopModel` |

### `hooks/useManagePlugins.ts`

- Source: `restored-src/src/hooks/useManagePlugins.ts`
- Lines: 304
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 37 `useManagePlugins`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 37 | 0 | export function | `useManagePlugins` |
| 269 | 1 | method/function body | `useEffect` |
| 293 | 1 | method/function body | `useEffect` |

### `hooks/useMemoryUsage.ts`

- Source: `restored-src/src/hooks/useMemoryUsage.ts`
- Lines: 39
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 4 `MemoryUsageStatus`; line 6 `MemoryUsageInfo`; line 18 `useMemoryUsage`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `MemoryUsageStatus` |
| 6 | 0 | export type | `MemoryUsageInfo` |
| 11 | 0 | constant | `HIGH_MEMORY_THRESHOLD` |
| 12 | 0 | constant | `CRITICAL_MEMORY_THRESHOLD` |
| 18 | 0 | export function | `useMemoryUsage` |
| 21 | 1 | method/function body | `useInterval` |

### `hooks/useMergedClients.ts`

- Source: `restored-src/src/hooks/useMergedClients.ts`
- Lines: 23
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 5 `mergeClients`; line 15 `useMergedClients`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `mergeClients` |
| 15 | 0 | export function | `useMergedClients` |

### `hooks/useMergedCommands.ts`

- Source: `restored-src/src/hooks/useMergedCommands.ts`
- Lines: 15
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 5 `useMergedCommands`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `useMergedCommands` |

### `hooks/useMergedTools.ts`

- Source: `restored-src/src/hooks/useMergedTools.ts`
- Lines: 44
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 20 `useMergedTools`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | export function | `useMergedTools` |

### `hooks/useMinDisplayTime.ts`

- Source: `restored-src/src/hooks/useMinDisplayTime.ts`
- Lines: 35
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 10 `useMinDisplayTime`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `useMinDisplayTime` |
| 14 | 1 | method/function body | `useEffect` |

### `hooks/useNotifyAfterTimeout.ts`

- Source: `restored-src/src/hooks/useNotifyAfterTimeout.ts`
- Lines: 65
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 9 `DEFAULT_INTERACTION_THRESHOLD_MS`; line 38 `useNotifyAfterTimeout`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export constant | `DEFAULT_INTERACTION_THRESHOLD_MS` |
| 11 | 0 | function | `getTimeSinceLastInteraction` |
| 15 | 0 | function | `hasRecentInteraction` |
| 19 | 0 | function | `shouldNotify` |
| 38 | 0 | export function | `useNotifyAfterTimeout` |
| 49 | 1 | method/function body | `useEffect` |
| 53 | 1 | method/function body | `useEffect` |

### `hooks/useOfficialMarketplaceNotification.tsx`

- Source: `restored-src/src/hooks/useOfficialMarketplaceNotification.tsx`
- Lines: 47
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 12 `useOfficialMarketplaceNotification`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `useOfficialMarketplaceNotification` |
| 15 | 0 | async function | `_temp` |

### `hooks/usePasteHandler.ts`

- Source: `restored-src/src/hooks/usePasteHandler.ts`
- Lines: 285
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 30 `usePasteHandler`
- Internal dependencies: `relative` (4), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `CLIPBOARD_CHECK_DEBOUNCE_MS` |
| 16 | 0 | constant | `PASTE_COMPLETION_TIMEOUT_MS` |
| 18 | 0 | type | `PasteHandlerProps` |
| 20 | 1 | object function property | `onInput` |
| 30 | 0 | export function | `usePasteHandler` |
| 35 | 1 | object function property | `wrappedOnInput` |
| 214 | 1 | function constant | `wrappedOnInput` |

### `hooks/usePluginRecommendationBase.tsx`

- Source: `restored-src/src/hooks/usePluginRecommendationBase.tsx`
- Lines: 104
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 24 `usePluginRecommendationBase`; line 80 `installPluginAndNotify`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `AddNotification` |
| 16 | 0 | type | `PluginData` |
| 24 | 0 | export function | `usePluginRecommendationBase` |
| 80 | 0 | export async function | `installPluginAndNotify` |

### `hooks/usePromptsFromClaudeInChrome.tsx`

- Source: `restored-src/src/hooks/usePromptsFromClaudeInChrome.tsx`
- Lines: 70
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 31 `usePromptsFromClaudeInChrome`
- Internal dependencies: `relative` (6), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `ClaudeInChromePromptNotificationSchema` |
| 31 | 0 | export function | `usePromptsFromClaudeInChrome` |
| 67 | 0 | function | `_temp` |
| 68 | 0 | function | `findChromeClient` |

### `hooks/usePromptSuggestion.ts`

- Source: `restored-src/src/hooks/usePromptSuggestion.ts`
- Lines: 177
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 15 `usePromptSuggestion`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 10 | 0 | type | `Props` |
| 15 | 0 | export function | `usePromptSuggestion` |
| 20 | 1 | object function property | `markAccepted` |
| 21 | 1 | object function property | `markShown` |

### `hooks/usePrStatus.ts`

- Source: `restored-src/src/hooks/usePrStatus.ts`
- Lines: 106
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 9 `PrStatusState`; line 35 `usePrStatus`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `POLL_INTERVAL_MS` |
| 6 | 0 | constant | `SLOW_GH_THRESHOLD_MS` |
| 7 | 0 | constant | `IDLE_STOP_MS` |
| 9 | 0 | export type | `PrStatusState` |
| 16 | 0 | constant | `INITIAL_STATE` |
| 35 | 0 | export function | `usePrStatus` |
| 41 | 1 | method/function body | `useEffect` |
| 49 | 2 | async function | `poll` |

### `hooks/useQueueProcessor.ts`

- Source: `restored-src/src/hooks/useQueueProcessor.ts`
- Lines: 68
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 28 `useQueueProcessor`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `UseQueueProcessorParams` |
| 11 | 1 | object function property | `executeQueuedInput` |
| 28 | 0 | export function | `useQueueProcessor` |
| 48 | 1 | method/function body | `useEffect` |

### `hooks/useRemoteSession.ts`

- Source: `restored-src/src/hooks/useRemoteSession.ts`
- Lines: 605
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 76 `useRemoteSession`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `RemotePermissionResponse` |
| 7 | 1 | type | `RemoteSessionConfig` |
| 30 | 1 | type | `StreamingToolUse` |
| 37 | 0 | constant | `RESPONSE_TIMEOUT_MS` |
| 41 | 0 | constant | `COMPACTION_TIMEOUT_MS` |
| 43 | 0 | type | `UseRemoteSessionProps` |
| 46 | 1 | object function property | `setIsLoading` |
| 57 | 0 | type | `UseRemoteSessionResult` |
| 63 | 1 | object function property | `cancelRequest` |
| 64 | 1 | object function property | `disconnect` |
| 76 | 0 | export function | `useRemoteSession` |
| 141 | 1 | method/function body | `useEffect` |

### `hooks/useReplBridge.tsx`

- Source: `restored-src/src/hooks/useReplBridge.tsx`
- Lines: 722
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 29 `BRIDGE_FAILURE_DISMISS_MS`; line 53 `useReplBridge`
- Internal dependencies: `relative` (28)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | export constant | `BRIDGE_FAILURE_DISMISS_MS` |
| 40 | 0 | constant | `MAX_CONSECUTIVE_INIT_FAILURES` |
| 53 | 0 | export function | `useReplBridge` |
| 54 | 1 | object function property | `sendBridgeResult` |
| 81 | 1 | interface/type method signature | `useAppState` |
| 84 | 1 | interface/type method signature | `useAppState` |
| 87 | 1 | interface/type method signature | `useAppState` |
| 90 | 1 | interface/type method signature | `useAppState` |
| 95 | 1 | method/function body | `useEffect` |
| 102 | 3 | function | `notifyBridgeFailed` |
| 133 | 3 | method/function body | `void` |
| 685 | 1 | method/function body | `useEffect` |

### `hooks/useScheduledTasks.ts`

- Source: `restored-src/src/hooks/useScheduledTasks.ts`
- Lines: 139
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 40 `useScheduledTasks`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `Props` |
| 40 | 0 | export function | `useScheduledTasks` |
| 53 | 1 | method/function body | `useEffect` |
| 71 | 2 | function constant | `enqueueForLead` |
| 91 | 3 | object function property | `onFireTask` |
| 116 | 3 | object function property | `isLoading` |
| 119 | 3 | object function property | `isKilled` |
| 129 | 0 | function | `formatCronFireTime` |

### `hooks/useSearchInput.ts`

- Source: `restored-src/src/hooks/useSearchInput.ts`
- Lines: 364
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 84 `useSearchInput`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `UseSearchInputOptions` |
| 19 | 1 | object function property | `onExit` |
| 35 | 0 | type | `UseSearchInputReturn` |
| 37 | 1 | object function property | `setQuery` |
| 39 | 1 | object function property | `handleKeyDown` |
| 42 | 0 | function | `isKillKey` |
| 52 | 0 | function | `isYankKey` |
| 63 | 0 | constant | `UNHANDLED_SPECIAL_KEYS` |
| 84 | 0 | export function | `useSearchInput` |
| 104 | 1 | function constant | `handleKeyDown` |

### `hooks/useSessionBackgrounding.ts`

- Source: `restored-src/src/hooks/useSessionBackgrounding.ts`
- Lines: 158
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 27 `useSessionBackgrounding`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `UseSessionBackgroundingProps` |
| 15 | 1 | object function property | `setMessages` |
| 16 | 1 | object function property | `setIsLoading` |
| 17 | 1 | object function property | `resetLoadingState` |
| 18 | 1 | object function property | `setAbortController` |
| 19 | 1 | object function property | `onBackgroundQuery` |
| 22 | 0 | type | `UseSessionBackgroundingResult` |
| 24 | 1 | object function property | `handleBackgroundSession` |
| 27 | 0 | export function | `useSessionBackgrounding` |
| 77 | 1 | method/function body | `useEffect` |

### `hooks/useSettings.ts`

- Source: `restored-src/src/hooks/useSettings.ts`
- Lines: 17
- Role: Inference: React hook or stateful UI integration for hooks.
- Public surface: line 7 `ReadonlySettings`; line 15 `useSettings`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `ReadonlySettings` |
| 15 | 0 | export function | `useSettings` |

### `hooks/useSettingsChange.ts`

- Source: `restored-src/src/hooks/useSettingsChange.ts`
- Lines: 25
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 7 `useSettingsChange`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `useSettingsChange` |

### `hooks/useSkillImprovementSurvey.ts`

- Source: `restored-src/src/hooks/useSkillImprovementSurvey.ts`
- Lines: 105
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 21 `useSkillImprovementSurvey`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 5 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 14 | 0 | type | `SkillImprovementSuggestion` |
| 19 | 0 | type | `SetMessages` |
| 21 | 0 | export function | `useSkillImprovementSurvey` |
| 24 | 1 | object function property | `handleSelect` |

### `hooks/useSkillsChange.ts`

- Source: `restored-src/src/hooks/useSkillsChange.ts`
- Lines: 62
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 24 `useSkillsChange`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function | `useSkillsChange` |

### `hooks/useSSHSession.ts`

- Source: `restored-src/src/hooks/useSSHSession.ts`
- Lines: 241
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 48 `useSSHSession`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | type | `UseSSHSessionResult` |
| 35 | 1 | object function property | `sendMessage` |
| 36 | 1 | object function property | `cancelRequest` |
| 37 | 1 | object function property | `disconnect` |
| 40 | 0 | type | `UseSSHSessionProps` |
| 43 | 1 | object function property | `setIsLoading` |
| 48 | 0 | export function | `useSSHSession` |
| 62 | 1 | method/function body | `useEffect` |
| 66 | 1 | method/function body | `useEffect` |
| 73 | 3 | object function property | `onMessage` |
| 91 | 3 | object function property | `onPermissionRequest` |
| 158 | 3 | object function property | `onConnected` |

### `hooks/useSwarmInitialization.ts`

- Source: `restored-src/src/hooks/useSwarmInitialization.ts`
- Lines: 81
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 30 `useSwarmInitialization`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `SetAppState` |
| 30 | 0 | export function | `useSwarmInitialization` |
| 35 | 1 | method/function body | `useEffect` |

### `hooks/useSwarmPermissionPoller.ts`

- Source: `restored-src/src/hooks/useSwarmPermissionPoller.ts`
- Lines: 330
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 58 `PermissionResponseCallback`; line 82 `registerPermissionCallback`; line 94 `unregisterPermissionCallback`; line 104 `hasPermissionCallback`; line 113 `clearAllPendingCallbacks`; line 124 `processMailboxPermissionResponse`; line 165 `SandboxPermissionResponseCallback`; line 179 `registerSandboxPermissionCallback`; line 191 `hasSandboxPermissionCallback`; line 201 `processSandboxPermissionResponse`; line 268 `useSwarmPermissionPoller`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 58 | 0 | export type | `PermissionResponseCallback` |
| 73 | 0 | type | `PendingCallbackRegistry` |
| 82 | 0 | export function | `registerPermissionCallback` |
| 94 | 0 | export function | `unregisterPermissionCallback` |
| 104 | 0 | export function | `hasPermissionCallback` |
| 113 | 0 | export function | `clearAllPendingCallbacks` |
| 124 | 0 | export function | `processMailboxPermissionResponse` |
| 165 | 0 | export type | `SandboxPermissionResponseCallback` |
| 179 | 0 | export function | `registerSandboxPermissionCallback` |
| 191 | 0 | export function | `hasSandboxPermissionCallback` |
| 201 | 0 | export function | `processSandboxPermissionResponse` |
| 268 | 0 | export function | `useSwarmPermissionPoller` |

### `hooks/useTaskListWatcher.ts`

- Source: `restored-src/src/hooks/useTaskListWatcher.ts`
- Lines: 221
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 34 `useTaskListWatcher`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 1 | type | `Task` |
| 14 | 0 | constant | `DEBOUNCE_MS` |
| 16 | 0 | type | `Props` |
| 24 | 1 | object function property | `onSubmitTask` |
| 34 | 0 | export function | `useTaskListWatcher` |
| 133 | 1 | method/function body | `useEffect` |
| 141 | 2 | function constant | `debouncedCheck` |
| 184 | 1 | method/function body | `useEffect` |
| 197 | 0 | function | `findAvailableTask` |
| 213 | 0 | function | `formatTaskAsPrompt` |

### `hooks/useTasksV2.ts`

- Source: `restored-src/src/hooks/useTasksV2.ts`
- Lines: 250
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 218 `useTasksV2`; line 236 `useTasksV2WithCollapseEffect`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `HIDE_DELAY_MS` |
| 17 | 0 | constant | `DEBOUNCE_MS` |
| 18 | 0 | constant | `FALLBACK_POLL_MS` |
| 29 | 0 | class | `TasksV2Store` |
| 201 | 0 | constant | `_store` |
| 202 | 0 | function | `getStore` |
| 208 | 0 | function constant | `NOOP` |
| 209 | 0 | function constant | `NOOP_SUBSCRIBE` |
| 210 | 0 | function constant | `NOOP_SNAPSHOT` |
| 218 | 0 | export function | `useTasksV2` |
| 236 | 0 | export function | `useTasksV2WithCollapseEffect` |
| 241 | 1 | method/function body | `useEffect` |

### `hooks/useTeammateViewAutoExit.ts`

- Source: `restored-src/src/hooks/useTeammateViewAutoExit.ts`
- Lines: 63
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 11 `useTeammateViewAutoExit`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `useTeammateViewAutoExit` |
| 25 | 1 | method/function body | `useEffect` |

### `hooks/useTeleportResume.tsx`

- Source: `restored-src/src/hooks/useTeleportResume.tsx`
- Lines: 84
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 9 `TeleportResumeError`; line 14 `TeleportSource`; line 15 `useTeleportResume`
- Internal dependencies: `relative` (2), `utils` (2), `bootstrap` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `TeleportResumeError` |
| 14 | 0 | export type | `TeleportSource` |
| 15 | 0 | export function | `useTeleportResume` |

### `hooks/useTerminalSize.ts`

- Source: `restored-src/src/hooks/useTerminalSize.ts`
- Lines: 15
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 7 `useTerminalSize`
- Internal dependencies: `ink` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `TerminalSize` |
| 7 | 0 | export function | `useTerminalSize` |

### `hooks/useTextInput.ts`

- Source: `restored-src/src/hooks/useTextInput.ts`
- Lines: 529
- Role: Inference: React hook or stateful UI integration for hooks.
- Public surface: line 38 `UseTextInputProps`; line 73 `useTextInput`
- Internal dependencies: `relative` (10), `components` (1), `context` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | type | `MaybeCursor` |
| 28 | 0 | type | `InputHandler` |
| 29 | 0 | type | `InputMapper` |
| 30 | 0 | function constant | `NOOP_HANDLER` |
| 31 | 0 | function | `mapInput` |
| 38 | 0 | export type | `UseTextInputProps` |
| 40 | 1 | object function property | `onChange` |
| 53 | 1 | object function property | `invert` |
| 54 | 1 | object function property | `themeText` |
| 67 | 1 | object function property | `onOffsetChange` |
| 73 | 0 | export function | `useTextInput` |
| 170 | 1 | function | `handleCtrlD` |

### `hooks/useTimeout.ts`

- Source: `restored-src/src/hooks/useTimeout.ts`
- Lines: 14
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 3 `useTimeout`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `useTimeout` |
| 6 | 1 | method/function body | `useEffect` |

### `hooks/useTurnDiffs.ts`

- Source: `restored-src/src/hooks/useTurnDiffs.ts`
- Lines: 213
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 7 `TurnFileDiff`; line 15 `TurnDiff`; line 100 `useTurnDiffs`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `TurnFileDiff` |
| 15 | 0 | export type | `TurnDiff` |
| 27 | 0 | type | `FileEditResult` |
| 29 | 0 | type | `TurnDiffCache` |
| 36 | 0 | function | `isFileEditResult` |
| 49 | 0 | function | `isFileWriteOutput` |
| 55 | 0 | function | `countHunkLines` |
| 70 | 0 | function | `getUserPromptPreview` |
| 79 | 0 | function | `computeTurnStats` |
| 100 | 0 | export function | `useTurnDiffs` |

### `hooks/useTypeahead.tsx`

- Source: `restored-src/src/hooks/useTypeahead.tsx`
- Lines: 1384
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 123 `extractSearchToken`; line 148 `formatReplacementValue`; line 178 `applyShellSuggestion`; line 237 `applyDirectorySuggestion`; line 261 `extractCompletionToken`; line 353 `useTypeahead`
- Internal dependencies: `relative` (24), `context` (1), `ink.js` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 37 | 0 | constant | `AT_TOKEN_HEAD_RE` |
| 38 | 0 | constant | `PATH_CHAR_HEAD_RE` |
| 39 | 0 | constant | `TOKEN_WITH_AT_RE` |
| 40 | 0 | constant | `TOKEN_WITHOUT_AT_RE` |
| 81 | 0 | type | `Props` |
| 108 | 0 | type | `UseTypeaheadResult` |
| 123 | 0 | export function | `extractSearchToken` |
| 148 | 0 | export function | `formatReplacementValue` |
| 178 | 0 | export function | `applyShellSuggestion` |
| 237 | 0 | export function | `applyDirectorySuggestion` |
| 261 | 0 | export function | `extractCompletionToken` |
| 353 | 0 | export function | `useTypeahead` |

### `hooks/useUpdateNotification.ts`

- Source: `restored-src/src/hooks/useUpdateNotification.ts`
- Lines: 34
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 4 `getSemverPart`; line 8 `shouldShowUpdateNotification`; line 16 `useUpdateNotification`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `getSemverPart` |
| 8 | 0 | export function | `shouldShowUpdateNotification` |
| 16 | 0 | export function | `useUpdateNotification` |

### `hooks/useVimInput.ts`

- Source: `restored-src/src/hooks/useVimInput.ts`
- Lines: 316
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 34 `useVimInput`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 1 | type | `OperatorContext` |
| 22 | 1 | type | `PersistentState` |
| 23 | 1 | type | `RecordedChange` |
| 24 | 1 | type | `VimState` |
| 28 | 0 | type | `UseVimInputProps` |
| 34 | 0 | export function | `useVimInput` |
| 82 | 1 | function | `createOperatorContext` |
| 89 | 3 | object function property | `setText` |
| 90 | 3 | object function property | `setOffset` |
| 91 | 3 | object function property | `enterInsert` |
| 109 | 1 | function | `replayLastChange` |
| 175 | 1 | function | `handleVimInput` |

### `hooks/useVirtualScroll.ts`

- Source: `restored-src/src/hooks/useVirtualScroll.ts`
- Lines: 721
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 61 `VirtualScrollResult`; line 142 `useVirtualScroll`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | constant | `DEFAULT_ESTIMATE` |
| 24 | 0 | constant | `OVERSCAN_ROWS` |
| 26 | 0 | constant | `COLD_START_COUNT` |
| 37 | 0 | constant | `SCROLL_QUANTUM` |
| 45 | 0 | constant | `PESSIMISTIC_HEIGHT` |
| 47 | 0 | constant | `MAX_MOUNTED_ITEMS` |
| 57 | 0 | constant | `SLIDE_STEP` |
| 59 | 0 | function constant | `NOOP_UNSUB` |
| 61 | 0 | export type | `VirtualScrollResult` |
| 72 | 1 | object function property | `measureRef` |
| 99 | 1 | object function property | `getItemTop` |
| 142 | 0 | export function | `useVirtualScroll` |

### `hooks/useVoice.ts`

- Source: `restored-src/src/hooks/useVoice.ts`
- Lines: 1144
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 121 `normalizeLanguageForSTT`; line 172 `FIRST_PRESS_FALLBACK_MS`; line 185 `computeLevel`; line 199 `useVoice`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | constant | `DEFAULT_STT_LANGUAGE` |
| 42 | 0 | constant | `LANGUAGE_NAME_TO_CODE` |
| 93 | 0 | constant | `SUPPORTED_LANGUAGE_CODES` |
| 121 | 0 | export function | `normalizeLanguageForSTT` |
| 140 | 0 | type | `VoiceModule` |
| 141 | 0 | constant | `voiceModule` |
| 143 | 0 | type | `VoiceState` |
| 145 | 0 | type | `UseVoiceOptions` |
| 152 | 0 | type | `UseVoiceReturn` |
| 172 | 0 | export constant | `FIRST_PRESS_FALLBACK_MS` |
| 185 | 0 | export function | `computeLevel` |
| 199 | 0 | export function | `useVoice` |

### `hooks/useVoiceEnabled.ts`

- Source: `restored-src/src/hooks/useVoiceEnabled.ts`
- Lines: 25
- Role: Inference: React component or UI helper for hooks.
- Public surface: line 19 `useVoiceEnabled`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `useVoiceEnabled` |

### `hooks/useVoiceIntegration.tsx`

- Source: `restored-src/src/hooks/useVoiceIntegration.tsx`
- Lines: 676
- Role: Inference: Ink/React UI surface for hooks.
- Public surface: line 118 `useVoiceIntegration`; line 373 `useVoiceKeybindingHandler`; line 673 `VoiceKeybindingHandler`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 39 | 0 | constant | `RAPID_KEY_GAP_MS` |
| 46 | 0 | constant | `MODIFIER_FIRST_PRESS_FALLBACK_MS` |
| 51 | 0 | constant | `HOLD_THRESHOLD` |
| 54 | 0 | constant | `WARMUP_THRESHOLD` |
| 87 | 0 | type | `InsertTextHandle` |
| 92 | 0 | type | `UseVoiceIntegrationArgs` |
| 97 | 0 | type | `InterimRange` |
| 101 | 0 | type | `StripOpts` |
| 110 | 0 | type | `UseVoiceIntegrationResult` |
| 118 | 0 | export function | `useVoiceIntegration` |
| 373 | 0 | export function | `useVoiceKeybindingHandler` |
| 673 | 0 | export function | `VoiceKeybindingHandler` |

### `ink/Ansi.tsx`

- Source: `restored-src/src/ink/Ansi.tsx`
- Lines: 291
- Role: Inference: Ink/React UI surface for ink.
- Public surface: line 32 `Ansi`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 12 | 0 | type | `SpanProps` |
| 32 | 0 | export constant | `Ansi` |
| 110 | 0 | type | `Span` |
| 118 | 0 | function | `parseToSpans` |
| 158 | 0 | function | `textStyleToSpanProps` |
| 174 | 0 | constant | `NAMED_COLOR_MAP` |
| 196 | 0 | function | `colorToString` |
| 212 | 0 | function | `propsEqual` |
| 215 | 0 | function | `hasAnyProps` |
| 218 | 0 | function | `hasAnyTextProps` |
| 223 | 0 | type | `BaseTextStyleProps` |

### `ink/bidi.ts`

- Source: `restored-src/src/ink/bidi.ts`
- Lines: 139
- Role: Inference: exports `reorderBidi` for ink.
- Public surface: line 53 `reorderBidi`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | type | `ClusteredChar` |
| 29 | 0 | function | `needsBidi` |
| 39 | 0 | function | `getBidi` |
| 53 | 0 | export function | `reorderBidi` |
| 107 | 0 | function | `reverseRange` |
| 117 | 0 | function | `reverseRangeNumbers` |
| 131 | 0 | function | `hasRTLCharacters` |

### `ink/clearTerminal.ts`

- Source: `restored-src/src/ink/clearTerminal.ts`
- Lines: 74
- Role: Inference: exports `getClearTerminalSequence`, `clearTerminal` for ink.
- Public surface: line 59 `getClearTerminalSequence`; line 74 `clearTerminal`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `CURSOR_HOME_WINDOWS` |
| 16 | 0 | function | `isWindowsTerminal` |
| 20 | 0 | function | `isMintty` |
| 32 | 0 | function | `isModernWindowsTerminal` |
| 59 | 0 | export function | `getClearTerminalSequence` |
| 74 | 0 | export constant | `clearTerminal` |

### `ink/colorize.ts`

- Source: `restored-src/src/ink/colorize.ts`
- Lines: 231
- Role: Inference: exports `CHALK_BOOSTED_FOR_XTERMJS`, `CHALK_CLAMPED_FOR_TMUX`, `ColorType`, `colorize` for ink.
- Public surface: line 61 `CHALK_BOOSTED_FOR_XTERMJS`; line 62 `CHALK_CLAMPED_FOR_TMUX`; line 64 `ColorType`; line 69 `colorize`; line 176 `applyTextStyles`; line 226 `applyColor`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | function | `boostChalkLevelForXtermJs` |
| 47 | 0 | function | `clampChalkLevelForTmux` |
| 61 | 0 | export constant | `CHALK_BOOSTED_FOR_XTERMJS` |
| 62 | 0 | export constant | `CHALK_CLAMPED_FOR_TMUX` |
| 64 | 0 | export type | `ColorType` |
| 66 | 0 | constant | `RGB_REGEX` |
| 67 | 0 | constant | `ANSI_REGEX` |
| 69 | 0 | export function constant | `colorize` |
| 176 | 0 | export function | `applyTextStyles` |
| 226 | 0 | export function | `applyColor` |

### `ink/components/AlternateScreen.tsx`

- Source: `restored-src/src/ink/components/AlternateScreen.tsx`
- Lines: 79
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 33 `AlternateScreen`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 33 | 0 | export function | `AlternateScreen` |

### `ink/components/App.tsx`

- Source: `restored-src/src/ink/components/App.tsx`
- Lines: 657
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 101 `default`; line 515 `handleMouseEvent`
- Internal dependencies: `relative` (24)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | constant | `SUPPORTS_SUSPEND` |
| 35 | 0 | constant | `STDIN_RESUME_GAP_MS` |
| 36 | 0 | type | `Props` |
| 92 | 0 | constant | `MULTI_CLICK_TIMEOUT_MS` |
| 93 | 0 | constant | `MULTI_CLICK_DISTANCE` |
| 94 | 0 | type | `State` |
| 101 | 0 | export default | `default` |
| 103 | 1 | method/function body | `getDerivedStateFromError` |
| 151 | 1 | method/function body | `isRawModeSupported` |
| 154 | 1 | method/function body | `render` |
| 444 | 0 | function | `processKeysInBatch` |
| 515 | 0 | export function | `handleMouseEvent` |

### `ink/components/AppContext.ts`

- Source: `restored-src/src/ink/components/AppContext.ts`
- Lines: 21
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 3 `Props`; line 21 `default`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `Props` |
| 14 | 0 | constant | `AppContext` |
| 15 | 1 | method/function body | `exit` |
| 21 | 0 | export default | `default` |

### `ink/components/Box.tsx`

- Source: `restored-src/src/ink/components/Box.tsx`
- Lines: 213
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 11 `Props`; line 213 `default`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `Props` |
| 51 | 0 | function | `Box` |
| 213 | 0 | export default | `default` |

### `ink/components/Button.tsx`

- Source: `restored-src/src/ink/components/Button.tsx`
- Lines: 191
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 15 `Props`; line 190 `default`; line 191 `ButtonState`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `ButtonState` |
| 15 | 0 | export type | `Props` |
| 20 | 1 | object function property | `onAction` |
| 37 | 1 | object function property | `children` |
| 39 | 0 | function | `Button` |
| 187 | 0 | function | `_temp` |
| 190 | 0 | export default | `default` |
| 191 | 0 | type re-export | `ButtonState` |

### `ink/components/ClockContext.tsx`

- Source: `restored-src/src/ink/components/ClockContext.tsx`
- Lines: 111
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 5 `Clock`; line 10 `createClock`; line 69 `ClockContext`; line 75 `ClockProvider`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `Clock` |
| 6 | 1 | object function property | `subscribe` |
| 7 | 1 | object function property | `now` |
| 8 | 1 | object function property | `setTickInterval` |
| 10 | 0 | export function | `createClock` |
| 18 | 1 | function | `tick` |
| 24 | 1 | function | `updateInterval` |
| 41 | 2 | method/function body | `subscribe` |
| 69 | 0 | export constant | `ClockContext` |
| 70 | 0 | constant | `BLURRED_TICK_INTERVAL_MS` |
| 75 | 0 | export function | `ClockProvider` |
| 109 | 0 | function | `_temp` |

### `ink/components/CursorDeclarationContext.ts`

- Source: `restored-src/src/ink/components/CursorDeclarationContext.ts`
- Lines: 32
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 4 `CursorDeclaration`; line 23 `CursorDeclarationSetter`; line 32 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `CursorDeclaration` |
| 23 | 0 | export type | `CursorDeclarationSetter` |
| 28 | 0 | constant | `CursorDeclarationContext` |
| 32 | 0 | export default | `default` |

### `ink/components/ErrorOverview.tsx`

- Source: `restored-src/src/ink/components/ErrorOverview.tsx`
- Lines: 108
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 28 `ErrorOverview`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | function constant | `cleanupPath` |
| 16 | 0 | function | `getStackUtils` |
| 25 | 0 | type | `Props` |
| 28 | 0 | export default function | `ErrorOverview` |

### `ink/components/Link.tsx`

- Source: `restored-src/src/ink/components/Link.tsx`
- Lines: 41
- Role: Inference: Ink/React UI surface for ink/components.
- Public surface: line 6 `Props`; line 11 `Link`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `Props` |
| 11 | 0 | export default function | `Link` |

### `ink/components/Newline.tsx`

- Source: `restored-src/src/ink/components/Newline.tsx`
- Lines: 38
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 3 `Props`; line 15 `Newline`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `Props` |
| 15 | 0 | export default function | `Newline` |

### `ink/components/NoSelect.tsx`

- Source: `restored-src/src/ink/components/NoSelect.tsx`
- Lines: 67
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 35 `NoSelect`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `Props` |
| 35 | 0 | export function | `NoSelect` |

### `ink/components/RawAnsi.tsx`

- Source: `restored-src/src/ink/components/RawAnsi.tsx`
- Lines: 56
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 28 `RawAnsi`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `Props` |
| 28 | 0 | export function | `RawAnsi` |

### `ink/components/ScrollBox.tsx`

- Source: `restored-src/src/ink/components/ScrollBox.tsx`
- Lines: 236
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 10 `ScrollBoxHandle`; line 63 `ScrollBoxProps`; line 236 `default`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `ScrollBoxHandle` |
| 11 | 1 | object function property | `scrollTo` |
| 12 | 1 | object function property | `scrollBy` |
| 20 | 1 | object function property | `scrollToElement` |
| 21 | 1 | object function property | `scrollToBottom` |
| 22 | 1 | object function property | `getScrollTop` |
| 23 | 1 | object function property | `getPendingDelta` |
| 24 | 1 | object function property | `getScrollHeight` |
| 31 | 1 | object function property | `getFreshScrollHeight` |
| 63 | 0 | export type | `ScrollBoxProps` |
| 82 | 0 | function | `ScrollBox` |
| 236 | 0 | export default | `default` |

### `ink/components/Spacer.tsx`

- Source: `restored-src/src/ink/components/Spacer.tsx`
- Lines: 19
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 9 `Spacer`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export default function | `Spacer` |

### `ink/components/StdinContext.ts`

- Source: `restored-src/src/ink/components/StdinContext.ts`
- Lines: 49
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 5 `Props`; line 49 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `Props` |
| 35 | 0 | constant | `StdinContext` |
| 39 | 1 | method/function body | `setRawMode` |
| 49 | 0 | export default | `default` |

### `ink/components/TerminalFocusContext.tsx`

- Source: `restored-src/src/ink/components/TerminalFocusContext.tsx`
- Lines: 51
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 4 `TerminalFocusState`; line 5 `TerminalFocusContextProps`; line 20 `TerminalFocusProvider`; line 51 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type re-export | `TerminalFocusState` |
| 5 | 0 | export type | `TerminalFocusContextProps` |
| 9 | 0 | constant | `TerminalFocusContext` |
| 20 | 0 | export function | `TerminalFocusProvider` |
| 51 | 0 | export default | `default` |

### `ink/components/TerminalSizeContext.tsx`

- Source: `restored-src/src/ink/components/TerminalSizeContext.tsx`
- Lines: 6
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 2 `TerminalSize`; line 6 `TerminalSizeContext`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export type | `TerminalSize` |
| 6 | 0 | export constant | `TerminalSizeContext` |

### `ink/components/Text.tsx`

- Source: `restored-src/src/ink/components/Text.tsx`
- Lines: 253
- Role: Inference: React component or UI helper for ink/components.
- Public surface: line 59 `Props`; line 114 `Text`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `BaseProps` |
| 49 | 0 | type | `WeightProps` |
| 59 | 0 | export type | `Props` |
| 60 | 0 | constant | `memoizedStylesForWrap` |
| 114 | 0 | export default function | `Text` |

### `ink/constants.ts`

- Source: `restored-src/src/ink/constants.ts`
- Lines: 2
- Role: Inference: exports `FRAME_INTERVAL_MS` for ink.
- Public surface: line 2 `FRAME_INTERVAL_MS`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export constant | `FRAME_INTERVAL_MS` |

### `ink/dom.ts`

- Source: `restored-src/src/ink/dom.ts`
- Lines: 484
- Role: Inference: exports `TextName`, `ElementNames`, `NodeNames`, `DOMElement` for ink.
- Public surface: line 18 `TextName`; line 19 `ElementNames`; line 28 `NodeNames`; line 31 `DOMElement`; line 93 `TextNode`; line 99 `DOMNode`; line 108 `DOMNodeAttribute`; line 110 `createNode`; line 134 `appendChildNode`; line 155 `insertBeforeNode`; line 204 `removeChildNode`; line 247 `setAttribute`; plus 8 more
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `TextName` |
| 19 | 0 | export type | `ElementNames` |
| 28 | 0 | export type | `NodeNames` |
| 31 | 0 | export type | `DOMElement` |
| 93 | 0 | export type | `TextNode` |
| 99 | 0 | export type | `DOMNode` |
| 108 | 0 | export type | `DOMNodeAttribute` |
| 110 | 0 | export function constant | `createNode` |
| 134 | 0 | export function constant | `appendChildNode` |
| 155 | 0 | export function constant | `insertBeforeNode` |
| 204 | 0 | export function constant | `removeChildNode` |
| 247 | 0 | export function constant | `setAttribute` |

### `ink/events/click-event.ts`

- Source: `restored-src/src/ink/events/click-event.ts`
- Lines: 38
- Role: Inference: exports `ClickEvent` for ink/events.
- Public surface: line 10 `ClickEvent`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export class | `ClickEvent` |
| 32 | 1 | method/function body | `constructor` |

### `ink/events/dispatcher.ts`

- Source: `restored-src/src/ink/events/dispatcher.ts`
- Lines: 233
- Role: Inference: exports `Dispatcher` for ink/events.
- Public surface: line 161 `Dispatcher`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `DispatchListener` |
| 15 | 1 | object function property | `handler` |
| 19 | 0 | function | `getHandler` |
| 46 | 0 | function | `collectListeners` |
| 87 | 0 | function | `processDispatchQueue` |
| 122 | 0 | function | `getEventPriority` |
| 142 | 0 | type | `DiscreteUpdates` |
| 161 | 0 | export class | `Dispatcher` |
| 171 | 1 | method/function body | `resolveEventPriority` |
| 185 | 1 | method/function body | `dispatch` |
| 207 | 1 | method/function body | `dispatchDiscrete` |
| 224 | 1 | method/function body | `dispatchContinuous` |

### `ink/events/emitter.ts`

- Source: `restored-src/src/ink/events/emitter.ts`
- Lines: 39
- Role: Inference: exports `EventEmitter` for ink/events.
- Public surface: line 6 `EventEmitter`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export class | `EventEmitter` |
| 7 | 1 | method/function body | `constructor` |
| 15 | 1 | method/function body | `emit` |

### `ink/events/event-handlers.ts`

- Source: `restored-src/src/ink/events/event-handlers.ts`
- Lines: 73
- Role: Inference: exports `EventHandlerProps`, `EVENT_HANDLER_PROPS` for ink/events.
- Public surface: line 21 `EventHandlerProps`; line 60 `EVENT_HANDLER_PROPS`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `KeyboardEventHandler` |
| 8 | 0 | type | `FocusEventHandler` |
| 9 | 0 | type | `PasteEventHandler` |
| 10 | 0 | type | `ResizeEventHandler` |
| 11 | 0 | type | `ClickEventHandler` |
| 12 | 0 | type | `HoverEventHandler` |
| 21 | 0 | export type | `EventHandlerProps` |
| 60 | 0 | export constant | `EVENT_HANDLER_PROPS` |

### `ink/events/event.ts`

- Source: `restored-src/src/ink/events/event.ts`
- Lines: 11
- Role: Inference: exports `Event` for ink/events.
- Public surface: line 1 `Event`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export class | `Event` |
| 4 | 1 | method/function body | `didStopImmediatePropagation` |
| 8 | 1 | method/function body | `stopImmediatePropagation` |

### `ink/events/focus-event.ts`

- Source: `restored-src/src/ink/events/focus-event.ts`
- Lines: 21
- Role: Inference: exports `FocusEvent` for ink/events.
- Public surface: line 11 `FocusEvent`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export class | `FocusEvent` |

### `ink/events/input-event.ts`

- Source: `restored-src/src/ink/events/input-event.ts`
- Lines: 205
- Role: Inference: exports `Key`, `InputEvent` for ink/events.
- Public surface: line 4 `Key`; line 192 `InputEvent`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `Key` |
| 27 | 0 | function | `parseKey` |
| 192 | 0 | export class | `InputEvent` |
| 197 | 1 | method/function body | `constructor` |

### `ink/events/keyboard-event.ts`

- Source: `restored-src/src/ink/events/keyboard-event.ts`
- Lines: 51
- Role: Inference: exports `KeyboardEvent` for ink/events.
- Public surface: line 12 `KeyboardEvent`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export class | `KeyboardEvent` |
| 20 | 1 | method/function body | `constructor` |
| 32 | 0 | function | `keyFromParsed` |

### `ink/events/terminal-event.ts`

- Source: `restored-src/src/ink/events/terminal-event.ts`
- Lines: 107
- Role: Inference: exports `TerminalEvent`, `EventTarget` for ink/events.
- Public surface: line 19 `TerminalEvent`; line 104 `EventTarget`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `EventPhase` |
| 5 | 0 | type | `TerminalEventInit` |
| 19 | 0 | export class | `TerminalEvent` |
| 31 | 1 | method/function body | `constructor` |
| 39 | 1 | get accessor | `target` |
| 43 | 1 | get accessor | `currentTarget` |
| 47 | 1 | get accessor | `eventPhase` |
| 51 | 1 | get accessor | `defaultPrevented` |
| 55 | 1 | method/function body | `stopPropagation` |
| 59 | 1 | method/function body | `stopImmediatePropagation` |
| 64 | 1 | method/function body | `preventDefault` |
| 104 | 0 | export type | `EventTarget` |

### `ink/events/terminal-focus-event.ts`

- Source: `restored-src/src/ink/events/terminal-focus-event.ts`
- Lines: 19
- Role: Inference: exports `TerminalFocusEventType`, `TerminalFocusEvent` for ink/events.
- Public surface: line 3 `TerminalFocusEventType`; line 12 `TerminalFocusEvent`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `TerminalFocusEventType` |
| 12 | 0 | export class | `TerminalFocusEvent` |
| 15 | 1 | method/function body | `constructor` |

### `ink/focus.ts`

- Source: `restored-src/src/ink/focus.ts`
- Lines: 181
- Role: Inference: exports `FocusManager`, `getRootNode`, `getFocusManager` for ink.
- Public surface: line 15 `FocusManager`; line 166 `getRootNode`; line 179 `getFocusManager`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `MAX_FOCUS_STACK` |
| 15 | 0 | export class | `FocusManager` |
| 22 | 1 | object function property | `dispatchFocusEvent` |
| 27 | 1 | method/function body | `focus` |
| 44 | 1 | method/function body | `blur` |
| 57 | 1 | method/function body | `handleNodeRemoved` |
| 84 | 1 | method/function body | `handleAutoFocus` |
| 134 | 0 | function | `collectTabbable` |
| 140 | 0 | function | `walkTree` |
| 153 | 0 | function | `isInTree` |
| 166 | 0 | export function | `getRootNode` |
| 179 | 0 | export function | `getFocusManager` |

### `ink/frame.ts`

- Source: `restored-src/src/ink/frame.ts`
- Lines: 124
- Role: Inference: exports `Frame`, `emptyFrame`, `FlickerReason`, `FrameEvent` for ink.
- Public surface: line 12 `Frame`; line 22 `emptyFrame`; line 36 `FlickerReason`; line 38 `FrameEvent`; line 73 `Patch`; line 94 `Diff`; line 105 `shouldClearScreen`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `CharPool` |
| 7 | 1 | type | `HyperlinkPool` |
| 8 | 1 | type | `Screen` |
| 9 | 1 | type | `StylePool` |
| 12 | 0 | export type | `Frame` |
| 22 | 0 | export function | `emptyFrame` |
| 36 | 0 | export type | `FlickerReason` |
| 38 | 0 | export type | `FrameEvent` |
| 73 | 0 | export type | `Patch` |
| 94 | 0 | export type | `Diff` |
| 105 | 0 | export function | `shouldClearScreen` |

### `ink/get-max-width.ts`

- Source: `restored-src/src/ink/get-max-width.ts`
- Lines: 27
- Role: Inference: internal implementation module for ink with detected anchors such as `getMaxWidth`.
- Public surface: line 27 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | function constant | `getMaxWidth` |
| 27 | 0 | export default | `default` |

### `ink/hit-test.ts`

- Source: `restored-src/src/ink/hit-test.ts`
- Lines: 130
- Role: Inference: exports `hitTest`, `dispatchClick`, `dispatchHover` for ink.
- Public surface: line 18 `hitTest`; line 49 `dispatchClick`; line 102 `dispatchHover`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `hitTest` |
| 49 | 0 | export function | `dispatchClick` |
| 102 | 0 | export function | `dispatchHover` |

### `ink/hooks/use-animation-frame.ts`

- Source: `restored-src/src/ink/hooks/use-animation-frame.ts`
- Lines: 57
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 30 `useAnimationFrame`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export function | `useAnimationFrame` |
| 39 | 1 | method/function body | `useEffect` |
| 44 | 2 | function constant | `onChange` |

### `ink/hooks/use-app.ts`

- Source: `restored-src/src/ink/hooks/use-app.ts`
- Lines: 8
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 8 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | function constant | `useApp` |
| 8 | 0 | export default | `default` |

### `ink/hooks/use-declared-cursor.ts`

- Source: `restored-src/src/ink/hooks/use-declared-cursor.ts`
- Lines: 73
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 25 `useDeclaredCursor`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | export function | `useDeclaredCursor` |
| 54 | 1 | method/function body | `useLayoutEffect` |
| 66 | 1 | method/function body | `useLayoutEffect` |

### `ink/hooks/use-input.ts`

- Source: `restored-src/src/ink/hooks/use-input.ts`
- Lines: 92
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 92 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Handler` |
| 8 | 0 | type | `Options` |
| 42 | 0 | function constant | `useInput` |
| 50 | 1 | method/function body | `useLayoutEffect` |
| 83 | 1 | method/function body | `useEffect` |
| 92 | 0 | export default | `default` |

### `ink/hooks/use-interval.ts`

- Source: `restored-src/src/ink/hooks/use-interval.ts`
- Lines: 67
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 13 `useAnimationTimer`; line 43 `useInterval`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `useAnimationTimer` |
| 17 | 1 | method/function body | `useEffect` |
| 22 | 2 | function constant | `onChange` |
| 43 | 0 | export function | `useInterval` |
| 52 | 1 | method/function body | `useEffect` |
| 57 | 2 | function constant | `onChange` |

### `ink/hooks/use-search-highlight.ts`

- Source: `restored-src/src/ink/hooks/use-search-highlight.ts`
- Lines: 53
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 18 `useSearchHighlight`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `useSearchHighlight` |
| 19 | 1 | object function property | `setQuery` |
| 24 | 1 | object function property | `scanElement` |
| 42 | 4 | object function property | `setQuery` |
| 43 | 4 | object function property | `scanElement` |
| 44 | 4 | object function property | `setPositions` |
| 48 | 3 | object function property | `setQuery` |
| 49 | 3 | object function property | `scanElement` |
| 50 | 3 | object function property | `setPositions` |

### `ink/hooks/use-selection.ts`

- Source: `restored-src/src/ink/hooks/use-selection.ts`
- Lines: 104
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 14 `useSelection`; line 97 `useHasSelection`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `FocusMove` |
| 6 | 1 | type | `SelectionState` |
| 14 | 0 | export function | `useSelection` |
| 15 | 1 | object function property | `copySelection` |
| 17 | 1 | object function property | `copySelectionNoClear` |
| 18 | 1 | object function property | `clearSelection` |
| 19 | 1 | object function property | `hasSelection` |
| 21 | 1 | object function property | `getState` |
| 23 | 1 | object function property | `subscribe` |
| 89 | 0 | function constant | `NO_SUBSCRIBE` |
| 90 | 0 | function constant | `ALWAYS_FALSE` |
| 97 | 0 | export function | `useHasSelection` |

### `ink/hooks/use-stdin.ts`

- Source: `restored-src/src/ink/hooks/use-stdin.ts`
- Lines: 8
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 8 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | function constant | `useStdin` |
| 8 | 0 | export default | `default` |

### `ink/hooks/use-tab-status.ts`

- Source: `restored-src/src/ink/hooks/use-tab-status.ts`
- Lines: 72
- Role: Inference: React component or UI helper for ink/hooks.
- Public surface: line 11 `TabStatusKind`; line 53 `useTabStatus`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `TabStatusKind` |
| 13 | 0 | function constant | `rgb` |
| 53 | 0 | export function | `useTabStatus` |
| 57 | 1 | method/function body | `useEffect` |

### `ink/hooks/use-terminal-focus.ts`

- Source: `restored-src/src/ink/hooks/use-terminal-focus.ts`
- Lines: 16
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 13 `useTerminalFocus`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `useTerminalFocus` |

### `ink/hooks/use-terminal-title.ts`

- Source: `restored-src/src/ink/hooks/use-terminal-title.ts`
- Lines: 31
- Role: Inference: React component or UI helper for ink/hooks.
- Public surface: line 17 `useTerminalTitle`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export function | `useTerminalTitle` |
| 20 | 1 | method/function body | `useEffect` |

### `ink/hooks/use-terminal-viewport.ts`

- Source: `restored-src/src/ink/hooks/use-terminal-viewport.ts`
- Lines: 96
- Role: Inference: Ink/React UI surface for ink/hooks.
- Public surface: line 29 `useTerminalViewport`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `ViewportEntry` |
| 29 | 0 | export function | `useTerminalViewport` |
| 46 | 1 | method/function body | `useLayoutEffect` |

### `ink/ink.tsx`

- Source: `restored-src/src/ink/ink.tsx`
- Lines: 1722
- Role: Inference: Ink/React UI surface for ink.
- Public surface: line 67 `Options`; line 76 `default`; line 1664 `drainStdin`
- Internal dependencies: `relative` (27), `utils` (2), `bootstrap` (1), `native-ts` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 45 | 0 | constant | `ALT_SCREEN_ANCHOR_CURSOR` |
| 50 | 0 | constant | `CURSOR_HOME_PATCH` |
| 54 | 0 | constant | `ERASE_THEN_HOME_PATCH` |
| 61 | 0 | function | `makeAltScreenParkPatch` |
| 67 | 0 | export type | `Options` |
| 76 | 0 | export default | `default` |
| 180 | 1 | method/function body | `constructor` |
| 347 | 1 | object function property | `resolveExitPromise` |
| 1387 | 0 | constant | `stdinWithRaw` |
| 1664 | 0 | export function | `drainStdin` |
| 1721 | 0 | constant | `CONSOLE_STDOUT_METHODS` |
| 1722 | 0 | constant | `CONSOLE_STDERR_METHODS` |

### `ink/instances.ts`

- Source: `restored-src/src/ink/instances.ts`
- Lines: 10
- Role: Inference: internal implementation module for ink with detected anchors such as `instances`.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `instances` |
| 10 | 0 | export default | `default` |

### `ink/layout/engine.ts`

- Source: `restored-src/src/ink/layout/engine.ts`
- Lines: 6
- Role: Inference: exports `createLayoutNode` for ink/layout.
- Public surface: line 4 `createLayoutNode`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `createLayoutNode` |

### `ink/layout/geometry.ts`

- Source: `restored-src/src/ink/layout/geometry.ts`
- Lines: 97
- Role: Inference: exports `Point`, `Size`, `Rectangle`, `Edges` for ink/layout.
- Public surface: line 1 `Point`; line 6 `Size`; line 11 `Rectangle`; line 14 `Edges`; line 22 `edges`; line 23 `edges`; line 24 `edges`; line 30 `edges`; line 41 `addEdges`; line 51 `ZERO_EDGES`; line 54 `resolveEdges`; line 63 `unionRect`; plus 3 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export type | `Point` |
| 6 | 0 | export type | `Size` |
| 11 | 0 | export type | `Rectangle` |
| 14 | 0 | export type | `Edges` |
| 22 | 0 | export function | `edges` |
| 23 | 0 | export function | `edges` |
| 24 | 0 | export function | `edges` |
| 30 | 0 | export function | `edges` |
| 41 | 0 | export function | `addEdges` |
| 51 | 0 | export constant | `ZERO_EDGES` |
| 54 | 0 | export function | `resolveEdges` |
| 63 | 0 | export function | `unionRect` |

### `ink/layout/node.ts`

- Source: `restored-src/src/ink/layout/node.ts`
- Lines: 152
- Role: Inference: exports `LayoutEdge`, `LayoutEdge`, `LayoutGutter`, `LayoutGutter` for ink/layout.
- Public surface: line 4 `LayoutEdge`; line 15 `LayoutEdge`; line 17 `LayoutGutter`; line 22 `LayoutGutter`; line 24 `LayoutDisplay`; line 28 `LayoutDisplay`; line 30 `LayoutFlexDirection`; line 36 `LayoutFlexDirection`; line 39 `LayoutAlign`; line 46 `LayoutAlign`; line 48 `LayoutJustify`; line 56 `LayoutJustify`; plus 10 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `LayoutEdge` |
| 22 | 0 | export type | `LayoutGutter` |
| 28 | 0 | export type | `LayoutDisplay` |
| 36 | 0 | export type | `LayoutFlexDirection` |
| 46 | 0 | export type | `LayoutAlign` |
| 56 | 0 | export type | `LayoutJustify` |
| 63 | 0 | export type | `LayoutWrap` |
| 69 | 0 | export type | `LayoutPositionType` |
| 77 | 0 | export type | `LayoutOverflow` |
| 80 | 0 | export type | `LayoutMeasureFunc` |
| 90 | 0 | export type | `LayoutMeasureMode` |
| 93 | 0 | export type | `LayoutNode` |

### `ink/layout/yoga.ts`

- Source: `restored-src/src/ink/layout/yoga.ts`
- Lines: 308
- Role: Inference: exports `YogaLayoutNode`, `createYogaLayoutNode` for ink/layout.
- Public surface: line 54 `YogaLayoutNode`; line 306 `createYogaLayoutNode`
- Internal dependencies: `native-ts` (1), `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 1 | type | `Node` |
| 16 | 1 | type | `LayoutAlign` |
| 18 | 1 | type | `LayoutEdge` |
| 19 | 1 | type | `LayoutFlexDirection` |
| 20 | 1 | type | `LayoutGutter` |
| 21 | 1 | type | `LayoutJustify` |
| 22 | 1 | type | `LayoutMeasureFunc` |
| 24 | 1 | type | `LayoutNode` |
| 33 | 0 | constant | `EDGE_MAP` |
| 45 | 0 | constant | `GUTTER_MAP` |
| 54 | 0 | export class | `YogaLayoutNode` |
| 306 | 0 | export function | `createYogaLayoutNode` |

### `ink/line-width-cache.ts`

- Source: `restored-src/src/ink/line-width-cache.ts`
- Lines: 24
- Role: Inference: exports `lineWidth` for ink.
- Public surface: line 10 `lineWidth`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `cache` |
| 8 | 0 | constant | `MAX_CACHE_SIZE` |
| 10 | 0 | export function | `lineWidth` |

### `ink/log-update.ts`

- Source: `restored-src/src/ink/log-update.ts`
- Lines: 773
- Role: Inference: exports `LogUpdate` for ink.
- Public surface: line 43 `LogUpdate`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | type | `State` |
| 35 | 0 | type | `Options` |
| 40 | 0 | constant | `CARRIAGE_RETURN` |
| 41 | 0 | constant | `NEWLINE` |
| 43 | 0 | export class | `LogUpdate` |
| 470 | 0 | function | `transitionHyperlink` |
| 482 | 0 | function | `transitionStyle` |
| 495 | 0 | function | `readLine` |
| 503 | 0 | function | `fullResetSequence_CAUSES_FLICKER` |
| 515 | 0 | function | `renderFrame` |
| 625 | 0 | type | `Delta` |
| 752 | 0 | class | `VirtualScreen` |

### `ink/measure-element.ts`

- Source: `restored-src/src/ink/measure-element.ts`
- Lines: 23
- Role: Inference: internal implementation module for ink with detected anchors such as `Output`.
- Public surface: line 23 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `Output` |
| 18 | 0 | function constant | `measureElement` |
| 23 | 0 | export default | `default` |

### `ink/measure-text.ts`

- Source: `restored-src/src/ink/measure-text.ts`
- Lines: 47
- Role: Inference: internal implementation module for ink with detected anchors such as `Output`.
- Public surface: line 47 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `Output` |
| 11 | 0 | function | `measureText` |
| 47 | 0 | export default | `default` |

### `ink/node-cache.ts`

- Source: `restored-src/src/ink/node-cache.ts`
- Lines: 54
- Role: Inference: exports `CachedLayout`, `nodeCache`, `pendingClears`, `addPendingClear` for ink.
- Public surface: line 10 `CachedLayout`; line 18 `nodeCache`; line 21 `pendingClears`; line 34 `addPendingClear`; line 50 `consumeAbsoluteRemovedFlag`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `CachedLayout` |
| 18 | 0 | export constant | `nodeCache` |
| 21 | 0 | export constant | `pendingClears` |
| 32 | 0 | constant | `absoluteNodeRemoved` |
| 34 | 0 | export function | `addPendingClear` |
| 50 | 0 | export function | `consumeAbsoluteRemovedFlag` |

### `ink/optimizer.ts`

- Source: `restored-src/src/ink/optimizer.ts`
- Lines: 93
- Role: Inference: exports `optimize` for ink.
- Public surface: line 16 `optimize`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `optimize` |

### `ink/output.ts`

- Source: `restored-src/src/ink/output.ts`
- Lines: 797
- Role: Inference: exports `Operation`, `Clip` for ink.
- Public surface: line 62 `Operation`; line 91 `Clip`; line 170 `default`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | type | `ClusteredChar` |
| 51 | 0 | type | `Options` |
| 62 | 0 | export type | `Operation` |
| 71 | 0 | type | `WriteOperation` |
| 86 | 0 | type | `ClipOperation` |
| 91 | 0 | export type | `Clip` |
| 132 | 0 | type | `UnclipOperation` |
| 136 | 0 | type | `BlitOperation` |
| 145 | 0 | type | `ShiftOperation` |
| 152 | 0 | type | `ClearOperation` |
| 165 | 0 | type | `NoSelectOperation` |
| 170 | 0 | export default | `default` |

### `ink/parse-keypress.ts`

- Source: `restored-src/src/ink/parse-keypress.ts`
- Lines: 801
- Role: Inference: exports `DECRPM_STATUS`, `TerminalResponse`, `KeyParseState`, `INITIAL_STATE` for ink.
- Public surface: line 84 `DECRPM_STATUS`; line 96 `TerminalResponse`; line 182 `KeyParseState`; line 190 `INITIAL_STATE`; line 213 `parseMultipleKeypresses`; line 408 `nonAlphanumericKeys`; line 543 `ParsedKey`; line 561 `ParsedResponse`; line 571 `ParsedMouse`; line 587 `ParsedInput`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `META_KEY_CODE_RE` |
| 15 | 0 | constant | `FN_KEY_RE` |
| 84 | 0 | export constant | `DECRPM_STATUS` |
| 96 | 0 | export type | `TerminalResponse` |
| 182 | 0 | export type | `KeyParseState` |
| 190 | 0 | export constant | `INITIAL_STATE` |
| 213 | 0 | export function | `parseMultipleKeypresses` |
| 408 | 0 | export constant | `nonAlphanumericKeys` |
| 543 | 0 | export type | `ParsedKey` |
| 561 | 0 | export type | `ParsedResponse` |
| 571 | 0 | export type | `ParsedMouse` |
| 587 | 0 | export type | `ParsedInput` |

### `ink/reconciler.ts`

- Source: `restored-src/src/ink/reconciler.ts`
- Lines: 512
- Role: Inference: exports `getOwnerChain`, `isDebugRepaintsEnabled`, `dispatcher`, `recordYogaMs` for ink.
- Public surface: line 158 `getOwnerChain`; line 180 `isDebugRepaintsEnabled`; line 187 `dispatcher`; line 205 `recordYogaMs`; line 208 `getLastYogaMs`; line 211 `markCommitStart`; line 214 `getLastCommitMs`; line 217 `resetProfileCounters`; line 512 `default`
- Internal dependencies: `relative` (8), `native-ts` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 60 | 0 | type | `AnyObject` |
| 108 | 0 | type | `Props` |
| 110 | 0 | type | `HostContext` |
| 158 | 0 | export function | `getOwnerChain` |
| 180 | 0 | export function | `isDebugRepaintsEnabled` |
| 187 | 0 | export constant | `dispatcher` |
| 205 | 0 | export function | `recordYogaMs` |
| 208 | 0 | export function | `getLastYogaMs` |
| 211 | 0 | export function | `markCommitStart` |
| 214 | 0 | export function | `getLastCommitMs` |
| 217 | 0 | export function | `resetProfileCounters` |
| 512 | 0 | export default | `default` |

### `ink/render-border.ts`

- Source: `restored-src/src/ink/render-border.ts`
- Lines: 231
- Role: Inference: exports `BorderTextOptions`, `CUSTOM_BORDER_STYLES`, `BorderStyle` for ink.
- Public surface: line 9 `BorderTextOptions`; line 16 `CUSTOM_BORDER_STYLES`; line 30 `BorderStyle`; line 231 `default`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `BorderTextOptions` |
| 16 | 0 | export constant | `CUSTOM_BORDER_STYLES` |
| 30 | 0 | export type | `BorderStyle` |
| 35 | 0 | function | `embedTextInBorder` |
| 70 | 0 | function | `styleBorderLine` |
| 82 | 0 | function constant | `renderBorder` |
| 167 | 2 | function constant | `leftBorder` |
| 175 | 2 | function constant | `rightBorder` |
| 231 | 0 | export default | `default` |

### `ink/render-node-to-output.ts`

- Source: `restored-src/src/ink/render-node-to-output.ts`
- Lines: 1462
- Role: Inference: exports `resetLayoutShifted`, `didLayoutShift`, `ScrollHint`, `resetScrollHint` for ink.
- Public surface: line 36 `resetLayoutShifted`; line 40 `didLayoutShift`; line 49 `ScrollHint`; line 60 `resetScrollHint`; line 66 `getScrollHint`; line 77 `resetScrollDrainNode`; line 81 `getScrollDrainNode`; line 93 `FollowScroll`; line 100 `consumeFollowScroll`; line 1460 `applyStylesToWrappedText`; line 1460 `buildCharToSegmentMap`; line 1462 `default`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | function | `isXtermJsHost` |
| 34 | 0 | constant | `layoutShifted` |
| 36 | 0 | export function | `resetLayoutShifted` |
| 40 | 0 | export function | `didLayoutShift` |
| 49 | 0 | export type | `ScrollHint` |
| 60 | 0 | export function | `resetScrollHint` |
| 66 | 0 | export function | `getScrollHint` |
| 77 | 0 | export function | `resetScrollDrainNode` |
| 81 | 0 | export function | `getScrollDrainNode` |
| 93 | 0 | export type | `FollowScroll` |
| 100 | 0 | export function | `consumeFollowScroll` |
| 1462 | 0 | export default | `default` |

### `ink/render-to-screen.ts`

- Source: `restored-src/src/ink/render-to-screen.ts`
- Lines: 231
- Role: Inference: React component or UI helper for ink.
- Public surface: line 26 `MatchPosition`; line 59 `renderToScreen`; line 149 `scanPositions`; line 212 `applyPositionedHighlight`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 1 | type | `Screen` |
| 26 | 0 | export type | `MatchPosition` |
| 45 | 0 | constant | `timing` |
| 46 | 0 | constant | `LOG_EVERY` |
| 59 | 0 | export function | `renderToScreen` |
| 149 | 0 | export function | `scanPositions` |
| 212 | 0 | export function | `applyPositionedHighlight` |
| 223 | 1 | function constant | `transform` |

### `ink/renderer.ts`

- Source: `restored-src/src/ink/renderer.ts`
- Lines: 178
- Role: Inference: exports `RenderOptions`, `Renderer`, `createRenderer` for ink.
- Public surface: line 15 `RenderOptions`; line 29 `Renderer`; line 31 `createRenderer`
- Internal dependencies: `relative` (6), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `RenderOptions` |
| 29 | 0 | export type | `Renderer` |
| 31 | 0 | export default function | `createRenderer` |

### `ink/root.ts`

- Source: `restored-src/src/ink/root.ts`
- Lines: 184
- Role: Inference: Ink/React UI surface for ink.
- Public surface: line 8 `RenderOptions`; line 46 `Instance`; line 67 `Root`; line 76 `renderSync`; line 123 `default`; line 129 `createRoot`
- Internal dependencies: `relative` (3), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `RenderOptions` |
| 46 | 0 | export type | `Instance` |
| 59 | 1 | object function property | `cleanup` |
| 67 | 0 | export type | `Root` |
| 68 | 1 | object function property | `render` |
| 69 | 1 | object function property | `unmount` |
| 76 | 0 | export function constant | `renderSync` |
| 107 | 0 | async function constant | `wrappedRender` |
| 123 | 0 | export default | `default` |
| 129 | 0 | export async function | `createRoot` |
| 159 | 0 | function constant | `getOptions` |
| 172 | 0 | function constant | `getInstance` |

### `ink/screen.ts`

- Source: `restored-src/src/ink/screen.ts`
- Lines: 1486
- Role: Inference: exports `CharPool`, `HyperlinkPool`, `StylePool`, `Hyperlink` for ink.
- Public surface: line 21 `CharPool`; line 57 `HyperlinkPool`; line 112 `StylePool`; line 302 `Hyperlink`; line 308 `Cell`; line 366 `Screen`; line 424 `isEmptyCellAt`; line 432 `isCellEmpty`; line 451 `createScreen`; line 501 `resetScreen`; line 554 `migrateScreenPools`; line 593 `cellAt`; plus 14 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export class | `CharPool` |
| 57 | 0 | export class | `HyperlinkPool` |
| 112 | 0 | export class | `StylePool` |
| 302 | 0 | export type | `Hyperlink` |
| 308 | 0 | export type | `Cell` |
| 366 | 0 | export type | `Screen` |
| 424 | 0 | export function | `isEmptyCellAt` |
| 432 | 0 | export function | `isCellEmpty` |
| 451 | 0 | export function | `createScreen` |
| 501 | 0 | export function | `resetScreen` |
| 554 | 0 | export function | `migrateScreenPools` |
| 593 | 0 | export function | `cellAt` |

### `ink/searchHighlight.ts`

- Source: `restored-src/src/ink/searchHighlight.ts`
- Lines: 93
- Role: Inference: exports `applySearchHighlight` for ink.
- Public surface: line 27 `applySearchHighlight`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `Screen` |
| 5 | 1 | type | `StylePool` |
| 27 | 0 | export function | `applySearchHighlight` |

### `ink/selection.ts`

- Source: `restored-src/src/ink/selection.ts`
- Lines: 917
- Role: Inference: exports `SelectionState`, `createSelectionState`, `startSelection`, `updateSelection` for ink.
- Public surface: line 19 `SelectionState`; line 65 `createSelectionState`; line 79 `startSelection`; line 100 `updateSelection`; line 116 `finishSelection`; line 122 `clearSelection`; line 240 `selectWordAt`; line 272 `findPlainTextUrlAt`; line 368 `selectLineAt`; line 389 `extendSelection`; line 425 `FocusMove`; line 442 `moveFocus`; plus 9 more
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export type | `SelectionState` |
| 65 | 0 | export function | `createSelectionState` |
| 79 | 0 | export function | `startSelection` |
| 100 | 0 | export function | `updateSelection` |
| 116 | 0 | export function | `finishSelection` |
| 122 | 0 | export function | `clearSelection` |
| 240 | 0 | export function | `selectWordAt` |
| 272 | 0 | export function | `findPlainTextUrlAt` |
| 368 | 0 | export function | `selectLineAt` |
| 389 | 0 | export function | `extendSelection` |
| 425 | 0 | export type | `FocusMove` |
| 442 | 0 | export function | `moveFocus` |

### `ink/squash-text-nodes.ts`

- Source: `restored-src/src/ink/squash-text-nodes.ts`
- Lines: 92
- Role: Inference: exports `StyledSegment`, `squashTextNodesToSegments` for ink.
- Public surface: line 8 `StyledSegment`; line 18 `squashTextNodesToSegments`; line 92 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `StyledSegment` |
| 18 | 0 | export function | `squashTextNodesToSegments` |
| 69 | 0 | function | `squashTextNodes` |
| 92 | 0 | export default | `default` |

### `ink/stringWidth.ts`

- Source: `restored-src/src/ink/stringWidth.ts`
- Lines: 222
- Role: Inference: exports `stringWidth` for ink.
- Public surface: line 220 `stringWidth`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `EMOJI_REGEX` |
| 20 | 0 | function | `stringWidthJavaScript` |
| 92 | 0 | function | `needsSegmentation` |
| 106 | 0 | function | `getEmojiWidth` |
| 129 | 0 | function | `isZeroWidth` |
| 213 | 0 | constant | `bunStringWidth` |
| 218 | 0 | constant | `BUN_STRING_WIDTH_OPTS` |
| 220 | 0 | export constant | `stringWidth` |

### `ink/styles.ts`

- Source: `restored-src/src/ink/styles.ts`
- Lines: 771
- Role: Inference: exports `RGBColor`, `HexColor`, `Ansi256Color`, `AnsiColor` for ink.
- Public surface: line 15 `RGBColor`; line 16 `HexColor`; line 17 `Ansi256Color`; line 18 `AnsiColor`; line 37 `Color`; line 44 `TextStyles`; line 55 `Styles`; line 771 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `RGBColor` |
| 16 | 0 | export type | `HexColor` |
| 17 | 0 | export type | `Ansi256Color` |
| 18 | 0 | export type | `AnsiColor` |
| 37 | 0 | export type | `Color` |
| 44 | 0 | export type | `TextStyles` |
| 55 | 0 | export type | `Styles` |
| 406 | 0 | function constant | `applyPositionStyles` |
| 420 | 0 | function | `applyPositionEdge` |
| 434 | 0 | function constant | `applyOverflowStyles` |
| 454 | 0 | function constant | `applyMarginStyles` |
| 771 | 0 | export default | `default` |

### `ink/supports-hyperlinks.ts`

- Source: `restored-src/src/ink/supports-hyperlinks.ts`
- Lines: 57
- Role: Inference: exports `ADDITIONAL_HYPERLINK_TERMINALS`, `supportsHyperlinks` for ink.
- Public surface: line 5 `ADDITIONAL_HYPERLINK_TERMINALS`; line 26 `supportsHyperlinks`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export constant | `ADDITIONAL_HYPERLINK_TERMINALS` |
| 14 | 0 | type | `EnvLike` |
| 16 | 0 | type | `SupportsHyperlinksOptions` |
| 26 | 0 | export function | `supportsHyperlinks` |

### `ink/tabstops.ts`

- Source: `restored-src/src/ink/tabstops.ts`
- Lines: 46
- Role: Inference: exports `expandTabs` for ink.
- Public surface: line 9 `expandTabs`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `DEFAULT_TAB_INTERVAL` |
| 9 | 0 | export function | `expandTabs` |

### `ink/terminal-focus-state.ts`

- Source: `restored-src/src/ink/terminal-focus-state.ts`
- Lines: 47
- Role: Inference: exports `TerminalFocusState`, `setTerminalFocused`, `getTerminalFocused`, `getTerminalFocusState` for ink.
- Public surface: line 6 `TerminalFocusState`; line 12 `setTerminalFocused`; line 26 `getTerminalFocused`; line 30 `getTerminalFocusState`; line 35 `subscribeTerminalFocus`; line 42 `resetTerminalFocusState`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `TerminalFocusState` |
| 8 | 0 | constant | `focusState` |
| 9 | 0 | constant | `resolvers` |
| 10 | 0 | constant | `subscribers` |
| 12 | 0 | export function | `setTerminalFocused` |
| 26 | 0 | export function | `getTerminalFocused` |
| 30 | 0 | export function | `getTerminalFocusState` |
| 35 | 0 | export function | `subscribeTerminalFocus` |
| 42 | 0 | export function | `resetTerminalFocusState` |

### `ink/terminal-querier.ts`

- Source: `restored-src/src/ink/terminal-querier.ts`
- Lines: 212
- Role: Inference: exports `TerminalQuery`, `decrqm`, `da1`, `da2` for ink.
- Public surface: line 30 `TerminalQuery`; line 49 `decrqm`; line 59 `da1`; line 67 `da2`; line 76 `kittyKeyboard`; line 87 `cursorPosition`; line 96 `oscColor`; line 108 `xtversion`; line 128 `TerminalQuerier`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export type | `TerminalQuery` |
| 37 | 0 | type | `DecrpmResponse` |
| 38 | 0 | type | `Da1Response` |
| 39 | 0 | type | `Da2Response` |
| 49 | 0 | export function | `decrqm` |
| 59 | 0 | export function | `da1` |
| 67 | 0 | export function | `da2` |
| 76 | 0 | export function | `kittyKeyboard` |
| 87 | 0 | export function | `cursorPosition` |
| 96 | 0 | export function | `oscColor` |
| 108 | 0 | export function | `xtversion` |
| 128 | 0 | export class | `TerminalQuerier` |

### `ink/terminal.ts`

- Source: `restored-src/src/ink/terminal.ts`
- Lines: 248
- Role: Inference: exports `Progress`, `isProgressReportingAvailable`, `isSynchronizedOutputSupported`, `setXtversionName` for ink.
- Public surface: line 11 `Progress`; line 25 `isProgressReportingAvailable`; line 70 `isSynchronizedOutputSupported`; line 134 `setXtversionName`; line 143 `isXtermJs`; line 167 `supportsExtendedKeys`; line 177 `hasCursorUpViewportYankBug`; line 183 `SYNC_OUTPUT_SUPPORTED`; line 185 `Terminal`; line 190 `writeDiffToTerminal`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `Progress` |
| 25 | 0 | export function | `isProgressReportingAvailable` |
| 70 | 0 | export function | `isSynchronizedOutputSupported` |
| 134 | 0 | export function | `setXtversionName` |
| 143 | 0 | export function | `isXtermJs` |
| 156 | 0 | constant | `EXTENDED_KEYS_TERMINALS` |
| 167 | 0 | export function | `supportsExtendedKeys` |
| 177 | 0 | export function | `hasCursorUpViewportYankBug` |
| 183 | 0 | export constant | `SYNC_OUTPUT_SUPPORTED` |
| 185 | 0 | export type | `Terminal` |
| 190 | 0 | export function | `writeDiffToTerminal` |

### `ink/termio.ts`

- Source: `restored-src/src/ink/termio.ts`
- Lines: 42
- Role: Inference: exports `Parser`, `Action`, `Color`, `CursorAction` for ink.
- Public surface: line 24 `Parser`; line 26 `Action`; line 26 `Color`; line 26 `CursorAction`; line 26 `CursorDirection`; line 26 `EraseAction`; line 26 `Grapheme`; line 26 `LinkAction`; line 26 `ModeAction`; line 26 `NamedColor`; line 26 `ScrollAction`; line 26 `TextSegment`; plus 6 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | re-export | `Parser` |
| 42 | 0 | re-export | `colorsEqual` |

### `ink/termio/ansi.ts`

- Source: `restored-src/src/ink/termio/ansi.ts`
- Lines: 75
- Role: Inference: exports `C0`, `ESC`, `BEL`, `SEP` for ink/termio.
- Public surface: line 10 `C0`; line 47 `ESC`; line 48 `BEL`; line 49 `SEP`; line 54 `ESC_TYPE`; line 65 `isC0`; line 73 `isEscFinal`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export constant | `C0` |
| 47 | 0 | export constant | `ESC` |
| 48 | 0 | export constant | `BEL` |
| 49 | 0 | export constant | `SEP` |
| 54 | 0 | export constant | `ESC_TYPE` |
| 65 | 0 | export function | `isC0` |
| 73 | 0 | export function | `isEscFinal` |

### `ink/termio/csi.ts`

- Source: `restored-src/src/ink/termio/csi.ts`
- Lines: 319
- Role: Inference: exports `CSI_PREFIX`, `CSI_RANGE`, `isCSIParam`, `isCSIIntermediate` for ink/termio.
- Public surface: line 9 `CSI_PREFIX`; line 14 `CSI_RANGE`; line 24 `isCSIParam`; line 29 `isCSIIntermediate`; line 36 `isCSIFinal`; line 45 `csi`; line 56 `CSI`; line 104 `ERASE_DISPLAY`; line 109 `ERASE_LINE_REGION`; line 114 `CursorStyle`; line 116 `CURSOR_STYLES`; line 129 `cursorUp`; plus 32 more
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export constant | `CSI_PREFIX` |
| 14 | 0 | export constant | `CSI_RANGE` |
| 24 | 0 | export function | `isCSIParam` |
| 29 | 0 | export function | `isCSIIntermediate` |
| 36 | 0 | export function | `isCSIFinal` |
| 45 | 0 | export function | `csi` |
| 56 | 0 | export constant | `CSI` |
| 104 | 0 | export constant | `ERASE_DISPLAY` |
| 109 | 0 | export constant | `ERASE_LINE_REGION` |
| 114 | 0 | export type | `CursorStyle` |
| 116 | 0 | export constant | `CURSOR_STYLES` |
| 129 | 0 | export function | `cursorUp` |

### `ink/termio/dec.ts`

- Source: `restored-src/src/ink/termio/dec.ts`
- Lines: 60
- Role: Inference: exports `DEC`, `decset`, `decreset`, `BSU` for ink/termio.
- Public surface: line 13 `DEC`; line 27 `decset`; line 32 `decreset`; line 37 `BSU`; line 38 `ESU`; line 39 `EBP`; line 40 `DBP`; line 41 `EFE`; line 42 `DFE`; line 43 `SHOW_CURSOR`; line 44 `HIDE_CURSOR`; line 45 `ENTER_ALT_SCREEN`; plus 3 more
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export constant | `DEC` |
| 27 | 0 | export function | `decset` |
| 32 | 0 | export function | `decreset` |
| 37 | 0 | export constant | `BSU` |
| 38 | 0 | export constant | `ESU` |
| 39 | 0 | export constant | `EBP` |
| 40 | 0 | export constant | `DBP` |
| 41 | 0 | export constant | `EFE` |
| 42 | 0 | export constant | `DFE` |
| 43 | 0 | export constant | `SHOW_CURSOR` |
| 44 | 0 | export constant | `HIDE_CURSOR` |
| 45 | 0 | export constant | `ENTER_ALT_SCREEN` |

### `ink/termio/esc.ts`

- Source: `restored-src/src/ink/termio/esc.ts`
- Lines: 67
- Role: Inference: exports `parseEsc` for ink/termio.
- Public surface: line 14 `parseEsc`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export function | `parseEsc` |

### `ink/termio/osc.ts`

- Source: `restored-src/src/ink/termio/osc.ts`
- Lines: 493
- Role: Inference: exports `OSC_PREFIX`, `ST`, `osc`, `wrapForMultiplexer` for ink/termio.
- Public surface: line 11 `OSC_PREFIX`; line 14 `ST`; line 18 `osc`; line 35 `wrapForMultiplexer`; line 62 `ClipboardPath`; line 64 `getClipboardPath`; line 90 `tmuxLoadBuffer`; line 138 `setClipboard`; line 222 `_resetLinuxCopyCache`; line 229 `OSC`; line 256 `parseOSC`; line 317 `parseOscColor`; plus 9 more
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export constant | `OSC_PREFIX` |
| 14 | 0 | export constant | `ST` |
| 18 | 0 | export function | `osc` |
| 35 | 0 | export function | `wrapForMultiplexer` |
| 62 | 0 | export type | `ClipboardPath` |
| 64 | 0 | export function | `getClipboardPath` |
| 90 | 0 | export async function | `tmuxLoadBuffer` |
| 138 | 0 | export async function | `setClipboard` |
| 222 | 0 | export function | `_resetLinuxCopyCache` |
| 229 | 0 | export constant | `OSC` |
| 256 | 0 | export function | `parseOSC` |
| 317 | 0 | export function | `parseOscColor` |

### `ink/termio/parser.ts`

- Source: `restored-src/src/ink/termio/parser.ts`
- Lines: 394
- Role: Inference: exports `Parser` for ink/termio.
- Public surface: line 272 `Parser`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | function | `isEmoji` |
| 39 | 0 | function | `isEastAsianWide` |
| 54 | 0 | function | `hasMultipleCodepoints` |
| 63 | 0 | function | `graphemeWidth` |
| 81 | 0 | function | `parseCSIParams` |
| 87 | 0 | function | `parseCSI` |
| 245 | 0 | function | `identifySequence` |
| 272 | 0 | export class | `Parser` |
| 279 | 1 | method/function body | `reset` |
| 287 | 1 | method/function body | `feed` |
| 299 | 1 | method/function body | `processToken` |
| 309 | 1 | method/function body | `processText` |

### `ink/termio/sgr.ts`

- Source: `restored-src/src/ink/termio/sgr.ts`
- Lines: 308
- Role: Inference: exports `applySGR` for ink/termio.
- Public surface: line 127 `applySGR`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `NAMED_COLORS` |
| 30 | 0 | constant | `UNDERLINE_STYLES` |
| 39 | 0 | type | `Param` |
| 41 | 0 | function | `parseParams` |
| 79 | 0 | function | `parseExtendedColor` |
| 127 | 0 | export function | `applySGR` |

### `ink/termio/tokenize.ts`

- Source: `restored-src/src/ink/termio/tokenize.ts`
- Lines: 319
- Role: Inference: exports `Token`, `Tokenizer`, `createTokenizer` for ink/termio.
- Public surface: line 12 `Token`; line 26 `Tokenizer`; line 57 `createTokenizer`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `Token` |
| 16 | 0 | type | `State` |
| 26 | 0 | export type | `Tokenizer` |
| 28 | 1 | interface/type method signature | `feed` |
| 30 | 1 | interface/type method signature | `flush` |
| 32 | 1 | interface/type method signature | `reset` |
| 34 | 1 | interface/type method signature | `buffer` |
| 37 | 0 | type | `TokenizerOptions` |
| 57 | 0 | export function | `createTokenizer` |
| 94 | 0 | type | `InternalState` |
| 99 | 0 | function | `tokenize` |
| 117 | 1 | function constant | `flushText` |

### `ink/termio/types.ts`

- Source: `restored-src/src/ink/termio/types.ts`
- Lines: 236
- Role: Inference: exports `NamedColor`, `Color`, `UnderlineStyle`, `TextStyle` for ink/termio.
- Public surface: line 13 `NamedColor`; line 32 `Color`; line 43 `UnderlineStyle`; line 52 `TextStyle`; line 68 `defaultStyle`; line 86 `stylesEqual`; line 104 `colorsEqual`; line 126 `CursorDirection`; line 128 `CursorAction`; line 149 `EraseAction`; line 158 `ScrollAction`; line 167 `ModeAction`; plus 6 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `NamedColor` |
| 32 | 0 | export type | `Color` |
| 43 | 0 | export type | `UnderlineStyle` |
| 52 | 0 | export type | `TextStyle` |
| 126 | 0 | export type | `CursorDirection` |
| 128 | 0 | export type | `CursorAction` |
| 149 | 0 | export type | `EraseAction` |
| 158 | 0 | export type | `ScrollAction` |
| 167 | 0 | export type | `ModeAction` |
| 177 | 0 | export type | `LinkAction` |
| 185 | 0 | export type | `TitleAction` |
| 200 | 0 | export type | `TabStatusAction` |

### `ink/useTerminalNotification.ts`

- Source: `restored-src/src/ink/useTerminalNotification.ts`
- Lines: 126
- Role: Inference: React component or UI helper for ink.
- Public surface: line 8 `TerminalWriteContext`; line 10 `TerminalWriteProvider`; line 12 `TerminalNotification`; line 25 `useTerminalNotification`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `WriteRaw` |
| 8 | 0 | export constant | `TerminalWriteContext` |
| 10 | 0 | export constant | `TerminalWriteProvider` |
| 12 | 0 | export type | `TerminalNotification` |
| 13 | 1 | object function property | `notifyITerm2` |
| 14 | 1 | object function property | `notifyKitty` |
| 15 | 1 | object function property | `notifyGhostty` |
| 16 | 1 | object function property | `notifyBell` |
| 22 | 1 | object function property | `progress` |
| 25 | 0 | export function | `useTerminalNotification` |

### `ink/warn.ts`

- Source: `restored-src/src/ink/warn.ts`
- Lines: 9
- Role: Inference: exports `ifNotInteger` for ink.
- Public surface: line 3 `ifNotInteger`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `ifNotInteger` |

### `ink/widest-line.ts`

- Source: `restored-src/src/ink/widest-line.ts`
- Lines: 19
- Role: Inference: exports `widestLine` for ink.
- Public surface: line 3 `widestLine`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `widestLine` |

### `ink/wrap-text.ts`

- Source: `restored-src/src/ink/wrap-text.ts`
- Lines: 74
- Role: Inference: exports `wrapText` for ink.
- Public surface: line 40 `wrapText`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `ELLIPSIS` |
| 10 | 0 | function | `sliceFit` |
| 15 | 0 | function | `truncate` |
| 40 | 0 | export default function | `wrapText` |

### `ink/wrapAnsi.ts`

- Source: `restored-src/src/ink/wrapAnsi.ts`
- Lines: 20
- Role: Inference: exports `wrapAnsi` for ink.
- Public surface: line 20 `wrapAnsi`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `WrapAnsiOptions` |
| 9 | 0 | constant | `wrapAnsiBun` |
| 20 | 0 | re-export | `wrapAnsi` |

### `screens/Doctor.tsx`

- Source: `restored-src/src/screens/Doctor.tsx`
- Lines: 574
- Role: Inference: Ink/React UI surface for screens.
- Public surface: line 100 `Doctor`
- Internal dependencies: `relative` (22), `utils` (3), `components` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | type | `Props` |
| 37 | 0 | type | `AgentInfo` |
| 51 | 0 | type | `VersionLockInfo` |
| 57 | 0 | function | `DistTagsDisplay` |
| 100 | 0 | export function | `Doctor` |
| 503 | 0 | function | `_temp18` |
| 506 | 0 | function | `_temp17` |
| 509 | 0 | function | `_temp16` |
| 512 | 0 | function | `_temp15` |
| 515 | 0 | function | `_temp14` |
| 518 | 0 | function | `_temp13` |
| 521 | 0 | function | `_temp12` |

### `screens/REPL.tsx`

- Source: `restored-src/src/screens/REPL.tsx`
- Lines: 5005
- Role: Inference: Ink/React UI surface for screens.
- Public surface: line 526 `Props`; line 571 `Screen`; line 572 `REPL`
- Internal dependencies: `relative` (198), `hooks` (22), `components` (11), `services` (4), `utils` (4), `cli` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 98 | 0 | constant | `useVoiceIntegration` |
| 103 | 0 | constant | `VoiceKeybindingHandler` |
| 107 | 0 | constant | `useFrustrationDetection` |
| 113 | 0 | constant | `useAntOrgWarningNotification` |
| 194 | 0 | constant | `proactiveModule` |
| 195 | 0 | function constant | `PROACTIVE_NO_OP_SUBSCRIBE` |
| 196 | 0 | function constant | `PROACTIVE_FALSE` |
| 197 | 0 | function constant | `SUGGEST_BG_PR_NOOP` |
| 198 | 0 | constant | `useProactive` |
| 526 | 0 | export type | `Props` |
| 571 | 0 | export type | `Screen` |
| 572 | 0 | export function | `REPL` |

### `screens/ResumeConversation.tsx`

- Source: `restored-src/src/screens/ResumeConversation.tsx`
- Lines: 398
- Role: Inference: Ink/React UI surface for screens.
- Public surface: line 67 `ResumeConversation`
- Internal dependencies: `relative` (32), `hooks` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | function | `parsePrIdentifier` |
| 47 | 0 | type | `Props` |
| 67 | 0 | export function | `ResumeConversation` |
| 174 | 1 | function | `onCancel` |
| 178 | 1 | async function | `onSelect` |
| 221 | 4 | interface/type method signature | `switchSession` |
| 316 | 0 | function | `NoConversationsMessage` |
| 337 | 0 | function | `_temp` |
| 340 | 0 | function | `CrossProjectMessage` |
| 392 | 0 | function | `_temp3` |
| 396 | 0 | function | `_temp2` |


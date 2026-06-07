# Source Feature Line Index: hooks-ink-ui

## Purpose
List feature anchors and line numbers for files in the `hooks-ink-ui` group.

## Source Facts
- Files in this group: 203.
- Files with detected feature anchors: 203.
- Detected feature anchors: 2205.

## Files

### `hooks/fileSuggestions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 34 | 0 | constant/internal value | constant | `fileIndex` |
| 36 | 0 | declaration | function | `getFileIndex` |
| 43 | 0 | constant/internal value | constant | `fileListRefreshPromise` |
| 46 | 0 | constant/internal value | constant | `indexBuildComplete` |
| 47 | 0 | constant/exported value | export constant | `onIndexBuildComplete` |
| 48 | 0 | constant/internal value | constant | `cacheGeneration` |
| 51 | 0 | constant/internal value | constant | `untrackedFetchPromise` |
| 54 | 0 | constant/internal value | constant | `cachedTrackedFiles` |
| 56 | 0 | constant/internal value | constant | `cachedConfigFiles` |
| 59 | 0 | constant/internal value | constant | `cachedTrackedDirs` |
| 62 | 0 | constant/internal value | constant | `ignorePatternsCache` |
| 63 | 0 | constant/internal value | constant | `ignorePatternsCacheKey` |
| 69 | 0 | constant/internal value | constant | `lastRefreshMs` |
| 70 | 0 | constant/internal value | constant | `lastGitIndexMtime` |
| 77 | 0 | constant/internal value | constant | `loadedTrackedSignature` |
| 78 | 0 | constant/internal value | constant | `loadedMergedSignature` |
| 84 | 0 | declaration | export function | `clearFileSuggestionCaches` |
| 111 | 0 | declaration | export function | `pathListSignature` |
| 138 | 0 | declaration | function | `getGitIndexMtime` |
| 152 | 0 | declaration | function | `normalizeGitPaths` |
| 169 | 0 | declaration | async function | `mergeUntrackedIntoNormalizedCache` |
| 202 | 0 | declaration | async function | `loadRipgrepIgnorePatterns` |
| 248 | 0 | declaration | async function | `getFilesUsingGit` |
| 393 | 0 | declaration | export function | `getDirectoryNames` |
| 403 | 0 | declaration | export async function | `getDirectoryNamesAsync` |
| 420 | 0 | declaration | function | `collectDirectoryNames` |
| 445 | 0 | declaration | async function | `getClaudeConfigFiles` |
| 459 | 0 | declaration | async function | `getProjectFiles` |
| 523 | 0 | declaration | export async function | `getPathsForSuggestions` |
| 575 | 0 | declaration | function | `findCommonPrefix` |
| 587 | 0 | declaration | export function | `findLongestCommonPrefix` |
| 603 | 0 | declaration | function | `createFileSuggestionItem` |
| 617 | 0 | constant/internal value | constant | `MAX_SUGGESTIONS` |
| 618 | 0 | declaration | function | `findMatchingFiles` |
| 635 | 0 | constant/internal value | constant | `REFRESH_THROTTLE_MS` |
| 636 | 0 | declaration | export function | `startBackgroundCacheRefresh` |
| 692 | 0 | declaration | async function | `getTopLevelPaths` |
| 715 | 0 | declaration | export async function | `generateFileSuggestions` |
| 789 | 0 | declaration | export function | `applyFileSuggestion` |

### `hooks/notifs/useAutoModeUnavailableNotification.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `useAutoModeUnavailableNotification` |
| 28 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/notifs/useCanSwitchToExistingSubscription.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `MAX_SHOW_COUNT` |
| 13 | 0 | declaration | export function | `useCanSwitchToExistingSubscription` |
| 21 | 0 | declaration | async function | `_temp2` |
| 37 | 0 | declaration | function | `_temp` |
| 43 | 0 | declaration | async function | `getExistingClaudeSubscription` |

### `hooks/notifs/useDeprecationWarningNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `useDeprecationWarningNotification` |

### `hooks/notifs/useFastModeNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `COOLDOWN_STARTED_KEY` |
| 9 | 0 | constant/internal value | constant | `COOLDOWN_EXPIRED_KEY` |
| 10 | 0 | constant/internal value | constant | `ORG_CHANGED_KEY` |
| 11 | 0 | constant/internal value | constant | `OVERAGE_REJECTED_KEY` |
| 12 | 0 | declaration | export function | `useFastModeNotification` |
| 139 | 0 | declaration | function | `_temp3` |
| 145 | 0 | declaration | function | `_temp2` |
| 151 | 0 | declaration | function | `_temp` |
| 154 | 0 | declaration | function | `getCooldownMessage` |

### `hooks/notifs/useIDEStatusIndicator.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/internal value | constant | `MAX_IDE_HINT_SHOW_COUNT` |
| 12 | 0 | type/type-alias | type | `Props` |
| 17 | 0 | declaration | export function | `useIDEStatusIndicator` |
| 166 | 0 | declaration | function | `_temp2` |
| 180 | 0 | declaration | function | `_temp` |

### `hooks/notifs/useInstallMessages.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `useInstallMessages` |
| 6 | 0 | declaration | async function | `_temp2` |
| 10 | 0 | declaration | function | `_temp` |

### `hooks/notifs/useLspInitializationNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/internal value | constant | `LSP_POLL_INTERVAL_MS` |
| 22 | 0 | declaration | export function | `useLspInitializationNotification` |
| 134 | 0 | declaration | function | `_temp2` |
| 140 | 0 | declaration | function | `_temp` |

### `hooks/notifs/useMcpConnectivityStatus.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | type | `Props` |
| 12 | 0 | constant/internal value | constant | `EMPTY_MCP_CLIENTS` |
| 13 | 0 | declaration | export function | `useMcpConnectivityStatus` |
| 76 | 0 | declaration | function | `_temp4` |
| 79 | 0 | declaration | function | `_temp3` |
| 82 | 0 | declaration | function | `_temp2` |
| 85 | 0 | declaration | function | `_temp` |

### `hooks/notifs/useModelMigrationNotifications.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `MIGRATIONS` |
| 35 | 0 | declaration | export function | `useModelMigrationNotifications` |
| 38 | 0 | declaration | function | `_temp` |
| 49 | 0 | declaration | function | `recent` |

### `hooks/notifs/useNpmDeprecationNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/internal value | constant | `NPM_DEPRECATION_MESSAGE` |
| 6 | 0 | declaration | export function | `useNpmDeprecationNotification` |
| 9 | 0 | declaration | async function | `_temp` |

### `hooks/notifs/usePluginAutoupdateNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | declaration | export function | `usePluginAutoupdateNotification` |
| 79 | 0 | declaration | function | `_temp` |

### `hooks/notifs/usePluginInstallationStatus.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `usePluginInstallationStatus` |
| 119 | 0 | declaration | function | `_temp3` |
| 122 | 0 | declaration | function | `_temp2` |
| 125 | 0 | declaration | function | `_temp` |

### `hooks/notifs/useRateLimitWarningNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | export function | `useRateLimitWarningNotification` |

### `hooks/notifs/useSettingsErrors.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `SETTINGS_ERRORS_NOTIFICATION_KEY` |
| 9 | 0 | declaration | export function | `useSettingsErrors` |
| 63 | 0 | declaration | function | `_temp` |

### `hooks/notifs/useStartupNotification.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `Notification` |
| 9 | 0 | type/type-alias | type | `Result` |
| 19 | 0 | declaration | export function | `useStartupNotification` |
| 27 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/notifs/useTeammateShutdownNotification.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `Notification` |
| 10 | 0 | declaration | function | `parseCount` |
| 18 | 0 | declaration | function | `foldSpawn` |
| 22 | 0 | declaration | function | `makeSpawnNotif` |
| 32 | 0 | declaration | function | `foldShutdown` |
| 39 | 0 | declaration | function | `makeShutdownNotif` |
| 54 | 0 | declaration | export function | `useTeammateLifecycleNotification` |
| 60 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/renderPlaceholder.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `PlaceholderRendererProps` |
| 13 | 0 | declaration | export function | `renderPlaceholder` |

### `hooks/toolPermission/handlers/coordinatorHandler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | type | `CoordinatorPermissionParams` |
| 26 | 0 | declaration | async function | `handleCoordinatorPermission` |
| 64 | 0 | re-export | re-export | `handleCoordinatorPermission` |
| 65 | 0 | re-export | type re-export | `CoordinatorPermissionParams` |

### `hooks/toolPermission/handlers/interactiveHandler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `ChannelPermissionRequestParams` |
| 34 | 0 | type/type-alias | type | `InteractivePermissionParams` |
| 57 | 0 | declaration | function | `handleInteractivePermission` |
| 86 | 1 | declaration | function | `clearClassifierIndicator` |
| 108 | 2 | nested feature | method/function body | `onUserInteraction` |
| 123 | 2 | nested feature | method/function body | `onDismissCheckmark` |
| 137 | 2 | nested feature | method/function body | `onAbort` |
| 183 | 2 | nested feature | method/function body | `onReject` |
| 204 | 2 | nested feature | method/function body | `recheckPermission` |
| 414 | 2 | nested feature | method/function body | `void` |
| 449 | 3 | nested feature | object function property | `shouldContinue` |
| 450 | 3 | nested feature | object function property | `onComplete` |
| 454 | 3 | nested feature | object function property | `onAllow` |
| 535 | 0 | re-export | re-export | `handleInteractivePermission` |
| 536 | 0 | re-export | type re-export | `InteractivePermissionParams` |

### `hooks/toolPermission/handlers/swarmWorkerHandler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | type | `SwarmWorkerPermissionParams` |
| 40 | 0 | declaration | async function | `handleSwarmWorkerPermission` |
| 61 | 2 | function-valued constant | function constant | `clearPendingRequest` |
| 109 | 4 | nested feature | method/function body | `onReject` |
| 158 | 0 | re-export | re-export | `handleSwarmWorkerPermission` |
| 159 | 0 | re-export | type re-export | `SwarmWorkerPermissionParams` |

### `hooks/toolPermission/PermissionContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 42 | 1 | type/type-alias | type | `PermissionDecisionArgs` |
| 45 | 0 | type/type-alias | type | `PermissionApprovalSource` |
| 50 | 0 | type/type-alias | type | `PermissionRejectionSource` |
| 57 | 0 | type/type-alias | type | `PermissionQueueOps` |
| 58 | 1 | type member | interface/type method signature | `push` |
| 59 | 1 | type member | interface/type method signature | `remove` |
| 60 | 1 | type member | interface/type method signature | `update` |
| 63 | 0 | type/type-alias | type | `ResolveOnce` |
| 64 | 1 | type member | interface/type method signature | `resolve` |
| 65 | 1 | type member | interface/type method signature | `isResolved` |
| 72 | 1 | type member | interface/type method signature | `claim` |
| 75 | 0 | declaration | function | `createResolveOnce` |
| 79 | 2 | nested feature | method/function body | `resolve` |
| 85 | 2 | nested feature | method/function body | `isResolved` |
| 88 | 2 | nested feature | method/function body | `claim` |
| 96 | 0 | declaration | function | `createPermissionContext` |
| 132 | 2 | nested feature | method/function body | `logCancelled` |
| 139 | 2 | nested feature | method/function body | `persistPermissions` |
| 148 | 2 | nested feature | method/function body | `resolveIfAborted` |
| 337 | 2 | nested feature | method/function body | `pushToQueue` |
| 340 | 2 | nested feature | method/function body | `removeFromQueue` |
| 343 | 2 | nested feature | method/function body | `updateQueueItem` |
| 350 | 0 | type/type-alias | type | `PermissionContext` |
| 357 | 0 | declaration | function | `createPermissionQueueOps` |
| 363 | 2 | nested feature | method/function body | `push` |
| 366 | 2 | nested feature | method/function body | `remove` |
| 371 | 2 | nested feature | method/function body | `update` |
| 381 | 0 | re-export | re-export | `createPermissionContext` |

### `hooks/toolPermission/permissionLogging.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 20 | 0 | type/type-alias | type | `PermissionLogContext` |
| 29 | 0 | type/type-alias | type | `PermissionDecisionArgs` |
| 33 | 0 | constant/internal value | constant | `CODE_EDITING_TOOLS` |
| 35 | 0 | declaration | function | `isCodeEditingTool` |
| 41 | 0 | declaration | async function | `buildCodeEditToolAttributes` |
| 68 | 0 | declaration | function | `sourceToString` |
| 91 | 0 | declaration | function | `baseMetadata` |
| 107 | 0 | declaration | function | `logApprovalEvent` |
| 152 | 0 | declaration | function | `logRejectionEvent` |
| 181 | 0 | declaration | function | `logPermissionDecision` |
| 237 | 0 | re-export | re-export | `isCodeEditingTool` |
| 238 | 0 | re-export | type re-export | `PermissionLogContext` |

### `hooks/unifiedSuggestions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | type | `FileSuggestionSource` |
| 21 | 0 | type/type-alias | type | `McpResourceSuggestionSource` |
| 30 | 0 | type/type-alias | type | `AgentSuggestionSource` |
| 38 | 0 | type/type-alias | type | `SuggestionSource` |
| 46 | 0 | declaration | function | `createSuggestionFromSource` |
| 70 | 0 | constant/internal value | constant | `MAX_UNIFIED_SUGGESTIONS` |
| 71 | 0 | constant/internal value | constant | `DESCRIPTION_MAX_LENGTH` |
| 73 | 0 | declaration | function | `truncateDescription` |
| 77 | 0 | declaration | function | `generateAgentSuggestions` |
| 111 | 0 | declaration | export async function | `generateUnifiedSuggestions` |
| 161 | 1 | type/type-alias | type | `ScoredSource` |

### `hooks/useAfterFirstRender.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `useAfterFirstRender` |
| 5 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useApiKeyVerification.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `VerificationStatus` |
| 18 | 0 | type/type-alias | export type | `ApiKeyVerificationResult` |
| 20 | 1 | nested feature | object function property | `reverify` |
| 24 | 0 | declaration | export function | `useApiKeyVerification` |

### `hooks/useArrowKeyHistory.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `HistoryMode` |
| 13 | 0 | constant/internal value | constant | `HISTORY_CHUNK_SIZE` |
| 17 | 0 | constant/internal value | constant | `pendingLoad` |
| 18 | 0 | constant/internal value | constant | `pendingLoadTarget` |
| 19 | 0 | constant/internal value | constant | `pendingLoadModeFilter` |
| 20 | 0 | declaration | async function | `loadHistoryEntries` |
| 63 | 0 | declaration | export function | `useArrowKeyHistory` |
| 65 | 1 | nested feature | object function property | `setHistoryIndex` |
| 66 | 1 | nested feature | object function property | `onHistoryUp` |
| 67 | 1 | nested feature | object function property | `onHistoryDown` |
| 68 | 1 | nested feature | object function property | `resetHistory` |
| 69 | 1 | nested feature | object function property | `dismissSearchHint` |
| 144 | 2 | nested feature | method/function body | `void` |

### `hooks/useAssistantHistory.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `RefObject` |
| 13 | 1 | type/type-alias | type | `HistoryAuthCtx` |
| 14 | 1 | type/type-alias | type | `HistoryPage` |
| 22 | 0 | type/type-alias | type | `Props` |
| 32 | 0 | type/type-alias | type | `Result` |
| 34 | 1 | nested feature | object function property | `maybeLoadOlder` |
| 38 | 0 | constant/internal value | constant | `PREFETCH_THRESHOLD_ROWS` |
| 42 | 0 | constant/internal value | constant | `MAX_FILL_PAGES` |
| 44 | 0 | constant/internal value | constant | `SENTINEL_LOADING` |
| 45 | 0 | constant/internal value | constant | `SENTINEL_LOADING_FAILED` |
| 47 | 0 | constant/internal value | constant | `SENTINEL_START` |
| 50 | 0 | declaration | function | `pageToMessages` |
| 72 | 0 | declaration | export function | `useAssistantHistory` |
| 101 | 1 | declaration | function | `mkSentinel` |
| 144 | 1 | nested feature | method/function body | `useEffect` |
| 147 | 2 | nested feature | method/function body | `void` |
| 199 | 1 | nested feature | method/function body | `useLayoutEffect` |
| 218 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useAwaySummary.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `BLUR_DELAY_MS` |
| 14 | 0 | type/type-alias | type | `SetMessages` |
| 16 | 0 | declaration | function | `hasSummarySinceLastUserTurn` |
| 32 | 0 | declaration | export function | `useAwaySummary` |
| 53 | 1 | nested feature | method/function body | `useEffect` |
| 57 | 2 | declaration | function | `clearTimer` |
| 64 | 2 | declaration | function | `abortInFlight` |
| 69 | 2 | declaration | async function | `generate` |
| 83 | 2 | declaration | function | `onBlurTimerFire` |
| 92 | 2 | declaration | function | `onFocusChange` |
| 119 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useBackgroundTaskNavigation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `AppState` |
| 19 | 1 | type/type-alias | type | `InProcessTeammateTaskState` |
| 26 | 0 | declaration | function | `stepTeammateSelection` |
| 67 | 0 | declaration | export function | `useBackgroundTaskNavigation` |
| 89 | 1 | nested feature | method/function body | `useEffect` |
| 135 | 1 | function-valued constant | function constant | `getSelectedTeammate` |
| 147 | 1 | function-valued constant | function constant | `handleKeyDown` |
| 246 | 1 | nested feature | method/function body | `useInput` |

### `hooks/useBlink.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `BLINK_INTERVAL_MS` |
| 22 | 0 | declaration | export function | `useBlink` |

### `hooks/useCancelRequest.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 38 | 0 | constant/internal value | constant | `KILL_AGENTS_CONFIRM_WINDOW_MS` |
| 40 | 0 | type/type-alias | type | `CancelRequestHandlerProps` |
| 42 | 1 | nested feature | object function property | `f` |
| 44 | 1 | nested feature | object function property | `onCancel` |
| 45 | 1 | nested feature | object function property | `onAgentsKilled` |
| 63 | 0 | declaration | export function | `CancelRequestHandler` |

### `hooks/useCanUseTool.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | type/type-alias | export type | `CanUseToolFn` |
| 28 | 0 | declaration | function | `useCanUseTool` |
| 192 | 0 | declaration | function | `_temp2` |
| 197 | 0 | declaration | function | `_temp` |
| 203 | 0 | default export | export default | `default` |

### `hooks/useChromeExtensionNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | function | `getChromeFlag` |
| 16 | 0 | declaration | export function | `useChromeExtensionNotification` |
| 19 | 0 | declaration | async function | `_temp` |

### `hooks/useClaudeCodeHintRecommendation.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | type/type-alias | type | `UseClaudeCodeHintRecommendationResult` |
| 22 | 1 | nested feature | object function property | `handleResponse` |
| 24 | 0 | declaration | export function | `useClaudeCodeHintRecommendation` |
| 42 | 3 | nested feature | method/function body | `tryResolve` |

### `hooks/useClipboardImageHint.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `NOTIFICATION_KEY` |
| 8 | 0 | constant/internal value | constant | `FOCUS_CHECK_DEBOUNCE_MS` |
| 10 | 0 | constant/internal value | constant | `HINT_COOLDOWN_MS` |
| 19 | 0 | declaration | export function | `useClipboardImageHint` |
| 28 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useCommandKeybindings.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | type/type-alias | type | `Props` |
| 26 | 0 | constant/internal value | constant | `NOOP_HELPERS` |
| 27 | 1 | nested feature | object function property | `setCursorOffset` |
| 28 | 1 | nested feature | object function property | `clearBuffer` |
| 29 | 1 | nested feature | object function property | `resetHistory` |
| 37 | 0 | declaration | export function | `CommandKeybindingHandlers` |

### `hooks/useCommandQueue.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `useCommandQueue` |

### `hooks/useCopyOnSelect.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `Selection` |
| 26 | 0 | declaration | export function | `useCopyOnSelect` |
| 41 | 1 | nested feature | method/function body | `useEffect` |
| 93 | 0 | declaration | export function | `useSelectionBgColor` |
| 95 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useDeferredHookMessages.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | declaration | export function | `useDeferredHookMessages` |
| 19 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useDiffData.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `GitDiffResult` |
| 7 | 1 | type/type-alias | type | `GitDiffStats` |
| 10 | 0 | constant/internal value | constant | `MAX_LINES_PER_FILE` |
| 12 | 0 | type/type-alias | export type | `DiffFile` |
| 23 | 0 | type/type-alias | export type | `DiffData` |
| 34 | 0 | declaration | export function | `useDiffData` |
| 42 | 1 | nested feature | method/function body | `useEffect` |
| 45 | 2 | declaration | async function | `loadDiffData` |

### `hooks/useDiffInIDE.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | type/type-alias | type | `Props` |
| 46 | 0 | declaration | export function | `useDiffInIDE` |
| 53 | 1 | nested feature | object function property | `closeTabInIDE` |
| 77 | 1 | declaration | async function | `showDiff` |
| 140 | 1 | nested feature | method/function body | `useEffect` |
| 151 | 2 | nested feature | method/function body | `closeTabInIDE` |
| 170 | 0 | declaration | export function | `computeEditsFromContents` |
| 216 | 0 | declaration | async function | `showDiffInIDE` |
| 234 | 1 | declaration | async function | `cleanup` |
| 329 | 0 | declaration | async function | `closeTabInIDE` |
| 346 | 0 | declaration | function | `isClosedMessage` |
| 358 | 0 | declaration | function | `isRejectedMessage` |
| 370 | 0 | declaration | function | `isSaveMessage` |

### `hooks/useDirectConnect.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `DirectConnectConfig` |
| 24 | 0 | type/type-alias | type | `UseDirectConnectResult` |
| 26 | 1 | nested feature | object function property | `sendMessage` |
| 27 | 1 | nested feature | object function property | `cancelRequest` |
| 28 | 1 | nested feature | object function property | `disconnect` |
| 31 | 0 | type/type-alias | type | `UseDirectConnectProps` |
| 34 | 1 | nested feature | object function property | `setIsLoading` |
| 39 | 0 | declaration | export function | `useDirectConnect` |
| 54 | 1 | nested feature | method/function body | `useEffect` |
| 58 | 1 | nested feature | method/function body | `useEffect` |
| 67 | 3 | nested feature | object function property | `onMessage` |
| 87 | 3 | nested feature | object function property | `onPermissionRequest` |
| 119 | 5 | nested feature | method/function body | `onUserInteraction` |
| 122 | 5 | nested feature | method/function body | `onAbort` |
| 132 | 5 | nested feature | method/function body | `onAllow` |
| 143 | 5 | nested feature | method/function body | `onReject` |
| 153 | 5 | nested feature | method/function body | `recheckPermission` |
| 161 | 3 | nested feature | object function property | `onConnected` |
| 165 | 3 | nested feature | object function property | `onDisconnected` |
| 180 | 3 | nested feature | object function property | `onError` |

### `hooks/useDoublePress.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/exported value | export constant | `DOUBLE_PRESS_TIMEOUT_MS` |
| 8 | 0 | declaration | export function | `useDoublePress` |
| 24 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useDynamicConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export function | `useDynamicConfig` |

### `hooks/useElapsedTime.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | export function | `useElapsedTime` |
| 24 | 1 | function-valued constant | function constant | `get` |

### `hooks/useExitOnCtrlCD.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `ExitState` |
| 11 | 0 | type/type-alias | type | `KeybindingOptions` |
| 16 | 0 | type/type-alias | type | `UseKeybindingsHook` |
| 45 | 0 | declaration | export function | `useExitOnCtrlCD` |

### `hooks/useExitOnCtrlCDWithKeybindings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | re-export | type re-export | `ExitState` |
| 18 | 0 | declaration | export function | `useExitOnCtrlCDWithKeybindings` |

### `hooks/useFileHistorySnapshotInit.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `FileHistorySnapshot` |
| 4 | 1 | type/type-alias | type | `FileHistoryState` |
| 9 | 0 | declaration | export function | `useFileHistorySnapshotInit` |
| 16 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useGlobalKeybindings.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | type/type-alias | type | `Props` |
| 36 | 0 | declaration | export function | `GlobalKeybindingHandlers` |
| 94 | 1 | type member | interface/type method signature | `useAppState` |
| 199 | 1 | nested feature | method/function body | `useKeybinding` |

### `hooks/useHistorySearch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `useHistorySearch` |
| 29 | 1 | nested feature | object function property | `setHistoryQuery` |
| 32 | 1 | nested feature | object function property | `handleKeyDown` |
| 262 | 1 | function-valued constant | function constant | `handleKeyDown` |
| 286 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useIdeAtMentioned.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `IDEAtMentioned` |
| 16 | 0 | constant/internal value | constant | `NOTIFICATION_METHOD` |
| 18 | 0 | constant/internal value | constant | `AtMentionedSchema` |
| 33 | 0 | declaration | export function | `useIdeAtMentioned` |
| 39 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useIdeConnectionStatus.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `IdeStatus` |
| 6 | 0 | type/type-alias | type | `IdeConnectionResult` |
| 11 | 0 | declaration | export function | `useIdeConnectionStatus` |

### `hooks/useIDEIntegration.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | type | `UseIDEIntegrationProps` |
| 15 | 0 | declaration | export function | `useIDEIntegration` |
| 28 | 3 | function-valued constant | function constant | `addIde` |
| 33 | 4 | function-valued constant | function constant | `autoConnectEnabled` |

### `hooks/useIdeLogging.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `LogEventSchema` |
| 18 | 0 | declaration | export function | `useIdeLogging` |
| 19 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useIdeSelection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `SelectionPoint` |
| 15 | 0 | type/type-alias | export type | `SelectionData` |
| 24 | 0 | type/type-alias | export type | `IDESelection` |
| 32 | 0 | constant/internal value | constant | `SelectionChangedSchema` |
| 59 | 0 | declaration | export function | `useIdeSelection` |
| 66 | 1 | nested feature | method/function body | `useEffect` |
| 91 | 2 | function-valued constant | function constant | `selectionChangeHandler` |

### `hooks/useInboxPoller.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `AppState` |
| 64 | 1 | type/type-alias | type | `TeammateMessage` |
| 81 | 0 | declaration | function | `getAgentNameToPoll` |
| 107 | 0 | constant/internal value | constant | `INBOX_POLL_INTERVAL_MS` |
| 109 | 0 | type/type-alias | type | `Props` |
| 115 | 1 | nested feature | object function property | `onSubmitMessage` |
| 126 | 0 | declaration | export function | `useInboxPoller` |
| 200 | 2 | function-valued constant | function constant | `markRead` |
| 294 | 6 | nested feature | method/function body | `onUserInteraction` |
| 297 | 6 | nested feature | method/function body | `onAbort` |
| 321 | 6 | nested feature | method/function body | `onReject` |
| 333 | 6 | nested feature | method/function body | `recheckPermission` |
| 692 | 5 | nested feature | method/function body | `void` |
| 823 | 2 | function-valued constant | function constant | `queueMessages` |
| 876 | 1 | nested feature | method/function body | `useEffect` |
| 958 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useInputBuffer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `BufferEntry` |
| 11 | 0 | type/type-alias | export type | `UseInputBufferProps` |
| 16 | 0 | type/type-alias | export type | `UseInputBufferResult` |
| 22 | 1 | nested feature | object function property | `undo` |
| 24 | 1 | nested feature | object function property | `clearBuffer` |
| 27 | 0 | declaration | export function | `useInputBuffer` |

### `hooks/useIssueFlagBanner.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `EXTERNAL_COMMAND_PATTERNS` |
| 27 | 0 | constant/internal value | constant | `FRICTION_PATTERNS` |
| 45 | 0 | declaration | export function | `isSessionContainerCompatible` |
| 63 | 4 | function-valued constant | function constant | `input` |
| 64 | 4 | function-valued constant | function constant | `command` |
| 74 | 0 | declaration | export function | `hasFrictionSignal` |
| 89 | 0 | constant/internal value | constant | `MIN_SUBMIT_COUNT` |
| 90 | 0 | constant/internal value | constant | `COOLDOWN_MS` |
| 92 | 0 | declaration | export function | `useIssueFlagBanner` |

### `hooks/useLogMessages.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `useLogMessages` |
| 34 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useLspPluginRecommendation.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | constant/internal value | constant | `TIMEOUT_THRESHOLD_MS` |
| 30 | 0 | type/type-alias | export type | `LspRecommendationState` |
| 37 | 0 | type/type-alias | type | `UseLspPluginRecommendationResult` |
| 39 | 1 | nested feature | object function property | `handleResponse` |
| 41 | 0 | declaration | export function | `useLspPluginRecommendation` |
| 64 | 3 | nested feature | method/function body | `tryResolve` |
| 182 | 0 | declaration | function | `_temp2` |
| 191 | 0 | declaration | function | `_temp` |

### `hooks/useMailboxBridge.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | type | `Props` |
| 6 | 1 | nested feature | object function property | `onSubmitMessage` |
| 9 | 0 | declaration | export function | `useMailboxBridge` |
| 16 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useMainLoopModel.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `ModelName` |
| 13 | 0 | declaration | export function | `useMainLoopModel` |

### `hooks/useManagePlugins.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 37 | 0 | declaration | export function | `useManagePlugins` |
| 269 | 1 | nested feature | method/function body | `useEffect` |
| 293 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useMemoryUsage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `MemoryUsageStatus` |
| 6 | 0 | type/type-alias | export type | `MemoryUsageInfo` |
| 11 | 0 | constant/internal value | constant | `HIGH_MEMORY_THRESHOLD` |
| 12 | 0 | constant/internal value | constant | `CRITICAL_MEMORY_THRESHOLD` |
| 18 | 0 | declaration | export function | `useMemoryUsage` |
| 21 | 1 | nested feature | method/function body | `useInterval` |

### `hooks/useMergedClients.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `mergeClients` |
| 15 | 0 | declaration | export function | `useMergedClients` |

### `hooks/useMergedCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `useMergedCommands` |

### `hooks/useMergedTools.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | declaration | export function | `useMergedTools` |

### `hooks/useMinDisplayTime.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `useMinDisplayTime` |
| 14 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useNotifyAfterTimeout.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/exported value | export constant | `DEFAULT_INTERACTION_THRESHOLD_MS` |
| 11 | 0 | declaration | function | `getTimeSinceLastInteraction` |
| 15 | 0 | declaration | function | `hasRecentInteraction` |
| 19 | 0 | declaration | function | `shouldNotify` |
| 38 | 0 | declaration | export function | `useNotifyAfterTimeout` |
| 49 | 1 | nested feature | method/function body | `useEffect` |
| 53 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useOfficialMarketplaceNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | declaration | export function | `useOfficialMarketplaceNotification` |
| 15 | 0 | declaration | async function | `_temp` |

### `hooks/usePasteHandler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `CLIPBOARD_CHECK_DEBOUNCE_MS` |
| 16 | 0 | constant/internal value | constant | `PASTE_COMPLETION_TIMEOUT_MS` |
| 18 | 0 | type/type-alias | type | `PasteHandlerProps` |
| 20 | 1 | nested feature | object function property | `onInput` |
| 30 | 0 | declaration | export function | `usePasteHandler` |
| 35 | 1 | nested feature | object function property | `wrappedOnInput` |
| 214 | 1 | function-valued constant | function constant | `wrappedOnInput` |

### `hooks/usePluginRecommendationBase.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | type | `AddNotification` |
| 16 | 0 | type/type-alias | type | `PluginData` |
| 24 | 0 | declaration | export function | `usePluginRecommendationBase` |
| 80 | 0 | declaration | export async function | `installPluginAndNotify` |

### `hooks/usePromptsFromClaudeInChrome.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/internal value | constant | `ClaudeInChromePromptNotificationSchema` |
| 31 | 0 | declaration | export function | `usePromptsFromClaudeInChrome` |
| 67 | 0 | declaration | function | `_temp` |
| 68 | 0 | declaration | function | `findChromeClient` |

### `hooks/usePromptSuggestion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 10 | 0 | type/type-alias | type | `Props` |
| 15 | 0 | declaration | export function | `usePromptSuggestion` |
| 20 | 1 | nested feature | object function property | `markAccepted` |
| 21 | 1 | nested feature | object function property | `markShown` |

### `hooks/usePrStatus.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/internal value | constant | `POLL_INTERVAL_MS` |
| 6 | 0 | constant/internal value | constant | `SLOW_GH_THRESHOLD_MS` |
| 7 | 0 | constant/internal value | constant | `IDLE_STOP_MS` |
| 9 | 0 | type/type-alias | export type | `PrStatusState` |
| 16 | 0 | constant/internal value | constant | `INITIAL_STATE` |
| 35 | 0 | declaration | export function | `usePrStatus` |
| 41 | 1 | nested feature | method/function body | `useEffect` |
| 49 | 2 | declaration | async function | `poll` |

### `hooks/useQueueProcessor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | type | `UseQueueProcessorParams` |
| 11 | 1 | nested feature | object function property | `executeQueuedInput` |
| 28 | 0 | declaration | export function | `useQueueProcessor` |
| 48 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useRemoteSession.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `RemotePermissionResponse` |
| 7 | 1 | type/type-alias | type | `RemoteSessionConfig` |
| 30 | 1 | type/type-alias | type | `StreamingToolUse` |
| 37 | 0 | constant/internal value | constant | `RESPONSE_TIMEOUT_MS` |
| 41 | 0 | constant/internal value | constant | `COMPACTION_TIMEOUT_MS` |
| 43 | 0 | type/type-alias | type | `UseRemoteSessionProps` |
| 46 | 1 | nested feature | object function property | `setIsLoading` |
| 57 | 0 | type/type-alias | type | `UseRemoteSessionResult` |
| 63 | 1 | nested feature | object function property | `cancelRequest` |
| 64 | 1 | nested feature | object function property | `disconnect` |
| 76 | 0 | declaration | export function | `useRemoteSession` |
| 141 | 1 | nested feature | method/function body | `useEffect` |
| 146 | 1 | nested feature | method/function body | `useEffect` |
| 157 | 3 | nested feature | object function property | `onMessage` |
| 330 | 3 | nested feature | object function property | `onPermissionRequest` |
| 363 | 5 | nested feature | method/function body | `onUserInteraction` |
| 366 | 5 | nested feature | method/function body | `onAbort` |
| 376 | 5 | nested feature | method/function body | `onAllow` |
| 388 | 5 | nested feature | method/function body | `onReject` |
| 398 | 5 | nested feature | method/function body | `recheckPermission` |
| 407 | 3 | nested feature | object function property | `onPermissionCancelled` |
| 417 | 3 | nested feature | object function property | `onConnected` |
| 421 | 3 | nested feature | object function property | `onReconnecting` |
| 432 | 3 | nested feature | object function property | `onDisconnected` |
| 440 | 3 | nested feature | object function property | `onError` |

### `hooks/useReplBridge.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | constant/exported value | export constant | `BRIDGE_FAILURE_DISMISS_MS` |
| 40 | 0 | constant/internal value | constant | `MAX_CONSECUTIVE_INIT_FAILURES` |
| 53 | 0 | declaration | export function | `useReplBridge` |
| 54 | 1 | nested feature | object function property | `sendBridgeResult` |
| 81 | 1 | type member | interface/type method signature | `useAppState` |
| 84 | 1 | type member | interface/type method signature | `useAppState` |
| 87 | 1 | type member | interface/type method signature | `useAppState` |
| 90 | 1 | type member | interface/type method signature | `useAppState` |
| 95 | 1 | nested feature | method/function body | `useEffect` |
| 102 | 3 | declaration | function | `notifyBridgeFailed` |
| 133 | 3 | nested feature | method/function body | `void` |
| 180 | 5 | declaration | async function | `handleInboundMessage` |
| 224 | 5 | declaration | function | `handleStateChange` |
| 292 | 9 | nested feature | method/function body | `void` |
| 372 | 5 | declaration | function | `handlePermissionResponse` |
| 392 | 6 | nested feature | method/function body | `onInterrupt` |
| 395 | 6 | nested feature | method/function body | `onSetModel` |
| 406 | 6 | nested feature | method/function body | `onSetMaxThinkingTokens` |
| 416 | 6 | nested feature | method/function body | `onSetPermissionMode` |
| 463 | 7 | nested feature | method/function body | `setImmediate` |
| 477 | 6 | nested feature | object function property | `getMessages` |
| 541 | 7 | nested feature | method/function body | `sendRequest` |
| 560 | 7 | nested feature | method/function body | `sendResponse` |
| 573 | 7 | nested feature | method/function body | `cancelRequest` |
| 576 | 7 | nested feature | method/function body | `onResponse` |
| 685 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useScheduledTasks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | type | `Props` |
| 40 | 0 | declaration | export function | `useScheduledTasks` |
| 53 | 1 | nested feature | method/function body | `useEffect` |
| 71 | 2 | function-valued constant | function constant | `enqueueForLead` |
| 91 | 3 | nested feature | object function property | `onFireTask` |
| 116 | 3 | nested feature | object function property | `isLoading` |
| 119 | 3 | nested feature | object function property | `isKilled` |
| 129 | 0 | declaration | function | `formatCronFireTime` |

### `hooks/useSearchInput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | type/type-alias | type | `UseSearchInputOptions` |
| 19 | 1 | nested feature | object function property | `onExit` |
| 35 | 0 | type/type-alias | type | `UseSearchInputReturn` |
| 37 | 1 | nested feature | object function property | `setQuery` |
| 39 | 1 | nested feature | object function property | `handleKeyDown` |
| 42 | 0 | declaration | function | `isKillKey` |
| 52 | 0 | declaration | function | `isYankKey` |
| 63 | 0 | constant/internal value | constant | `UNHANDLED_SPECIAL_KEYS` |
| 84 | 0 | declaration | export function | `useSearchInput` |
| 104 | 1 | function-valued constant | function constant | `handleKeyDown` |

### `hooks/useSessionBackgrounding.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | type | `UseSessionBackgroundingProps` |
| 15 | 1 | nested feature | object function property | `setMessages` |
| 16 | 1 | nested feature | object function property | `setIsLoading` |
| 17 | 1 | nested feature | object function property | `resetLoadingState` |
| 18 | 1 | nested feature | object function property | `setAbortController` |
| 19 | 1 | nested feature | object function property | `onBackgroundQuery` |
| 22 | 0 | type/type-alias | type | `UseSessionBackgroundingResult` |
| 24 | 1 | nested feature | object function property | `handleBackgroundSession` |
| 27 | 0 | declaration | export function | `useSessionBackgrounding` |
| 77 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useSettings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `ReadonlySettings` |
| 15 | 0 | declaration | export function | `useSettings` |

### `hooks/useSettingsChange.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `useSettingsChange` |

### `hooks/useSkillImprovementSurvey.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 5 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 14 | 0 | type/type-alias | type | `SkillImprovementSuggestion` |
| 19 | 0 | type/type-alias | type | `SetMessages` |
| 21 | 0 | declaration | export function | `useSkillImprovementSurvey` |
| 24 | 1 | nested feature | object function property | `handleSelect` |

### `hooks/useSkillsChange.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | declaration | export function | `useSkillsChange` |

### `hooks/useSSHSession.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | type/type-alias | type | `UseSSHSessionResult` |
| 35 | 1 | nested feature | object function property | `sendMessage` |
| 36 | 1 | nested feature | object function property | `cancelRequest` |
| 37 | 1 | nested feature | object function property | `disconnect` |
| 40 | 0 | type/type-alias | type | `UseSSHSessionProps` |
| 43 | 1 | nested feature | object function property | `setIsLoading` |
| 48 | 0 | declaration | export function | `useSSHSession` |
| 62 | 1 | nested feature | method/function body | `useEffect` |
| 66 | 1 | nested feature | method/function body | `useEffect` |
| 73 | 3 | nested feature | object function property | `onMessage` |
| 91 | 3 | nested feature | object function property | `onPermissionRequest` |
| 123 | 5 | nested feature | method/function body | `onUserInteraction` |
| 124 | 5 | nested feature | method/function body | `onAbort` |
| 133 | 5 | nested feature | method/function body | `onAllow` |
| 143 | 5 | nested feature | method/function body | `onReject` |
| 152 | 5 | nested feature | method/function body | `recheckPermission` |
| 158 | 3 | nested feature | object function property | `onConnected` |
| 162 | 3 | nested feature | object function property | `onReconnecting` |
| 182 | 3 | nested feature | object function property | `onDisconnected` |
| 200 | 3 | nested feature | object function property | `onError` |

### `hooks/useSwarmInitialization.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | type/type-alias | type | `SetAppState` |
| 30 | 0 | declaration | export function | `useSwarmInitialization` |
| 35 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useSwarmPermissionPoller.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `PermissionUpdate` |
| 22 | 1 | type/type-alias | type | `PermissionResponse` |
| 28 | 0 | constant/internal value | constant | `POLL_INTERVAL_MS` |
| 35 | 0 | declaration | function | `parsePermissionUpdates` |
| 58 | 0 | type/type-alias | export type | `PermissionResponseCallback` |
| 66 | 1 | nested feature | object function property | `onReject` |
| 73 | 0 | type/type-alias | type | `PendingCallbackRegistry` |
| 76 | 0 | constant/internal value | constant | `pendingCallbacks` |
| 82 | 0 | declaration | export function | `registerPermissionCallback` |
| 94 | 0 | declaration | export function | `unregisterPermissionCallback` |
| 104 | 0 | declaration | export function | `hasPermissionCallback` |
| 113 | 0 | declaration | export function | `clearAllPendingCallbacks` |
| 124 | 0 | declaration | export function | `processMailboxPermissionResponse` |
| 165 | 0 | type/type-alias | export type | `SandboxPermissionResponseCallback` |
| 168 | 1 | nested feature | object function property | `resolve` |
| 172 | 0 | constant/internal value | constant | `pendingSandboxCallbacks` |
| 179 | 0 | declaration | export function | `registerSandboxPermissionCallback` |
| 191 | 0 | declaration | export function | `hasSandboxPermissionCallback` |
| 201 | 0 | declaration | export function | `processSandboxPermissionResponse` |
| 231 | 0 | declaration | function | `processResponse` |
| 268 | 0 | declaration | export function | `useSwarmPermissionPoller` |
| 325 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useTaskListWatcher.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `Task` |
| 14 | 0 | constant/internal value | constant | `DEBOUNCE_MS` |
| 16 | 0 | type/type-alias | type | `Props` |
| 24 | 1 | nested feature | object function property | `onSubmitTask` |
| 34 | 0 | declaration | export function | `useTaskListWatcher` |
| 133 | 1 | nested feature | method/function body | `useEffect` |
| 141 | 2 | function-valued constant | function constant | `debouncedCheck` |
| 184 | 1 | nested feature | method/function body | `useEffect` |
| 197 | 0 | declaration | function | `findAvailableTask` |
| 213 | 0 | declaration | function | `formatTaskAsPrompt` |

### `hooks/useTasksV2.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `HIDE_DELAY_MS` |
| 17 | 0 | constant/internal value | constant | `DEBOUNCE_MS` |
| 18 | 0 | constant/internal value | constant | `FALLBACK_POLL_MS` |
| 29 | 0 | type/class | class | `TasksV2Store` |
| 118 | 2 | function-valued constant | function constant | `current` |
| 201 | 0 | constant/internal value | constant | `_store` |
| 202 | 0 | declaration | function | `getStore` |
| 208 | 0 | function-valued constant | function constant | `NOOP` |
| 209 | 0 | function-valued constant | function constant | `NOOP_SUBSCRIBE` |
| 210 | 0 | function-valued constant | function constant | `NOOP_SNAPSHOT` |
| 218 | 0 | declaration | export function | `useTasksV2` |
| 236 | 0 | declaration | export function | `useTasksV2WithCollapseEffect` |
| 241 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useTeammateViewAutoExit.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | export function | `useTeammateViewAutoExit` |
| 25 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useTeleportResume.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `TeleportResumeError` |
| 14 | 0 | type/type-alias | export type | `TeleportSource` |
| 15 | 0 | declaration | export function | `useTeleportResume` |

### `hooks/useTerminalSize.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `TerminalSize` |
| 7 | 0 | declaration | export function | `useTerminalSize` |

### `hooks/useTextInput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | type/type-alias | type | `MaybeCursor` |
| 28 | 0 | type/type-alias | type | `InputHandler` |
| 29 | 0 | type/type-alias | type | `InputMapper` |
| 30 | 0 | function-valued constant | function constant | `NOOP_HANDLER` |
| 31 | 0 | declaration | function | `mapInput` |
| 38 | 0 | type/type-alias | export type | `UseTextInputProps` |
| 40 | 1 | nested feature | object function property | `onChange` |
| 53 | 1 | nested feature | object function property | `invert` |
| 54 | 1 | nested feature | object function property | `themeText` |
| 67 | 1 | nested feature | object function property | `onOffsetChange` |
| 73 | 0 | declaration | export function | `useTextInput` |
| 170 | 1 | declaration | function | `handleCtrlD` |
| 180 | 1 | declaration | function | `killToLineEnd` |
| 186 | 1 | declaration | function | `killToLineStart` |
| 192 | 1 | declaration | function | `killWordBefore` |
| 198 | 1 | declaration | function | `yank` |
| 209 | 1 | declaration | function | `handleYankPop` |
| 247 | 1 | declaration | function | `handleEnter` |
| 269 | 1 | declaration | function | `upOrHistoryUp` |
| 293 | 1 | declaration | function | `downOrHistoryDown` |
| 318 | 1 | declaration | function | `mapKey` |
| 416 | 1 | declaration | function | `isKillKey` |
| 427 | 1 | declaration | function | `isYankKey` |
| 431 | 1 | declaration | function | `onInput` |
| 445 | 3 | function-valued constant | function constant | `delCount` |

### `hooks/useTimeout.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `useTimeout` |
| 6 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useTurnDiffs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `TurnFileDiff` |
| 15 | 0 | type/type-alias | export type | `TurnDiff` |
| 27 | 0 | type/type-alias | type | `FileEditResult` |
| 29 | 0 | type/type-alias | type | `TurnDiffCache` |
| 36 | 0 | declaration | function | `isFileEditResult` |
| 49 | 0 | declaration | function | `isFileWriteOutput` |
| 55 | 0 | declaration | function | `countHunkLines` |
| 70 | 0 | declaration | function | `getUserPromptPreview` |
| 79 | 0 | declaration | function | `computeTurnStats` |
| 100 | 0 | declaration | export function | `useTurnDiffs` |

### `hooks/useTypeahead.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 37 | 0 | constant/internal value | constant | `AT_TOKEN_HEAD_RE` |
| 38 | 0 | constant/internal value | constant | `PATH_CHAR_HEAD_RE` |
| 39 | 0 | constant/internal value | constant | `TOKEN_WITH_AT_RE` |
| 40 | 0 | constant/internal value | constant | `TOKEN_WITHOUT_AT_RE` |
| 41 | 0 | constant/internal value | constant | `HAS_AT_SYMBOL_RE` |
| 42 | 0 | constant/internal value | constant | `HASH_CHANNEL_RE` |
| 45 | 0 | declaration | function | `isPathMetadata` |
| 52 | 0 | declaration | function | `getPreservedSelection` |
| 75 | 0 | declaration | function | `buildResumeInputFromSuggestion` |
| 81 | 0 | type/type-alias | type | `Props` |
| 82 | 1 | nested feature | object function property | `onInputChange` |
| 83 | 1 | nested feature | object function property | `onSubmit` |
| 84 | 1 | nested feature | object function property | `setCursorOffset` |
| 105 | 1 | nested feature | object function property | `markAccepted` |
| 108 | 0 | type/type-alias | type | `UseTypeaheadResult` |
| 115 | 1 | nested feature | object function property | `handleKeyDown` |
| 123 | 0 | declaration | export function | `extractSearchToken` |
| 148 | 0 | declaration | export function | `formatReplacementValue` |
| 178 | 0 | declaration | export function | `applyShellSuggestion` |
| 196 | 0 | constant/internal value | constant | `DM_MEMBER_RE` |
| 197 | 0 | declaration | function | `applyTriggerSuggestion` |
| 206 | 0 | constant/internal value | constant | `currentShellCompletionAbortController` |
| 211 | 0 | declaration | async function | `generateBashSuggestions` |
| 237 | 0 | declaration | export function | `applyDirectorySuggestion` |
| 261 | 0 | declaration | export function | `extractCompletionToken` |
| 326 | 0 | declaration | function | `extractCommandNameAndArgs` |
| 343 | 0 | declaration | function | `hasCommandWithArguments` |
| 353 | 0 | declaration | export function | `useTypeahead` |
| 494 | 1 | nested feature | method/function body | `useEffect` |
| 598 | 3 | function-valued constant | function constant | `partialName` |
| 876 | 3 | function-valued constant | function constant | `inputSnapshot` |
| 893 | 1 | nested feature | method/function body | `useEffect` |
| 1280 | 1 | declaration | function | `acceptSuggestionText` |
| 1294 | 1 | function-valued constant | function constant | `handleKeyDown` |
| 1368 | 1 | nested feature | method/function body | `useInput` |

### `hooks/useUpdateNotification.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `getSemverPart` |
| 8 | 0 | declaration | export function | `shouldShowUpdateNotification` |
| 16 | 0 | declaration | export function | `useUpdateNotification` |

### `hooks/useVimInput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 1 | type/type-alias | type | `OperatorContext` |
| 22 | 1 | type/type-alias | type | `PersistentState` |
| 23 | 1 | type/type-alias | type | `RecordedChange` |
| 24 | 1 | type/type-alias | type | `VimState` |
| 28 | 0 | type/type-alias | type | `UseVimInputProps` |
| 34 | 0 | declaration | export function | `useVimInput` |
| 82 | 1 | declaration | function | `createOperatorContext` |
| 89 | 3 | nested feature | object function property | `setText` |
| 90 | 3 | nested feature | object function property | `setOffset` |
| 91 | 3 | nested feature | object function property | `enterInsert` |
| 92 | 3 | nested feature | object function property | `getRegister` |
| 93 | 3 | nested feature | object function property | `setRegister` |
| 97 | 3 | nested feature | object function property | `getLastFind` |
| 98 | 3 | nested feature | object function property | `setLastFind` |
| 109 | 1 | declaration | function | `replayLastChange` |
| 175 | 1 | declaration | function | `handleVimInput` |

### `hooks/useVirtualScroll.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | constant/internal value | constant | `DEFAULT_ESTIMATE` |
| 24 | 0 | constant/internal value | constant | `OVERSCAN_ROWS` |
| 26 | 0 | constant/internal value | constant | `COLD_START_COUNT` |
| 37 | 0 | constant/internal value | constant | `SCROLL_QUANTUM` |
| 45 | 0 | constant/internal value | constant | `PESSIMISTIC_HEIGHT` |
| 47 | 0 | constant/internal value | constant | `MAX_MOUNTED_ITEMS` |
| 57 | 0 | constant/internal value | constant | `SLIDE_STEP` |
| 59 | 0 | function-valued constant | function constant | `NOOP_UNSUB` |
| 61 | 0 | type/type-alias | export type | `VirtualScrollResult` |
| 72 | 1 | nested feature | object function property | `measureRef` |
| 99 | 1 | nested feature | object function property | `getItemTop` |
| 105 | 1 | nested feature | object function property | `getItemElement` |
| 107 | 1 | nested feature | object function property | `getItemHeight` |
| 117 | 1 | nested feature | object function property | `scrollToIndex` |
| 142 | 0 | declaration | export function | `useVirtualScroll` |
| 233 | 1 | nested feature | method/function body | `useSyncExternalStore` |
| 272 | 1 | nested feature | method/function body | `useMemo` |
| 406 | 5 | function-valued constant | function constant | `m` |
| 546 | 2 | function-valued constant | function constant | `mid` |
| 591 | 1 | nested feature | method/function body | `useLayoutEffect` |
| 619 | 1 | nested feature | method/function body | `useLayoutEffect` |

### `hooks/useVoice.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 19 | 1 | type/type-alias | type | `FinalizeSource` |
| 21 | 1 | type/type-alias | type | `VoiceStreamConnection` |
| 32 | 0 | constant/internal value | constant | `DEFAULT_STT_LANGUAGE` |
| 42 | 0 | constant/internal value | constant | `LANGUAGE_NAME_TO_CODE` |
| 93 | 0 | constant/internal value | constant | `SUPPORTED_LANGUAGE_CODES` |
| 121 | 0 | declaration | export function | `normalizeLanguageForSTT` |
| 140 | 0 | type/type-alias | type | `VoiceModule` |
| 141 | 0 | constant/internal value | constant | `voiceModule` |
| 143 | 0 | type/type-alias | type | `VoiceState` |
| 145 | 0 | type/type-alias | type | `UseVoiceOptions` |
| 146 | 1 | nested feature | object function property | `onTranscript` |
| 152 | 0 | type/type-alias | type | `UseVoiceReturn` |
| 154 | 1 | nested feature | object function property | `handleKeyEvent` |
| 160 | 0 | constant/internal value | constant | `RELEASE_TIMEOUT_MS` |
| 171 | 0 | constant/internal value | constant | `REPEAT_FALLBACK_MS` |
| 172 | 0 | constant/exported value | export constant | `FIRST_PRESS_FALLBACK_MS` |
| 177 | 0 | constant/internal value | constant | `FOCUS_SILENCE_TIMEOUT_MS` |
| 180 | 0 | constant/internal value | constant | `AUDIO_LEVEL_BARS` |
| 185 | 0 | declaration | export function | `computeLevel` |
| 191 | 2 | function-valued constant | function constant | `sample` |
| 199 | 0 | declaration | export function | `useVoice` |
| 275 | 1 | declaration | function | `updateState` |
| 322 | 1 | declaration | function | `finishRecording` |
| 359 | 2 | function-valued constant | function constant | `isStale` |
| 410 | 6 | nested feature | object function property | `onTranscript` |
| 417 | 6 | nested feature | object function property | `onError` |
| 418 | 6 | nested feature | object function property | `onClose` |
| 419 | 6 | nested feature | object function property | `onReady` |
| 530 | 1 | nested feature | method/function body | `useEffect` |
| 542 | 1 | declaration | function | `armFocusSilenceTimer` |
| 576 | 1 | nested feature | method/function body | `useEffect` |
| 594 | 3 | function-valued constant | function constant | `beginFocusRecording` |
| 633 | 1 | declaration | async function | `startRecordingSession` |
| 777 | 2 | function-valued constant | function constant | `isStale` |
| 779 | 2 | function-valued constant | function constant | `attemptConnect` |
| 783 | 4 | nested feature | object function property | `onTranscript` |
| 841 | 4 | nested feature | object function property | `onError` |
| 904 | 4 | nested feature | object function property | `onClose` |
| 907 | 4 | nested feature | object function property | `onReady` |
| 1130 | 1 | nested feature | method/function body | `useEffect` |

### `hooks/useVoiceEnabled.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `useVoiceEnabled` |

### `hooks/useVoiceIntegration.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 2 | nested feature | object function property | `onTranscript` |
| 31 | 2 | nested feature | object function property | `handleKeyEvent` |
| 39 | 0 | constant/internal value | constant | `RAPID_KEY_GAP_MS` |
| 46 | 0 | constant/internal value | constant | `MODIFIER_FIRST_PRESS_FALLBACK_MS` |
| 51 | 0 | constant/internal value | constant | `HOLD_THRESHOLD` |
| 54 | 0 | constant/internal value | constant | `WARMUP_THRESHOLD` |
| 61 | 0 | declaration | function | `matchesKeyboardEvent` |
| 79 | 0 | constant/internal value | constant | `DEFAULT_VOICE_KEYSTROKE` |
| 87 | 0 | type/type-alias | type | `InsertTextHandle` |
| 88 | 1 | nested feature | object function property | `insert` |
| 89 | 1 | nested feature | object function property | `setInputWithCursor` |
| 92 | 0 | type/type-alias | type | `UseVoiceIntegrationArgs` |
| 97 | 0 | type/type-alias | type | `InterimRange` |
| 101 | 0 | type/type-alias | type | `StripOpts` |
| 110 | 0 | type/type-alias | type | `UseVoiceIntegrationResult` |
| 112 | 1 | nested feature | object function property | `stripTrailing` |
| 114 | 1 | nested feature | object function property | `resetAnchor` |
| 115 | 1 | nested feature | object function property | `handleKeyEvent` |
| 118 | 0 | declaration | export function | `useVoiceIntegration` |
| 227 | 1 | type member | interface/type method signature | `useVoiceState` |
| 230 | 1 | type member | interface/type method signature | `useVoiceState` |
| 234 | 1 | nested feature | method/function body | `useEffect` |
| 253 | 1 | nested feature | method/function body | `useEffect` |
| 313 | 2 | nested feature | object function property | `onError` |
| 373 | 0 | declaration | export function | `useVoiceKeybindingHandler` |
| 379 | 1 | nested feature | object function property | `voiceHandleKeyEvent` |
| 380 | 1 | nested feature | object function property | `stripTrailing` |
| 381 | 1 | nested feature | object function property | `resetAnchor` |
| 384 | 1 | nested feature | object function property | `handleKeyDown` |
| 394 | 1 | type member | interface/type method signature | `useVoiceState` |
| 453 | 1 | nested feature | method/function body | `useEffect` |
| 468 | 1 | function-valued constant | function constant | `handleKeyDown` |
| 653 | 1 | nested feature | method/function body | `useInput` |
| 673 | 0 | declaration | export function | `VoiceKeybindingHandler` |

### `ink/Ansi.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `Props` |
| 12 | 0 | type/type-alias | type | `SpanProps` |
| 32 | 0 | constant/exported value | export constant | `Ansi` |
| 110 | 0 | type/type-alias | type | `Span` |
| 118 | 0 | declaration | function | `parseToSpans` |
| 158 | 0 | declaration | function | `textStyleToSpanProps` |
| 174 | 0 | constant/internal value | constant | `NAMED_COLOR_MAP` |
| 196 | 0 | declaration | function | `colorToString` |
| 212 | 0 | declaration | function | `propsEqual` |
| 215 | 0 | declaration | function | `hasAnyProps` |
| 218 | 0 | declaration | function | `hasAnyTextProps` |
| 223 | 0 | type/type-alias | type | `BaseTextStyleProps` |
| 233 | 0 | declaration | function | `StyledText` |

### `ink/bidi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | type/type-alias | type | `ClusteredChar` |
| 29 | 0 | declaration | function | `needsBidi` |
| 39 | 0 | declaration | function | `getBidi` |
| 53 | 0 | declaration | export function | `reorderBidi` |
| 107 | 0 | declaration | function | `reverseRange` |
| 117 | 0 | declaration | function | `reverseRangeNumbers` |
| 131 | 0 | declaration | function | `hasRTLCharacters` |

### `ink/clearTerminal.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/internal value | constant | `CURSOR_HOME_WINDOWS` |
| 16 | 0 | declaration | function | `isWindowsTerminal` |
| 20 | 0 | declaration | function | `isMintty` |
| 32 | 0 | declaration | function | `isModernWindowsTerminal` |
| 59 | 0 | declaration | export function | `getClearTerminalSequence` |
| 74 | 0 | constant/exported value | export constant | `clearTerminal` |

### `ink/colorize.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | declaration | function | `boostChalkLevelForXtermJs` |
| 47 | 0 | declaration | function | `clampChalkLevelForTmux` |
| 61 | 0 | constant/exported value | export constant | `CHALK_BOOSTED_FOR_XTERMJS` |
| 62 | 0 | constant/exported value | export constant | `CHALK_CLAMPED_FOR_TMUX` |
| 64 | 0 | type/type-alias | export type | `ColorType` |
| 66 | 0 | constant/internal value | constant | `RGB_REGEX` |
| 67 | 0 | constant/internal value | constant | `ANSI_REGEX` |
| 69 | 0 | function-valued constant | export function constant | `colorize` |
| 176 | 0 | declaration | export function | `applyTextStyles` |
| 226 | 0 | declaration | export function | `applyColor` |

### `ink/components/AlternateScreen.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | type | `Props` |
| 33 | 0 | declaration | export function | `AlternateScreen` |

### `ink/components/App.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 0 | constant/internal value | constant | `SUPPORTS_SUSPEND` |
| 35 | 0 | constant/internal value | constant | `STDIN_RESUME_GAP_MS` |
| 36 | 0 | type/type-alias | type | `Props` |
| 92 | 0 | constant/internal value | constant | `MULTI_CLICK_TIMEOUT_MS` |
| 93 | 0 | constant/internal value | constant | `MULTI_CLICK_DISTANCE` |
| 94 | 0 | type/type-alias | type | `State` |
| 101 | 0 | default export | export default | `default` |
| 103 | 1 | nested feature | method/function body | `getDerivedStateFromError` |
| 151 | 1 | nested feature | method/function body | `isRawModeSupported` |
| 154 | 1 | nested feature | method/function body | `render` |
| 181 | 1 | nested feature | method/function body | `componentDidMount` |
| 187 | 1 | nested feature | method/function body | `componentWillUnmount` |
| 206 | 1 | nested feature | method/function body | `componentDidCatch` |
| 253 | 4 | nested feature | method/function body | `setImmediate` |
| 416 | 2 | function-valued constant | function constant | `resumeHandler` |
| 444 | 0 | declaration | function | `processKeysInBatch` |
| 515 | 0 | declaration | export function | `handleMouseEvent` |

### `ink/components/AppContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `Props` |
| 14 | 0 | constant/internal value | constant | `AppContext` |
| 15 | 1 | nested feature | method/function body | `exit` |
| 21 | 0 | default export | export default | `default` |

### `ink/components/Box.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `Props` |
| 51 | 0 | declaration | function | `Box` |
| 213 | 0 | default export | export default | `default` |

### `ink/components/Button.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | type | `ButtonState` |
| 15 | 0 | type/type-alias | export type | `Props` |
| 20 | 1 | nested feature | object function property | `onAction` |
| 37 | 1 | nested feature | object function property | `children` |
| 39 | 0 | declaration | function | `Button` |
| 187 | 0 | declaration | function | `_temp` |
| 190 | 0 | default export | export default | `default` |
| 191 | 0 | re-export | type re-export | `ButtonState` |

### `ink/components/ClockContext.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | export type | `Clock` |
| 6 | 1 | nested feature | object function property | `subscribe` |
| 7 | 1 | nested feature | object function property | `now` |
| 8 | 1 | nested feature | object function property | `setTickInterval` |
| 10 | 0 | declaration | export function | `createClock` |
| 18 | 1 | declaration | function | `tick` |
| 24 | 1 | declaration | function | `updateInterval` |
| 41 | 2 | nested feature | method/function body | `subscribe` |
| 49 | 2 | nested feature | method/function body | `now` |
| 62 | 2 | nested feature | method/function body | `setTickInterval` |
| 69 | 0 | constant/exported value | export constant | `ClockContext` |
| 70 | 0 | constant/internal value | constant | `BLURRED_TICK_INTERVAL_MS` |
| 75 | 0 | declaration | export function | `ClockProvider` |
| 109 | 0 | declaration | function | `_temp` |

### `ink/components/CursorDeclarationContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `CursorDeclaration` |
| 23 | 0 | type/type-alias | export type | `CursorDeclarationSetter` |
| 28 | 0 | constant/internal value | constant | `CursorDeclarationContext` |
| 32 | 0 | default export | export default | `default` |

### `ink/components/ErrorOverview.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | function-valued constant | function constant | `cleanupPath` |
| 16 | 0 | declaration | function | `getStackUtils` |
| 25 | 0 | type/type-alias | type | `Props` |
| 28 | 0 | declaration | export default function | `ErrorOverview` |

### `ink/components/Link.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `Props` |
| 11 | 0 | declaration | export default function | `Link` |

### `ink/components/Newline.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `Props` |
| 15 | 0 | declaration | export default function | `Newline` |

### `ink/components/NoSelect.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | type | `Props` |
| 35 | 0 | declaration | export function | `NoSelect` |

### `ink/components/RawAnsi.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `Props` |
| 28 | 0 | declaration | export function | `RawAnsi` |

### `ink/components/ScrollBox.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `ScrollBoxHandle` |
| 11 | 1 | nested feature | object function property | `scrollTo` |
| 12 | 1 | nested feature | object function property | `scrollBy` |
| 20 | 1 | nested feature | object function property | `scrollToElement` |
| 21 | 1 | nested feature | object function property | `scrollToBottom` |
| 22 | 1 | nested feature | object function property | `getScrollTop` |
| 23 | 1 | nested feature | object function property | `getPendingDelta` |
| 24 | 1 | nested feature | object function property | `getScrollHeight` |
| 31 | 1 | nested feature | object function property | `getFreshScrollHeight` |
| 32 | 1 | nested feature | object function property | `getViewportHeight` |
| 37 | 1 | nested feature | object function property | `getViewportTop` |
| 45 | 1 | nested feature | object function property | `isSticky` |
| 52 | 1 | nested feature | object function property | `subscribe` |
| 61 | 1 | nested feature | object function property | `setClampBounds` |
| 63 | 0 | type/type-alias | export type | `ScrollBoxProps` |
| 82 | 0 | declaration | function | `ScrollBox` |
| 100 | 1 | function-valued constant | function constant | `notify` |
| 103 | 1 | declaration | function | `scrollMutated` |
| 113 | 2 | nested feature | method/function body | `queueMicrotask` |
| 118 | 1 | nested feature | method/function body | `useImperativeHandle` |
| 119 | 2 | nested feature | method/function body | `scrollTo` |
| 130 | 2 | nested feature | method/function body | `scrollToElement` |
| 141 | 2 | nested feature | method/function body | `scrollBy` |
| 153 | 2 | nested feature | method/function body | `scrollToBottom` |
| 162 | 2 | nested feature | method/function body | `getScrollTop` |
| 165 | 2 | nested feature | method/function body | `getPendingDelta` |
| 171 | 2 | nested feature | method/function body | `getScrollHeight` |
| 174 | 2 | nested feature | method/function body | `getFreshScrollHeight` |
| 178 | 2 | nested feature | method/function body | `getViewportHeight` |
| 181 | 2 | nested feature | method/function body | `getViewportTop` |
| 184 | 2 | nested feature | method/function body | `isSticky` |
| 189 | 2 | nested feature | method/function body | `subscribe` |
| 193 | 2 | nested feature | method/function body | `setClampBounds` |
| 236 | 0 | default export | export default | `default` |

### `ink/components/Spacer.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export default function | `Spacer` |

### `ink/components/StdinContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | export type | `Props` |
| 35 | 0 | constant/internal value | constant | `StdinContext` |
| 39 | 1 | nested feature | method/function body | `setRawMode` |
| 49 | 0 | default export | export default | `default` |

### `ink/components/TerminalFocusContext.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | re-export | type re-export | `TerminalFocusState` |
| 5 | 0 | type/type-alias | export type | `TerminalFocusContextProps` |
| 9 | 0 | constant/internal value | constant | `TerminalFocusContext` |
| 20 | 0 | declaration | export function | `TerminalFocusProvider` |
| 51 | 0 | default export | export default | `default` |

### `ink/components/TerminalSizeContext.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | type/type-alias | export type | `TerminalSize` |
| 6 | 0 | constant/exported value | export constant | `TerminalSizeContext` |

### `ink/components/Text.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | type | `BaseProps` |
| 49 | 0 | type/type-alias | type | `WeightProps` |
| 59 | 0 | type/type-alias | export type | `Props` |
| 60 | 0 | constant/internal value | constant | `memoizedStylesForWrap` |
| 114 | 0 | declaration | export default function | `Text` |

### `ink/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/exported value | export constant | `FRAME_INTERVAL_MS` |

### `ink/dom.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | type | `InkNode` |
| 18 | 0 | type/type-alias | export type | `TextName` |
| 19 | 0 | type/type-alias | export type | `ElementNames` |
| 28 | 0 | type/type-alias | export type | `NodeNames` |
| 31 | 0 | type/type-alias | export type | `DOMElement` |
| 93 | 0 | type/type-alias | export type | `TextNode` |
| 99 | 0 | type/type-alias | export type | `DOMNode` |
| 108 | 0 | type/type-alias | export type | `DOMNodeAttribute` |
| 110 | 0 | function-valued constant | export function constant | `createNode` |
| 134 | 0 | function-valued constant | export function constant | `appendChildNode` |
| 155 | 0 | function-valued constant | export function constant | `insertBeforeNode` |
| 204 | 0 | function-valued constant | export function constant | `removeChildNode` |
| 225 | 0 | declaration | function | `collectRemovedRects` |
| 247 | 0 | function-valued constant | export function constant | `setAttribute` |
| 266 | 0 | function-valued constant | export function constant | `setStyle` |
| 276 | 0 | function-valued constant | export function constant | `setTextStyles` |
| 291 | 0 | declaration | function | `stylesEqual` |
| 295 | 0 | declaration | function | `shallowEqual` |
| 318 | 0 | function-valued constant | export function constant | `createTextNode` |
| 332 | 0 | function-valued constant | function constant | `measureTextNode` |
| 379 | 0 | function-valued constant | function constant | `measureRawAnsiNode` |
| 393 | 0 | function-valued constant | export function constant | `markDirty` |
| 419 | 0 | function-valued constant | export function constant | `scheduleRenderFrom` |
| 425 | 0 | function-valued constant | export function constant | `setTextNodeValue` |
| 439 | 0 | declaration | function | `isDOMElement` |
| 446 | 0 | function-valued constant | export function constant | `clearYogaNodeReferences` |
| 465 | 0 | declaration | export function | `findOwnerChainAtRow` |
| 470 | 1 | declaration | function | `walk` |

### `ink/events/click-event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/class | export class | `ClickEvent` |
| 32 | 1 | nested feature | method/function body | `constructor` |

### `ink/events/dispatcher.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | type | `DispatchListener` |
| 15 | 1 | nested feature | object function property | `handler` |
| 19 | 0 | declaration | function | `getHandler` |
| 46 | 0 | declaration | function | `collectListeners` |
| 87 | 0 | declaration | function | `processDispatchQueue` |
| 122 | 0 | declaration | function | `getEventPriority` |
| 142 | 0 | type/type-alias | type | `DiscreteUpdates` |
| 161 | 0 | type/class | export class | `Dispatcher` |
| 171 | 1 | nested feature | method/function body | `resolveEventPriority` |
| 185 | 1 | nested feature | method/function body | `dispatch` |
| 207 | 1 | nested feature | method/function body | `dispatchDiscrete` |
| 224 | 1 | nested feature | method/function body | `dispatchContinuous` |

### `ink/events/emitter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/class | export class | `EventEmitter` |
| 7 | 1 | nested feature | method/function body | `constructor` |
| 15 | 1 | nested feature | method/function body | `emit` |

### `ink/events/event-handlers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `KeyboardEventHandler` |
| 8 | 0 | type/type-alias | type | `FocusEventHandler` |
| 9 | 0 | type/type-alias | type | `PasteEventHandler` |
| 10 | 0 | type/type-alias | type | `ResizeEventHandler` |
| 11 | 0 | type/type-alias | type | `ClickEventHandler` |
| 12 | 0 | type/type-alias | type | `HoverEventHandler` |
| 21 | 0 | type/type-alias | export type | `EventHandlerProps` |
| 60 | 0 | constant/exported value | export constant | `EVENT_HANDLER_PROPS` |

### `ink/events/event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/class | export class | `Event` |
| 4 | 1 | nested feature | method/function body | `didStopImmediatePropagation` |
| 8 | 1 | nested feature | method/function body | `stopImmediatePropagation` |

### `ink/events/focus-event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/class | export class | `FocusEvent` |

### `ink/events/input-event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `Key` |
| 27 | 0 | declaration | function | `parseKey` |
| 192 | 0 | type/class | export class | `InputEvent` |
| 197 | 1 | nested feature | method/function body | `constructor` |

### `ink/events/keyboard-event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/class | export class | `KeyboardEvent` |
| 20 | 1 | nested feature | method/function body | `constructor` |
| 32 | 0 | declaration | function | `keyFromParsed` |

### `ink/events/terminal-event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `EventPhase` |
| 5 | 0 | type/type-alias | type | `TerminalEventInit` |
| 19 | 0 | type/class | export class | `TerminalEvent` |
| 31 | 1 | nested feature | method/function body | `constructor` |
| 39 | 1 | method/accessor | get accessor | `target` |
| 43 | 1 | method/accessor | get accessor | `currentTarget` |
| 47 | 1 | method/accessor | get accessor | `eventPhase` |
| 51 | 1 | method/accessor | get accessor | `defaultPrevented` |
| 55 | 1 | nested feature | method/function body | `stopPropagation` |
| 59 | 1 | nested feature | method/function body | `stopImmediatePropagation` |
| 64 | 1 | nested feature | method/function body | `preventDefault` |
| 73 | 1 | nested feature | method/function body | `_setTarget` |
| 78 | 1 | nested feature | method/function body | `_setCurrentTarget` |
| 83 | 1 | nested feature | method/function body | `_setEventPhase` |
| 88 | 1 | nested feature | method/function body | `_isPropagationStopped` |
| 93 | 1 | nested feature | method/function body | `_isImmediatePropagationStopped` |
| 101 | 1 | nested feature | method/function body | `_prepareForTarget` |
| 104 | 0 | type/type-alias | export type | `EventTarget` |

### `ink/events/terminal-focus-event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `TerminalFocusEventType` |
| 12 | 0 | type/class | export class | `TerminalFocusEvent` |
| 15 | 1 | nested feature | method/function body | `constructor` |

### `ink/focus.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `MAX_FOCUS_STACK` |
| 15 | 0 | type/class | export class | `FocusManager` |
| 22 | 1 | nested feature | object function property | `dispatchFocusEvent` |
| 27 | 1 | nested feature | method/function body | `focus` |
| 44 | 1 | nested feature | method/function body | `blur` |
| 57 | 1 | nested feature | method/function body | `handleNodeRemoved` |
| 84 | 1 | nested feature | method/function body | `handleAutoFocus` |
| 88 | 1 | nested feature | method/function body | `handleClickFocus` |
| 94 | 1 | nested feature | method/function body | `enable` |
| 98 | 1 | nested feature | method/function body | `disable` |
| 102 | 1 | nested feature | method/function body | `focusNext` |
| 106 | 1 | nested feature | method/function body | `focusPrevious` |
| 110 | 1 | nested feature | method/function body | `moveFocus` |
| 134 | 0 | declaration | function | `collectTabbable` |
| 140 | 0 | declaration | function | `walkTree` |
| 153 | 0 | declaration | function | `isInTree` |
| 166 | 0 | declaration | export function | `getRootNode` |
| 179 | 0 | declaration | export function | `getFocusManager` |

### `ink/frame.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `CharPool` |
| 7 | 1 | type/type-alias | type | `HyperlinkPool` |
| 8 | 1 | type/type-alias | type | `Screen` |
| 9 | 1 | type/type-alias | type | `StylePool` |
| 12 | 0 | type/type-alias | export type | `Frame` |
| 22 | 0 | declaration | export function | `emptyFrame` |
| 36 | 0 | type/type-alias | export type | `FlickerReason` |
| 38 | 0 | type/type-alias | export type | `FrameEvent` |
| 73 | 0 | type/type-alias | export type | `Patch` |
| 94 | 0 | type/type-alias | export type | `Diff` |
| 105 | 0 | declaration | export function | `shouldClearScreen` |

### `ink/get-max-width.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | function-valued constant | function constant | `getMaxWidth` |
| 27 | 0 | default export | export default | `default` |

### `ink/hit-test.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export function | `hitTest` |
| 49 | 0 | declaration | export function | `dispatchClick` |
| 102 | 0 | declaration | export function | `dispatchHover` |

### `ink/hooks/use-animation-frame.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | declaration | export function | `useAnimationFrame` |
| 39 | 1 | nested feature | method/function body | `useEffect` |
| 44 | 2 | function-valued constant | function constant | `onChange` |

### `ink/hooks/use-app.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | function-valued constant | function constant | `useApp` |
| 8 | 0 | default export | export default | `default` |

### `ink/hooks/use-declared-cursor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | declaration | export function | `useDeclaredCursor` |
| 54 | 1 | nested feature | method/function body | `useLayoutEffect` |
| 66 | 1 | nested feature | method/function body | `useLayoutEffect` |

### `ink/hooks/use-input.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | type | `Handler` |
| 8 | 0 | type/type-alias | type | `Options` |
| 42 | 0 | function-valued constant | function constant | `useInput` |
| 50 | 1 | nested feature | method/function body | `useLayoutEffect` |
| 83 | 1 | nested feature | method/function body | `useEffect` |
| 92 | 0 | default export | export default | `default` |

### `ink/hooks/use-interval.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `useAnimationTimer` |
| 17 | 1 | nested feature | method/function body | `useEffect` |
| 22 | 2 | function-valued constant | function constant | `onChange` |
| 43 | 0 | declaration | export function | `useInterval` |
| 52 | 1 | nested feature | method/function body | `useEffect` |
| 57 | 2 | function-valued constant | function constant | `onChange` |

### `ink/hooks/use-search-highlight.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export function | `useSearchHighlight` |
| 19 | 1 | nested feature | object function property | `setQuery` |
| 24 | 1 | nested feature | object function property | `scanElement` |
| 42 | 4 | nested feature | object function property | `setQuery` |
| 43 | 4 | nested feature | object function property | `scanElement` |
| 44 | 4 | nested feature | object function property | `setPositions` |
| 48 | 3 | nested feature | object function property | `setQuery` |
| 49 | 3 | nested feature | object function property | `scanElement` |
| 50 | 3 | nested feature | object function property | `setPositions` |

### `ink/hooks/use-selection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `FocusMove` |
| 6 | 1 | type/type-alias | type | `SelectionState` |
| 14 | 0 | declaration | export function | `useSelection` |
| 15 | 1 | nested feature | object function property | `copySelection` |
| 17 | 1 | nested feature | object function property | `copySelectionNoClear` |
| 18 | 1 | nested feature | object function property | `clearSelection` |
| 19 | 1 | nested feature | object function property | `hasSelection` |
| 21 | 1 | nested feature | object function property | `getState` |
| 23 | 1 | nested feature | object function property | `subscribe` |
| 25 | 1 | nested feature | object function property | `shiftAnchor` |
| 30 | 1 | nested feature | object function property | `shiftSelection` |
| 33 | 1 | nested feature | object function property | `moveFocus` |
| 44 | 1 | nested feature | object function property | `setSelectionBgColor` |
| 57 | 4 | nested feature | object function property | `copySelection` |
| 58 | 4 | nested feature | object function property | `copySelectionNoClear` |
| 59 | 4 | nested feature | object function property | `clearSelection` |
| 60 | 4 | nested feature | object function property | `hasSelection` |
| 61 | 4 | nested feature | object function property | `getState` |
| 62 | 4 | nested feature | object function property | `subscribe` |
| 63 | 4 | nested feature | object function property | `shiftAnchor` |
| 64 | 4 | nested feature | object function property | `shiftSelection` |
| 65 | 4 | nested feature | object function property | `moveFocus` |
| 66 | 4 | nested feature | object function property | `captureScrolledRows` |
| 67 | 4 | nested feature | object function property | `setSelectionBgColor` |
| 71 | 3 | nested feature | object function property | `copySelection` |
| 72 | 3 | nested feature | object function property | `copySelectionNoClear` |
| 73 | 3 | nested feature | object function property | `clearSelection` |
| 74 | 3 | nested feature | object function property | `hasSelection` |
| 75 | 3 | nested feature | object function property | `getState` |
| 76 | 3 | nested feature | object function property | `subscribe` |
| 77 | 3 | nested feature | object function property | `shiftAnchor` |
| 79 | 3 | nested feature | object function property | `shiftSelection` |
| 81 | 3 | nested feature | object function property | `moveFocus` |
| 82 | 3 | nested feature | object function property | `captureScrolledRows` |
| 84 | 3 | nested feature | object function property | `setSelectionBgColor` |
| 89 | 0 | function-valued constant | function constant | `NO_SUBSCRIBE` |
| 90 | 0 | function-valued constant | function constant | `ALWAYS_FALSE` |
| 97 | 0 | declaration | export function | `useHasSelection` |

### `ink/hooks/use-stdin.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | function-valued constant | function constant | `useStdin` |
| 8 | 0 | default export | export default | `default` |

### `ink/hooks/use-tab-status.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `TabStatusKind` |
| 13 | 0 | function-valued constant | function constant | `rgb` |
| 53 | 0 | declaration | export function | `useTabStatus` |
| 57 | 1 | nested feature | method/function body | `useEffect` |

### `ink/hooks/use-terminal-focus.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `useTerminalFocus` |

### `ink/hooks/use-terminal-title.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | export function | `useTerminalTitle` |
| 20 | 1 | nested feature | method/function body | `useEffect` |

### `ink/hooks/use-terminal-viewport.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | type | `ViewportEntry` |
| 29 | 0 | declaration | export function | `useTerminalViewport` |
| 46 | 1 | nested feature | method/function body | `useLayoutEffect` |

### `ink/ink.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 45 | 0 | constant/internal value | constant | `ALT_SCREEN_ANCHOR_CURSOR` |
| 50 | 0 | constant/internal value | constant | `CURSOR_HOME_PATCH` |
| 54 | 0 | constant/internal value | constant | `ERASE_THEN_HOME_PATCH` |
| 61 | 0 | declaration | function | `makeAltScreenParkPatch` |
| 67 | 0 | type/type-alias | export type | `Options` |
| 76 | 0 | default export | export default | `default` |
| 180 | 1 | nested feature | method/function body | `constructor` |
| 212 | 2 | function-valued constant | function constant | `deferredRender` |
| 347 | 1 | nested feature | object function property | `resolveExitPromise` |
| 348 | 1 | nested feature | object function property | `rejectExitPromise` |
| 349 | 1 | nested feature | object function property | `unsubscribeExit` |
| 357 | 1 | nested feature | method/function body | `enterAlternateScreen` |
| 392 | 1 | nested feature | method/function body | `exitAlternateScreen` |
| 420 | 1 | nested feature | method/function body | `onRender` |
| 790 | 1 | nested feature | method/function body | `pause` |
| 797 | 1 | nested feature | method/function body | `resume` |
| 807 | 1 | nested feature | method/function body | `repaint` |
| 825 | 1 | nested feature | method/function body | `forceRedraw` |
| 850 | 1 | nested feature | method/function body | `invalidatePrevFrame` |
| 861 | 1 | nested feature | method/function body | `setAltScreenActive` |
| 871 | 1 | method/accessor | get accessor | `isAltScreenActive` |
| 932 | 1 | nested feature | method/function body | `detachForShutdown` |
| 953 | 1 | nested feature | method/function body | `drainStdin` |
| 964 | 1 | nested feature | method/function body | `reenterAltScreen` |
| 984 | 1 | nested feature | method/function body | `resetFramesForAltScreen` |
| 987 | 2 | function-valued constant | function constant | `blank` |
| 1016 | 1 | nested feature | method/function body | `copySelectionNoClear` |
| 1033 | 1 | nested feature | method/function body | `copySelection` |
| 1042 | 1 | nested feature | method/function body | `clearTextSelection` |
| 1055 | 1 | nested feature | method/function body | `setSearchHighlight` |
| 1071 | 1 | nested feature | method/function body | `scanElementSubtree` |
| 1131 | 1 | nested feature | method/function body | `setSelectionBgColor` |
| 1157 | 1 | nested feature | method/function body | `captureScrolledRows` |
| 1168 | 1 | nested feature | method/function body | `shiftSelectionForScroll` |
| 1188 | 1 | nested feature | method/function body | `moveSelectionFocus` |
| 1236 | 1 | nested feature | method/function body | `hasTextSelection` |
| 1244 | 1 | nested feature | method/function body | `subscribeToSelectionChange` |
| 1248 | 1 | nested feature | method/function body | `notifySelectionChange` |
| 1260 | 1 | nested feature | method/function body | `dispatchClick` |
| 1265 | 1 | nested feature | method/function body | `dispatchHover` |
| 1269 | 1 | nested feature | method/function body | `dispatchKeyboardEvent` |
| 1293 | 1 | nested feature | method/function body | `getHyperlinkAt` |
| 1310 | 1 | nested feature | object function property | `onHyperlinkClick` |
| 1317 | 1 | nested feature | method/function body | `openHyperlink` |
| 1328 | 1 | nested feature | method/function body | `handleMultiClick` |
| 1348 | 1 | nested feature | method/function body | `handleSelectionDrag` |
| 1363 | 2 | nested feature | object function property | `listener` |
| 1366 | 1 | nested feature | method/function body | `suspendStdin` |
| 1387 | 0 | constant/internal value | constant | `stdinWithRaw` |
| 1575 | 1 | function-valued constant | function constant | `toDebug` |
| 1576 | 1 | function-valued constant | function constant | `toError` |
| 1608 | 1 | function-valued constant | function constant | `intercept` |
| 1664 | 0 | declaration | export function | `drainStdin` |
| 1721 | 0 | constant/internal value | constant | `CONSOLE_STDOUT_METHODS` |
| 1722 | 0 | constant/internal value | constant | `CONSOLE_STDERR_METHODS` |

### `ink/instances.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `instances` |
| 10 | 0 | default export | export default | `default` |

### `ink/layout/engine.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `createLayoutNode` |

### `ink/layout/geometry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | export type | `Point` |
| 6 | 0 | type/type-alias | export type | `Size` |
| 11 | 0 | type/type-alias | export type | `Rectangle` |
| 14 | 0 | type/type-alias | export type | `Edges` |
| 22 | 0 | declaration | export function | `edges` |
| 23 | 0 | declaration | export function | `edges` |
| 24 | 0 | declaration | export function | `edges` |
| 30 | 0 | declaration | export function | `edges` |
| 41 | 0 | declaration | export function | `addEdges` |
| 51 | 0 | constant/exported value | export constant | `ZERO_EDGES` |
| 54 | 0 | declaration | export function | `resolveEdges` |
| 63 | 0 | declaration | export function | `unionRect` |
| 71 | 0 | declaration | export function | `clampRect` |
| 84 | 0 | declaration | export function | `withinBounds` |
| 93 | 0 | declaration | export function | `clamp` |

### `ink/layout/node.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `LayoutEdge` |
| 15 | 0 | type/type-alias | export type | `LayoutEdge` |
| 17 | 0 | constant/exported value | export constant | `LayoutGutter` |
| 22 | 0 | type/type-alias | export type | `LayoutGutter` |
| 24 | 0 | constant/exported value | export constant | `LayoutDisplay` |
| 28 | 0 | type/type-alias | export type | `LayoutDisplay` |
| 30 | 0 | constant/exported value | export constant | `LayoutFlexDirection` |
| 36 | 0 | type/type-alias | export type | `LayoutFlexDirection` |
| 39 | 0 | constant/exported value | export constant | `LayoutAlign` |
| 46 | 0 | type/type-alias | export type | `LayoutAlign` |
| 48 | 0 | constant/exported value | export constant | `LayoutJustify` |
| 56 | 0 | type/type-alias | export type | `LayoutJustify` |
| 58 | 0 | constant/exported value | export constant | `LayoutWrap` |
| 63 | 0 | type/type-alias | export type | `LayoutWrap` |
| 65 | 0 | constant/exported value | export constant | `LayoutPositionType` |
| 69 | 0 | type/type-alias | export type | `LayoutPositionType` |
| 72 | 0 | constant/exported value | export constant | `LayoutOverflow` |
| 77 | 0 | type/type-alias | export type | `LayoutOverflow` |
| 80 | 0 | type/type-alias | export type | `LayoutMeasureFunc` |
| 85 | 0 | constant/exported value | export constant | `LayoutMeasureMode` |
| 90 | 0 | type/type-alias | export type | `LayoutMeasureMode` |
| 93 | 0 | type/type-alias | export type | `LayoutNode` |
| 95 | 1 | type member | interface/type method signature | `insertChild` |
| 96 | 1 | type member | interface/type method signature | `removeChild` |
| 97 | 1 | type member | interface/type method signature | `getChildCount` |
| 98 | 1 | type member | interface/type method signature | `getParent` |
| 101 | 1 | type member | interface/type method signature | `calculateLayout` |
| 102 | 1 | type member | interface/type method signature | `setMeasureFunc` |
| 103 | 1 | type member | interface/type method signature | `unsetMeasureFunc` |
| 104 | 1 | type member | interface/type method signature | `markDirty` |
| 107 | 1 | type member | interface/type method signature | `getComputedLeft` |
| 108 | 1 | type member | interface/type method signature | `getComputedTop` |
| 109 | 1 | type member | interface/type method signature | `getComputedWidth` |
| 110 | 1 | type member | interface/type method signature | `getComputedHeight` |
| 111 | 1 | type member | interface/type method signature | `getComputedBorder` |
| 112 | 1 | type member | interface/type method signature | `getComputedPadding` |
| 115 | 1 | type member | interface/type method signature | `setWidth` |
| 116 | 1 | type member | interface/type method signature | `setWidthPercent` |
| 117 | 1 | type member | interface/type method signature | `setWidthAuto` |
| 118 | 1 | type member | interface/type method signature | `setHeight` |
| 119 | 1 | type member | interface/type method signature | `setHeightPercent` |
| 120 | 1 | type member | interface/type method signature | `setHeightAuto` |
| 121 | 1 | type member | interface/type method signature | `setMinWidth` |
| 122 | 1 | type member | interface/type method signature | `setMinWidthPercent` |
| 123 | 1 | type member | interface/type method signature | `setMinHeight` |
| 124 | 1 | type member | interface/type method signature | `setMinHeightPercent` |
| 125 | 1 | type member | interface/type method signature | `setMaxWidth` |
| 126 | 1 | type member | interface/type method signature | `setMaxWidthPercent` |
| 127 | 1 | type member | interface/type method signature | `setMaxHeight` |
| 128 | 1 | type member | interface/type method signature | `setMaxHeightPercent` |
| 129 | 1 | type member | interface/type method signature | `setFlexDirection` |
| 130 | 1 | type member | interface/type method signature | `setFlexGrow` |
| 131 | 1 | type member | interface/type method signature | `setFlexShrink` |
| 132 | 1 | type member | interface/type method signature | `setFlexBasis` |
| 133 | 1 | type member | interface/type method signature | `setFlexBasisPercent` |
| 134 | 1 | type member | interface/type method signature | `setFlexWrap` |
| 135 | 1 | type member | interface/type method signature | `setAlignItems` |
| 136 | 1 | type member | interface/type method signature | `setAlignSelf` |
| 137 | 1 | type member | interface/type method signature | `setJustifyContent` |
| 138 | 1 | type member | interface/type method signature | `setDisplay` |
| 139 | 1 | type member | interface/type method signature | `getDisplay` |
| 140 | 1 | type member | interface/type method signature | `setPositionType` |
| 141 | 1 | type member | interface/type method signature | `setPosition` |
| 142 | 1 | type member | interface/type method signature | `setPositionPercent` |
| 143 | 1 | type member | interface/type method signature | `setOverflow` |
| 144 | 1 | type member | interface/type method signature | `setMargin` |
| 145 | 1 | type member | interface/type method signature | `setPadding` |
| 146 | 1 | type member | interface/type method signature | `setBorder` |
| 147 | 1 | type member | interface/type method signature | `setGap` |
| 150 | 1 | type member | interface/type method signature | `free` |
| 151 | 1 | type member | interface/type method signature | `freeRecursive` |

### `ink/layout/yoga.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `Node` |
| 16 | 1 | type/type-alias | type | `LayoutAlign` |
| 18 | 1 | type/type-alias | type | `LayoutEdge` |
| 19 | 1 | type/type-alias | type | `LayoutFlexDirection` |
| 20 | 1 | type/type-alias | type | `LayoutGutter` |
| 21 | 1 | type/type-alias | type | `LayoutJustify` |
| 22 | 1 | type/type-alias | type | `LayoutMeasureFunc` |
| 24 | 1 | type/type-alias | type | `LayoutNode` |
| 25 | 1 | type/type-alias | type | `LayoutOverflow` |
| 26 | 1 | type/type-alias | type | `LayoutPositionType` |
| 27 | 1 | type/type-alias | type | `LayoutWrap` |
| 33 | 0 | constant/internal value | constant | `EDGE_MAP` |
| 45 | 0 | constant/internal value | constant | `GUTTER_MAP` |
| 54 | 0 | type/class | export class | `YogaLayoutNode` |
| 57 | 1 | nested feature | method/function body | `constructor` |
| 63 | 1 | nested feature | method/function body | `insertChild` |
| 67 | 1 | nested feature | method/function body | `removeChild` |
| 71 | 1 | nested feature | method/function body | `getChildCount` |
| 75 | 1 | nested feature | method/function body | `getParent` |
| 82 | 1 | nested feature | method/function body | `calculateLayout` |
| 86 | 1 | nested feature | method/function body | `setMeasureFunc` |
| 98 | 1 | nested feature | method/function body | `unsetMeasureFunc` |
| 102 | 1 | nested feature | method/function body | `markDirty` |
| 108 | 1 | nested feature | method/function body | `getComputedLeft` |
| 112 | 1 | nested feature | method/function body | `getComputedTop` |
| 116 | 1 | nested feature | method/function body | `getComputedWidth` |
| 120 | 1 | nested feature | method/function body | `getComputedHeight` |
| 124 | 1 | nested feature | method/function body | `getComputedBorder` |
| 128 | 1 | nested feature | method/function body | `getComputedPadding` |
| 134 | 1 | nested feature | method/function body | `setWidth` |
| 137 | 1 | nested feature | method/function body | `setWidthPercent` |
| 140 | 1 | nested feature | method/function body | `setWidthAuto` |
| 143 | 1 | nested feature | method/function body | `setHeight` |
| 146 | 1 | nested feature | method/function body | `setHeightPercent` |
| 149 | 1 | nested feature | method/function body | `setHeightAuto` |
| 152 | 1 | nested feature | method/function body | `setMinWidth` |
| 155 | 1 | nested feature | method/function body | `setMinWidthPercent` |
| 158 | 1 | nested feature | method/function body | `setMinHeight` |
| 161 | 1 | nested feature | method/function body | `setMinHeightPercent` |
| 164 | 1 | nested feature | method/function body | `setMaxWidth` |
| 167 | 1 | nested feature | method/function body | `setMaxWidthPercent` |
| 170 | 1 | nested feature | method/function body | `setMaxHeight` |
| 173 | 1 | nested feature | method/function body | `setMaxHeightPercent` |
| 177 | 1 | nested feature | method/function body | `setFlexDirection` |
| 187 | 1 | nested feature | method/function body | `setFlexGrow` |
| 190 | 1 | nested feature | method/function body | `setFlexShrink` |
| 193 | 1 | nested feature | method/function body | `setFlexBasis` |
| 196 | 1 | nested feature | method/function body | `setFlexBasisPercent` |
| 200 | 1 | nested feature | method/function body | `setFlexWrap` |
| 209 | 1 | nested feature | method/function body | `setAlignItems` |
| 220 | 1 | nested feature | method/function body | `setAlignSelf` |
| 231 | 1 | nested feature | method/function body | `setJustifyContent` |
| 243 | 1 | nested feature | method/function body | `setDisplay` |
| 247 | 1 | nested feature | method/function body | `getDisplay` |
| 253 | 1 | nested feature | method/function body | `setPositionType` |
| 259 | 1 | nested feature | method/function body | `setPosition` |
| 263 | 1 | nested feature | method/function body | `setPositionPercent` |
| 267 | 1 | nested feature | method/function body | `setOverflow` |
| 276 | 1 | nested feature | method/function body | `setMargin` |
| 279 | 1 | nested feature | method/function body | `setPadding` |
| 282 | 1 | nested feature | method/function body | `setBorder` |
| 285 | 1 | nested feature | method/function body | `setGap` |
| 291 | 1 | nested feature | method/function body | `free` |
| 294 | 1 | nested feature | method/function body | `freeRecursive` |
| 306 | 0 | declaration | export function | `createYogaLayoutNode` |

### `ink/line-width-cache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `cache` |
| 8 | 0 | constant/internal value | constant | `MAX_CACHE_SIZE` |
| 10 | 0 | declaration | export function | `lineWidth` |

### `ink/log-update.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnsiCode` |
| 10 | 1 | type/type-alias | type | `Cell` |
| 15 | 1 | type/type-alias | type | `Hyperlink` |
| 17 | 1 | type/type-alias | type | `Screen` |
| 18 | 1 | type/type-alias | type | `StylePool` |
| 31 | 0 | type/type-alias | type | `State` |
| 35 | 0 | type/type-alias | type | `Options` |
| 40 | 0 | constant/internal value | constant | `CARRIAGE_RETURN` |
| 41 | 0 | constant/internal value | constant | `NEWLINE` |
| 43 | 0 | type/class | export class | `LogUpdate` |
| 46 | 1 | nested feature | method/function body | `constructor` |
| 52 | 1 | nested feature | method/function body | `renderPreviousOutput_DEPRECATED` |
| 61 | 1 | nested feature | method/function body | `reset` |
| 65 | 1 | nested feature | method/function body | `renderFullFrame` |
| 114 | 1 | nested feature | method/function body | `getRenderOpsForDone` |
| 233 | 3 | nested feature | method/function body | `diffEach` |
| 308 | 2 | nested feature | method/function body | `diffEach` |
| 470 | 0 | declaration | function | `transitionHyperlink` |
| 482 | 0 | declaration | function | `transitionStyle` |
| 495 | 0 | declaration | function | `readLine` |
| 503 | 0 | declaration | function | `fullResetSequence_CAUSES_FLICKER` |
| 515 | 0 | declaration | function | `renderFrame` |
| 527 | 0 | declaration | function | `renderFrameSlice` |
| 625 | 0 | type/type-alias | type | `Delta` |
| 638 | 0 | declaration | function | `writeCellWithStyleStr` |
| 693 | 0 | declaration | function | `moveCursorTo` |
| 733 | 0 | declaration | function | `needsWidthCompensation` |
| 752 | 0 | type/class | class | `VirtualScreen` |
| 765 | 1 | nested feature | method/function body | `txn` |

### `ink/measure-element.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `Output` |
| 18 | 0 | function-valued constant | function constant | `measureElement` |
| 23 | 0 | default export | export default | `default` |

### `ink/measure-text.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `Output` |
| 11 | 0 | declaration | function | `measureText` |
| 47 | 0 | default export | export default | `default` |

### `ink/node-cache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `CachedLayout` |
| 18 | 0 | constant/exported value | export constant | `nodeCache` |
| 21 | 0 | constant/exported value | export constant | `pendingClears` |
| 32 | 0 | constant/internal value | constant | `absoluteNodeRemoved` |
| 34 | 0 | declaration | export function | `addPendingClear` |
| 50 | 0 | declaration | export function | `consumeAbsoluteRemovedFlag` |

### `ink/optimizer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export function | `optimize` |

### `ink/output.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnsiCode` |
| 3 | 1 | type/type-alias | type | `StyledChar` |
| 20 | 1 | type/type-alias | type | `Screen` |
| 21 | 1 | type/type-alias | type | `StylePool` |
| 38 | 0 | type/type-alias | type | `ClusteredChar` |
| 51 | 0 | type/type-alias | type | `Options` |
| 62 | 0 | type/type-alias | export type | `Operation` |
| 71 | 0 | type/type-alias | type | `WriteOperation` |
| 86 | 0 | type/type-alias | type | `ClipOperation` |
| 91 | 0 | type/type-alias | export type | `Clip` |
| 104 | 0 | declaration | function | `intersectClip` |
| 114 | 0 | declaration | function | `maxDefined` |
| 123 | 0 | declaration | function | `minDefined` |
| 132 | 0 | type/type-alias | type | `UnclipOperation` |
| 136 | 0 | type/type-alias | type | `BlitOperation` |
| 145 | 0 | type/type-alias | type | `ShiftOperation` |
| 152 | 0 | type/type-alias | type | `ClearOperation` |
| 165 | 0 | type/type-alias | type | `NoSelectOperation` |
| 170 | 0 | default export | export default | `default` |
| 180 | 1 | nested feature | method/function body | `constructor` |
| 198 | 1 | nested feature | method/function body | `reset` |
| 210 | 1 | nested feature | method/function body | `blit` |
| 219 | 1 | nested feature | method/function body | `shift` |
| 227 | 1 | nested feature | method/function body | `clear` |
| 237 | 1 | nested feature | method/function body | `noSelect` |
| 241 | 1 | nested feature | method/function body | `write` |
| 255 | 1 | nested feature | method/function body | `clip` |
| 262 | 1 | nested feature | method/function body | `unclip` |
| 268 | 1 | nested feature | method/function body | `get` |
| 534 | 0 | declaration | function | `stylesEqual` |
| 553 | 0 | declaration | function | `styledCharsWithGraphemeClustering` |
| 586 | 0 | declaration | function | `flushBuffer` |
| 633 | 0 | declaration | function | `writeLineToScreen` |

### `ink/parse-keypress.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `META_KEY_CODE_RE` |
| 15 | 0 | constant/internal value | constant | `FN_KEY_RE` |
| 23 | 0 | constant/internal value | constant | `CSI_U_RE` |
| 31 | 0 | constant/internal value | constant | `MODIFY_OTHER_KEYS_RE` |
| 36 | 0 | constant/internal value | constant | `DECRPM_RE` |
| 39 | 0 | constant/internal value | constant | `DA1_RE` |
| 42 | 0 | constant/internal value | constant | `DA2_RE` |
| 46 | 0 | constant/internal value | constant | `KITTY_FLAGS_RE` |
| 51 | 0 | constant/internal value | constant | `CURSOR_POSITION_RE` |
| 54 | 0 | constant/internal value | constant | `OSC_RESPONSE_RE` |
| 60 | 0 | constant/internal value | constant | `XTVERSION_RE` |
| 65 | 0 | constant/internal value | constant | `SGR_MOUSE_RE` |
| 67 | 0 | declaration | function | `createPasteKey` |
| 84 | 0 | constant/exported value | export constant | `DECRPM_STATUS` |
| 96 | 0 | type/type-alias | export type | `TerminalResponse` |
| 122 | 0 | declaration | function | `parseTerminalResponse` |
| 177 | 0 | declaration | function | `splitNumericParams` |
| 182 | 0 | type/type-alias | export type | `KeyParseState` |
| 190 | 0 | constant/exported value | export constant | `INITIAL_STATE` |
| 196 | 0 | declaration | function | `inputToString` |
| 213 | 0 | declaration | export function | `parseMultipleKeypresses` |
| 304 | 0 | constant/internal value | constant | `keyName` |
| 408 | 0 | constant/exported value | export constant | `nonAlphanumericKeys` |
| 423 | 0 | function-valued constant | function constant | `isShiftKey` |
| 440 | 0 | function-valued constant | function constant | `isCtrlKey` |
| 465 | 0 | declaration | function | `decodeModifier` |
| 487 | 0 | declaration | function | `keycodeToName` |
| 543 | 0 | type/type-alias | export type | `ParsedKey` |
| 561 | 0 | type/type-alias | export type | `ParsedResponse` |
| 571 | 0 | type/type-alias | export type | `ParsedMouse` |
| 587 | 0 | type/type-alias | export type | `ParsedInput` |
| 594 | 0 | declaration | function | `parseMouseEvent` |
| 611 | 0 | declaration | function | `parseKeypress` |
| 747 | 2 | function-valued constant | function constant | `modifier` |
| 787 | 0 | declaration | function | `createNavKey` |

### `ink/reconciler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 1 | type/type-alias | type | `DOMElement` |
| 13 | 1 | type/type-alias | type | `DOMNodeAttribute` |
| 14 | 1 | type/type-alias | type | `ElementNames` |
| 22 | 1 | type/type-alias | type | `TextNode` |
| 60 | 0 | type/type-alias | type | `AnyObject` |
| 62 | 0 | function-valued constant | function constant | `diff` |
| 95 | 0 | function-valued constant | function constant | `cleanupYogaNode` |
| 108 | 0 | type/type-alias | type | `Props` |
| 110 | 0 | type/type-alias | type | `HostContext` |
| 114 | 0 | declaration | function | `setEventHandler` |
| 121 | 0 | declaration | function | `applyProp` |
| 152 | 0 | type/type-alias | type | `FiberLike` |
| 158 | 0 | declaration | export function | `getOwnerChain` |
| 180 | 0 | declaration | export function | `isDebugRepaintsEnabled` |
| 187 | 0 | constant/exported value | export constant | `dispatcher` |
| 191 | 0 | constant/internal value | constant | `COMMIT_LOG` |
| 192 | 0 | constant/internal value | constant | `_commits` |
| 193 | 0 | constant/internal value | constant | `_lastLog` |
| 194 | 0 | constant/internal value | constant | `_lastCommitAt` |
| 195 | 0 | constant/internal value | constant | `_maxGapMs` |
| 196 | 0 | constant/internal value | constant | `_createCount` |
| 197 | 0 | constant/internal value | constant | `_prepareAt` |
| 202 | 0 | constant/internal value | constant | `_lastYogaMs` |
| 203 | 0 | constant/internal value | constant | `_lastCommitMs` |
| 204 | 0 | constant/internal value | constant | `_commitStart` |
| 205 | 0 | declaration | export function | `recordYogaMs` |
| 208 | 0 | declaration | export function | `getLastYogaMs` |
| 211 | 0 | declaration | export function | `markCommitStart` |
| 214 | 0 | declaration | export function | `getLastCommitMs` |
| 217 | 0 | declaration | export function | `resetProfileCounters` |
| 224 | 0 | constant/internal value | constant | `reconciler` |
| 240 | 1 | nested feature | object function property | `getRootHostContext` |
| 241 | 1 | nested feature | object function property | `prepareForCommit` |
| 245 | 1 | nested feature | object function property | `preparePortalMount` |
| 246 | 1 | nested feature | object function property | `clearContainer` |
| 247 | 1 | nested feature | method/function body | `resetAfterCommit` |
| 330 | 1 | nested feature | object function property | `shouldSetTextContent` |
| 373 | 1 | nested feature | method/function body | `resetTextContent` |
| 374 | 1 | nested feature | method/function body | `hideTextInstance` |
| 377 | 1 | nested feature | method/function body | `unhideTextInstance` |
| 381 | 1 | nested feature | method/function body | `hideInstance` |
| 386 | 1 | nested feature | method/function body | `unhideInstance` |
| 401 | 1 | nested feature | method/function body | `commitMount` |
| 411 | 1 | nested feature | object function property | `getCurrentUpdatePriority` |
| 412 | 1 | nested feature | method/function body | `beforeActiveInstanceBlur` |
| 413 | 1 | nested feature | method/function body | `afterActiveInstanceBlur` |
| 414 | 1 | nested feature | method/function body | `detachDeletedInstance` |
| 415 | 1 | nested feature | object function property | `getInstanceFromNode` |
| 416 | 1 | nested feature | method/function body | `prepareScopeUpdate` |
| 417 | 1 | nested feature | object function property | `getInstanceFromScope` |
| 420 | 1 | nested feature | method/function body | `removeChildFromContainer` |
| 460 | 1 | nested feature | method/function body | `commitTextUpdate` |
| 463 | 1 | nested feature | method/function body | `removeChild` |
| 472 | 1 | nested feature | method/function body | `maySuspendCommit` |
| 475 | 1 | nested feature | method/function body | `preloadInstance` |
| 478 | 1 | nested feature | method/function body | `startSuspendingCommit` |
| 479 | 1 | nested feature | method/function body | `suspendInstance` |
| 480 | 1 | nested feature | method/function body | `waitForCommitToBeReady` |
| 488 | 1 | nested feature | method/function body | `setCurrentUpdatePriority` |
| 491 | 1 | nested feature | method/function body | `resolveUpdatePriority` |
| 494 | 1 | nested feature | method/function body | `resetFormInstance` |
| 495 | 1 | nested feature | method/function body | `requestPostPaintCallback` |
| 496 | 1 | nested feature | method/function body | `shouldAttemptEagerTransition` |
| 499 | 1 | nested feature | method/function body | `trackSchedulerEvent` |
| 500 | 1 | nested feature | method/function body | `resolveEventType` |
| 503 | 1 | nested feature | method/function body | `resolveEventTimeStamp` |
| 512 | 0 | default export | export default | `default` |

### `ink/render-border.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `BorderTextOptions` |
| 16 | 0 | constant/exported value | export constant | `CUSTOM_BORDER_STYLES` |
| 30 | 0 | type/type-alias | export type | `BorderStyle` |
| 35 | 0 | declaration | function | `embedTextInBorder` |
| 70 | 0 | declaration | function | `styleBorderLine` |
| 82 | 0 | function-valued constant | function constant | `renderBorder` |
| 167 | 2 | function-valued constant | function constant | `leftBorder` |
| 175 | 2 | function-valued constant | function constant | `rightBorder` |
| 231 | 0 | default export | export default | `default` |

### `ink/render-node-to-output.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 1 | type/type-alias | type | `StyledSegment` |
| 23 | 0 | declaration | function | `isXtermJsHost` |
| 34 | 0 | constant/internal value | constant | `layoutShifted` |
| 36 | 0 | declaration | export function | `resetLayoutShifted` |
| 40 | 0 | declaration | export function | `didLayoutShift` |
| 49 | 0 | type/type-alias | export type | `ScrollHint` |
| 50 | 0 | constant/internal value | constant | `scrollHint` |
| 57 | 0 | constant/internal value | constant | `absoluteRectsPrev` |
| 58 | 0 | constant/internal value | constant | `absoluteRectsCur` |
| 60 | 0 | declaration | export function | `resetScrollHint` |
| 66 | 0 | declaration | export function | `getScrollHint` |
| 75 | 0 | constant/internal value | constant | `scrollDrainNode` |
| 77 | 0 | declaration | export function | `resetScrollDrainNode` |
| 81 | 0 | declaration | export function | `getScrollDrainNode` |
| 93 | 0 | type/type-alias | export type | `FollowScroll` |
| 98 | 0 | constant/internal value | constant | `followScroll` |
| 100 | 0 | declaration | export function | `consumeFollowScroll` |
| 110 | 0 | constant/internal value | constant | `SCROLL_MIN_PER_FRAME` |
| 117 | 0 | constant/internal value | constant | `SCROLL_INSTANT_THRESHOLD` |
| 118 | 0 | constant/internal value | constant | `SCROLL_HIGH_PENDING` |
| 119 | 0 | constant/internal value | constant | `SCROLL_STEP_MED` |
| 120 | 0 | constant/internal value | constant | `SCROLL_STEP_HIGH` |
| 121 | 0 | constant/internal value | constant | `SCROLL_MAX_PENDING` |
| 124 | 0 | declaration | function | `drainAdaptive` |
| 161 | 0 | declaration | function | `drainProportional` |
| 181 | 0 | constant/internal value | constant | `OSC` |
| 182 | 0 | constant/internal value | constant | `BEL` |
| 184 | 0 | declaration | function | `wrapWithOsc8Link` |
| 192 | 0 | declaration | function | `buildCharToSegmentMap` |
| 211 | 0 | declaration | function | `applyStylesToWrappedText` |
| 335 | 0 | declaration | function | `wrapWithSoftWrap` |
| 365 | 0 | declaration | function | `applyPaddingToText` |
| 387 | 0 | declaration | function | `renderNodeToOutput` |
| 787 | 4 | function-valued constant | function constant | `followDelta` |
| 1257 | 0 | declaration | function | `renderChildren` |
| 1296 | 0 | declaration | function | `clipsBothAxes` |
| 1309 | 0 | declaration | function | `siblingSharesY` |
| 1316 | 2 | function-valued constant | function constant | `sib` |
| 1323 | 2 | function-valued constant | function constant | `sib` |
| 1337 | 0 | declaration | function | `blitEscapingAbsoluteDescendants` |
| 1377 | 0 | declaration | function | `renderScrolledChildren` |
| 1450 | 0 | declaration | function | `dropSubtreeCache` |
| 1460 | 0 | re-export | re-export | `buildCharToSegmentMap` |
| 1462 | 0 | default export | export default | `default` |

### `ink/render-to-screen.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `Screen` |
| 26 | 0 | type/type-alias | export type | `MatchPosition` |
| 45 | 0 | constant/internal value | constant | `timing` |
| 46 | 0 | constant/internal value | constant | `LOG_EVERY` |
| 59 | 0 | declaration | export function | `renderToScreen` |
| 149 | 0 | declaration | export function | `scanPositions` |
| 212 | 0 | declaration | export function | `applyPositionedHighlight` |
| 223 | 1 | function-valued constant | function constant | `transform` |

### `ink/renderer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | export type | `RenderOptions` |
| 29 | 0 | type/type-alias | export type | `Renderer` |
| 31 | 0 | declaration | export default function | `createRenderer` |

### `ink/root.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `RenderOptions` |
| 46 | 0 | type/type-alias | export type | `Instance` |
| 59 | 1 | nested feature | object function property | `cleanup` |
| 67 | 0 | type/type-alias | export type | `Root` |
| 68 | 1 | nested feature | object function property | `render` |
| 69 | 1 | nested feature | object function property | `unmount` |
| 70 | 1 | nested feature | object function property | `waitUntilExit` |
| 76 | 0 | function-valued constant | export function constant | `renderSync` |
| 99 | 2 | nested feature | method/function body | `unmount` |
| 103 | 2 | nested feature | object function property | `cleanup` |
| 107 | 0 | function-valued constant | async function constant | `wrappedRender` |
| 123 | 0 | default export | export default | `default` |
| 129 | 0 | declaration | export async function | `createRoot` |
| 153 | 2 | nested feature | object function property | `render` |
| 154 | 2 | nested feature | object function property | `unmount` |
| 155 | 2 | nested feature | object function property | `waitUntilExit` |
| 159 | 0 | function-valued constant | function constant | `getOptions` |
| 172 | 0 | function-valued constant | function constant | `getInstance` |

### `ink/screen.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnsiCode` |
| 7 | 1 | type/type-alias | type | `Point` |
| 8 | 1 | type/type-alias | type | `Rectangle` |
| 9 | 1 | type/type-alias | type | `Size` |
| 21 | 0 | type/class | export class | `CharPool` |
| 29 | 1 | nested feature | method/function body | `intern` |
| 50 | 1 | nested feature | method/function body | `get` |
| 57 | 0 | type/class | export class | `HyperlinkPool` |
| 61 | 1 | nested feature | method/function body | `intern` |
| 72 | 1 | nested feature | method/function body | `get` |
| 80 | 0 | constant/internal value | constant | `INVERSE_CODE` |
| 87 | 0 | constant/internal value | constant | `BOLD_CODE` |
| 97 | 0 | constant/internal value | constant | `UNDERLINE_CODE` |
| 106 | 0 | constant/internal value | constant | `YELLOW_FG_CODE` |
| 112 | 0 | type/class | export class | `StylePool` |
| 118 | 1 | nested feature | method/function body | `constructor` |
| 129 | 1 | nested feature | method/function body | `intern` |
| 144 | 1 | nested feature | method/function body | `get` |
| 153 | 1 | nested feature | method/function body | `transition` |
| 170 | 1 | nested feature | method/function body | `withInverse` |
| 190 | 1 | nested feature | method/function body | `withCurrentMatch` |
| 239 | 1 | nested feature | method/function body | `setSelectionBg` |
| 244 | 1 | nested feature | method/function body | `withSelectionBg` |
| 263 | 0 | constant/internal value | constant | `VISIBLE_ON_SPACE` |
| 271 | 0 | declaration | function | `hasVisibleSpaceEffect` |
| 302 | 0 | type/type-alias | export type | `Hyperlink` |
| 308 | 0 | type/type-alias | export type | `Cell` |
| 317 | 0 | constant/internal value | constant | `EMPTY_CHAR_INDEX` |
| 318 | 0 | constant/internal value | constant | `SPACER_CHAR_INDEX` |
| 325 | 0 | declaration | function | `initCharAscii` |
| 336 | 0 | constant/internal value | constant | `STYLE_SHIFT` |
| 337 | 0 | constant/internal value | constant | `HYPERLINK_SHIFT` |
| 338 | 0 | constant/internal value | constant | `HYPERLINK_MASK` |
| 339 | 0 | constant/internal value | constant | `WIDTH_MASK` |
| 342 | 0 | declaration | function | `packWord1` |
| 353 | 0 | constant/internal value | constant | `EMPTY_CELL_VALUE` |
| 366 | 0 | type/type-alias | export type | `Screen` |
| 417 | 0 | declaration | function | `isEmptyCellByIndex` |
| 424 | 0 | declaration | export function | `isEmptyCellAt` |
| 432 | 0 | declaration | export function | `isCellEmpty` |
| 445 | 0 | declaration | function | `internHyperlink` |
| 451 | 0 | declaration | export function | `createScreen` |
| 501 | 0 | declaration | export function | `resetScreen` |
| 554 | 0 | declaration | export function | `migrateScreenPools` |
| 574 | 2 | function-valued constant | function constant | `oldHyperlinkId` |
| 593 | 0 | declaration | export function | `cellAt` |
| 602 | 0 | declaration | export function | `cellAtIndex` |
| 605 | 1 | function-valued constant | function constant | `hid` |
| 624 | 0 | declaration | export function | `visibleCellAtIndex` |
| 643 | 1 | function-valued constant | function constant | `hid` |
| 656 | 0 | declaration | function | `cellAtCI` |
| 662 | 1 | function-valued constant | function constant | `hid` |
| 666 | 0 | declaration | export function | `charInCellAt` |
| 673 | 1 | function-valued constant | function constant | `ci` |
| 693 | 0 | declaration | export function | `setCellAt` |
| 700 | 1 | function-valued constant | function constant | `ci` |
| 817 | 0 | declaration | export function | `setCellStyleId` |
| 824 | 1 | function-valued constant | function constant | `ci` |
| 830 | 1 | function-valued constant | function constant | `hid` |
| 845 | 0 | declaration | function | `internCharString` |
| 858 | 0 | declaration | export function | `blitRegion` |
| 887 | 2 | function-valued constant | function constant | `totalBytes` |
| 894 | 2 | function-valued constant | function constant | `nsLen` |
| 928 | 2 | function-valued constant | function constant | `srcLastCI` |
| 929 | 2 | function-valued constant | function constant | `dstSpacerCI` |
| 959 | 0 | declaration | export function | `clearRegion` |
| 994 | 2 | function-valued constant | function constant | `leftEdge` |
| 995 | 2 | function-valued constant | function constant | `rightEdge` |
| 1057 | 0 | declaration | export function | `shiftRows` |
| 1095 | 0 | constant/internal value | constant | `OSC8_REGEX` |
| 1097 | 0 | constant/exported value | export constant | `OSC8_PREFIX` |
| 1099 | 0 | declaration | export function | `extractHyperlinkFromStyles` |
| 1113 | 0 | declaration | export function | `filterOutHyperlinkStyles` |
| 1126 | 0 | declaration | export function | `diff` |
| 1131 | 1 | nested feature | method/function body | `diffEach` |
| 1142 | 0 | type/type-alias | type | `DiffCallback` |
| 1156 | 0 | declaration | export function | `diffEach` |
| 1213 | 0 | declaration | function | `findNextDiff` |
| 1230 | 0 | declaration | function | `diffRowBoth` |
| 1263 | 0 | declaration | function | `diffRowRemoved` |
| 1283 | 0 | declaration | function | `diffRowAdded` |
| 1305 | 0 | declaration | function | `diffSameWidth` |
| 1335 | 1 | function-valued constant | function constant | `rowCI` |
| 1378 | 0 | declaration | function | `diffDifferentWidth` |
| 1407 | 1 | function-valued constant | function constant | `prevRowCI` |
| 1408 | 1 | function-valued constant | function constant | `nextRowCI` |
| 1471 | 0 | declaration | export function | `markNoSelectRegion` |

### `ink/searchHighlight.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `Screen` |
| 5 | 1 | type/type-alias | type | `StylePool` |
| 27 | 0 | declaration | export function | `applySearchHighlight` |

### `ink/selection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | type/type-alias | type | `Point` |
| 19 | 0 | type/type-alias | export type | `SelectionState` |
| 65 | 0 | declaration | export function | `createSelectionState` |
| 79 | 0 | declaration | export function | `startSelection` |
| 100 | 0 | declaration | export function | `updateSelection` |
| 116 | 0 | declaration | export function | `finishSelection` |
| 122 | 0 | declaration | export function | `clearSelection` |
| 142 | 0 | constant/internal value | constant | `WORD_CHAR` |
| 151 | 0 | declaration | function | `charClass` |
| 162 | 0 | declaration | function | `wordBoundsAt` |
| 227 | 0 | declaration | function | `comparePoints` |
| 240 | 0 | declaration | export function | `selectWordAt` |
| 259 | 0 | constant/internal value | constant | `URL_BOUNDARY` |
| 260 | 0 | declaration | function | `isUrlChar` |
| 272 | 0 | declaration | export function | `findPlainTextUrlAt` |
| 368 | 0 | declaration | export function | `selectLineAt` |
| 389 | 0 | declaration | export function | `extendSelection` |
| 425 | 0 | type/type-alias | export type | `FocusMove` |
| 442 | 0 | declaration | export function | `moveFocus` |
| 470 | 0 | declaration | export function | `shiftSelection` |
| 481 | 1 | function-valued constant | function constant | `vAnchor` |
| 482 | 1 | function-valued constant | function constant | `vFocus` |
| 540 | 1 | function-valued constant | function constant | `shift` |
| 553 | 2 | function-valued constant | function constant | `sp` |
| 573 | 0 | declaration | export function | `shiftAnchor` |
| 586 | 1 | function-valued constant | function constant | `raw` |
| 592 | 2 | function-valued constant | function constant | `shift` |
| 625 | 0 | declaration | export function | `shiftSelectionForFollow` |
| 640 | 1 | function-valued constant | function constant | `rawAnchor` |
| 663 | 2 | function-valued constant | function constant | `shift` |
| 676 | 0 | declaration | export function | `hasSelection` |
| 684 | 0 | declaration | export function | `selectionBounds` |
| 698 | 0 | declaration | export function | `isCellSelected` |
| 716 | 0 | declaration | function | `extractRowText` |
| 750 | 0 | declaration | function | `joinRows` |
| 773 | 0 | declaration | export function | `getSelectedText` |
| 813 | 0 | declaration | export function | `captureScrolledRows` |
| 893 | 0 | declaration | export function | `applySelectionOverlay` |

### `ink/squash-text-nodes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `StyledSegment` |
| 18 | 0 | declaration | export function | `squashTextNodesToSegments` |
| 69 | 0 | declaration | function | `squashTextNodes` |
| 92 | 0 | default export | export default | `default` |

### `ink/stringWidth.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `EMOJI_REGEX` |
| 20 | 0 | declaration | function | `stringWidthJavaScript` |
| 92 | 0 | declaration | function | `needsSegmentation` |
| 106 | 0 | declaration | function | `getEmojiWidth` |
| 129 | 0 | declaration | function | `isZeroWidth` |
| 213 | 0 | constant/internal value | constant | `bunStringWidth` |
| 218 | 0 | constant/internal value | constant | `BUN_STRING_WIDTH_OPTS` |
| 220 | 0 | constant/exported value | export constant | `stringWidth` |

### `ink/styles.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `LayoutNode` |
| 15 | 0 | type/type-alias | export type | `RGBColor` |
| 16 | 0 | type/type-alias | export type | `HexColor` |
| 17 | 0 | type/type-alias | export type | `Ansi256Color` |
| 18 | 0 | type/type-alias | export type | `AnsiColor` |
| 37 | 0 | type/type-alias | export type | `Color` |
| 44 | 0 | type/type-alias | export type | `TextStyles` |
| 55 | 0 | type/type-alias | export type | `Styles` |
| 406 | 0 | function-valued constant | function constant | `applyPositionStyles` |
| 420 | 0 | declaration | function | `applyPositionEdge` |
| 434 | 0 | function-valued constant | function constant | `applyOverflowStyles` |
| 454 | 0 | function-valued constant | function constant | `applyMarginStyles` |
| 484 | 0 | function-valued constant | function constant | `applyPaddingStyles` |
| 514 | 0 | function-valued constant | function constant | `applyFlexStyles` |
| 630 | 0 | function-valued constant | function constant | `applyDimensionStyles` |
| 684 | 0 | function-valued constant | function constant | `applyDisplayStyles` |
| 692 | 0 | function-valued constant | function constant | `applyBorderStyles` |
| 741 | 0 | function-valued constant | function constant | `applyGapStyles` |
| 755 | 0 | function-valued constant | function constant | `styles` |
| 771 | 0 | default export | export default | `default` |

### `ink/supports-hyperlinks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/exported value | export constant | `ADDITIONAL_HYPERLINK_TERMINALS` |
| 14 | 0 | type/type-alias | type | `EnvLike` |
| 16 | 0 | type/type-alias | type | `SupportsHyperlinksOptions` |
| 26 | 0 | declaration | export function | `supportsHyperlinks` |

### `ink/tabstops.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `DEFAULT_TAB_INTERVAL` |
| 9 | 0 | declaration | export function | `expandTabs` |

### `ink/terminal-focus-state.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `TerminalFocusState` |
| 8 | 0 | constant/internal value | constant | `focusState` |
| 9 | 0 | constant/internal value | constant | `resolvers` |
| 10 | 0 | constant/internal value | constant | `subscribers` |
| 12 | 0 | declaration | export function | `setTerminalFocused` |
| 26 | 0 | declaration | export function | `getTerminalFocused` |
| 30 | 0 | declaration | export function | `getTerminalFocusState` |
| 35 | 0 | declaration | export function | `subscribeTerminalFocus` |
| 42 | 0 | declaration | export function | `resetTerminalFocusState` |

### `ink/terminal-querier.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | type/type-alias | export type | `TerminalQuery` |
| 34 | 1 | nested feature | object function property | `match` |
| 37 | 0 | type/type-alias | type | `DecrpmResponse` |
| 38 | 0 | type/type-alias | type | `Da1Response` |
| 39 | 0 | type/type-alias | type | `Da2Response` |
| 40 | 0 | type/type-alias | type | `KittyResponse` |
| 41 | 0 | type/type-alias | type | `CursorPosResponse` |
| 42 | 0 | type/type-alias | type | `OscResponse` |
| 43 | 0 | type/type-alias | type | `XtversionResponse` |
| 49 | 0 | declaration | export function | `decrqm` |
| 59 | 0 | declaration | export function | `da1` |
| 67 | 0 | declaration | export function | `da2` |
| 76 | 0 | declaration | export function | `kittyKeyboard` |
| 87 | 0 | declaration | export function | `cursorPosition` |
| 96 | 0 | declaration | export function | `oscColor` |
| 108 | 0 | declaration | export function | `xtversion` |
| 118 | 0 | constant/internal value | constant | `SENTINEL` |
| 120 | 0 | type/type-alias | type | `Pending` |
| 123 | 1 | nested feature | object function property | `match` |
| 124 | 1 | nested feature | object function property | `resolve` |
| 128 | 0 | type/class | export class | `TerminalQuerier` |
| 136 | 1 | nested feature | method/function body | `constructor` |
| 155 | 4 | nested feature | object function property | `resolve` |
| 170 | 1 | nested feature | method/function body | `flush` |
| 195 | 1 | nested feature | method/function body | `onResponse` |

### `ink/terminal.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `Progress` |
| 25 | 0 | declaration | export function | `isProgressReportingAvailable` |
| 70 | 0 | declaration | export function | `isSynchronizedOutputSupported` |
| 134 | 0 | declaration | export function | `setXtversionName` |
| 143 | 0 | declaration | export function | `isXtermJs` |
| 156 | 0 | constant/internal value | constant | `EXTENDED_KEYS_TERMINALS` |
| 167 | 0 | declaration | export function | `supportsExtendedKeys` |
| 177 | 0 | declaration | export function | `hasCursorUpViewportYankBug` |
| 183 | 0 | constant/exported value | export constant | `SYNC_OUTPUT_SUPPORTED` |
| 185 | 0 | type/type-alias | export type | `Terminal` |
| 190 | 0 | declaration | export function | `writeDiffToTerminal` |

### `ink/termio.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | re-export | re-export | `Parser` |
| 42 | 0 | re-export | re-export | `colorsEqual` |

### `ink/termio/ansi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/exported value | export constant | `C0` |
| 47 | 0 | constant/exported value | export constant | `ESC` |
| 48 | 0 | constant/exported value | export constant | `BEL` |
| 49 | 0 | constant/exported value | export constant | `SEP` |
| 54 | 0 | constant/exported value | export constant | `ESC_TYPE` |
| 65 | 0 | declaration | export function | `isC0` |
| 73 | 0 | declaration | export function | `isEscFinal` |

### `ink/termio/csi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/exported value | export constant | `CSI_PREFIX` |
| 14 | 0 | constant/exported value | export constant | `CSI_RANGE` |
| 24 | 0 | declaration | export function | `isCSIParam` |
| 29 | 0 | declaration | export function | `isCSIIntermediate` |
| 36 | 0 | declaration | export function | `isCSIFinal` |
| 45 | 0 | declaration | export function | `csi` |
| 56 | 0 | constant/exported value | export constant | `CSI` |
| 104 | 0 | constant/exported value | export constant | `ERASE_DISPLAY` |
| 109 | 0 | constant/exported value | export constant | `ERASE_LINE_REGION` |
| 114 | 0 | type/type-alias | export type | `CursorStyle` |
| 116 | 0 | constant/exported value | export constant | `CURSOR_STYLES` |
| 129 | 0 | declaration | export function | `cursorUp` |
| 134 | 0 | declaration | export function | `cursorDown` |
| 139 | 0 | declaration | export function | `cursorForward` |
| 144 | 0 | declaration | export function | `cursorBack` |
| 149 | 0 | declaration | export function | `cursorTo` |
| 154 | 0 | constant/exported value | export constant | `CURSOR_LEFT` |
| 157 | 0 | declaration | export function | `cursorPosition` |
| 162 | 0 | constant/exported value | export constant | `CURSOR_HOME` |
| 169 | 0 | declaration | export function | `cursorMove` |
| 189 | 0 | constant/exported value | export constant | `CURSOR_SAVE` |
| 192 | 0 | constant/exported value | export constant | `CURSOR_RESTORE` |
| 197 | 0 | declaration | export function | `eraseToEndOfLine` |
| 202 | 0 | declaration | export function | `eraseToStartOfLine` |
| 207 | 0 | declaration | export function | `eraseLine` |
| 212 | 0 | constant/exported value | export constant | `ERASE_LINE` |
| 215 | 0 | declaration | export function | `eraseToEndOfScreen` |
| 220 | 0 | declaration | export function | `eraseToStartOfScreen` |
| 225 | 0 | declaration | export function | `eraseScreen` |
| 230 | 0 | constant/exported value | export constant | `ERASE_SCREEN` |
| 233 | 0 | constant/exported value | export constant | `ERASE_SCROLLBACK` |
| 239 | 0 | declaration | export function | `eraseLines` |
| 255 | 0 | declaration | export function | `scrollUp` |
| 260 | 0 | declaration | export function | `scrollDown` |
| 265 | 0 | declaration | export function | `setScrollRegion` |
| 270 | 0 | constant/exported value | export constant | `RESET_SCROLL_REGION` |
| 277 | 0 | constant/exported value | export constant | `PASTE_START` |
| 280 | 0 | constant/exported value | export constant | `PASTE_END` |
| 287 | 0 | constant/exported value | export constant | `FOCUS_IN` |
| 290 | 0 | constant/exported value | export constant | `FOCUS_OUT` |
| 301 | 0 | constant/exported value | export constant | `ENABLE_KITTY_KEYBOARD` |
| 307 | 0 | constant/exported value | export constant | `DISABLE_KITTY_KEYBOARD` |
| 314 | 0 | constant/exported value | export constant | `ENABLE_MODIFY_OTHER_KEYS` |
| 319 | 0 | constant/exported value | export constant | `DISABLE_MODIFY_OTHER_KEYS` |

### `ink/termio/dec.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/exported value | export constant | `DEC` |
| 27 | 0 | declaration | export function | `decset` |
| 32 | 0 | declaration | export function | `decreset` |
| 37 | 0 | constant/exported value | export constant | `BSU` |
| 38 | 0 | constant/exported value | export constant | `ESU` |
| 39 | 0 | constant/exported value | export constant | `EBP` |
| 40 | 0 | constant/exported value | export constant | `DBP` |
| 41 | 0 | constant/exported value | export constant | `EFE` |
| 42 | 0 | constant/exported value | export constant | `DFE` |
| 43 | 0 | constant/exported value | export constant | `SHOW_CURSOR` |
| 44 | 0 | constant/exported value | export constant | `HIDE_CURSOR` |
| 45 | 0 | constant/exported value | export constant | `ENTER_ALT_SCREEN` |
| 46 | 0 | constant/exported value | export constant | `EXIT_ALT_SCREEN` |
| 51 | 0 | constant/exported value | export constant | `ENABLE_MOUSE_TRACKING` |
| 56 | 0 | constant/exported value | export constant | `DISABLE_MOUSE_TRACKING` |

### `ink/termio/esc.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | declaration | export function | `parseEsc` |

### `ink/termio/osc.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/exported value | export constant | `OSC_PREFIX` |
| 14 | 0 | constant/exported value | export constant | `ST` |
| 18 | 0 | declaration | export function | `osc` |
| 35 | 0 | declaration | export function | `wrapForMultiplexer` |
| 62 | 0 | type/type-alias | export type | `ClipboardPath` |
| 64 | 0 | declaration | export function | `getClipboardPath` |
| 78 | 0 | declaration | function | `tmuxPassthrough` |
| 90 | 0 | declaration | export async function | `tmuxLoadBuffer` |
| 138 | 0 | declaration | export async function | `setClipboard` |
| 171 | 0 | declaration | function | `copyNative` |
| 222 | 0 | declaration | export function | `_resetLinuxCopyCache` |
| 229 | 0 | constant/exported value | export constant | `OSC` |
| 256 | 0 | declaration | export function | `parseOSC` |
| 317 | 0 | declaration | export function | `parseOscColor` |
| 332 | 2 | function-valued constant | function constant | `scale` |
| 349 | 0 | declaration | function | `parseTabStatus` |
| 403 | 0 | declaration | export function | `link` |
| 412 | 0 | declaration | function | `osc8Id` |
| 420 | 0 | constant/exported value | export constant | `LINK_END` |
| 425 | 0 | constant/exported value | export constant | `ITERM2` |
| 432 | 0 | constant/exported value | export constant | `PROGRESS` |
| 444 | 0 | constant/exported value | export constant | `CLEAR_ITERM2_PROGRESS` |
| 450 | 0 | constant/exported value | export constant | `CLEAR_TERMINAL_TITLE` |
| 453 | 0 | constant/exported value | export constant | `CLEAR_TAB_STATUS` |
| 467 | 0 | declaration | export function | `supportsTabStatus` |
| 476 | 0 | declaration | export function | `tabStatus` |
| 478 | 1 | function-valued constant | function constant | `rgb` |

### `ink/termio/parser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | declaration | function | `isEmoji` |
| 39 | 0 | declaration | function | `isEastAsianWide` |
| 54 | 0 | declaration | function | `hasMultipleCodepoints` |
| 63 | 0 | declaration | function | `graphemeWidth` |
| 81 | 0 | declaration | function | `parseCSIParams` |
| 87 | 0 | declaration | function | `parseCSI` |
| 245 | 0 | declaration | function | `identifySequence` |
| 272 | 0 | type/class | export class | `Parser` |
| 279 | 1 | nested feature | method/function body | `reset` |
| 287 | 1 | nested feature | method/function body | `feed` |
| 299 | 1 | nested feature | method/function body | `processToken` |
| 309 | 1 | nested feature | method/function body | `processText` |
| 339 | 1 | nested feature | method/function body | `processSequence` |

### `ink/termio/sgr.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/internal value | constant | `NAMED_COLORS` |
| 30 | 0 | constant/internal value | constant | `UNDERLINE_STYLES` |
| 39 | 0 | type/type-alias | type | `Param` |
| 41 | 0 | declaration | function | `parseParams` |
| 79 | 0 | declaration | function | `parseExtendedColor` |
| 127 | 0 | declaration | export function | `applySGR` |

### `ink/termio/tokenize.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `Token` |
| 16 | 0 | type/type-alias | type | `State` |
| 26 | 0 | type/type-alias | export type | `Tokenizer` |
| 28 | 1 | type member | interface/type method signature | `feed` |
| 30 | 1 | type member | interface/type method signature | `flush` |
| 32 | 1 | type member | interface/type method signature | `reset` |
| 34 | 1 | type member | interface/type method signature | `buffer` |
| 37 | 0 | type/type-alias | type | `TokenizerOptions` |
| 57 | 0 | declaration | export function | `createTokenizer` |
| 63 | 2 | nested feature | method/function body | `feed` |
| 76 | 2 | nested feature | method/function body | `flush` |
| 83 | 2 | nested feature | method/function body | `reset` |
| 88 | 2 | nested feature | method/function body | `buffer` |
| 94 | 0 | type/type-alias | type | `InternalState` |
| 99 | 0 | declaration | function | `tokenize` |
| 117 | 1 | function-valued constant | function constant | `flushText` |
| 127 | 1 | function-valued constant | function constant | `emitSequence` |

### `ink/termio/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | export type | `NamedColor` |
| 32 | 0 | type/type-alias | export type | `Color` |
| 43 | 0 | type/type-alias | export type | `UnderlineStyle` |
| 52 | 0 | type/type-alias | export type | `TextStyle` |
| 68 | 0 | declaration | export function | `defaultStyle` |
| 86 | 0 | declaration | export function | `stylesEqual` |
| 104 | 0 | declaration | export function | `colorsEqual` |
| 126 | 0 | type/type-alias | export type | `CursorDirection` |
| 128 | 0 | type/type-alias | export type | `CursorAction` |
| 149 | 0 | type/type-alias | export type | `EraseAction` |
| 158 | 0 | type/type-alias | export type | `ScrollAction` |
| 167 | 0 | type/type-alias | export type | `ModeAction` |
| 177 | 0 | type/type-alias | export type | `LinkAction` |
| 185 | 0 | type/type-alias | export type | `TitleAction` |
| 200 | 0 | type/type-alias | export type | `TabStatusAction` |
| 211 | 0 | type/type-alias | export type | `TextSegment` |
| 218 | 0 | type/type-alias | export type | `Grapheme` |
| 224 | 0 | type/type-alias | export type | `Action` |

### `ink/useTerminalNotification.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | type | `WriteRaw` |
| 8 | 0 | constant/exported value | export constant | `TerminalWriteContext` |
| 10 | 0 | constant/exported value | export constant | `TerminalWriteProvider` |
| 12 | 0 | type/type-alias | export type | `TerminalNotification` |
| 13 | 1 | nested feature | object function property | `notifyITerm2` |
| 14 | 1 | nested feature | object function property | `notifyKitty` |
| 15 | 1 | nested feature | object function property | `notifyGhostty` |
| 16 | 1 | nested feature | object function property | `notifyBell` |
| 22 | 1 | nested feature | object function property | `progress` |
| 25 | 0 | declaration | export function | `useTerminalNotification` |

### `ink/warn.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `ifNotInteger` |

### `ink/widest-line.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `widestLine` |

### `ink/wrap-text.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `ELLIPSIS` |
| 10 | 0 | declaration | function | `sliceFit` |
| 15 | 0 | declaration | function | `truncate` |
| 40 | 0 | declaration | export default function | `wrapText` |

### `ink/wrapAnsi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `WrapAnsiOptions` |
| 9 | 0 | constant/internal value | constant | `wrapAnsiBun` |
| 20 | 0 | re-export | re-export | `wrapAnsi` |

### `screens/Doctor.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | type/type-alias | type | `Props` |
| 37 | 0 | type/type-alias | type | `AgentInfo` |
| 51 | 0 | type/type-alias | type | `VersionLockInfo` |
| 57 | 0 | declaration | function | `DistTagsDisplay` |
| 100 | 0 | declaration | export function | `Doctor` |
| 503 | 0 | declaration | function | `_temp18` |
| 506 | 0 | declaration | function | `_temp17` |
| 509 | 0 | declaration | function | `_temp16` |
| 512 | 0 | declaration | function | `_temp15` |
| 515 | 0 | declaration | function | `_temp14` |
| 518 | 0 | declaration | function | `_temp13` |
| 521 | 0 | declaration | function | `_temp12` |
| 524 | 0 | declaration | function | `_temp11` |
| 527 | 0 | declaration | function | `_temp10` |
| 530 | 0 | declaration | function | `_temp1` |
| 533 | 0 | declaration | function | `_temp0` |
| 539 | 0 | declaration | function | `_temp9` |
| 542 | 0 | declaration | function | `_temp8` |
| 550 | 0 | declaration | function | `_temp7` |
| 553 | 0 | declaration | function | `_temp6` |
| 557 | 0 | declaration | function | `_temp5` |
| 563 | 0 | declaration | function | `_temp4` |
| 566 | 0 | declaration | function | `_temp3` |
| 569 | 0 | declaration | function | `_temp2` |
| 572 | 0 | declaration | function | `_temp` |

### `screens/REPL.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 98 | 0 | constant/internal value | constant | `useVoiceIntegration` |
| 99 | 1 | nested feature | object function property | `stripTrailing` |
| 100 | 1 | nested feature | object function property | `handleKeyEvent` |
| 101 | 1 | nested feature | object function property | `resetAnchor` |
| 103 | 0 | constant/internal value | constant | `VoiceKeybindingHandler` |
| 107 | 0 | constant/internal value | constant | `useFrustrationDetection` |
| 109 | 1 | nested feature | object function property | `handleTranscriptSelect` |
| 113 | 0 | constant/internal value | constant | `useAntOrgWarningNotification` |
| 194 | 0 | constant/internal value | constant | `proactiveModule` |
| 195 | 0 | function-valued constant | function constant | `PROACTIVE_NO_OP_SUBSCRIBE` |
| 196 | 0 | function-valued constant | function constant | `PROACTIVE_FALSE` |
| 197 | 0 | function-valued constant | function constant | `SUGGEST_BG_PR_NOOP` |
| 198 | 0 | constant/internal value | constant | `useProactive` |
| 199 | 0 | constant/internal value | constant | `useScheduledTasks` |
| 221 | 0 | constant/internal value | constant | `AntModelSwitchCallout` |
| 222 | 0 | constant/internal value | constant | `shouldShowAntModelSwitch` |
| 223 | 0 | constant/internal value | constant | `UndercoverAutoCallout` |
| 272 | 0 | constant/internal value | constant | `WebBrowserPanelModule` |
| 294 | 0 | constant/internal value | constant | `EMPTY_MCP_CLIENTS` |
| 298 | 0 | constant/internal value | constant | `HISTORY_STUB` |
| 299 | 1 | nested feature | object function property | `maybeLoadOlder` |
| 305 | 0 | constant/internal value | constant | `RECENT_SCROLL_REPIN_WINDOW_MS` |
| 311 | 0 | declaration | function | `median` |
| 321 | 0 | declaration | function | `TranscriptModeFooter` |
| 368 | 0 | declaration | function | `TranscriptSearchBar` |
| 381 | 1 | nested feature | object function property | `onClose` |
| 383 | 1 | nested feature | object function property | `onCancel` |
| 384 | 1 | nested feature | object function property | `setHighlight` |
| 396 | 2 | nested feature | object function property | `onExit` |
| 441 | 1 | nested feature | method/function body | `useEffect` |
| 473 | 0 | constant/internal value | constant | `TITLE_ANIMATION_FRAMES` |
| 474 | 0 | constant/internal value | constant | `TITLE_STATIC_PREFIX` |
| 475 | 0 | constant/internal value | constant | `TITLE_ANIMATION_INTERVAL_MS` |
| 484 | 0 | declaration | function | `AnimatedTerminalTitle` |
| 520 | 0 | declaration | function | `_temp2` |
| 523 | 0 | declaration | function | `_temp` |
| 526 | 0 | type/type-alias | export type | `Props` |
| 571 | 0 | type/type-alias | export type | `Screen` |
| 572 | 0 | declaration | export function | `REPL` |
| 608 | 1 | type member | interface/type method signature | `useMemo` |
| 611 | 1 | nested feature | method/function body | `useEffect` |
| 648 | 1 | nested feature | method/function body | `useEffect` |
| 797 | 1 | nested feature | method/function body | `useEffect` |
| 853 | 1 | nested feature | method/function body | `useEffect` |
| 984 | 1 | nested feature | method/function body | `useEffect` |
| 999 | 1 | nested feature | method/function body | `useEffect` |
| 1014 | 1 | nested feature | method/function body | `useEffect` |
| 1016 | 3 | nested feature | method/function body | `void` |
| 1108 | 2 | nested feature | object function property | `resolvePromise` |
| 1114 | 2 | nested feature | object function property | `resolve` |
| 1115 | 2 | nested feature | object function property | `reject` |
| 1149 | 1 | nested feature | method/function body | `useEffect` |
| 1160 | 1 | nested feature | method/function body | `useEffect` |
| 1178 | 1 | nested feature | method/function body | `useEffect` |
| 1272 | 1 | nested feature | method/function body | `useEffect` |
| 1335 | 2 | nested feature | object function property | `insert` |
| 1336 | 2 | nested feature | object function property | `setInputWithCursor` |
| 1367 | 1 | nested feature | method/function body | `useEffect` |
| 1517 | 1 | nested feature | method/function body | `useEffect` |
| 1594 | 1 | nested feature | method/function body | `useEffect` |
| 1615 | 1 | nested feature | method/function body | `useEffect` |
| 1644 | 1 | nested feature | method/function body | `useEffect` |
| 1672 | 1 | function-valued constant | function constant | `showSpinner` |
| 1697 | 2 | nested feature | object function property | `handleSelect` |
| 1775 | 4 | nested feature | object function property | `getAppState` |
| 1846 | 3 | type member | interface/type method signature | `switchSession` |
| 1883 | 5 | nested feature | object function property | `getAppState` |
| 1982 | 1 | nested feature | method/function body | `useEffect` |
| 1987 | 4 | nested feature | object function property | `getAppState` |
| 2017 | 1 | declaration | function | `getFocusedInputDialog` |
| 2076 | 1 | nested feature | method/function body | `useEffect` |
| 2100 | 1 | nested feature | method/function body | `useLayoutEffect` |
| 2106 | 1 | declaration | function | `onCancel` |
| 2190 | 2 | nested feature | object function property | `onAgentsKilled` |
| 2203 | 1 | nested feature | method/function body | `useEffect` |
| 2255 | 3 | declaration | function | `resolveOnce` |
| 2300 | 5 | function-valued constant | function constant | `cleanup` |
| 2317 | 1 | nested feature | method/function body | `useEffect` |
| 2378 | 1 | nested feature | method/function body | `useEffect` |
| 2404 | 2 | function-valued constant | function constant | `computeTools` |
| 2438 | 3 | nested feature | object function property | `getAppState` |
| 2442 | 3 | nested feature | method/function body | `updateFileHistoryState` |
| 2455 | 3 | nested feature | method/function body | `updateAttributionState` |
| 2465 | 3 | nested feature | object function property | `openMessageSelector` |
| 2474 | 3 | nested feature | object function property | `appendSystemMessage` |
| 2475 | 3 | nested feature | object function property | `sendOSNotification` |
| 2497 | 3 | nested feature | object function property | `onCompactProgress` |
| 2515 | 3 | nested feature | object function property | `setHasInterruptibleToolInProgress` |
| 2533 | 2 | nested feature | method/function body | `void` |
| 2772 | 2 | type member | interface/type method signature | `feature` |
| 3029 | 1 | nested feature | method/function body | `useEffect` |
| 3035 | 2 | declaration | async function | `processInitialMessage` |
| 3049 | 5 | nested feature | object function property | `getAppState` |
| 3118 | 5 | nested feature | object function property | `setCursorOffset` |
| 3119 | 5 | nested feature | object function property | `clearBuffer` |
| 3120 | 5 | nested feature | object function property | `resetHistory` |
| 3208 | 4 | function-valued constant | async function constant | `executeImmediateCommand` |
| 3210 | 5 | function-valued constant | function constant | `onDone` |
| 3585 | 3 | nested feature | object function property | `setCursorOffset` |
| 3586 | 3 | nested feature | object function property | `clearBuffer` |
| 3587 | 3 | nested feature | object function property | `resetHistory` |
| 3600 | 3 | nested feature | object function property | `setCursorOffset` |
| 3601 | 3 | nested feature | object function property | `clearBuffer` |
| 3602 | 3 | nested feature | object function property | `resetHistory` |
| 3617 | 3 | nested feature | object function property | `setCursorOffset` |
| 3618 | 3 | nested feature | object function property | `clearBuffer` |
| 3619 | 3 | nested feature | object function property | `resetHistory` |
| 3751 | 1 | function-valued constant | function constant | `findRawIndex` |
| 3756 | 2 | nested feature | object function property | `copy` |
| 3769 | 2 | nested feature | object function property | `edit` |
| 3792 | 1 | declaration | async function | `onInit` |
| 3846 | 1 | nested feature | method/function body | `useEffect` |
| 3864 | 4 | nested feature | object function property | `setCursorOffset` |
| 3865 | 4 | nested feature | object function property | `clearBuffer` |
| 3866 | 4 | nested feature | object function property | `resetHistory` |
| 3870 | 3 | nested feature | object function property | `onInputChange` |
| 3871 | 3 | nested feature | object function property | `setPastedContents` |
| 3899 | 1 | nested feature | method/function body | `useEffect` |
| 3903 | 1 | nested feature | method/function body | `useEffect` |
| 3910 | 1 | nested feature | method/function body | `useEffect` |
| 3946 | 1 | nested feature | method/function body | `useEffect` |
| 3961 | 3 | function-valued constant | function constant | `idleMinutes` |
| 4029 | 2 | nested feature | object function property | `stripTrailing` |
| 4030 | 2 | nested feature | object function property | `handleKeyEvent` |
| 4031 | 2 | nested feature | object function property | `resetAnchor` |
| 4087 | 3 | nested feature | object function property | `onSubmitTick` |
| 4090 | 3 | nested feature | object function property | `onQueueTick` |
| 4100 | 1 | nested feature | method/function body | `useEffect` |
| 4107 | 1 | nested feature | method/function body | `useEffect` |
| 4123 | 1 | nested feature | method/function body | `useEffect` |
| 4124 | 2 | function-valued constant | function constant | `handleSuspend` |
| 4128 | 2 | function-valued constant | function constant | `handleResume` |
| 4212 | 1 | nested feature | method/function body | `useInput` |
| 4270 | 1 | nested feature | method/function body | `useInput` |
| 4302 | 3 | function-valued constant | function constant | `setStatus` |
| 4308 | 3 | nested feature | method/function body | `void` |
| 4343 | 1 | nested feature | method/function body | `useEffect` |
| 4355 | 1 | nested feature | method/function body | `useEffect` |
| 4790 | 7 | nested feature | object function property | `getAppState` |
| 4801 | 6 | nested feature | object function property | `setCursorOffset` |
| 4802 | 6 | nested feature | object function property | `clearBuffer` |
| 4803 | 6 | nested feature | object function property | `resetHistory` |
| 4863 | 5 | function-valued constant | function constant | `appendStdout` |
| 4867 | 5 | function-valued constant | function constant | `appendWhenIdle` |
| 4884 | 6 | nested feature | object function property | `getAppState` |

### `screens/ResumeConversation.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | declaration | function | `parsePrIdentifier` |
| 47 | 0 | type/type-alias | type | `Props` |
| 67 | 0 | declaration | export function | `ResumeConversation` |
| 174 | 1 | declaration | function | `onCancel` |
| 178 | 1 | declaration | async function | `onSelect` |
| 221 | 4 | type member | interface/type method signature | `switchSession` |
| 316 | 0 | declaration | function | `NoConversationsMessage` |
| 337 | 0 | declaration | function | `_temp` |
| 340 | 0 | declaration | function | `CrossProjectMessage` |
| 392 | 0 | declaration | function | `_temp3` |
| 396 | 0 | declaration | function | `_temp2` |


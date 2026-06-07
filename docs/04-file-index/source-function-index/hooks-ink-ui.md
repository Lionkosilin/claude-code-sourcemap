# Source Function Index: hooks-ink-ui

## Purpose
List top-level declarations and line numbers for files in the `hooks-ink-ui` group.

## Source Facts
- Files in this group: 203.
- Files with detected declarations: 202.
- Detected declarations: 1028.

## Files

### `hooks/fileSuggestions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | function | `getFileIndex` |
| 47 | export constant | `onIndexBuildComplete` |
| 84 | export function | `clearFileSuggestionCaches` |
| 111 | export function | `pathListSignature` |
| 138 | function | `getGitIndexMtime` |
| 152 | function | `normalizeGitPaths` |
| 169 | async function | `mergeUntrackedIntoNormalizedCache` |
| 202 | async function | `loadRipgrepIgnorePatterns` |
| 248 | async function | `getFilesUsingGit` |
| 393 | export function | `getDirectoryNames` |
| 403 | export async function | `getDirectoryNamesAsync` |
| 420 | function | `collectDirectoryNames` |
| 445 | async function | `getClaudeConfigFiles` |
| 459 | async function | `getProjectFiles` |
| 523 | export async function | `getPathsForSuggestions` |
| 575 | function | `findCommonPrefix` |
| 587 | export function | `findLongestCommonPrefix` |
| 603 | function | `createFileSuggestionItem` |
| 618 | function | `findMatchingFiles` |
| 636 | export function | `startBackgroundCacheRefresh` |
| 692 | async function | `getTopLevelPaths` |
| 715 | export async function | `generateFileSuggestions` |
| 789 | export function | `applyFileSuggestion` |

### `hooks/notifs/useAutoModeUnavailableNotification.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `useAutoModeUnavailableNotification` |

### `hooks/notifs/useCanSwitchToExistingSubscription.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `useCanSwitchToExistingSubscription` |
| 21 | async function | `_temp2` |
| 37 | function | `_temp` |
| 43 | async function | `getExistingClaudeSubscription` |

### `hooks/notifs/useDeprecationWarningNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `useDeprecationWarningNotification` |

### `hooks/notifs/useFastModeNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `useFastModeNotification` |
| 139 | function | `_temp3` |
| 145 | function | `_temp2` |
| 151 | function | `_temp` |
| 154 | function | `getCooldownMessage` |

### `hooks/notifs/useIDEStatusIndicator.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `Props` |
| 17 | export function | `useIDEStatusIndicator` |
| 166 | function | `_temp2` |
| 180 | function | `_temp` |

### `hooks/notifs/useInstallMessages.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `useInstallMessages` |
| 6 | async function | `_temp2` |
| 10 | function | `_temp` |

### `hooks/notifs/useLspInitializationNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `useLspInitializationNotification` |
| 134 | function | `_temp2` |
| 140 | function | `_temp` |

### `hooks/notifs/useMcpConnectivityStatus.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | type | `Props` |
| 13 | export function | `useMcpConnectivityStatus` |
| 76 | function | `_temp4` |
| 79 | function | `_temp3` |
| 82 | function | `_temp2` |
| 85 | function | `_temp` |

### `hooks/notifs/useModelMigrationNotifications.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | export function | `useModelMigrationNotifications` |
| 38 | function | `_temp` |
| 49 | function | `recent` |

### `hooks/notifs/useNpmDeprecationNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `useNpmDeprecationNotification` |
| 9 | async function | `_temp` |

### `hooks/notifs/usePluginAutoupdateNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `usePluginAutoupdateNotification` |
| 79 | function | `_temp` |

### `hooks/notifs/usePluginInstallationStatus.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `usePluginInstallationStatus` |
| 119 | function | `_temp3` |
| 122 | function | `_temp2` |
| 125 | function | `_temp` |

### `hooks/notifs/useRateLimitWarningNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `useRateLimitWarningNotification` |

### `hooks/notifs/useSettingsErrors.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `useSettingsErrors` |
| 63 | function | `_temp` |

### `hooks/notifs/useStartupNotification.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | type | `Result` |
| 19 | export function | `useStartupNotification` |

### `hooks/notifs/useTeammateShutdownNotification.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | function | `parseCount` |
| 18 | function | `foldSpawn` |
| 22 | function | `makeSpawnNotif` |
| 32 | function | `foldShutdown` |
| 39 | function | `makeShutdownNotif` |
| 54 | export function | `useTeammateLifecycleNotification` |

### `hooks/renderPlaceholder.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `PlaceholderRendererProps` |
| 13 | export function | `renderPlaceholder` |

### `hooks/toolPermission/handlers/coordinatorHandler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `CoordinatorPermissionParams` |
| 26 | async function | `handleCoordinatorPermission` |

### `hooks/toolPermission/handlers/interactiveHandler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | type | `InteractivePermissionParams` |
| 57 | function | `handleInteractivePermission` |

### `hooks/toolPermission/handlers/swarmWorkerHandler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `SwarmWorkerPermissionParams` |
| 40 | async function | `handleSwarmWorkerPermission` |

### `hooks/toolPermission/PermissionContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 45 | type | `PermissionApprovalSource` |
| 50 | type | `PermissionRejectionSource` |
| 57 | type | `PermissionQueueOps` |
| 63 | type | `ResolveOnce` |
| 75 | function | `createResolveOnce` |
| 96 | function | `createPermissionContext` |
| 350 | type | `PermissionContext` |
| 357 | function | `createPermissionQueueOps` |

### `hooks/toolPermission/permissionLogging.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | type | `PermissionLogContext` |
| 29 | type | `PermissionDecisionArgs` |
| 35 | function | `isCodeEditingTool` |
| 41 | async function | `buildCodeEditToolAttributes` |
| 68 | function | `sourceToString` |
| 91 | function | `baseMetadata` |
| 107 | function | `logApprovalEvent` |
| 152 | function | `logRejectionEvent` |
| 181 | function | `logPermissionDecision` |

### `hooks/unifiedSuggestions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `FileSuggestionSource` |
| 21 | type | `McpResourceSuggestionSource` |
| 30 | type | `AgentSuggestionSource` |
| 38 | type | `SuggestionSource` |
| 46 | function | `createSuggestionFromSource` |
| 73 | function | `truncateDescription` |
| 77 | function | `generateAgentSuggestions` |
| 111 | export async function | `generateUnifiedSuggestions` |

### `hooks/useAfterFirstRender.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `useAfterFirstRender` |

### `hooks/useApiKeyVerification.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `VerificationStatus` |
| 18 | export type | `ApiKeyVerificationResult` |
| 24 | export function | `useApiKeyVerification` |

### `hooks/useArrowKeyHistory.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `HistoryMode` |
| 20 | async function | `loadHistoryEntries` |
| 63 | export function | `useArrowKeyHistory` |

### `hooks/useAssistantHistory.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | type | `Props` |
| 32 | type | `Result` |
| 50 | function | `pageToMessages` |
| 72 | export function | `useAssistantHistory` |

### `hooks/useAwaySummary.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `SetMessages` |
| 16 | function | `hasSummarySinceLastUserTurn` |
| 32 | export function | `useAwaySummary` |

### `hooks/useBackgroundTaskNavigation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | function | `stepTeammateSelection` |
| 67 | export function | `useBackgroundTaskNavigation` |

### `hooks/useBlink.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `useBlink` |

### `hooks/useCancelRequest.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 40 | type | `CancelRequestHandlerProps` |
| 63 | export function | `CancelRequestHandler` |

### `hooks/useCanUseTool.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export type | `CanUseToolFn` |
| 28 | function | `useCanUseTool` |
| 192 | function | `_temp2` |
| 197 | function | `_temp` |
| 203 | export default | `default` |

### `hooks/useChromeExtensionNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | function | `getChromeFlag` |
| 16 | export function | `useChromeExtensionNotification` |
| 19 | async function | `_temp` |

### `hooks/useClaudeCodeHintRecommendation.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | type | `UseClaudeCodeHintRecommendationResult` |
| 24 | export function | `useClaudeCodeHintRecommendation` |

### `hooks/useClipboardImageHint.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `useClipboardImageHint` |

### `hooks/useCommandKeybindings.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | type | `Props` |
| 37 | export function | `CommandKeybindingHandlers` |

### `hooks/useCommandQueue.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `useCommandQueue` |

### `hooks/useCopyOnSelect.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `Selection` |
| 26 | export function | `useCopyOnSelect` |
| 93 | export function | `useSelectionBgColor` |

### `hooks/useDeferredHookMessages.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `useDeferredHookMessages` |

### `hooks/useDiffData.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `DiffFile` |
| 23 | export type | `DiffData` |
| 34 | export function | `useDiffData` |

### `hooks/useDiffInIDE.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | type | `Props` |
| 46 | export function | `useDiffInIDE` |
| 170 | export function | `computeEditsFromContents` |
| 216 | async function | `showDiffInIDE` |
| 329 | async function | `closeTabInIDE` |
| 346 | function | `isClosedMessage` |
| 358 | function | `isRejectedMessage` |
| 370 | function | `isSaveMessage` |

### `hooks/useDirectConnect.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | type | `UseDirectConnectResult` |
| 31 | type | `UseDirectConnectProps` |
| 39 | export function | `useDirectConnect` |

### `hooks/useDoublePress.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export constant | `DOUBLE_PRESS_TIMEOUT_MS` |
| 8 | export function | `useDoublePress` |

### `hooks/useDynamicConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `useDynamicConfig` |

### `hooks/useElapsedTime.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `useElapsedTime` |

### `hooks/useExitOnCtrlCD.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `ExitState` |
| 11 | type | `KeybindingOptions` |
| 16 | type | `UseKeybindingsHook` |
| 45 | export function | `useExitOnCtrlCD` |

### `hooks/useExitOnCtrlCDWithKeybindings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `useExitOnCtrlCDWithKeybindings` |

### `hooks/useFileHistorySnapshotInit.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `useFileHistorySnapshotInit` |

### `hooks/useGlobalKeybindings.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | type | `Props` |
| 36 | export function | `GlobalKeybindingHandlers` |

### `hooks/useHistorySearch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `useHistorySearch` |

### `hooks/useIdeAtMentioned.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `IDEAtMentioned` |
| 33 | export function | `useIdeAtMentioned` |

### `hooks/useIdeConnectionStatus.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `IdeStatus` |
| 6 | type | `IdeConnectionResult` |
| 11 | export function | `useIdeConnectionStatus` |

### `hooks/useIDEIntegration.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `UseIDEIntegrationProps` |
| 15 | export function | `useIDEIntegration` |

### `hooks/useIdeLogging.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `useIdeLogging` |

### `hooks/useIdeSelection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `SelectionPoint` |
| 15 | export type | `SelectionData` |
| 24 | export type | `IDESelection` |
| 59 | export function | `useIdeSelection` |

### `hooks/useInboxPoller.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 81 | function | `getAgentNameToPoll` |
| 109 | type | `Props` |
| 126 | export function | `useInboxPoller` |

### `hooks/useInputBuffer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `BufferEntry` |
| 11 | export type | `UseInputBufferProps` |
| 16 | export type | `UseInputBufferResult` |
| 27 | export function | `useInputBuffer` |

### `hooks/useIssueFlagBanner.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 45 | export function | `isSessionContainerCompatible` |
| 74 | export function | `hasFrictionSignal` |
| 92 | export function | `useIssueFlagBanner` |

### `hooks/useLogMessages.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `useLogMessages` |

### `hooks/useLspPluginRecommendation.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export type | `LspRecommendationState` |
| 37 | type | `UseLspPluginRecommendationResult` |
| 41 | export function | `useLspPluginRecommendation` |
| 182 | function | `_temp2` |
| 191 | function | `_temp` |

### `hooks/useMailboxBridge.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | type | `Props` |
| 9 | export function | `useMailboxBridge` |

### `hooks/useMainLoopModel.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `useMainLoopModel` |

### `hooks/useManagePlugins.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 37 | export function | `useManagePlugins` |

### `hooks/useMemoryUsage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `MemoryUsageStatus` |
| 6 | export type | `MemoryUsageInfo` |
| 18 | export function | `useMemoryUsage` |

### `hooks/useMergedClients.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `mergeClients` |
| 15 | export function | `useMergedClients` |

### `hooks/useMergedCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `useMergedCommands` |

### `hooks/useMergedTools.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export function | `useMergedTools` |

### `hooks/useMinDisplayTime.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `useMinDisplayTime` |

### `hooks/useNotifyAfterTimeout.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export constant | `DEFAULT_INTERACTION_THRESHOLD_MS` |
| 11 | function | `getTimeSinceLastInteraction` |
| 15 | function | `hasRecentInteraction` |
| 19 | function | `shouldNotify` |
| 38 | export function | `useNotifyAfterTimeout` |

### `hooks/useOfficialMarketplaceNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `useOfficialMarketplaceNotification` |
| 15 | async function | `_temp` |

### `hooks/usePasteHandler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `PasteHandlerProps` |
| 30 | export function | `usePasteHandler` |

### `hooks/usePluginRecommendationBase.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | type | `AddNotification` |
| 16 | type | `PluginData` |
| 24 | export function | `usePluginRecommendationBase` |
| 80 | export async function | `installPluginAndNotify` |

### `hooks/usePromptsFromClaudeInChrome.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `usePromptsFromClaudeInChrome` |
| 67 | function | `_temp` |
| 68 | function | `findChromeClient` |

### `hooks/usePromptSuggestion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | type | `Props` |
| 15 | export function | `usePromptSuggestion` |

### `hooks/usePrStatus.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `PrStatusState` |
| 35 | export function | `usePrStatus` |

### `hooks/useQueueProcessor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | type | `UseQueueProcessorParams` |
| 28 | export function | `useQueueProcessor` |

### `hooks/useRemoteSession.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 43 | type | `UseRemoteSessionProps` |
| 57 | type | `UseRemoteSessionResult` |
| 76 | export function | `useRemoteSession` |

### `hooks/useReplBridge.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export constant | `BRIDGE_FAILURE_DISMISS_MS` |
| 53 | export function | `useReplBridge` |

### `hooks/useScheduledTasks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `Props` |
| 40 | export function | `useScheduledTasks` |
| 129 | function | `formatCronFireTime` |

### `hooks/useSearchInput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | type | `UseSearchInputOptions` |
| 35 | type | `UseSearchInputReturn` |
| 42 | function | `isKillKey` |
| 52 | function | `isYankKey` |
| 84 | export function | `useSearchInput` |

### `hooks/useSessionBackgrounding.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `UseSessionBackgroundingProps` |
| 22 | type | `UseSessionBackgroundingResult` |
| 27 | export function | `useSessionBackgrounding` |

### `hooks/useSettings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `ReadonlySettings` |
| 15 | export function | `useSettings` |

### `hooks/useSettingsChange.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `useSettingsChange` |

### `hooks/useSkillImprovementSurvey.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `SkillImprovementSuggestion` |
| 19 | type | `SetMessages` |
| 21 | export function | `useSkillImprovementSurvey` |

### `hooks/useSkillsChange.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `useSkillsChange` |

### `hooks/useSSHSession.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | type | `UseSSHSessionResult` |
| 40 | type | `UseSSHSessionProps` |
| 48 | export function | `useSSHSession` |

### `hooks/useSwarmInitialization.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | type | `SetAppState` |
| 30 | export function | `useSwarmInitialization` |

### `hooks/useSwarmPermissionPoller.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | function | `parsePermissionUpdates` |
| 58 | export type | `PermissionResponseCallback` |
| 73 | type | `PendingCallbackRegistry` |
| 82 | export function | `registerPermissionCallback` |
| 94 | export function | `unregisterPermissionCallback` |
| 104 | export function | `hasPermissionCallback` |
| 113 | export function | `clearAllPendingCallbacks` |
| 124 | export function | `processMailboxPermissionResponse` |
| 165 | export type | `SandboxPermissionResponseCallback` |
| 179 | export function | `registerSandboxPermissionCallback` |
| 191 | export function | `hasSandboxPermissionCallback` |
| 201 | export function | `processSandboxPermissionResponse` |
| 231 | function | `processResponse` |
| 268 | export function | `useSwarmPermissionPoller` |

### `hooks/useTaskListWatcher.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | type | `Props` |
| 34 | export function | `useTaskListWatcher` |
| 197 | function | `findAvailableTask` |
| 213 | function | `formatTaskAsPrompt` |

### `hooks/useTasksV2.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | class | `TasksV2Store` |
| 202 | function | `getStore` |
| 208 | function constant | `NOOP` |
| 209 | function constant | `NOOP_SUBSCRIBE` |
| 210 | function constant | `NOOP_SNAPSHOT` |
| 218 | export function | `useTasksV2` |
| 236 | export function | `useTasksV2WithCollapseEffect` |

### `hooks/useTeammateViewAutoExit.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `useTeammateViewAutoExit` |

### `hooks/useTeleportResume.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `TeleportResumeError` |
| 14 | export type | `TeleportSource` |
| 15 | export function | `useTeleportResume` |

### `hooks/useTerminalSize.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `useTerminalSize` |

### `hooks/useTextInput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | type | `MaybeCursor` |
| 28 | type | `InputHandler` |
| 29 | type | `InputMapper` |
| 30 | function constant | `NOOP_HANDLER` |
| 31 | function | `mapInput` |
| 38 | export type | `UseTextInputProps` |
| 73 | export function | `useTextInput` |

### `hooks/useTimeout.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `useTimeout` |

### `hooks/useTurnDiffs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `TurnFileDiff` |
| 15 | export type | `TurnDiff` |
| 27 | type | `FileEditResult` |
| 29 | type | `TurnDiffCache` |
| 36 | function | `isFileEditResult` |
| 49 | function | `isFileWriteOutput` |
| 55 | function | `countHunkLines` |
| 70 | function | `getUserPromptPreview` |
| 79 | function | `computeTurnStats` |
| 100 | export function | `useTurnDiffs` |

### `hooks/useTypeahead.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 45 | function | `isPathMetadata` |
| 52 | function | `getPreservedSelection` |
| 75 | function | `buildResumeInputFromSuggestion` |
| 81 | type | `Props` |
| 108 | type | `UseTypeaheadResult` |
| 123 | export function | `extractSearchToken` |
| 148 | export function | `formatReplacementValue` |
| 178 | export function | `applyShellSuggestion` |
| 197 | function | `applyTriggerSuggestion` |
| 211 | async function | `generateBashSuggestions` |
| 237 | export function | `applyDirectorySuggestion` |
| 261 | export function | `extractCompletionToken` |
| 326 | function | `extractCommandNameAndArgs` |
| 343 | function | `hasCommandWithArguments` |
| 353 | export function | `useTypeahead` |

### `hooks/useUpdateNotification.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `getSemverPart` |
| 8 | export function | `shouldShowUpdateNotification` |
| 16 | export function | `useUpdateNotification` |

### `hooks/useVimInput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | type | `UseVimInputProps` |
| 34 | export function | `useVimInput` |

### `hooks/useVirtualScroll.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 59 | function constant | `NOOP_UNSUB` |
| 61 | export type | `VirtualScrollResult` |
| 142 | export function | `useVirtualScroll` |

### `hooks/useVoice.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 121 | export function | `normalizeLanguageForSTT` |
| 140 | type | `VoiceModule` |
| 143 | type | `VoiceState` |
| 145 | type | `UseVoiceOptions` |
| 152 | type | `UseVoiceReturn` |
| 172 | export constant | `FIRST_PRESS_FALLBACK_MS` |
| 185 | export function | `computeLevel` |
| 199 | export function | `useVoice` |

### `hooks/useVoiceEnabled.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `useVoiceEnabled` |

### `hooks/useVoiceIntegration.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 61 | function | `matchesKeyboardEvent` |
| 87 | type | `InsertTextHandle` |
| 92 | type | `UseVoiceIntegrationArgs` |
| 97 | type | `InterimRange` |
| 101 | type | `StripOpts` |
| 110 | type | `UseVoiceIntegrationResult` |
| 118 | export function | `useVoiceIntegration` |
| 373 | export function | `useVoiceKeybindingHandler` |
| 673 | export function | `VoiceKeybindingHandler` |

### `ink/Ansi.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `Props` |
| 12 | type | `SpanProps` |
| 32 | export constant | `Ansi` |
| 110 | type | `Span` |
| 118 | function | `parseToSpans` |
| 158 | function | `textStyleToSpanProps` |
| 196 | function | `colorToString` |
| 212 | function | `propsEqual` |
| 215 | function | `hasAnyProps` |
| 218 | function | `hasAnyTextProps` |
| 223 | type | `BaseTextStyleProps` |
| 233 | function | `StyledText` |

### `ink/bidi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | type | `ClusteredChar` |
| 29 | function | `needsBidi` |
| 39 | function | `getBidi` |
| 53 | export function | `reorderBidi` |
| 107 | function | `reverseRange` |
| 117 | function | `reverseRangeNumbers` |
| 131 | function | `hasRTLCharacters` |

### `ink/clearTerminal.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | function | `isWindowsTerminal` |
| 20 | function | `isMintty` |
| 32 | function | `isModernWindowsTerminal` |
| 59 | export function | `getClearTerminalSequence` |
| 74 | export constant | `clearTerminal` |

### `ink/colorize.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | function | `boostChalkLevelForXtermJs` |
| 47 | function | `clampChalkLevelForTmux` |
| 61 | export constant | `CHALK_BOOSTED_FOR_XTERMJS` |
| 62 | export constant | `CHALK_CLAMPED_FOR_TMUX` |
| 64 | export type | `ColorType` |
| 69 | export function constant | `colorize` |
| 176 | export function | `applyTextStyles` |
| 226 | export function | `applyColor` |

### `ink/components/AlternateScreen.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `Props` |
| 33 | export function | `AlternateScreen` |

### `ink/components/App.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | type | `Props` |
| 94 | type | `State` |
| 101 | export default | `default` |
| 444 | function | `processKeysInBatch` |
| 515 | export function | `handleMouseEvent` |

### `ink/components/AppContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `Props` |
| 21 | export default | `default` |

### `ink/components/Box.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `Props` |
| 51 | function | `Box` |
| 213 | export default | `default` |

### `ink/components/Button.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | type | `ButtonState` |
| 15 | export type | `Props` |
| 39 | function | `Button` |
| 187 | function | `_temp` |
| 190 | export default | `default` |

### `ink/components/ClockContext.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `Clock` |
| 10 | export function | `createClock` |
| 69 | export constant | `ClockContext` |
| 75 | export function | `ClockProvider` |
| 109 | function | `_temp` |

### `ink/components/CursorDeclarationContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `CursorDeclaration` |
| 23 | export type | `CursorDeclarationSetter` |
| 32 | export default | `default` |

### `ink/components/ErrorOverview.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | function constant | `cleanupPath` |
| 16 | function | `getStackUtils` |
| 25 | type | `Props` |
| 28 | export default function | `ErrorOverview` |

### `ink/components/Link.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `Props` |
| 11 | export default function | `Link` |

### `ink/components/Newline.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `Props` |
| 15 | export default function | `Newline` |

### `ink/components/NoSelect.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | type | `Props` |
| 35 | export function | `NoSelect` |

### `ink/components/RawAnsi.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `Props` |
| 28 | export function | `RawAnsi` |

### `ink/components/ScrollBox.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `ScrollBoxHandle` |
| 63 | export type | `ScrollBoxProps` |
| 82 | function | `ScrollBox` |
| 236 | export default | `default` |

### `ink/components/Spacer.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export default function | `Spacer` |

### `ink/components/StdinContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `Props` |
| 49 | export default | `default` |

### `ink/components/TerminalFocusContext.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `TerminalFocusContextProps` |
| 20 | export function | `TerminalFocusProvider` |
| 51 | export default | `default` |

### `ink/components/TerminalSizeContext.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export type | `TerminalSize` |
| 6 | export constant | `TerminalSizeContext` |

### `ink/components/Text.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `BaseProps` |
| 49 | type | `WeightProps` |
| 59 | export type | `Props` |
| 114 | export default function | `Text` |

### `ink/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export constant | `FRAME_INTERVAL_MS` |

### `ink/dom.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `InkNode` |
| 18 | export type | `TextName` |
| 19 | export type | `ElementNames` |
| 28 | export type | `NodeNames` |
| 31 | export type | `DOMElement` |
| 93 | export type | `TextNode` |
| 99 | export type | `DOMNode` |
| 108 | export type | `DOMNodeAttribute` |
| 110 | export function constant | `createNode` |
| 134 | export function constant | `appendChildNode` |
| 155 | export function constant | `insertBeforeNode` |
| 204 | export function constant | `removeChildNode` |
| 225 | function | `collectRemovedRects` |
| 247 | export function constant | `setAttribute` |
| 266 | export function constant | `setStyle` |
| 276 | export function constant | `setTextStyles` |
| 291 | function | `stylesEqual` |
| 295 | function | `shallowEqual` |
| 318 | export function constant | `createTextNode` |
| 393 | export function constant | `markDirty` |
| 419 | export function constant | `scheduleRenderFrom` |
| 425 | export function constant | `setTextNodeValue` |
| 439 | function | `isDOMElement` |
| 446 | export function constant | `clearYogaNodeReferences` |
| 465 | export function | `findOwnerChainAtRow` |

### `ink/events/click-event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export class | `ClickEvent` |

### `ink/events/dispatcher.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `DispatchListener` |
| 19 | function | `getHandler` |
| 46 | function | `collectListeners` |
| 87 | function | `processDispatchQueue` |
| 122 | function | `getEventPriority` |
| 142 | type | `DiscreteUpdates` |
| 161 | export class | `Dispatcher` |

### `ink/events/emitter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export class | `EventEmitter` |

### `ink/events/event-handlers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `KeyboardEventHandler` |
| 8 | type | `FocusEventHandler` |
| 9 | type | `PasteEventHandler` |
| 10 | type | `ResizeEventHandler` |
| 11 | type | `ClickEventHandler` |
| 12 | type | `HoverEventHandler` |
| 21 | export type | `EventHandlerProps` |
| 60 | export constant | `EVENT_HANDLER_PROPS` |

### `ink/events/event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export class | `Event` |

### `ink/events/focus-event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export class | `FocusEvent` |

### `ink/events/input-event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `Key` |
| 27 | function | `parseKey` |
| 192 | export class | `InputEvent` |

### `ink/events/keyboard-event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export class | `KeyboardEvent` |
| 32 | function | `keyFromParsed` |

### `ink/events/terminal-event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `EventPhase` |
| 5 | type | `TerminalEventInit` |
| 19 | export class | `TerminalEvent` |
| 104 | export type | `EventTarget` |

### `ink/events/terminal-focus-event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `TerminalFocusEventType` |
| 12 | export class | `TerminalFocusEvent` |

### `ink/focus.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export class | `FocusManager` |
| 134 | function | `collectTabbable` |
| 140 | function | `walkTree` |
| 153 | function | `isInTree` |
| 166 | export function | `getRootNode` |
| 179 | export function | `getFocusManager` |

### `ink/frame.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `Frame` |
| 22 | export function | `emptyFrame` |
| 36 | export type | `FlickerReason` |
| 38 | export type | `FrameEvent` |
| 73 | export type | `Patch` |
| 94 | export type | `Diff` |
| 105 | export function | `shouldClearScreen` |

### `ink/get-max-width.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | function constant | `getMaxWidth` |
| 27 | export default | `default` |

### `ink/hit-test.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `hitTest` |
| 49 | export function | `dispatchClick` |
| 102 | export function | `dispatchHover` |

### `ink/hooks/use-animation-frame.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export function | `useAnimationFrame` |

### `ink/hooks/use-app.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | function constant | `useApp` |
| 8 | export default | `default` |

### `ink/hooks/use-declared-cursor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export function | `useDeclaredCursor` |

### `ink/hooks/use-input.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | type | `Handler` |
| 8 | type | `Options` |
| 42 | function constant | `useInput` |
| 92 | export default | `default` |

### `ink/hooks/use-interval.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `useAnimationTimer` |
| 43 | export function | `useInterval` |

### `ink/hooks/use-search-highlight.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `useSearchHighlight` |

### `ink/hooks/use-selection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `useSelection` |
| 89 | function constant | `NO_SUBSCRIBE` |
| 90 | function constant | `ALWAYS_FALSE` |
| 97 | export function | `useHasSelection` |

### `ink/hooks/use-stdin.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | function constant | `useStdin` |
| 8 | export default | `default` |

### `ink/hooks/use-tab-status.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `TabStatusKind` |
| 13 | function constant | `rgb` |
| 53 | export function | `useTabStatus` |

### `ink/hooks/use-terminal-focus.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `useTerminalFocus` |

### `ink/hooks/use-terminal-title.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `useTerminalTitle` |

### `ink/hooks/use-terminal-viewport.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `ViewportEntry` |
| 29 | export function | `useTerminalViewport` |

### `ink/ink.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 61 | function | `makeAltScreenParkPatch` |
| 67 | export type | `Options` |
| 76 | export default | `default` |
| 1664 | export function | `drainStdin` |

### `ink/instances.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export default | `default` |

### `ink/layout/engine.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `createLayoutNode` |

### `ink/layout/geometry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export type | `Point` |
| 6 | export type | `Size` |
| 11 | export type | `Rectangle` |
| 14 | export type | `Edges` |
| 22 | export function | `edges` |
| 23 | export function | `edges` |
| 24 | export function | `edges` |
| 30 | export function | `edges` |
| 41 | export function | `addEdges` |
| 51 | export constant | `ZERO_EDGES` |
| 54 | export function | `resolveEdges` |
| 63 | export function | `unionRect` |
| 71 | export function | `clampRect` |
| 84 | export function | `withinBounds` |
| 93 | export function | `clamp` |

### `ink/layout/node.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `LayoutEdge` |
| 15 | export type | `LayoutEdge` |
| 17 | export constant | `LayoutGutter` |
| 22 | export type | `LayoutGutter` |
| 24 | export constant | `LayoutDisplay` |
| 28 | export type | `LayoutDisplay` |
| 30 | export constant | `LayoutFlexDirection` |
| 36 | export type | `LayoutFlexDirection` |
| 39 | export constant | `LayoutAlign` |
| 46 | export type | `LayoutAlign` |
| 48 | export constant | `LayoutJustify` |
| 56 | export type | `LayoutJustify` |
| 58 | export constant | `LayoutWrap` |
| 63 | export type | `LayoutWrap` |
| 65 | export constant | `LayoutPositionType` |
| 69 | export type | `LayoutPositionType` |
| 72 | export constant | `LayoutOverflow` |
| 77 | export type | `LayoutOverflow` |
| 80 | export type | `LayoutMeasureFunc` |
| 85 | export constant | `LayoutMeasureMode` |
| 90 | export type | `LayoutMeasureMode` |
| 93 | export type | `LayoutNode` |

### `ink/layout/yoga.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 54 | export class | `YogaLayoutNode` |
| 306 | export function | `createYogaLayoutNode` |

### `ink/line-width-cache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `lineWidth` |

### `ink/log-update.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | type | `State` |
| 35 | type | `Options` |
| 43 | export class | `LogUpdate` |
| 470 | function | `transitionHyperlink` |
| 482 | function | `transitionStyle` |
| 495 | function | `readLine` |
| 503 | function | `fullResetSequence_CAUSES_FLICKER` |
| 515 | function | `renderFrame` |
| 527 | function | `renderFrameSlice` |
| 625 | type | `Delta` |
| 638 | function | `writeCellWithStyleStr` |
| 693 | function | `moveCursorTo` |
| 733 | function | `needsWidthCompensation` |
| 752 | class | `VirtualScreen` |

### `ink/measure-element.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `Output` |
| 18 | function constant | `measureElement` |
| 23 | export default | `default` |

### `ink/measure-text.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `Output` |
| 11 | function | `measureText` |
| 47 | export default | `default` |

### `ink/node-cache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `CachedLayout` |
| 18 | export constant | `nodeCache` |
| 21 | export constant | `pendingClears` |
| 34 | export function | `addPendingClear` |
| 50 | export function | `consumeAbsoluteRemovedFlag` |

### `ink/optimizer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `optimize` |

### `ink/output.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | type | `ClusteredChar` |
| 51 | type | `Options` |
| 62 | export type | `Operation` |
| 71 | type | `WriteOperation` |
| 86 | type | `ClipOperation` |
| 91 | export type | `Clip` |
| 104 | function | `intersectClip` |
| 114 | function | `maxDefined` |
| 123 | function | `minDefined` |
| 132 | type | `UnclipOperation` |
| 136 | type | `BlitOperation` |
| 145 | type | `ShiftOperation` |
| 152 | type | `ClearOperation` |
| 165 | type | `NoSelectOperation` |
| 170 | export default | `default` |
| 534 | function | `stylesEqual` |
| 553 | function | `styledCharsWithGraphemeClustering` |
| 586 | function | `flushBuffer` |
| 633 | function | `writeLineToScreen` |

### `ink/parse-keypress.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 67 | function | `createPasteKey` |
| 84 | export constant | `DECRPM_STATUS` |
| 96 | export type | `TerminalResponse` |
| 122 | function | `parseTerminalResponse` |
| 177 | function | `splitNumericParams` |
| 182 | export type | `KeyParseState` |
| 190 | export constant | `INITIAL_STATE` |
| 196 | function | `inputToString` |
| 213 | export function | `parseMultipleKeypresses` |
| 408 | export constant | `nonAlphanumericKeys` |
| 423 | function constant | `isShiftKey` |
| 440 | function constant | `isCtrlKey` |
| 465 | function | `decodeModifier` |
| 487 | function | `keycodeToName` |
| 543 | export type | `ParsedKey` |
| 561 | export type | `ParsedResponse` |
| 571 | export type | `ParsedMouse` |
| 587 | export type | `ParsedInput` |
| 594 | function | `parseMouseEvent` |
| 611 | function | `parseKeypress` |
| 787 | function | `createNavKey` |

### `ink/reconciler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 60 | type | `AnyObject` |
| 62 | function constant | `diff` |
| 95 | function constant | `cleanupYogaNode` |
| 108 | type | `Props` |
| 110 | type | `HostContext` |
| 114 | function | `setEventHandler` |
| 121 | function | `applyProp` |
| 152 | type | `FiberLike` |
| 158 | export function | `getOwnerChain` |
| 180 | export function | `isDebugRepaintsEnabled` |
| 187 | export constant | `dispatcher` |
| 205 | export function | `recordYogaMs` |
| 208 | export function | `getLastYogaMs` |
| 211 | export function | `markCommitStart` |
| 214 | export function | `getLastCommitMs` |
| 217 | export function | `resetProfileCounters` |
| 512 | export default | `default` |

### `ink/render-border.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `BorderTextOptions` |
| 16 | export constant | `CUSTOM_BORDER_STYLES` |
| 30 | export type | `BorderStyle` |
| 35 | function | `embedTextInBorder` |
| 70 | function | `styleBorderLine` |
| 82 | function constant | `renderBorder` |
| 231 | export default | `default` |

### `ink/render-node-to-output.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | function | `isXtermJsHost` |
| 36 | export function | `resetLayoutShifted` |
| 40 | export function | `didLayoutShift` |
| 49 | export type | `ScrollHint` |
| 60 | export function | `resetScrollHint` |
| 66 | export function | `getScrollHint` |
| 77 | export function | `resetScrollDrainNode` |
| 81 | export function | `getScrollDrainNode` |
| 93 | export type | `FollowScroll` |
| 100 | export function | `consumeFollowScroll` |
| 124 | function | `drainAdaptive` |
| 161 | function | `drainProportional` |
| 184 | function | `wrapWithOsc8Link` |
| 192 | function | `buildCharToSegmentMap` |
| 211 | function | `applyStylesToWrappedText` |
| 335 | function | `wrapWithSoftWrap` |
| 365 | function | `applyPaddingToText` |
| 387 | function | `renderNodeToOutput` |
| 1257 | function | `renderChildren` |
| 1296 | function | `clipsBothAxes` |
| 1309 | function | `siblingSharesY` |
| 1337 | function | `blitEscapingAbsoluteDescendants` |
| 1377 | function | `renderScrolledChildren` |
| 1450 | function | `dropSubtreeCache` |
| 1462 | export default | `default` |

### `ink/render-to-screen.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export type | `MatchPosition` |
| 59 | export function | `renderToScreen` |
| 149 | export function | `scanPositions` |
| 212 | export function | `applyPositionedHighlight` |

### `ink/renderer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `RenderOptions` |
| 29 | export type | `Renderer` |
| 31 | export default function | `createRenderer` |

### `ink/root.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `RenderOptions` |
| 46 | export type | `Instance` |
| 67 | export type | `Root` |
| 76 | export function constant | `renderSync` |
| 107 | function constant | `wrappedRender` |
| 123 | export default | `default` |
| 129 | export async function | `createRoot` |
| 159 | function constant | `getOptions` |
| 172 | function constant | `getInstance` |

### `ink/screen.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export class | `CharPool` |
| 57 | export class | `HyperlinkPool` |
| 112 | export class | `StylePool` |
| 271 | function | `hasVisibleSpaceEffect` |
| 302 | export type | `Hyperlink` |
| 308 | export type | `Cell` |
| 325 | function | `initCharAscii` |
| 342 | function | `packWord1` |
| 366 | export type | `Screen` |
| 417 | function | `isEmptyCellByIndex` |
| 424 | export function | `isEmptyCellAt` |
| 432 | export function | `isCellEmpty` |
| 445 | function | `internHyperlink` |
| 451 | export function | `createScreen` |
| 501 | export function | `resetScreen` |
| 554 | export function | `migrateScreenPools` |
| 593 | export function | `cellAt` |
| 602 | export function | `cellAtIndex` |
| 624 | export function | `visibleCellAtIndex` |
| 656 | function | `cellAtCI` |
| 666 | export function | `charInCellAt` |
| 693 | export function | `setCellAt` |
| 817 | export function | `setCellStyleId` |
| 845 | function | `internCharString` |
| 858 | export function | `blitRegion` |
| 959 | export function | `clearRegion` |
| 1057 | export function | `shiftRows` |
| 1097 | export constant | `OSC8_PREFIX` |
| 1099 | export function | `extractHyperlinkFromStyles` |
| 1113 | export function | `filterOutHyperlinkStyles` |
| 1126 | export function | `diff` |
| 1142 | type | `DiffCallback` |
| 1156 | export function | `diffEach` |
| 1213 | function | `findNextDiff` |
| 1230 | function | `diffRowBoth` |
| 1263 | function | `diffRowRemoved` |
| 1283 | function | `diffRowAdded` |
| 1305 | function | `diffSameWidth` |
| 1378 | function | `diffDifferentWidth` |
| 1471 | export function | `markNoSelectRegion` |

### `ink/searchHighlight.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export function | `applySearchHighlight` |

### `ink/selection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | type | `Point` |
| 19 | export type | `SelectionState` |
| 65 | export function | `createSelectionState` |
| 79 | export function | `startSelection` |
| 100 | export function | `updateSelection` |
| 116 | export function | `finishSelection` |
| 122 | export function | `clearSelection` |
| 151 | function | `charClass` |
| 162 | function | `wordBoundsAt` |
| 227 | function | `comparePoints` |
| 240 | export function | `selectWordAt` |
| 260 | function | `isUrlChar` |
| 272 | export function | `findPlainTextUrlAt` |
| 368 | export function | `selectLineAt` |
| 389 | export function | `extendSelection` |
| 425 | export type | `FocusMove` |
| 442 | export function | `moveFocus` |
| 470 | export function | `shiftSelection` |
| 573 | export function | `shiftAnchor` |
| 625 | export function | `shiftSelectionForFollow` |
| 676 | export function | `hasSelection` |
| 684 | export function | `selectionBounds` |
| 698 | export function | `isCellSelected` |
| 716 | function | `extractRowText` |
| 750 | function | `joinRows` |
| 773 | export function | `getSelectedText` |
| 813 | export function | `captureScrolledRows` |
| 893 | export function | `applySelectionOverlay` |

### `ink/squash-text-nodes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `StyledSegment` |
| 18 | export function | `squashTextNodesToSegments` |
| 69 | function | `squashTextNodes` |
| 92 | export default | `default` |

### `ink/stringWidth.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | function | `stringWidthJavaScript` |
| 92 | function | `needsSegmentation` |
| 106 | function | `getEmojiWidth` |
| 129 | function | `isZeroWidth` |
| 220 | export constant | `stringWidth` |

### `ink/styles.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `RGBColor` |
| 16 | export type | `HexColor` |
| 17 | export type | `Ansi256Color` |
| 18 | export type | `AnsiColor` |
| 37 | export type | `Color` |
| 44 | export type | `TextStyles` |
| 55 | export type | `Styles` |
| 406 | function constant | `applyPositionStyles` |
| 420 | function | `applyPositionEdge` |
| 434 | function constant | `applyOverflowStyles` |
| 454 | function constant | `applyMarginStyles` |
| 484 | function constant | `applyPaddingStyles` |
| 514 | function constant | `applyFlexStyles` |
| 630 | function constant | `applyDimensionStyles` |
| 684 | function constant | `applyDisplayStyles` |
| 692 | function constant | `applyBorderStyles` |
| 741 | function constant | `applyGapStyles` |
| 755 | function constant | `styles` |
| 771 | export default | `default` |

### `ink/supports-hyperlinks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export constant | `ADDITIONAL_HYPERLINK_TERMINALS` |
| 14 | type | `EnvLike` |
| 16 | type | `SupportsHyperlinksOptions` |
| 26 | export function | `supportsHyperlinks` |

### `ink/tabstops.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `expandTabs` |

### `ink/terminal-focus-state.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `TerminalFocusState` |
| 12 | export function | `setTerminalFocused` |
| 26 | export function | `getTerminalFocused` |
| 30 | export function | `getTerminalFocusState` |
| 35 | export function | `subscribeTerminalFocus` |
| 42 | export function | `resetTerminalFocusState` |

### `ink/terminal-querier.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export type | `TerminalQuery` |
| 37 | type | `DecrpmResponse` |
| 38 | type | `Da1Response` |
| 39 | type | `Da2Response` |
| 40 | type | `KittyResponse` |
| 41 | type | `CursorPosResponse` |
| 42 | type | `OscResponse` |
| 43 | type | `XtversionResponse` |
| 49 | export function | `decrqm` |
| 59 | export function | `da1` |
| 67 | export function | `da2` |
| 76 | export function | `kittyKeyboard` |
| 87 | export function | `cursorPosition` |
| 96 | export function | `oscColor` |
| 108 | export function | `xtversion` |
| 120 | type | `Pending` |
| 128 | export class | `TerminalQuerier` |

### `ink/terminal.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `Progress` |
| 25 | export function | `isProgressReportingAvailable` |
| 70 | export function | `isSynchronizedOutputSupported` |
| 134 | export function | `setXtversionName` |
| 143 | export function | `isXtermJs` |
| 167 | export function | `supportsExtendedKeys` |
| 177 | export function | `hasCursorUpViewportYankBug` |
| 183 | export constant | `SYNC_OUTPUT_SUPPORTED` |
| 185 | export type | `Terminal` |
| 190 | export function | `writeDiffToTerminal` |

### `ink/termio.ts`

- No top-level declarations detected by the generator.

### `ink/termio/ansi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export constant | `C0` |
| 47 | export constant | `ESC` |
| 48 | export constant | `BEL` |
| 49 | export constant | `SEP` |
| 54 | export constant | `ESC_TYPE` |
| 65 | export function | `isC0` |
| 73 | export function | `isEscFinal` |

### `ink/termio/csi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export constant | `CSI_PREFIX` |
| 14 | export constant | `CSI_RANGE` |
| 24 | export function | `isCSIParam` |
| 29 | export function | `isCSIIntermediate` |
| 36 | export function | `isCSIFinal` |
| 45 | export function | `csi` |
| 56 | export constant | `CSI` |
| 104 | export constant | `ERASE_DISPLAY` |
| 109 | export constant | `ERASE_LINE_REGION` |
| 114 | export type | `CursorStyle` |
| 116 | export constant | `CURSOR_STYLES` |
| 129 | export function | `cursorUp` |
| 134 | export function | `cursorDown` |
| 139 | export function | `cursorForward` |
| 144 | export function | `cursorBack` |
| 149 | export function | `cursorTo` |
| 154 | export constant | `CURSOR_LEFT` |
| 157 | export function | `cursorPosition` |
| 162 | export constant | `CURSOR_HOME` |
| 169 | export function | `cursorMove` |
| 189 | export constant | `CURSOR_SAVE` |
| 192 | export constant | `CURSOR_RESTORE` |
| 197 | export function | `eraseToEndOfLine` |
| 202 | export function | `eraseToStartOfLine` |
| 207 | export function | `eraseLine` |
| 212 | export constant | `ERASE_LINE` |
| 215 | export function | `eraseToEndOfScreen` |
| 220 | export function | `eraseToStartOfScreen` |
| 225 | export function | `eraseScreen` |
| 230 | export constant | `ERASE_SCREEN` |
| 233 | export constant | `ERASE_SCROLLBACK` |
| 239 | export function | `eraseLines` |
| 255 | export function | `scrollUp` |
| 260 | export function | `scrollDown` |
| 265 | export function | `setScrollRegion` |
| 270 | export constant | `RESET_SCROLL_REGION` |
| 277 | export constant | `PASTE_START` |
| 280 | export constant | `PASTE_END` |
| 287 | export constant | `FOCUS_IN` |
| 290 | export constant | `FOCUS_OUT` |
| 301 | export constant | `ENABLE_KITTY_KEYBOARD` |
| 307 | export constant | `DISABLE_KITTY_KEYBOARD` |
| 314 | export constant | `ENABLE_MODIFY_OTHER_KEYS` |
| 319 | export constant | `DISABLE_MODIFY_OTHER_KEYS` |

### `ink/termio/dec.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export constant | `DEC` |
| 27 | export function | `decset` |
| 32 | export function | `decreset` |
| 37 | export constant | `BSU` |
| 38 | export constant | `ESU` |
| 39 | export constant | `EBP` |
| 40 | export constant | `DBP` |
| 41 | export constant | `EFE` |
| 42 | export constant | `DFE` |
| 43 | export constant | `SHOW_CURSOR` |
| 44 | export constant | `HIDE_CURSOR` |
| 45 | export constant | `ENTER_ALT_SCREEN` |
| 46 | export constant | `EXIT_ALT_SCREEN` |
| 51 | export constant | `ENABLE_MOUSE_TRACKING` |
| 56 | export constant | `DISABLE_MOUSE_TRACKING` |

### `ink/termio/esc.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `parseEsc` |

### `ink/termio/osc.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export constant | `OSC_PREFIX` |
| 14 | export constant | `ST` |
| 18 | export function | `osc` |
| 35 | export function | `wrapForMultiplexer` |
| 62 | export type | `ClipboardPath` |
| 64 | export function | `getClipboardPath` |
| 78 | function | `tmuxPassthrough` |
| 90 | export async function | `tmuxLoadBuffer` |
| 138 | export async function | `setClipboard` |
| 171 | function | `copyNative` |
| 222 | export function | `_resetLinuxCopyCache` |
| 229 | export constant | `OSC` |
| 256 | export function | `parseOSC` |
| 317 | export function | `parseOscColor` |
| 349 | function | `parseTabStatus` |
| 403 | export function | `link` |
| 412 | function | `osc8Id` |
| 420 | export constant | `LINK_END` |
| 425 | export constant | `ITERM2` |
| 432 | export constant | `PROGRESS` |
| 444 | export constant | `CLEAR_ITERM2_PROGRESS` |
| 450 | export constant | `CLEAR_TERMINAL_TITLE` |
| 453 | export constant | `CLEAR_TAB_STATUS` |
| 467 | export function | `supportsTabStatus` |
| 476 | export function | `tabStatus` |

### `ink/termio/parser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | function | `isEmoji` |
| 39 | function | `isEastAsianWide` |
| 54 | function | `hasMultipleCodepoints` |
| 63 | function | `graphemeWidth` |
| 81 | function | `parseCSIParams` |
| 87 | function | `parseCSI` |
| 245 | function | `identifySequence` |
| 272 | export class | `Parser` |

### `ink/termio/sgr.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | type | `Param` |
| 41 | function | `parseParams` |
| 79 | function | `parseExtendedColor` |
| 127 | export function | `applySGR` |

### `ink/termio/tokenize.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `Token` |
| 16 | type | `State` |
| 26 | export type | `Tokenizer` |
| 37 | type | `TokenizerOptions` |
| 57 | export function | `createTokenizer` |
| 94 | type | `InternalState` |
| 99 | function | `tokenize` |

### `ink/termio/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `NamedColor` |
| 32 | export type | `Color` |
| 43 | export type | `UnderlineStyle` |
| 52 | export type | `TextStyle` |
| 68 | export function | `defaultStyle` |
| 86 | export function | `stylesEqual` |
| 104 | export function | `colorsEqual` |
| 126 | export type | `CursorDirection` |
| 128 | export type | `CursorAction` |
| 149 | export type | `EraseAction` |
| 158 | export type | `ScrollAction` |
| 167 | export type | `ModeAction` |
| 177 | export type | `LinkAction` |
| 185 | export type | `TitleAction` |
| 200 | export type | `TabStatusAction` |
| 211 | export type | `TextSegment` |
| 218 | export type | `Grapheme` |
| 224 | export type | `Action` |

### `ink/useTerminalNotification.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | type | `WriteRaw` |
| 8 | export constant | `TerminalWriteContext` |
| 10 | export constant | `TerminalWriteProvider` |
| 12 | export type | `TerminalNotification` |
| 25 | export function | `useTerminalNotification` |

### `ink/warn.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `ifNotInteger` |

### `ink/widest-line.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `widestLine` |

### `ink/wrap-text.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | function | `sliceFit` |
| 15 | function | `truncate` |
| 40 | export default function | `wrapText` |

### `ink/wrapAnsi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `WrapAnsiOptions` |

### `screens/Doctor.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | type | `Props` |
| 37 | type | `AgentInfo` |
| 51 | type | `VersionLockInfo` |
| 57 | function | `DistTagsDisplay` |
| 100 | export function | `Doctor` |
| 503 | function | `_temp18` |
| 506 | function | `_temp17` |
| 509 | function | `_temp16` |
| 512 | function | `_temp15` |
| 515 | function | `_temp14` |
| 518 | function | `_temp13` |
| 521 | function | `_temp12` |
| 524 | function | `_temp11` |
| 527 | function | `_temp10` |
| 530 | function | `_temp1` |
| 533 | function | `_temp0` |
| 539 | function | `_temp9` |
| 542 | function | `_temp8` |
| 550 | function | `_temp7` |
| 553 | function | `_temp6` |
| 557 | function | `_temp5` |
| 563 | function | `_temp4` |
| 566 | function | `_temp3` |
| 569 | function | `_temp2` |
| 572 | function | `_temp` |

### `screens/REPL.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 195 | function constant | `PROACTIVE_NO_OP_SUBSCRIBE` |
| 196 | function constant | `PROACTIVE_FALSE` |
| 197 | function constant | `SUGGEST_BG_PR_NOOP` |
| 311 | function | `median` |
| 321 | function | `TranscriptModeFooter` |
| 368 | function | `TranscriptSearchBar` |
| 484 | function | `AnimatedTerminalTitle` |
| 520 | function | `_temp2` |
| 523 | function | `_temp` |
| 526 | export type | `Props` |
| 571 | export type | `Screen` |
| 572 | export function | `REPL` |

### `screens/ResumeConversation.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | function | `parsePrIdentifier` |
| 47 | type | `Props` |
| 67 | export function | `ResumeConversation` |
| 316 | function | `NoConversationsMessage` |
| 337 | function | `_temp` |
| 340 | function | `CrossProjectMessage` |
| 392 | function | `_temp3` |
| 396 | function | `_temp2` |


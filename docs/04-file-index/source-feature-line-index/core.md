# Source Feature Line Index: core

## Purpose
List feature anchors and line numbers for files in the `core` group.

## Source Facts
- Files in this group: 18.
- Files with detected feature anchors: 18.
- Detected feature anchors: 302.

## Files

### `commands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `clearSkillIndexCache` |
| 34 | 0 | re-export | re-export | `getCommandName` |
| 35 | 0 | re-export | re-export | `meetsAvailabilityRequirement` |
| 52 | 0 | re-export | re-export | `getMcpSkillCommands` |
| 59 | 0 | declaration | export async function | `getCommands` |
| 102 | 0 | constant/internal value | constant | `skillToolCommandSelectors` |
| 104 | 0 | constant/exported value | export constant | `getSkillToolCommands` |
| 106 | 0 | constant/exported value | export constant | `getSlashCommandToolSkills` |
| 113 | 0 | declaration | export function | `clearCommandMemoizationCaches` |
| 124 | 0 | declaration | export function | `clearCommandsCache` |

### `context.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | constant/internal value | constant | `MAX_STATUS_CHARS` |
| 23 | 0 | constant/internal value | constant | `systemPromptInjection` |
| 25 | 0 | declaration | export function | `getSystemPromptInjection` |
| 29 | 0 | declaration | export function | `setSystemPromptInjection` |
| 36 | 0 | function-valued constant | export async function constant | `getGitStatus` |
| 116 | 0 | function-valued constant | export function constant | `getSystemContext` |
| 155 | 0 | function-valued constant | export function constant | `getUserContext` |

### `cost-tracker.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 71 | 0 | type/type-alias | type | `StoredCostState` |
| 87 | 0 | declaration | export function | `getStoredSessionCosts` |
| 130 | 0 | declaration | export function | `restoreCostStateForSession` |
| 143 | 0 | declaration | export function | `saveCurrentSessionCosts` |
| 177 | 0 | declaration | function | `formatCost` |
| 181 | 0 | declaration | function | `formatModelUsage` |
| 228 | 0 | declaration | export function | `formatTotalCost` |
| 246 | 0 | declaration | function | `round` |
| 250 | 0 | declaration | function | `addToTotalModelUsage` |
| 278 | 0 | declaration | export function | `addToTotalSessionCost` |

### `costHook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `useCostSummary` |
| 9 | 1 | nested feature | method/function body | `useEffect` |
| 10 | 2 | function-valued constant | function constant | `f` |

### `dialogLaunchers.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | type/type-alias | type | `ResumeConversationProps` |
| 29 | 0 | declaration | export async function | `launchSnapshotUpdateDialog` |
| 44 | 0 | declaration | export async function | `launchInvalidSettingsDialog` |
| 46 | 1 | nested feature | object function property | `onExit` |
| 58 | 0 | declaration | export async function | `launchAssistantSessionChooser` |
| 73 | 0 | declaration | export async function | `launchAssistantInstallWizard` |
| 91 | 0 | declaration | export async function | `launchTeleportResumeWrapper` |
| 102 | 0 | declaration | export async function | `launchTeleportRepoMismatchDialog` |
| 117 | 0 | declaration | export async function | `launchResumeChooser` |
| 118 | 1 | nested feature | object function property | `getFpsMetrics` |

### `history.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | constant/internal value | constant | `MAX_HISTORY_ITEMS` |
| 20 | 0 | constant/internal value | constant | `MAX_PASTED_CONTENT_LENGTH` |
| 25 | 0 | type/type-alias | type | `StoredPastedContent` |
| 47 | 0 | declaration | export function | `getPastedTextRefNumLines` |
| 51 | 0 | declaration | export function | `formatPastedTextRef` |
| 58 | 0 | declaration | export function | `formatImageRef` |
| 62 | 0 | declaration | export function | `parseReferences` |
| 81 | 0 | declaration | export function | `expandPastedTextRefs` |
| 102 | 0 | declaration | function | `deserializeLogEntry` |
| 151 | 0 | type/type-alias | export type | `TimestampedHistoryEntry` |
| 154 | 1 | nested feature | object function property | `resolve` |
| 175 | 3 | nested feature | object function property | `resolve` |
| 219 | 0 | type/type-alias | type | `LogEntry` |
| 230 | 0 | declaration | async function | `resolveStoredPastedContent` |
| 265 | 0 | declaration | async function | `logEntryToHistoryEntry` |
| 281 | 0 | constant/internal value | constant | `pendingEntries` |
| 282 | 0 | constant/internal value | constant | `isWriting` |
| 283 | 0 | constant/internal value | constant | `currentFlushPromise` |
| 284 | 0 | constant/internal value | constant | `cleanupRegistered` |
| 285 | 0 | constant/internal value | constant | `lastAddedEntry` |
| 289 | 0 | constant/internal value | constant | `skippedTimestamps` |
| 292 | 0 | declaration | async function | `immediateFlushHistory` |
| 329 | 0 | declaration | async function | `flushPromptHistory` |
| 355 | 0 | declaration | async function | `addToPromptHistory` |
| 411 | 0 | declaration | export function | `addToHistory` |
| 421 | 2 | nested feature | method/function body | `registerCleanup` |
| 436 | 0 | declaration | export function | `clearPendingHistoryEntries` |
| 453 | 0 | declaration | export function | `removeLastFromHistory` |

### `ink.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `Instance` |
| 6 | 1 | type/type-alias | type | `RenderOptions` |
| 7 | 1 | type/type-alias | type | `Root` |
| 10 | 0 | re-export | type re-export | `RenderOptions` |
| 14 | 0 | declaration | function | `withTheme` |
| 18 | 0 | declaration | export async function | `render` |
| 25 | 0 | declaration | export async function | `createRoot` |
| 29 | 2 | nested feature | object function property | `render` |
| 33 | 0 | re-export | re-export | `color` |
| 34 | 0 | re-export | type re-export | `BoxProps` |
| 35 | 0 | re-export | re-export | `Box` |
| 36 | 0 | re-export | type re-export | `TextProps` |
| 37 | 0 | re-export | re-export | `Text` |
| 44 | 0 | re-export | re-export | `Ansi` |
| 45 | 0 | re-export | type re-export | `AppProps` |
| 46 | 0 | re-export | type re-export | `BaseBoxProps` |
| 47 | 0 | re-export | re-export | `BaseBox` |
| 52 | 0 | re-export | re-export | `Button` |
| 53 | 0 | re-export | type re-export | `LinkProps` |
| 54 | 0 | re-export | re-export | `Link` |
| 55 | 0 | re-export | type re-export | `NewlineProps` |
| 56 | 0 | re-export | re-export | `Newline` |
| 57 | 0 | re-export | re-export | `NoSelect` |
| 58 | 0 | re-export | re-export | `RawAnsi` |
| 59 | 0 | re-export | re-export | `Spacer` |
| 60 | 0 | re-export | type re-export | `StdinProps` |
| 61 | 0 | re-export | type re-export | `BaseTextProps` |
| 62 | 0 | re-export | re-export | `BaseText` |
| 63 | 0 | re-export | type re-export | `DOMElement` |
| 64 | 0 | re-export | re-export | `ClickEvent` |
| 65 | 0 | re-export | re-export | `EventEmitter` |
| 66 | 0 | re-export | re-export | `Event` |
| 67 | 0 | re-export | type re-export | `Key` |
| 68 | 0 | re-export | re-export | `InputEvent` |
| 69 | 0 | re-export | type re-export | `TerminalFocusEventType` |
| 70 | 0 | re-export | re-export | `TerminalFocusEvent` |
| 71 | 0 | re-export | re-export | `FocusManager` |
| 72 | 0 | re-export | type re-export | `FlickerReason` |
| 73 | 0 | re-export | re-export | `useAnimationFrame` |
| 74 | 0 | re-export | re-export | `useApp` |
| 75 | 0 | re-export | re-export | `useInput` |
| 76 | 0 | re-export | re-export | `useAnimationTimer` |
| 77 | 0 | re-export | re-export | `useSelection` |
| 78 | 0 | re-export | re-export | `useStdin` |
| 79 | 0 | re-export | re-export | `useTabStatus` |
| 80 | 0 | re-export | re-export | `useTerminalFocus` |
| 81 | 0 | re-export | re-export | `useTerminalTitle` |
| 82 | 0 | re-export | re-export | `useTerminalViewport` |
| 83 | 0 | re-export | re-export | `measureElement` |
| 84 | 0 | re-export | re-export | `supportsTabStatus` |
| 85 | 0 | re-export | re-export | `wrapText` |

### `interactiveHelpers.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | declaration | export function | `completeOnboarding` |
| 39 | 0 | declaration | export function | `showDialog` |
| 41 | 2 | function-valued constant | function constant | `done` |
| 52 | 0 | declaration | export async function | `exitWithError` |
| 65 | 0 | declaration | export async function | `exitWithMessage` |
| 86 | 0 | declaration | export function | `showSetupDialog` |
| 98 | 0 | declaration | export async function | `renderAndRun` |
| 104 | 0 | declaration | export async function | `showSetupScreens` |
| 299 | 0 | declaration | export function | `getRenderContext` |
| 301 | 1 | nested feature | object function property | `getFpsMetrics` |
| 321 | 2 | nested feature | object function property | `getFpsMetrics` |
| 325 | 3 | nested feature | object function property | `onFrame` |

### `main.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 51 | 0 | function-valued constant | function constant | `getTeammateUtils` |
| 52 | 0 | function-valued constant | function constant | `getTeammatePromptAddendum` |
| 53 | 0 | function-valued constant | function constant | `getTeammateModeSnapshot` |
| 57 | 0 | constant/internal value | constant | `coordinatorModeModule` |
| 61 | 0 | constant/internal value | constant | `assistantModule` |
| 62 | 0 | constant/internal value | constant | `kairosGate` |
| 101 | 0 | constant/internal value | constant | `autoModeStateModule` |
| 183 | 0 | re-export | re-export | `startDeferredPrefetches` |
| 189 | 0 | declaration | function | `isBeingDebugged` |
| 213 | 2 | function-valued constant | function constant | `inspector` |
| 230 | 0 | declaration | function | `initializeEntrypoint` |
| 256 | 0 | type/type-alias | type | `PendingConnect` |
| 261 | 0 | constant/internal value | constant | `_pendingConnect` |
| 268 | 0 | type/type-alias | type | `PendingAssistantChat` |
| 272 | 0 | constant/internal value | constant | `_pendingAssistantChat` |
| 280 | 0 | type/type-alias | type | `PendingSSH` |
| 290 | 0 | constant/internal value | constant | `_pendingSSH` |
| 298 | 0 | declaration | export async function | `main` |
| 452 | 3 | function-valued constant | function constant | `extractFlag` |
| 531 | 1 | function-valued constant | function constant | `clientType` |
| 570 | 0 | declaration | async function | `getInputPrompt` |
| 579 | 2 | function-valued constant | function constant | `onData` |
| 597 | 0 | declaration | async function | `run` |
| 859 | 2 | function-valued constant | function constant | `sdkUrl` |
| 893 | 2 | function-valued constant | function constant | `teleport` |
| 898 | 2 | function-valued constant | function constant | `remoteOption` |
| 904 | 2 | function-valued constant | function constant | `remoteControlOption` |
| 1299 | 2 | nested feature | method/function body | `registerCleanup` |
| 1637 | 2 | nested feature | method/function body | `setImmediate` |
| 1672 | 4 | nested feature | object function property | `onTurnComplete` |
| 1760 | 6 | nested feature | object function property | `onProgress` |
| 1970 | 0 | declaration | async function | `logTenguInit` |
| 2067 | 0 | declaration | function | `maybeActivateProactive` |
| 2078 | 0 | declaration | function | `maybeActivateBrief` |
| 2080 | 1 | function-valued constant | function constant | `briefFlag` |
| 2109 | 0 | declaration | function | `resetCursor` |
| 2113 | 0 | type/type-alias | type | `TeammateOptions` |
| 2123 | 0 | declaration | function | `extractTeammateOptions` |

### `projectOnboardingState.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `Step` |
| 19 | 0 | declaration | export function | `getSteps` |
| 43 | 0 | declaration | export function | `isProjectOnboardingComplete` |
| 49 | 0 | declaration | export function | `maybeMarkProjectOnboardingComplete` |
| 63 | 0 | function-valued constant | export function constant | `shouldShowProjectOnboarding` |
| 78 | 0 | declaration | export function | `incrementProjectOnboardingSeenCount` |

### `query.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 1 | type/type-alias | type | `AutoCompactTrackingState` |
| 15 | 0 | constant/internal value | constant | `reactiveCompact` |
| 18 | 0 | constant/internal value | constant | `contextCollapse` |
| 24 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 66 | 0 | constant/internal value | constant | `skillPrefetch` |
| 69 | 0 | constant/internal value | constant | `jobClassifier` |
| 115 | 0 | constant/internal value | constant | `snipModule` |
| 118 | 0 | constant/internal value | constant | `taskSummaryModule` |
| 164 | 0 | constant/internal value | constant | `MAX_OUTPUT_TOKENS_RECOVERY_LIMIT` |
| 175 | 0 | declaration | function | `isWithheldMaxOutputTokens` |
| 181 | 0 | type/type-alias | export type | `QueryParams` |
| 204 | 0 | type/type-alias | type | `State` |
| 666 | 7 | nested feature | method/function body | `getToolPermissionContext` |
| 678 | 7 | nested feature | object function property | `onStreamingFallback` |

### `QueryEngine.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 51 | 1 | type/type-alias | type | `FileHistoryState` |
| 57 | 1 | type/type-alias | type | `FileStateCache` |
| 69 | 1 | type/type-alias | type | `ProcessUserInputContext` |
| 82 | 1 | type/type-alias | type | `ThinkingConfig` |
| 87 | 0 | constant/internal value | constant | `messageSelector` |
| 122 | 0 | constant/internal value | constant | `snipModule` |
| 125 | 0 | constant/internal value | constant | `snipProjection` |
| 130 | 0 | type/type-alias | export type | `QueryEngineConfig` |
| 137 | 1 | nested feature | object function property | `getAppState` |
| 138 | 1 | nested feature | object function property | `setAppState` |
| 184 | 0 | type/class | export class | `QueryEngine` |
| 200 | 1 | nested feature | method/function body | `constructor` |
| 244 | 2 | function-valued constant | async function constant | `wrappedCanUseTool` |
| 306 | 3 | type member | interface/type method signature | `isScratchpadEnabled` |
| 344 | 3 | nested feature | object function property | `setMessages` |
| 347 | 3 | nested feature | object function property | `onChangeAPIKey` |
| 374 | 3 | nested feature | object function property | `setInProgressToolUseIDs` |
| 375 | 3 | nested feature | object function property | `setResponseLength` |
| 377 | 3 | nested feature | object function property | `updater` |
| 386 | 3 | nested feature | object function property | `updater` |
| 419 | 3 | nested feature | object function property | `setToolJSX` |
| 494 | 3 | nested feature | object function property | `setMessages` |
| 495 | 3 | nested feature | object function property | `onChangeAPIKey` |
| 522 | 3 | nested feature | object function property | `setInProgressToolUseIDs` |
| 523 | 3 | nested feature | object function property | `setResponseLength` |
| 1106 | 4 | nested feature | object function property | `errors` |
| 1158 | 1 | nested feature | method/function body | `interrupt` |
| 1162 | 1 | nested feature | method/function body | `getMessages` |
| 1166 | 1 | nested feature | method/function body | `getReadFileState` |
| 1170 | 1 | nested feature | method/function body | `getSessionId` |
| 1174 | 1 | nested feature | method/function body | `setModel` |
| 1237 | 1 | nested feature | object function property | `getAppState` |
| 1238 | 1 | nested feature | object function property | `setAppState` |
| 1239 | 1 | nested feature | object function property | `getReadFileCache` |
| 1240 | 1 | nested feature | object function property | `setReadFileCache` |
| 1278 | 3 | nested feature | object function property | `snipReplay` |

### `replLauncher.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `AppWrapperProps` |
| 8 | 1 | nested feature | object function property | `getFpsMetrics` |
| 12 | 0 | declaration | export async function | `launchRepl` |

### `setup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 56 | 0 | declaration | export async function | `setup` |
| 354 | 3 | nested feature | method/function body | `setImmediate` |

### `Task.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `TaskType` |
| 15 | 0 | type/type-alias | export type | `TaskStatus` |
| 27 | 0 | declaration | export function | `isTerminalTaskStatus` |
| 31 | 0 | type/type-alias | export type | `TaskHandle` |
| 36 | 0 | type/type-alias | export type | `SetAppState` |
| 38 | 0 | type/type-alias | export type | `TaskContext` |
| 40 | 1 | nested feature | object function property | `getAppState` |
| 45 | 0 | type/type-alias | export type | `TaskStateBase` |
| 59 | 0 | type/type-alias | export type | `LocalShellSpawnInput` |
| 72 | 0 | type/type-alias | export type | `Task` |
| 75 | 1 | type member | interface/type method signature | `kill` |
| 79 | 0 | constant/internal value | constant | `TASK_ID_PREFIXES` |
| 90 | 0 | declaration | function | `getTaskIdPrefix` |
| 96 | 0 | constant/internal value | constant | `TASK_ID_ALPHABET` |
| 98 | 0 | declaration | export function | `generateTaskId` |
| 108 | 0 | declaration | export function | `createTaskStateBase` |

### `tasks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `LocalWorkflowTask` |
| 12 | 0 | constant/internal value | constant | `MonitorMcpTask` |
| 22 | 0 | declaration | export function | `getAllTasks` |
| 37 | 0 | declaration | export function | `getTaskByType` |

### `Tool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | export type | `ToolInputJSONSchema` |
| 90 | 0 | type/type-alias | export type | `QueryChainTracking` |
| 95 | 0 | type/type-alias | export type | `ValidationResult` |
| 103 | 0 | type/type-alias | export type | `SetToolJSXFn` |
| 120 | 0 | re-export | type re-export | `ToolPermissionRulesBySource` |
| 123 | 0 | type/type-alias | export type | `ToolPermissionContext` |
| 140 | 0 | constant/exported value | export constant | `getEmptyToolPermissionContext` |
| 150 | 0 | type/type-alias | export type | `CompactProgressEvent` |
| 158 | 0 | type/type-alias | export type | `ToolUseContext` |
| 182 | 1 | type member | interface/type method signature | `getAppState` |
| 183 | 1 | type member | interface/type method signature | `setAppState` |
| 227 | 1 | nested feature | object function property | `setInProgressToolUseIDs` |
| 230 | 1 | nested feature | object function property | `setResponseLength` |
| 239 | 1 | nested feature | object function property | `updater` |
| 242 | 1 | nested feature | object function property | `updater` |
| 303 | 0 | re-export | type re-export | `ToolProgressData` |
| 305 | 0 | type/type-alias | export type | `Progress` |
| 307 | 0 | type/type-alias | export type | `ToolProgress` |
| 312 | 0 | declaration | export function | `filterToolProgressMessages` |
| 321 | 0 | type/type-alias | export type | `ToolResult` |
| 338 | 0 | type/type-alias | export type | `ToolCallProgress` |
| 343 | 0 | type/type-alias | export type | `AnyObject` |
| 348 | 0 | declaration | export function | `toolMatchesName` |
| 358 | 0 | declaration | export function | `findToolByName` |
| 362 | 0 | type/type-alias | export type | `Tool` |
| 402 | 1 | type member | interface/type method signature | `isConcurrencySafe` |
| 403 | 1 | type member | interface/type method signature | `isEnabled` |
| 404 | 1 | type member | interface/type method signature | `isReadOnly` |
| 519 | 2 | nested feature | object function property | `getToolPermissionContext` |
| 524 | 1 | type member | interface/type method signature | `userFacingName` |
| 556 | 1 | type member | interface/type method signature | `toAutoClassifierInput` |
| 701 | 0 | type/type-alias | export type | `Tools` |
| 707 | 0 | type/type-alias | type | `DefaultableToolKeys` |
| 721 | 0 | type/type-alias | export type | `ToolDef` |
| 735 | 0 | type/type-alias | type | `BuiltTool` |
| 757 | 0 | constant/internal value | constant | `TOOL_DEFAULTS` |
| 758 | 1 | nested feature | object function property | `isEnabled` |
| 759 | 1 | nested feature | object function property | `isConcurrencySafe` |
| 760 | 1 | nested feature | object function property | `isReadOnly` |
| 761 | 1 | nested feature | object function property | `isDestructive` |
| 767 | 1 | nested feature | object function property | `toAutoClassifierInput` |
| 768 | 1 | nested feature | object function property | `userFacingName` |
| 774 | 0 | type/type-alias | type | `ToolDefaults` |
| 781 | 0 | type/type-alias | type | `AnyToolDef` |
| 783 | 0 | declaration | export function | `buildTool` |
| 789 | 2 | nested feature | object function property | `userFacingName` |

### `tools.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `ToolPreset` |
| 16 | 0 | re-export | re-export | `filterToolsByDenyRules` |
| 17 | 0 | re-export | re-export | `getTools` |
| 18 | 0 | re-export | re-export | `assembleToolPool` |


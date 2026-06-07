# Source File Inventory: core

## Purpose
List file roles, important anchors, and dependency groups for files in the `core` group.

## Source Facts
- Files in this group: 18.
- Files with detected feature anchors: 18.
- Files with detected public surface: 18.
- Source lines in this group: 8429.

## Files

### `commands.ts`

- Source: `restored-src/src/commands.ts`
- Lines: 129
- Role: Inference: command registry facade and command loading coordination.
- Public surface: line 25 `Command`; line 25 `CommandBase`; line 25 `CommandResultDisplay`; line 25 `LocalCommandResult`; line 25 `LocalJSXCommandContext`; line 25 `PromptCommand`; line 25 `ResumeEntrypoint`; line 34 `getCommandName`; line 34 `isCommandEnabled`; line 35 `meetsAvailabilityRequirement`; line 36 `builtInCommandNames`; line 36 `INTERNAL_ONLY_COMMANDS`; plus 14 more
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `clearSkillIndexCache` |
| 34 | 0 | re-export | `getCommandName` |
| 35 | 0 | re-export | `meetsAvailabilityRequirement` |
| 52 | 0 | re-export | `getMcpSkillCommands` |
| 59 | 0 | export async function | `getCommands` |
| 102 | 0 | constant | `skillToolCommandSelectors` |
| 104 | 0 | export constant | `getSkillToolCommands` |
| 106 | 0 | export constant | `getSlashCommandToolSkills` |
| 113 | 0 | export function | `clearCommandMemoizationCaches` |
| 124 | 0 | export function | `clearCommandsCache` |

### `context.ts`

- Source: `restored-src/src/context.ts`
- Lines: 189
- Role: Inference: exports `getSystemPromptInjection`, `setSystemPromptInjection`, `getGitStatus`, `getSystemContext` for (root).
- Public surface: line 25 `getSystemPromptInjection`; line 29 `setSystemPromptInjection`; line 36 `getGitStatus`; line 116 `getSystemContext`; line 155 `getUserContext`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `MAX_STATUS_CHARS` |
| 23 | 0 | constant | `systemPromptInjection` |
| 25 | 0 | export function | `getSystemPromptInjection` |
| 29 | 0 | export function | `setSystemPromptInjection` |
| 36 | 0 | export async function constant | `getGitStatus` |
| 116 | 0 | export function constant | `getSystemContext` |
| 155 | 0 | export function constant | `getUserContext` |

### `cost-tracker.ts`

- Source: `restored-src/src/cost-tracker.ts`
- Lines: 323
- Role: Inference: exports `addToTotalLinesChanged`, `formatCost`, `getModelUsage`, `getTotalAPIDuration` for (root).
- Public surface: line 49 `addToTotalLinesChanged`; line 49 `formatCost`; line 49 `getModelUsage`; line 49 `getTotalAPIDuration`; line 49 `getTotalAPIDurationWithoutRetries`; line 49 `getTotalCacheCreationInputTokens`; line 49 `getTotalCacheReadInputTokens`; line 49 `getTotalCost`; line 49 `getTotalDuration`; line 49 `getTotalInputTokens`; line 49 `getTotalLinesAdded`; line 49 `getTotalLinesRemoved`; plus 12 more
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 71 | 0 | type | `StoredCostState` |
| 87 | 0 | export function | `getStoredSessionCosts` |
| 130 | 0 | export function | `restoreCostStateForSession` |
| 143 | 0 | export function | `saveCurrentSessionCosts` |
| 177 | 0 | function | `formatCost` |
| 181 | 0 | function | `formatModelUsage` |
| 228 | 0 | export function | `formatTotalCost` |
| 246 | 0 | function | `round` |
| 250 | 0 | function | `addToTotalModelUsage` |
| 278 | 0 | export function | `addToTotalSessionCost` |

### `costHook.ts`

- Source: `restored-src/src/costHook.ts`
- Lines: 22
- Role: Inference: React component or UI helper for (root).
- Public surface: line 6 `useCostSummary`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `useCostSummary` |
| 9 | 1 | method/function body | `useEffect` |
| 10 | 2 | function constant | `f` |

### `dialogLaunchers.tsx`

- Source: `restored-src/src/dialogLaunchers.tsx`
- Lines: 132
- Role: Inference: Ink/React UI surface for (root).
- Public surface: line 29 `launchSnapshotUpdateDialog`; line 44 `launchInvalidSettingsDialog`; line 58 `launchAssistantSessionChooser`; line 73 `launchAssistantInstallWizard`; line 91 `launchTeleportResumeWrapper`; line 102 `launchTeleportRepoMismatchDialog`; line 117 `launchResumeChooser`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | type | `ResumeConversationProps` |
| 29 | 0 | export async function | `launchSnapshotUpdateDialog` |
| 44 | 0 | export async function | `launchInvalidSettingsDialog` |
| 46 | 1 | object function property | `onExit` |
| 58 | 0 | export async function | `launchAssistantSessionChooser` |
| 73 | 0 | export async function | `launchAssistantInstallWizard` |
| 91 | 0 | export async function | `launchTeleportResumeWrapper` |
| 102 | 0 | export async function | `launchTeleportRepoMismatchDialog` |
| 117 | 0 | export async function | `launchResumeChooser` |
| 118 | 1 | object function property | `getFpsMetrics` |

### `history.ts`

- Source: `restored-src/src/history.ts`
- Lines: 464
- Role: Inference: exports `getPastedTextRefNumLines`, `formatPastedTextRef`, `formatImageRef`, `parseReferences` for (root).
- Public surface: line 47 `getPastedTextRefNumLines`; line 51 `formatPastedTextRef`; line 58 `formatImageRef`; line 62 `parseReferences`; line 81 `expandPastedTextRefs`; line 151 `TimestampedHistoryEntry`; line 411 `addToHistory`; line 436 `clearPendingHistoryEntries`; line 453 `removeLastFromHistory`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | constant | `MAX_HISTORY_ITEMS` |
| 25 | 0 | type | `StoredPastedContent` |
| 47 | 0 | export function | `getPastedTextRefNumLines` |
| 51 | 0 | export function | `formatPastedTextRef` |
| 58 | 0 | export function | `formatImageRef` |
| 62 | 0 | export function | `parseReferences` |
| 81 | 0 | export function | `expandPastedTextRefs` |
| 151 | 0 | export type | `TimestampedHistoryEntry` |
| 219 | 0 | type | `LogEntry` |
| 411 | 0 | export function | `addToHistory` |
| 436 | 0 | export function | `clearPendingHistoryEntries` |
| 453 | 0 | export function | `removeLastFromHistory` |

### `ink.ts`

- Source: `restored-src/src/ink.ts`
- Lines: 85
- Role: Inference: Ink/React UI surface for (root).
- Public surface: line 10 `Instance`; line 10 `RenderOptions`; line 10 `Root`; line 18 `render`; line 25 `createRoot`; line 33 `color`; line 34 `BoxProps`; line 35 `Box`; line 36 `TextProps`; line 37 `Text`; line 38 `ThemeProvider`; line 38 `usePreviewTheme`; plus 43 more
- Internal dependencies: `relative` (37)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type re-export | `RenderOptions` |
| 14 | 0 | function | `withTheme` |
| 18 | 0 | export async function | `render` |
| 25 | 0 | export async function | `createRoot` |
| 33 | 0 | re-export | `color` |
| 34 | 0 | type re-export | `BoxProps` |
| 35 | 0 | re-export | `Box` |
| 36 | 0 | type re-export | `TextProps` |
| 37 | 0 | re-export | `Text` |
| 44 | 0 | re-export | `Ansi` |
| 45 | 0 | type re-export | `AppProps` |
| 46 | 0 | type re-export | `BaseBoxProps` |

### `interactiveHelpers.tsx`

- Source: `restored-src/src/interactiveHelpers.tsx`
- Lines: 365
- Role: Inference: Ink/React UI surface for (root).
- Public surface: line 32 `completeOnboarding`; line 39 `showDialog`; line 52 `exitWithError`; line 65 `exitWithMessage`; line 86 `showSetupDialog`; line 98 `renderAndRun`; line 104 `showSetupScreens`; line 299 `getRenderContext`
- Internal dependencies: `relative` (36), `components` (1), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export function | `completeOnboarding` |
| 39 | 0 | export function | `showDialog` |
| 41 | 2 | function constant | `done` |
| 52 | 0 | export async function | `exitWithError` |
| 65 | 0 | export async function | `exitWithMessage` |
| 86 | 0 | export function | `showSetupDialog` |
| 98 | 0 | export async function | `renderAndRun` |
| 104 | 0 | export async function | `showSetupScreens` |
| 299 | 0 | export function | `getRenderContext` |
| 301 | 1 | object function property | `getFpsMetrics` |
| 321 | 2 | object function property | `getFpsMetrics` |
| 325 | 3 | object function property | `onFrame` |

### `main.tsx`

- Source: `restored-src/src/main.tsx`
- Lines: 2140
- Role: Inference: full CLI startup and runtime orchestration facade.
- Public surface: line 183 `startDeferredPrefetches`; line 298 `main`
- Internal dependencies: `relative` (135), `utils` (12), `services` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 51 | 0 | function constant | `getTeammateUtils` |
| 52 | 0 | function constant | `getTeammatePromptAddendum` |
| 53 | 0 | function constant | `getTeammateModeSnapshot` |
| 57 | 0 | constant | `coordinatorModeModule` |
| 61 | 0 | constant | `assistantModule` |
| 62 | 0 | constant | `kairosGate` |
| 101 | 0 | constant | `autoModeStateModule` |
| 256 | 0 | type | `PendingConnect` |
| 268 | 0 | type | `PendingAssistantChat` |
| 280 | 0 | type | `PendingSSH` |
| 298 | 0 | export async function | `main` |
| 2113 | 0 | type | `TeammateOptions` |

### `projectOnboardingState.ts`

- Source: `restored-src/src/projectOnboardingState.ts`
- Lines: 83
- Role: Inference: exports `Step`, `getSteps`, `isProjectOnboardingComplete`, `maybeMarkProjectOnboardingComplete` for (root).
- Public surface: line 11 `Step`; line 19 `getSteps`; line 43 `isProjectOnboardingComplete`; line 49 `maybeMarkProjectOnboardingComplete`; line 63 `shouldShowProjectOnboarding`; line 78 `incrementProjectOnboardingSeenCount`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `Step` |
| 19 | 0 | export function | `getSteps` |
| 43 | 0 | export function | `isProjectOnboardingComplete` |
| 49 | 0 | export function | `maybeMarkProjectOnboardingComplete` |
| 63 | 0 | export function constant | `shouldShowProjectOnboarding` |
| 78 | 0 | export function | `incrementProjectOnboardingSeenCount` |

### `query.ts`

- Source: `restored-src/src/query.ts`
- Lines: 1729
- Role: Inference: React component or UI helper for (root).
- Public surface: line 181 `QueryParams`
- Internal dependencies: `relative` (47), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 1 | type | `AutoCompactTrackingState` |
| 15 | 0 | constant | `reactiveCompact` |
| 18 | 0 | constant | `contextCollapse` |
| 24 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 66 | 0 | constant | `skillPrefetch` |
| 69 | 0 | constant | `jobClassifier` |
| 115 | 0 | constant | `snipModule` |
| 118 | 0 | constant | `taskSummaryModule` |
| 164 | 0 | constant | `MAX_OUTPUT_TOKENS_RECOVERY_LIMIT` |
| 175 | 0 | function | `isWithheldMaxOutputTokens` |
| 181 | 0 | export type | `QueryParams` |
| 204 | 0 | type | `State` |

### `QueryEngine.ts`

- Source: `restored-src/src/QueryEngine.ts`
- Lines: 1295
- Role: Inference: tool implementation, tool UI, or tool registry support for (root).
- Public surface: line 130 `QueryEngineConfig`; line 184 `QueryEngine`
- Internal dependencies: `relative` (43), `services` (2), `bootstrap` (1), `components` (1), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 51 | 1 | type | `FileHistoryState` |
| 57 | 1 | type | `FileStateCache` |
| 69 | 1 | type | `ProcessUserInputContext` |
| 82 | 1 | type | `ThinkingConfig` |
| 87 | 0 | constant | `messageSelector` |
| 122 | 0 | constant | `snipModule` |
| 125 | 0 | constant | `snipProjection` |
| 130 | 0 | export type | `QueryEngineConfig` |
| 137 | 1 | object function property | `getAppState` |
| 138 | 1 | object function property | `setAppState` |
| 184 | 0 | export class | `QueryEngine` |
| 200 | 1 | method/function body | `constructor` |

### `replLauncher.tsx`

- Source: `restored-src/src/replLauncher.tsx`
- Lines: 22
- Role: Inference: Ink/React UI surface for (root).
- Public surface: line 12 `launchRepl`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `AppWrapperProps` |
| 8 | 1 | object function property | `getFpsMetrics` |
| 12 | 0 | export async function | `launchRepl` |

### `setup.ts`

- Source: `restored-src/src/setup.ts`
- Lines: 477
- Role: Inference: exports `setup` for (root).
- Public surface: line 56 `setup`
- Internal dependencies: `relative` (36), `utils` (4), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 56 | 0 | export async function | `setup` |
| 354 | 3 | method/function body | `setImmediate` |

### `Task.ts`

- Source: `restored-src/src/Task.ts`
- Lines: 125
- Role: Inference: exports `TaskType`, `TaskStatus`, `isTerminalTaskStatus`, `TaskHandle` for (root).
- Public surface: line 6 `TaskType`; line 15 `TaskStatus`; line 27 `isTerminalTaskStatus`; line 31 `TaskHandle`; line 36 `SetAppState`; line 38 `TaskContext`; line 45 `TaskStateBase`; line 59 `LocalShellSpawnInput`; line 72 `Task`; line 98 `generateTaskId`; line 108 `createTaskStateBase`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `TaskType` |
| 15 | 0 | export type | `TaskStatus` |
| 27 | 0 | export function | `isTerminalTaskStatus` |
| 31 | 0 | export type | `TaskHandle` |
| 36 | 0 | export type | `SetAppState` |
| 38 | 0 | export type | `TaskContext` |
| 45 | 0 | export type | `TaskStateBase` |
| 59 | 0 | export type | `LocalShellSpawnInput` |
| 72 | 0 | export type | `Task` |
| 79 | 0 | constant | `TASK_ID_PREFIXES` |
| 98 | 0 | export function | `generateTaskId` |
| 108 | 0 | export function | `createTaskStateBase` |

### `tasks.ts`

- Source: `restored-src/src/tasks.ts`
- Lines: 39
- Role: Inference: exports `getAllTasks`, `getTaskByType` for (root).
- Public surface: line 22 `getAllTasks`; line 37 `getTaskByType`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `LocalWorkflowTask` |
| 12 | 0 | constant | `MonitorMcpTask` |
| 22 | 0 | export function | `getAllTasks` |
| 37 | 0 | export function | `getTaskByType` |

### `Tool.ts`

- Source: `restored-src/src/Tool.ts`
- Lines: 792
- Role: Inference: tool implementation, tool UI, or tool registry support for (root).
- Public surface: line 15 `ToolInputJSONSchema`; line 65 `AgentToolProgress`; line 65 `BashProgress`; line 65 `MCPProgress`; line 65 `REPLToolProgress`; line 65 `SkillToolProgress`; line 65 `TaskOutputProgress`; line 65 `WebSearchProgress`; line 90 `QueryChainTracking`; line 95 `ValidationResult`; line 103 `SetToolJSXFn`; line 120 `ToolPermissionRulesBySource`; plus 17 more
- Internal dependencies: `relative` (23)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `ToolInputJSONSchema` |
| 90 | 0 | export type | `QueryChainTracking` |
| 95 | 0 | export type | `ValidationResult` |
| 103 | 0 | export type | `SetToolJSXFn` |
| 123 | 0 | export type | `ToolPermissionContext` |
| 150 | 0 | export type | `CompactProgressEvent` |
| 158 | 0 | export type | `ToolUseContext` |
| 305 | 0 | export type | `Progress` |
| 307 | 0 | export type | `ToolProgress` |
| 321 | 0 | export type | `ToolResult` |
| 338 | 0 | export type | `ToolCallProgress` |
| 343 | 0 | export type | `AnyObject` |

### `tools.ts`

- Source: `restored-src/src/tools.ts`
- Lines: 18
- Role: Inference: tool registry facade and tool pool composition entry.
- Public surface: line 2 `ALL_AGENT_DISALLOWED_TOOLS`; line 2 `ASYNC_AGENT_ALLOWED_TOOLS`; line 2 `COORDINATOR_MODE_ALLOWED_TOOLS`; line 2 `CUSTOM_AGENT_DISALLOWED_TOOLS`; line 8 `getAllBaseTools`; line 8 `getToolsForDefaultPreset`; line 8 `parseToolPreset`; line 8 `REPL_ONLY_TOOLS`; line 8 `TOOL_PRESETS`; line 8 `ToolPreset`; line 16 `filterToolsByDenyRules`; line 17 `getTools`; plus 2 more
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `ToolPreset` |
| 16 | 0 | re-export | `filterToolsByDenyRules` |
| 17 | 0 | re-export | `getTools` |
| 18 | 0 | re-export | `assembleToolPool` |


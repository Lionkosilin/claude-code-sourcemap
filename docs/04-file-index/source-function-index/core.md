# Source Function Index: core

## Purpose
List top-level declarations and line numbers for files in the `core` group.

## Source Facts
- Files in this group: 18.
- Files with detected declarations: 17.
- Detected declarations: 120.

## Files

### `commands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 59 | export async function | `getCommands` |
| 104 | export constant | `getSkillToolCommands` |
| 106 | export constant | `getSlashCommandToolSkills` |
| 113 | export function | `clearCommandMemoizationCaches` |
| 124 | export function | `clearCommandsCache` |

### `context.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export function | `getSystemPromptInjection` |
| 29 | export function | `setSystemPromptInjection` |
| 36 | export async function constant | `getGitStatus` |
| 116 | export function constant | `getSystemContext` |
| 155 | export function constant | `getUserContext` |

### `cost-tracker.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 71 | type | `StoredCostState` |
| 87 | export function | `getStoredSessionCosts` |
| 130 | export function | `restoreCostStateForSession` |
| 143 | export function | `saveCurrentSessionCosts` |
| 177 | function | `formatCost` |
| 181 | function | `formatModelUsage` |
| 228 | export function | `formatTotalCost` |
| 246 | function | `round` |
| 250 | function | `addToTotalModelUsage` |
| 278 | export function | `addToTotalSessionCost` |

### `costHook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `useCostSummary` |

### `dialogLaunchers.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | type | `ResumeConversationProps` |
| 29 | export async function | `launchSnapshotUpdateDialog` |
| 44 | export async function | `launchInvalidSettingsDialog` |
| 58 | export async function | `launchAssistantSessionChooser` |
| 73 | export async function | `launchAssistantInstallWizard` |
| 91 | export async function | `launchTeleportResumeWrapper` |
| 102 | export async function | `launchTeleportRepoMismatchDialog` |
| 117 | export async function | `launchResumeChooser` |

### `history.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | type | `StoredPastedContent` |
| 47 | export function | `getPastedTextRefNumLines` |
| 51 | export function | `formatPastedTextRef` |
| 58 | export function | `formatImageRef` |
| 62 | export function | `parseReferences` |
| 81 | export function | `expandPastedTextRefs` |
| 102 | function | `deserializeLogEntry` |
| 151 | export type | `TimestampedHistoryEntry` |
| 219 | type | `LogEntry` |
| 230 | async function | `resolveStoredPastedContent` |
| 265 | async function | `logEntryToHistoryEntry` |
| 292 | async function | `immediateFlushHistory` |
| 329 | async function | `flushPromptHistory` |
| 355 | async function | `addToPromptHistory` |
| 411 | export function | `addToHistory` |
| 436 | export function | `clearPendingHistoryEntries` |
| 453 | export function | `removeLastFromHistory` |

### `ink.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | function | `withTheme` |
| 18 | export async function | `render` |
| 25 | export async function | `createRoot` |

### `interactiveHelpers.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export function | `completeOnboarding` |
| 39 | export function | `showDialog` |
| 52 | export async function | `exitWithError` |
| 65 | export async function | `exitWithMessage` |
| 86 | export function | `showSetupDialog` |
| 98 | export async function | `renderAndRun` |
| 104 | export async function | `showSetupScreens` |
| 299 | export function | `getRenderContext` |

### `main.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 51 | function constant | `getTeammateUtils` |
| 52 | function constant | `getTeammatePromptAddendum` |
| 53 | function constant | `getTeammateModeSnapshot` |
| 189 | function | `isBeingDebugged` |
| 230 | function | `initializeEntrypoint` |
| 256 | type | `PendingConnect` |
| 268 | type | `PendingAssistantChat` |
| 280 | type | `PendingSSH` |
| 298 | export async function | `main` |
| 570 | async function | `getInputPrompt` |
| 597 | async function | `run` |

### `projectOnboardingState.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `Step` |
| 19 | export function | `getSteps` |
| 43 | export function | `isProjectOnboardingComplete` |
| 49 | export function | `maybeMarkProjectOnboardingComplete` |
| 63 | export function constant | `shouldShowProjectOnboarding` |
| 78 | export function | `incrementProjectOnboardingSeenCount` |

### `query.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 175 | function | `isWithheldMaxOutputTokens` |
| 181 | export type | `QueryParams` |
| 204 | type | `State` |

### `QueryEngine.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 130 | export type | `QueryEngineConfig` |
| 184 | export class | `QueryEngine` |

### `replLauncher.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `AppWrapperProps` |
| 12 | export async function | `launchRepl` |

### `setup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 56 | export async function | `setup` |

### `Task.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `TaskType` |
| 15 | export type | `TaskStatus` |
| 27 | export function | `isTerminalTaskStatus` |
| 31 | export type | `TaskHandle` |
| 36 | export type | `SetAppState` |
| 38 | export type | `TaskContext` |
| 45 | export type | `TaskStateBase` |
| 59 | export type | `LocalShellSpawnInput` |
| 72 | export type | `Task` |
| 90 | function | `getTaskIdPrefix` |
| 98 | export function | `generateTaskId` |
| 108 | export function | `createTaskStateBase` |

### `tasks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `getAllTasks` |
| 37 | export function | `getTaskByType` |

### `Tool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `ToolInputJSONSchema` |
| 90 | export type | `QueryChainTracking` |
| 95 | export type | `ValidationResult` |
| 103 | export type | `SetToolJSXFn` |
| 123 | export type | `ToolPermissionContext` |
| 140 | export constant | `getEmptyToolPermissionContext` |
| 150 | export type | `CompactProgressEvent` |
| 158 | export type | `ToolUseContext` |
| 305 | export type | `Progress` |
| 307 | export type | `ToolProgress` |
| 312 | export function | `filterToolProgressMessages` |
| 321 | export type | `ToolResult` |
| 338 | export type | `ToolCallProgress` |
| 343 | export type | `AnyObject` |
| 348 | export function | `toolMatchesName` |
| 358 | export function | `findToolByName` |
| 362 | export type | `Tool` |
| 701 | export type | `Tools` |
| 707 | type | `DefaultableToolKeys` |
| 721 | export type | `ToolDef` |
| 735 | type | `BuiltTool` |
| 774 | type | `ToolDefaults` |
| 781 | type | `AnyToolDef` |
| 783 | export function | `buildTool` |

### `tools.ts`

- No top-level declarations detected by the generator.


# Source Feature Line Index: tools

## Purpose
List feature anchors and line numbers for files in the `tools` group.

## Source Facts
- Files in this group: 188.
- Files with detected feature anchors: 188.
- Detected feature anchors: 1961.

## Files

### `tools/AgentTool/agentColorManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `AgentColorName` |
| 14 | 0 | constant/exported value | export constant | `AGENT_COLORS` |
| 25 | 0 | constant/exported value | export constant | `AGENT_COLOR_TO_THEME_COLOR` |
| 36 | 0 | declaration | export function | `getAgentColor` |
| 52 | 0 | declaration | export function | `setAgentColor` |

### `tools/AgentTool/agentDisplay.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `SettingSource` |
| 13 | 0 | type/type-alias | type | `AgentSource` |
| 15 | 0 | type/type-alias | export type | `AgentSourceGroup` |
| 24 | 0 | constant/exported value | export constant | `AGENT_SOURCE_GROUPS` |
| 34 | 0 | type/type-alias | export type | `ResolvedAgent` |
| 46 | 0 | declaration | export function | `resolveAgentOverrides` |
| 78 | 0 | declaration | export function | `resolveAgentModelDisplay` |
| 90 | 0 | declaration | export function | `getOverrideSourceLabel` |
| 97 | 0 | declaration | export function | `compareAgentsByName` |

### `tools/AgentTool/agentMemory.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | export type | `AgentMemoryScope` |
| 20 | 0 | declaration | function | `sanitizeAgentTypeForPath` |
| 29 | 0 | declaration | function | `getLocalAgentMemoryDir` |
| 52 | 0 | declaration | export function | `getAgentMemoryDir` |
| 68 | 0 | declaration | export function | `isAgentMemoryPath` |
| 109 | 0 | declaration | export function | `getAgentMemoryEntrypoint` |
| 116 | 0 | declaration | export function | `getMemoryScopeDisplay` |
| 138 | 0 | declaration | export function | `loadAgentMemoryPrompt` |

### `tools/AgentTool/agentMemorySnapshot.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `SNAPSHOT_BASE` |
| 11 | 0 | constant/internal value | constant | `SNAPSHOT_JSON` |
| 12 | 0 | constant/internal value | constant | `SYNCED_JSON` |
| 14 | 0 | constant/internal value | constant | `snapshotMetaSchema` |
| 20 | 0 | constant/internal value | constant | `syncedMetaSchema` |
| 25 | 0 | type/type-alias | type | `SyncedMeta` |
| 31 | 0 | declaration | export function | `getSnapshotDirForAgent` |
| 35 | 0 | declaration | function | `getSnapshotJsonPath` |
| 39 | 0 | declaration | function | `getSyncedJsonPath` |
| 43 | 0 | declaration | async function | `readJsonFile` |
| 56 | 0 | declaration | async function | `copySnapshotToLocal` |
| 79 | 0 | declaration | async function | `saveSyncedMeta` |
| 98 | 0 | declaration | export async function | `checkAgentMemorySnapshot` |
| 149 | 0 | declaration | export async function | `initializeFromSnapshot` |
| 164 | 0 | declaration | export async function | `replaceFromSnapshot` |
| 191 | 0 | declaration | export async function | `markSnapshotSynced` |

### `tools/AgentTool/AgentTool.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 59 | 0 | constant/internal value | constant | `proactiveModule` |
| 63 | 0 | constant/internal value | constant | `PROGRESS_THRESHOLD_MS` |
| 66 | 0 | constant/internal value | constant | `isBackgroundTasksDisabled` |
| 72 | 0 | declaration | function | `getAutoBackgroundMs` |
| 82 | 0 | constant/internal value | constant | `baseInputSchema` |
| 91 | 0 | constant/internal value | constant | `fullInputSchema` |
| 110 | 0 | constant/exported value | export constant | `inputSchema` |
| 126 | 0 | type/type-alias | type | `InputSchema` |
| 132 | 0 | type/type-alias | type | `AgentToolInput` |
| 141 | 0 | constant/exported value | export constant | `outputSchema` |
| 156 | 0 | type/type-alias | type | `OutputSchema` |
| 157 | 0 | type/type-alias | type | `Output` |
| 161 | 0 | type/type-alias | type | `TeammateSpawnedOutput` |
| 183 | 0 | type/type-alias | export type | `RemoteLaunchedOutput` |
| 191 | 0 | type/type-alias | type | `InternalOutput` |
| 195 | 0 | type/type-alias | export type | `Progress` |
| 196 | 0 | constant/exported value | export constant | `AgentTool` |
| 230 | 1 | nested feature | method/function body | `description` |
| 233 | 1 | method/accessor | get accessor | `inputSchema` |
| 236 | 1 | method/accessor | get accessor | `outputSchema` |
| 446 | 4 | nested feature | object function property | `onBundleFail` |
| 567 | 2 | function-valued constant | function constant | `shouldRunAsync` |
| 644 | 2 | function-valued constant | async function constant | `cleanupWorktreeIfNeeded` |
| 736 | 4 | nested feature | object function property | `makeStream` |
| 1264 | 1 | nested feature | method/function body | `isReadOnly` |
| 1267 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 1273 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 1278 | 1 | nested feature | method/function body | `getActivityDescription` |
| 1281 | 1 | nested feature | method/function body | `checkPermissions` |
| 1298 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |
| 1388 | 0 | declaration | function | `resolveTeamName` |

### `tools/AgentTool/agentToolUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 34 | 1 | type/type-alias | type | `ProgressTracker` |
| 62 | 0 | type/type-alias | export type | `ResolvedAgentTools` |
| 70 | 0 | declaration | export function | `filterToolsForAgent` |
| 122 | 0 | declaration | export function | `resolveAgentTools` |
| 227 | 0 | constant/exported value | export constant | `agentToolResultSchema` |
| 260 | 0 | type/type-alias | export type | `AgentToolResult` |
| 262 | 0 | declaration | export function | `countToolUses` |
| 276 | 0 | declaration | export function | `finalizeAgentTool` |
| 363 | 0 | declaration | export function | `getLastToolUseName` |
| 369 | 0 | declaration | export function | `emitTaskProgress` |
| 389 | 0 | declaration | export async function | `classifyHandoffIfNeeded` |
| 488 | 0 | declaration | export function | `extractPartialResult` |
| 502 | 0 | type/type-alias | type | `SetAppState` |
| 508 | 0 | declaration | export async function | `runAsyncAgentLifecycle` |
| 523 | 1 | nested feature | object function property | `onCacheSafeParams` |
| 531 | 1 | nested feature | object function property | `getWorktreeResult` |

### `tools/AgentTool/built-in/claudeCodeGuideAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `CLAUDE_CODE_DOCS_MAP_URL` |
| 19 | 0 | constant/internal value | constant | `CDP_DOCS_MAP_URL` |
| 21 | 0 | constant/exported value | export constant | `CLAUDE_CODE_GUIDE_AGENT_TYPE` |
| 23 | 0 | declaration | function | `getClaudeCodeGuideBasePrompt` |
| 89 | 0 | declaration | function | `getFeedbackGuideline` |
| 98 | 0 | constant/exported value | export constant | `CLAUDE_CODE_GUIDE_AGENT` |

### `tools/AgentTool/built-in/exploreAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | function | `getExploreSystemPrompt` |
| 59 | 0 | constant/exported value | export constant | `EXPLORE_AGENT_MIN_QUERIES` |
| 61 | 0 | constant/internal value | constant | `EXPLORE_WHEN_TO_USE` |
| 64 | 0 | constant/exported value | export constant | `EXPLORE_AGENT` |
| 82 | 1 | nested feature | object function property | `getSystemPrompt` |

### `tools/AgentTool/built-in/generalPurposeAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `SHARED_PREFIX` |
| 5 | 0 | constant/internal value | constant | `SHARED_GUIDELINES` |
| 19 | 0 | declaration | function | `getGeneralPurposeSystemPrompt` |
| 25 | 0 | constant/exported value | export constant | `GENERAL_PURPOSE_AGENT` |

### `tools/AgentTool/built-in/planAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | declaration | function | `getPlanV2SystemPrompt` |
| 73 | 0 | constant/exported value | export constant | `PLAN_AGENT` |
| 91 | 1 | nested feature | object function property | `getSystemPrompt` |

### `tools/AgentTool/built-in/statuslineSetup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `STATUSLINE_SYSTEM_PROMPT` |
| 134 | 0 | constant/exported value | export constant | `STATUSLINE_SETUP_AGENT` |
| 143 | 1 | nested feature | object function property | `getSystemPrompt` |

### `tools/AgentTool/built-in/verificationAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `VERIFICATION_SYSTEM_PROMPT` |
| 131 | 0 | constant/internal value | constant | `VERIFICATION_WHEN_TO_USE` |
| 134 | 0 | constant/exported value | export constant | `VERIFICATION_AGENT` |
| 149 | 1 | nested feature | object function property | `getSystemPrompt` |

### `tools/AgentTool/builtInAgents.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `areExplorePlanAgentsEnabled` |
| 22 | 0 | declaration | export function | `getBuiltInAgents` |

### `tools/AgentTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `AGENT_TOOL_NAME` |
| 3 | 0 | constant/exported value | export constant | `LEGACY_AGENT_TOOL_NAME` |
| 4 | 0 | constant/exported value | export constant | `VERIFICATION_AGENT_TYPE` |
| 9 | 0 | constant/exported value | export constant | `ONE_SHOT_BUILTIN_AGENT_TYPES` |

### `tools/AgentTool/forkSubagent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | declaration | export function | `isForkSubagentEnabled` |
| 42 | 0 | constant/exported value | export constant | `FORK_SUBAGENT_TYPE` |
| 60 | 0 | constant/exported value | export constant | `FORK_AGENT` |
| 70 | 1 | nested feature | object function property | `getSystemPrompt` |
| 78 | 0 | declaration | export function | `isInForkChild` |
| 93 | 0 | constant/internal value | constant | `FORK_PLACEHOLDER_RESULT` |
| 107 | 0 | declaration | export function | `buildForkedMessages` |
| 171 | 0 | declaration | export function | `buildChildMessage` |
| 205 | 0 | declaration | export function | `buildWorktreeNotice` |

### `tools/AgentTool/loadAgentsDir.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 12 | 1 | type/type-alias | type | `McpServerConfig` |
| 19 | 1 | type/type-alias | type | `EffortValue` |
| 33 | 1 | type/type-alias | type | `PermissionMode` |
| 46 | 1 | type/type-alias | type | `AgentColorName` |
| 58 | 0 | type/type-alias | export type | `AgentMcpServerSpec` |
| 63 | 0 | constant/internal value | constant | `AgentMcpServerSpecSchema` |
| 73 | 0 | constant/internal value | constant | `AgentJsonSchema` |
| 101 | 0 | constant/internal value | constant | `AgentsJsonSchema` |
| 106 | 0 | type/type-alias | export type | `BaseAgentDefinition` |
| 136 | 0 | type/type-alias | export type | `BuiltInAgentDefinition` |
| 146 | 0 | type/type-alias | export type | `CustomAgentDefinition` |
| 147 | 1 | nested feature | object function property | `getSystemPrompt` |
| 154 | 0 | type/type-alias | export type | `PluginAgentDefinition` |
| 155 | 1 | nested feature | object function property | `getSystemPrompt` |
| 162 | 0 | type/type-alias | export type | `AgentDefinition` |
| 168 | 0 | declaration | export function | `isBuiltInAgent` |
| 174 | 0 | declaration | export function | `isCustomAgent` |
| 180 | 0 | declaration | export function | `isPluginAgent` |
| 186 | 0 | type/type-alias | export type | `AgentDefinitionsResult` |
| 193 | 0 | declaration | export function | `getActiveAgentsFromList` |
| 229 | 0 | declaration | export function | `hasRequiredMcpServers` |
| 250 | 0 | declaration | export function | `filterAgentsByMcpRequirements` |
| 262 | 0 | declaration | async function | `initializeAgentMemorySnapshots` |
| 296 | 0 | function-valued constant | export function constant | `getAgentDefinitionsWithOverrides` |
| 395 | 0 | declaration | export function | `clearAgentDefinitionsCache` |
| 403 | 0 | declaration | function | `getParseError` |
| 424 | 0 | declaration | function | `parseHooksFromFrontmatter` |
| 445 | 0 | declaration | export function | `parseAgentFromJson` |
| 481 | 3 | nested feature | object function property | `getSystemPrompt` |
| 521 | 0 | declaration | export function | `parseAgentsFromJson` |
| 541 | 0 | declaration | export function | `parseAgentFromMarkdown` |
| 608 | 2 | type/type-alias | type | `IsolationMode` |
| 726 | 3 | nested feature | object function property | `getSystemPrompt` |

### `tools/AgentTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | function | `getToolsDescription` |
| 43 | 0 | declaration | export function | `formatAgentLine` |
| 59 | 0 | declaration | export function | `shouldInjectAgentListInMessages` |
| 66 | 0 | declaration | export async function | `getPrompt` |
| 167 | 1 | declaration | function | `isPrime` |

### `tools/AgentTool/resumeAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 37 | 0 | type/type-alias | export type | `ResumeAgentResult` |
| 42 | 0 | declaration | export async function | `resumeAgentBackground` |
| 235 | 2 | nested feature | object function property | `makeStream` |
| 254 | 2 | nested feature | object function property | `getWorktreeResult` |

### `tools/AgentTool/runAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 52 | 1 | type/type-alias | type | `CacheSafeParams` |
| 73 | 1 | type/type-alias | type | `SystemPrompt` |
| 95 | 0 | declaration | async function | `initializeAgentMcpServers` |
| 101 | 1 | nested feature | object function property | `cleanup` |
| 108 | 3 | nested feature | object function property | `cleanup` |
| 125 | 3 | nested feature | object function property | `cleanup` |
| 197 | 1 | function-valued constant | async function constant | `cleanup` |
| 220 | 0 | type/type-alias | type | `QueryMessage` |
| 231 | 0 | declaration | function | `isRecordableMessage` |
| 416 | 1 | function-valued constant | function constant | `agentGetAppState` |
| 866 | 0 | declaration | export function | `filterIncompleteToolCalls` |
| 906 | 0 | declaration | async function | `getAgentSystemPrompt` |
| 945 | 0 | declaration | function | `resolveSkillName` |

### `tools/AgentTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | constant/internal value | constant | `MAX_PROGRESS_MESSAGES_TO_SHOW` |
| 40 | 0 | declaration | function | `hasProgressMessage` |
| 44 | 1 | function-valued constant | function constant | `msg` |
| 55 | 0 | declaration | function | `getSearchOrReadInfo` |
| 82 | 0 | type/type-alias | type | `SummaryMessage` |
| 90 | 0 | type/type-alias | type | `ProcessedMessage` |
| 100 | 0 | declaration | function | `processProgressMessages` |
| 115 | 1 | declaration | function | `flushGroup` |
| 181 | 0 | constant/internal value | constant | `ESTIMATED_LINES_PER_TOOL` |
| 182 | 0 | constant/internal value | constant | `TERMINAL_BUFFER_LINES` |
| 183 | 0 | type/type-alias | type | `Output` |
| 184 | 0 | declaration | export function | `AgentPromptDisplay` |
| 208 | 0 | declaration | export function | `AgentResponseDisplay` |
| 238 | 0 | declaration | function | `_temp` |
| 241 | 0 | type/type-alias | type | `VerboseAgentTranscriptProps` |
| 246 | 0 | declaration | function | `VerboseAgentTranscript` |
| 299 | 0 | declaration | function | `_temp4` |
| 309 | 0 | declaration | function | `_temp3` |
| 312 | 0 | declaration | function | `_temp2` |
| 315 | 0 | declaration | export function | `renderToolResultMessage` |
| 411 | 0 | declaration | export function | `renderToolUseMessage` |
| 423 | 0 | declaration | export function | `renderToolUseTag` |
| 444 | 0 | constant/internal value | constant | `INITIALIZING_TEXT` |
| 445 | 0 | declaration | export function | `renderToolUseProgressMessage` |
| 469 | 1 | function-valued constant | function constant | `toolToolRenderLinesEstimate` |
| 471 | 1 | function-valued constant | function constant | `getProgressStats` |
| 571 | 0 | declaration | export function | `renderToolUseRejectedMessage` |
| 607 | 0 | declaration | export function | `renderToolUseErrorMessage` |
| 627 | 0 | declaration | function | `calculateAgentStats` |
| 649 | 0 | declaration | export function | `renderGroupedAgentToolUse` |
| 706 | 2 | function-valued constant | function constant | `outputStatus` |
| 760 | 0 | declaration | export function | `userFacingName` |
| 776 | 0 | declaration | export function | `userFacingNameBackgroundColor` |
| 788 | 0 | declaration | export function | `extractLastToolInfo` |
| 869 | 0 | declaration | function | `isCustomSubagentType` |

### `tools/AskUserQuestionTool/AskUserQuestionTool.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/internal value | constant | `questionOptionSchema` |
| 19 | 0 | constant/internal value | constant | `questionSchema` |
| 25 | 0 | constant/internal value | constant | `annotationsSchema` |
| 32 | 0 | constant/internal value | constant | `UNIQUENESS_REFINE` |
| 55 | 0 | constant/internal value | constant | `commonFields` |
| 62 | 0 | constant/internal value | constant | `inputSchema` |
| 68 | 0 | type/type-alias | type | `InputSchema` |
| 69 | 0 | constant/internal value | constant | `outputSchema` |
| 74 | 0 | type/type-alias | type | `OutputSchema` |
| 78 | 0 | constant/exported value | export constant | `_sdkInputSchema` |
| 79 | 0 | constant/exported value | export constant | `_sdkOutputSchema` |
| 80 | 0 | type/type-alias | export type | `Question` |
| 81 | 0 | type/type-alias | export type | `QuestionOption` |
| 82 | 0 | type/type-alias | export type | `Output` |
| 83 | 0 | declaration | function | `AskUserQuestionResultMessage` |
| 105 | 0 | declaration | function | `_temp` |
| 109 | 0 | constant/exported value | export constant | `AskUserQuestionTool` |
| 114 | 1 | nested feature | method/function body | `description` |
| 117 | 1 | nested feature | method/function body | `prompt` |
| 126 | 1 | method/accessor | get accessor | `inputSchema` |
| 129 | 1 | method/accessor | get accessor | `outputSchema` |
| 132 | 1 | nested feature | method/function body | `userFacingName` |
| 135 | 1 | nested feature | method/function body | `isEnabled` |
| 146 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 149 | 1 | nested feature | method/function body | `isReadOnly` |
| 152 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 155 | 1 | nested feature | method/function body | `requiresUserInteraction` |
| 182 | 1 | nested feature | method/function body | `checkPermissions` |
| 189 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 192 | 1 | nested feature | method/function body | `renderToolUseProgressMessage` |
| 200 | 1 | nested feature | method/function body | `renderToolUseRejectedMessage` |
| 206 | 1 | nested feature | method/function body | `renderToolUseErrorMessage` |
| 250 | 0 | declaration | function | `validateHtmlPreview` |

### `tools/AskUserQuestionTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `ASK_USER_QUESTION_TOOL_NAME` |
| 5 | 0 | constant/exported value | export constant | `ASK_USER_QUESTION_TOOL_CHIP_WIDTH` |
| 7 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 10 | 0 | constant/exported value | export constant | `PREVIEW_FEATURE_PROMPT` |
| 32 | 0 | constant/exported value | export constant | `ASK_USER_QUESTION_TOOL_PROMPT` |

### `tools/BashTool/bashCommandHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `IParsedCommand` |
| 18 | 0 | type/type-alias | export type | `CommandIdentityCheckers` |
| 19 | 1 | nested feature | object function property | `isNormalizedCdCommand` |
| 20 | 1 | nested feature | object function property | `isNormalizedGitCommand` |
| 23 | 0 | declaration | async function | `segmentedCommandPermissionResult` |
| 163 | 0 | declaration | async function | `buildSegmentWithoutRedirections` |
| 181 | 0 | declaration | export async function | `checkCommandOperatorPermissions` |
| 208 | 0 | declaration | async function | `bashToolCheckCommandOperatorPermissions` |

### `tools/BashTool/bashPermissions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 15 | 1 | type/type-alias | type | `ParseForSecurityResult` |
| 17 | 1 | type/type-alias | type | `Redirect` |
| 18 | 1 | type/type-alias | type | `SimpleCommand` |
| 21 | 1 | type/type-alias | type | `CommandPrefixResult` |
| 60 | 1 | type/type-alias | type | `ShellPermissionRule` |
| 88 | 0 | constant/internal value | constant | `bashCommandIsSafeAsync` |
| 89 | 0 | constant/internal value | constant | `splitCommand` |
| 93 | 0 | constant/internal value | constant | `ENV_VAR_ASSIGN_RE` |
| 103 | 0 | constant/exported value | export constant | `MAX_SUBCOMMANDS_FOR_SECURITY_CHECK` |
| 110 | 0 | constant/exported value | export constant | `MAX_SUGGESTED_RULES_FOR_COMPOUND` |
| 117 | 0 | declaration | function | `logClassifierResultForAnts` |
| 161 | 0 | declaration | export function | `getSimpleCommandPrefix` |
| 196 | 0 | constant/internal value | constant | `BARE_SHELL_PREFIXES` |
| 243 | 0 | declaration | export function | `getFirstWordPrefix` |
| 266 | 0 | declaration | function | `suggestionForExactCommand` |
| 307 | 0 | declaration | function | `extractPrefixBeforeHeredoc` |
| 339 | 0 | declaration | function | `suggestionForPrefix` |
| 347 | 0 | constant/exported value | export constant | `permissionRuleExtractPrefix` |
| 353 | 0 | declaration | export function | `matchWildcardPattern` |
| 378 | 0 | constant/internal value | constant | `SAFE_ENV_VARS` |
| 447 | 0 | constant/internal value | constant | `ANT_ONLY_SAFE_ENV_VARS` |
| 508 | 0 | declaration | function | `stripCommentLines` |
| 524 | 0 | declaration | export function | `stripSafeWrappers` |
| 620 | 0 | constant/internal value | constant | `TIMEOUT_FLAG_VALUE_RE` |
| 633 | 0 | declaration | function | `skipTimeoutFlags` |
| 678 | 0 | declaration | export function | `stripWrappersFromArgv` |
| 708 | 0 | constant/exported value | export constant | `BINARY_HIJACK_VARS` |
| 733 | 0 | declaration | export function | `stripAllLeadingEnvVars` |
| 778 | 0 | declaration | function | `filterRulesByContentsMatchingInput` |
| 937 | 0 | declaration | function | `matchingRulesForInput` |
| 991 | 0 | function-valued constant | export function constant | `bashToolCheckExactMatchPermission` |
| 1050 | 0 | function-valued constant | export function constant | `bashToolCheckPermission` |
| 1183 | 0 | declaration | export async function | `checkCommandAndSuggestRules` |
| 1270 | 0 | declaration | function | `checkSandboxAutoAllow` |
| 1367 | 0 | declaration | function | `filterCdCwdSubcommands` |
| 1391 | 0 | declaration | function | `checkEarlyExitDeny` |
| 1431 | 0 | declaration | function | `checkSemanticsDeny` |
| 1459 | 0 | declaration | function | `buildPendingClassifierCheck` |
| 1483 | 0 | constant/internal value | constant | `speculativeChecks` |
| 1491 | 0 | declaration | export function | `peekSpeculativeClassifierCheck` |
| 1497 | 0 | declaration | export function | `startSpeculativeClassifierCheck` |
| 1533 | 0 | declaration | export function | `consumeSpeculativeClassifierCheck` |
| 1543 | 0 | declaration | export function | `clearSpeculativeChecks` |
| 1555 | 0 | declaration | export async function | `awaitClassifierAutoApproval` |
| 1589 | 0 | type/type-alias | type | `AsyncClassifierCheckCallbacks` |
| 1590 | 1 | nested feature | object function property | `shouldContinue` |
| 1591 | 1 | nested feature | object function property | `onAllow` |
| 1605 | 0 | declaration | export async function | `executeAsyncClassifierCheck` |
| 1663 | 0 | declaration | export async function | `bashToolHasPermission` |
| 2149 | 1 | type member | interface/type method signature | `getPlatform` |
| 2352 | 2 | function-valued constant | function constant | `onDivergence` |
| 2567 | 0 | declaration | export function | `isNormalizedGitCommand` |
| 2603 | 0 | declaration | export function | `isNormalizedCdCommand` |
| 2617 | 0 | declaration | export function | `commandHasAnyCd` |

### `tools/BashTool/bashSecurity.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `HEREDOC_IN_SUBSTITUTION` |
| 16 | 0 | constant/internal value | constant | `COMMAND_SUBSTITUTION_PATTERNS` |
| 103 | 1 | type/type-alias | type | `ValidationContext` |
| 119 | 1 | type/type-alias | type | `QuoteExtraction` |
| 128 | 1 | declaration | function | `extractQuotedContent` |
| 176 | 1 | declaration | function | `stripSafeRedirections` |
| 209 | 1 | declaration | function | `hasUnescapedChar` |
| 233 | 1 | declaration | function | `validateEmpty` |
| 244 | 1 | declaration | function | `validateIncompleteCommands` |
| 317 | 1 | declaration | function | `isSafeHeredoc` |
| 327 | 2 | type/type-alias | type | `HeredocMatch` |
| 356 | 2 | type/type-alias | type | `VerifiedHeredoc` |
| 461 | 0 | constant/internal value | constant | `sortedVerified` |
| 462 | 0 | constant/internal value | constant | `remaining` |
| 478 | 0 | constant/internal value | constant | `trimmedRemaining` |
| 521 | 0 | declaration | export function | `stripSafeHeredocSubstitutions` |
| 581 | 0 | declaration | export function | `hasSafeHeredocSubstitution` |
| 585 | 0 | declaration | function | `validateSafeCommandSubstitution` |
| 612 | 0 | declaration | function | `validateGitCommit` |
| 742 | 0 | declaration | function | `validateJqCommand` |
| 783 | 0 | declaration | function | `validateShellMetacharacters` |
| 798 | 0 | constant/internal value | constant | `globPatterns` |
| 823 | 0 | declaration | function | `validateDangerousVariables` |
| 846 | 0 | declaration | function | `validateDangerousPatterns` |
| 875 | 0 | declaration | function | `validateRedirections` |
| 905 | 0 | declaration | function | `validateNewlines` |
| 971 | 0 | declaration | function | `validateCarriageReturn` |
| 1017 | 0 | declaration | function | `validateIFSInjection` |
| 1041 | 0 | declaration | function | `validateProcEnvironAccess` |
| 1082 | 3 | declaration | function | `validateMalformedTokenInjection` |
| 1130 | 3 | declaration | function | `validateObfuscatedFlags` |
| 1266 | 0 | constant/internal value | constant | `inSingleQuote` |
| 1267 | 0 | constant/internal value | constant | `inDoubleQuote` |
| 1268 | 0 | constant/internal value | constant | `escaped` |
| 1549 | 0 | declaration | function | `hasBackslashEscapedWhitespace` |
| 1583 | 0 | declaration | function | `validateBackslashEscapedWhitespace` |
| 1629 | 0 | constant/internal value | constant | `SHELL_OPERATORS` |
| 1631 | 0 | declaration | function | `hasBackslashEscapedOperator` |
| 1696 | 0 | declaration | function | `validateBackslashEscapedOperators` |
| 1727 | 0 | declaration | function | `isEscapedAtPosition` |
| 1751 | 0 | declaration | function | `validateBraceExpansion` |
| 1899 | 0 | constant/internal value | constant | `UNICODE_WS_RE` |
| 1902 | 0 | declaration | function | `validateUnicodeWhitespace` |
| 1919 | 0 | declaration | function | `validateMidWordHash` |
| 1990 | 2 | declaration | function | `validateCommentQuoteDesync` |
| 2109 | 1 | declaration | function | `validateQuotedNewline` |
| 2186 | 1 | declaration | function | `validateZshDangerousCommands` |
| 2257 | 1 | declaration | export function | `bashCommandIsSafe_DEPRECATED` |
| 2426 | 1 | declaration | export async function | `bashCommandIsSafeAsync_DEPRECATED` |

### `tools/BashTool/BashTool.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 52 | 0 | constant/internal value | constant | `EOL` |
| 55 | 0 | constant/internal value | constant | `PROGRESS_THRESHOLD_MS` |
| 57 | 0 | constant/internal value | constant | `ASSISTANT_BLOCKING_BUDGET_MS` |
| 60 | 0 | constant/internal value | constant | `BASH_SEARCH_COMMANDS` |
| 63 | 0 | constant/internal value | constant | `BASH_READ_COMMANDS` |
| 72 | 0 | constant/internal value | constant | `BASH_LIST_COMMANDS` |
| 77 | 0 | constant/internal value | constant | `BASH_SEMANTIC_NEUTRAL_COMMANDS` |
| 81 | 0 | constant/internal value | constant | `BASH_SILENT_COMMANDS` |
| 95 | 0 | declaration | export function | `isSearchOrReadBashCommand` |
| 178 | 0 | declaration | function | `isSilentBashCommand` |
| 220 | 0 | constant/internal value | constant | `DISALLOWED_AUTO_BACKGROUND_COMMANDS` |
| 224 | 0 | constant/internal value | constant | `isBackgroundTasksDisabled` |
| 227 | 0 | constant/internal value | constant | `fullInputSchema` |
| 254 | 0 | constant/internal value | constant | `inputSchema` |
| 260 | 0 | type/type-alias | type | `InputSchema` |
| 264 | 0 | type/type-alias | export type | `BashToolInput` |
| 265 | 0 | constant/internal value | constant | `COMMON_BACKGROUND_COMMANDS` |
| 266 | 0 | declaration | function | `getCommandTypeForLogging` |
| 279 | 0 | constant/internal value | constant | `outputSchema` |
| 295 | 0 | type/type-alias | type | `OutputSchema` |
| 296 | 0 | type/type-alias | export type | `Out` |
| 299 | 0 | re-export | type re-export | `BashProgress` |
| 307 | 0 | declaration | function | `isAutobackgroundingAllowed` |
| 322 | 0 | declaration | export function | `detectBlockedSleepPattern` |
| 350 | 0 | type/type-alias | type | `SimulatedSedEditResult` |
| 353 | 0 | type/type-alias | type | `SimulatedSedEditContext` |
| 360 | 0 | declaration | async function | `applySedEdit` |
| 420 | 0 | constant/exported value | export constant | `BashTool` |
| 431 | 1 | nested feature | method/function body | `prompt` |
| 434 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 437 | 1 | nested feature | method/function body | `isReadOnly` |
| 442 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 469 | 1 | nested feature | method/function body | `isSearchOrReadCommand` |
| 478 | 1 | method/accessor | get accessor | `inputSchema` |
| 481 | 1 | method/accessor | get accessor | `outputSchema` |
| 484 | 1 | nested feature | method/function body | `userFacingName` |
| 504 | 1 | nested feature | method/function body | `getToolUseSummary` |
| 517 | 1 | nested feature | method/function body | `getActivityDescription` |
| 524 | 1 | nested feature | method/function body | `validateInput` |
| 539 | 1 | nested feature | method/function body | `checkPermissions` |
| 624 | 1 | nested feature | method/function body | `call` |
| 822 | 1 | nested feature | method/function body | `isResultTruncated` |
| 838 | 1 | nested feature | object function property | `setAppState` |
| 871 | 1 | declaration | function | `createProgressSignal` |
| 883 | 2 | nested feature | method/function body | `onProgress` |
| 904 | 1 | declaration | async function | `spawnBackgroundTask` |
| 913 | 3 | nested feature | object function property | `getAppState` |
| 924 | 1 | declaration | function | `startBackgrounding` |
| 977 | 2 | nested feature | method/function body | `setTimeout` |

### `tools/BashTool/BashToolResultMessage.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | type | `Props` |
| 18 | 0 | constant/internal value | constant | `SHELL_CWD_RESET_PATTERN` |
| 24 | 0 | declaration | function | `extractSandboxViolations` |
| 45 | 0 | declaration | function | `extractCwdResetWarning` |
| 66 | 0 | declaration | export default function | `BashToolResultMessage` |

### `tools/BashTool/commandSemantics.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `CommandSemantic` |
| 22 | 0 | function-valued constant | function constant | `DEFAULT_SEMANTIC` |
| 31 | 0 | constant/internal value | constant | `COMMAND_SEMANTICS` |
| 94 | 0 | declaration | function | `getCommandSemantic` |
| 104 | 0 | declaration | function | `extractBaseCommand` |
| 112 | 0 | declaration | function | `heuristicallyExtractBaseCommand` |
| 124 | 0 | declaration | export function | `interpretCommandResult` |

### `tools/BashTool/commentLabel.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export function | `extractBashCommentLabel` |
| 10 | 1 | function-valued constant | function constant | `firstLine` |

### `tools/BashTool/destructiveCommandWarning.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `DestructivePattern` |
| 12 | 0 | constant/internal value | constant | `DESTRUCTIVE_PATTERNS` |
| 95 | 0 | declaration | export function | `getDestructiveCommandWarning` |

### `tools/BashTool/modeValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `ACCEPT_EDITS_ALLOWED_COMMANDS` |
| 17 | 0 | type/type-alias | type | `FilesystemCommand` |
| 19 | 0 | declaration | function | `isFilesystemCommand` |
| 23 | 0 | declaration | function | `validateCommandForMode` |
| 72 | 0 | declaration | export function | `checkPermissionMode` |
| 111 | 0 | declaration | export function | `getAutoAllowedCommands` |

### `tools/BashTool/pathValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `FileOperationType` |
| 27 | 0 | type/type-alias | export type | `PathCommand` |
| 70 | 0 | declaration | function | `checkDangerousRemovalPaths` |
| 126 | 0 | declaration | function | `filterOutFlags` |
| 142 | 0 | declaration | function | `parsePatternCommand` |
| 195 | 1 | nested feature | object function property | `cd` |
| 198 | 1 | nested feature | object function property | `ls` |
| 211 | 1 | nested feature | object function property | `find` |
| 301 | 1 | nested feature | object function property | `tr` |
| 313 | 1 | nested feature | object function property | `grep` |
| 344 | 1 | nested feature | object function property | `rg` |
| 372 | 1 | nested feature | object function property | `sed` |
| 433 | 1 | nested feature | object function property | `jq` |
| 491 | 1 | nested feature | object function property | `git` |
| 511 | 0 | constant/internal value | constant | `SUPPORTED_PATH_COMMANDS` |
| 513 | 0 | constant/internal value | constant | `ACTION_VERBS` |
| 552 | 0 | constant/exported value | export constant | `COMMAND_OPERATION_TYPE` |
| 599 | 1 | nested feature | object function property | `mv` |
| 600 | 1 | nested feature | object function property | `cp` |
| 603 | 0 | declaration | function | `validateCommandPaths` |
| 703 | 0 | declaration | export function | `createPathChecker` |
| 791 | 0 | declaration | function | `parseCommandArguments` |
| 834 | 0 | declaration | function | `validateSinglePathCommand` |
| 888 | 0 | declaration | function | `validateSinglePathCommandArgv` |
| 924 | 0 | declaration | function | `validateOutputRedirections` |
| 1013 | 0 | declaration | export function | `checkPathConstraints` |
| 1116 | 0 | declaration | function | `astRedirectsToOutputRedirections` |
| 1177 | 0 | constant/internal value | constant | `TIMEOUT_FLAG_VALUE_RE` |
| 1183 | 0 | declaration | function | `skipTimeoutFlags` |
| 1225 | 0 | declaration | function | `skipStdbufFlags` |
| 1244 | 0 | declaration | function | `skipEnvFlags` |
| 1263 | 0 | declaration | export function | `stripWrappersFromArgv` |

### `tools/BashTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | declaration | export function | `getDefaultTimeoutMs` |
| 31 | 0 | declaration | export function | `getMaxTimeoutMs` |
| 35 | 0 | declaration | function | `getBackgroundUsageNote` |
| 42 | 0 | declaration | function | `getCommitAndPRInstructions` |
| 167 | 0 | declaration | function | `dedup` |
| 172 | 0 | declaration | function | `getSimpleSandboxSection` |
| 189 | 1 | function-valued constant | function constant | `normalizeAllowOnly` |

### `tools/BashTool/readOnlyValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `FlagArgType` |
| 30 | 1 | type/type-alias | type | `PathCommand` |
| 35 | 0 | type/type-alias | type | `CommandConfig` |
| 55 | 0 | constant/internal value | constant | `FD_SAFE_FLAGS` |
| 128 | 0 | constant/internal value | constant | `COMMAND_ALLOWLIST` |
| 908 | 2 | nested feature | object function property | `additionalCommandIsDangerousCallback` |
| 1141 | 0 | constant/internal value | constant | `ANT_ONLY_COMMAND_ALLOWLIST` |
| 1201 | 0 | declaration | function | `getCommandAllowlist` |
| 1232 | 0 | constant/internal value | constant | `SAFE_TARGET_COMMANDS_FOR_XARGS` |
| 1246 | 0 | declaration | export function | `isCommandSafeViaFlagParsing` |
| 1422 | 0 | declaration | function | `makeRegexForSafeCommand` |
| 1432 | 0 | constant/internal value | constant | `READONLY_COMMANDS` |
| 1509 | 0 | constant/internal value | constant | `READONLY_COMMAND_REGEXES` |
| 1600 | 0 | declaration | function | `containsUnquotedExpansion` |
| 1678 | 0 | declaration | function | `isCommandReadOnly` |
| 1760 | 0 | declaration | function | `commandHasAnyGit` |
| 1771 | 0 | constant/internal value | constant | `GIT_INTERNAL_PATTERNS` |
| 1781 | 0 | declaration | function | `isGitInternalPath` |
| 1788 | 0 | constant/internal value | constant | `NON_CREATING_WRITE_COMMANDS` |
| 1795 | 0 | declaration | function | `extractWritePathsFromSubcommand` |
| 1840 | 0 | declaration | function | `commandWritesToGitInternalPaths` |
| 1876 | 0 | declaration | export function | `checkReadOnlyConstraints` |

### `tools/BashTool/sedEditParser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `BACKSLASH_PLACEHOLDER` |
| 11 | 0 | constant/internal value | constant | `PLUS_PLACEHOLDER` |
| 12 | 0 | constant/internal value | constant | `QUESTION_PLACEHOLDER` |
| 13 | 0 | constant/internal value | constant | `PIPE_PLACEHOLDER` |
| 14 | 0 | constant/internal value | constant | `LPAREN_PLACEHOLDER` |
| 15 | 0 | constant/internal value | constant | `RPAREN_PLACEHOLDER` |
| 16 | 0 | constant/internal value | constant | `BACKSLASH_PLACEHOLDER_RE` |
| 17 | 0 | constant/internal value | constant | `PLUS_PLACEHOLDER_RE` |
| 18 | 0 | constant/internal value | constant | `QUESTION_PLACEHOLDER_RE` |
| 19 | 0 | constant/internal value | constant | `PIPE_PLACEHOLDER_RE` |
| 20 | 0 | constant/internal value | constant | `LPAREN_PLACEHOLDER_RE` |
| 21 | 0 | constant/internal value | constant | `RPAREN_PLACEHOLDER_RE` |
| 23 | 0 | type/type-alias | export type | `SedEditInfo` |
| 40 | 0 | declaration | export function | `isSedInPlaceEdit` |
| 49 | 0 | declaration | export function | `parseSedEditCommand` |
| 244 | 0 | declaration | export function | `applySedSubstitution` |

### `tools/BashTool/sedValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | function | `validateFlagsAgainstAllowlist` |
| 44 | 0 | declaration | export function | `isLinePrintingCommand` |
| 128 | 0 | declaration | export function | `isPrintCommand` |
| 142 | 0 | declaration | function | `isSubstitutionCommand` |
| 247 | 0 | declaration | export function | `sedCommandIsAllowedByAllowlist` |
| 307 | 0 | declaration | export function | `hasFileArgs` |
| 388 | 0 | declaration | export function | `extractSedExpressions` |
| 473 | 0 | declaration | function | `containsDangerousOperations` |
| 600 | 0 | constant/internal value | constant | `substitutionMatch` |
| 619 | 0 | constant/internal value | constant | `yCommandMatch` |
| 644 | 0 | declaration | export function | `checkSedConstraints` |

### `tools/BashTool/shouldUseSandbox.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | type | `SandboxInput` |
| 21 | 0 | declaration | function | `containsExcludedCommand` |
| 130 | 0 | declaration | export function | `shouldUseSandbox` |

### `tools/BashTool/toolName.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/exported value | export constant | `BASH_TOOL_NAME` |

### `tools/BashTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | constant/internal value | constant | `MAX_COMMAND_DISPLAY_LINES` |
| 27 | 0 | constant/internal value | constant | `MAX_COMMAND_DISPLAY_CHARS` |
| 31 | 0 | declaration | export function | `BackgroundHint` |
| 85 | 0 | declaration | export function | `renderToolUseMessage` |
| 131 | 0 | declaration | export function | `renderToolUseProgressMessage` |
| 154 | 0 | declaration | export function | `renderToolUseQueuedMessage` |
| 159 | 0 | declaration | export function | `renderToolResultMessage` |
| 174 | 0 | declaration | export function | `renderToolUseErrorMessage` |

### `tools/BashTool/utils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | declaration | export function | `stripEmptyLines` |
| 49 | 0 | declaration | export function | `isImageOutput` |
| 53 | 0 | constant/internal value | constant | `DATA_URI_RE` |
| 59 | 0 | declaration | export function | `parseDataUri` |
| 71 | 0 | declaration | export function | `buildImageToolResult` |
| 96 | 0 | constant/internal value | constant | `MAX_IMAGE_FILE_SIZE` |
| 110 | 0 | declaration | export async function | `resizeShellImageOutput` |
| 133 | 0 | declaration | export function | `formatOutput` |
| 167 | 0 | function-valued constant | export function constant | `stdErrAppendShellResetMessage` |
| 170 | 0 | declaration | export function | `resetCwdIfOutsideProject` |
| 198 | 0 | declaration | export function | `createContentSummary` |

### `tools/BriefTool/attachments.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | type/type-alias | export type | `ResolvedAttachment` |
| 26 | 0 | declaration | export async function | `validateAttachmentPaths` |
| 63 | 0 | declaration | export async function | `resolveAttachments` |

### `tools/BriefTool/BriefTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | constant/internal value | constant | `inputSchema` |
| 38 | 0 | type/type-alias | type | `InputSchema` |
| 42 | 0 | constant/internal value | constant | `outputSchema` |
| 64 | 0 | type/type-alias | type | `OutputSchema` |
| 65 | 0 | type/type-alias | export type | `Output` |
| 67 | 0 | constant/internal value | constant | `KAIROS_BRIEF_REFRESH_MS` |
| 88 | 0 | declaration | export function | `isBriefEntitled` |
| 126 | 0 | declaration | export function | `isBriefEnabled` |
| 136 | 0 | constant/exported value | export constant | `BriefTool` |
| 142 | 1 | nested feature | method/function body | `userFacingName` |
| 145 | 1 | method/accessor | get accessor | `inputSchema` |
| 148 | 1 | method/accessor | get accessor | `outputSchema` |
| 151 | 1 | nested feature | method/function body | `isEnabled` |
| 154 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 157 | 1 | nested feature | method/function body | `isReadOnly` |
| 160 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 169 | 1 | nested feature | method/function body | `description` |
| 172 | 1 | nested feature | method/function body | `prompt` |
| 175 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/BriefTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `BRIEF_TOOL_NAME` |
| 2 | 0 | constant/exported value | export constant | `LEGACY_BRIEF_TOOL_NAME` |
| 4 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 6 | 0 | constant/exported value | export constant | `BRIEF_TOOL_PROMPT` |
| 12 | 0 | constant/exported value | export constant | `BRIEF_PROACTIVE_SECTION` |

### `tools/BriefTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | declaration | export function | `renderToolUseMessage` |
| 15 | 0 | declaration | export function | `renderToolResultMessage` |
| 19 | 1 | function-valued constant | function constant | `hasAttachments` |
| 69 | 0 | type/type-alias | type | `AttachmentListProps` |
| 72 | 0 | declaration | export function | `AttachmentList` |
| 98 | 0 | declaration | function | `_temp` |

### `tools/BriefTool/upload.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | constant/internal value | constant | `MAX_UPLOAD_BYTES` |
| 34 | 0 | constant/internal value | constant | `UPLOAD_TIMEOUT_MS` |
| 43 | 0 | constant/internal value | constant | `MIME_BY_EXT` |
| 51 | 0 | declaration | function | `guessMimeType` |
| 56 | 0 | declaration | function | `debug` |
| 69 | 0 | declaration | function | `getBridgeBaseUrl` |
| 79 | 0 | constant/internal value | constant | `uploadResponseSchema` |
| 83 | 0 | type/type-alias | export type | `BriefUploadContext` |
| 92 | 0 | declaration | export async function | `uploadBriefAttachment` |
| 148 | 4 | nested feature | object function property | `validateStatus` |

### `tools/ConfigTool/ConfigTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 9 | 1 | type/type-alias | type | `GlobalConfig` |
| 36 | 0 | constant/internal value | constant | `inputSchema` |
| 49 | 0 | type/type-alias | type | `InputSchema` |
| 51 | 0 | constant/internal value | constant | `outputSchema` |
| 62 | 0 | type/type-alias | type | `OutputSchema` |
| 64 | 0 | type/type-alias | export type | `Input` |
| 65 | 0 | type/type-alias | export type | `Output` |
| 67 | 0 | constant/exported value | export constant | `ConfigTool` |
| 71 | 1 | nested feature | method/function body | `description` |
| 74 | 1 | nested feature | method/function body | `prompt` |
| 77 | 1 | method/accessor | get accessor | `inputSchema` |
| 80 | 1 | method/accessor | get accessor | `outputSchema` |
| 83 | 1 | nested feature | method/function body | `userFacingName` |
| 87 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 90 | 1 | nested feature | method/function body | `isReadOnly` |
| 93 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 98 | 1 | nested feature | method/function body | `checkPermissions` |
| 412 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |
| 436 | 0 | declaration | function | `getValue` |
| 455 | 0 | declaration | function | `buildNestedObject` |

### `tools/ConfigTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `CONFIG_TOOL_NAME` |

### `tools/ConfigTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 14 | 0 | declaration | export function | `generatePrompt` |
| 79 | 0 | declaration | function | `generateModelSection` |

### `tools/ConfigTool/supportedSettings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | type | `SyncableAppStateKey` |
| 15 | 0 | type/type-alias | type | `SettingConfig` |
| 29 | 0 | constant/exported value | export constant | `SUPPORTED_SETTINGS` |
| 95 | 2 | nested feature | object function property | `getOptions` |
| 104 | 2 | nested feature | object function property | `validateOnWrite` |
| 105 | 2 | nested feature | object function property | `formatOnRead` |
| 160 | 3 | nested feature | object function property | `formatOnRead` |
| 188 | 0 | declaration | export function | `isSupported` |
| 192 | 0 | declaration | export function | `getConfig` |
| 196 | 0 | declaration | export function | `getAllKeys` |
| 200 | 0 | declaration | export function | `getOptionsForSetting` |
| 208 | 0 | declaration | export function | `getPath` |

### `tools/ConfigTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `renderToolUseMessage` |
| 15 | 0 | declaration | export function | `renderToolResultMessage` |
| 35 | 0 | declaration | export function | `renderToolUseRejectedMessage` |

### `tools/EnterPlanModeTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `ENTER_PLAN_MODE_TOOL_NAME` |

### `tools/EnterPlanModeTool/EnterPlanModeTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/internal value | constant | `inputSchema` |
| 26 | 0 | type/type-alias | type | `InputSchema` |
| 28 | 0 | constant/internal value | constant | `outputSchema` |
| 33 | 0 | type/type-alias | type | `OutputSchema` |
| 34 | 0 | type/type-alias | export type | `Output` |
| 36 | 0 | constant/exported value | export constant | `EnterPlanModeTool` |
| 40 | 1 | nested feature | method/function body | `description` |
| 43 | 1 | nested feature | method/function body | `prompt` |
| 46 | 1 | method/accessor | get accessor | `inputSchema` |
| 49 | 1 | method/accessor | get accessor | `outputSchema` |
| 52 | 1 | nested feature | method/function body | `userFacingName` |
| 56 | 1 | nested feature | method/function body | `isEnabled` |
| 68 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 71 | 1 | nested feature | method/function body | `isReadOnly` |
| 77 | 1 | nested feature | method/function body | `call` |

### `tools/EnterPlanModeTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `WHAT_HAPPENS_SECTION` |
| 16 | 0 | declaration | function | `getEnterPlanModeToolPromptExternal` |
| 101 | 0 | declaration | function | `getEnterPlanModeToolPromptAnt` |
| 166 | 0 | declaration | export function | `getEnterPlanModeToolPrompt` |

### `tools/EnterPlanModeTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `renderToolUseMessage` |
| 12 | 0 | declaration | export function | `renderToolResultMessage` |
| 27 | 0 | declaration | export function | `renderToolUseRejectedMessage` |

### `tools/EnterWorktreeTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `ENTER_WORKTREE_TOOL_NAME` |

### `tools/EnterWorktreeTool/EnterWorktreeTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `inputSchema` |
| 40 | 0 | type/type-alias | type | `InputSchema` |
| 42 | 0 | constant/internal value | constant | `outputSchema` |
| 49 | 0 | type/type-alias | type | `OutputSchema` |
| 50 | 0 | type/type-alias | export type | `Output` |
| 52 | 0 | constant/exported value | export constant | `EnterWorktreeTool` |
| 56 | 1 | nested feature | method/function body | `description` |
| 59 | 1 | nested feature | method/function body | `prompt` |
| 62 | 1 | method/accessor | get accessor | `inputSchema` |
| 65 | 1 | method/accessor | get accessor | `outputSchema` |
| 68 | 1 | nested feature | method/function body | `userFacingName` |
| 72 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 77 | 1 | nested feature | method/function body | `call` |

### `tools/EnterWorktreeTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | declaration | export function | `getEnterWorktreeToolPrompt` |

### `tools/EnterWorktreeTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `renderToolUseMessage` |
| 10 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/ExitPlanModeTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `EXIT_PLAN_MODE_TOOL_NAME` |
| 2 | 0 | constant/exported value | export constant | `EXIT_PLAN_MODE_V2_TOOL_NAME` |

### `tools/ExitPlanModeTool/ExitPlanModeV2Tool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 1 | type/type-alias | type | `Tool` |
| 16 | 1 | type/type-alias | type | `ToolDef` |
| 52 | 0 | constant/internal value | constant | `autoModeStateModule` |
| 55 | 0 | constant/internal value | constant | `permissionSetupModule` |
| 64 | 0 | constant/internal value | constant | `allowedPromptSchema` |
| 75 | 0 | type/type-alias | export type | `AllowedPrompt` |
| 77 | 0 | constant/internal value | constant | `inputSchema` |
| 90 | 0 | type/type-alias | type | `InputSchema` |
| 97 | 0 | constant/exported value | export constant | `_sdkInputSchema` |
| 110 | 0 | constant/exported value | export constant | `outputSchema` |
| 143 | 0 | type/type-alias | type | `OutputSchema` |
| 145 | 0 | type/type-alias | export type | `Output` |
| 147 | 0 | constant/exported value | export constant | `ExitPlanModeV2Tool` |
| 151 | 1 | nested feature | method/function body | `description` |
| 154 | 1 | nested feature | method/function body | `prompt` |
| 157 | 1 | method/accessor | get accessor | `inputSchema` |
| 160 | 1 | method/accessor | get accessor | `outputSchema` |
| 163 | 1 | nested feature | method/function body | `userFacingName` |
| 167 | 1 | nested feature | method/function body | `isEnabled` |
| 179 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 182 | 1 | nested feature | method/function body | `isReadOnly` |
| 185 | 1 | nested feature | method/function body | `requiresUserInteraction` |
| 221 | 1 | nested feature | method/function body | `checkPermissions` |
| 243 | 1 | nested feature | method/function body | `call` |

### `tools/ExitPlanModeTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `ASK_USER_QUESTION_TOOL_NAME` |
| 6 | 0 | constant/exported value | export constant | `EXIT_PLAN_MODE_V2_TOOL_PROMPT` |

### `tools/ExitPlanModeTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | declaration | export function | `renderToolUseMessage` |
| 17 | 0 | declaration | export function | `renderToolResultMessage` |
| 68 | 0 | declaration | export function | `renderToolUseRejectedMessage` |

### `tools/ExitWorktreeTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `EXIT_WORKTREE_TOOL_NAME` |

### `tools/ExitWorktreeTool/ExitWorktreeTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | constant/internal value | constant | `inputSchema` |
| 45 | 0 | type/type-alias | type | `InputSchema` |
| 47 | 0 | constant/internal value | constant | `outputSchema` |
| 59 | 0 | type/type-alias | type | `OutputSchema` |
| 60 | 0 | type/type-alias | export type | `Output` |
| 62 | 0 | type/type-alias | type | `ChangeSummary` |
| 79 | 0 | declaration | async function | `countWorktreeChanges` |
| 122 | 0 | declaration | function | `restoreSessionToOriginalCwd` |
| 148 | 0 | constant/exported value | export constant | `ExitWorktreeTool` |
| 152 | 1 | nested feature | method/function body | `description` |
| 155 | 1 | nested feature | method/function body | `prompt` |
| 158 | 1 | method/accessor | get accessor | `inputSchema` |
| 161 | 1 | method/accessor | get accessor | `outputSchema` |
| 164 | 1 | nested feature | method/function body | `userFacingName` |
| 168 | 1 | nested feature | method/function body | `isDestructive` |
| 171 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 174 | 1 | nested feature | method/function body | `validateInput` |
| 227 | 1 | nested feature | method/function body | `call` |

### `tools/ExitWorktreeTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | declaration | export function | `getExitWorktreeToolPrompt` |

### `tools/ExitWorktreeTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `renderToolUseMessage` |
| 10 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/FileEditTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/exported value | export constant | `FILE_EDIT_TOOL_NAME` |
| 5 | 0 | constant/exported value | export constant | `CLAUDE_FOLDER_PERMISSION_PATTERN` |

### `tools/FileEditTool/FileEditTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 34 | 1 | type/type-alias | type | `LineEndingType` |
| 41 | 1 | type/type-alias | type | `ToolUseDiff` |
| 59 | 1 | type/type-alias | type | `FileEditInput` |
| 60 | 1 | type/type-alias | type | `FileEditOutput` |
| 84 | 0 | constant/internal value | constant | `MAX_EDIT_FILE_SIZE` |
| 86 | 0 | constant/exported value | export constant | `FileEditTool` |
| 91 | 1 | nested feature | method/function body | `description` |
| 94 | 1 | nested feature | method/function body | `prompt` |
| 99 | 1 | nested feature | method/function body | `getActivityDescription` |
| 103 | 1 | method/accessor | get accessor | `inputSchema` |
| 106 | 1 | method/accessor | get accessor | `outputSchema` |
| 109 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 112 | 1 | nested feature | method/function body | `getPath` |
| 115 | 1 | nested feature | method/function body | `backfillObservableInput` |
| 125 | 1 | nested feature | method/function body | `checkPermissions` |
| 137 | 1 | nested feature | method/function body | `validateInput` |
| 418 | 3 | nested feature | method/function body | `addSkillDirectories` |
| 599 | 0 | declaration | function | `readFileForEdit` |

### `tools/FileEditTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | function | `getPreReadInstruction` |
| 8 | 0 | declaration | export function | `getEditToolDescription` |
| 12 | 0 | declaration | function | `getDefaultEditDescription` |

### `tools/FileEditTool/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `inputSchema` |
| 20 | 0 | type/type-alias | type | `InputSchema` |
| 24 | 0 | type/type-alias | export type | `FileEditInput` |
| 27 | 0 | type/type-alias | export type | `EditInput` |
| 30 | 0 | type/type-alias | export type | `FileEdit` |
| 36 | 0 | constant/exported value | export constant | `hunkSchema` |
| 46 | 0 | constant/exported value | export constant | `gitDiffSchema` |
| 63 | 0 | constant/internal value | constant | `outputSchema` |
| 81 | 0 | type/type-alias | type | `OutputSchema` |
| 83 | 0 | type/type-alias | export type | `FileEditOutput` |
| 85 | 0 | re-export | re-export | `inputSchema` |

### `tools/FileEditTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | declaration | export function | `userFacingName` |
| 46 | 0 | declaration | export function | `getToolUseSummary` |
| 57 | 0 | declaration | export function | `renderToolUseMessage` |
| 77 | 0 | declaration | export function | `renderToolResultMessage` |
| 92 | 0 | declaration | export function | `renderToolUseRejectedMessage` |
| 128 | 0 | declaration | export function | `renderToolUseErrorMessage` |
| 155 | 0 | type/type-alias | type | `RejectionDiffData` |
| 160 | 0 | declaration | function | `EditRejectionDiff` |
| 213 | 0 | declaration | function | `EditRejectionBody` |
| 241 | 0 | declaration | async function | `loadRejectionDiff` |

### `tools/FileEditTool/utils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/exported value | export constant | `LEFT_SINGLE_CURLY_QUOTE` |
| 22 | 0 | constant/exported value | export constant | `RIGHT_SINGLE_CURLY_QUOTE` |
| 23 | 0 | constant/exported value | export constant | `LEFT_DOUBLE_CURLY_QUOTE` |
| 24 | 0 | constant/exported value | export constant | `RIGHT_DOUBLE_CURLY_QUOTE` |
| 31 | 0 | declaration | export function | `normalizeQuotes` |
| 44 | 0 | declaration | export function | `stripTrailingWhitespace` |
| 73 | 0 | declaration | export function | `findActualString` |
| 104 | 0 | declaration | export function | `preserveQuoteStyle` |
| 138 | 0 | declaration | function | `isOpeningContext` |
| 156 | 0 | declaration | function | `applyCurlyDoubleQuotes` |
| 173 | 0 | declaration | function | `applyCurlySingleQuotes` |
| 206 | 0 | declaration | export function | `applyEditToFile` |
| 234 | 0 | declaration | export function | `getPatchForEdit` |
| 262 | 0 | declaration | export function | `getPatchForEdits` |
| 355 | 0 | constant/internal value | constant | `DIFF_SNIPPET_MAX_BYTES` |
| 362 | 0 | declaration | export function | `getSnippetForTwoFileDiff` |
| 408 | 0 | constant/internal value | constant | `CONTEXT_LINES` |
| 417 | 0 | declaration | export function | `getSnippetForPatch` |
| 468 | 0 | declaration | export function | `getSnippet` |
| 495 | 0 | declaration | export function | `getEditsForPatch` |
| 531 | 0 | constant/internal value | constant | `DESANITIZATIONS` |
| 557 | 0 | declaration | function | `desanitizeMatchString` |
| 581 | 0 | declaration | export function | `normalizeFileEditInput` |
| 664 | 0 | declaration | export function | `areFileEditsEquivalent` |
| 732 | 0 | declaration | export function | `areFileEditsInputsEquivalent` |

### `tools/FileReadTool/FileReadTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 47 | 1 | type/type-alias | type | `ImageDimensions` |
| 98 | 0 | constant/internal value | constant | `BLOCKED_DEVICE_PATHS` |
| 117 | 0 | declaration | function | `isBlockedDevicePath` |
| 131 | 0 | constant/internal value | constant | `THIN_SPACE` |
| 147 | 0 | declaration | function | `getAlternateScreenshotPath` |
| 162 | 0 | type/type-alias | type | `FileReadListener` |
| 163 | 0 | constant/internal value | constant | `fileReadListeners` |
| 165 | 0 | declaration | export function | `registerFileReadListener` |
| 175 | 0 | type/class | export class | `MaxFileReadTokenExceededError` |
| 188 | 0 | constant/internal value | constant | `IMAGE_EXTENSIONS` |
| 195 | 0 | declaration | function | `detectSessionFileType` |
| 227 | 0 | constant/internal value | constant | `inputSchema` |
| 244 | 0 | type/type-alias | type | `InputSchema` |
| 246 | 0 | type/type-alias | export type | `Input` |
| 248 | 0 | constant/internal value | constant | `outputSchema` |
| 333 | 0 | type/type-alias | type | `OutputSchema` |
| 335 | 0 | type/type-alias | export type | `Output` |
| 337 | 0 | constant/exported value | export constant | `FileReadTool` |
| 344 | 1 | nested feature | method/function body | `description` |
| 347 | 1 | nested feature | method/function body | `prompt` |
| 361 | 1 | method/accessor | get accessor | `inputSchema` |
| 364 | 1 | method/accessor | get accessor | `outputSchema` |
| 369 | 1 | nested feature | method/function body | `getActivityDescription` |
| 373 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 376 | 1 | nested feature | method/function body | `isReadOnly` |
| 379 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 382 | 1 | nested feature | method/function body | `isSearchOrReadCommand` |
| 388 | 1 | nested feature | method/function body | `backfillObservableInput` |
| 398 | 1 | nested feature | method/function body | `checkPermissions` |
| 414 | 1 | nested feature | method/function body | `extractSearchText` |
| 586 | 4 | nested feature | method/function body | `addSkillDirectories` |
| 652 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |
| 720 | 0 | declaration | function | `pickLineFormatInstruction` |
| 725 | 0 | declaration | function | `formatFileLines` |
| 729 | 0 | constant/exported value | export constant | `CYBER_RISK_MITIGATION_REMINDER` |
| 733 | 0 | constant/internal value | constant | `MITIGATION_EXEMPT_MODELS` |
| 735 | 0 | declaration | function | `shouldIncludeFileReadMitigation` |
| 747 | 0 | constant/internal value | constant | `memoryFileMtimes` |
| 749 | 0 | declaration | function | `memoryFileFreshnessPrefix` |
| 755 | 0 | declaration | async function | `validateContentTokens` |
| 774 | 0 | type/type-alias | type | `ImageResult` |
| 784 | 0 | declaration | function | `createImageResponse` |
| 804 | 0 | declaration | async function | `callInner` |
| 1097 | 0 | declaration | export async function | `readImageWithTokenBudget` |

### `tools/FileReadTool/imageProcessor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `SharpInstance` |
| 5 | 1 | nested feature | method/function body | `metadata` |
| 18 | 1 | type member | interface/type method signature | `toBuffer` |
| 21 | 0 | type/type-alias | export type | `SharpFunction` |
| 23 | 0 | type/type-alias | type | `SharpCreatorOptions` |
| 32 | 0 | type/type-alias | type | `SharpCreator` |
| 34 | 0 | constant/internal value | constant | `imageProcessorModule` |
| 35 | 0 | constant/internal value | constant | `imageCreatorModule` |
| 37 | 0 | declaration | export async function | `getImageProcessor` |
| 61 | 1 | function-valued constant | function constant | `imported` |
| 74 | 0 | declaration | export async function | `getImageCreator` |
| 79 | 1 | function-valued constant | function constant | `imported` |
| 88 | 0 | type/type-alias | type | `MaybeDefault` |
| 90 | 0 | declaration | function | `unwrapDefault` |

### `tools/FileReadTool/limits.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/exported value | export constant | `DEFAULT_MAX_OUTPUT_TOKENS` |
| 24 | 0 | declaration | function | `getEnvMaxTokens` |
| 35 | 0 | type/type-alias | export type | `FileReadingLimits` |
| 53 | 0 | function-valued constant | export function constant | `getDefaultFileReadingLimits` |

### `tools/FileReadTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/exported value | export constant | `FILE_READ_TOOL_NAME` |
| 7 | 0 | constant/exported value | export constant | `FILE_UNCHANGED_STUB` |
| 10 | 0 | constant/exported value | export constant | `MAX_LINES_TO_READ` |
| 12 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 14 | 0 | constant/exported value | export constant | `LINE_FORMAT_INSTRUCTION` |
| 17 | 0 | constant/exported value | export constant | `OFFSET_INSTRUCTION_DEFAULT` |
| 20 | 0 | constant/exported value | export constant | `OFFSET_INSTRUCTION_TARGETED` |
| 27 | 0 | declaration | export function | `renderPromptTemplate` |

### `tools/FileReadTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | function | `getAgentOutputTaskId` |
| 30 | 0 | declaration | export function | `renderToolUseMessage` |
| 66 | 0 | declaration | export function | `renderToolUseTag` |
| 77 | 0 | declaration | export function | `renderToolResultMessage` |
| 144 | 0 | declaration | export function | `renderToolUseErrorMessage` |
| 165 | 0 | declaration | export function | `userFacingName` |
| 174 | 0 | declaration | export function | `getToolUseSummary` |

### `tools/FileWriteTool/FileWriteTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 1 | type/type-alias | type | `ToolUseDiff` |
| 56 | 0 | constant/internal value | constant | `inputSchema` |
| 66 | 0 | type/type-alias | type | `InputSchema` |
| 68 | 0 | constant/internal value | constant | `outputSchema` |
| 89 | 0 | type/type-alias | type | `OutputSchema` |
| 91 | 0 | type/type-alias | export type | `Output` |
| 92 | 0 | type/type-alias | export type | `FileWriteToolInput` |
| 94 | 0 | constant/exported value | export constant | `FileWriteTool` |
| 99 | 1 | nested feature | method/function body | `description` |
| 104 | 1 | nested feature | method/function body | `getActivityDescription` |
| 108 | 1 | nested feature | method/function body | `prompt` |
| 113 | 1 | method/accessor | get accessor | `inputSchema` |
| 116 | 1 | method/accessor | get accessor | `outputSchema` |
| 119 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 122 | 1 | nested feature | method/function body | `getPath` |
| 125 | 1 | nested feature | method/function body | `backfillObservableInput` |
| 135 | 1 | nested feature | method/function body | `checkPermissions` |
| 146 | 1 | nested feature | method/function body | `extractSearchText` |
| 241 | 2 | nested feature | method/function body | `addSkillDirectories` |

### `tools/FileWriteTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `FILE_WRITE_TOOL_NAME` |
| 4 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 6 | 0 | declaration | function | `getPreReadInstruction` |
| 10 | 0 | declaration | export function | `getWriteToolDescription` |

### `tools/FileWriteTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | constant/internal value | constant | `MAX_LINES_TO_RENDER` |
| 29 | 0 | constant/internal value | constant | `EOL` |
| 35 | 0 | declaration | export function | `countLines` |
| 39 | 0 | declaration | function | `FileWriteToolCreatedMessage` |
| 128 | 0 | declaration | export function | `userFacingName` |
| 142 | 0 | declaration | export function | `isResultTruncated` |
| 156 | 0 | declaration | export function | `getToolUseSummary` |
| 165 | 0 | declaration | export function | `renderToolUseMessage` |
| 184 | 0 | declaration | export function | `renderToolUseRejectedMessage` |
| 199 | 0 | type/type-alias | type | `RejectionDiffData` |
| 208 | 0 | declaration | function | `WriteRejectionDiff` |
| 271 | 0 | declaration | function | `WriteRejectionBody` |
| 310 | 0 | declaration | async function | `loadRejectionDiff` |
| 350 | 0 | declaration | export function | `renderToolUseErrorMessage` |
| 362 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/GlobTool/GlobTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | constant/internal value | constant | `inputSchema` |
| 37 | 0 | type/type-alias | type | `InputSchema` |
| 39 | 0 | constant/internal value | constant | `outputSchema` |
| 53 | 0 | type/type-alias | type | `OutputSchema` |
| 55 | 0 | type/type-alias | export type | `Output` |
| 57 | 0 | constant/exported value | export constant | `GlobTool` |
| 61 | 1 | nested feature | method/function body | `description` |
| 66 | 1 | nested feature | method/function body | `getActivityDescription` |
| 70 | 1 | method/accessor | get accessor | `inputSchema` |
| 73 | 1 | method/accessor | get accessor | `outputSchema` |
| 76 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 79 | 1 | nested feature | method/function body | `isReadOnly` |
| 82 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 85 | 1 | nested feature | method/function body | `isSearchOrReadCommand` |

### `tools/GlobTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `GLOB_TOOL_NAME` |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |

### `tools/GlobTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | export function | `userFacingName` |
| 14 | 0 | declaration | export function | `renderToolUseMessage` |
| 33 | 0 | declaration | export function | `renderToolUseErrorMessage` |
| 53 | 0 | constant/exported value | export constant | `renderToolResultMessage` |
| 54 | 0 | declaration | export function | `getToolUseSummary` |

### `tools/GrepTool/GrepTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | constant/internal value | constant | `inputSchema` |
| 91 | 0 | type/type-alias | type | `InputSchema` |
| 95 | 0 | constant/internal value | constant | `VCS_DIRECTORIES_TO_EXCLUDE` |
| 108 | 0 | constant/internal value | constant | `DEFAULT_HEAD_LIMIT` |
| 110 | 0 | declaration | function | `applyHeadLimit` |
| 134 | 0 | declaration | function | `formatLimitInfo` |
| 144 | 0 | constant/internal value | constant | `outputSchema` |
| 156 | 0 | type/type-alias | type | `OutputSchema` |
| 158 | 0 | type/type-alias | type | `Output` |
| 160 | 0 | constant/exported value | export constant | `GrepTool` |
| 166 | 1 | nested feature | method/function body | `description` |
| 169 | 1 | nested feature | method/function body | `userFacingName` |
| 173 | 1 | nested feature | method/function body | `getActivityDescription` |
| 177 | 1 | method/accessor | get accessor | `inputSchema` |
| 180 | 1 | method/accessor | get accessor | `outputSchema` |
| 183 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 186 | 1 | nested feature | method/function body | `isReadOnly` |
| 189 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 192 | 1 | nested feature | method/function body | `isSearchOrReadCommand` |

### `tools/GrepTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `GREP_TOOL_NAME` |
| 6 | 0 | declaration | export function | `getDescription` |

### `tools/GrepTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | function | `SearchResultSummary` |
| 119 | 0 | type/type-alias | type | `Output` |
| 127 | 0 | declaration | export function | `renderToolUseMessage` |
| 147 | 0 | declaration | export function | `renderToolUseErrorMessage` |
| 165 | 0 | declaration | export function | `renderToolResultMessage` |
| 188 | 0 | declaration | export function | `getToolUseSummary` |

### `tools/ListMcpResourcesTool/ListMcpResourcesTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `inputSchema` |
| 23 | 0 | type/type-alias | type | `InputSchema` |
| 25 | 0 | constant/internal value | constant | `outputSchema` |
| 36 | 0 | type/type-alias | type | `OutputSchema` |
| 38 | 0 | type/type-alias | export type | `Output` |
| 40 | 0 | constant/exported value | export constant | `ListMcpResourcesTool` |
| 41 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 44 | 1 | nested feature | method/function body | `isReadOnly` |
| 47 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 54 | 1 | nested feature | method/function body | `description` |
| 57 | 1 | nested feature | method/function body | `prompt` |
| 60 | 1 | method/accessor | get accessor | `inputSchema` |
| 63 | 1 | method/accessor | get accessor | `outputSchema` |
| 103 | 1 | nested feature | object function property | `userFacingName` |
| 105 | 1 | nested feature | method/function body | `isResultTruncated` |
| 108 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/ListMcpResourcesTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `LIST_MCP_RESOURCES_TOOL_NAME` |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 12 | 0 | constant/exported value | export constant | `PROMPT` |

### `tools/ListMcpResourcesTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `renderToolUseMessage` |
| 14 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/LSPTool/formatters.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | declaration | function | `formatUri` |
| 78 | 0 | declaration | function | `groupByFile` |
| 99 | 0 | declaration | function | `formatLocation` |
| 109 | 0 | declaration | function | `locationLinkToLocation` |
| 119 | 0 | declaration | function | `isLocationLink` |
| 127 | 0 | declaration | export function | `formatGoToDefinitionResult` |
| 138 | 2 | type member | interface/type method signature | `isLocationLink` |
| 174 | 0 | declaration | export function | `formatFindReferencesResult` |
| 223 | 0 | declaration | function | `extractMarkupText` |
| 253 | 0 | declaration | export function | `formatHoverResult` |
| 272 | 0 | declaration | function | `symbolKindToString` |
| 307 | 0 | declaration | function | `formatDocumentSymbolNode` |
| 340 | 0 | declaration | export function | `formatDocumentSymbolResult` |
| 371 | 0 | declaration | export function | `formatWorkspaceSymbolResult` |
| 428 | 0 | declaration | function | `formatCallHierarchyItem` |
| 455 | 0 | declaration | export function | `formatPrepareCallHierarchyResult` |
| 478 | 0 | declaration | export function | `formatIncomingCallsResult` |
| 538 | 0 | declaration | export function | `formatOutgoingCallsResult` |

### `tools/LSPTool/LSPTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 53 | 0 | constant/internal value | constant | `MAX_LSP_FILE_SIZE_BYTES` |
| 59 | 0 | constant/internal value | constant | `inputSchema` |
| 87 | 0 | type/type-alias | type | `InputSchema` |
| 89 | 0 | constant/internal value | constant | `outputSchema` |
| 122 | 0 | type/type-alias | type | `OutputSchema` |
| 124 | 0 | type/type-alias | export type | `Output` |
| 125 | 0 | type/type-alias | export type | `Input` |
| 127 | 0 | constant/exported value | export constant | `LSPTool` |
| 132 | 1 | nested feature | method/function body | `description` |
| 137 | 1 | nested feature | method/function body | `isEnabled` |
| 140 | 1 | method/accessor | get accessor | `inputSchema` |
| 143 | 1 | method/accessor | get accessor | `outputSchema` |
| 146 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 149 | 1 | nested feature | method/function body | `isReadOnly` |
| 155 | 1 | nested feature | method/function body | `validateInput` |
| 361 | 4 | function-valued constant | function constant | `locations` |
| 427 | 0 | declaration | function | `getMethodAndParams` |
| 518 | 0 | declaration | function | `countSymbols` |
| 531 | 0 | declaration | function | `countUniqueFiles` |
| 538 | 0 | declaration | function | `uriToFilePath` |
| 556 | 0 | declaration | async function | `filterGitIgnoredLocations` |
| 616 | 0 | declaration | function | `isLocationLink` |
| 623 | 0 | declaration | function | `toLocation` |
| 636 | 0 | declaration | function | `formatResult` |
| 680 | 3 | function-valued constant | function constant | `locations` |
| 709 | 3 | function-valued constant | function constant | `symbols` |
| 727 | 3 | function-valued constant | function constant | `symbols` |
| 794 | 3 | function-valued constant | function constant | `items` |
| 805 | 3 | function-valued constant | function constant | `calls` |
| 817 | 3 | function-valued constant | function constant | `calls` |
| 835 | 0 | declaration | function | `countUniqueFilesFromCallItems` |
| 844 | 0 | declaration | function | `countUniqueFilesFromIncomingCalls` |
| 855 | 0 | declaration | function | `countUniqueFilesFromOutgoingCalls` |

### `tools/LSPTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `LSP_TOOL_NAME` |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |

### `tools/LSPTool/schemas.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/exported value | export constant | `lspToolInputSchema` |
| 196 | 0 | type/type-alias | export type | `LSPToolInput` |
| 201 | 0 | declaration | export function | `isValidLSPOperation` |

### `tools/LSPTool/symbolContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `MAX_READ_BYTES` |
| 21 | 0 | declaration | export function | `getSymbolAtPosition` |

### `tools/LSPTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 61 | 0 | declaration | function | `LSPResultSummary` |
| 160 | 0 | declaration | export function | `userFacingName` |
| 163 | 0 | declaration | export function | `renderToolUseMessage` |
| 200 | 0 | declaration | export function | `renderToolUseErrorMessage` |
| 212 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/McpAuthTool/McpAuthTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `inputSchema` |
| 24 | 0 | type/type-alias | type | `InputSchema` |
| 26 | 0 | type/type-alias | export type | `McpAuthOutput` |
| 32 | 0 | declaration | function | `getConfigUrl` |
| 49 | 0 | declaration | export function | `createMcpAuthTool` |
| 66 | 2 | nested feature | object function property | `isEnabled` |
| 67 | 2 | nested feature | object function property | `isConcurrencySafe` |
| 68 | 2 | nested feature | object function property | `isReadOnly` |
| 69 | 2 | nested feature | object function property | `toAutoClassifierInput` |
| 70 | 2 | nested feature | object function property | `userFacingName` |
| 72 | 2 | nested feature | object function property | `renderToolUseMessage` |
| 73 | 2 | nested feature | method/function body | `description` |
| 76 | 2 | nested feature | method/function body | `prompt` |
| 79 | 2 | method/accessor | get accessor | `inputSchema` |
| 82 | 2 | nested feature | method/function body | `checkPermissions` |
| 85 | 2 | nested feature | method/function body | `call` |
| 207 | 2 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/MCPTool/classifyForCollapse.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/internal value | constant | `SEARCH_TOOLS` |
| 142 | 0 | constant/internal value | constant | `READ_TOOLS` |
| 588 | 0 | declaration | function | `normalize` |
| 595 | 0 | declaration | export function | `classifyMcpToolForCollapse` |

### `tools/MCPTool/MCPTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/exported value | export constant | `inputSchema` |
| 15 | 0 | type/type-alias | type | `InputSchema` |
| 17 | 0 | constant/exported value | export constant | `outputSchema` |
| 20 | 0 | type/type-alias | type | `OutputSchema` |
| 22 | 0 | type/type-alias | export type | `Output` |
| 25 | 0 | re-export | type re-export | `MCPProgress` |
| 27 | 0 | constant/exported value | export constant | `MCPTool` |
| 30 | 1 | nested feature | method/function body | `isOpenWorld` |
| 37 | 1 | nested feature | method/function body | `description` |
| 41 | 1 | nested feature | method/function body | `prompt` |
| 44 | 1 | method/accessor | get accessor | `inputSchema` |
| 47 | 1 | method/accessor | get accessor | `outputSchema` |
| 51 | 1 | nested feature | method/function body | `call` |
| 56 | 1 | nested feature | method/function body | `checkPermissions` |
| 64 | 1 | nested feature | object function property | `userFacingName` |
| 67 | 1 | nested feature | method/function body | `isResultTruncated` |
| 70 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/MCPTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/exported value | export constant | `PROMPT` |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |

### `tools/MCPTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/internal value | constant | `MCP_OUTPUT_WARNING_THRESHOLD_TOKENS` |
| 26 | 0 | constant/internal value | constant | `MAX_INPUT_VALUE_CHARS` |
| 30 | 0 | constant/internal value | constant | `MAX_FLAT_JSON_KEYS` |
| 33 | 0 | constant/internal value | constant | `MAX_FLAT_JSON_CHARS` |
| 36 | 0 | constant/internal value | constant | `MAX_JSON_PARSE_CHARS` |
| 40 | 0 | constant/internal value | constant | `UNWRAP_MIN_STRING_LEN` |
| 41 | 0 | declaration | export function | `renderToolUseMessage` |
| 57 | 0 | declaration | export function | `renderToolUseProgressMessage` |
| 91 | 0 | declaration | export function | `renderToolResultMessage` |
| 159 | 0 | declaration | function | `MCPTextOutput` |
| 258 | 0 | declaration | function | `_temp2` |
| 262 | 0 | declaration | function | `_temp` |
| 266 | 0 | declaration | function | `parseJsonEntries` |
| 298 | 0 | declaration | export function | `tryFlattenJson` |
| 327 | 0 | declaration | export function | `tryUnwrapTextPayload` |
| 363 | 0 | constant/internal value | constant | `SLACK_ARCHIVES_RE` |
| 372 | 0 | declaration | export function | `trySlackSendCompact` |

### `tools/NotebookEditTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/exported value | export constant | `NOTEBOOK_EDIT_TOOL_NAME` |

### `tools/NotebookEditTool/NotebookEditTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | constant/exported value | export constant | `inputSchema` |
| 58 | 0 | type/type-alias | type | `InputSchema` |
| 60 | 0 | constant/exported value | export constant | `outputSchema` |
| 86 | 0 | type/type-alias | type | `OutputSchema` |
| 88 | 0 | type/type-alias | export type | `Output` |
| 90 | 0 | constant/exported value | export constant | `NotebookEditTool` |
| 95 | 1 | nested feature | method/function body | `description` |
| 98 | 1 | nested feature | method/function body | `prompt` |
| 101 | 1 | nested feature | method/function body | `userFacingName` |
| 105 | 1 | nested feature | method/function body | `getActivityDescription` |
| 109 | 1 | method/accessor | get accessor | `inputSchema` |
| 112 | 1 | method/accessor | get accessor | `outputSchema` |
| 115 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 122 | 1 | nested feature | method/function body | `getPath` |
| 125 | 1 | nested feature | method/function body | `checkPermissions` |

### `tools/NotebookEditTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 3 | 0 | constant/exported value | export constant | `PROMPT` |

### `tools/NotebookEditTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export function | `getToolUseSummary` |
| 22 | 0 | declaration | export function | `renderToolUseMessage` |
| 48 | 0 | declaration | export function | `renderToolUseRejectedMessage` |
| 60 | 0 | declaration | export function | `renderToolUseErrorMessage` |
| 72 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/PowerShellTool/clmTypes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/exported value | export constant | `CLM_ALLOWED_TYPES` |
| 194 | 0 | declaration | export function | `normalizeTypeName` |
| 209 | 0 | declaration | export function | `isClmAllowedType` |

### `tools/PowerShellTool/commandSemantics.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | type/type-alias | export type | `CommandSemantic` |
| 32 | 0 | function-valued constant | function constant | `DEFAULT_SEMANTIC` |
| 41 | 0 | function-valued constant | function constant | `GREP_SEMANTIC` |
| 62 | 0 | constant/internal value | constant | `COMMAND_SEMANTICS` |
| 100 | 0 | declaration | function | `extractBaseCommand` |
| 121 | 0 | declaration | function | `heuristicallyExtractBaseCommand` |
| 130 | 0 | declaration | export function | `interpretCommandResult` |

### `tools/PowerShellTool/commonParameters.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/exported value | export constant | `COMMON_SWITCHES` |
| 14 | 0 | constant/exported value | export constant | `COMMON_VALUE_PARAMS` |
| 27 | 0 | constant/exported value | export constant | `COMMON_PARAMETERS` |

### `tools/PowerShellTool/destructiveCommandWarning.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `DestructivePattern` |
| 12 | 0 | constant/internal value | constant | `DESTRUCTIVE_PATTERNS` |
| 102 | 0 | declaration | export function | `getDestructiveCommandWarning` |

### `tools/PowerShellTool/gitSafety.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | function | `resolveCwdReentry` |
| 48 | 0 | declaration | function | `normalizeGitPathArg` |
| 89 | 0 | constant/internal value | constant | `GIT_INTERNAL_PREFIXES` |
| 106 | 0 | declaration | function | `resolveEscapingPathToCwdRelative` |
| 124 | 0 | declaration | function | `matchesGitInternalPrefix` |
| 139 | 0 | declaration | export function | `isGitInternalPathPS` |
| 158 | 0 | declaration | export function | `isDotGitPathPS` |
| 170 | 0 | declaration | function | `matchesDotGitPrefix` |

### `tools/PowerShellTool/modeValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | constant/internal value | constant | `ACCEPT_EDITS_ALLOWED_CMDLETS` |
| 40 | 0 | declaration | function | `isAcceptEditsAllowedCmdlet` |
| 56 | 0 | constant/internal value | constant | `LINK_ITEM_TYPES` |
| 64 | 0 | declaration | function | `isItemTypeParamAbbrev` |
| 82 | 0 | declaration | export function | `isSymlinkCreatingCommand` |
| 132 | 0 | declaration | export function | `checkPermissionMode` |

### `tools/PowerShellTool/pathValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 46 | 0 | constant/internal value | constant | `MAX_DIRS_TO_LIST` |
| 50 | 0 | constant/internal value | constant | `GLOB_PATTERN_REGEX` |
| 52 | 0 | type/type-alias | type | `FileOperationType` |
| 54 | 0 | type/type-alias | type | `PathCheckResult` |
| 59 | 0 | type/type-alias | type | `ResolvedPathCheckResult` |
| 88 | 0 | type/type-alias | type | `CmdletPathConfig` |
| 124 | 0 | constant/internal value | constant | `CMDLET_PATH_CONFIG` |
| 772 | 0 | declaration | function | `matchesParam` |
| 793 | 0 | declaration | function | `hasComplexColonValue` |
| 805 | 0 | declaration | function | `formatDirectoryList` |
| 820 | 0 | declaration | function | `expandTilde` |
| 840 | 0 | declaration | export function | `isDangerousRemovalRawPath` |
| 848 | 0 | declaration | export function | `dangerousRemovalDeny` |
| 863 | 0 | declaration | function | `isPathAllowed` |
| 984 | 0 | declaration | function | `checkDenyRuleForGuessedPath` |
| 1013 | 0 | declaration | function | `validatePath` |
| 1266 | 0 | declaration | function | `getGlobBaseDirectory` |
| 1294 | 0 | constant/internal value | constant | `SAFE_PATH_ELEMENT_TYPES` |
| 1304 | 0 | declaration | function | `extractPathsFromCommand` |
| 1334 | 1 | declaration | function | `checkArgElementType` |
| 1528 | 0 | declaration | export function | `checkPathConstraints` |
| 1569 | 0 | declaration | function | `checkPathConstraintsForStatement` |

### `tools/PowerShellTool/powershellPermissions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 1 | type/type-alias | type | `ShellPermissionRule` |
| 31 | 1 | type/type-alias | type | `ParsedCommandElement` |
| 32 | 1 | type/type-alias | type | `ParsedPowerShellCommand` |
| 62 | 0 | constant/internal value | constant | `PS_ASSIGN_PREFIX_RE` |
| 70 | 0 | constant/internal value | constant | `GIT_SAFETY_WRITE_CMDLETS` |
| 96 | 0 | constant/internal value | constant | `GIT_SAFETY_ARCHIVE_EXTRACTORS` |
| 118 | 0 | declaration | async function | `extractCommandName` |
| 132 | 0 | declaration | export function | `powershellPermissionRule` |
| 150 | 0 | declaration | function | `suggestionForExactCommand` |
| 160 | 0 | type/type-alias | type | `PowerShellInput` |
| 170 | 0 | declaration | function | `filterRulesByContentsMatchingInput` |
| 178 | 1 | declaration | function | `strEquals` |
| 181 | 1 | declaration | function | `strStartsWith` |
| 189 | 1 | declaration | function | `stripModulePrefixForRule` |
| 223 | 2 | declaration | function | `matchesCommand` |
| 338 | 0 | declaration | function | `matchingRulesForInput` |
| 385 | 0 | declaration | export function | `powershellToolCheckExactMatchPermission` |
| 435 | 0 | declaration | export function | `powershellToolCheckPermission` |
| 519 | 0 | type/type-alias | type | `SubCommandInfo` |
| 539 | 0 | declaration | async function | `getSubCommandsForPermissionCheck` |
| 639 | 0 | declaration | export async function | `powershellToolHasPermission` |
| 985 | 1 | declaration | function | `extractProviderPathFromArg` |
| 1003 | 1 | declaration | function | `providerOrUncDecisionForArg` |

### `tools/PowerShellTool/powershellSecurity.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | type/type-alias | type | `PowerShellSecurityResult` |
| 35 | 0 | constant/internal value | constant | `POWERSHELL_EXECUTABLES` |
| 46 | 0 | declaration | function | `isPowerShellExecutable` |
| 67 | 0 | constant/internal value | constant | `PS_ALT_PARAM_PREFIXES` |
| 83 | 0 | declaration | function | `psExeHasParamAbbreviation` |
| 106 | 0 | declaration | function | `checkInvokeExpression` |
| 143 | 0 | declaration | function | `checkDynamicCommandName` |
| 166 | 0 | declaration | function | `checkEncodedCommand` |
| 192 | 0 | declaration | function | `checkPwshCommandOrFile` |
| 216 | 0 | constant/internal value | constant | `DOWNLOADER_NAMES` |
| 225 | 0 | declaration | function | `isDownloader` |
| 229 | 0 | declaration | function | `isIex` |
| 234 | 0 | declaration | function | `checkDownloadCradles` |
| 276 | 0 | declaration | function | `checkDownloadUtilities` |
| 321 | 0 | declaration | function | `checkAddType` |
| 343 | 0 | declaration | function | `checkComObject` |
| 452 | 0 | declaration | function | `checkDangerousFilePathExecution` |
| 499 | 0 | declaration | function | `checkForEachMemberName` |
| 550 | 0 | declaration | function | `checkStartProcess` |
| 639 | 0 | constant/internal value | constant | `SAFE_SCRIPT_BLOCK_CMDLETS` |
| 663 | 0 | declaration | function | `checkScriptBlockInjection` |
| 714 | 0 | declaration | function | `checkSubExpressions` |
| 731 | 0 | declaration | function | `checkExpandableStrings` |
| 746 | 0 | declaration | function | `checkSplatting` |
| 761 | 0 | declaration | function | `checkStopParsing` |
| 776 | 0 | declaration | function | `checkMemberInvocations` |
| 801 | 0 | declaration | function | `checkTypeLiterals` |
| 822 | 0 | declaration | function | `checkInvokeItem` |
| 844 | 0 | constant/internal value | constant | `SCHEDULED_TASK_CMDLETS` |
| 851 | 0 | declaration | function | `checkScheduledTask` |
| 888 | 0 | constant/internal value | constant | `ENV_WRITE_CMDLETS` |
| 908 | 0 | declaration | function | `checkEnvVarManipulation` |
| 946 | 0 | declaration | function | `checkModuleLoading` |
| 971 | 0 | constant/internal value | constant | `RUNTIME_STATE_CMDLETS` |
| 982 | 0 | declaration | function | `checkRuntimeStateManipulation` |
| 1010 | 0 | constant/internal value | constant | `WMI_SPAWN_CMDLETS` |
| 1016 | 0 | declaration | function | `checkWmiProcessSpawn` |
| 1042 | 0 | declaration | export function | `powershellCommandIsSafe` |

### `tools/PowerShellTool/PowerShellTool.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 48 | 0 | constant/internal value | constant | `EOL` |
| 54 | 0 | constant/internal value | constant | `PS_SEARCH_COMMANDS` |
| 67 | 0 | constant/internal value | constant | `PS_READ_COMMANDS` |
| 93 | 0 | constant/internal value | constant | `PS_SEMANTIC_NEUTRAL_COMMANDS` |
| 101 | 0 | declaration | function | `isSearchOrReadPowerShellCommand` |
| 159 | 0 | constant/internal value | constant | `PROGRESS_THRESHOLD_MS` |
| 160 | 0 | constant/internal value | constant | `PROGRESS_INTERVAL_MS` |
| 162 | 0 | constant/internal value | constant | `ASSISTANT_BLOCKING_BUDGET_MS` |
| 167 | 0 | constant/internal value | constant | `DISALLOWED_AUTO_BACKGROUND_COMMANDS` |
| 176 | 0 | declaration | function | `isAutobackgroundingAllowed` |
| 189 | 0 | declaration | export function | `detectBlockedSleepPattern` |
| 219 | 0 | constant/internal value | constant | `WINDOWS_SANDBOX_POLICY_REFUSAL` |
| 220 | 0 | declaration | function | `isWindowsSandboxPolicyViolation` |
| 225 | 0 | constant/internal value | constant | `isBackgroundTasksDisabled` |
| 228 | 0 | constant/internal value | constant | `fullInputSchema` |
| 237 | 0 | constant/internal value | constant | `inputSchema` |
| 240 | 0 | type/type-alias | type | `InputSchema` |
| 244 | 0 | type/type-alias | export type | `PowerShellToolInput` |
| 245 | 0 | constant/internal value | constant | `outputSchema` |
| 257 | 0 | type/type-alias | type | `OutputSchema` |
| 258 | 0 | type/type-alias | export type | `Out` |
| 260 | 0 | re-export | type re-export | `PowerShellProgress` |
| 261 | 0 | constant/internal value | constant | `COMMON_BACKGROUND_COMMANDS` |
| 262 | 0 | declaration | function | `getCommandTypeForLogging` |
| 272 | 0 | constant/exported value | export constant | `PowerShellTool` |
| 282 | 1 | nested feature | method/function body | `prompt` |
| 285 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 288 | 1 | nested feature | method/function body | `isSearchOrReadCommand` |
| 300 | 1 | nested feature | method/function body | `isReadOnly` |
| 317 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 320 | 1 | method/accessor | get accessor | `inputSchema` |
| 323 | 1 | method/accessor | get accessor | `outputSchema` |
| 326 | 1 | nested feature | method/function body | `userFacingName` |
| 329 | 1 | nested feature | method/function body | `getToolUseSummary` |
| 342 | 1 | nested feature | method/function body | `getActivityDescription` |
| 349 | 1 | nested feature | method/function body | `isEnabled` |
| 352 | 1 | nested feature | method/function body | `validateInput` |
| 375 | 1 | nested feature | method/function body | `checkPermissions` |
| 437 | 1 | nested feature | method/function body | `call` |
| 548 | 3 | function-valued constant | function constant | `processedStdout` |
| 659 | 1 | nested feature | method/function body | `isResultTruncated` |
| 675 | 1 | nested feature | object function property | `setAppState` |
| 711 | 1 | declaration | function | `createProgressSignal` |
| 733 | 3 | nested feature | method/function body | `onProgress` |
| 766 | 1 | declaration | async function | `spawnBackgroundTask` |
| 775 | 3 | nested feature | object function property | `getAppState` |
| 784 | 1 | declaration | function | `startBackgrounding` |
| 834 | 2 | nested feature | method/function body | `setTimeout` |

### `tools/PowerShellTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `PowerShellEdition` |
| 18 | 0 | declaration | export function | `getDefaultTimeoutMs` |
| 22 | 0 | declaration | export function | `getMaxTimeoutMs` |
| 26 | 0 | declaration | function | `getBackgroundUsageNote` |
| 33 | 0 | declaration | function | `getSleepGuidance` |
| 51 | 0 | declaration | function | `getEditionSection` |
| 73 | 0 | declaration | export async function | `getPrompt` |

### `tools/PowerShellTool/readOnlyValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | type | `ParsedStatement` |
| 32 | 0 | constant/internal value | constant | `DOTNET_READ_ONLY_FLAGS` |
| 39 | 0 | type/type-alias | type | `CommandConfig` |
| 76 | 0 | declaration | export function | `argLeaksValue` |
| 80 | 1 | function-valued constant | function constant | `argTypes` |
| 129 | 2 | constant/exported value | export constant | `CMDLET_ALLOWLIST` |
| 984 | 2 | declaration | export function | `resolveToCanonical` |
| 1017 | 2 | declaration | export function | `isCwdChangingCmdlet` |
| 1038 | 2 | declaration | export function | `isSafeOutputCommand` |
| 1052 | 2 | declaration | export function | `isAllowlistedPipelineTail` |
| 1072 | 2 | declaration | export function | `isProvablySafeStatement` |
| 1088 | 2 | declaration | function | `lookupAllowlist` |
| 1112 | 2 | declaration | export function | `hasSyncSecurityConcerns` |
| 1168 | 1 | declaration | export function | `isReadOnlyCommand` |
| 1310 | 1 | declaration | export function | `isAllowlistedCommand` |
| 1522 | 3 | declaration | function | `isExternalCommandSafe` |
| 1584 | 3 | declaration | function | `isGitSafe` |
| 1703 | 3 | declaration | function | `isGhSafe` |
| 1759 | 3 | declaration | function | `isDockerSafe` |
| 1809 | 3 | declaration | function | `isDotnetSafe` |

### `tools/PowerShellTool/toolName.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/exported value | export constant | `POWERSHELL_TOOL_NAME` |

### `tools/PowerShellTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `MAX_COMMAND_DISPLAY_LINES` |
| 18 | 0 | constant/internal value | constant | `MAX_COMMAND_DISPLAY_CHARS` |
| 19 | 0 | declaration | export function | `renderToolUseMessage` |
| 50 | 0 | declaration | export function | `renderToolUseProgressMessage` |
| 73 | 0 | declaration | export function | `renderToolUseQueuedMessage` |
| 78 | 0 | declaration | export function | `renderToolResultMessage` |
| 120 | 0 | declaration | export function | `renderToolUseErrorMessage` |

### `tools/ReadMcpResourceTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 10 | 0 | constant/exported value | export constant | `PROMPT` |

### `tools/ReadMcpResourceTool/ReadMcpResourceTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `ReadResourceResult` |
| 22 | 0 | constant/exported value | export constant | `inputSchema` |
| 28 | 0 | type/type-alias | type | `InputSchema` |
| 30 | 0 | constant/exported value | export constant | `outputSchema` |
| 45 | 0 | type/type-alias | type | `OutputSchema` |
| 47 | 0 | type/type-alias | export type | `Output` |
| 49 | 0 | constant/exported value | export constant | `ReadMcpResourceTool` |
| 50 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 53 | 1 | nested feature | method/function body | `isReadOnly` |
| 56 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 63 | 1 | nested feature | method/function body | `description` |
| 66 | 1 | nested feature | method/function body | `prompt` |
| 69 | 1 | method/accessor | get accessor | `inputSchema` |
| 72 | 1 | method/accessor | get accessor | `outputSchema` |
| 95 | 2 | function-valued constant | function constant | `result` |
| 148 | 1 | nested feature | method/function body | `isResultTruncated` |
| 151 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/ReadMcpResourceTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `renderToolUseMessage` |
| 16 | 0 | declaration | export function | `userFacingName` |
| 19 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/registry/baseTools.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 47 | 0 | constant/exported value | export constant | `REPLTool` |
| 51 | 0 | constant/internal value | constant | `SuggestBackgroundPRTool` |
| 56 | 0 | constant/internal value | constant | `SleepTool` |
| 60 | 0 | constant/internal value | constant | `cronTools` |
| 67 | 0 | constant/internal value | constant | `RemoteTriggerTool` |
| 70 | 0 | constant/internal value | constant | `MonitorTool` |
| 73 | 0 | constant/internal value | constant | `SendUserFileTool` |
| 76 | 0 | constant/internal value | constant | `PushNotificationTool` |
| 81 | 0 | constant/internal value | constant | `SubscribePRTool` |
| 88 | 0 | function-valued constant | export function constant | `getTeamCreateTool` |
| 91 | 0 | function-valued constant | export function constant | `getTeamDeleteTool` |
| 94 | 0 | function-valued constant | export function constant | `getSendMessageTool` |
| 101 | 0 | constant/internal value | constant | `VerifyPlanExecutionTool` |
| 110 | 0 | constant/internal value | constant | `OverflowTestTool` |
| 113 | 0 | constant/internal value | constant | `CtxInspectTool` |
| 116 | 0 | constant/internal value | constant | `TerminalCaptureTool` |
| 120 | 0 | constant/internal value | constant | `WebBrowserTool` |
| 123 | 0 | constant/exported value | export constant | `coordinatorModeModule` |
| 126 | 0 | constant/internal value | constant | `SnipTool` |
| 129 | 0 | constant/internal value | constant | `ListPeersTool` |
| 132 | 0 | constant/internal value | constant | `WorkflowTool` |
| 141 | 0 | function-valued constant | function constant | `getPowerShellTool` |
| 166 | 0 | constant/exported value | export constant | `TOOL_PRESETS` |
| 168 | 0 | type/type-alias | export type | `ToolPreset` |
| 170 | 0 | declaration | export function | `parseToolPreset` |
| 184 | 0 | declaration | export function | `getToolsForDefaultPreset` |
| 198 | 0 | declaration | export function | `getAllBaseTools` |

### `tools/registry/filtering.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `filterToolsByDenyRules` |

### `tools/registry/runtimeTools.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | function-valued constant | export function constant | `getTools` |

### `tools/registry/toolPool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export function | `assembleToolPool` |
| 40 | 1 | function-valued constant | function constant | `byName` |
| 61 | 0 | declaration | export function | `getMergedTools` |

### `tools/RemoteTriggerTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `REMOTE_TRIGGER_TOOL_NAME` |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 6 | 0 | constant/exported value | export constant | `PROMPT` |

### `tools/RemoteTriggerTool/RemoteTriggerTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `inputSchema` |
| 32 | 0 | type/type-alias | type | `InputSchema` |
| 33 | 0 | type/type-alias | export type | `Input` |
| 35 | 0 | constant/internal value | constant | `outputSchema` |
| 41 | 0 | type/type-alias | type | `OutputSchema` |
| 42 | 0 | type/type-alias | export type | `Output` |
| 44 | 0 | constant/internal value | constant | `TRIGGERS_BETA` |
| 46 | 0 | constant/exported value | export constant | `RemoteTriggerTool` |
| 51 | 1 | method/accessor | get accessor | `inputSchema` |
| 54 | 1 | method/accessor | get accessor | `outputSchema` |
| 57 | 1 | nested feature | method/function body | `isEnabled` |
| 63 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 66 | 1 | nested feature | method/function body | `isReadOnly` |
| 69 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 72 | 1 | nested feature | method/function body | `description` |
| 75 | 1 | nested feature | method/function body | `prompt` |
| 78 | 1 | nested feature | method/function body | `call` |
| 142 | 3 | nested feature | object function property | `validateStatus` |
| 152 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/RemoteTriggerTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `renderToolUseMessage` |
| 9 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/REPLTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/exported value | export constant | `REPL_TOOL_NAME` |
| 23 | 0 | declaration | export function | `isReplModeEnabled` |
| 37 | 0 | constant/exported value | export constant | `REPL_ONLY_TOOLS` |

### `tools/REPLTool/primitiveTools.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 0 | declaration | export function | `getReplPrimitiveTools` |

### `tools/ScheduleCronTool/CronCreateTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/internal value | constant | `MAX_JOBS` |
| 27 | 0 | constant/internal value | constant | `inputSchema` |
| 43 | 0 | type/type-alias | type | `InputSchema` |
| 45 | 0 | constant/internal value | constant | `outputSchema` |
| 53 | 0 | type/type-alias | type | `OutputSchema` |
| 54 | 0 | type/type-alias | export type | `CreateOutput` |
| 56 | 0 | constant/exported value | export constant | `CronCreateTool` |
| 61 | 1 | method/accessor | get accessor | `inputSchema` |
| 64 | 1 | method/accessor | get accessor | `outputSchema` |
| 67 | 1 | nested feature | method/function body | `isEnabled` |
| 70 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 73 | 1 | nested feature | method/function body | `description` |
| 76 | 1 | nested feature | method/function body | `prompt` |
| 79 | 1 | nested feature | method/function body | `getPath` |
| 82 | 1 | nested feature | method/function body | `validateInput` |
| 143 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/ScheduleCronTool/CronDeleteTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | constant/internal value | constant | `inputSchema` |
| 25 | 0 | type/type-alias | type | `InputSchema` |
| 27 | 0 | constant/internal value | constant | `outputSchema` |
| 32 | 0 | type/type-alias | type | `OutputSchema` |
| 33 | 0 | type/type-alias | export type | `DeleteOutput` |
| 35 | 0 | constant/exported value | export constant | `CronDeleteTool` |
| 40 | 1 | method/accessor | get accessor | `inputSchema` |
| 43 | 1 | method/accessor | get accessor | `outputSchema` |
| 46 | 1 | nested feature | method/function body | `isEnabled` |
| 49 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 52 | 1 | nested feature | method/function body | `description` |
| 55 | 1 | nested feature | method/function body | `prompt` |
| 58 | 1 | nested feature | method/function body | `getPath` |
| 61 | 1 | nested feature | method/function body | `validateInput` |
| 86 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/ScheduleCronTool/CronListTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `inputSchema` |
| 18 | 0 | type/type-alias | type | `InputSchema` |
| 20 | 0 | constant/internal value | constant | `outputSchema` |
| 34 | 0 | type/type-alias | type | `OutputSchema` |
| 35 | 0 | type/type-alias | export type | `ListOutput` |
| 37 | 0 | constant/exported value | export constant | `CronListTool` |
| 42 | 1 | method/accessor | get accessor | `inputSchema` |
| 45 | 1 | method/accessor | get accessor | `outputSchema` |
| 48 | 1 | nested feature | method/function body | `isEnabled` |
| 51 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 54 | 1 | nested feature | method/function body | `isReadOnly` |
| 57 | 1 | nested feature | method/function body | `description` |
| 60 | 1 | nested feature | method/function body | `prompt` |
| 63 | 1 | nested feature | method/function body | `call` |
| 80 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/ScheduleCronTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `KAIROS_CRON_REFRESH_MS` |
| 8 | 0 | constant/exported value | export constant | `DEFAULT_MAX_AGE_DAYS` |
| 36 | 0 | declaration | export function | `isKairosCronEnabled` |
| 56 | 0 | declaration | export function | `isDurableCronEnabled` |
| 64 | 0 | constant/exported value | export constant | `CRON_CREATE_TOOL_NAME` |
| 65 | 0 | constant/exported value | export constant | `CRON_DELETE_TOOL_NAME` |
| 66 | 0 | constant/exported value | export constant | `CRON_LIST_TOOL_NAME` |
| 68 | 0 | declaration | export function | `buildCronCreateDescription` |
| 74 | 0 | declaration | export function | `buildCronCreatePrompt` |
| 123 | 0 | constant/exported value | export constant | `CRON_DELETE_DESCRIPTION` |
| 124 | 0 | declaration | export function | `buildCronDeletePrompt` |
| 130 | 0 | constant/exported value | export constant | `CRON_LIST_DESCRIPTION` |
| 131 | 0 | declaration | export function | `buildCronListPrompt` |

### `tools/ScheduleCronTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | export function | `renderCreateToolUseMessage` |
| 17 | 0 | declaration | export function | `renderCreateResultMessage` |
| 28 | 0 | declaration | export function | `renderDeleteToolUseMessage` |
| 33 | 0 | declaration | export function | `renderDeleteResultMessage` |
| 43 | 0 | declaration | export function | `renderListToolUseMessage` |
| 46 | 0 | declaration | export function | `renderListResultMessage` |

### `tools/SendMessageTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `SEND_MESSAGE_TOOL_NAME` |

### `tools/SendMessageTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 5 | 0 | declaration | export function | `getPrompt` |

### `tools/SendMessageTool/SendMessageTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 46 | 0 | constant/internal value | constant | `StructuredMessage` |
| 67 | 0 | constant/internal value | constant | `inputSchema` |
| 88 | 0 | type/type-alias | type | `InputSchema` |
| 90 | 0 | type/type-alias | export type | `Input` |
| 92 | 0 | type/type-alias | export type | `MessageRouting` |
| 101 | 0 | type/type-alias | export type | `MessageOutput` |
| 107 | 0 | type/type-alias | export type | `BroadcastOutput` |
| 114 | 0 | type/type-alias | export type | `RequestOutput` |
| 121 | 0 | type/type-alias | export type | `ResponseOutput` |
| 127 | 0 | type/type-alias | export type | `SendMessageToolOutput` |
| 133 | 0 | declaration | function | `findTeammateColor` |
| 149 | 0 | declaration | async function | `handleMessage` |
| 191 | 0 | declaration | async function | `handleBroadcast` |
| 268 | 0 | declaration | async function | `handleShutdownRequest` |
| 305 | 0 | declaration | async function | `handleShutdownApproval` |
| 387 | 2 | nested feature | method/function body | `setImmediate` |
| 401 | 0 | declaration | async function | `handleShutdownRejection` |
| 434 | 0 | declaration | async function | `handlePlanApproval` |
| 478 | 0 | declaration | async function | `handlePlanRejection` |
| 520 | 0 | constant/exported value | export constant | `SendMessageTool` |
| 526 | 1 | nested feature | method/function body | `userFacingName` |
| 530 | 1 | method/accessor | get accessor | `inputSchema` |
| 535 | 1 | nested feature | method/function body | `isEnabled` |
| 539 | 1 | nested feature | method/function body | `isReadOnly` |
| 543 | 1 | nested feature | method/function body | `backfillObservableInput` |
| 571 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 585 | 1 | nested feature | method/function body | `checkPermissions` |
| 604 | 1 | nested feature | method/function body | `validateInput` |
| 720 | 1 | nested feature | method/function body | `description` |
| 724 | 1 | nested feature | method/function body | `prompt` |
| 728 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |
| 741 | 1 | nested feature | method/function body | `call` |

### `tools/SendMessageTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `renderToolUseMessage` |
| 15 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/shared/gitOperationTracking.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 23 | 0 | declaration | function | `gitCmdRe` |
| 29 | 0 | constant/internal value | constant | `GIT_COMMIT_RE` |
| 30 | 0 | constant/internal value | constant | `GIT_PUSH_RE` |
| 31 | 0 | constant/internal value | constant | `GIT_CHERRY_PICK_RE` |
| 32 | 0 | constant/internal value | constant | `GIT_MERGE_RE` |
| 33 | 0 | constant/internal value | constant | `GIT_REBASE_RE` |
| 35 | 0 | type/type-alias | export type | `CommitKind` |
| 36 | 0 | type/type-alias | export type | `BranchAction` |
| 37 | 0 | type/type-alias | export type | `PrAction` |
| 45 | 0 | constant/internal value | constant | `GH_PR_ACTIONS` |
| 58 | 0 | declaration | function | `parsePrUrl` |
| 73 | 0 | declaration | function | `findPrInStdout` |
| 79 | 0 | declaration | export function | `parseGitCommitId` |
| 93 | 0 | declaration | function | `parseGitPushBranch` |
| 104 | 0 | declaration | function | `parsePrNumberFromText` |
| 113 | 0 | declaration | function | `parseRefFromCommand` |
| 135 | 0 | declaration | export function | `detectGitOperation` |
| 189 | 0 | declaration | export function | `trackGitOperations` |

### `tools/shared/spawnMultiAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 49 | 1 | type/type-alias | type | `InProcessSpawnConfig` |
| 72 | 0 | declaration | function | `getDefaultTeammateModel` |
| 93 | 0 | declaration | export function | `resolveTeammateModel` |
| 107 | 0 | type/type-alias | export type | `SpawnOutput` |
| 122 | 0 | type/type-alias | export type | `SpawnTeammateConfig` |
| 139 | 0 | type/type-alias | type | `SpawnInput` |
| 159 | 0 | declaration | async function | `hasSession` |
| 171 | 0 | declaration | async function | `ensureSession` |
| 193 | 0 | declaration | function | `getTeammateCommand` |
| 208 | 0 | declaration | function | `buildInheritedCliFlags` |
| 267 | 0 | declaration | export async function | `generateUniqueTeammateName` |
| 305 | 0 | declaration | async function | `handleSpawnSplitPane` |
| 545 | 0 | declaration | async function | `handleSpawnSeparateWindow` |
| 760 | 0 | declaration | function | `registerOutOfProcessTeammateTask` |
| 840 | 0 | declaration | async function | `handleSpawnInProcess` |
| 1040 | 0 | declaration | async function | `handleSpawn` |
| 1088 | 0 | declaration | export async function | `spawnTeammate` |

### `tools/SkillTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `SKILL_TOOL_NAME` |

### `tools/SkillTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 21 | 0 | constant/exported value | export constant | `SKILL_BUDGET_CONTEXT_PERCENT` |
| 22 | 0 | constant/exported value | export constant | `CHARS_PER_TOKEN` |
| 23 | 0 | constant/exported value | export constant | `DEFAULT_CHAR_BUDGET` |
| 29 | 0 | constant/exported value | export constant | `MAX_LISTING_DESC_CHARS` |
| 31 | 0 | declaration | export function | `getCharBudget` |
| 43 | 0 | declaration | function | `getCommandDescription` |
| 52 | 0 | declaration | function | `formatCommandDescription` |
| 68 | 0 | constant/internal value | constant | `MIN_DESC_LENGTH` |
| 70 | 0 | declaration | export function | `formatCommandsWithinBudget` |
| 173 | 0 | function-valued constant | export async function constant | `getPrompt` |
| 198 | 0 | declaration | export async function | `getSkillToolInfo` |
| 213 | 0 | declaration | export function | `getLimitedSkillToolCommands` |
| 217 | 0 | declaration | export function | `clearPromptCache` |
| 221 | 0 | declaration | export async function | `getSkillInfo` |

### `tools/SkillTool/SkillTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `PromptCommand` |
| 45 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 46 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 81 | 0 | declaration | async function | `getAllCommands` |
| 97 | 0 | re-export | type re-export | `Progress` |
| 108 | 0 | constant/internal value | constant | `remoteSkillModules` |
| 122 | 0 | declaration | async function | `executeForkedSkill` |
| 291 | 0 | constant/exported value | export constant | `inputSchema` |
| 299 | 0 | type/type-alias | type | `InputSchema` |
| 301 | 0 | constant/exported value | export constant | `outputSchema` |
| 327 | 0 | type/type-alias | type | `OutputSchema` |
| 329 | 0 | type/type-alias | export type | `Output` |
| 331 | 0 | constant/exported value | export constant | `SkillTool` |
| 335 | 1 | method/accessor | get accessor | `inputSchema` |
| 338 | 1 | method/accessor | get accessor | `outputSchema` |
| 342 | 1 | nested feature | object function property | `description` |
| 344 | 1 | nested feature | object function property | `prompt` |
| 352 | 1 | nested feature | object function property | `toAutoClassifierInput` |
| 451 | 2 | function-valued constant | function constant | `ruleMatches` |
| 775 | 3 | nested feature | method/function body | `contextModifier` |
| 784 | 6 | nested feature | method/function body | `getAppState` |
| 828 | 6 | nested feature | method/function body | `getAppState` |
| 875 | 0 | constant/internal value | constant | `SAFE_SKILL_PROPERTIES` |
| 910 | 0 | declaration | function | `skillHasOnlySafeProperties` |
| 916 | 2 | function-valued constant | function constant | `value` |
| 935 | 0 | declaration | function | `isOfficialMarketplaceSkill` |
| 949 | 0 | declaration | function | `extractUrlScheme` |
| 969 | 0 | declaration | async function | `executeRemoteSkill` |

### `tools/SkillTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | type/type-alias | type | `Input` |
| 18 | 0 | constant/internal value | constant | `MAX_PROGRESS_MESSAGES_TO_SHOW` |
| 19 | 0 | constant/internal value | constant | `INITIALIZING_TEXT` |
| 20 | 0 | declaration | export function | `renderToolResultMessage` |
| 47 | 0 | declaration | export function | `renderToolUseMessage` |
| 62 | 0 | declaration | export function | `renderToolUseProgressMessage` |
| 94 | 0 | declaration | export function | `renderToolUseRejectedMessage` |
| 111 | 0 | declaration | export function | `renderToolUseErrorMessage` |

### `tools/SleepTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `SLEEP_TOOL_NAME` |
| 5 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 7 | 0 | constant/exported value | export constant | `SLEEP_TOOL_PROMPT` |

### `tools/SyntheticOutputTool/SyntheticOutputTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/internal value | constant | `inputSchema` |
| 12 | 0 | type/type-alias | type | `InputSchema` |
| 14 | 0 | constant/internal value | constant | `outputSchema` |
| 17 | 0 | type/type-alias | type | `OutputSchema` |
| 18 | 0 | type/type-alias | export type | `Output` |
| 20 | 0 | constant/exported value | export constant | `SYNTHETIC_OUTPUT_TOOL_NAME` |
| 22 | 0 | declaration | export function | `isSyntheticOutputToolEnabled` |
| 28 | 0 | constant/exported value | export constant | `SyntheticOutputTool` |
| 30 | 1 | nested feature | method/function body | `isEnabled` |
| 35 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 38 | 1 | nested feature | method/function body | `isReadOnly` |
| 41 | 1 | nested feature | method/function body | `isOpenWorld` |
| 47 | 1 | nested feature | method/function body | `description` |
| 50 | 1 | nested feature | method/function body | `prompt` |
| 53 | 1 | method/accessor | get accessor | `inputSchema` |
| 56 | 1 | method/accessor | get accessor | `outputSchema` |
| 59 | 1 | nested feature | method/function body | `call` |
| 66 | 1 | nested feature | method/function body | `checkPermissions` |
| 74 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 82 | 1 | nested feature | method/function body | `renderToolUseRejectedMessage` |
| 85 | 1 | nested feature | method/function body | `renderToolUseErrorMessage` |
| 88 | 1 | nested feature | method/function body | `renderToolUseProgressMessage` |
| 91 | 1 | nested feature | method/function body | `renderToolResultMessage` |
| 94 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |
| 103 | 0 | type/type-alias | type | `CreateResult` |
| 109 | 0 | constant/internal value | constant | `toolCache` |
| 116 | 0 | declaration | export function | `createSyntheticOutputTool` |
| 127 | 0 | declaration | function | `buildSyntheticOutputTool` |
| 142 | 4 | nested feature | method/function body | `call` |

### `tools/TaskCreateTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TASK_CREATE_TOOL_NAME` |

### `tools/TaskCreateTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 5 | 0 | declaration | export function | `getPrompt` |

### `tools/TaskCreateTool/TaskCreateTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `inputSchema` |
| 34 | 0 | type/type-alias | type | `InputSchema` |
| 36 | 0 | constant/internal value | constant | `outputSchema` |
| 44 | 0 | type/type-alias | type | `OutputSchema` |
| 46 | 0 | type/type-alias | export type | `Output` |
| 48 | 0 | constant/exported value | export constant | `TaskCreateTool` |
| 52 | 1 | nested feature | method/function body | `description` |
| 55 | 1 | nested feature | method/function body | `prompt` |
| 58 | 1 | method/accessor | get accessor | `inputSchema` |
| 61 | 1 | method/accessor | get accessor | `outputSchema` |
| 64 | 1 | nested feature | method/function body | `userFacingName` |
| 68 | 1 | nested feature | method/function body | `isEnabled` |
| 71 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 74 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 77 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 130 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/TaskGetTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TASK_GET_TOOL_NAME` |

### `tools/TaskGetTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 3 | 0 | constant/exported value | export constant | `PROMPT` |

### `tools/TaskGetTool/TaskGetTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/internal value | constant | `inputSchema` |
| 18 | 0 | type/type-alias | type | `InputSchema` |
| 20 | 0 | constant/internal value | constant | `outputSchema` |
| 34 | 0 | type/type-alias | type | `OutputSchema` |
| 36 | 0 | type/type-alias | export type | `Output` |
| 38 | 0 | constant/exported value | export constant | `TaskGetTool` |
| 42 | 1 | nested feature | method/function body | `description` |
| 45 | 1 | nested feature | method/function body | `prompt` |
| 48 | 1 | method/accessor | get accessor | `inputSchema` |
| 51 | 1 | method/accessor | get accessor | `outputSchema` |
| 54 | 1 | nested feature | method/function body | `userFacingName` |
| 58 | 1 | nested feature | method/function body | `isEnabled` |
| 61 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 64 | 1 | nested feature | method/function body | `isReadOnly` |
| 67 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 70 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 99 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/TaskListTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TASK_LIST_TOOL_NAME` |

### `tools/TaskListTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 5 | 0 | declaration | export function | `getPrompt` |

### `tools/TaskListTool/TaskListTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/internal value | constant | `inputSchema` |
| 14 | 0 | type/type-alias | type | `InputSchema` |
| 16 | 0 | constant/internal value | constant | `outputSchema` |
| 29 | 0 | type/type-alias | type | `OutputSchema` |
| 31 | 0 | type/type-alias | export type | `Output` |
| 33 | 0 | constant/exported value | export constant | `TaskListTool` |
| 37 | 1 | nested feature | method/function body | `description` |
| 40 | 1 | nested feature | method/function body | `prompt` |
| 43 | 1 | method/accessor | get accessor | `inputSchema` |
| 46 | 1 | method/accessor | get accessor | `outputSchema` |
| 49 | 1 | nested feature | method/function body | `userFacingName` |
| 53 | 1 | nested feature | method/function body | `isEnabled` |
| 56 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 59 | 1 | nested feature | method/function body | `isReadOnly` |
| 62 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 65 | 1 | nested feature | method/function body | `call` |
| 68 | 2 | function-valued constant | function constant | `allTasks` |
| 91 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/TaskOutputTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TASK_OUTPUT_TOOL_NAME` |

### `tools/TaskOutputTool/TaskOutputTool.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | constant/internal value | constant | `inputSchema` |
| 35 | 0 | type/type-alias | type | `InputSchema` |
| 36 | 0 | type/type-alias | type | `TaskOutputToolInput` |
| 39 | 0 | type/type-alias | type | `TaskOutput` |
| 51 | 0 | type/type-alias | type | `TaskOutputToolOutput` |
| 57 | 0 | re-export | type re-export | `Progress` |
| 60 | 0 | declaration | async function | `getTaskOutputData` |
| 118 | 0 | declaration | async function | `waitForTaskCompletion` |
| 144 | 0 | constant/exported value | export constant | `TaskOutputTool` |
| 151 | 1 | nested feature | method/function body | `userFacingName` |
| 154 | 1 | method/accessor | get accessor | `inputSchema` |
| 157 | 1 | nested feature | method/function body | `description` |
| 160 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 163 | 1 | nested feature | method/function body | `isEnabled` |
| 166 | 1 | nested feature | method/function body | `isReadOnly` |
| 169 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 172 | 1 | nested feature | method/function body | `prompt` |
| 208 | 1 | nested feature | method/function body | `call` |
| 283 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |
| 309 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 318 | 1 | nested feature | method/function body | `renderToolUseTag` |
| 324 | 1 | nested feature | method/function body | `renderToolUseProgressMessage` |
| 344 | 1 | nested feature | method/function body | `renderToolUseRejectedMessage` |
| 353 | 0 | declaration | function | `TaskOutputResultDisplay` |
| 583 | 0 | default export | export default | `default` |

### `tools/TaskStopTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TASK_STOP_TOOL_NAME` |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |

### `tools/TaskStopTool/TaskStopTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `inputSchema` |
| 20 | 0 | type/type-alias | type | `InputSchema` |
| 22 | 0 | constant/internal value | constant | `outputSchema` |
| 35 | 0 | type/type-alias | type | `OutputSchema` |
| 37 | 0 | type/type-alias | export type | `Output` |
| 39 | 0 | constant/exported value | export constant | `TaskStopTool` |
| 46 | 1 | nested feature | object function property | `userFacingName` |
| 47 | 1 | method/accessor | get accessor | `inputSchema` |
| 50 | 1 | method/accessor | get accessor | `outputSchema` |
| 54 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 57 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 92 | 1 | nested feature | method/function body | `description` |
| 95 | 1 | nested feature | method/function body | `prompt` |
| 98 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/TaskStopTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `renderToolUseMessage` |
| 10 | 0 | constant/internal value | constant | `MAX_COMMAND_DISPLAY_LINES` |
| 11 | 0 | constant/internal value | constant | `MAX_COMMAND_DISPLAY_CHARS` |
| 12 | 0 | declaration | function | `truncateCommand` |
| 23 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/TaskUpdateTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TASK_UPDATE_TOOL_NAME` |

### `tools/TaskUpdateTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 3 | 0 | constant/exported value | export constant | `PROMPT` |

### `tools/TaskUpdateTool/TaskUpdateTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `TaskStatus` |
| 33 | 0 | constant/internal value | constant | `inputSchema` |
| 67 | 0 | type/type-alias | type | `InputSchema` |
| 69 | 0 | constant/internal value | constant | `outputSchema` |
| 84 | 0 | type/type-alias | type | `OutputSchema` |
| 86 | 0 | type/type-alias | export type | `Output` |
| 88 | 0 | constant/exported value | export constant | `TaskUpdateTool` |
| 92 | 1 | nested feature | method/function body | `description` |
| 95 | 1 | nested feature | method/function body | `prompt` |
| 98 | 1 | method/accessor | get accessor | `inputSchema` |
| 101 | 1 | method/accessor | get accessor | `outputSchema` |
| 104 | 1 | nested feature | method/function body | `userFacingName` |
| 108 | 1 | nested feature | method/function body | `isEnabled` |
| 111 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 114 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 120 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 364 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/TeamCreateTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TEAM_CREATE_TOOL_NAME` |

### `tools/TeamCreateTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | declaration | export function | `getPrompt` |

### `tools/TeamCreateTool/TeamCreateTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 37 | 0 | constant/internal value | constant | `inputSchema` |
| 50 | 0 | type/type-alias | type | `InputSchema` |
| 52 | 0 | type/type-alias | export type | `Output` |
| 58 | 0 | type/type-alias | export type | `Input` |
| 64 | 0 | declaration | function | `generateUniqueTeamName` |
| 74 | 0 | constant/exported value | export constant | `TeamCreateTool` |
| 80 | 1 | nested feature | method/function body | `userFacingName` |
| 84 | 1 | method/accessor | get accessor | `inputSchema` |
| 88 | 1 | nested feature | method/function body | `isEnabled` |
| 92 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 96 | 1 | nested feature | method/function body | `validateInput` |
| 107 | 1 | nested feature | method/function body | `description` |
| 111 | 1 | nested feature | method/function body | `prompt` |
| 115 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |
| 128 | 1 | nested feature | method/function body | `call` |

### `tools/TeamCreateTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `renderToolUseMessage` |

### `tools/TeamDeleteTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TEAM_DELETE_TOOL_NAME` |

### `tools/TeamDeleteTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | declaration | export function | `getPrompt` |

### `tools/TeamDeleteTool/TeamDeleteTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/internal value | constant | `inputSchema` |
| 22 | 0 | type/type-alias | type | `InputSchema` |
| 24 | 0 | type/type-alias | export type | `Output` |
| 30 | 0 | type/type-alias | export type | `Input` |
| 32 | 0 | constant/exported value | export constant | `TeamDeleteTool` |
| 38 | 1 | nested feature | method/function body | `userFacingName` |
| 42 | 1 | method/accessor | get accessor | `inputSchema` |
| 46 | 1 | nested feature | method/function body | `isEnabled` |
| 50 | 1 | nested feature | method/function body | `description` |
| 54 | 1 | nested feature | method/function body | `prompt` |
| 58 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |
| 71 | 1 | nested feature | method/function body | `call` |

### `tools/TeamDeleteTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `renderToolUseMessage` |
| 7 | 0 | declaration | export function | `renderToolResultMessage` |

### `tools/testing/TestingPermissionTool.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `NAME` |
| 10 | 0 | constant/internal value | constant | `inputSchema` |
| 11 | 0 | type/type-alias | type | `InputSchema` |
| 12 | 0 | constant/exported value | export constant | `TestingPermissionTool` |
| 15 | 1 | nested feature | method/function body | `description` |
| 18 | 1 | nested feature | method/function body | `prompt` |
| 21 | 1 | method/accessor | get accessor | `inputSchema` |
| 24 | 1 | nested feature | method/function body | `userFacingName` |
| 27 | 1 | nested feature | method/function body | `isEnabled` |
| 30 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 33 | 1 | nested feature | method/function body | `isReadOnly` |
| 36 | 1 | nested feature | method/function body | `checkPermissions` |
| 43 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 46 | 1 | nested feature | method/function body | `renderToolUseProgressMessage` |
| 49 | 1 | nested feature | method/function body | `renderToolUseQueuedMessage` |
| 52 | 1 | nested feature | method/function body | `renderToolUseRejectedMessage` |
| 55 | 1 | nested feature | method/function body | `renderToolResultMessage` |
| 58 | 1 | nested feature | method/function body | `renderToolUseErrorMessage` |
| 61 | 1 | nested feature | method/function body | `call` |
| 66 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |

### `tools/TodoWriteTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TODO_WRITE_TOOL_NAME` |

### `tools/TodoWriteTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `PROMPT` |
| 183 | 0 | constant/exported value | export constant | `DESCRIPTION` |

### `tools/TodoWriteTool/TodoWriteTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/internal value | constant | `inputSchema` |
| 18 | 0 | type/type-alias | type | `InputSchema` |
| 20 | 0 | constant/internal value | constant | `outputSchema` |
| 27 | 0 | type/type-alias | type | `OutputSchema` |
| 29 | 0 | type/type-alias | export type | `Output` |
| 31 | 0 | constant/exported value | export constant | `TodoWriteTool` |
| 36 | 1 | nested feature | method/function body | `description` |
| 39 | 1 | nested feature | method/function body | `prompt` |
| 42 | 1 | method/accessor | get accessor | `inputSchema` |
| 45 | 1 | method/accessor | get accessor | `outputSchema` |
| 48 | 1 | nested feature | method/function body | `userFacingName` |
| 52 | 1 | nested feature | method/function body | `isEnabled` |
| 55 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 58 | 1 | nested feature | method/function body | `checkPermissions` |
| 62 | 1 | nested feature | method/function body | `renderToolUseMessage` |

### `tools/ToolSearchTool/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TOOL_SEARCH_TOOL_NAME` |

### `tools/ToolSearchTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `BRIEF_TOOL_NAME` |
| 15 | 0 | constant/internal value | constant | `SEND_USER_FILE_TOOL_NAME` |
| 23 | 0 | re-export | re-export | `TOOL_SEARCH_TOOL_NAME` |
| 27 | 0 | constant/internal value | constant | `PROMPT_HEAD` |
| 35 | 0 | declaration | function | `getToolLocationHint` |
| 44 | 0 | constant/internal value | constant | `PROMPT_TAIL` |
| 62 | 0 | declaration | export function | `isDeferredTool` |
| 77 | 2 | type/type-alias | type | `ForkMod` |
| 115 | 0 | declaration | export function | `formatDeferredToolLine` |
| 119 | 0 | declaration | export function | `getPrompt` |

### `tools/ToolSearchTool/ToolSearchTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 11 | 1 | type/type-alias | type | `Tool` |
| 12 | 1 | type/type-alias | type | `ToolDef` |
| 13 | 1 | type/type-alias | type | `Tools` |
| 21 | 0 | constant/exported value | export constant | `inputSchema` |
| 35 | 0 | type/type-alias | type | `InputSchema` |
| 37 | 0 | constant/exported value | export constant | `outputSchema` |
| 45 | 0 | type/type-alias | type | `OutputSchema` |
| 47 | 0 | type/type-alias | export type | `Output` |
| 50 | 0 | constant/internal value | constant | `cachedDeferredToolNames` |
| 55 | 0 | declaration | function | `getDeferredToolsCacheKey` |
| 66 | 0 | function-valued constant | function constant | `getToolDescriptionMemoized` |
| 73 | 2 | nested feature | object function property | `getToolPermissionContext` |
| 91 | 0 | declaration | function | `maybeInvalidateCache` |
| 102 | 0 | declaration | export function | `clearToolSearchDescriptionCache` |
| 110 | 0 | declaration | function | `buildSearchResult` |
| 132 | 0 | declaration | function | `parseToolName` |
| 167 | 0 | declaration | function | `compileTermPatterns` |
| 186 | 0 | declaration | async function | `searchToolsWithKeywords` |
| 304 | 0 | constant/exported value | export constant | `ToolSearchTool` |
| 305 | 1 | nested feature | method/function body | `isEnabled` |
| 308 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 311 | 1 | nested feature | method/function body | `isReadOnly` |
| 316 | 1 | nested feature | method/function body | `description` |
| 319 | 1 | nested feature | method/function body | `prompt` |
| 322 | 1 | method/accessor | get accessor | `inputSchema` |
| 325 | 1 | method/accessor | get accessor | `outputSchema` |
| 335 | 2 | declaration | function | `getPendingServerNames` |
| 342 | 2 | declaration | function | `logSearchOutcome` |
| 435 | 1 | nested feature | method/function body | `renderToolUseMessage` |
| 438 | 1 | nested feature | object function property | `userFacingName` |

### `tools/utils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | declaration | export function | `tagMessagesWithToolUseID` |
| 30 | 0 | declaration | export function | `getToolUseIDFromParentMessage` |

### `tools/WebFetchTool/preapproved.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/exported value | export constant | `PREAPPROVED_HOSTS` |
| 154 | 0 | declaration | export function | `isPreapprovedHost` |

### `tools/WebFetchTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `WEB_FETCH_TOOL_NAME` |
| 3 | 0 | constant/exported value | export constant | `DESCRIPTION` |
| 23 | 0 | declaration | export function | `makeSecondaryModelPrompt` |

### `tools/WebFetchTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `renderToolUseMessage` |
| 29 | 0 | declaration | export function | `renderToolUseProgressMessage` |
| 34 | 0 | declaration | export function | `renderToolResultMessage` |
| 63 | 0 | declaration | export function | `getToolUseSummary` |

### `tools/WebFetchTool/utils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 21 | 0 | type/class | class | `DomainBlockedError` |
| 22 | 1 | nested feature | method/function body | `constructor` |
| 28 | 0 | type/class | class | `DomainCheckFailedError` |
| 29 | 1 | nested feature | method/function body | `constructor` |
| 37 | 0 | type/class | class | `EgressBlockedError` |
| 38 | 1 | nested feature | method/function body | `constructor` |
| 51 | 0 | type/type-alias | type | `CacheEntry` |
| 63 | 0 | constant/internal value | constant | `CACHE_TTL_MS` |
| 64 | 0 | constant/internal value | constant | `MAX_CACHE_SIZE_BYTES` |
| 66 | 0 | constant/internal value | constant | `URL_CACHE` |
| 75 | 0 | constant/internal value | constant | `DOMAIN_CHECK_CACHE` |
| 80 | 0 | declaration | export function | `clearWebFetchCache` |
| 90 | 0 | type/type-alias | type | `TurndownCtor` |
| 92 | 0 | declaration | function | `getTurndownService` |
| 94 | 2 | function-valued constant | function constant | `Turndown` |
| 106 | 0 | constant/internal value | constant | `MAX_URL_LENGTH` |
| 112 | 0 | constant/internal value | constant | `MAX_HTTP_CONTENT_LENGTH` |
| 116 | 0 | constant/internal value | constant | `FETCH_TIMEOUT_MS` |
| 119 | 0 | constant/internal value | constant | `DOMAIN_CHECK_TIMEOUT_MS` |
| 125 | 0 | constant/internal value | constant | `MAX_REDIRECTS` |
| 128 | 0 | constant/exported value | export constant | `MAX_MARKDOWN_LENGTH` |
| 130 | 0 | declaration | export function | `isPreapprovedUrl` |
| 139 | 0 | declaration | export function | `validateURL` |
| 171 | 0 | type/type-alias | type | `DomainCheckResult` |
| 176 | 0 | declaration | export async function | `checkDomainBlocklist` |
| 212 | 0 | declaration | export function | `isPermittedRedirect` |
| 236 | 2 | function-valued constant | function constant | `stripWww` |
| 255 | 0 | type/type-alias | type | `RedirectInfo` |
| 262 | 0 | declaration | export async function | `getWithPermittedRedirects` |

### `tools/WebFetchTool/WebFetchTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `FetchedContent` |
| 24 | 0 | constant/internal value | constant | `inputSchema` |
| 30 | 0 | type/type-alias | type | `InputSchema` |
| 32 | 0 | constant/internal value | constant | `outputSchema` |
| 46 | 0 | type/type-alias | type | `OutputSchema` |
| 48 | 0 | type/type-alias | export type | `Output` |
| 50 | 0 | declaration | function | `webFetchToolInputToPermissionRuleContent` |
| 66 | 0 | constant/exported value | export constant | `WebFetchTool` |
| 72 | 1 | nested feature | method/function body | `description` |
| 81 | 1 | nested feature | method/function body | `userFacingName` |
| 85 | 1 | nested feature | method/function body | `getActivityDescription` |
| 89 | 1 | method/accessor | get accessor | `inputSchema` |
| 92 | 1 | method/accessor | get accessor | `outputSchema` |
| 95 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 98 | 1 | nested feature | method/function body | `isReadOnly` |
| 101 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 104 | 1 | nested feature | method/function body | `checkPermissions` |
| 181 | 1 | nested feature | method/function body | `prompt` |
| 191 | 1 | nested feature | method/function body | `validateInput` |
| 309 | 0 | declaration | function | `buildSuggestions` |

### `tools/WebSearchTool/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `WEB_SEARCH_TOOL_NAME` |
| 5 | 0 | declaration | export function | `getWebSearchPrompt` |

### `tools/WebSearchTool/UI.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | function | `getSearchSummary` |
| 25 | 0 | declaration | export function | `renderToolUseMessage` |
| 55 | 0 | declaration | export function | `renderToolUseProgressMessage` |
| 79 | 0 | declaration | export function | `renderToolResultMessage` |
| 93 | 0 | declaration | export function | `getToolUseSummary` |

### `tools/WebSearchTool/WebSearchTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/internal value | constant | `inputSchema` |
| 38 | 0 | type/type-alias | type | `InputSchema` |
| 40 | 0 | type/type-alias | type | `Input` |
| 42 | 0 | constant/internal value | constant | `searchResultSchema` |
| 54 | 0 | type/type-alias | export type | `SearchResult` |
| 56 | 0 | constant/internal value | constant | `outputSchema` |
| 67 | 0 | type/type-alias | type | `OutputSchema` |
| 69 | 0 | type/type-alias | export type | `Output` |
| 72 | 0 | re-export | type re-export | `WebSearchProgress` |
| 76 | 0 | declaration | function | `makeToolSchema` |
| 86 | 0 | declaration | function | `makeOutputFromSearchResponse` |
| 152 | 0 | constant/exported value | export constant | `WebSearchTool` |
| 157 | 1 | nested feature | method/function body | `description` |
| 160 | 1 | nested feature | method/function body | `userFacingName` |
| 164 | 1 | nested feature | method/function body | `getActivityDescription` |
| 168 | 1 | nested feature | method/function body | `isEnabled` |
| 194 | 1 | method/accessor | get accessor | `inputSchema` |
| 197 | 1 | method/accessor | get accessor | `outputSchema` |
| 200 | 1 | nested feature | method/function body | `isConcurrencySafe` |
| 203 | 1 | nested feature | method/function body | `isReadOnly` |
| 206 | 1 | nested feature | method/function body | `toAutoClassifierInput` |
| 209 | 1 | nested feature | method/function body | `checkPermissions` |
| 223 | 1 | nested feature | method/function body | `prompt` |
| 229 | 1 | nested feature | method/function body | `extractSearchText` |
| 235 | 1 | nested feature | method/function body | `validateInput` |
| 254 | 1 | nested feature | method/function body | `call` |
| 279 | 4 | nested feature | object function property | `getToolPermissionContext` |
| 392 | 2 | function-valued constant | function constant | `durationSeconds` |
| 401 | 1 | nested feature | method/function body | `mapToolResultToToolResultBlockParam` |


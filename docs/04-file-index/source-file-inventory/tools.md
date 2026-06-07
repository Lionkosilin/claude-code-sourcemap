# Source File Inventory: tools

## Purpose
List file roles, important anchors, and dependency groups for files in the `tools` group.

## Source Facts
- Files in this group: 188.
- Files with detected feature anchors: 188.
- Files with detected public surface: 188.
- Source lines in this group: 51255.

## Files

### `tools/AgentTool/agentColorManager.ts`

- Source: `restored-src/src/tools/AgentTool/agentColorManager.ts`
- Lines: 66
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 4 `AgentColorName`; line 14 `AGENT_COLORS`; line 25 `AGENT_COLOR_TO_THEME_COLOR`; line 36 `getAgentColor`; line 52 `setAgentColor`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `AgentColorName` |
| 14 | 0 | export constant | `AGENT_COLORS` |
| 25 | 0 | export constant | `AGENT_COLOR_TO_THEME_COLOR` |
| 36 | 0 | export function | `getAgentColor` |
| 52 | 0 | export function | `setAgentColor` |

### `tools/AgentTool/agentDisplay.ts`

- Source: `restored-src/src/tools/AgentTool/agentDisplay.ts`
- Lines: 104
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 15 `AgentSourceGroup`; line 24 `AGENT_SOURCE_GROUPS`; line 34 `ResolvedAgent`; line 46 `resolveAgentOverrides`; line 78 `resolveAgentModelDisplay`; line 90 `getOverrideSourceLabel`; line 97 `compareAgentsByName`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `SettingSource` |
| 13 | 0 | type | `AgentSource` |
| 15 | 0 | export type | `AgentSourceGroup` |
| 24 | 0 | export constant | `AGENT_SOURCE_GROUPS` |
| 34 | 0 | export type | `ResolvedAgent` |
| 46 | 0 | export function | `resolveAgentOverrides` |
| 78 | 0 | export function | `resolveAgentModelDisplay` |
| 90 | 0 | export function | `getOverrideSourceLabel` |
| 97 | 0 | export function | `compareAgentsByName` |

### `tools/AgentTool/agentMemory.ts`

- Source: `restored-src/src/tools/AgentTool/agentMemory.ts`
- Lines: 177
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 13 `AgentMemoryScope`; line 52 `getAgentMemoryDir`; line 68 `isAgentMemoryPath`; line 109 `getAgentMemoryEntrypoint`; line 116 `getMemoryScopeDisplay`; line 138 `loadAgentMemoryPrompt`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `AgentMemoryScope` |
| 20 | 0 | function | `sanitizeAgentTypeForPath` |
| 29 | 0 | function | `getLocalAgentMemoryDir` |
| 52 | 0 | export function | `getAgentMemoryDir` |
| 68 | 0 | export function | `isAgentMemoryPath` |
| 109 | 0 | export function | `getAgentMemoryEntrypoint` |
| 116 | 0 | export function | `getMemoryScopeDisplay` |
| 138 | 0 | export function | `loadAgentMemoryPrompt` |

### `tools/AgentTool/agentMemorySnapshot.ts`

- Source: `restored-src/src/tools/AgentTool/agentMemorySnapshot.ts`
- Lines: 197
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 31 `getSnapshotDirForAgent`; line 98 `checkAgentMemorySnapshot`; line 149 `initializeFromSnapshot`; line 164 `replaceFromSnapshot`; line 191 `markSnapshotSynced`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `SNAPSHOT_BASE` |
| 11 | 0 | constant | `SNAPSHOT_JSON` |
| 12 | 0 | constant | `SYNCED_JSON` |
| 14 | 0 | constant | `snapshotMetaSchema` |
| 20 | 0 | constant | `syncedMetaSchema` |
| 25 | 0 | type | `SyncedMeta` |
| 31 | 0 | export function | `getSnapshotDirForAgent` |
| 35 | 0 | function | `getSnapshotJsonPath` |
| 98 | 0 | export async function | `checkAgentMemorySnapshot` |
| 149 | 0 | export async function | `initializeFromSnapshot` |
| 164 | 0 | export async function | `replaceFromSnapshot` |
| 191 | 0 | export async function | `markSnapshotSynced` |

### `tools/AgentTool/AgentTool.tsx`

- Source: `restored-src/src/tools/AgentTool/AgentTool.tsx`
- Lines: 1397
- Role: Inference: React component or UI helper for tools/AgentTool.
- Public surface: line 110 `inputSchema`; line 141 `outputSchema`; line 183 `RemoteLaunchedOutput`; line 195 `Progress`; line 196 `AgentTool`
- Internal dependencies: `relative` (51), `Tool.js` (1), `types` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 59 | 0 | constant | `proactiveModule` |
| 110 | 0 | export constant | `inputSchema` |
| 126 | 0 | type | `InputSchema` |
| 132 | 0 | type | `AgentToolInput` |
| 141 | 0 | export constant | `outputSchema` |
| 156 | 0 | type | `OutputSchema` |
| 157 | 0 | type | `Output` |
| 161 | 0 | type | `TeammateSpawnedOutput` |
| 183 | 0 | export type | `RemoteLaunchedOutput` |
| 191 | 0 | type | `InternalOutput` |
| 195 | 0 | export type | `Progress` |
| 196 | 0 | export constant | `AgentTool` |

### `tools/AgentTool/agentToolUtils.ts`

- Source: `restored-src/src/tools/AgentTool/agentToolUtils.ts`
- Lines: 686
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 62 `ResolvedAgentTools`; line 70 `filterToolsForAgent`; line 122 `resolveAgentTools`; line 227 `agentToolResultSchema`; line 260 `AgentToolResult`; line 262 `countToolUses`; line 276 `finalizeAgentTool`; line 363 `getLastToolUseName`; line 369 `emitTaskProgress`; line 389 `classifyHandoffIfNeeded`; line 488 `extractPartialResult`; line 508 `runAsyncAgentLifecycle`
- Internal dependencies: `relative` (26)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 62 | 0 | export type | `ResolvedAgentTools` |
| 70 | 0 | export function | `filterToolsForAgent` |
| 122 | 0 | export function | `resolveAgentTools` |
| 227 | 0 | export constant | `agentToolResultSchema` |
| 260 | 0 | export type | `AgentToolResult` |
| 262 | 0 | export function | `countToolUses` |
| 276 | 0 | export function | `finalizeAgentTool` |
| 363 | 0 | export function | `getLastToolUseName` |
| 369 | 0 | export function | `emitTaskProgress` |
| 389 | 0 | export async function | `classifyHandoffIfNeeded` |
| 488 | 0 | export function | `extractPartialResult` |
| 508 | 0 | export async function | `runAsyncAgentLifecycle` |

### `tools/AgentTool/built-in/claudeCodeGuideAgent.ts`

- Source: `restored-src/src/tools/AgentTool/built-in/claudeCodeGuideAgent.ts`
- Lines: 205
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in.
- Public surface: line 21 `CLAUDE_CODE_GUIDE_AGENT_TYPE`; line 98 `CLAUDE_CODE_GUIDE_AGENT`
- Internal dependencies: `tools` (7), `utils` (3), `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `CLAUDE_CODE_DOCS_MAP_URL` |
| 19 | 0 | constant | `CDP_DOCS_MAP_URL` |
| 21 | 0 | export constant | `CLAUDE_CODE_GUIDE_AGENT_TYPE` |
| 23 | 0 | function | `getClaudeCodeGuideBasePrompt` |
| 89 | 0 | function | `getFeedbackGuideline` |
| 98 | 0 | export constant | `CLAUDE_CODE_GUIDE_AGENT` |

### `tools/AgentTool/built-in/exploreAgent.ts`

- Source: `restored-src/src/tools/AgentTool/built-in/exploreAgent.ts`
- Lines: 83
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in.
- Public surface: line 59 `EXPLORE_AGENT_MIN_QUERIES`; line 64 `EXPLORE_AGENT`
- Internal dependencies: `tools` (8), `relative` (2), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | function | `getExploreSystemPrompt` |
| 59 | 0 | export constant | `EXPLORE_AGENT_MIN_QUERIES` |
| 61 | 0 | constant | `EXPLORE_WHEN_TO_USE` |
| 64 | 0 | export constant | `EXPLORE_AGENT` |
| 82 | 1 | object function property | `getSystemPrompt` |

### `tools/AgentTool/built-in/generalPurposeAgent.ts`

- Source: `restored-src/src/tools/AgentTool/built-in/generalPurposeAgent.ts`
- Lines: 34
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in.
- Public surface: line 25 `GENERAL_PURPOSE_AGENT`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `SHARED_PREFIX` |
| 5 | 0 | constant | `SHARED_GUIDELINES` |
| 19 | 0 | function | `getGeneralPurposeSystemPrompt` |
| 25 | 0 | export constant | `GENERAL_PURPOSE_AGENT` |

### `tools/AgentTool/built-in/planAgent.ts`

- Source: `restored-src/src/tools/AgentTool/built-in/planAgent.ts`
- Lines: 92
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in.
- Public surface: line 73 `PLAN_AGENT`
- Internal dependencies: `tools` (8), `relative` (3), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | function | `getPlanV2SystemPrompt` |
| 73 | 0 | export constant | `PLAN_AGENT` |
| 91 | 1 | object function property | `getSystemPrompt` |

### `tools/AgentTool/built-in/statuslineSetup.ts`

- Source: `restored-src/src/tools/AgentTool/built-in/statuslineSetup.ts`
- Lines: 144
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in.
- Public surface: line 134 `STATUSLINE_SETUP_AGENT`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `STATUSLINE_SYSTEM_PROMPT` |
| 134 | 0 | export constant | `STATUSLINE_SETUP_AGENT` |
| 143 | 1 | object function property | `getSystemPrompt` |

### `tools/AgentTool/built-in/verificationAgent.ts`

- Source: `restored-src/src/tools/AgentTool/built-in/verificationAgent.ts`
- Lines: 152
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in.
- Public surface: line 134 `VERIFICATION_AGENT`
- Internal dependencies: `tools` (6), `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `VERIFICATION_SYSTEM_PROMPT` |
| 131 | 0 | constant | `VERIFICATION_WHEN_TO_USE` |
| 134 | 0 | export constant | `VERIFICATION_AGENT` |
| 149 | 1 | object function property | `getSystemPrompt` |

### `tools/AgentTool/builtInAgents.ts`

- Source: `restored-src/src/tools/AgentTool/builtInAgents.ts`
- Lines: 72
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 13 `areExplorePlanAgentsEnabled`; line 22 `getBuiltInAgents`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `areExplorePlanAgentsEnabled` |
| 22 | 0 | export function | `getBuiltInAgents` |

### `tools/AgentTool/constants.ts`

- Source: `restored-src/src/tools/AgentTool/constants.ts`
- Lines: 12
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 1 `AGENT_TOOL_NAME`; line 3 `LEGACY_AGENT_TOOL_NAME`; line 4 `VERIFICATION_AGENT_TYPE`; line 9 `ONE_SHOT_BUILTIN_AGENT_TYPES`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `AGENT_TOOL_NAME` |
| 3 | 0 | export constant | `LEGACY_AGENT_TOOL_NAME` |
| 4 | 0 | export constant | `VERIFICATION_AGENT_TYPE` |
| 9 | 0 | export constant | `ONE_SHOT_BUILTIN_AGENT_TYPES` |

### `tools/AgentTool/forkSubagent.ts`

- Source: `restored-src/src/tools/AgentTool/forkSubagent.ts`
- Lines: 210
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 32 `isForkSubagentEnabled`; line 42 `FORK_SUBAGENT_TYPE`; line 60 `FORK_AGENT`; line 78 `isInForkChild`; line 107 `buildForkedMessages`; line 171 `buildChildMessage`; line 205 `buildWorktreeNotice`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export function | `isForkSubagentEnabled` |
| 42 | 0 | export constant | `FORK_SUBAGENT_TYPE` |
| 60 | 0 | export constant | `FORK_AGENT` |
| 70 | 1 | object function property | `getSystemPrompt` |
| 78 | 0 | export function | `isInForkChild` |
| 93 | 0 | constant | `FORK_PLACEHOLDER_RESULT` |
| 107 | 0 | export function | `buildForkedMessages` |
| 171 | 0 | export function | `buildChildMessage` |
| 205 | 0 | export function | `buildWorktreeNotice` |

### `tools/AgentTool/loadAgentsDir.ts`

- Source: `restored-src/src/tools/AgentTool/loadAgentsDir.ts`
- Lines: 755
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 58 `AgentMcpServerSpec`; line 106 `BaseAgentDefinition`; line 136 `BuiltInAgentDefinition`; line 146 `CustomAgentDefinition`; line 154 `PluginAgentDefinition`; line 162 `AgentDefinition`; line 168 `isBuiltInAgent`; line 174 `isCustomAgent`; line 180 `isPluginAgent`; line 186 `AgentDefinitionsResult`; line 193 `getActiveAgentsFromList`; line 229 `hasRequiredMcpServers`; plus 6 more
- Internal dependencies: `relative` (22), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 58 | 0 | export type | `AgentMcpServerSpec` |
| 106 | 0 | export type | `BaseAgentDefinition` |
| 136 | 0 | export type | `BuiltInAgentDefinition` |
| 146 | 0 | export type | `CustomAgentDefinition` |
| 154 | 0 | export type | `PluginAgentDefinition` |
| 162 | 0 | export type | `AgentDefinition` |
| 168 | 0 | export function | `isBuiltInAgent` |
| 174 | 0 | export function | `isCustomAgent` |
| 180 | 0 | export function | `isPluginAgent` |
| 186 | 0 | export type | `AgentDefinitionsResult` |
| 193 | 0 | export function | `getActiveAgentsFromList` |
| 229 | 0 | export function | `hasRequiredMcpServers` |

### `tools/AgentTool/prompt.ts`

- Source: `restored-src/src/tools/AgentTool/prompt.ts`
- Lines: 287
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 43 `formatAgentLine`; line 59 `shouldInjectAgentListInMessages`; line 66 `getPrompt`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | function | `getToolsDescription` |
| 43 | 0 | export function | `formatAgentLine` |
| 59 | 0 | export function | `shouldInjectAgentListInMessages` |
| 66 | 0 | export async function | `getPrompt` |
| 167 | 1 | function | `isPrime` |

### `tools/AgentTool/resumeAgent.ts`

- Source: `restored-src/src/tools/AgentTool/resumeAgent.ts`
- Lines: 265
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 37 `ResumeAgentResult`; line 42 `resumeAgentBackground`
- Internal dependencies: `relative` (25)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 37 | 0 | export type | `ResumeAgentResult` |
| 42 | 0 | export async function | `resumeAgentBackground` |
| 235 | 2 | object function property | `makeStream` |
| 254 | 2 | object function property | `getWorktreeResult` |

### `tools/AgentTool/runAgent.ts`

- Source: `restored-src/src/tools/AgentTool/runAgent.ts`
- Lines: 973
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool.
- Public surface: line 866 `filterIncompleteToolCalls`
- Internal dependencies: `relative` (39), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 52 | 1 | type | `CacheSafeParams` |
| 73 | 1 | type | `SystemPrompt` |
| 95 | 0 | async function | `initializeAgentMcpServers` |
| 101 | 1 | object function property | `cleanup` |
| 108 | 3 | object function property | `cleanup` |
| 197 | 1 | async function constant | `cleanup` |
| 220 | 0 | type | `QueryMessage` |
| 231 | 0 | function | `isRecordableMessage` |
| 416 | 1 | function constant | `agentGetAppState` |
| 866 | 0 | export function | `filterIncompleteToolCalls` |
| 906 | 0 | async function | `getAgentSystemPrompt` |
| 945 | 0 | function | `resolveSkillName` |

### `tools/AgentTool/UI.tsx`

- Source: `restored-src/src/tools/AgentTool/UI.tsx`
- Lines: 871
- Role: Inference: Ink/React UI surface for tools/AgentTool.
- Public surface: line 184 `AgentPromptDisplay`; line 208 `AgentResponseDisplay`; line 315 `renderToolResultMessage`; line 411 `renderToolUseMessage`; line 423 `renderToolUseTag`; line 445 `renderToolUseProgressMessage`; line 571 `renderToolUseRejectedMessage`; line 607 `renderToolUseErrorMessage`; line 649 `renderGroupedAgentToolUse`; line 760 `userFacingName`; line 776 `userFacingNameBackgroundColor`; line 788 `extractLastToolInfo`
- Internal dependencies: `relative` (23), `components` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 184 | 0 | export function | `AgentPromptDisplay` |
| 208 | 0 | export function | `AgentResponseDisplay` |
| 315 | 0 | export function | `renderToolResultMessage` |
| 411 | 0 | export function | `renderToolUseMessage` |
| 423 | 0 | export function | `renderToolUseTag` |
| 445 | 0 | export function | `renderToolUseProgressMessage` |
| 571 | 0 | export function | `renderToolUseRejectedMessage` |
| 607 | 0 | export function | `renderToolUseErrorMessage` |
| 649 | 0 | export function | `renderGroupedAgentToolUse` |
| 760 | 0 | export function | `userFacingName` |
| 776 | 0 | export function | `userFacingNameBackgroundColor` |
| 788 | 0 | export function | `extractLastToolInfo` |

### `tools/AskUserQuestionTool/AskUserQuestionTool.tsx`

- Source: `restored-src/src/tools/AskUserQuestionTool/AskUserQuestionTool.tsx`
- Lines: 265
- Role: Inference: Ink/React UI surface for tools/AskUserQuestionTool.
- Public surface: line 78 `_sdkInputSchema`; line 79 `_sdkOutputSchema`; line 80 `Question`; line 81 `QuestionOption`; line 82 `Output`; line 109 `AskUserQuestionTool`
- Internal dependencies: `relative` (4), `bootstrap` (1), `components` (1), `constants` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `questionOptionSchema` |
| 19 | 0 | constant | `questionSchema` |
| 25 | 0 | constant | `annotationsSchema` |
| 32 | 0 | constant | `UNIQUENESS_REFINE` |
| 68 | 0 | type | `InputSchema` |
| 74 | 0 | type | `OutputSchema` |
| 78 | 0 | export constant | `_sdkInputSchema` |
| 79 | 0 | export constant | `_sdkOutputSchema` |
| 80 | 0 | export type | `Question` |
| 81 | 0 | export type | `QuestionOption` |
| 82 | 0 | export type | `Output` |
| 109 | 0 | export constant | `AskUserQuestionTool` |

### `tools/AskUserQuestionTool/prompt.ts`

- Source: `restored-src/src/tools/AskUserQuestionTool/prompt.ts`
- Lines: 44
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/AskUserQuestionTool.
- Public surface: line 3 `ASK_USER_QUESTION_TOOL_NAME`; line 5 `ASK_USER_QUESTION_TOOL_CHIP_WIDTH`; line 7 `DESCRIPTION`; line 10 `PREVIEW_FEATURE_PROMPT`; line 32 `ASK_USER_QUESTION_TOOL_PROMPT`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `ASK_USER_QUESTION_TOOL_NAME` |
| 5 | 0 | export constant | `ASK_USER_QUESTION_TOOL_CHIP_WIDTH` |
| 7 | 0 | export constant | `DESCRIPTION` |
| 10 | 0 | export constant | `PREVIEW_FEATURE_PROMPT` |
| 32 | 0 | export constant | `ASK_USER_QUESTION_TOOL_PROMPT` |

### `tools/BashTool/bashCommandHelpers.ts`

- Source: `restored-src/src/tools/BashTool/bashCommandHelpers.ts`
- Lines: 265
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 18 `CommandIdentityCheckers`; line 181 `checkCommandOperatorPermissions`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 1 | type | `IParsedCommand` |
| 18 | 0 | export type | `CommandIdentityCheckers` |
| 19 | 1 | object function property | `isNormalizedCdCommand` |
| 20 | 1 | object function property | `isNormalizedGitCommand` |
| 23 | 0 | async function | `segmentedCommandPermissionResult` |
| 163 | 0 | async function | `buildSegmentWithoutRedirections` |
| 181 | 0 | export async function | `checkCommandOperatorPermissions` |
| 208 | 0 | async function | `bashToolCheckCommandOperatorPermissions` |

### `tools/BashTool/bashPermissions.ts`

- Source: `restored-src/src/tools/BashTool/bashPermissions.ts`
- Lines: 2621
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 103 `MAX_SUBCOMMANDS_FOR_SECURITY_CHECK`; line 110 `MAX_SUGGESTED_RULES_FOR_COMPOUND`; line 161 `getSimpleCommandPrefix`; line 243 `getFirstWordPrefix`; line 347 `permissionRuleExtractPrefix`; line 353 `matchWildcardPattern`; line 524 `stripSafeWrappers`; line 678 `stripWrappersFromArgv`; line 708 `BINARY_HIJACK_VARS`; line 733 `stripAllLeadingEnvVars`; line 991 `bashToolCheckExactMatchPermission`; line 1050 `bashToolCheckPermission`; plus 11 more
- Internal dependencies: `relative` (32)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 103 | 0 | export constant | `MAX_SUBCOMMANDS_FOR_SECURITY_CHECK` |
| 110 | 0 | export constant | `MAX_SUGGESTED_RULES_FOR_COMPOUND` |
| 161 | 0 | export function | `getSimpleCommandPrefix` |
| 243 | 0 | export function | `getFirstWordPrefix` |
| 347 | 0 | export constant | `permissionRuleExtractPrefix` |
| 353 | 0 | export function | `matchWildcardPattern` |
| 524 | 0 | export function | `stripSafeWrappers` |
| 678 | 0 | export function | `stripWrappersFromArgv` |
| 708 | 0 | export constant | `BINARY_HIJACK_VARS` |
| 733 | 0 | export function | `stripAllLeadingEnvVars` |
| 991 | 0 | export function constant | `bashToolCheckExactMatchPermission` |
| 1050 | 0 | export function constant | `bashToolCheckPermission` |

### `tools/BashTool/bashSecurity.ts`

- Source: `restored-src/src/tools/BashTool/bashSecurity.ts`
- Lines: 2592
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 521 `stripSafeHeredocSubstitutions`; line 581 `hasSafeHeredocSubstitution`; line 2257 `bashCommandIsSafe_DEPRECATED`; line 2426 `bashCommandIsSafeAsync_DEPRECATED`
- Internal dependencies: `relative` (5), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `HEREDOC_IN_SUBSTITUTION` |
| 16 | 0 | constant | `COMMAND_SUBSTITUTION_PATTERNS` |
| 461 | 0 | constant | `sortedVerified` |
| 462 | 0 | constant | `remaining` |
| 478 | 0 | constant | `trimmedRemaining` |
| 521 | 0 | export function | `stripSafeHeredocSubstitutions` |
| 581 | 0 | export function | `hasSafeHeredocSubstitution` |
| 585 | 0 | function | `validateSafeCommandSubstitution` |
| 612 | 0 | function | `validateGitCommit` |
| 742 | 0 | function | `validateJqCommand` |
| 783 | 0 | function | `validateShellMetacharacters` |
| 798 | 0 | constant | `globPatterns` |

### `tools/BashTool/BashTool.tsx`

- Source: `restored-src/src/tools/BashTool/BashTool.tsx`
- Lines: 1143
- Role: Inference: React component or UI helper for tools/BashTool.
- Public surface: line 95 `isSearchOrReadBashCommand`; line 264 `BashToolInput`; line 296 `Out`; line 299 `BashProgress`; line 322 `detectBlockedSleepPattern`; line 420 `BashTool`
- Internal dependencies: `relative` (44), `hooks` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 52 | 0 | constant | `EOL` |
| 55 | 0 | constant | `PROGRESS_THRESHOLD_MS` |
| 57 | 0 | constant | `ASSISTANT_BLOCKING_BUDGET_MS` |
| 95 | 0 | export function | `isSearchOrReadBashCommand` |
| 260 | 0 | type | `InputSchema` |
| 264 | 0 | export type | `BashToolInput` |
| 295 | 0 | type | `OutputSchema` |
| 296 | 0 | export type | `Out` |
| 322 | 0 | export function | `detectBlockedSleepPattern` |
| 350 | 0 | type | `SimulatedSedEditResult` |
| 353 | 0 | type | `SimulatedSedEditContext` |
| 420 | 0 | export constant | `BashTool` |

### `tools/BashTool/BashToolResultMessage.tsx`

- Source: `restored-src/src/tools/BashTool/BashToolResultMessage.tsx`
- Lines: 190
- Role: Inference: Ink/React UI surface for tools/BashTool.
- Public surface: line 66 `BashToolResultMessage`
- Internal dependencies: `relative` (6), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 18 | 0 | constant | `SHELL_CWD_RESET_PATTERN` |
| 24 | 0 | function | `extractSandboxViolations` |
| 45 | 0 | function | `extractCwdResetWarning` |
| 66 | 0 | export default function | `BashToolResultMessage` |

### `tools/BashTool/commandSemantics.ts`

- Source: `restored-src/src/tools/BashTool/commandSemantics.ts`
- Lines: 140
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 10 `CommandSemantic`; line 124 `interpretCommandResult`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `CommandSemantic` |
| 22 | 0 | function constant | `DEFAULT_SEMANTIC` |
| 31 | 0 | constant | `COMMAND_SEMANTICS` |
| 94 | 0 | function | `getCommandSemantic` |
| 104 | 0 | function | `extractBaseCommand` |
| 112 | 0 | function | `heuristicallyExtractBaseCommand` |
| 124 | 0 | export function | `interpretCommandResult` |

### `tools/BashTool/commentLabel.ts`

- Source: `restored-src/src/tools/BashTool/commentLabel.ts`
- Lines: 13
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 8 `extractBashCommentLabel`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `extractBashCommentLabel` |
| 10 | 1 | function constant | `firstLine` |

### `tools/BashTool/destructiveCommandWarning.ts`

- Source: `restored-src/src/tools/BashTool/destructiveCommandWarning.ts`
- Lines: 102
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 95 `getDestructiveCommandWarning`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `DestructivePattern` |
| 12 | 0 | constant | `DESTRUCTIVE_PATTERNS` |
| 95 | 0 | export function | `getDestructiveCommandWarning` |

### `tools/BashTool/modeValidation.ts`

- Source: `restored-src/src/tools/BashTool/modeValidation.ts`
- Lines: 115
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 72 `checkPermissionMode`; line 111 `getAutoAllowedCommands`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `ACCEPT_EDITS_ALLOWED_COMMANDS` |
| 17 | 0 | type | `FilesystemCommand` |
| 19 | 0 | function | `isFilesystemCommand` |
| 23 | 0 | function | `validateCommandForMode` |
| 72 | 0 | export function | `checkPermissionMode` |
| 111 | 0 | export function | `getAutoAllowedCommands` |

### `tools/BashTool/pathValidation.ts`

- Source: `restored-src/src/tools/BashTool/pathValidation.ts`
- Lines: 1303
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 27 `PathCommand`; line 552 `COMMAND_OPERATION_TYPE`; line 703 `createPathChecker`; line 1013 `checkPathConstraints`; line 1263 `stripWrappersFromArgv`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export type | `PathCommand` |
| 70 | 0 | function | `checkDangerousRemovalPaths` |
| 126 | 0 | function | `filterOutFlags` |
| 142 | 0 | function | `parsePatternCommand` |
| 511 | 0 | constant | `SUPPORTED_PATH_COMMANDS` |
| 513 | 0 | constant | `ACTION_VERBS` |
| 552 | 0 | export constant | `COMMAND_OPERATION_TYPE` |
| 603 | 0 | function | `validateCommandPaths` |
| 703 | 0 | export function | `createPathChecker` |
| 791 | 0 | function | `parseCommandArguments` |
| 1013 | 0 | export function | `checkPathConstraints` |
| 1263 | 0 | export function | `stripWrappersFromArgv` |

### `tools/BashTool/prompt.ts`

- Source: `restored-src/src/tools/BashTool/prompt.ts`
- Lines: 369
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 27 `getDefaultTimeoutMs`; line 31 `getMaxTimeoutMs`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export function | `getDefaultTimeoutMs` |
| 31 | 0 | export function | `getMaxTimeoutMs` |
| 35 | 0 | function | `getBackgroundUsageNote` |
| 42 | 0 | function | `getCommitAndPRInstructions` |
| 167 | 0 | function | `dedup` |
| 172 | 0 | function | `getSimpleSandboxSection` |
| 189 | 1 | function constant | `normalizeAllowOnly` |

### `tools/BashTool/readOnlyValidation.ts`

- Source: `restored-src/src/tools/BashTool/readOnlyValidation.ts`
- Lines: 1990
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 1246 `isCommandSafeViaFlagParsing`; line 1876 `checkReadOnlyConstraints`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 0 | type | `CommandConfig` |
| 55 | 0 | constant | `FD_SAFE_FLAGS` |
| 128 | 0 | constant | `COMMAND_ALLOWLIST` |
| 1141 | 0 | constant | `ANT_ONLY_COMMAND_ALLOWLIST` |
| 1201 | 0 | function | `getCommandAllowlist` |
| 1232 | 0 | constant | `SAFE_TARGET_COMMANDS_FOR_XARGS` |
| 1246 | 0 | export function | `isCommandSafeViaFlagParsing` |
| 1422 | 0 | function | `makeRegexForSafeCommand` |
| 1432 | 0 | constant | `READONLY_COMMANDS` |
| 1509 | 0 | constant | `READONLY_COMMAND_REGEXES` |
| 1600 | 0 | function | `containsUnquotedExpansion` |
| 1876 | 0 | export function | `checkReadOnlyConstraints` |

### `tools/BashTool/sedEditParser.ts`

- Source: `restored-src/src/tools/BashTool/sedEditParser.ts`
- Lines: 322
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 23 `SedEditInfo`; line 40 `isSedInPlaceEdit`; line 49 `parseSedEditCommand`; line 244 `applySedSubstitution`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `BACKSLASH_PLACEHOLDER` |
| 11 | 0 | constant | `PLUS_PLACEHOLDER` |
| 12 | 0 | constant | `QUESTION_PLACEHOLDER` |
| 13 | 0 | constant | `PIPE_PLACEHOLDER` |
| 14 | 0 | constant | `LPAREN_PLACEHOLDER` |
| 15 | 0 | constant | `RPAREN_PLACEHOLDER` |
| 16 | 0 | constant | `BACKSLASH_PLACEHOLDER_RE` |
| 17 | 0 | constant | `PLUS_PLACEHOLDER_RE` |
| 23 | 0 | export type | `SedEditInfo` |
| 40 | 0 | export function | `isSedInPlaceEdit` |
| 49 | 0 | export function | `parseSedEditCommand` |
| 244 | 0 | export function | `applySedSubstitution` |

### `tools/BashTool/sedValidation.ts`

- Source: `restored-src/src/tools/BashTool/sedValidation.ts`
- Lines: 684
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 44 `isLinePrintingCommand`; line 128 `isPrintCommand`; line 247 `sedCommandIsAllowedByAllowlist`; line 307 `hasFileArgs`; line 388 `extractSedExpressions`; line 644 `checkSedConstraints`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | function | `validateFlagsAgainstAllowlist` |
| 44 | 0 | export function | `isLinePrintingCommand` |
| 128 | 0 | export function | `isPrintCommand` |
| 142 | 0 | function | `isSubstitutionCommand` |
| 247 | 0 | export function | `sedCommandIsAllowedByAllowlist` |
| 307 | 0 | export function | `hasFileArgs` |
| 388 | 0 | export function | `extractSedExpressions` |
| 473 | 0 | function | `containsDangerousOperations` |
| 600 | 0 | constant | `substitutionMatch` |
| 619 | 0 | constant | `yCommandMatch` |
| 644 | 0 | export function | `checkSedConstraints` |

### `tools/BashTool/shouldUseSandbox.ts`

- Source: `restored-src/src/tools/BashTool/shouldUseSandbox.ts`
- Lines: 153
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 130 `shouldUseSandbox`
- Internal dependencies: `relative` (4), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `SandboxInput` |
| 21 | 0 | function | `containsExcludedCommand` |
| 130 | 0 | export function | `shouldUseSandbox` |

### `tools/BashTool/toolName.ts`

- Source: `restored-src/src/tools/BashTool/toolName.ts`
- Lines: 2
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 2 `BASH_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export constant | `BASH_TOOL_NAME` |

### `tools/BashTool/UI.tsx`

- Source: `restored-src/src/tools/BashTool/UI.tsx`
- Lines: 184
- Role: Inference: Ink/React UI surface for tools/BashTool.
- Public surface: line 31 `BackgroundHint`; line 85 `renderToolUseMessage`; line 131 `renderToolUseProgressMessage`; line 154 `renderToolUseQueuedMessage`; line 159 `renderToolResultMessage`; line 174 `renderToolUseErrorMessage`
- Internal dependencies: `relative` (20)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | constant | `MAX_COMMAND_DISPLAY_LINES` |
| 27 | 0 | constant | `MAX_COMMAND_DISPLAY_CHARS` |
| 31 | 0 | export function | `BackgroundHint` |
| 85 | 0 | export function | `renderToolUseMessage` |
| 131 | 0 | export function | `renderToolUseProgressMessage` |
| 154 | 0 | export function | `renderToolUseQueuedMessage` |
| 159 | 0 | export function | `renderToolResultMessage` |
| 174 | 0 | export function | `renderToolUseErrorMessage` |

### `tools/BashTool/utils.ts`

- Source: `restored-src/src/tools/BashTool/utils.ts`
- Lines: 223
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BashTool.
- Public surface: line 22 `stripEmptyLines`; line 49 `isImageOutput`; line 59 `parseDataUri`; line 71 `buildImageToolResult`; line 110 `resizeShellImageOutput`; line 133 `formatOutput`; line 167 `stdErrAppendShellResetMessage`; line 170 `resetCwdIfOutsideProject`; line 198 `createContentSummary`
- Internal dependencies: `relative` (4), `utils` (3), `bootstrap` (1), `services` (1), `Tool.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export function | `stripEmptyLines` |
| 49 | 0 | export function | `isImageOutput` |
| 53 | 0 | constant | `DATA_URI_RE` |
| 59 | 0 | export function | `parseDataUri` |
| 71 | 0 | export function | `buildImageToolResult` |
| 96 | 0 | constant | `MAX_IMAGE_FILE_SIZE` |
| 110 | 0 | export async function | `resizeShellImageOutput` |
| 133 | 0 | export function | `formatOutput` |
| 167 | 0 | export function constant | `stdErrAppendShellResetMessage` |
| 170 | 0 | export function | `resetCwdIfOutsideProject` |
| 198 | 0 | export function | `createContentSummary` |

### `tools/BriefTool/attachments.ts`

- Source: `restored-src/src/tools/BriefTool/attachments.ts`
- Lines: 110
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BriefTool.
- Public surface: line 19 `ResolvedAttachment`; line 26 `validateAttachmentPaths`; line 63 `resolveAttachments`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export type | `ResolvedAttachment` |
| 26 | 0 | export async function | `validateAttachmentPaths` |
| 63 | 0 | export async function | `resolveAttachments` |

### `tools/BriefTool/BriefTool.ts`

- Source: `restored-src/src/tools/BriefTool/BriefTool.ts`
- Lines: 204
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BriefTool.
- Public surface: line 65 `Output`; line 88 `isBriefEntitled`; line 126 `isBriefEnabled`; line 136 `BriefTool`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `inputSchema` |
| 38 | 0 | type | `InputSchema` |
| 42 | 0 | constant | `outputSchema` |
| 64 | 0 | type | `OutputSchema` |
| 65 | 0 | export type | `Output` |
| 67 | 0 | constant | `KAIROS_BRIEF_REFRESH_MS` |
| 88 | 0 | export function | `isBriefEntitled` |
| 126 | 0 | export function | `isBriefEnabled` |
| 136 | 0 | export constant | `BriefTool` |
| 142 | 1 | method/function body | `userFacingName` |
| 145 | 1 | get accessor | `inputSchema` |
| 148 | 1 | get accessor | `outputSchema` |

### `tools/BriefTool/prompt.ts`

- Source: `restored-src/src/tools/BriefTool/prompt.ts`
- Lines: 22
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BriefTool.
- Public surface: line 1 `BRIEF_TOOL_NAME`; line 2 `LEGACY_BRIEF_TOOL_NAME`; line 4 `DESCRIPTION`; line 6 `BRIEF_TOOL_PROMPT`; line 12 `BRIEF_PROACTIVE_SECTION`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `BRIEF_TOOL_NAME` |
| 2 | 0 | export constant | `LEGACY_BRIEF_TOOL_NAME` |
| 4 | 0 | export constant | `DESCRIPTION` |
| 6 | 0 | export constant | `BRIEF_TOOL_PROMPT` |
| 12 | 0 | export constant | `BRIEF_PROACTIVE_SECTION` |

### `tools/BriefTool/UI.tsx`

- Source: `restored-src/src/tools/BriefTool/UI.tsx`
- Lines: 100
- Role: Inference: Ink/React UI surface for tools/BriefTool.
- Public surface: line 12 `renderToolUseMessage`; line 15 `renderToolResultMessage`; line 72 `AttachmentList`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `renderToolUseMessage` |
| 15 | 0 | export function | `renderToolResultMessage` |
| 19 | 1 | function constant | `hasAttachments` |
| 69 | 0 | type | `AttachmentListProps` |
| 72 | 0 | export function | `AttachmentList` |
| 98 | 0 | function | `_temp` |

### `tools/BriefTool/upload.ts`

- Source: `restored-src/src/tools/BriefTool/upload.ts`
- Lines: 174
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/BriefTool.
- Public surface: line 83 `BriefUploadContext`; line 92 `uploadBriefAttachment`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | constant | `MAX_UPLOAD_BYTES` |
| 34 | 0 | constant | `UPLOAD_TIMEOUT_MS` |
| 43 | 0 | constant | `MIME_BY_EXT` |
| 51 | 0 | function | `guessMimeType` |
| 56 | 0 | function | `debug` |
| 69 | 0 | function | `getBridgeBaseUrl` |
| 79 | 0 | constant | `uploadResponseSchema` |
| 83 | 0 | export type | `BriefUploadContext` |
| 92 | 0 | export async function | `uploadBriefAttachment` |
| 148 | 4 | object function property | `validateStatus` |

### `tools/ConfigTool/ConfigTool.ts`

- Source: `restored-src/src/tools/ConfigTool/ConfigTool.ts`
- Lines: 467
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ConfigTool.
- Public surface: line 64 `Input`; line 65 `Output`; line 67 `ConfigTool`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 9 | 1 | type | `GlobalConfig` |
| 36 | 0 | constant | `inputSchema` |
| 49 | 0 | type | `InputSchema` |
| 51 | 0 | constant | `outputSchema` |
| 62 | 0 | type | `OutputSchema` |
| 64 | 0 | export type | `Input` |
| 65 | 0 | export type | `Output` |
| 67 | 0 | export constant | `ConfigTool` |
| 71 | 1 | method/function body | `description` |
| 436 | 0 | function | `getValue` |
| 455 | 0 | function | `buildNestedObject` |

### `tools/ConfigTool/constants.ts`

- Source: `restored-src/src/tools/ConfigTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ConfigTool.
- Public surface: line 1 `CONFIG_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `CONFIG_TOOL_NAME` |

### `tools/ConfigTool/prompt.ts`

- Source: `restored-src/src/tools/ConfigTool/prompt.ts`
- Lines: 93
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ConfigTool.
- Public surface: line 9 `DESCRIPTION`; line 14 `generatePrompt`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export constant | `DESCRIPTION` |
| 14 | 0 | export function | `generatePrompt` |
| 79 | 0 | function | `generateModelSection` |

### `tools/ConfigTool/supportedSettings.ts`

- Source: `restored-src/src/tools/ConfigTool/supportedSettings.ts`
- Lines: 211
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ConfigTool.
- Public surface: line 29 `SUPPORTED_SETTINGS`; line 188 `isSupported`; line 192 `getConfig`; line 196 `getAllKeys`; line 200 `getOptionsForSetting`; line 208 `getPath`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `SyncableAppStateKey` |
| 15 | 0 | type | `SettingConfig` |
| 29 | 0 | export constant | `SUPPORTED_SETTINGS` |
| 95 | 2 | object function property | `getOptions` |
| 104 | 2 | object function property | `validateOnWrite` |
| 105 | 2 | object function property | `formatOnRead` |
| 160 | 3 | object function property | `formatOnRead` |
| 188 | 0 | export function | `isSupported` |
| 192 | 0 | export function | `getConfig` |
| 196 | 0 | export function | `getAllKeys` |
| 200 | 0 | export function | `getOptionsForSetting` |
| 208 | 0 | export function | `getPath` |

### `tools/ConfigTool/UI.tsx`

- Source: `restored-src/src/tools/ConfigTool/UI.tsx`
- Lines: 37
- Role: Inference: Ink/React UI surface for tools/ConfigTool.
- Public surface: line 6 `renderToolUseMessage`; line 15 `renderToolResultMessage`; line 35 `renderToolUseRejectedMessage`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `renderToolUseMessage` |
| 15 | 0 | export function | `renderToolResultMessage` |
| 35 | 0 | export function | `renderToolUseRejectedMessage` |

### `tools/EnterPlanModeTool/constants.ts`

- Source: `restored-src/src/tools/EnterPlanModeTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/EnterPlanModeTool.
- Public surface: line 1 `ENTER_PLAN_MODE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `ENTER_PLAN_MODE_TOOL_NAME` |

### `tools/EnterPlanModeTool/EnterPlanModeTool.ts`

- Source: `restored-src/src/tools/EnterPlanModeTool/EnterPlanModeTool.ts`
- Lines: 126
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/EnterPlanModeTool.
- Public surface: line 34 `Output`; line 36 `EnterPlanModeTool`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `inputSchema` |
| 26 | 0 | type | `InputSchema` |
| 28 | 0 | constant | `outputSchema` |
| 33 | 0 | type | `OutputSchema` |
| 34 | 0 | export type | `Output` |
| 36 | 0 | export constant | `EnterPlanModeTool` |
| 40 | 1 | method/function body | `description` |
| 43 | 1 | method/function body | `prompt` |
| 46 | 1 | get accessor | `inputSchema` |
| 49 | 1 | get accessor | `outputSchema` |
| 52 | 1 | method/function body | `userFacingName` |
| 56 | 1 | method/function body | `isEnabled` |

### `tools/EnterPlanModeTool/prompt.ts`

- Source: `restored-src/src/tools/EnterPlanModeTool/prompt.ts`
- Lines: 170
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/EnterPlanModeTool.
- Public surface: line 166 `getEnterPlanModeToolPrompt`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `WHAT_HAPPENS_SECTION` |
| 16 | 0 | function | `getEnterPlanModeToolPromptExternal` |
| 101 | 0 | function | `getEnterPlanModeToolPromptAnt` |
| 166 | 0 | export function | `getEnterPlanModeToolPrompt` |

### `tools/EnterPlanModeTool/UI.tsx`

- Source: `restored-src/src/tools/EnterPlanModeTool/UI.tsx`
- Lines: 32
- Role: Inference: Ink/React UI surface for tools/EnterPlanModeTool.
- Public surface: line 9 `renderToolUseMessage`; line 12 `renderToolResultMessage`; line 27 `renderToolUseRejectedMessage`
- Internal dependencies: `relative` (5), `constants` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `renderToolUseMessage` |
| 12 | 0 | export function | `renderToolResultMessage` |
| 27 | 0 | export function | `renderToolUseRejectedMessage` |

### `tools/EnterWorktreeTool/constants.ts`

- Source: `restored-src/src/tools/EnterWorktreeTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/EnterWorktreeTool.
- Public surface: line 1 `ENTER_WORKTREE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `ENTER_WORKTREE_TOOL_NAME` |

### `tools/EnterWorktreeTool/EnterWorktreeTool.ts`

- Source: `restored-src/src/tools/EnterWorktreeTool/EnterWorktreeTool.ts`
- Lines: 127
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/EnterWorktreeTool.
- Public surface: line 50 `Output`; line 52 `EnterWorktreeTool`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `inputSchema` |
| 40 | 0 | type | `InputSchema` |
| 42 | 0 | constant | `outputSchema` |
| 49 | 0 | type | `OutputSchema` |
| 50 | 0 | export type | `Output` |
| 52 | 0 | export constant | `EnterWorktreeTool` |
| 56 | 1 | method/function body | `description` |
| 59 | 1 | method/function body | `prompt` |
| 62 | 1 | get accessor | `inputSchema` |
| 65 | 1 | get accessor | `outputSchema` |
| 68 | 1 | method/function body | `userFacingName` |
| 72 | 1 | method/function body | `toAutoClassifierInput` |

### `tools/EnterWorktreeTool/prompt.ts`

- Source: `restored-src/src/tools/EnterWorktreeTool/prompt.ts`
- Lines: 30
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/EnterWorktreeTool.
- Public surface: line 1 `getEnterWorktreeToolPrompt`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export function | `getEnterWorktreeToolPrompt` |

### `tools/EnterWorktreeTool/UI.tsx`

- Source: `restored-src/src/tools/EnterWorktreeTool/UI.tsx`
- Lines: 19
- Role: Inference: Ink/React UI surface for tools/EnterWorktreeTool.
- Public surface: line 7 `renderToolUseMessage`; line 10 `renderToolResultMessage`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `renderToolUseMessage` |
| 10 | 0 | export function | `renderToolResultMessage` |

### `tools/ExitPlanModeTool/constants.ts`

- Source: `restored-src/src/tools/ExitPlanModeTool/constants.ts`
- Lines: 2
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ExitPlanModeTool.
- Public surface: line 1 `EXIT_PLAN_MODE_TOOL_NAME`; line 2 `EXIT_PLAN_MODE_V2_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `EXIT_PLAN_MODE_TOOL_NAME` |
| 2 | 0 | export constant | `EXIT_PLAN_MODE_V2_TOOL_NAME` |

### `tools/ExitPlanModeTool/ExitPlanModeV2Tool.ts`

- Source: `restored-src/src/tools/ExitPlanModeTool/ExitPlanModeV2Tool.ts`
- Lines: 493
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ExitPlanModeTool.
- Public surface: line 75 `AllowedPrompt`; line 97 `_sdkInputSchema`; line 110 `outputSchema`; line 145 `Output`; line 147 `ExitPlanModeV2Tool`
- Internal dependencies: `relative` (21)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 1 | type | `Tool` |
| 52 | 0 | constant | `autoModeStateModule` |
| 55 | 0 | constant | `permissionSetupModule` |
| 64 | 0 | constant | `allowedPromptSchema` |
| 75 | 0 | export type | `AllowedPrompt` |
| 77 | 0 | constant | `inputSchema` |
| 90 | 0 | type | `InputSchema` |
| 97 | 0 | export constant | `_sdkInputSchema` |
| 110 | 0 | export constant | `outputSchema` |
| 143 | 0 | type | `OutputSchema` |
| 145 | 0 | export type | `Output` |
| 147 | 0 | export constant | `ExitPlanModeV2Tool` |

### `tools/ExitPlanModeTool/prompt.ts`

- Source: `restored-src/src/tools/ExitPlanModeTool/prompt.ts`
- Lines: 29
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ExitPlanModeTool.
- Public surface: line 6 `EXIT_PLAN_MODE_V2_TOOL_PROMPT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `ASK_USER_QUESTION_TOOL_NAME` |
| 6 | 0 | export constant | `EXIT_PLAN_MODE_V2_TOOL_PROMPT` |

### `tools/ExitPlanModeTool/UI.tsx`

- Source: `restored-src/src/tools/ExitPlanModeTool/UI.tsx`
- Lines: 81
- Role: Inference: Ink/React UI surface for tools/ExitPlanModeTool.
- Public surface: line 14 `renderToolUseMessage`; line 17 `renderToolResultMessage`; line 68 `renderToolUseRejectedMessage`
- Internal dependencies: `relative` (7), `components` (3), `constants` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export function | `renderToolUseMessage` |
| 17 | 0 | export function | `renderToolResultMessage` |
| 68 | 0 | export function | `renderToolUseRejectedMessage` |

### `tools/ExitWorktreeTool/constants.ts`

- Source: `restored-src/src/tools/ExitWorktreeTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ExitWorktreeTool.
- Public surface: line 1 `EXIT_WORKTREE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `EXIT_WORKTREE_TOOL_NAME` |

### `tools/ExitWorktreeTool/ExitWorktreeTool.ts`

- Source: `restored-src/src/tools/ExitWorktreeTool/ExitWorktreeTool.ts`
- Lines: 329
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ExitWorktreeTool.
- Public surface: line 60 `Output`; line 148 `ExitWorktreeTool`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | constant | `inputSchema` |
| 45 | 0 | type | `InputSchema` |
| 47 | 0 | constant | `outputSchema` |
| 59 | 0 | type | `OutputSchema` |
| 60 | 0 | export type | `Output` |
| 62 | 0 | type | `ChangeSummary` |
| 79 | 0 | async function | `countWorktreeChanges` |
| 122 | 0 | function | `restoreSessionToOriginalCwd` |
| 148 | 0 | export constant | `ExitWorktreeTool` |
| 152 | 1 | method/function body | `description` |
| 155 | 1 | method/function body | `prompt` |
| 158 | 1 | get accessor | `inputSchema` |

### `tools/ExitWorktreeTool/prompt.ts`

- Source: `restored-src/src/tools/ExitWorktreeTool/prompt.ts`
- Lines: 32
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ExitWorktreeTool.
- Public surface: line 1 `getExitWorktreeToolPrompt`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export function | `getExitWorktreeToolPrompt` |

### `tools/ExitWorktreeTool/UI.tsx`

- Source: `restored-src/src/tools/ExitWorktreeTool/UI.tsx`
- Lines: 24
- Role: Inference: Ink/React UI surface for tools/ExitWorktreeTool.
- Public surface: line 7 `renderToolUseMessage`; line 10 `renderToolResultMessage`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `renderToolUseMessage` |
| 10 | 0 | export function | `renderToolResultMessage` |

### `tools/FileEditTool/constants.ts`

- Source: `restored-src/src/tools/FileEditTool/constants.ts`
- Lines: 11
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool.
- Public surface: line 2 `FILE_EDIT_TOOL_NAME`; line 5 `CLAUDE_FOLDER_PERMISSION_PATTERN`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export constant | `FILE_EDIT_TOOL_NAME` |
| 5 | 0 | export constant | `CLAUDE_FOLDER_PERMISSION_PATTERN` |

### `tools/FileEditTool/FileEditTool.ts`

- Source: `restored-src/src/tools/FileEditTool/FileEditTool.ts`
- Lines: 625
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool.
- Public surface: line 86 `FileEditTool`
- Internal dependencies: `relative` (32), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 1 | type | `LineEndingType` |
| 41 | 1 | type | `ToolUseDiff` |
| 59 | 1 | type | `FileEditInput` |
| 60 | 1 | type | `FileEditOutput` |
| 84 | 0 | constant | `MAX_EDIT_FILE_SIZE` |
| 86 | 0 | export constant | `FileEditTool` |
| 91 | 1 | method/function body | `description` |
| 94 | 1 | method/function body | `prompt` |
| 99 | 1 | method/function body | `getActivityDescription` |
| 103 | 1 | get accessor | `inputSchema` |
| 106 | 1 | get accessor | `outputSchema` |
| 599 | 0 | function | `readFileForEdit` |

### `tools/FileEditTool/prompt.ts`

- Source: `restored-src/src/tools/FileEditTool/prompt.ts`
- Lines: 28
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool.
- Public surface: line 8 `getEditToolDescription`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | function | `getPreReadInstruction` |
| 8 | 0 | export function | `getEditToolDescription` |
| 12 | 0 | function | `getDefaultEditDescription` |

### `tools/FileEditTool/types.ts`

- Source: `restored-src/src/tools/FileEditTool/types.ts`
- Lines: 85
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool.
- Public surface: line 24 `FileEditInput`; line 27 `EditInput`; line 30 `FileEdit`; line 36 `hunkSchema`; line 46 `gitDiffSchema`; line 83 `FileEditOutput`; line 85 `inputSchema`; line 85 `outputSchema`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `inputSchema` |
| 20 | 0 | type | `InputSchema` |
| 24 | 0 | export type | `FileEditInput` |
| 27 | 0 | export type | `EditInput` |
| 30 | 0 | export type | `FileEdit` |
| 36 | 0 | export constant | `hunkSchema` |
| 46 | 0 | export constant | `gitDiffSchema` |
| 63 | 0 | constant | `outputSchema` |
| 81 | 0 | type | `OutputSchema` |
| 83 | 0 | export type | `FileEditOutput` |
| 85 | 0 | re-export | `inputSchema` |

### `tools/FileEditTool/UI.tsx`

- Source: `restored-src/src/tools/FileEditTool/UI.tsx`
- Lines: 288
- Role: Inference: Ink/React UI surface for tools/FileEditTool.
- Public surface: line 24 `userFacingName`; line 46 `getToolUseSummary`; line 57 `renderToolUseMessage`; line 77 `renderToolResultMessage`; line 92 `renderToolUseRejectedMessage`; line 128 `renderToolUseErrorMessage`
- Internal dependencies: `relative` (15), `components` (2), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function | `userFacingName` |
| 46 | 0 | export function | `getToolUseSummary` |
| 57 | 0 | export function | `renderToolUseMessage` |
| 77 | 0 | export function | `renderToolResultMessage` |
| 92 | 0 | export function | `renderToolUseRejectedMessage` |
| 128 | 0 | export function | `renderToolUseErrorMessage` |
| 155 | 0 | type | `RejectionDiffData` |
| 160 | 0 | function | `EditRejectionDiff` |
| 213 | 0 | function | `EditRejectionBody` |
| 241 | 0 | async function | `loadRejectionDiff` |

### `tools/FileEditTool/utils.ts`

- Source: `restored-src/src/tools/FileEditTool/utils.ts`
- Lines: 775
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool.
- Public surface: line 21 `LEFT_SINGLE_CURLY_QUOTE`; line 22 `RIGHT_SINGLE_CURLY_QUOTE`; line 23 `LEFT_DOUBLE_CURLY_QUOTE`; line 24 `RIGHT_DOUBLE_CURLY_QUOTE`; line 31 `normalizeQuotes`; line 44 `stripTrailingWhitespace`; line 73 `findActualString`; line 104 `preserveQuoteStyle`; line 206 `applyEditToFile`; line 234 `getPatchForEdit`; line 262 `getPatchForEdits`; line 362 `getSnippetForTwoFileDiff`; plus 6 more
- Internal dependencies: `relative` (4), `utils` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export constant | `LEFT_SINGLE_CURLY_QUOTE` |
| 22 | 0 | export constant | `RIGHT_SINGLE_CURLY_QUOTE` |
| 23 | 0 | export constant | `LEFT_DOUBLE_CURLY_QUOTE` |
| 24 | 0 | export constant | `RIGHT_DOUBLE_CURLY_QUOTE` |
| 31 | 0 | export function | `normalizeQuotes` |
| 44 | 0 | export function | `stripTrailingWhitespace` |
| 73 | 0 | export function | `findActualString` |
| 104 | 0 | export function | `preserveQuoteStyle` |
| 206 | 0 | export function | `applyEditToFile` |
| 234 | 0 | export function | `getPatchForEdit` |
| 262 | 0 | export function | `getPatchForEdits` |
| 362 | 0 | export function | `getSnippetForTwoFileDiff` |

### `tools/FileReadTool/FileReadTool.ts`

- Source: `restored-src/src/tools/FileReadTool/FileReadTool.ts`
- Lines: 1183
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileReadTool.
- Public surface: line 165 `registerFileReadListener`; line 175 `MaxFileReadTokenExceededError`; line 246 `Input`; line 335 `Output`; line 337 `FileReadTool`; line 729 `CYBER_RISK_MITIGATION_REMINDER`; line 1097 `readImageWithTokenBudget`
- Internal dependencies: `relative` (36)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 98 | 0 | constant | `BLOCKED_DEVICE_PATHS` |
| 162 | 0 | type | `FileReadListener` |
| 165 | 0 | export function | `registerFileReadListener` |
| 175 | 0 | export class | `MaxFileReadTokenExceededError` |
| 244 | 0 | type | `InputSchema` |
| 246 | 0 | export type | `Input` |
| 333 | 0 | type | `OutputSchema` |
| 335 | 0 | export type | `Output` |
| 337 | 0 | export constant | `FileReadTool` |
| 729 | 0 | export constant | `CYBER_RISK_MITIGATION_REMINDER` |
| 774 | 0 | type | `ImageResult` |
| 1097 | 0 | export async function | `readImageWithTokenBudget` |

### `tools/FileReadTool/imageProcessor.ts`

- Source: `restored-src/src/tools/FileReadTool/imageProcessor.ts`
- Lines: 94
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileReadTool.
- Public surface: line 4 `SharpInstance`; line 21 `SharpFunction`; line 37 `getImageProcessor`; line 74 `getImageCreator`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `SharpInstance` |
| 5 | 1 | method/function body | `metadata` |
| 18 | 1 | interface/type method signature | `toBuffer` |
| 21 | 0 | export type | `SharpFunction` |
| 23 | 0 | type | `SharpCreatorOptions` |
| 32 | 0 | type | `SharpCreator` |
| 34 | 0 | constant | `imageProcessorModule` |
| 35 | 0 | constant | `imageCreatorModule` |
| 37 | 0 | export async function | `getImageProcessor` |
| 74 | 0 | export async function | `getImageCreator` |
| 88 | 0 | type | `MaybeDefault` |
| 90 | 0 | function | `unwrapDefault` |

### `tools/FileReadTool/limits.ts`

- Source: `restored-src/src/tools/FileReadTool/limits.ts`
- Lines: 92
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileReadTool.
- Public surface: line 18 `DEFAULT_MAX_OUTPUT_TOKENS`; line 35 `FileReadingLimits`; line 53 `getDefaultFileReadingLimits`
- Internal dependencies: `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export constant | `DEFAULT_MAX_OUTPUT_TOKENS` |
| 24 | 0 | function | `getEnvMaxTokens` |
| 35 | 0 | export type | `FileReadingLimits` |
| 53 | 0 | export function constant | `getDefaultFileReadingLimits` |

### `tools/FileReadTool/prompt.ts`

- Source: `restored-src/src/tools/FileReadTool/prompt.ts`
- Lines: 49
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileReadTool.
- Public surface: line 5 `FILE_READ_TOOL_NAME`; line 7 `FILE_UNCHANGED_STUB`; line 10 `MAX_LINES_TO_READ`; line 12 `DESCRIPTION`; line 14 `LINE_FORMAT_INSTRUCTION`; line 17 `OFFSET_INSTRUCTION_DEFAULT`; line 20 `OFFSET_INSTRUCTION_TARGETED`; line 27 `renderPromptTemplate`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export constant | `FILE_READ_TOOL_NAME` |
| 7 | 0 | export constant | `FILE_UNCHANGED_STUB` |
| 10 | 0 | export constant | `MAX_LINES_TO_READ` |
| 12 | 0 | export constant | `DESCRIPTION` |
| 14 | 0 | export constant | `LINE_FORMAT_INSTRUCTION` |
| 17 | 0 | export constant | `OFFSET_INSTRUCTION_DEFAULT` |
| 20 | 0 | export constant | `OFFSET_INSTRUCTION_TARGETED` |
| 27 | 0 | export function | `renderPromptTemplate` |

### `tools/FileReadTool/UI.tsx`

- Source: `restored-src/src/tools/FileReadTool/UI.tsx`
- Lines: 184
- Role: Inference: Ink/React UI surface for tools/FileReadTool.
- Public surface: line 30 `renderToolUseMessage`; line 66 `renderToolUseTag`; line 77 `renderToolResultMessage`; line 144 `renderToolUseErrorMessage`; line 165 `userFacingName`; line 174 `getToolUseSummary`
- Internal dependencies: `relative` (9), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | function | `getAgentOutputTaskId` |
| 30 | 0 | export function | `renderToolUseMessage` |
| 66 | 0 | export function | `renderToolUseTag` |
| 77 | 0 | export function | `renderToolResultMessage` |
| 144 | 0 | export function | `renderToolUseErrorMessage` |
| 165 | 0 | export function | `userFacingName` |
| 174 | 0 | export function | `getToolUseSummary` |

### `tools/FileWriteTool/FileWriteTool.ts`

- Source: `restored-src/src/tools/FileWriteTool/FileWriteTool.ts`
- Lines: 434
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileWriteTool.
- Public surface: line 91 `Output`; line 92 `FileWriteToolInput`; line 94 `FileWriteTool`
- Internal dependencies: `relative` (29), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 1 | type | `ToolUseDiff` |
| 56 | 0 | constant | `inputSchema` |
| 66 | 0 | type | `InputSchema` |
| 68 | 0 | constant | `outputSchema` |
| 89 | 0 | type | `OutputSchema` |
| 91 | 0 | export type | `Output` |
| 92 | 0 | export type | `FileWriteToolInput` |
| 94 | 0 | export constant | `FileWriteTool` |
| 99 | 1 | method/function body | `description` |
| 104 | 1 | method/function body | `getActivityDescription` |
| 108 | 1 | method/function body | `prompt` |
| 113 | 1 | get accessor | `inputSchema` |

### `tools/FileWriteTool/prompt.ts`

- Source: `restored-src/src/tools/FileWriteTool/prompt.ts`
- Lines: 18
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/FileWriteTool.
- Public surface: line 3 `FILE_WRITE_TOOL_NAME`; line 4 `DESCRIPTION`; line 10 `getWriteToolDescription`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `FILE_WRITE_TOOL_NAME` |
| 4 | 0 | export constant | `DESCRIPTION` |
| 6 | 0 | function | `getPreReadInstruction` |
| 10 | 0 | export function | `getWriteToolDescription` |

### `tools/FileWriteTool/UI.tsx`

- Source: `restored-src/src/tools/FileWriteTool/UI.tsx`
- Lines: 404
- Role: Inference: Ink/React UI surface for tools/FileWriteTool.
- Public surface: line 35 `countLines`; line 128 `userFacingName`; line 142 `isResultTruncated`; line 156 `getToolUseSummary`; line 165 `renderToolUseMessage`; line 184 `renderToolUseRejectedMessage`; line 350 `renderToolUseErrorMessage`; line 362 `renderToolResultMessage`
- Internal dependencies: `relative` (17), `components` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | constant | `MAX_LINES_TO_RENDER` |
| 29 | 0 | constant | `EOL` |
| 35 | 0 | export function | `countLines` |
| 39 | 0 | function | `FileWriteToolCreatedMessage` |
| 128 | 0 | export function | `userFacingName` |
| 142 | 0 | export function | `isResultTruncated` |
| 156 | 0 | export function | `getToolUseSummary` |
| 165 | 0 | export function | `renderToolUseMessage` |
| 184 | 0 | export function | `renderToolUseRejectedMessage` |
| 199 | 0 | type | `RejectionDiffData` |
| 350 | 0 | export function | `renderToolUseErrorMessage` |
| 362 | 0 | export function | `renderToolResultMessage` |

### `tools/GlobTool/GlobTool.ts`

- Source: `restored-src/src/tools/GlobTool/GlobTool.ts`
- Lines: 198
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/GlobTool.
- Public surface: line 55 `Output`; line 57 `GlobTool`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | constant | `inputSchema` |
| 37 | 0 | type | `InputSchema` |
| 39 | 0 | constant | `outputSchema` |
| 53 | 0 | type | `OutputSchema` |
| 55 | 0 | export type | `Output` |
| 57 | 0 | export constant | `GlobTool` |
| 61 | 1 | method/function body | `description` |
| 66 | 1 | method/function body | `getActivityDescription` |
| 70 | 1 | get accessor | `inputSchema` |
| 73 | 1 | get accessor | `outputSchema` |
| 76 | 1 | method/function body | `isConcurrencySafe` |
| 79 | 1 | method/function body | `isReadOnly` |

### `tools/GlobTool/prompt.ts`

- Source: `restored-src/src/tools/GlobTool/prompt.ts`
- Lines: 7
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/GlobTool.
- Public surface: line 1 `GLOB_TOOL_NAME`; line 3 `DESCRIPTION`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `GLOB_TOOL_NAME` |
| 3 | 0 | export constant | `DESCRIPTION` |

### `tools/GlobTool/UI.tsx`

- Source: `restored-src/src/tools/GlobTool/UI.tsx`
- Lines: 62
- Role: Inference: Ink/React UI surface for tools/GlobTool.
- Public surface: line 11 `userFacingName`; line 14 `renderToolUseMessage`; line 33 `renderToolUseErrorMessage`; line 53 `renderToolResultMessage`; line 54 `getToolUseSummary`
- Internal dependencies: `relative` (6), `components` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `userFacingName` |
| 14 | 0 | export function | `renderToolUseMessage` |
| 33 | 0 | export function | `renderToolUseErrorMessage` |
| 53 | 0 | export constant | `renderToolResultMessage` |
| 54 | 0 | export function | `getToolUseSummary` |

### `tools/GrepTool/GrepTool.ts`

- Source: `restored-src/src/tools/GrepTool/GrepTool.ts`
- Lines: 577
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/GrepTool.
- Public surface: line 160 `GrepTool`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | constant | `inputSchema` |
| 91 | 0 | type | `InputSchema` |
| 95 | 0 | constant | `VCS_DIRECTORIES_TO_EXCLUDE` |
| 108 | 0 | constant | `DEFAULT_HEAD_LIMIT` |
| 110 | 0 | function | `applyHeadLimit` |
| 134 | 0 | function | `formatLimitInfo` |
| 144 | 0 | constant | `outputSchema` |
| 156 | 0 | type | `OutputSchema` |
| 158 | 0 | type | `Output` |
| 160 | 0 | export constant | `GrepTool` |
| 166 | 1 | method/function body | `description` |
| 169 | 1 | method/function body | `userFacingName` |

### `tools/GrepTool/prompt.ts`

- Source: `restored-src/src/tools/GrepTool/prompt.ts`
- Lines: 18
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/GrepTool.
- Public surface: line 4 `GREP_TOOL_NAME`; line 6 `getDescription`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `GREP_TOOL_NAME` |
| 6 | 0 | export function | `getDescription` |

### `tools/GrepTool/UI.tsx`

- Source: `restored-src/src/tools/GrepTool/UI.tsx`
- Lines: 200
- Role: Inference: Ink/React UI surface for tools/GrepTool.
- Public surface: line 127 `renderToolUseMessage`; line 147 `renderToolUseErrorMessage`; line 165 `renderToolResultMessage`; line 188 `getToolUseSummary`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | function | `SearchResultSummary` |
| 119 | 0 | type | `Output` |
| 127 | 0 | export function | `renderToolUseMessage` |
| 147 | 0 | export function | `renderToolUseErrorMessage` |
| 165 | 0 | export function | `renderToolResultMessage` |
| 188 | 0 | export function | `getToolUseSummary` |

### `tools/ListMcpResourcesTool/ListMcpResourcesTool.ts`

- Source: `restored-src/src/tools/ListMcpResourcesTool/ListMcpResourcesTool.ts`
- Lines: 123
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ListMcpResourcesTool.
- Public surface: line 38 `Output`; line 40 `ListMcpResourcesTool`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `inputSchema` |
| 23 | 0 | type | `InputSchema` |
| 25 | 0 | constant | `outputSchema` |
| 36 | 0 | type | `OutputSchema` |
| 38 | 0 | export type | `Output` |
| 40 | 0 | export constant | `ListMcpResourcesTool` |
| 41 | 1 | method/function body | `isConcurrencySafe` |
| 44 | 1 | method/function body | `isReadOnly` |
| 47 | 1 | method/function body | `toAutoClassifierInput` |
| 54 | 1 | method/function body | `description` |
| 57 | 1 | method/function body | `prompt` |
| 60 | 1 | get accessor | `inputSchema` |

### `tools/ListMcpResourcesTool/prompt.ts`

- Source: `restored-src/src/tools/ListMcpResourcesTool/prompt.ts`
- Lines: 20
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ListMcpResourcesTool.
- Public surface: line 1 `LIST_MCP_RESOURCES_TOOL_NAME`; line 3 `DESCRIPTION`; line 12 `PROMPT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `LIST_MCP_RESOURCES_TOOL_NAME` |
| 3 | 0 | export constant | `DESCRIPTION` |
| 12 | 0 | export constant | `PROMPT` |

### `tools/ListMcpResourcesTool/UI.tsx`

- Source: `restored-src/src/tools/ListMcpResourcesTool/UI.tsx`
- Lines: 28
- Role: Inference: Ink/React UI surface for tools/ListMcpResourcesTool.
- Public surface: line 9 `renderToolUseMessage`; line 14 `renderToolResultMessage`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `renderToolUseMessage` |
| 14 | 0 | export function | `renderToolResultMessage` |

### `tools/LSPTool/formatters.ts`

- Source: `restored-src/src/tools/LSPTool/formatters.ts`
- Lines: 592
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool.
- Public surface: line 127 `formatGoToDefinitionResult`; line 174 `formatFindReferencesResult`; line 253 `formatHoverResult`; line 340 `formatDocumentSymbolResult`; line 371 `formatWorkspaceSymbolResult`; line 455 `formatPrepareCallHierarchyResult`; line 478 `formatIncomingCallsResult`; line 538 `formatOutgoingCallsResult`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | function | `formatUri` |
| 78 | 0 | function | `groupByFile` |
| 99 | 0 | function | `formatLocation` |
| 109 | 0 | function | `locationLinkToLocation` |
| 127 | 0 | export function | `formatGoToDefinitionResult` |
| 174 | 0 | export function | `formatFindReferencesResult` |
| 253 | 0 | export function | `formatHoverResult` |
| 340 | 0 | export function | `formatDocumentSymbolResult` |
| 371 | 0 | export function | `formatWorkspaceSymbolResult` |
| 455 | 0 | export function | `formatPrepareCallHierarchyResult` |
| 478 | 0 | export function | `formatIncomingCallsResult` |
| 538 | 0 | export function | `formatOutgoingCallsResult` |

### `tools/LSPTool/LSPTool.ts`

- Source: `restored-src/src/tools/LSPTool/LSPTool.ts`
- Lines: 860
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool.
- Public surface: line 124 `Output`; line 125 `Input`; line 127 `LSPTool`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 53 | 0 | constant | `MAX_LSP_FILE_SIZE_BYTES` |
| 59 | 0 | constant | `inputSchema` |
| 87 | 0 | type | `InputSchema` |
| 89 | 0 | constant | `outputSchema` |
| 122 | 0 | type | `OutputSchema` |
| 124 | 0 | export type | `Output` |
| 125 | 0 | export type | `Input` |
| 127 | 0 | export constant | `LSPTool` |
| 427 | 0 | function | `getMethodAndParams` |
| 518 | 0 | function | `countSymbols` |
| 531 | 0 | function | `countUniqueFiles` |
| 538 | 0 | function | `uriToFilePath` |

### `tools/LSPTool/prompt.ts`

- Source: `restored-src/src/tools/LSPTool/prompt.ts`
- Lines: 21
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool.
- Public surface: line 1 `LSP_TOOL_NAME`; line 3 `DESCRIPTION`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `LSP_TOOL_NAME` |
| 3 | 0 | export constant | `DESCRIPTION` |

### `tools/LSPTool/schemas.ts`

- Source: `restored-src/src/tools/LSPTool/schemas.ts`
- Lines: 215
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool.
- Public surface: line 8 `lspToolInputSchema`; line 196 `LSPToolInput`; line 201 `isValidLSPOperation`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `lspToolInputSchema` |
| 196 | 0 | export type | `LSPToolInput` |
| 201 | 0 | export function | `isValidLSPOperation` |

### `tools/LSPTool/symbolContext.ts`

- Source: `restored-src/src/tools/LSPTool/symbolContext.ts`
- Lines: 90
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool.
- Public surface: line 21 `getSymbolAtPosition`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `MAX_READ_BYTES` |
| 21 | 0 | export function | `getSymbolAtPosition` |

### `tools/LSPTool/UI.tsx`

- Source: `restored-src/src/tools/LSPTool/UI.tsx`
- Lines: 227
- Role: Inference: Ink/React UI surface for tools/LSPTool.
- Public surface: line 160 `userFacingName`; line 163 `renderToolUseMessage`; line 200 `renderToolUseErrorMessage`; line 212 `renderToolResultMessage`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 61 | 0 | function | `LSPResultSummary` |
| 160 | 0 | export function | `userFacingName` |
| 163 | 0 | export function | `renderToolUseMessage` |
| 200 | 0 | export function | `renderToolUseErrorMessage` |
| 212 | 0 | export function | `renderToolResultMessage` |

### `tools/McpAuthTool/McpAuthTool.ts`

- Source: `restored-src/src/tools/McpAuthTool/McpAuthTool.ts`
- Lines: 215
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/McpAuthTool.
- Public surface: line 26 `McpAuthOutput`; line 49 `createMcpAuthTool`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `inputSchema` |
| 24 | 0 | type | `InputSchema` |
| 26 | 0 | export type | `McpAuthOutput` |
| 32 | 0 | function | `getConfigUrl` |
| 49 | 0 | export function | `createMcpAuthTool` |
| 66 | 2 | object function property | `isEnabled` |
| 67 | 2 | object function property | `isConcurrencySafe` |
| 68 | 2 | object function property | `isReadOnly` |
| 69 | 2 | object function property | `toAutoClassifierInput` |
| 70 | 2 | object function property | `userFacingName` |
| 72 | 2 | object function property | `renderToolUseMessage` |
| 73 | 2 | method/function body | `description` |

### `tools/MCPTool/classifyForCollapse.ts`

- Source: `restored-src/src/tools/MCPTool/classifyForCollapse.ts`
- Lines: 604
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/MCPTool.
- Public surface: line 595 `classifyMcpToolForCollapse`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `SEARCH_TOOLS` |
| 142 | 0 | constant | `READ_TOOLS` |
| 588 | 0 | function | `normalize` |
| 595 | 0 | export function | `classifyMcpToolForCollapse` |

### `tools/MCPTool/MCPTool.ts`

- Source: `restored-src/src/tools/MCPTool/MCPTool.ts`
- Lines: 77
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/MCPTool.
- Public surface: line 14 `inputSchema`; line 17 `outputSchema`; line 22 `Output`; line 25 `MCPProgress`; line 27 `MCPTool`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export constant | `inputSchema` |
| 15 | 0 | type | `InputSchema` |
| 17 | 0 | export constant | `outputSchema` |
| 20 | 0 | type | `OutputSchema` |
| 22 | 0 | export type | `Output` |
| 25 | 0 | type re-export | `MCPProgress` |
| 27 | 0 | export constant | `MCPTool` |
| 30 | 1 | method/function body | `isOpenWorld` |
| 37 | 1 | method/function body | `description` |
| 41 | 1 | method/function body | `prompt` |
| 44 | 1 | get accessor | `inputSchema` |
| 47 | 1 | get accessor | `outputSchema` |

### `tools/MCPTool/prompt.ts`

- Source: `restored-src/src/tools/MCPTool/prompt.ts`
- Lines: 3
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/MCPTool.
- Public surface: line 2 `PROMPT`; line 3 `DESCRIPTION`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export constant | `PROMPT` |
| 3 | 0 | export constant | `DESCRIPTION` |

### `tools/MCPTool/UI.tsx`

- Source: `restored-src/src/tools/MCPTool/UI.tsx`
- Lines: 402
- Role: Inference: Ink/React UI surface for tools/MCPTool.
- Public surface: line 41 `renderToolUseMessage`; line 57 `renderToolUseProgressMessage`; line 91 `renderToolResultMessage`; line 298 `tryFlattenJson`; line 327 `tryUnwrapTextPayload`; line 372 `trySlackSendCompact`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `MCP_OUTPUT_WARNING_THRESHOLD_TOKENS` |
| 26 | 0 | constant | `MAX_INPUT_VALUE_CHARS` |
| 30 | 0 | constant | `MAX_FLAT_JSON_KEYS` |
| 33 | 0 | constant | `MAX_FLAT_JSON_CHARS` |
| 36 | 0 | constant | `MAX_JSON_PARSE_CHARS` |
| 40 | 0 | constant | `UNWRAP_MIN_STRING_LEN` |
| 41 | 0 | export function | `renderToolUseMessage` |
| 57 | 0 | export function | `renderToolUseProgressMessage` |
| 91 | 0 | export function | `renderToolResultMessage` |
| 298 | 0 | export function | `tryFlattenJson` |
| 327 | 0 | export function | `tryUnwrapTextPayload` |
| 372 | 0 | export function | `trySlackSendCompact` |

### `tools/NotebookEditTool/constants.ts`

- Source: `restored-src/src/tools/NotebookEditTool/constants.ts`
- Lines: 2
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/NotebookEditTool.
- Public surface: line 2 `NOTEBOOK_EDIT_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export constant | `NOTEBOOK_EDIT_TOOL_NAME` |

### `tools/NotebookEditTool/NotebookEditTool.ts`

- Source: `restored-src/src/tools/NotebookEditTool/NotebookEditTool.ts`
- Lines: 490
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/NotebookEditTool.
- Public surface: line 30 `inputSchema`; line 60 `outputSchema`; line 88 `Output`; line 90 `NotebookEditTool`
- Internal dependencies: `relative` (15), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export constant | `inputSchema` |
| 58 | 0 | type | `InputSchema` |
| 60 | 0 | export constant | `outputSchema` |
| 86 | 0 | type | `OutputSchema` |
| 88 | 0 | export type | `Output` |
| 90 | 0 | export constant | `NotebookEditTool` |
| 95 | 1 | method/function body | `description` |
| 98 | 1 | method/function body | `prompt` |
| 101 | 1 | method/function body | `userFacingName` |
| 105 | 1 | method/function body | `getActivityDescription` |
| 109 | 1 | get accessor | `inputSchema` |
| 112 | 1 | get accessor | `outputSchema` |

### `tools/NotebookEditTool/prompt.ts`

- Source: `restored-src/src/tools/NotebookEditTool/prompt.ts`
- Lines: 3
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/NotebookEditTool.
- Public surface: line 1 `DESCRIPTION`; line 3 `PROMPT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `DESCRIPTION` |
| 3 | 0 | export constant | `PROMPT` |

### `tools/NotebookEditTool/UI.tsx`

- Source: `restored-src/src/tools/NotebookEditTool/UI.tsx`
- Lines: 92
- Role: Inference: Ink/React UI surface for tools/NotebookEditTool.
- Public surface: line 16 `getToolUseSummary`; line 22 `renderToolUseMessage`; line 48 `renderToolUseRejectedMessage`; line 60 `renderToolUseErrorMessage`; line 72 `renderToolResultMessage`
- Internal dependencies: `relative` (9), `utils` (2), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `getToolUseSummary` |
| 22 | 0 | export function | `renderToolUseMessage` |
| 48 | 0 | export function | `renderToolUseRejectedMessage` |
| 60 | 0 | export function | `renderToolUseErrorMessage` |
| 72 | 0 | export function | `renderToolResultMessage` |

### `tools/PowerShellTool/clmTypes.ts`

- Source: `restored-src/src/tools/PowerShellTool/clmTypes.ts`
- Lines: 211
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 18 `CLM_ALLOWED_TYPES`; line 194 `normalizeTypeName`; line 209 `isClmAllowedType`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export constant | `CLM_ALLOWED_TYPES` |
| 194 | 0 | export function | `normalizeTypeName` |
| 209 | 0 | export function | `isClmAllowedType` |

### `tools/PowerShellTool/commandSemantics.ts`

- Source: `restored-src/src/tools/PowerShellTool/commandSemantics.ts`
- Lines: 142
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 20 `CommandSemantic`; line 130 `interpretCommandResult`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | export type | `CommandSemantic` |
| 32 | 0 | function constant | `DEFAULT_SEMANTIC` |
| 41 | 0 | function constant | `GREP_SEMANTIC` |
| 62 | 0 | constant | `COMMAND_SEMANTICS` |
| 100 | 0 | function | `extractBaseCommand` |
| 121 | 0 | function | `heuristicallyExtractBaseCommand` |
| 130 | 0 | export function | `interpretCommandResult` |

### `tools/PowerShellTool/commonParameters.ts`

- Source: `restored-src/src/tools/PowerShellTool/commonParameters.ts`
- Lines: 30
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 12 `COMMON_SWITCHES`; line 14 `COMMON_VALUE_PARAMS`; line 27 `COMMON_PARAMETERS`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export constant | `COMMON_SWITCHES` |
| 14 | 0 | export constant | `COMMON_VALUE_PARAMS` |
| 27 | 0 | export constant | `COMMON_PARAMETERS` |

### `tools/PowerShellTool/destructiveCommandWarning.ts`

- Source: `restored-src/src/tools/PowerShellTool/destructiveCommandWarning.ts`
- Lines: 109
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 102 `getDestructiveCommandWarning`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `DestructivePattern` |
| 12 | 0 | constant | `DESTRUCTIVE_PATTERNS` |
| 102 | 0 | export function | `getDestructiveCommandWarning` |

### `tools/PowerShellTool/gitSafety.ts`

- Source: `restored-src/src/tools/PowerShellTool/gitSafety.ts`
- Lines: 176
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 139 `isGitInternalPathPS`; line 158 `isDotGitPathPS`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | function | `resolveCwdReentry` |
| 48 | 0 | function | `normalizeGitPathArg` |
| 89 | 0 | constant | `GIT_INTERNAL_PREFIXES` |
| 106 | 0 | function | `resolveEscapingPathToCwdRelative` |
| 124 | 0 | function | `matchesGitInternalPrefix` |
| 139 | 0 | export function | `isGitInternalPathPS` |
| 158 | 0 | export function | `isDotGitPathPS` |
| 170 | 0 | function | `matchesDotGitPrefix` |

### `tools/PowerShellTool/modeValidation.ts`

- Source: `restored-src/src/tools/PowerShellTool/modeValidation.ts`
- Lines: 404
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 82 `isSymlinkCreatingCommand`; line 132 `checkPermissionMode`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | constant | `ACCEPT_EDITS_ALLOWED_CMDLETS` |
| 40 | 0 | function | `isAcceptEditsAllowedCmdlet` |
| 56 | 0 | constant | `LINK_ITEM_TYPES` |
| 64 | 0 | function | `isItemTypeParamAbbrev` |
| 82 | 0 | export function | `isSymlinkCreatingCommand` |
| 132 | 0 | export function | `checkPermissionMode` |

### `tools/PowerShellTool/pathValidation.ts`

- Source: `restored-src/src/tools/PowerShellTool/pathValidation.ts`
- Lines: 2049
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 840 `isDangerousRemovalRawPath`; line 848 `dangerousRemovalDeny`; line 1528 `checkPathConstraints`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 46 | 0 | constant | `MAX_DIRS_TO_LIST` |
| 50 | 0 | constant | `GLOB_PATTERN_REGEX` |
| 52 | 0 | type | `FileOperationType` |
| 54 | 0 | type | `PathCheckResult` |
| 59 | 0 | type | `ResolvedPathCheckResult` |
| 88 | 0 | type | `CmdletPathConfig` |
| 124 | 0 | constant | `CMDLET_PATH_CONFIG` |
| 772 | 0 | function | `matchesParam` |
| 793 | 0 | function | `hasComplexColonValue` |
| 840 | 0 | export function | `isDangerousRemovalRawPath` |
| 848 | 0 | export function | `dangerousRemovalDeny` |
| 1528 | 0 | export function | `checkPathConstraints` |

### `tools/PowerShellTool/powershellPermissions.ts`

- Source: `restored-src/src/tools/PowerShellTool/powershellPermissions.ts`
- Lines: 1648
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 132 `powershellPermissionRule`; line 385 `powershellToolCheckExactMatchPermission`; line 435 `powershellToolCheckPermission`; line 639 `powershellToolHasPermission`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 62 | 0 | constant | `PS_ASSIGN_PREFIX_RE` |
| 70 | 0 | constant | `GIT_SAFETY_WRITE_CMDLETS` |
| 96 | 0 | constant | `GIT_SAFETY_ARCHIVE_EXTRACTORS` |
| 118 | 0 | async function | `extractCommandName` |
| 132 | 0 | export function | `powershellPermissionRule` |
| 150 | 0 | function | `suggestionForExactCommand` |
| 160 | 0 | type | `PowerShellInput` |
| 170 | 0 | function | `filterRulesByContentsMatchingInput` |
| 385 | 0 | export function | `powershellToolCheckExactMatchPermission` |
| 435 | 0 | export function | `powershellToolCheckPermission` |
| 519 | 0 | type | `SubCommandInfo` |
| 639 | 0 | export async function | `powershellToolHasPermission` |

### `tools/PowerShellTool/powershellSecurity.ts`

- Source: `restored-src/src/tools/PowerShellTool/powershellSecurity.ts`
- Lines: 1090
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 1042 `powershellCommandIsSafe`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | type | `PowerShellSecurityResult` |
| 35 | 0 | constant | `POWERSHELL_EXECUTABLES` |
| 46 | 0 | function | `isPowerShellExecutable` |
| 67 | 0 | constant | `PS_ALT_PARAM_PREFIXES` |
| 83 | 0 | function | `psExeHasParamAbbreviation` |
| 106 | 0 | function | `checkInvokeExpression` |
| 143 | 0 | function | `checkDynamicCommandName` |
| 166 | 0 | function | `checkEncodedCommand` |
| 192 | 0 | function | `checkPwshCommandOrFile` |
| 216 | 0 | constant | `DOWNLOADER_NAMES` |
| 225 | 0 | function | `isDownloader` |
| 1042 | 0 | export function | `powershellCommandIsSafe` |

### `tools/PowerShellTool/PowerShellTool.tsx`

- Source: `restored-src/src/tools/PowerShellTool/PowerShellTool.tsx`
- Lines: 1000
- Role: Inference: React component or UI helper for tools/PowerShellTool.
- Public surface: line 189 `detectBlockedSleepPattern`; line 244 `PowerShellToolInput`; line 258 `Out`; line 260 `PowerShellProgress`; line 272 `PowerShellTool`
- Internal dependencies: `relative` (38), `hooks` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 48 | 0 | constant | `EOL` |
| 54 | 0 | constant | `PS_SEARCH_COMMANDS` |
| 67 | 0 | constant | `PS_READ_COMMANDS` |
| 93 | 0 | constant | `PS_SEMANTIC_NEUTRAL_COMMANDS` |
| 101 | 0 | function | `isSearchOrReadPowerShellCommand` |
| 159 | 0 | constant | `PROGRESS_THRESHOLD_MS` |
| 189 | 0 | export function | `detectBlockedSleepPattern` |
| 240 | 0 | type | `InputSchema` |
| 244 | 0 | export type | `PowerShellToolInput` |
| 257 | 0 | type | `OutputSchema` |
| 258 | 0 | export type | `Out` |
| 272 | 0 | export constant | `PowerShellTool` |

### `tools/PowerShellTool/prompt.ts`

- Source: `restored-src/src/tools/PowerShellTool/prompt.ts`
- Lines: 145
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 18 `getDefaultTimeoutMs`; line 22 `getMaxTimeoutMs`; line 73 `getPrompt`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `PowerShellEdition` |
| 18 | 0 | export function | `getDefaultTimeoutMs` |
| 22 | 0 | export function | `getMaxTimeoutMs` |
| 26 | 0 | function | `getBackgroundUsageNote` |
| 33 | 0 | function | `getSleepGuidance` |
| 51 | 0 | function | `getEditionSection` |
| 73 | 0 | export async function | `getPrompt` |

### `tools/PowerShellTool/readOnlyValidation.ts`

- Source: `restored-src/src/tools/PowerShellTool/readOnlyValidation.ts`
- Lines: 1823
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 76 `argLeaksValue`; line 129 `CMDLET_ALLOWLIST`; line 984 `resolveToCanonical`; line 1017 `isCwdChangingCmdlet`; line 1038 `isSafeOutputCommand`; line 1052 `isAllowlistedPipelineTail`; line 1072 `isProvablySafeStatement`; line 1112 `hasSyncSecurityConcerns`; line 1168 `isReadOnlyCommand`; line 1310 `isAllowlistedCommand`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `ParsedStatement` |
| 32 | 0 | constant | `DOTNET_READ_ONLY_FLAGS` |
| 39 | 0 | type | `CommandConfig` |
| 76 | 0 | export function | `argLeaksValue` |
| 129 | 2 | export constant | `CMDLET_ALLOWLIST` |
| 984 | 2 | export function | `resolveToCanonical` |
| 1017 | 2 | export function | `isCwdChangingCmdlet` |
| 1038 | 2 | export function | `isSafeOutputCommand` |
| 1052 | 2 | export function | `isAllowlistedPipelineTail` |
| 1072 | 2 | export function | `isProvablySafeStatement` |
| 1168 | 1 | export function | `isReadOnlyCommand` |
| 1310 | 1 | export function | `isAllowlistedCommand` |

### `tools/PowerShellTool/toolName.ts`

- Source: `restored-src/src/tools/PowerShellTool/toolName.ts`
- Lines: 2
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool.
- Public surface: line 2 `POWERSHELL_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export constant | `POWERSHELL_TOOL_NAME` |

### `tools/PowerShellTool/UI.tsx`

- Source: `restored-src/src/tools/PowerShellTool/UI.tsx`
- Lines: 130
- Role: Inference: Ink/React UI surface for tools/PowerShellTool.
- Public surface: line 19 `renderToolUseMessage`; line 50 `renderToolUseProgressMessage`; line 73 `renderToolUseQueuedMessage`; line 78 `renderToolResultMessage`; line 120 `renderToolUseErrorMessage`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `MAX_COMMAND_DISPLAY_LINES` |
| 18 | 0 | constant | `MAX_COMMAND_DISPLAY_CHARS` |
| 19 | 0 | export function | `renderToolUseMessage` |
| 50 | 0 | export function | `renderToolUseProgressMessage` |
| 73 | 0 | export function | `renderToolUseQueuedMessage` |
| 78 | 0 | export function | `renderToolResultMessage` |
| 120 | 0 | export function | `renderToolUseErrorMessage` |

### `tools/ReadMcpResourceTool/prompt.ts`

- Source: `restored-src/src/tools/ReadMcpResourceTool/prompt.ts`
- Lines: 16
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ReadMcpResourceTool.
- Public surface: line 1 `DESCRIPTION`; line 10 `PROMPT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `DESCRIPTION` |
| 10 | 0 | export constant | `PROMPT` |

### `tools/ReadMcpResourceTool/ReadMcpResourceTool.ts`

- Source: `restored-src/src/tools/ReadMcpResourceTool/ReadMcpResourceTool.ts`
- Lines: 158
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ReadMcpResourceTool.
- Public surface: line 22 `inputSchema`; line 30 `outputSchema`; line 47 `Output`; line 49 `ReadMcpResourceTool`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `ReadResourceResult` |
| 22 | 0 | export constant | `inputSchema` |
| 28 | 0 | type | `InputSchema` |
| 30 | 0 | export constant | `outputSchema` |
| 45 | 0 | type | `OutputSchema` |
| 47 | 0 | export type | `Output` |
| 49 | 0 | export constant | `ReadMcpResourceTool` |
| 50 | 1 | method/function body | `isConcurrencySafe` |
| 53 | 1 | method/function body | `isReadOnly` |
| 56 | 1 | method/function body | `toAutoClassifierInput` |
| 63 | 1 | method/function body | `description` |
| 66 | 1 | method/function body | `prompt` |

### `tools/ReadMcpResourceTool/UI.tsx`

- Source: `restored-src/src/tools/ReadMcpResourceTool/UI.tsx`
- Lines: 36
- Role: Inference: Ink/React UI surface for tools/ReadMcpResourceTool.
- Public surface: line 10 `renderToolUseMessage`; line 16 `userFacingName`; line 19 `renderToolResultMessage`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `renderToolUseMessage` |
| 16 | 0 | export function | `userFacingName` |
| 19 | 0 | export function | `renderToolResultMessage` |

### `tools/registry/baseTools.ts`

- Source: `restored-src/src/tools/registry/baseTools.ts`
- Lines: 257
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/registry.
- Public surface: line 47 `REPLTool`; line 88 `getTeamCreateTool`; line 91 `getTeamDeleteTool`; line 94 `getSendMessageTool`; line 123 `coordinatorModeModule`; line 149 `AgentTool`; line 149 `BashTool`; line 149 `FileEditTool`; line 149 `FileReadTool`; line 149 `isReplModeEnabled`; line 149 `ListMcpResourcesTool`; line 149 `ReadMcpResourceTool`; plus 9 more
- Internal dependencies: `relative` (66)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 47 | 0 | export constant | `REPLTool` |
| 51 | 0 | constant | `SuggestBackgroundPRTool` |
| 56 | 0 | constant | `SleepTool` |
| 88 | 0 | export function constant | `getTeamCreateTool` |
| 91 | 0 | export function constant | `getTeamDeleteTool` |
| 94 | 0 | export function constant | `getSendMessageTool` |
| 123 | 0 | export constant | `coordinatorModeModule` |
| 166 | 0 | export constant | `TOOL_PRESETS` |
| 168 | 0 | export type | `ToolPreset` |
| 170 | 0 | export function | `parseToolPreset` |
| 184 | 0 | export function | `getToolsForDefaultPreset` |
| 198 | 0 | export function | `getAllBaseTools` |

### `tools/registry/filtering.ts`

- Source: `restored-src/src/tools/registry/filtering.ts`
- Lines: 21
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/registry.
- Public surface: line 13 `filterToolsByDenyRules`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `filterToolsByDenyRules` |

### `tools/registry/runtimeTools.ts`

- Source: `restored-src/src/tools/registry/runtimeTools.ts`
- Lines: 81
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/registry.
- Public surface: line 24 `getTools`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function constant | `getTools` |

### `tools/registry/toolPool.ts`

- Source: `restored-src/src/tools/registry/toolPool.ts`
- Lines: 68
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/registry.
- Public surface: line 23 `assembleToolPool`; line 61 `getMergedTools`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export function | `assembleToolPool` |
| 40 | 1 | function constant | `byName` |
| 61 | 0 | export function | `getMergedTools` |

### `tools/RemoteTriggerTool/prompt.ts`

- Source: `restored-src/src/tools/RemoteTriggerTool/prompt.ts`
- Lines: 15
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/RemoteTriggerTool.
- Public surface: line 1 `REMOTE_TRIGGER_TOOL_NAME`; line 3 `DESCRIPTION`; line 6 `PROMPT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `REMOTE_TRIGGER_TOOL_NAME` |
| 3 | 0 | export constant | `DESCRIPTION` |
| 6 | 0 | export constant | `PROMPT` |

### `tools/RemoteTriggerTool/RemoteTriggerTool.ts`

- Source: `restored-src/src/tools/RemoteTriggerTool/RemoteTriggerTool.ts`
- Lines: 161
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/RemoteTriggerTool.
- Public surface: line 33 `Input`; line 42 `Output`; line 46 `RemoteTriggerTool`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | constant | `inputSchema` |
| 32 | 0 | type | `InputSchema` |
| 33 | 0 | export type | `Input` |
| 35 | 0 | constant | `outputSchema` |
| 41 | 0 | type | `OutputSchema` |
| 42 | 0 | export type | `Output` |
| 44 | 0 | constant | `TRIGGERS_BETA` |
| 46 | 0 | export constant | `RemoteTriggerTool` |
| 51 | 1 | get accessor | `inputSchema` |
| 54 | 1 | get accessor | `outputSchema` |
| 57 | 1 | method/function body | `isEnabled` |
| 63 | 1 | method/function body | `isConcurrencySafe` |

### `tools/RemoteTriggerTool/UI.tsx`

- Source: `restored-src/src/tools/RemoteTriggerTool/UI.tsx`
- Lines: 16
- Role: Inference: Ink/React UI surface for tools/RemoteTriggerTool.
- Public surface: line 6 `renderToolUseMessage`; line 9 `renderToolResultMessage`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `renderToolUseMessage` |
| 9 | 0 | export function | `renderToolResultMessage` |

### `tools/REPLTool/constants.ts`

- Source: `restored-src/src/tools/REPLTool/constants.ts`
- Lines: 46
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/REPLTool.
- Public surface: line 11 `REPL_TOOL_NAME`; line 23 `isReplModeEnabled`; line 37 `REPL_ONLY_TOOLS`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export constant | `REPL_TOOL_NAME` |
| 23 | 0 | export function | `isReplModeEnabled` |
| 37 | 0 | export constant | `REPL_ONLY_TOOLS` |

### `tools/REPLTool/primitiveTools.ts`

- Source: `restored-src/src/tools/REPLTool/primitiveTools.ts`
- Lines: 39
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/REPLTool.
- Public surface: line 28 `getReplPrimitiveTools`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | export function | `getReplPrimitiveTools` |

### `tools/ScheduleCronTool/CronCreateTool.ts`

- Source: `restored-src/src/tools/ScheduleCronTool/CronCreateTool.ts`
- Lines: 157
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ScheduleCronTool.
- Public surface: line 54 `CreateOutput`; line 56 `CronCreateTool`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | constant | `MAX_JOBS` |
| 27 | 0 | constant | `inputSchema` |
| 43 | 0 | type | `InputSchema` |
| 45 | 0 | constant | `outputSchema` |
| 53 | 0 | type | `OutputSchema` |
| 54 | 0 | export type | `CreateOutput` |
| 56 | 0 | export constant | `CronCreateTool` |
| 61 | 1 | get accessor | `inputSchema` |
| 64 | 1 | get accessor | `outputSchema` |
| 67 | 1 | method/function body | `isEnabled` |
| 70 | 1 | method/function body | `toAutoClassifierInput` |
| 73 | 1 | method/function body | `description` |

### `tools/ScheduleCronTool/CronDeleteTool.ts`

- Source: `restored-src/src/tools/ScheduleCronTool/CronDeleteTool.ts`
- Lines: 95
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ScheduleCronTool.
- Public surface: line 33 `DeleteOutput`; line 35 `CronDeleteTool`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `inputSchema` |
| 25 | 0 | type | `InputSchema` |
| 27 | 0 | constant | `outputSchema` |
| 32 | 0 | type | `OutputSchema` |
| 33 | 0 | export type | `DeleteOutput` |
| 35 | 0 | export constant | `CronDeleteTool` |
| 40 | 1 | get accessor | `inputSchema` |
| 43 | 1 | get accessor | `outputSchema` |
| 46 | 1 | method/function body | `isEnabled` |
| 49 | 1 | method/function body | `toAutoClassifierInput` |
| 52 | 1 | method/function body | `description` |
| 55 | 1 | method/function body | `prompt` |

### `tools/ScheduleCronTool/CronListTool.ts`

- Source: `restored-src/src/tools/ScheduleCronTool/CronListTool.ts`
- Lines: 97
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ScheduleCronTool.
- Public surface: line 35 `ListOutput`; line 37 `CronListTool`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `inputSchema` |
| 18 | 0 | type | `InputSchema` |
| 20 | 0 | constant | `outputSchema` |
| 34 | 0 | type | `OutputSchema` |
| 35 | 0 | export type | `ListOutput` |
| 37 | 0 | export constant | `CronListTool` |
| 42 | 1 | get accessor | `inputSchema` |
| 45 | 1 | get accessor | `outputSchema` |
| 48 | 1 | method/function body | `isEnabled` |
| 51 | 1 | method/function body | `isConcurrencySafe` |
| 54 | 1 | method/function body | `isReadOnly` |
| 57 | 1 | method/function body | `description` |

### `tools/ScheduleCronTool/prompt.ts`

- Source: `restored-src/src/tools/ScheduleCronTool/prompt.ts`
- Lines: 135
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ScheduleCronTool.
- Public surface: line 8 `DEFAULT_MAX_AGE_DAYS`; line 36 `isKairosCronEnabled`; line 56 `isDurableCronEnabled`; line 64 `CRON_CREATE_TOOL_NAME`; line 65 `CRON_DELETE_TOOL_NAME`; line 66 `CRON_LIST_TOOL_NAME`; line 68 `buildCronCreateDescription`; line 74 `buildCronCreatePrompt`; line 123 `CRON_DELETE_DESCRIPTION`; line 124 `buildCronDeletePrompt`; line 130 `CRON_LIST_DESCRIPTION`; line 131 `buildCronListPrompt`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `DEFAULT_MAX_AGE_DAYS` |
| 36 | 0 | export function | `isKairosCronEnabled` |
| 56 | 0 | export function | `isDurableCronEnabled` |
| 64 | 0 | export constant | `CRON_CREATE_TOOL_NAME` |
| 65 | 0 | export constant | `CRON_DELETE_TOOL_NAME` |
| 66 | 0 | export constant | `CRON_LIST_TOOL_NAME` |
| 68 | 0 | export function | `buildCronCreateDescription` |
| 74 | 0 | export function | `buildCronCreatePrompt` |
| 123 | 0 | export constant | `CRON_DELETE_DESCRIPTION` |
| 124 | 0 | export function | `buildCronDeletePrompt` |
| 130 | 0 | export constant | `CRON_LIST_DESCRIPTION` |
| 131 | 0 | export function | `buildCronListPrompt` |

### `tools/ScheduleCronTool/UI.tsx`

- Source: `restored-src/src/tools/ScheduleCronTool/UI.tsx`
- Lines: 59
- Role: Inference: Ink/React UI surface for tools/ScheduleCronTool.
- Public surface: line 11 `renderCreateToolUseMessage`; line 17 `renderCreateResultMessage`; line 28 `renderDeleteToolUseMessage`; line 33 `renderDeleteResultMessage`; line 43 `renderListToolUseMessage`; line 46 `renderListResultMessage`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `renderCreateToolUseMessage` |
| 17 | 0 | export function | `renderCreateResultMessage` |
| 28 | 0 | export function | `renderDeleteToolUseMessage` |
| 33 | 0 | export function | `renderDeleteResultMessage` |
| 43 | 0 | export function | `renderListToolUseMessage` |
| 46 | 0 | export function | `renderListResultMessage` |

### `tools/SendMessageTool/constants.ts`

- Source: `restored-src/src/tools/SendMessageTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/SendMessageTool.
- Public surface: line 1 `SEND_MESSAGE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `SEND_MESSAGE_TOOL_NAME` |

### `tools/SendMessageTool/prompt.ts`

- Source: `restored-src/src/tools/SendMessageTool/prompt.ts`
- Lines: 49
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/SendMessageTool.
- Public surface: line 3 `DESCRIPTION`; line 5 `getPrompt`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `DESCRIPTION` |
| 5 | 0 | export function | `getPrompt` |

### `tools/SendMessageTool/SendMessageTool.ts`

- Source: `restored-src/src/tools/SendMessageTool/SendMessageTool.ts`
- Lines: 917
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/SendMessageTool.
- Public surface: line 90 `Input`; line 92 `MessageRouting`; line 101 `MessageOutput`; line 107 `BroadcastOutput`; line 114 `RequestOutput`; line 121 `ResponseOutput`; line 127 `SendMessageToolOutput`; line 520 `SendMessageTool`
- Internal dependencies: `relative` (28)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 46 | 0 | constant | `StructuredMessage` |
| 67 | 0 | constant | `inputSchema` |
| 88 | 0 | type | `InputSchema` |
| 90 | 0 | export type | `Input` |
| 92 | 0 | export type | `MessageRouting` |
| 101 | 0 | export type | `MessageOutput` |
| 107 | 0 | export type | `BroadcastOutput` |
| 114 | 0 | export type | `RequestOutput` |
| 121 | 0 | export type | `ResponseOutput` |
| 127 | 0 | export type | `SendMessageToolOutput` |
| 133 | 0 | function | `findTeammateColor` |
| 520 | 0 | export constant | `SendMessageTool` |

### `tools/SendMessageTool/UI.tsx`

- Source: `restored-src/src/tools/SendMessageTool/UI.tsx`
- Lines: 30
- Role: Inference: Ink/React UI surface for tools/SendMessageTool.
- Public surface: line 6 `renderToolUseMessage`; line 15 `renderToolResultMessage`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `renderToolUseMessage` |
| 15 | 0 | export function | `renderToolResultMessage` |

### `tools/shared/gitOperationTracking.ts`

- Source: `restored-src/src/tools/shared/gitOperationTracking.ts`
- Lines: 277
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/shared.
- Public surface: line 35 `CommitKind`; line 36 `BranchAction`; line 37 `PrAction`; line 79 `parseGitCommitId`; line 135 `detectGitOperation`; line 189 `trackGitOperations`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | function | `gitCmdRe` |
| 29 | 0 | constant | `GIT_COMMIT_RE` |
| 30 | 0 | constant | `GIT_PUSH_RE` |
| 31 | 0 | constant | `GIT_CHERRY_PICK_RE` |
| 32 | 0 | constant | `GIT_MERGE_RE` |
| 33 | 0 | constant | `GIT_REBASE_RE` |
| 35 | 0 | export type | `CommitKind` |
| 36 | 0 | export type | `BranchAction` |
| 37 | 0 | export type | `PrAction` |
| 79 | 0 | export function | `parseGitCommitId` |
| 135 | 0 | export function | `detectGitOperation` |
| 189 | 0 | export function | `trackGitOperations` |

### `tools/shared/spawnMultiAgent.ts`

- Source: `restored-src/src/tools/shared/spawnMultiAgent.ts`
- Lines: 1093
- Role: Inference: React component or UI helper for tools/shared.
- Public surface: line 93 `resolveTeammateModel`; line 107 `SpawnOutput`; line 122 `SpawnTeammateConfig`; line 267 `generateUniqueTeammateName`; line 1088 `spawnTeammate`
- Internal dependencies: `relative` (30)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 72 | 0 | function | `getDefaultTeammateModel` |
| 93 | 0 | export function | `resolveTeammateModel` |
| 107 | 0 | export type | `SpawnOutput` |
| 122 | 0 | export type | `SpawnTeammateConfig` |
| 139 | 0 | type | `SpawnInput` |
| 159 | 0 | async function | `hasSession` |
| 171 | 0 | async function | `ensureSession` |
| 193 | 0 | function | `getTeammateCommand` |
| 208 | 0 | function | `buildInheritedCliFlags` |
| 267 | 0 | export async function | `generateUniqueTeammateName` |
| 305 | 0 | async function | `handleSpawnSplitPane` |
| 1088 | 0 | export async function | `spawnTeammate` |

### `tools/SkillTool/constants.ts`

- Source: `restored-src/src/tools/SkillTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/SkillTool.
- Public surface: line 1 `SKILL_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `SKILL_TOOL_NAME` |

### `tools/SkillTool/prompt.ts`

- Source: `restored-src/src/tools/SkillTool/prompt.ts`
- Lines: 241
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/SkillTool.
- Public surface: line 21 `SKILL_BUDGET_CONTEXT_PERCENT`; line 22 `CHARS_PER_TOKEN`; line 23 `DEFAULT_CHAR_BUDGET`; line 29 `MAX_LISTING_DESC_CHARS`; line 31 `getCharBudget`; line 70 `formatCommandsWithinBudget`; line 173 `getPrompt`; line 198 `getSkillToolInfo`; line 213 `getLimitedSkillToolCommands`; line 217 `clearPromptCache`; line 221 `getSkillInfo`
- Internal dependencies: `relative` (8), `commands.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export constant | `SKILL_BUDGET_CONTEXT_PERCENT` |
| 22 | 0 | export constant | `CHARS_PER_TOKEN` |
| 23 | 0 | export constant | `DEFAULT_CHAR_BUDGET` |
| 29 | 0 | export constant | `MAX_LISTING_DESC_CHARS` |
| 31 | 0 | export function | `getCharBudget` |
| 43 | 0 | function | `getCommandDescription` |
| 70 | 0 | export function | `formatCommandsWithinBudget` |
| 173 | 0 | export async function constant | `getPrompt` |
| 198 | 0 | export async function | `getSkillToolInfo` |
| 213 | 0 | export function | `getLimitedSkillToolCommands` |
| 217 | 0 | export function | `clearPromptCache` |
| 221 | 0 | export async function | `getSkillInfo` |

### `tools/SkillTool/SkillTool.ts`

- Source: `restored-src/src/tools/SkillTool/SkillTool.ts`
- Lines: 1108
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/SkillTool.
- Public surface: line 97 `Progress`; line 291 `inputSchema`; line 301 `outputSchema`; line 329 `Output`; line 331 `SkillTool`
- Internal dependencies: `relative` (24), `utils` (6), `types` (2), `bootstrap` (1), `commands.js` (1), `Tool.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 81 | 0 | async function | `getAllCommands` |
| 97 | 0 | type re-export | `Progress` |
| 108 | 0 | constant | `remoteSkillModules` |
| 122 | 0 | async function | `executeForkedSkill` |
| 291 | 0 | export constant | `inputSchema` |
| 299 | 0 | type | `InputSchema` |
| 301 | 0 | export constant | `outputSchema` |
| 327 | 0 | type | `OutputSchema` |
| 329 | 0 | export type | `Output` |
| 331 | 0 | export constant | `SkillTool` |
| 875 | 0 | constant | `SAFE_SKILL_PROPERTIES` |
| 910 | 0 | function | `skillHasOnlySafeProperties` |

### `tools/SkillTool/UI.tsx`

- Source: `restored-src/src/tools/SkillTool/UI.tsx`
- Lines: 127
- Role: Inference: Ink/React UI surface for tools/SkillTool.
- Public surface: line 20 `renderToolResultMessage`; line 47 `renderToolUseMessage`; line 62 `renderToolUseProgressMessage`; line 94 `renderToolUseRejectedMessage`; line 111 `renderToolUseErrorMessage`
- Internal dependencies: `relative` (10), `components` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Input` |
| 18 | 0 | constant | `MAX_PROGRESS_MESSAGES_TO_SHOW` |
| 19 | 0 | constant | `INITIALIZING_TEXT` |
| 20 | 0 | export function | `renderToolResultMessage` |
| 47 | 0 | export function | `renderToolUseMessage` |
| 62 | 0 | export function | `renderToolUseProgressMessage` |
| 94 | 0 | export function | `renderToolUseRejectedMessage` |
| 111 | 0 | export function | `renderToolUseErrorMessage` |

### `tools/SleepTool/prompt.ts`

- Source: `restored-src/src/tools/SleepTool/prompt.ts`
- Lines: 17
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/SleepTool.
- Public surface: line 3 `SLEEP_TOOL_NAME`; line 5 `DESCRIPTION`; line 7 `SLEEP_TOOL_PROMPT`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `SLEEP_TOOL_NAME` |
| 5 | 0 | export constant | `DESCRIPTION` |
| 7 | 0 | export constant | `SLEEP_TOOL_PROMPT` |

### `tools/SyntheticOutputTool/SyntheticOutputTool.ts`

- Source: `restored-src/src/tools/SyntheticOutputTool/SyntheticOutputTool.ts`
- Lines: 163
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/SyntheticOutputTool.
- Public surface: line 18 `Output`; line 20 `SYNTHETIC_OUTPUT_TOOL_NAME`; line 22 `isSyntheticOutputToolEnabled`; line 28 `SyntheticOutputTool`; line 116 `createSyntheticOutputTool`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `inputSchema` |
| 12 | 0 | type | `InputSchema` |
| 14 | 0 | constant | `outputSchema` |
| 17 | 0 | type | `OutputSchema` |
| 18 | 0 | export type | `Output` |
| 20 | 0 | export constant | `SYNTHETIC_OUTPUT_TOOL_NAME` |
| 22 | 0 | export function | `isSyntheticOutputToolEnabled` |
| 28 | 0 | export constant | `SyntheticOutputTool` |
| 103 | 0 | type | `CreateResult` |
| 109 | 0 | constant | `toolCache` |
| 116 | 0 | export function | `createSyntheticOutputTool` |
| 127 | 0 | function | `buildSyntheticOutputTool` |

### `tools/TaskCreateTool/constants.ts`

- Source: `restored-src/src/tools/TaskCreateTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskCreateTool.
- Public surface: line 1 `TASK_CREATE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TASK_CREATE_TOOL_NAME` |

### `tools/TaskCreateTool/prompt.ts`

- Source: `restored-src/src/tools/TaskCreateTool/prompt.ts`
- Lines: 56
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskCreateTool.
- Public surface: line 3 `DESCRIPTION`; line 5 `getPrompt`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `DESCRIPTION` |
| 5 | 0 | export function | `getPrompt` |

### `tools/TaskCreateTool/TaskCreateTool.ts`

- Source: `restored-src/src/tools/TaskCreateTool/TaskCreateTool.ts`
- Lines: 138
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskCreateTool.
- Public surface: line 46 `Output`; line 48 `TaskCreateTool`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | constant | `inputSchema` |
| 34 | 0 | type | `InputSchema` |
| 36 | 0 | constant | `outputSchema` |
| 44 | 0 | type | `OutputSchema` |
| 46 | 0 | export type | `Output` |
| 48 | 0 | export constant | `TaskCreateTool` |
| 52 | 1 | method/function body | `description` |
| 55 | 1 | method/function body | `prompt` |
| 58 | 1 | get accessor | `inputSchema` |
| 61 | 1 | get accessor | `outputSchema` |
| 64 | 1 | method/function body | `userFacingName` |
| 68 | 1 | method/function body | `isEnabled` |

### `tools/TaskGetTool/constants.ts`

- Source: `restored-src/src/tools/TaskGetTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskGetTool.
- Public surface: line 1 `TASK_GET_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TASK_GET_TOOL_NAME` |

### `tools/TaskGetTool/prompt.ts`

- Source: `restored-src/src/tools/TaskGetTool/prompt.ts`
- Lines: 24
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskGetTool.
- Public surface: line 1 `DESCRIPTION`; line 3 `PROMPT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `DESCRIPTION` |
| 3 | 0 | export constant | `PROMPT` |

### `tools/TaskGetTool/TaskGetTool.ts`

- Source: `restored-src/src/tools/TaskGetTool/TaskGetTool.ts`
- Lines: 128
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskGetTool.
- Public surface: line 36 `Output`; line 38 `TaskGetTool`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `inputSchema` |
| 18 | 0 | type | `InputSchema` |
| 20 | 0 | constant | `outputSchema` |
| 34 | 0 | type | `OutputSchema` |
| 36 | 0 | export type | `Output` |
| 38 | 0 | export constant | `TaskGetTool` |
| 42 | 1 | method/function body | `description` |
| 45 | 1 | method/function body | `prompt` |
| 48 | 1 | get accessor | `inputSchema` |
| 51 | 1 | get accessor | `outputSchema` |
| 54 | 1 | method/function body | `userFacingName` |
| 58 | 1 | method/function body | `isEnabled` |

### `tools/TaskListTool/constants.ts`

- Source: `restored-src/src/tools/TaskListTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskListTool.
- Public surface: line 1 `TASK_LIST_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TASK_LIST_TOOL_NAME` |

### `tools/TaskListTool/prompt.ts`

- Source: `restored-src/src/tools/TaskListTool/prompt.ts`
- Lines: 49
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskListTool.
- Public surface: line 3 `DESCRIPTION`; line 5 `getPrompt`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `DESCRIPTION` |
| 5 | 0 | export function | `getPrompt` |

### `tools/TaskListTool/TaskListTool.ts`

- Source: `restored-src/src/tools/TaskListTool/TaskListTool.ts`
- Lines: 116
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskListTool.
- Public surface: line 31 `Output`; line 33 `TaskListTool`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `inputSchema` |
| 14 | 0 | type | `InputSchema` |
| 16 | 0 | constant | `outputSchema` |
| 29 | 0 | type | `OutputSchema` |
| 31 | 0 | export type | `Output` |
| 33 | 0 | export constant | `TaskListTool` |
| 37 | 1 | method/function body | `description` |
| 40 | 1 | method/function body | `prompt` |
| 43 | 1 | get accessor | `inputSchema` |
| 46 | 1 | get accessor | `outputSchema` |
| 49 | 1 | method/function body | `userFacingName` |
| 53 | 1 | method/function body | `isEnabled` |

### `tools/TaskOutputTool/constants.ts`

- Source: `restored-src/src/tools/TaskOutputTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskOutputTool.
- Public surface: line 1 `TASK_OUTPUT_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TASK_OUTPUT_TOOL_NAME` |

### `tools/TaskOutputTool/TaskOutputTool.tsx`

- Source: `restored-src/src/tools/TaskOutputTool/TaskOutputTool.tsx`
- Lines: 583
- Role: Inference: Ink/React UI surface for tools/TaskOutputTool.
- Public surface: line 57 `Progress`; line 144 `TaskOutputTool`; line 583 `default`
- Internal dependencies: `relative` (26)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | constant | `inputSchema` |
| 35 | 0 | type | `InputSchema` |
| 36 | 0 | type | `TaskOutputToolInput` |
| 39 | 0 | type | `TaskOutput` |
| 51 | 0 | type | `TaskOutputToolOutput` |
| 57 | 0 | type re-export | `Progress` |
| 60 | 0 | async function | `getTaskOutputData` |
| 118 | 0 | async function | `waitForTaskCompletion` |
| 144 | 0 | export constant | `TaskOutputTool` |
| 151 | 1 | method/function body | `userFacingName` |
| 353 | 0 | function | `TaskOutputResultDisplay` |
| 583 | 0 | export default | `default` |

### `tools/TaskStopTool/prompt.ts`

- Source: `restored-src/src/tools/TaskStopTool/prompt.ts`
- Lines: 8
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskStopTool.
- Public surface: line 1 `TASK_STOP_TOOL_NAME`; line 3 `DESCRIPTION`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TASK_STOP_TOOL_NAME` |
| 3 | 0 | export constant | `DESCRIPTION` |

### `tools/TaskStopTool/TaskStopTool.ts`

- Source: `restored-src/src/tools/TaskStopTool/TaskStopTool.ts`
- Lines: 131
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskStopTool.
- Public surface: line 37 `Output`; line 39 `TaskStopTool`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `inputSchema` |
| 20 | 0 | type | `InputSchema` |
| 22 | 0 | constant | `outputSchema` |
| 35 | 0 | type | `OutputSchema` |
| 37 | 0 | export type | `Output` |
| 39 | 0 | export constant | `TaskStopTool` |
| 46 | 1 | object function property | `userFacingName` |
| 47 | 1 | get accessor | `inputSchema` |
| 50 | 1 | get accessor | `outputSchema` |
| 54 | 1 | method/function body | `isConcurrencySafe` |
| 57 | 1 | method/function body | `toAutoClassifierInput` |
| 92 | 1 | method/function body | `description` |

### `tools/TaskStopTool/UI.tsx`

- Source: `restored-src/src/tools/TaskStopTool/UI.tsx`
- Lines: 40
- Role: Inference: Ink/React UI surface for tools/TaskStopTool.
- Public surface: line 7 `renderToolUseMessage`; line 23 `renderToolResultMessage`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `renderToolUseMessage` |
| 10 | 0 | constant | `MAX_COMMAND_DISPLAY_LINES` |
| 11 | 0 | constant | `MAX_COMMAND_DISPLAY_CHARS` |
| 12 | 0 | function | `truncateCommand` |
| 23 | 0 | export function | `renderToolResultMessage` |

### `tools/TaskUpdateTool/constants.ts`

- Source: `restored-src/src/tools/TaskUpdateTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskUpdateTool.
- Public surface: line 1 `TASK_UPDATE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TASK_UPDATE_TOOL_NAME` |

### `tools/TaskUpdateTool/prompt.ts`

- Source: `restored-src/src/tools/TaskUpdateTool/prompt.ts`
- Lines: 77
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskUpdateTool.
- Public surface: line 1 `DESCRIPTION`; line 3 `PROMPT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `DESCRIPTION` |
| 3 | 0 | export constant | `PROMPT` |

### `tools/TaskUpdateTool/TaskUpdateTool.ts`

- Source: `restored-src/src/tools/TaskUpdateTool/TaskUpdateTool.ts`
- Lines: 406
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TaskUpdateTool.
- Public surface: line 86 `Output`; line 88 `TaskUpdateTool`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 1 | type | `TaskStatus` |
| 33 | 0 | constant | `inputSchema` |
| 67 | 0 | type | `InputSchema` |
| 69 | 0 | constant | `outputSchema` |
| 84 | 0 | type | `OutputSchema` |
| 86 | 0 | export type | `Output` |
| 88 | 0 | export constant | `TaskUpdateTool` |
| 92 | 1 | method/function body | `description` |
| 95 | 1 | method/function body | `prompt` |
| 98 | 1 | get accessor | `inputSchema` |
| 101 | 1 | get accessor | `outputSchema` |
| 104 | 1 | method/function body | `userFacingName` |

### `tools/TeamCreateTool/constants.ts`

- Source: `restored-src/src/tools/TeamCreateTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TeamCreateTool.
- Public surface: line 1 `TEAM_CREATE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TEAM_CREATE_TOOL_NAME` |

### `tools/TeamCreateTool/prompt.ts`

- Source: `restored-src/src/tools/TeamCreateTool/prompt.ts`
- Lines: 113
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TeamCreateTool.
- Public surface: line 1 `getPrompt`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export function | `getPrompt` |

### `tools/TeamCreateTool/TeamCreateTool.ts`

- Source: `restored-src/src/tools/TeamCreateTool/TeamCreateTool.ts`
- Lines: 240
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TeamCreateTool.
- Public surface: line 52 `Output`; line 58 `Input`; line 74 `TeamCreateTool`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 37 | 0 | constant | `inputSchema` |
| 50 | 0 | type | `InputSchema` |
| 52 | 0 | export type | `Output` |
| 58 | 0 | export type | `Input` |
| 64 | 0 | function | `generateUniqueTeamName` |
| 74 | 0 | export constant | `TeamCreateTool` |
| 80 | 1 | method/function body | `userFacingName` |
| 84 | 1 | get accessor | `inputSchema` |
| 88 | 1 | method/function body | `isEnabled` |
| 92 | 1 | method/function body | `toAutoClassifierInput` |
| 96 | 1 | method/function body | `validateInput` |
| 107 | 1 | method/function body | `description` |

### `tools/TeamCreateTool/UI.tsx`

- Source: `restored-src/src/tools/TeamCreateTool/UI.tsx`
- Lines: 5
- Role: Inference: React component or UI helper for tools/TeamCreateTool.
- Public surface: line 3 `renderToolUseMessage`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `renderToolUseMessage` |

### `tools/TeamDeleteTool/constants.ts`

- Source: `restored-src/src/tools/TeamDeleteTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TeamDeleteTool.
- Public surface: line 1 `TEAM_DELETE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TEAM_DELETE_TOOL_NAME` |

### `tools/TeamDeleteTool/prompt.ts`

- Source: `restored-src/src/tools/TeamDeleteTool/prompt.ts`
- Lines: 16
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TeamDeleteTool.
- Public surface: line 1 `getPrompt`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export function | `getPrompt` |

### `tools/TeamDeleteTool/TeamDeleteTool.ts`

- Source: `restored-src/src/tools/TeamDeleteTool/TeamDeleteTool.ts`
- Lines: 139
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TeamDeleteTool.
- Public surface: line 24 `Output`; line 30 `Input`; line 32 `TeamDeleteTool`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `inputSchema` |
| 22 | 0 | type | `InputSchema` |
| 24 | 0 | export type | `Output` |
| 30 | 0 | export type | `Input` |
| 32 | 0 | export constant | `TeamDeleteTool` |
| 38 | 1 | method/function body | `userFacingName` |
| 42 | 1 | get accessor | `inputSchema` |
| 46 | 1 | method/function body | `isEnabled` |
| 50 | 1 | method/function body | `description` |
| 54 | 1 | method/function body | `prompt` |
| 58 | 1 | method/function body | `mapToolResultToToolResultBlockParam` |
| 71 | 1 | method/function body | `call` |

### `tools/TeamDeleteTool/UI.tsx`

- Source: `restored-src/src/tools/TeamDeleteTool/UI.tsx`
- Lines: 19
- Role: Inference: React component or UI helper for tools/TeamDeleteTool.
- Public surface: line 4 `renderToolUseMessage`; line 7 `renderToolResultMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `renderToolUseMessage` |
| 7 | 0 | export function | `renderToolResultMessage` |

### `tools/testing/TestingPermissionTool.tsx`

- Source: `restored-src/src/tools/testing/TestingPermissionTool.tsx`
- Lines: 73
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/testing.
- Public surface: line 12 `TestingPermissionTool`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `NAME` |
| 10 | 0 | constant | `inputSchema` |
| 11 | 0 | type | `InputSchema` |
| 12 | 0 | export constant | `TestingPermissionTool` |
| 15 | 1 | method/function body | `description` |
| 18 | 1 | method/function body | `prompt` |
| 21 | 1 | get accessor | `inputSchema` |
| 24 | 1 | method/function body | `userFacingName` |
| 27 | 1 | method/function body | `isEnabled` |
| 30 | 1 | method/function body | `isConcurrencySafe` |
| 33 | 1 | method/function body | `isReadOnly` |
| 36 | 1 | method/function body | `checkPermissions` |

### `tools/TodoWriteTool/constants.ts`

- Source: `restored-src/src/tools/TodoWriteTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TodoWriteTool.
- Public surface: line 1 `TODO_WRITE_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TODO_WRITE_TOOL_NAME` |

### `tools/TodoWriteTool/prompt.ts`

- Source: `restored-src/src/tools/TodoWriteTool/prompt.ts`
- Lines: 184
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TodoWriteTool.
- Public surface: line 3 `PROMPT`; line 183 `DESCRIPTION`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `PROMPT` |
| 183 | 0 | export constant | `DESCRIPTION` |

### `tools/TodoWriteTool/TodoWriteTool.ts`

- Source: `restored-src/src/tools/TodoWriteTool/TodoWriteTool.ts`
- Lines: 115
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/TodoWriteTool.
- Public surface: line 29 `Output`; line 31 `TodoWriteTool`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `inputSchema` |
| 18 | 0 | type | `InputSchema` |
| 20 | 0 | constant | `outputSchema` |
| 27 | 0 | type | `OutputSchema` |
| 29 | 0 | export type | `Output` |
| 31 | 0 | export constant | `TodoWriteTool` |
| 36 | 1 | method/function body | `description` |
| 39 | 1 | method/function body | `prompt` |
| 42 | 1 | get accessor | `inputSchema` |
| 45 | 1 | get accessor | `outputSchema` |
| 48 | 1 | method/function body | `userFacingName` |
| 52 | 1 | method/function body | `isEnabled` |

### `tools/ToolSearchTool/constants.ts`

- Source: `restored-src/src/tools/ToolSearchTool/constants.ts`
- Lines: 1
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ToolSearchTool.
- Public surface: line 1 `TOOL_SEARCH_TOOL_NAME`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TOOL_SEARCH_TOOL_NAME` |

### `tools/ToolSearchTool/prompt.ts`

- Source: `restored-src/src/tools/ToolSearchTool/prompt.ts`
- Lines: 121
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ToolSearchTool.
- Public surface: line 23 `TOOL_SEARCH_TOOL_NAME`; line 62 `isDeferredTool`; line 115 `formatDeferredToolLine`; line 119 `getPrompt`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `BRIEF_TOOL_NAME` |
| 15 | 0 | constant | `SEND_USER_FILE_TOOL_NAME` |
| 23 | 0 | re-export | `TOOL_SEARCH_TOOL_NAME` |
| 27 | 0 | constant | `PROMPT_HEAD` |
| 35 | 0 | function | `getToolLocationHint` |
| 44 | 0 | constant | `PROMPT_TAIL` |
| 62 | 0 | export function | `isDeferredTool` |
| 77 | 2 | type | `ForkMod` |
| 115 | 0 | export function | `formatDeferredToolLine` |
| 119 | 0 | export function | `getPrompt` |

### `tools/ToolSearchTool/ToolSearchTool.ts`

- Source: `restored-src/src/tools/ToolSearchTool/ToolSearchTool.ts`
- Lines: 471
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/ToolSearchTool.
- Public surface: line 21 `inputSchema`; line 37 `outputSchema`; line 47 `Output`; line 102 `clearToolSearchDescriptionCache`; line 304 `ToolSearchTool`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export constant | `inputSchema` |
| 35 | 0 | type | `InputSchema` |
| 37 | 0 | export constant | `outputSchema` |
| 45 | 0 | type | `OutputSchema` |
| 47 | 0 | export type | `Output` |
| 50 | 0 | constant | `cachedDeferredToolNames` |
| 55 | 0 | function | `getDeferredToolsCacheKey` |
| 66 | 0 | function constant | `getToolDescriptionMemoized` |
| 91 | 0 | function | `maybeInvalidateCache` |
| 102 | 0 | export function | `clearToolSearchDescriptionCache` |
| 110 | 0 | function | `buildSearchResult` |
| 304 | 0 | export constant | `ToolSearchTool` |

### `tools/utils.ts`

- Source: `restored-src/src/tools/utils.ts`
- Lines: 40
- Role: Inference: tool implementation, tool UI, or tool registry support for tools.
- Public surface: line 12 `tagMessagesWithToolUseID`; line 30 `getToolUseIDFromParentMessage`
- Internal dependencies: `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `tagMessagesWithToolUseID` |
| 30 | 0 | export function | `getToolUseIDFromParentMessage` |

### `tools/WebFetchTool/preapproved.ts`

- Source: `restored-src/src/tools/WebFetchTool/preapproved.ts`
- Lines: 166
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/WebFetchTool.
- Public surface: line 14 `PREAPPROVED_HOSTS`; line 154 `isPreapprovedHost`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export constant | `PREAPPROVED_HOSTS` |
| 154 | 0 | export function | `isPreapprovedHost` |

### `tools/WebFetchTool/prompt.ts`

- Source: `restored-src/src/tools/WebFetchTool/prompt.ts`
- Lines: 46
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/WebFetchTool.
- Public surface: line 1 `WEB_FETCH_TOOL_NAME`; line 3 `DESCRIPTION`; line 23 `makeSecondaryModelPrompt`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `WEB_FETCH_TOOL_NAME` |
| 3 | 0 | export constant | `DESCRIPTION` |
| 23 | 0 | export function | `makeSecondaryModelPrompt` |

### `tools/WebFetchTool/UI.tsx`

- Source: `restored-src/src/tools/WebFetchTool/UI.tsx`
- Lines: 71
- Role: Inference: Ink/React UI surface for tools/WebFetchTool.
- Public surface: line 9 `renderToolUseMessage`; line 29 `renderToolUseProgressMessage`; line 34 `renderToolResultMessage`; line 63 `getToolUseSummary`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `renderToolUseMessage` |
| 29 | 0 | export function | `renderToolUseProgressMessage` |
| 34 | 0 | export function | `renderToolResultMessage` |
| 63 | 0 | export function | `getToolUseSummary` |

### `tools/WebFetchTool/utils.ts`

- Source: `restored-src/src/tools/WebFetchTool/utils.ts`
- Lines: 530
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/WebFetchTool.
- Public surface: line 80 `clearWebFetchCache`; line 128 `MAX_MARKDOWN_LENGTH`; line 130 `isPreapprovedUrl`; line 139 `validateURL`; line 176 `checkDomainBlocklist`; line 212 `isPermittedRedirect`; line 262 `getWithPermittedRedirects`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | class | `DomainBlockedError` |
| 28 | 0 | class | `DomainCheckFailedError` |
| 37 | 0 | class | `EgressBlockedError` |
| 51 | 0 | type | `CacheEntry` |
| 80 | 0 | export function | `clearWebFetchCache` |
| 90 | 0 | type | `TurndownCtor` |
| 128 | 0 | export constant | `MAX_MARKDOWN_LENGTH` |
| 130 | 0 | export function | `isPreapprovedUrl` |
| 139 | 0 | export function | `validateURL` |
| 176 | 0 | export async function | `checkDomainBlocklist` |
| 212 | 0 | export function | `isPermittedRedirect` |
| 262 | 0 | export async function | `getWithPermittedRedirects` |

### `tools/WebFetchTool/WebFetchTool.ts`

- Source: `restored-src/src/tools/WebFetchTool/WebFetchTool.ts`
- Lines: 318
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/WebFetchTool.
- Public surface: line 48 `Output`; line 66 `WebFetchTool`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 1 | type | `FetchedContent` |
| 24 | 0 | constant | `inputSchema` |
| 30 | 0 | type | `InputSchema` |
| 32 | 0 | constant | `outputSchema` |
| 46 | 0 | type | `OutputSchema` |
| 48 | 0 | export type | `Output` |
| 50 | 0 | function | `webFetchToolInputToPermissionRuleContent` |
| 66 | 0 | export constant | `WebFetchTool` |
| 72 | 1 | method/function body | `description` |
| 81 | 1 | method/function body | `userFacingName` |
| 85 | 1 | method/function body | `getActivityDescription` |
| 309 | 0 | function | `buildSuggestions` |

### `tools/WebSearchTool/prompt.ts`

- Source: `restored-src/src/tools/WebSearchTool/prompt.ts`
- Lines: 34
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/WebSearchTool.
- Public surface: line 3 `WEB_SEARCH_TOOL_NAME`; line 5 `getWebSearchPrompt`
- Internal dependencies: `constants` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `WEB_SEARCH_TOOL_NAME` |
| 5 | 0 | export function | `getWebSearchPrompt` |

### `tools/WebSearchTool/UI.tsx`

- Source: `restored-src/src/tools/WebSearchTool/UI.tsx`
- Lines: 100
- Role: Inference: Ink/React UI surface for tools/WebSearchTool.
- Public surface: line 25 `renderToolUseMessage`; line 55 `renderToolUseProgressMessage`; line 79 `renderToolResultMessage`; line 93 `getToolUseSummary`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `getSearchSummary` |
| 25 | 0 | export function | `renderToolUseMessage` |
| 55 | 0 | export function | `renderToolUseProgressMessage` |
| 79 | 0 | export function | `renderToolResultMessage` |
| 93 | 0 | export function | `getToolUseSummary` |

### `tools/WebSearchTool/WebSearchTool.ts`

- Source: `restored-src/src/tools/WebSearchTool/WebSearchTool.ts`
- Lines: 435
- Role: Inference: tool implementation, tool UI, or tool registry support for tools/WebSearchTool.
- Public surface: line 54 `SearchResult`; line 69 `Output`; line 72 `WebSearchProgress`; line 152 `WebSearchTool`
- Internal dependencies: `relative` (12), `utils` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | constant | `inputSchema` |
| 38 | 0 | type | `InputSchema` |
| 40 | 0 | type | `Input` |
| 42 | 0 | constant | `searchResultSchema` |
| 54 | 0 | export type | `SearchResult` |
| 56 | 0 | constant | `outputSchema` |
| 67 | 0 | type | `OutputSchema` |
| 69 | 0 | export type | `Output` |
| 72 | 0 | type re-export | `WebSearchProgress` |
| 76 | 0 | function | `makeToolSchema` |
| 86 | 0 | function | `makeOutputFromSearchResponse` |
| 152 | 0 | export constant | `WebSearchTool` |


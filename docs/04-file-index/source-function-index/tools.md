# Source Function Index: tools

## Purpose
List top-level declarations and line numbers for files in the `tools` group.

## Source Facts
- Files in this group: 188.
- Files with detected declarations: 188.
- Detected declarations: 1035.

## Files

### `tools/AgentTool/agentColorManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `AgentColorName` |
| 14 | export constant | `AGENT_COLORS` |
| 25 | export constant | `AGENT_COLOR_TO_THEME_COLOR` |
| 36 | export function | `getAgentColor` |
| 52 | export function | `setAgentColor` |

### `tools/AgentTool/agentDisplay.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `AgentSource` |
| 15 | export type | `AgentSourceGroup` |
| 24 | export constant | `AGENT_SOURCE_GROUPS` |
| 34 | export type | `ResolvedAgent` |
| 46 | export function | `resolveAgentOverrides` |
| 78 | export function | `resolveAgentModelDisplay` |
| 90 | export function | `getOverrideSourceLabel` |
| 97 | export function | `compareAgentsByName` |

### `tools/AgentTool/agentMemory.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `AgentMemoryScope` |
| 20 | function | `sanitizeAgentTypeForPath` |
| 29 | function | `getLocalAgentMemoryDir` |
| 52 | export function | `getAgentMemoryDir` |
| 68 | export function | `isAgentMemoryPath` |
| 109 | export function | `getAgentMemoryEntrypoint` |
| 116 | export function | `getMemoryScopeDisplay` |
| 138 | export function | `loadAgentMemoryPrompt` |

### `tools/AgentTool/agentMemorySnapshot.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | type | `SyncedMeta` |
| 31 | export function | `getSnapshotDirForAgent` |
| 35 | function | `getSnapshotJsonPath` |
| 39 | function | `getSyncedJsonPath` |
| 43 | async function | `readJsonFile` |
| 56 | async function | `copySnapshotToLocal` |
| 79 | async function | `saveSyncedMeta` |
| 98 | export async function | `checkAgentMemorySnapshot` |
| 149 | export async function | `initializeFromSnapshot` |
| 164 | export async function | `replaceFromSnapshot` |
| 191 | export async function | `markSnapshotSynced` |

### `tools/AgentTool/AgentTool.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 72 | function | `getAutoBackgroundMs` |
| 110 | export constant | `inputSchema` |
| 126 | type | `InputSchema` |
| 132 | type | `AgentToolInput` |
| 141 | export constant | `outputSchema` |
| 156 | type | `OutputSchema` |
| 157 | type | `Output` |
| 161 | type | `TeammateSpawnedOutput` |
| 183 | export type | `RemoteLaunchedOutput` |
| 191 | type | `InternalOutput` |
| 195 | export type | `Progress` |
| 196 | export constant | `AgentTool` |
| 1388 | function | `resolveTeamName` |

### `tools/AgentTool/agentToolUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 62 | export type | `ResolvedAgentTools` |
| 70 | export function | `filterToolsForAgent` |
| 122 | export function | `resolveAgentTools` |
| 227 | export constant | `agentToolResultSchema` |
| 260 | export type | `AgentToolResult` |
| 262 | export function | `countToolUses` |
| 276 | export function | `finalizeAgentTool` |
| 363 | export function | `getLastToolUseName` |
| 369 | export function | `emitTaskProgress` |
| 389 | export async function | `classifyHandoffIfNeeded` |
| 488 | export function | `extractPartialResult` |
| 502 | type | `SetAppState` |
| 508 | export async function | `runAsyncAgentLifecycle` |

### `tools/AgentTool/built-in/claudeCodeGuideAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export constant | `CLAUDE_CODE_GUIDE_AGENT_TYPE` |
| 23 | function | `getClaudeCodeGuideBasePrompt` |
| 89 | function | `getFeedbackGuideline` |
| 98 | export constant | `CLAUDE_CODE_GUIDE_AGENT` |

### `tools/AgentTool/built-in/exploreAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | function | `getExploreSystemPrompt` |
| 59 | export constant | `EXPLORE_AGENT_MIN_QUERIES` |
| 64 | export constant | `EXPLORE_AGENT` |

### `tools/AgentTool/built-in/generalPurposeAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | function | `getGeneralPurposeSystemPrompt` |
| 25 | export constant | `GENERAL_PURPOSE_AGENT` |

### `tools/AgentTool/built-in/planAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | function | `getPlanV2SystemPrompt` |
| 73 | export constant | `PLAN_AGENT` |

### `tools/AgentTool/built-in/statuslineSetup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 134 | export constant | `STATUSLINE_SETUP_AGENT` |

### `tools/AgentTool/built-in/verificationAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 134 | export constant | `VERIFICATION_AGENT` |

### `tools/AgentTool/builtInAgents.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `areExplorePlanAgentsEnabled` |
| 22 | export function | `getBuiltInAgents` |

### `tools/AgentTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `AGENT_TOOL_NAME` |
| 3 | export constant | `LEGACY_AGENT_TOOL_NAME` |
| 4 | export constant | `VERIFICATION_AGENT_TYPE` |
| 9 | export constant | `ONE_SHOT_BUILTIN_AGENT_TYPES` |

### `tools/AgentTool/forkSubagent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export function | `isForkSubagentEnabled` |
| 42 | export constant | `FORK_SUBAGENT_TYPE` |
| 60 | export constant | `FORK_AGENT` |
| 78 | export function | `isInForkChild` |
| 107 | export function | `buildForkedMessages` |
| 171 | export function | `buildChildMessage` |
| 205 | export function | `buildWorktreeNotice` |

### `tools/AgentTool/loadAgentsDir.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 58 | export type | `AgentMcpServerSpec` |
| 106 | export type | `BaseAgentDefinition` |
| 136 | export type | `BuiltInAgentDefinition` |
| 146 | export type | `CustomAgentDefinition` |
| 154 | export type | `PluginAgentDefinition` |
| 162 | export type | `AgentDefinition` |
| 168 | export function | `isBuiltInAgent` |
| 174 | export function | `isCustomAgent` |
| 180 | export function | `isPluginAgent` |
| 186 | export type | `AgentDefinitionsResult` |
| 193 | export function | `getActiveAgentsFromList` |
| 229 | export function | `hasRequiredMcpServers` |
| 250 | export function | `filterAgentsByMcpRequirements` |
| 262 | async function | `initializeAgentMemorySnapshots` |
| 296 | export function constant | `getAgentDefinitionsWithOverrides` |
| 395 | export function | `clearAgentDefinitionsCache` |
| 403 | function | `getParseError` |
| 424 | function | `parseHooksFromFrontmatter` |
| 445 | export function | `parseAgentFromJson` |
| 521 | export function | `parseAgentsFromJson` |
| 541 | export function | `parseAgentFromMarkdown` |

### `tools/AgentTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | function | `getToolsDescription` |
| 43 | export function | `formatAgentLine` |
| 59 | export function | `shouldInjectAgentListInMessages` |
| 66 | export async function | `getPrompt` |

### `tools/AgentTool/resumeAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 37 | export type | `ResumeAgentResult` |
| 42 | export async function | `resumeAgentBackground` |

### `tools/AgentTool/runAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 95 | async function | `initializeAgentMcpServers` |
| 220 | type | `QueryMessage` |
| 231 | function | `isRecordableMessage` |
| 866 | export function | `filterIncompleteToolCalls` |
| 906 | async function | `getAgentSystemPrompt` |
| 945 | function | `resolveSkillName` |

### `tools/AgentTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 40 | function | `hasProgressMessage` |
| 55 | function | `getSearchOrReadInfo` |
| 82 | type | `SummaryMessage` |
| 90 | type | `ProcessedMessage` |
| 100 | function | `processProgressMessages` |
| 183 | type | `Output` |
| 184 | export function | `AgentPromptDisplay` |
| 208 | export function | `AgentResponseDisplay` |
| 238 | function | `_temp` |
| 241 | type | `VerboseAgentTranscriptProps` |
| 246 | function | `VerboseAgentTranscript` |
| 299 | function | `_temp4` |
| 309 | function | `_temp3` |
| 312 | function | `_temp2` |
| 315 | export function | `renderToolResultMessage` |
| 411 | export function | `renderToolUseMessage` |
| 423 | export function | `renderToolUseTag` |
| 445 | export function | `renderToolUseProgressMessage` |
| 571 | export function | `renderToolUseRejectedMessage` |
| 607 | export function | `renderToolUseErrorMessage` |
| 627 | function | `calculateAgentStats` |
| 649 | export function | `renderGroupedAgentToolUse` |
| 760 | export function | `userFacingName` |
| 776 | export function | `userFacingNameBackgroundColor` |
| 788 | export function | `extractLastToolInfo` |
| 869 | function | `isCustomSubagentType` |

### `tools/AskUserQuestionTool/AskUserQuestionTool.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 68 | type | `InputSchema` |
| 74 | type | `OutputSchema` |
| 78 | export constant | `_sdkInputSchema` |
| 79 | export constant | `_sdkOutputSchema` |
| 80 | export type | `Question` |
| 81 | export type | `QuestionOption` |
| 82 | export type | `Output` |
| 83 | function | `AskUserQuestionResultMessage` |
| 105 | function | `_temp` |
| 109 | export constant | `AskUserQuestionTool` |
| 250 | function | `validateHtmlPreview` |

### `tools/AskUserQuestionTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `ASK_USER_QUESTION_TOOL_NAME` |
| 5 | export constant | `ASK_USER_QUESTION_TOOL_CHIP_WIDTH` |
| 7 | export constant | `DESCRIPTION` |
| 10 | export constant | `PREVIEW_FEATURE_PROMPT` |
| 32 | export constant | `ASK_USER_QUESTION_TOOL_PROMPT` |

### `tools/BashTool/bashCommandHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `CommandIdentityCheckers` |
| 23 | async function | `segmentedCommandPermissionResult` |
| 163 | async function | `buildSegmentWithoutRedirections` |
| 181 | export async function | `checkCommandOperatorPermissions` |
| 208 | async function | `bashToolCheckCommandOperatorPermissions` |

### `tools/BashTool/bashPermissions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 103 | export constant | `MAX_SUBCOMMANDS_FOR_SECURITY_CHECK` |
| 110 | export constant | `MAX_SUGGESTED_RULES_FOR_COMPOUND` |
| 117 | function | `logClassifierResultForAnts` |
| 161 | export function | `getSimpleCommandPrefix` |
| 243 | export function | `getFirstWordPrefix` |
| 266 | function | `suggestionForExactCommand` |
| 307 | function | `extractPrefixBeforeHeredoc` |
| 339 | function | `suggestionForPrefix` |
| 347 | export constant | `permissionRuleExtractPrefix` |
| 353 | export function | `matchWildcardPattern` |
| 508 | function | `stripCommentLines` |
| 524 | export function | `stripSafeWrappers` |
| 633 | function | `skipTimeoutFlags` |
| 678 | export function | `stripWrappersFromArgv` |
| 708 | export constant | `BINARY_HIJACK_VARS` |
| 733 | export function | `stripAllLeadingEnvVars` |
| 778 | function | `filterRulesByContentsMatchingInput` |
| 937 | function | `matchingRulesForInput` |
| 991 | export function constant | `bashToolCheckExactMatchPermission` |
| 1050 | export function constant | `bashToolCheckPermission` |
| 1183 | export async function | `checkCommandAndSuggestRules` |
| 1270 | function | `checkSandboxAutoAllow` |
| 1367 | function | `filterCdCwdSubcommands` |
| 1391 | function | `checkEarlyExitDeny` |
| 1431 | function | `checkSemanticsDeny` |
| 1459 | function | `buildPendingClassifierCheck` |
| 1491 | export function | `peekSpeculativeClassifierCheck` |
| 1497 | export function | `startSpeculativeClassifierCheck` |
| 1533 | export function | `consumeSpeculativeClassifierCheck` |
| 1543 | export function | `clearSpeculativeChecks` |
| 1555 | export async function | `awaitClassifierAutoApproval` |
| 1589 | type | `AsyncClassifierCheckCallbacks` |
| 1605 | export async function | `executeAsyncClassifierCheck` |
| 1663 | export async function | `bashToolHasPermission` |

### `tools/BashTool/bashSecurity.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 521 | export function | `stripSafeHeredocSubstitutions` |
| 581 | export function | `hasSafeHeredocSubstitution` |
| 585 | function | `validateSafeCommandSubstitution` |
| 612 | function | `validateGitCommit` |
| 742 | function | `validateJqCommand` |
| 783 | function | `validateShellMetacharacters` |
| 823 | function | `validateDangerousVariables` |
| 846 | function | `validateDangerousPatterns` |
| 875 | function | `validateRedirections` |
| 905 | function | `validateNewlines` |
| 971 | function | `validateCarriageReturn` |
| 1017 | function | `validateIFSInjection` |
| 1041 | function | `validateProcEnvironAccess` |
| 1082 | function | `validateMalformedTokenInjection` |
| 1130 | function | `validateObfuscatedFlags` |
| 1549 | function | `hasBackslashEscapedWhitespace` |
| 1583 | function | `validateBackslashEscapedWhitespace` |
| 1631 | function | `hasBackslashEscapedOperator` |
| 1696 | function | `validateBackslashEscapedOperators` |
| 1727 | function | `isEscapedAtPosition` |
| 1751 | function | `validateBraceExpansion` |
| 1902 | function | `validateUnicodeWhitespace` |
| 1919 | function | `validateMidWordHash` |

### `tools/BashTool/BashTool.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 95 | export function | `isSearchOrReadBashCommand` |
| 178 | function | `isSilentBashCommand` |
| 260 | type | `InputSchema` |
| 264 | export type | `BashToolInput` |
| 266 | function | `getCommandTypeForLogging` |
| 295 | type | `OutputSchema` |
| 296 | export type | `Out` |
| 307 | function | `isAutobackgroundingAllowed` |
| 322 | export function | `detectBlockedSleepPattern` |
| 350 | type | `SimulatedSedEditResult` |
| 353 | type | `SimulatedSedEditContext` |
| 360 | async function | `applySedEdit` |
| 420 | export constant | `BashTool` |

### `tools/BashTool/BashToolResultMessage.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | type | `Props` |
| 24 | function | `extractSandboxViolations` |
| 45 | function | `extractCwdResetWarning` |
| 66 | export default function | `BashToolResultMessage` |

### `tools/BashTool/commandSemantics.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `CommandSemantic` |
| 22 | function constant | `DEFAULT_SEMANTIC` |
| 94 | function | `getCommandSemantic` |
| 104 | function | `extractBaseCommand` |
| 112 | function | `heuristicallyExtractBaseCommand` |
| 124 | export function | `interpretCommandResult` |

### `tools/BashTool/commentLabel.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `extractBashCommentLabel` |

### `tools/BashTool/destructiveCommandWarning.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `DestructivePattern` |
| 95 | export function | `getDestructiveCommandWarning` |

### `tools/BashTool/modeValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | type | `FilesystemCommand` |
| 19 | function | `isFilesystemCommand` |
| 23 | function | `validateCommandForMode` |
| 72 | export function | `checkPermissionMode` |
| 111 | export function | `getAutoAllowedCommands` |

### `tools/BashTool/pathValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export type | `PathCommand` |
| 70 | function | `checkDangerousRemovalPaths` |
| 126 | function | `filterOutFlags` |
| 142 | function | `parsePatternCommand` |
| 552 | export constant | `COMMAND_OPERATION_TYPE` |
| 603 | function | `validateCommandPaths` |
| 703 | export function | `createPathChecker` |
| 791 | function | `parseCommandArguments` |
| 834 | function | `validateSinglePathCommand` |
| 888 | function | `validateSinglePathCommandArgv` |
| 924 | function | `validateOutputRedirections` |
| 1013 | export function | `checkPathConstraints` |
| 1116 | function | `astRedirectsToOutputRedirections` |
| 1183 | function | `skipTimeoutFlags` |
| 1225 | function | `skipStdbufFlags` |
| 1244 | function | `skipEnvFlags` |
| 1263 | export function | `stripWrappersFromArgv` |

### `tools/BashTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export function | `getDefaultTimeoutMs` |
| 31 | export function | `getMaxTimeoutMs` |
| 35 | function | `getBackgroundUsageNote` |
| 42 | function | `getCommitAndPRInstructions` |
| 167 | function | `dedup` |
| 172 | function | `getSimpleSandboxSection` |

### `tools/BashTool/readOnlyValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | type | `CommandConfig` |
| 1201 | function | `getCommandAllowlist` |
| 1246 | export function | `isCommandSafeViaFlagParsing` |
| 1422 | function | `makeRegexForSafeCommand` |
| 1600 | function | `containsUnquotedExpansion` |
| 1678 | function | `isCommandReadOnly` |
| 1760 | function | `commandHasAnyGit` |
| 1781 | function | `isGitInternalPath` |
| 1795 | function | `extractWritePathsFromSubcommand` |
| 1840 | function | `commandWritesToGitInternalPaths` |
| 1876 | export function | `checkReadOnlyConstraints` |

### `tools/BashTool/sedEditParser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export type | `SedEditInfo` |
| 40 | export function | `isSedInPlaceEdit` |
| 49 | export function | `parseSedEditCommand` |
| 244 | export function | `applySedSubstitution` |

### `tools/BashTool/sedValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | function | `validateFlagsAgainstAllowlist` |
| 44 | export function | `isLinePrintingCommand` |
| 128 | export function | `isPrintCommand` |
| 142 | function | `isSubstitutionCommand` |
| 247 | export function | `sedCommandIsAllowedByAllowlist` |
| 307 | export function | `hasFileArgs` |
| 388 | export function | `extractSedExpressions` |
| 473 | function | `containsDangerousOperations` |
| 644 | export function | `checkSedConstraints` |

### `tools/BashTool/shouldUseSandbox.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `SandboxInput` |
| 21 | function | `containsExcludedCommand` |
| 130 | export function | `shouldUseSandbox` |

### `tools/BashTool/toolName.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export constant | `BASH_TOOL_NAME` |

### `tools/BashTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `BackgroundHint` |
| 85 | export function | `renderToolUseMessage` |
| 131 | export function | `renderToolUseProgressMessage` |
| 154 | export function | `renderToolUseQueuedMessage` |
| 159 | export function | `renderToolResultMessage` |
| 174 | export function | `renderToolUseErrorMessage` |

### `tools/BashTool/utils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `stripEmptyLines` |
| 49 | export function | `isImageOutput` |
| 59 | export function | `parseDataUri` |
| 71 | export function | `buildImageToolResult` |
| 110 | export async function | `resizeShellImageOutput` |
| 133 | export function | `formatOutput` |
| 167 | export function constant | `stdErrAppendShellResetMessage` |
| 170 | export function | `resetCwdIfOutsideProject` |
| 198 | export function | `createContentSummary` |

### `tools/BriefTool/attachments.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export type | `ResolvedAttachment` |
| 26 | export async function | `validateAttachmentPaths` |
| 63 | export async function | `resolveAttachments` |

### `tools/BriefTool/BriefTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | type | `InputSchema` |
| 64 | type | `OutputSchema` |
| 65 | export type | `Output` |
| 88 | export function | `isBriefEntitled` |
| 126 | export function | `isBriefEnabled` |
| 136 | export constant | `BriefTool` |

### `tools/BriefTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `BRIEF_TOOL_NAME` |
| 2 | export constant | `LEGACY_BRIEF_TOOL_NAME` |
| 4 | export constant | `DESCRIPTION` |
| 6 | export constant | `BRIEF_TOOL_PROMPT` |
| 12 | export constant | `BRIEF_PROACTIVE_SECTION` |

### `tools/BriefTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `renderToolUseMessage` |
| 15 | export function | `renderToolResultMessage` |
| 69 | type | `AttachmentListProps` |
| 72 | export function | `AttachmentList` |
| 98 | function | `_temp` |

### `tools/BriefTool/upload.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 69 | function | `getBridgeBaseUrl` |
| 83 | export type | `BriefUploadContext` |
| 92 | export async function | `uploadBriefAttachment` |

### `tools/ConfigTool/ConfigTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 49 | type | `InputSchema` |
| 62 | type | `OutputSchema` |
| 64 | export type | `Input` |
| 65 | export type | `Output` |
| 67 | export constant | `ConfigTool` |
| 436 | function | `getValue` |
| 455 | function | `buildNestedObject` |

### `tools/ConfigTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `CONFIG_TOOL_NAME` |

### `tools/ConfigTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export constant | `DESCRIPTION` |
| 14 | export function | `generatePrompt` |
| 79 | function | `generateModelSection` |

### `tools/ConfigTool/supportedSettings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `SyncableAppStateKey` |
| 15 | type | `SettingConfig` |
| 29 | export constant | `SUPPORTED_SETTINGS` |
| 188 | export function | `isSupported` |
| 192 | export function | `getConfig` |
| 196 | export function | `getAllKeys` |
| 200 | export function | `getOptionsForSetting` |
| 208 | export function | `getPath` |

### `tools/ConfigTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `renderToolUseMessage` |
| 15 | export function | `renderToolResultMessage` |
| 35 | export function | `renderToolUseRejectedMessage` |

### `tools/EnterPlanModeTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `ENTER_PLAN_MODE_TOOL_NAME` |

### `tools/EnterPlanModeTool/EnterPlanModeTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | type | `InputSchema` |
| 33 | type | `OutputSchema` |
| 34 | export type | `Output` |
| 36 | export constant | `EnterPlanModeTool` |

### `tools/EnterPlanModeTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | function | `getEnterPlanModeToolPromptExternal` |
| 101 | function | `getEnterPlanModeToolPromptAnt` |
| 166 | export function | `getEnterPlanModeToolPrompt` |

### `tools/EnterPlanModeTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `renderToolUseMessage` |
| 12 | export function | `renderToolResultMessage` |
| 27 | export function | `renderToolUseRejectedMessage` |

### `tools/EnterWorktreeTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `ENTER_WORKTREE_TOOL_NAME` |

### `tools/EnterWorktreeTool/EnterWorktreeTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 40 | type | `InputSchema` |
| 49 | type | `OutputSchema` |
| 50 | export type | `Output` |
| 52 | export constant | `EnterWorktreeTool` |

### `tools/EnterWorktreeTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export function | `getEnterWorktreeToolPrompt` |

### `tools/EnterWorktreeTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `renderToolUseMessage` |
| 10 | export function | `renderToolResultMessage` |

### `tools/ExitPlanModeTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `EXIT_PLAN_MODE_TOOL_NAME` |
| 2 | export constant | `EXIT_PLAN_MODE_V2_TOOL_NAME` |

### `tools/ExitPlanModeTool/ExitPlanModeV2Tool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 75 | export type | `AllowedPrompt` |
| 90 | type | `InputSchema` |
| 97 | export constant | `_sdkInputSchema` |
| 110 | export constant | `outputSchema` |
| 143 | type | `OutputSchema` |
| 145 | export type | `Output` |
| 147 | export constant | `ExitPlanModeV2Tool` |

### `tools/ExitPlanModeTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export constant | `EXIT_PLAN_MODE_V2_TOOL_PROMPT` |

### `tools/ExitPlanModeTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `renderToolUseMessage` |
| 17 | export function | `renderToolResultMessage` |
| 68 | export function | `renderToolUseRejectedMessage` |

### `tools/ExitWorktreeTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `EXIT_WORKTREE_TOOL_NAME` |

### `tools/ExitWorktreeTool/ExitWorktreeTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 45 | type | `InputSchema` |
| 59 | type | `OutputSchema` |
| 60 | export type | `Output` |
| 62 | type | `ChangeSummary` |
| 79 | async function | `countWorktreeChanges` |
| 122 | function | `restoreSessionToOriginalCwd` |
| 148 | export constant | `ExitWorktreeTool` |

### `tools/ExitWorktreeTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export function | `getExitWorktreeToolPrompt` |

### `tools/ExitWorktreeTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `renderToolUseMessage` |
| 10 | export function | `renderToolResultMessage` |

### `tools/FileEditTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export constant | `FILE_EDIT_TOOL_NAME` |
| 5 | export constant | `CLAUDE_FOLDER_PERMISSION_PATTERN` |

### `tools/FileEditTool/FileEditTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 86 | export constant | `FileEditTool` |
| 599 | function | `readFileForEdit` |

### `tools/FileEditTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | function | `getPreReadInstruction` |
| 8 | export function | `getEditToolDescription` |
| 12 | function | `getDefaultEditDescription` |

### `tools/FileEditTool/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | type | `InputSchema` |
| 24 | export type | `FileEditInput` |
| 27 | export type | `EditInput` |
| 30 | export type | `FileEdit` |
| 36 | export constant | `hunkSchema` |
| 46 | export constant | `gitDiffSchema` |
| 81 | type | `OutputSchema` |
| 83 | export type | `FileEditOutput` |

### `tools/FileEditTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `userFacingName` |
| 46 | export function | `getToolUseSummary` |
| 57 | export function | `renderToolUseMessage` |
| 77 | export function | `renderToolResultMessage` |
| 92 | export function | `renderToolUseRejectedMessage` |
| 128 | export function | `renderToolUseErrorMessage` |
| 155 | type | `RejectionDiffData` |
| 160 | function | `EditRejectionDiff` |
| 213 | function | `EditRejectionBody` |
| 241 | async function | `loadRejectionDiff` |

### `tools/FileEditTool/utils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export constant | `LEFT_SINGLE_CURLY_QUOTE` |
| 22 | export constant | `RIGHT_SINGLE_CURLY_QUOTE` |
| 23 | export constant | `LEFT_DOUBLE_CURLY_QUOTE` |
| 24 | export constant | `RIGHT_DOUBLE_CURLY_QUOTE` |
| 31 | export function | `normalizeQuotes` |
| 44 | export function | `stripTrailingWhitespace` |
| 73 | export function | `findActualString` |
| 104 | export function | `preserveQuoteStyle` |
| 138 | function | `isOpeningContext` |
| 156 | function | `applyCurlyDoubleQuotes` |
| 173 | function | `applyCurlySingleQuotes` |
| 206 | export function | `applyEditToFile` |
| 234 | export function | `getPatchForEdit` |
| 262 | export function | `getPatchForEdits` |
| 362 | export function | `getSnippetForTwoFileDiff` |
| 417 | export function | `getSnippetForPatch` |
| 468 | export function | `getSnippet` |
| 495 | export function | `getEditsForPatch` |
| 557 | function | `desanitizeMatchString` |
| 581 | export function | `normalizeFileEditInput` |
| 664 | export function | `areFileEditsEquivalent` |
| 732 | export function | `areFileEditsInputsEquivalent` |

### `tools/FileReadTool/FileReadTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 117 | function | `isBlockedDevicePath` |
| 147 | function | `getAlternateScreenshotPath` |
| 162 | type | `FileReadListener` |
| 165 | export function | `registerFileReadListener` |
| 175 | export class | `MaxFileReadTokenExceededError` |
| 195 | function | `detectSessionFileType` |
| 244 | type | `InputSchema` |
| 246 | export type | `Input` |
| 333 | type | `OutputSchema` |
| 335 | export type | `Output` |
| 337 | export constant | `FileReadTool` |
| 720 | function | `pickLineFormatInstruction` |
| 725 | function | `formatFileLines` |
| 729 | export constant | `CYBER_RISK_MITIGATION_REMINDER` |
| 735 | function | `shouldIncludeFileReadMitigation` |
| 749 | function | `memoryFileFreshnessPrefix` |
| 755 | async function | `validateContentTokens` |
| 774 | type | `ImageResult` |
| 784 | function | `createImageResponse` |
| 804 | async function | `callInner` |
| 1097 | export async function | `readImageWithTokenBudget` |

### `tools/FileReadTool/imageProcessor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `SharpInstance` |
| 21 | export type | `SharpFunction` |
| 23 | type | `SharpCreatorOptions` |
| 32 | type | `SharpCreator` |
| 37 | export async function | `getImageProcessor` |
| 74 | export async function | `getImageCreator` |
| 88 | type | `MaybeDefault` |
| 90 | function | `unwrapDefault` |

### `tools/FileReadTool/limits.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export constant | `DEFAULT_MAX_OUTPUT_TOKENS` |
| 24 | function | `getEnvMaxTokens` |
| 35 | export type | `FileReadingLimits` |
| 53 | export function constant | `getDefaultFileReadingLimits` |

### `tools/FileReadTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export constant | `FILE_READ_TOOL_NAME` |
| 7 | export constant | `FILE_UNCHANGED_STUB` |
| 10 | export constant | `MAX_LINES_TO_READ` |
| 12 | export constant | `DESCRIPTION` |
| 14 | export constant | `LINE_FORMAT_INSTRUCTION` |
| 17 | export constant | `OFFSET_INSTRUCTION_DEFAULT` |
| 20 | export constant | `OFFSET_INSTRUCTION_TARGETED` |
| 27 | export function | `renderPromptTemplate` |

### `tools/FileReadTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `getAgentOutputTaskId` |
| 30 | export function | `renderToolUseMessage` |
| 66 | export function | `renderToolUseTag` |
| 77 | export function | `renderToolResultMessage` |
| 144 | export function | `renderToolUseErrorMessage` |
| 165 | export function | `userFacingName` |
| 174 | export function | `getToolUseSummary` |

### `tools/FileWriteTool/FileWriteTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 66 | type | `InputSchema` |
| 89 | type | `OutputSchema` |
| 91 | export type | `Output` |
| 92 | export type | `FileWriteToolInput` |
| 94 | export constant | `FileWriteTool` |

### `tools/FileWriteTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `FILE_WRITE_TOOL_NAME` |
| 4 | export constant | `DESCRIPTION` |
| 6 | function | `getPreReadInstruction` |
| 10 | export function | `getWriteToolDescription` |

### `tools/FileWriteTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | export function | `countLines` |
| 39 | function | `FileWriteToolCreatedMessage` |
| 128 | export function | `userFacingName` |
| 142 | export function | `isResultTruncated` |
| 156 | export function | `getToolUseSummary` |
| 165 | export function | `renderToolUseMessage` |
| 184 | export function | `renderToolUseRejectedMessage` |
| 199 | type | `RejectionDiffData` |
| 208 | function | `WriteRejectionDiff` |
| 271 | function | `WriteRejectionBody` |
| 310 | async function | `loadRejectionDiff` |
| 350 | export function | `renderToolUseErrorMessage` |
| 362 | export function | `renderToolResultMessage` |

### `tools/GlobTool/GlobTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 37 | type | `InputSchema` |
| 53 | type | `OutputSchema` |
| 55 | export type | `Output` |
| 57 | export constant | `GlobTool` |

### `tools/GlobTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `GLOB_TOOL_NAME` |
| 3 | export constant | `DESCRIPTION` |

### `tools/GlobTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `userFacingName` |
| 14 | export function | `renderToolUseMessage` |
| 33 | export function | `renderToolUseErrorMessage` |
| 53 | export constant | `renderToolResultMessage` |
| 54 | export function | `getToolUseSummary` |

### `tools/GrepTool/GrepTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 91 | type | `InputSchema` |
| 110 | function | `applyHeadLimit` |
| 134 | function | `formatLimitInfo` |
| 156 | type | `OutputSchema` |
| 158 | type | `Output` |
| 160 | export constant | `GrepTool` |

### `tools/GrepTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `GREP_TOOL_NAME` |
| 6 | export function | `getDescription` |

### `tools/GrepTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | function | `SearchResultSummary` |
| 119 | type | `Output` |
| 127 | export function | `renderToolUseMessage` |
| 147 | export function | `renderToolUseErrorMessage` |
| 165 | export function | `renderToolResultMessage` |
| 188 | export function | `getToolUseSummary` |

### `tools/ListMcpResourcesTool/ListMcpResourcesTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | type | `InputSchema` |
| 36 | type | `OutputSchema` |
| 38 | export type | `Output` |
| 40 | export constant | `ListMcpResourcesTool` |

### `tools/ListMcpResourcesTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `LIST_MCP_RESOURCES_TOOL_NAME` |
| 3 | export constant | `DESCRIPTION` |
| 12 | export constant | `PROMPT` |

### `tools/ListMcpResourcesTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `renderToolUseMessage` |
| 14 | export function | `renderToolResultMessage` |

### `tools/LSPTool/formatters.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | function | `formatUri` |
| 78 | function | `groupByFile` |
| 99 | function | `formatLocation` |
| 109 | function | `locationLinkToLocation` |
| 119 | function | `isLocationLink` |
| 127 | export function | `formatGoToDefinitionResult` |
| 174 | export function | `formatFindReferencesResult` |
| 223 | function | `extractMarkupText` |
| 253 | export function | `formatHoverResult` |
| 272 | function | `symbolKindToString` |
| 307 | function | `formatDocumentSymbolNode` |
| 340 | export function | `formatDocumentSymbolResult` |
| 371 | export function | `formatWorkspaceSymbolResult` |
| 428 | function | `formatCallHierarchyItem` |
| 455 | export function | `formatPrepareCallHierarchyResult` |
| 478 | export function | `formatIncomingCallsResult` |
| 538 | export function | `formatOutgoingCallsResult` |

### `tools/LSPTool/LSPTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 87 | type | `InputSchema` |
| 122 | type | `OutputSchema` |
| 124 | export type | `Output` |
| 125 | export type | `Input` |
| 127 | export constant | `LSPTool` |
| 427 | function | `getMethodAndParams` |
| 518 | function | `countSymbols` |
| 531 | function | `countUniqueFiles` |
| 538 | function | `uriToFilePath` |
| 556 | async function | `filterGitIgnoredLocations` |
| 616 | function | `isLocationLink` |
| 623 | function | `toLocation` |
| 636 | function | `formatResult` |
| 835 | function | `countUniqueFilesFromCallItems` |
| 844 | function | `countUniqueFilesFromIncomingCalls` |
| 855 | function | `countUniqueFilesFromOutgoingCalls` |

### `tools/LSPTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `LSP_TOOL_NAME` |
| 3 | export constant | `DESCRIPTION` |

### `tools/LSPTool/schemas.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `lspToolInputSchema` |
| 196 | export type | `LSPToolInput` |
| 201 | export function | `isValidLSPOperation` |

### `tools/LSPTool/symbolContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export function | `getSymbolAtPosition` |

### `tools/LSPTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 61 | function | `LSPResultSummary` |
| 160 | export function | `userFacingName` |
| 163 | export function | `renderToolUseMessage` |
| 200 | export function | `renderToolUseErrorMessage` |
| 212 | export function | `renderToolResultMessage` |

### `tools/McpAuthTool/McpAuthTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | type | `InputSchema` |
| 26 | export type | `McpAuthOutput` |
| 32 | function | `getConfigUrl` |
| 49 | export function | `createMcpAuthTool` |

### `tools/MCPTool/classifyForCollapse.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 588 | function | `normalize` |
| 595 | export function | `classifyMcpToolForCollapse` |

### `tools/MCPTool/MCPTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export constant | `inputSchema` |
| 15 | type | `InputSchema` |
| 17 | export constant | `outputSchema` |
| 20 | type | `OutputSchema` |
| 22 | export type | `Output` |
| 27 | export constant | `MCPTool` |

### `tools/MCPTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export constant | `PROMPT` |
| 3 | export constant | `DESCRIPTION` |

### `tools/MCPTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 41 | export function | `renderToolUseMessage` |
| 57 | export function | `renderToolUseProgressMessage` |
| 91 | export function | `renderToolResultMessage` |
| 159 | function | `MCPTextOutput` |
| 258 | function | `_temp2` |
| 262 | function | `_temp` |
| 266 | function | `parseJsonEntries` |
| 298 | export function | `tryFlattenJson` |
| 327 | export function | `tryUnwrapTextPayload` |
| 372 | export function | `trySlackSendCompact` |

### `tools/NotebookEditTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export constant | `NOTEBOOK_EDIT_TOOL_NAME` |

### `tools/NotebookEditTool/NotebookEditTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export constant | `inputSchema` |
| 58 | type | `InputSchema` |
| 60 | export constant | `outputSchema` |
| 86 | type | `OutputSchema` |
| 88 | export type | `Output` |
| 90 | export constant | `NotebookEditTool` |

### `tools/NotebookEditTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `DESCRIPTION` |
| 3 | export constant | `PROMPT` |

### `tools/NotebookEditTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `getToolUseSummary` |
| 22 | export function | `renderToolUseMessage` |
| 48 | export function | `renderToolUseRejectedMessage` |
| 60 | export function | `renderToolUseErrorMessage` |
| 72 | export function | `renderToolResultMessage` |

### `tools/PowerShellTool/clmTypes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export constant | `CLM_ALLOWED_TYPES` |
| 194 | export function | `normalizeTypeName` |
| 209 | export function | `isClmAllowedType` |

### `tools/PowerShellTool/commandSemantics.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export type | `CommandSemantic` |
| 32 | function constant | `DEFAULT_SEMANTIC` |
| 41 | function constant | `GREP_SEMANTIC` |
| 100 | function | `extractBaseCommand` |
| 121 | function | `heuristicallyExtractBaseCommand` |
| 130 | export function | `interpretCommandResult` |

### `tools/PowerShellTool/commonParameters.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export constant | `COMMON_SWITCHES` |
| 14 | export constant | `COMMON_VALUE_PARAMS` |
| 27 | export constant | `COMMON_PARAMETERS` |

### `tools/PowerShellTool/destructiveCommandWarning.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `DestructivePattern` |
| 102 | export function | `getDestructiveCommandWarning` |

### `tools/PowerShellTool/gitSafety.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | function | `resolveCwdReentry` |
| 48 | function | `normalizeGitPathArg` |
| 106 | function | `resolveEscapingPathToCwdRelative` |
| 124 | function | `matchesGitInternalPrefix` |
| 139 | export function | `isGitInternalPathPS` |
| 158 | export function | `isDotGitPathPS` |
| 170 | function | `matchesDotGitPrefix` |

### `tools/PowerShellTool/modeValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 40 | function | `isAcceptEditsAllowedCmdlet` |
| 64 | function | `isItemTypeParamAbbrev` |
| 82 | export function | `isSymlinkCreatingCommand` |
| 132 | export function | `checkPermissionMode` |

### `tools/PowerShellTool/pathValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 52 | type | `FileOperationType` |
| 54 | type | `PathCheckResult` |
| 59 | type | `ResolvedPathCheckResult` |
| 88 | type | `CmdletPathConfig` |

### `tools/PowerShellTool/powershellPermissions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 118 | async function | `extractCommandName` |
| 132 | export function | `powershellPermissionRule` |
| 150 | function | `suggestionForExactCommand` |
| 160 | type | `PowerShellInput` |
| 170 | function | `filterRulesByContentsMatchingInput` |
| 338 | function | `matchingRulesForInput` |
| 385 | export function | `powershellToolCheckExactMatchPermission` |
| 435 | export function | `powershellToolCheckPermission` |
| 519 | type | `SubCommandInfo` |
| 539 | async function | `getSubCommandsForPermissionCheck` |
| 639 | export async function | `powershellToolHasPermission` |

### `tools/PowerShellTool/powershellSecurity.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | type | `PowerShellSecurityResult` |
| 46 | function | `isPowerShellExecutable` |
| 83 | function | `psExeHasParamAbbreviation` |
| 106 | function | `checkInvokeExpression` |
| 143 | function | `checkDynamicCommandName` |
| 166 | function | `checkEncodedCommand` |
| 192 | function | `checkPwshCommandOrFile` |
| 225 | function | `isDownloader` |
| 229 | function | `isIex` |
| 234 | function | `checkDownloadCradles` |
| 276 | function | `checkDownloadUtilities` |
| 321 | function | `checkAddType` |
| 343 | function | `checkComObject` |
| 452 | function | `checkDangerousFilePathExecution` |
| 499 | function | `checkForEachMemberName` |
| 550 | function | `checkStartProcess` |
| 663 | function | `checkScriptBlockInjection` |
| 714 | function | `checkSubExpressions` |
| 731 | function | `checkExpandableStrings` |
| 746 | function | `checkSplatting` |
| 761 | function | `checkStopParsing` |
| 776 | function | `checkMemberInvocations` |
| 801 | function | `checkTypeLiterals` |
| 822 | function | `checkInvokeItem` |
| 851 | function | `checkScheduledTask` |
| 908 | function | `checkEnvVarManipulation` |
| 946 | function | `checkModuleLoading` |
| 982 | function | `checkRuntimeStateManipulation` |
| 1016 | function | `checkWmiProcessSpawn` |
| 1042 | export function | `powershellCommandIsSafe` |

### `tools/PowerShellTool/PowerShellTool.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 101 | function | `isSearchOrReadPowerShellCommand` |
| 176 | function | `isAutobackgroundingAllowed` |
| 189 | export function | `detectBlockedSleepPattern` |
| 220 | function | `isWindowsSandboxPolicyViolation` |
| 240 | type | `InputSchema` |
| 244 | export type | `PowerShellToolInput` |
| 257 | type | `OutputSchema` |
| 258 | export type | `Out` |
| 262 | function | `getCommandTypeForLogging` |
| 272 | export constant | `PowerShellTool` |

### `tools/PowerShellTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `getDefaultTimeoutMs` |
| 22 | export function | `getMaxTimeoutMs` |
| 26 | function | `getBackgroundUsageNote` |
| 33 | function | `getSleepGuidance` |
| 51 | function | `getEditionSection` |
| 73 | export async function | `getPrompt` |

### `tools/PowerShellTool/readOnlyValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `ParsedStatement` |
| 39 | type | `CommandConfig` |
| 76 | export function | `argLeaksValue` |

### `tools/PowerShellTool/toolName.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export constant | `POWERSHELL_TOOL_NAME` |

### `tools/PowerShellTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `renderToolUseMessage` |
| 50 | export function | `renderToolUseProgressMessage` |
| 73 | export function | `renderToolUseQueuedMessage` |
| 78 | export function | `renderToolResultMessage` |
| 120 | export function | `renderToolUseErrorMessage` |

### `tools/ReadMcpResourceTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `DESCRIPTION` |
| 10 | export constant | `PROMPT` |

### `tools/ReadMcpResourceTool/ReadMcpResourceTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export constant | `inputSchema` |
| 28 | type | `InputSchema` |
| 30 | export constant | `outputSchema` |
| 45 | type | `OutputSchema` |
| 47 | export type | `Output` |
| 49 | export constant | `ReadMcpResourceTool` |

### `tools/ReadMcpResourceTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `renderToolUseMessage` |
| 16 | export function | `userFacingName` |
| 19 | export function | `renderToolResultMessage` |

### `tools/registry/baseTools.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 47 | export constant | `REPLTool` |
| 88 | export function constant | `getTeamCreateTool` |
| 91 | export function constant | `getTeamDeleteTool` |
| 94 | export function constant | `getSendMessageTool` |
| 123 | export constant | `coordinatorModeModule` |
| 141 | function constant | `getPowerShellTool` |
| 166 | export constant | `TOOL_PRESETS` |
| 168 | export type | `ToolPreset` |
| 170 | export function | `parseToolPreset` |
| 184 | export function | `getToolsForDefaultPreset` |
| 198 | export function | `getAllBaseTools` |

### `tools/registry/filtering.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `filterToolsByDenyRules` |

### `tools/registry/runtimeTools.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function constant | `getTools` |

### `tools/registry/toolPool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export function | `assembleToolPool` |
| 61 | export function | `getMergedTools` |

### `tools/RemoteTriggerTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `REMOTE_TRIGGER_TOOL_NAME` |
| 3 | export constant | `DESCRIPTION` |
| 6 | export constant | `PROMPT` |

### `tools/RemoteTriggerTool/RemoteTriggerTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | type | `InputSchema` |
| 33 | export type | `Input` |
| 41 | type | `OutputSchema` |
| 42 | export type | `Output` |
| 46 | export constant | `RemoteTriggerTool` |

### `tools/RemoteTriggerTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `renderToolUseMessage` |
| 9 | export function | `renderToolResultMessage` |

### `tools/REPLTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export constant | `REPL_TOOL_NAME` |
| 23 | export function | `isReplModeEnabled` |
| 37 | export constant | `REPL_ONLY_TOOLS` |

### `tools/REPLTool/primitiveTools.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | export function | `getReplPrimitiveTools` |

### `tools/ScheduleCronTool/CronCreateTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 43 | type | `InputSchema` |
| 53 | type | `OutputSchema` |
| 54 | export type | `CreateOutput` |
| 56 | export constant | `CronCreateTool` |

### `tools/ScheduleCronTool/CronDeleteTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | type | `InputSchema` |
| 32 | type | `OutputSchema` |
| 33 | export type | `DeleteOutput` |
| 35 | export constant | `CronDeleteTool` |

### `tools/ScheduleCronTool/CronListTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `InputSchema` |
| 34 | type | `OutputSchema` |
| 35 | export type | `ListOutput` |
| 37 | export constant | `CronListTool` |

### `tools/ScheduleCronTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `DEFAULT_MAX_AGE_DAYS` |
| 36 | export function | `isKairosCronEnabled` |
| 56 | export function | `isDurableCronEnabled` |
| 64 | export constant | `CRON_CREATE_TOOL_NAME` |
| 65 | export constant | `CRON_DELETE_TOOL_NAME` |
| 66 | export constant | `CRON_LIST_TOOL_NAME` |
| 68 | export function | `buildCronCreateDescription` |
| 74 | export function | `buildCronCreatePrompt` |
| 123 | export constant | `CRON_DELETE_DESCRIPTION` |
| 124 | export function | `buildCronDeletePrompt` |
| 130 | export constant | `CRON_LIST_DESCRIPTION` |
| 131 | export function | `buildCronListPrompt` |

### `tools/ScheduleCronTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `renderCreateToolUseMessage` |
| 17 | export function | `renderCreateResultMessage` |
| 28 | export function | `renderDeleteToolUseMessage` |
| 33 | export function | `renderDeleteResultMessage` |
| 43 | export function | `renderListToolUseMessage` |
| 46 | export function | `renderListResultMessage` |

### `tools/SendMessageTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `SEND_MESSAGE_TOOL_NAME` |

### `tools/SendMessageTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `DESCRIPTION` |
| 5 | export function | `getPrompt` |

### `tools/SendMessageTool/SendMessageTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 88 | type | `InputSchema` |
| 90 | export type | `Input` |
| 92 | export type | `MessageRouting` |
| 101 | export type | `MessageOutput` |
| 107 | export type | `BroadcastOutput` |
| 114 | export type | `RequestOutput` |
| 121 | export type | `ResponseOutput` |
| 127 | export type | `SendMessageToolOutput` |
| 133 | function | `findTeammateColor` |
| 149 | async function | `handleMessage` |
| 191 | async function | `handleBroadcast` |
| 268 | async function | `handleShutdownRequest` |
| 305 | async function | `handleShutdownApproval` |
| 401 | async function | `handleShutdownRejection` |
| 434 | async function | `handlePlanApproval` |
| 478 | async function | `handlePlanRejection` |
| 520 | export constant | `SendMessageTool` |

### `tools/SendMessageTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `renderToolUseMessage` |
| 15 | export function | `renderToolResultMessage` |

### `tools/shared/gitOperationTracking.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | function | `gitCmdRe` |
| 35 | export type | `CommitKind` |
| 36 | export type | `BranchAction` |
| 37 | export type | `PrAction` |
| 58 | function | `parsePrUrl` |
| 73 | function | `findPrInStdout` |
| 79 | export function | `parseGitCommitId` |
| 93 | function | `parseGitPushBranch` |
| 104 | function | `parsePrNumberFromText` |
| 113 | function | `parseRefFromCommand` |
| 135 | export function | `detectGitOperation` |
| 189 | export function | `trackGitOperations` |

### `tools/shared/spawnMultiAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 72 | function | `getDefaultTeammateModel` |
| 93 | export function | `resolveTeammateModel` |
| 107 | export type | `SpawnOutput` |
| 122 | export type | `SpawnTeammateConfig` |
| 139 | type | `SpawnInput` |
| 159 | async function | `hasSession` |
| 171 | async function | `ensureSession` |
| 193 | function | `getTeammateCommand` |
| 208 | function | `buildInheritedCliFlags` |
| 267 | export async function | `generateUniqueTeammateName` |
| 305 | async function | `handleSpawnSplitPane` |
| 545 | async function | `handleSpawnSeparateWindow` |
| 760 | function | `registerOutOfProcessTeammateTask` |
| 840 | async function | `handleSpawnInProcess` |
| 1040 | async function | `handleSpawn` |
| 1088 | export async function | `spawnTeammate` |

### `tools/SkillTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `SKILL_TOOL_NAME` |

### `tools/SkillTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export constant | `SKILL_BUDGET_CONTEXT_PERCENT` |
| 22 | export constant | `CHARS_PER_TOKEN` |
| 23 | export constant | `DEFAULT_CHAR_BUDGET` |
| 29 | export constant | `MAX_LISTING_DESC_CHARS` |
| 31 | export function | `getCharBudget` |
| 43 | function | `getCommandDescription` |
| 52 | function | `formatCommandDescription` |
| 70 | export function | `formatCommandsWithinBudget` |
| 173 | export async function constant | `getPrompt` |
| 198 | export async function | `getSkillToolInfo` |
| 213 | export function | `getLimitedSkillToolCommands` |
| 217 | export function | `clearPromptCache` |
| 221 | export async function | `getSkillInfo` |

### `tools/SkillTool/SkillTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 81 | async function | `getAllCommands` |
| 122 | async function | `executeForkedSkill` |
| 291 | export constant | `inputSchema` |
| 299 | type | `InputSchema` |
| 301 | export constant | `outputSchema` |
| 327 | type | `OutputSchema` |
| 329 | export type | `Output` |
| 331 | export constant | `SkillTool` |
| 910 | function | `skillHasOnlySafeProperties` |
| 935 | function | `isOfficialMarketplaceSkill` |
| 949 | function | `extractUrlScheme` |
| 969 | async function | `executeRemoteSkill` |

### `tools/SkillTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | type | `Input` |
| 20 | export function | `renderToolResultMessage` |
| 47 | export function | `renderToolUseMessage` |
| 62 | export function | `renderToolUseProgressMessage` |
| 94 | export function | `renderToolUseRejectedMessage` |
| 111 | export function | `renderToolUseErrorMessage` |

### `tools/SleepTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `SLEEP_TOOL_NAME` |
| 5 | export constant | `DESCRIPTION` |
| 7 | export constant | `SLEEP_TOOL_PROMPT` |

### `tools/SyntheticOutputTool/SyntheticOutputTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `InputSchema` |
| 17 | type | `OutputSchema` |
| 18 | export type | `Output` |
| 20 | export constant | `SYNTHETIC_OUTPUT_TOOL_NAME` |
| 22 | export function | `isSyntheticOutputToolEnabled` |
| 28 | export constant | `SyntheticOutputTool` |
| 103 | type | `CreateResult` |
| 116 | export function | `createSyntheticOutputTool` |
| 127 | function | `buildSyntheticOutputTool` |

### `tools/TaskCreateTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TASK_CREATE_TOOL_NAME` |

### `tools/TaskCreateTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `DESCRIPTION` |
| 5 | export function | `getPrompt` |

### `tools/TaskCreateTool/TaskCreateTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | type | `InputSchema` |
| 44 | type | `OutputSchema` |
| 46 | export type | `Output` |
| 48 | export constant | `TaskCreateTool` |

### `tools/TaskGetTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TASK_GET_TOOL_NAME` |

### `tools/TaskGetTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `DESCRIPTION` |
| 3 | export constant | `PROMPT` |

### `tools/TaskGetTool/TaskGetTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `InputSchema` |
| 34 | type | `OutputSchema` |
| 36 | export type | `Output` |
| 38 | export constant | `TaskGetTool` |

### `tools/TaskListTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TASK_LIST_TOOL_NAME` |

### `tools/TaskListTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `DESCRIPTION` |
| 5 | export function | `getPrompt` |

### `tools/TaskListTool/TaskListTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `InputSchema` |
| 29 | type | `OutputSchema` |
| 31 | export type | `Output` |
| 33 | export constant | `TaskListTool` |

### `tools/TaskOutputTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TASK_OUTPUT_TOOL_NAME` |

### `tools/TaskOutputTool/TaskOutputTool.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | type | `InputSchema` |
| 36 | type | `TaskOutputToolInput` |
| 39 | type | `TaskOutput` |
| 51 | type | `TaskOutputToolOutput` |
| 60 | async function | `getTaskOutputData` |
| 118 | async function | `waitForTaskCompletion` |
| 144 | export constant | `TaskOutputTool` |
| 353 | function | `TaskOutputResultDisplay` |
| 583 | export default | `default` |

### `tools/TaskStopTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TASK_STOP_TOOL_NAME` |
| 3 | export constant | `DESCRIPTION` |

### `tools/TaskStopTool/TaskStopTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | type | `InputSchema` |
| 35 | type | `OutputSchema` |
| 37 | export type | `Output` |
| 39 | export constant | `TaskStopTool` |

### `tools/TaskStopTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `renderToolUseMessage` |
| 12 | function | `truncateCommand` |
| 23 | export function | `renderToolResultMessage` |

### `tools/TaskUpdateTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TASK_UPDATE_TOOL_NAME` |

### `tools/TaskUpdateTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `DESCRIPTION` |
| 3 | export constant | `PROMPT` |

### `tools/TaskUpdateTool/TaskUpdateTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 67 | type | `InputSchema` |
| 84 | type | `OutputSchema` |
| 86 | export type | `Output` |
| 88 | export constant | `TaskUpdateTool` |

### `tools/TeamCreateTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TEAM_CREATE_TOOL_NAME` |

### `tools/TeamCreateTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export function | `getPrompt` |

### `tools/TeamCreateTool/TeamCreateTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 50 | type | `InputSchema` |
| 52 | export type | `Output` |
| 58 | export type | `Input` |
| 64 | function | `generateUniqueTeamName` |
| 74 | export constant | `TeamCreateTool` |

### `tools/TeamCreateTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `renderToolUseMessage` |

### `tools/TeamDeleteTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TEAM_DELETE_TOOL_NAME` |

### `tools/TeamDeleteTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export function | `getPrompt` |

### `tools/TeamDeleteTool/TeamDeleteTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | type | `InputSchema` |
| 24 | export type | `Output` |
| 30 | export type | `Input` |
| 32 | export constant | `TeamDeleteTool` |

### `tools/TeamDeleteTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `renderToolUseMessage` |
| 7 | export function | `renderToolResultMessage` |

### `tools/testing/TestingPermissionTool.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | type | `InputSchema` |
| 12 | export constant | `TestingPermissionTool` |

### `tools/TodoWriteTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TODO_WRITE_TOOL_NAME` |

### `tools/TodoWriteTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `PROMPT` |
| 183 | export constant | `DESCRIPTION` |

### `tools/TodoWriteTool/TodoWriteTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `InputSchema` |
| 27 | type | `OutputSchema` |
| 29 | export type | `Output` |
| 31 | export constant | `TodoWriteTool` |

### `tools/ToolSearchTool/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TOOL_SEARCH_TOOL_NAME` |

### `tools/ToolSearchTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | function | `getToolLocationHint` |
| 62 | export function | `isDeferredTool` |
| 115 | export function | `formatDeferredToolLine` |
| 119 | export function | `getPrompt` |

### `tools/ToolSearchTool/ToolSearchTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export constant | `inputSchema` |
| 35 | type | `InputSchema` |
| 37 | export constant | `outputSchema` |
| 45 | type | `OutputSchema` |
| 47 | export type | `Output` |
| 55 | function | `getDeferredToolsCacheKey` |
| 66 | function constant | `getToolDescriptionMemoized` |
| 91 | function | `maybeInvalidateCache` |
| 102 | export function | `clearToolSearchDescriptionCache` |
| 110 | function | `buildSearchResult` |
| 132 | function | `parseToolName` |
| 167 | function | `compileTermPatterns` |
| 186 | async function | `searchToolsWithKeywords` |
| 304 | export constant | `ToolSearchTool` |

### `tools/utils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `tagMessagesWithToolUseID` |
| 30 | export function | `getToolUseIDFromParentMessage` |

### `tools/WebFetchTool/preapproved.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export constant | `PREAPPROVED_HOSTS` |
| 154 | export function | `isPreapprovedHost` |

### `tools/WebFetchTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `WEB_FETCH_TOOL_NAME` |
| 3 | export constant | `DESCRIPTION` |
| 23 | export function | `makeSecondaryModelPrompt` |

### `tools/WebFetchTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `renderToolUseMessage` |
| 29 | export function | `renderToolUseProgressMessage` |
| 34 | export function | `renderToolResultMessage` |
| 63 | export function | `getToolUseSummary` |

### `tools/WebFetchTool/utils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | class | `DomainBlockedError` |
| 28 | class | `DomainCheckFailedError` |
| 37 | class | `EgressBlockedError` |
| 51 | type | `CacheEntry` |
| 80 | export function | `clearWebFetchCache` |
| 90 | type | `TurndownCtor` |
| 92 | function | `getTurndownService` |
| 128 | export constant | `MAX_MARKDOWN_LENGTH` |
| 130 | export function | `isPreapprovedUrl` |
| 139 | export function | `validateURL` |
| 171 | type | `DomainCheckResult` |
| 176 | export async function | `checkDomainBlocklist` |
| 212 | export function | `isPermittedRedirect` |
| 255 | type | `RedirectInfo` |
| 262 | export async function | `getWithPermittedRedirects` |

### `tools/WebFetchTool/WebFetchTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | type | `InputSchema` |
| 46 | type | `OutputSchema` |
| 48 | export type | `Output` |
| 50 | function | `webFetchToolInputToPermissionRuleContent` |
| 66 | export constant | `WebFetchTool` |
| 309 | function | `buildSuggestions` |

### `tools/WebSearchTool/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `WEB_SEARCH_TOOL_NAME` |
| 5 | export function | `getWebSearchPrompt` |

### `tools/WebSearchTool/UI.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | function | `getSearchSummary` |
| 25 | export function | `renderToolUseMessage` |
| 55 | export function | `renderToolUseProgressMessage` |
| 79 | export function | `renderToolResultMessage` |
| 93 | export function | `getToolUseSummary` |

### `tools/WebSearchTool/WebSearchTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | type | `InputSchema` |
| 40 | type | `Input` |
| 54 | export type | `SearchResult` |
| 67 | type | `OutputSchema` |
| 69 | export type | `Output` |
| 76 | function | `makeToolSchema` |
| 86 | function | `makeOutputFromSearchResponse` |
| 152 | export constant | `WebSearchTool` |


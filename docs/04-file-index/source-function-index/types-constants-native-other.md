# Source Function Index: types-constants-native-other

## Purpose
List top-level declarations and line numbers for files in the `types-constants-native-other` group.

## Source Facts
- Files in this group: 155.
- Files with detected declarations: 155.
- Detected declarations: 1080.

## Files

### `bootstrap/state.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | type | `RegisteredHookMatcher` |
| 37 | export type | `ChannelEntry` |
| 41 | export type | `AttributedCounter` |
| 45 | type | `State` |
| 260 | function | `getInitialState` |
| 431 | export function | `getSessionId` |
| 435 | export function | `regenerateSessionId` |
| 452 | export function | `getParentSessionId` |
| 468 | export function | `switchSession` |
| 489 | export constant | `onSessionSwitch` |
| 496 | export function | `getSessionProjectDir` |
| 500 | export function | `getOriginalCwd` |
| 511 | export function | `getProjectRoot` |
| 515 | export function | `setOriginalCwd` |
| 523 | export function | `setProjectRoot` |
| 527 | export function | `getCwdState` |
| 531 | export function | `setCwdState` |
| 535 | export function | `getDirectConnectServerUrl` |
| 539 | export function | `setDirectConnectServerUrl` |
| 543 | export function | `addToTotalDurationState` |
| 551 | export function | `resetTotalDurationStateAndCost_FOR_TESTS_ONLY` |
| 557 | export function | `addToTotalCostState` |
| 566 | export function | `getTotalCostUSD` |
| 570 | export function | `getTotalAPIDuration` |
| 574 | export function | `getTotalDuration` |
| 578 | export function | `getTotalAPIDurationWithoutRetries` |
| 582 | export function | `getTotalToolDuration` |
| 586 | export function | `addToToolDuration` |
| 592 | export function | `getTurnHookDurationMs` |
| 596 | export function | `addToTurnHookDuration` |
| 601 | export function | `resetTurnHookDuration` |
| 606 | export function | `getTurnHookCount` |
| 610 | export function | `getTurnToolDurationMs` |
| 614 | export function | `resetTurnToolDuration` |
| 619 | export function | `getTurnToolCount` |
| 623 | export function | `getTurnClassifierDurationMs` |
| 627 | export function | `addToTurnClassifierDuration` |
| 632 | export function | `resetTurnClassifierDuration` |
| 637 | export function | `getTurnClassifierCount` |
| 641 | export function | `getStatsStore` |
| 647 | export function | `setStatsStore` |
| 667 | export function | `updateLastInteractionTime` |
| 680 | export function | `flushInteractionTime` |
| 686 | function | `flushInteractionTime_inner` |
| 691 | export function | `addToTotalLinesChanged` |
| 696 | export function | `getTotalLinesAdded` |
| 700 | export function | `getTotalLinesRemoved` |
| 704 | export function | `getTotalInputTokens` |
| 708 | export function | `getTotalOutputTokens` |
| 712 | export function | `getTotalCacheReadInputTokens` |
| 716 | export function | `getTotalCacheCreationInputTokens` |
| 720 | export function | `getTotalWebSearchRequests` |
| 726 | export function | `getTurnOutputTokens` |
| 729 | export function | `getCurrentTurnTokenBudget` |
| 733 | export function | `snapshotOutputTokensForTurn` |
| 738 | export function | `getBudgetContinuationCount` |
| 741 | export function | `incrementBudgetContinuationCount` |
| 745 | export function | `setHasUnknownModelCost` |
| 749 | export function | `hasUnknownModelCost` |
| 753 | export function | `getLastMainRequestId` |
| 757 | export function | `setLastMainRequestId` |
| 761 | export function | `getLastApiCompletionTimestamp` |
| 765 | export function | `setLastApiCompletionTimestamp` |
| 771 | export function | `markPostCompaction` |
| 777 | export function | `consumePostCompaction` |
| 783 | export function | `getLastInteractionTime` |
| 798 | export function | `markScrollActivity` |
| 811 | export function | `getIsScrollDraining` |
| 818 | export async function | `waitForScrollIdle` |
| 826 | export function | `getModelUsage` |
| 830 | export function | `getUsageForModel` |
| 838 | export function | `getMainLoopModelOverride` |
| 842 | export function | `getInitialMainLoopModel` |
| 846 | export function | `setMainLoopModelOverride` |
| 852 | export function | `setInitialMainLoopModel` |
| 856 | export function | `getSdkBetas` |
| 860 | export function | `setSdkBetas` |
| 864 | export function | `resetCostState` |
| 881 | export function | `setCostStateForRestore` |
| 919 | export function | `resetStateForTests` |
| 933 | export function | `getModelStrings` |
| 938 | export function | `setModelStrings` |
| 944 | export function | `resetModelStringsForTestingOnly` |
| 948 | export function | `setMeter` |
| 989 | export function | `getMeter` |
| 993 | export function | `getSessionCounter` |
| 997 | export function | `getLocCounter` |
| 1001 | export function | `getPrCounter` |
| 1005 | export function | `getCommitCounter` |
| 1009 | export function | `getCostCounter` |
| 1013 | export function | `getTokenCounter` |
| 1017 | export function | `getCodeEditToolDecisionCounter` |
| 1021 | export function | `getActiveTimeCounter` |
| 1025 | export function | `getLoggerProvider` |
| 1029 | export function | `setLoggerProvider` |
| 1033 | export function | `getEventLogger` |
| 1037 | export function | `setEventLogger` |
| 1043 | export function | `getMeterProvider` |
| 1047 | export function | `setMeterProvider` |
| 1050 | export function | `getTracerProvider` |
| 1053 | export function | `setTracerProvider` |
| 1057 | export function | `getIsNonInteractiveSession` |
| 1061 | export function | `getIsInteractive` |
| 1065 | export function | `setIsInteractive` |
| 1069 | export function | `getClientType` |
| 1073 | export function | `setClientType` |
| 1077 | export function | `getSdkAgentProgressSummariesEnabled` |
| 1081 | export function | `setSdkAgentProgressSummariesEnabled` |
| 1085 | export function | `getKairosActive` |
| 1089 | export function | `setKairosActive` |
| 1093 | export function | `getStrictToolResultPairing` |
| 1097 | export function | `setStrictToolResultPairing` |
| 1104 | export function | `getUserMsgOptIn` |
| 1108 | export function | `setUserMsgOptIn` |
| 1112 | export function | `getSessionSource` |
| 1116 | export function | `setSessionSource` |
| 1120 | export function | `getQuestionPreviewFormat` |
| 1124 | export function | `setQuestionPreviewFormat` |
| 1128 | export function | `getAgentColorMap` |
| 1132 | export function | `getFlagSettingsPath` |
| 1136 | export function | `setFlagSettingsPath` |
| 1140 | export function | `getFlagSettingsInline` |
| 1144 | export function | `setFlagSettingsInline` |
| 1150 | export function | `getSessionIngressToken` |
| 1154 | export function | `setSessionIngressToken` |
| 1158 | export function | `getOauthTokenFromFd` |
| 1162 | export function | `setOauthTokenFromFd` |
| 1166 | export function | `getApiKeyFromFd` |
| 1170 | export function | `setApiKeyFromFd` |
| 1174 | export function | `setLastAPIRequest` |
| 1180 | export function | `getLastAPIRequest` |
| 1187 | export function | `setLastAPIRequestMessages` |
| 1193 | export function | `getLastAPIRequestMessages` |
| 1199 | export function | `setLastClassifierRequests` |
| 1203 | export function | `getLastClassifierRequests` |
| 1207 | export function | `setCachedClaudeMdContent` |
| 1211 | export function | `getCachedClaudeMdContent` |
| 1215 | export function | `addToInMemoryErrorLog` |
| 1226 | export function | `getAllowedSettingSources` |
| 1230 | export function | `setAllowedSettingSources` |
| 1234 | export function | `preferThirdPartyAuthentication` |
| 1239 | export function | `setInlinePlugins` |
| 1243 | export function | `getInlinePlugins` |
| 1247 | export function | `setChromeFlagOverride` |
| 1251 | export function | `getChromeFlagOverride` |
| 1255 | export function | `setUseCoworkPlugins` |
| 1260 | export function | `getUseCoworkPlugins` |
| 1264 | export function | `setSessionBypassPermissionsMode` |
| 1268 | export function | `getSessionBypassPermissionsMode` |
| 1272 | export function | `setScheduledTasksEnabled` |
| 1276 | export function | `getScheduledTasksEnabled` |
| 1280 | export type | `SessionCronTask` |
| 1294 | export function | `getSessionCronTasks` |
| 1298 | export function | `addSessionCronTask` |
| 1307 | export function | `removeSessionCronTasks` |
| 1317 | export function | `setSessionTrustAccepted` |
| 1321 | export function | `getSessionTrustAccepted` |
| 1325 | export function | `setSessionPersistenceDisabled` |
| 1329 | export function | `isSessionPersistenceDisabled` |
| 1333 | export function | `hasExitedPlanModeInSession` |
| 1337 | export function | `setHasExitedPlanMode` |
| 1341 | export function | `needsPlanModeExitAttachment` |
| 1345 | export function | `setNeedsPlanModeExitAttachment` |
| 1349 | export function | `handlePlanModeTransition` |
| 1365 | export function | `needsAutoModeExitAttachment` |
| 1369 | export function | `setNeedsAutoModeExitAttachment` |
| 1373 | export function | `handleAutoModeTransition` |
| 1402 | export function | `hasShownLspRecommendationThisSession` |
| 1406 | export function | `setLspRecommendationShownThisSession` |
| 1411 | export function | `setInitJsonSchema` |
| 1415 | export function | `getInitJsonSchema` |
| 1419 | export function | `registerHookCallbacks` |
| 1436 | export function | `getRegisteredHooks` |
| 1442 | export function | `clearRegisteredHooks` |
| 1446 | export function | `clearRegisteredPluginHooks` |
| 1463 | export function | `resetSdkInitState` |
| 1468 | export function | `getPlanSlugCache` |
| 1472 | export function | `getSessionCreatedTeams` |
| 1477 | export function | `setTeleportedSessionInfo` |
| 1487 | export function | `getTeleportedSessionInfo` |
| 1495 | export function | `markFirstTeleportMessageLogged` |
| 1502 | export type | `InvokedSkillInfo` |
| 1510 | export function | `addInvokedSkill` |
| 1526 | export function | `getInvokedSkills` |
| 1530 | export function | `getInvokedSkillsForAgent` |
| 1543 | export function | `clearInvokedSkills` |
| 1557 | export function | `clearInvokedSkillsForAgent` |
| 1569 | export function | `addSlowOperation` |
| 1595 | export function | `getSlowOperations` |
| 1623 | export function | `getMainThreadAgentType` |
| 1627 | export function | `setMainThreadAgentType` |
| 1631 | export function | `getIsRemoteMode` |
| 1635 | export function | `setIsRemoteMode` |
| 1641 | export function | `getSystemPromptSectionCache` |
| 1645 | export function | `setSystemPromptSectionCacheEntry` |
| 1652 | export function | `clearSystemPromptSectionState` |
| 1658 | export function | `getLastEmittedDate` |
| 1662 | export function | `setLastEmittedDate` |
| 1666 | export function | `getAdditionalDirectoriesForClaudeMd` |
| 1670 | export function | `setAdditionalDirectoriesForClaudeMd` |
| 1676 | export function | `getAllowedChannels` |
| 1680 | export function | `setAllowedChannels` |
| 1684 | export function | `getHasDevChannels` |
| 1688 | export function | `setHasDevChannels` |
| 1692 | export function | `getPromptCache1hAllowlist` |
| 1696 | export function | `setPromptCache1hAllowlist` |
| 1700 | export function | `getPromptCache1hEligible` |
| 1704 | export function | `setPromptCache1hEligible` |
| 1708 | export function | `getAfkModeHeaderLatched` |
| 1712 | export function | `setAfkModeHeaderLatched` |
| 1716 | export function | `getFastModeHeaderLatched` |
| 1720 | export function | `setFastModeHeaderLatched` |
| 1724 | export function | `getCacheEditingHeaderLatched` |
| 1728 | export function | `setCacheEditingHeaderLatched` |
| 1732 | export function | `getThinkingClearLatched` |
| 1736 | export function | `setThinkingClearLatched` |
| 1744 | export function | `clearBetaHeaderLatches` |
| 1751 | export function | `getPromptId` |
| 1755 | export function | `setPromptId` |

### `constants/apiLimits.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export constant | `API_IMAGE_MAX_BASE64_SIZE` |
| 29 | export function constant | `IMAGE_TARGET_RAW_SIZE` |
| 42 | export constant | `IMAGE_MAX_WIDTH` |
| 43 | export constant | `IMAGE_MAX_HEIGHT` |
| 54 | export constant | `PDF_TARGET_RAW_SIZE` |
| 59 | export constant | `API_PDF_MAX_PAGES` |
| 66 | export constant | `PDF_EXTRACT_SIZE_THRESHOLD` |
| 72 | export constant | `PDF_MAX_EXTRACT_SIZE` |
| 77 | export constant | `PDF_MAX_PAGES_PER_READ` |
| 83 | export constant | `PDF_AT_MENTION_INLINE_THRESHOLD` |
| 94 | export constant | `API_MAX_MEDIA_PER_REQUEST` |

### `constants/betas.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `CLAUDE_CODE_20250219_BETA_HEADER` |
| 4 | export constant | `INTERLEAVED_THINKING_BETA_HEADER` |
| 6 | export constant | `CONTEXT_1M_BETA_HEADER` |
| 7 | export constant | `CONTEXT_MANAGEMENT_BETA_HEADER` |
| 8 | export constant | `STRUCTURED_OUTPUTS_BETA_HEADER` |
| 9 | export constant | `WEB_SEARCH_BETA_HEADER` |
| 13 | export constant | `TOOL_SEARCH_BETA_HEADER_1P` |
| 14 | export constant | `TOOL_SEARCH_BETA_HEADER_3P` |
| 15 | export constant | `EFFORT_BETA_HEADER` |
| 16 | export constant | `TASK_BUDGETS_BETA_HEADER` |
| 17 | export constant | `PROMPT_CACHING_SCOPE_BETA_HEADER` |
| 19 | export constant | `FAST_MODE_BETA_HEADER` |
| 20 | export constant | `REDACT_THINKING_BETA_HEADER` |
| 21 | export constant | `TOKEN_EFFICIENT_TOOLS_BETA_HEADER` |
| 23 | export constant | `SUMMARIZE_CONNECTOR_TEXT_BETA_HEADER` |
| 26 | export constant | `AFK_MODE_BETA_HEADER` |
| 29 | export constant | `CLI_INTERNAL_BETA_HEADER` |
| 31 | export constant | `ADVISOR_BETA_HEADER` |
| 38 | export constant | `BEDROCK_EXTRA_PARAMS_HEADERS` |
| 48 | export constant | `VERTEX_COUNT_TOKENS_ALLOWED_BETAS` |

### `constants/common.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `getLocalISODate` |
| 24 | export function constant | `getSessionStartDate` |
| 28 | export function | `getLocalMonthYear` |

### `constants/cyberRiskInstruction.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export constant | `CYBER_RISK_INSTRUCTION` |

### `constants/errorIds.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export constant | `E_TOOL_USE_SUMMARY_GENERATION_FAILED` |

### `constants/figures.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `BLACK_CIRCLE` |
| 5 | export constant | `BULLET_OPERATOR` |
| 6 | export constant | `TEARDROP_ASTERISK` |
| 7 | export constant | `UP_ARROW` |
| 8 | export constant | `DOWN_ARROW` |
| 9 | export constant | `LIGHTNING_BOLT` |
| 10 | export constant | `EFFORT_LOW` |
| 11 | export constant | `EFFORT_MEDIUM` |
| 12 | export constant | `EFFORT_HIGH` |
| 13 | export constant | `EFFORT_MAX` |
| 16 | export constant | `PLAY_ICON` |
| 17 | export constant | `PAUSE_ICON` |
| 20 | export constant | `REFRESH_ARROW` |
| 21 | export constant | `CHANNEL_ARROW` |
| 22 | export constant | `INJECTED_ARROW` |
| 23 | export constant | `FORK_GLYPH` |
| 26 | export constant | `DIAMOND_OPEN` |
| 27 | export constant | `DIAMOND_FILLED` |
| 28 | export constant | `REFERENCE_MARK` |
| 31 | export constant | `FLAG_ICON` |
| 34 | export constant | `BLOCKQUOTE_BAR` |
| 35 | export constant | `HEAVY_HORIZONTAL` |
| 38 | export constant | `BRIDGE_SPINNER_FRAMES` |
| 44 | export constant | `BRIDGE_READY_INDICATOR` |
| 45 | export constant | `BRIDGE_FAILED_INDICATOR` |

### `constants/files.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export constant | `BINARY_EXTENSIONS` |
| 117 | export function | `hasBinaryExtension` |
| 131 | export function | `isBinaryContent` |

### `constants/github-app.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `PR_TITLE` |
| 3 | export constant | `GITHUB_ACTION_SETUP_DOCS_URL` |
| 6 | export constant | `WORKFLOW_CONTENT` |
| 58 | export constant | `PR_BODY` |
| 100 | export constant | `CODE_REVIEW_PLUGIN_WORKFLOW_CONTENT` |

### `constants/keys.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `getGrowthBookClientKey` |

### `constants/messages.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `NO_CONTENT_MESSAGE` |

### `constants/oauth.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | type | `OauthConfigType` |
| 6 | function | `getOauthConfigType` |
| 18 | export function | `fileSuffixForOauthConfig` |
| 33 | export constant | `CLAUDE_AI_INFERENCE_SCOPE` |
| 34 | export constant | `CLAUDE_AI_PROFILE_SCOPE` |
| 36 | export constant | `OAUTH_BETA_HEADER` |
| 39 | export constant | `CONSOLE_OAUTH_SCOPES` |
| 45 | export constant | `CLAUDE_AI_OAUTH_SCOPES` |
| 56 | export constant | `ALL_OAUTH_SCOPES` |
| 60 | type | `OauthConfig` |

### `constants/outputStyles.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `OutputStyleConfig` |
| 25 | export type | `OutputStyles` |
| 39 | export constant | `DEFAULT_OUTPUT_STYLE_NAME` |
| 41 | export constant | `OUTPUT_STYLE_CONFIG` |
| 137 | export function constant | `getAllOutputStyles` |
| 177 | export function | `clearAllOutputStylesCache` |
| 181 | export async function | `getOutputStyleConfig` |
| 213 | export function | `hasCustomOutputStyle` |

### `constants/product.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `PRODUCT_URL` |
| 4 | export constant | `CLAUDE_AI_BASE_URL` |
| 5 | export constant | `CLAUDE_AI_STAGING_BASE_URL` |
| 6 | export constant | `CLAUDE_AI_LOCAL_BASE_URL` |
| 12 | export function | `isRemoteSessionStaging` |
| 26 | export function | `isRemoteSessionLocal` |
| 39 | export function | `getClaudeAiBaseUrl` |
| 65 | export function | `getRemoteSessionUrl` |

### `constants/prompts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 102 | export constant | `CLAUDE_CODE_DOCS_MAP_URL` |
| 114 | export constant | `SYSTEM_PROMPT_DYNAMIC_BOUNDARY` |
| 127 | function | `getHooksSection` |
| 131 | function | `getSystemRemindersSection` |
| 136 | function | `getAntModelOverrideSection` |
| 142 | function | `getLanguageSection` |
| 151 | function | `getOutputStyleSection` |
| 160 | function | `getMcpInstructionsSection` |
| 167 | export function | `prependBullets` |
| 175 | function | `getSimpleIntroSection` |
| 186 | function | `getSimpleSystemSection` |
| 199 | function | `getSimpleDoingTasksSection` |
| 255 | function | `getActionsSection` |
| 269 | function | `getUsingYourToolsSection` |
| 316 | function | `getAgentToolSection` |
| 333 | function | `getDiscoverSkillsGuidance` |
| 352 | function | `getSessionSpecificGuidanceSection` |
| 403 | function | `getOutputEfficiencySection` |
| 430 | function | `getSimpleToneAndStyleSection` |
| 444 | export async function | `getSystemPrompt` |
| 579 | function | `getMcpInstructions` |
| 606 | export async function | `computeEnvInfo` |
| 651 | export async function | `computeSimpleEnvInfo` |
| 713 | function | `getKnowledgeCutoff` |
| 732 | function | `getShellInfoLine` |
| 745 | export function | `getUnameSR` |
| 758 | export constant | `DEFAULT_AGENT_PROMPT` |
| 760 | export async function | `enhanceSystemPromptWithEnvDetails` |
| 797 | export function | `getScratchpadInstructions` |
| 821 | function | `getFunctionResultClearingSection` |
| 843 | function | `getBriefSection` |
| 860 | function | `getProactiveSection` |

### `constants/spinnerVerbs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `getSpinnerVerbs` |
| 16 | export constant | `SPINNER_VERBS` |

### `constants/system.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export type | `CLISyspromptPrefix` |
| 26 | export constant | `CLI_SYSPROMPT_PREFIXES` |
| 30 | export function | `getCLISyspromptPrefix` |
| 52 | function | `isAttributionHeaderEnabled` |
| 73 | export function | `getAttributionHeader` |

### `constants/systemPromptSections.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `ComputeFn` |
| 10 | type | `SystemPromptSection` |
| 20 | export function | `systemPromptSection` |
| 32 | export function | `DANGEROUS_uncachedSystemPromptSection` |
| 43 | export async function | `resolveSystemPromptSections` |
| 65 | export function | `clearSystemPromptSections` |

### `constants/toolLimits.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export constant | `DEFAULT_MAX_RESULT_SIZE_CHARS` |
| 22 | export constant | `MAX_TOOL_RESULT_TOKENS` |
| 28 | export constant | `BYTES_PER_TOKEN` |
| 33 | export constant | `MAX_TOOL_RESULT_BYTES` |
| 49 | export constant | `MAX_TOOL_RESULTS_PER_MESSAGE_CHARS` |
| 56 | export constant | `TOOL_SUMMARY_MAX_LENGTH` |

### `constants/tools.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export constant | `ALL_AGENT_DISALLOWED_TOOLS` |
| 48 | export constant | `CUSTOM_AGENT_DISALLOWED_TOOLS` |
| 55 | export constant | `ASYNC_AGENT_ALLOWED_TOOLS` |
| 77 | export constant | `IN_PROCESS_TEAMMATE_ALLOWED_TOOLS` |
| 107 | export constant | `COORDINATOR_MODE_ALLOWED_TOOLS` |

### `constants/turnCompletionVerbs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `TURN_COMPLETION_VERBS` |

### `constants/xml.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export constant | `COMMAND_NAME_TAG` |
| 3 | export constant | `COMMAND_MESSAGE_TAG` |
| 4 | export constant | `COMMAND_ARGS_TAG` |
| 8 | export constant | `BASH_INPUT_TAG` |
| 9 | export constant | `BASH_STDOUT_TAG` |
| 10 | export constant | `BASH_STDERR_TAG` |
| 11 | export constant | `LOCAL_COMMAND_STDOUT_TAG` |
| 12 | export constant | `LOCAL_COMMAND_STDERR_TAG` |
| 13 | export constant | `LOCAL_COMMAND_CAVEAT_TAG` |
| 16 | export constant | `TERMINAL_OUTPUT_TAGS` |
| 25 | export constant | `TICK_TAG` |
| 28 | export constant | `TASK_NOTIFICATION_TAG` |
| 29 | export constant | `TASK_ID_TAG` |
| 30 | export constant | `TOOL_USE_ID_TAG` |
| 31 | export constant | `TASK_TYPE_TAG` |
| 32 | export constant | `OUTPUT_FILE_TAG` |
| 33 | export constant | `STATUS_TAG` |
| 34 | export constant | `SUMMARY_TAG` |
| 35 | export constant | `REASON_TAG` |
| 36 | export constant | `WORKTREE_TAG` |
| 37 | export constant | `WORKTREE_PATH_TAG` |
| 38 | export constant | `WORKTREE_BRANCH_TAG` |
| 41 | export constant | `ULTRAPLAN_TAG` |
| 45 | export constant | `REMOTE_REVIEW_TAG` |
| 49 | export constant | `REMOTE_REVIEW_PROGRESS_TAG` |
| 52 | export constant | `TEAMMATE_MESSAGE_TAG` |
| 55 | export constant | `CHANNEL_MESSAGE_TAG` |
| 56 | export constant | `CHANNEL_TAG` |
| 59 | export constant | `CROSS_SESSION_MESSAGE_TAG` |
| 63 | export constant | `FORK_BOILERPLATE_TAG` |
| 66 | export constant | `FORK_DIRECTIVE_PREFIX` |
| 69 | export constant | `COMMON_HELP_ARGS` |
| 72 | export constant | `COMMON_INFO_ARGS` |

### `keybindings/defaultBindings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export constant | `DEFAULT_BINDINGS` |

### `keybindings/KeybindingContext.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `HandlerRegistration` |
| 13 | type | `KeybindingContextValue` |
| 45 | type | `ProviderProps` |
| 59 | export function | `KeybindingProvider` |
| 183 | function | `_temp` |
| 184 | export function | `useKeybindingContext` |
| 196 | export function | `useOptionalKeybindingContext` |
| 215 | export function | `useRegisterKeybindingContext` |

### `keybindings/KeybindingProviderSetup.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | type | `Props` |
| 59 | function | `useKeybindingWarnings` |
| 113 | function | `_temp2` |
| 116 | function | `_temp` |
| 119 | export function | `KeybindingSetup` |
| 221 | type | `HandlerRegistration` |
| 226 | function | `ChordInterceptor` |

### `keybindings/loadUserBindings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 41 | export function | `isKeybindingCustomizationEnabled` |
| 61 | export type | `KeybindingsLoadResult` |
| 83 | function | `logCustomBindingsLoadedOncePerDay` |
| 95 | function | `isKeybindingBlock` |
| 108 | function | `isKeybindingBlockArray` |
| 115 | export function | `getKeybindingsPath` |
| 122 | function | `getDefaultParsedBindings` |
| 133 | export async function | `loadKeybindings` |
| 243 | export function | `loadKeybindingsSync` |
| 259 | export function | `loadKeybindingsSyncWithWarnings` |
| 353 | export async function | `initializeKeybindingWatcher` |
| 409 | export function | `disposeKeybindingWatcher` |
| 422 | export constant | `subscribeToKeybindingChanges` |
| 424 | async function | `handleChange` |
| 439 | function | `handleDelete` |
| 454 | export function | `getCachedKeybindingWarnings` |
| 461 | export function | `resetKeybindingLoaderForTesting` |

### `keybindings/match.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | type | `InkModifiers` |
| 15 | function | `getInkModifiers` |
| 29 | export function | `getKeyName` |
| 60 | function | `modifiersMatch` |
| 86 | export function | `matchesKeystroke` |
| 111 | export function | `matchesBinding` |

### `keybindings/parser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `parseKeystroke` |
| 80 | export function | `parseChord` |
| 89 | export function | `keystrokeToString` |
| 105 | function | `keyToDisplayName` |
| 143 | export function | `chordToString` |
| 151 | type | `DisplayPlatform` |
| 157 | export function | `keystrokeToDisplayString` |
| 181 | export function | `chordToDisplayString` |
| 191 | export function | `parseBindings` |

### `keybindings/reservedShortcuts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `ReservedShortcut` |
| 16 | export constant | `NON_REBINDABLE` |
| 43 | export constant | `TERMINAL_RESERVED` |
| 59 | export constant | `MACOS_RESERVED` |
| 73 | export function | `getReservedShortcuts` |
| 91 | export function | `normalizeKeyForComparison` |
| 95 | function | `normalizeStep` |

### `keybindings/resolver.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `ResolveResult` |
| 15 | export type | `ChordResolveResult` |
| 32 | export function | `resolveKey` |
| 67 | export function | `getBindingDisplayText` |
| 82 | function | `buildKeystroke` |
| 107 | export function | `keystrokesEqual` |
| 123 | function | `chordPrefixMatches` |
| 140 | function | `chordExactlyMatches` |
| 166 | export function | `resolveKeyWithChordState` |

### `keybindings/schema.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export constant | `KEYBINDING_CONTEXTS` |
| 64 | export constant | `KEYBINDING_ACTIONS` |
| 177 | export constant | `KeybindingBlockSchema` |
| 214 | export constant | `KeybindingsSchema` |
| 234 | export type | `KeybindingsSchemaType` |

### `keybindings/shortcutFormat.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export function | `getShortcutDisplay` |

### `keybindings/template.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `filterReservedShortcuts` |
| 40 | export function | `generateKeybindingsTemplate` |

### `keybindings/useKeybinding.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `Options` |
| 33 | export function | `useKeybinding` |
| 113 | export function | `useKeybindings` |

### `keybindings/useShortcutDisplay.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export function | `useShortcutDisplay` |

### `keybindings/validate.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `KeybindingWarningType` |
| 26 | export type | `KeybindingWarning` |
| 39 | function | `isKeybindingBlock` |
| 52 | function | `isKeybindingBlockArray` |
| 84 | function | `isValidContext` |
| 91 | function | `validateKeystroke` |
| 130 | function | `validateBlock` |
| 258 | export function | `checkDuplicateKeysInJson` |
| 312 | export function | `validateUserConfig` |
| 336 | export function | `checkDuplicates` |
| 373 | export function | `checkReservedShortcuts` |
| 405 | function | `getUserBindingsForValidation` |
| 425 | export function | `validateBindings` |
| 456 | export function | `formatWarning` |
| 470 | export function | `formatWarnings` |

### `migrations/migrateAutoUpdatesToSettings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `migrateAutoUpdatesToSettings` |

### `migrations/migrateBypassPermissionsAcceptedToSettings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `migrateBypassPermissionsAcceptedToSettings` |

### `migrations/migrateEnableAllProjectMcpServersToSettings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `migrateEnableAllProjectMcpServersToSettings` |

### `migrations/migrateFennecToOpus.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `migrateFennecToOpus` |

### `migrations/migrateLegacyOpusToCurrent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export function | `migrateLegacyOpusToCurrent` |

### `migrations/migrateOpusToOpus1m.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `migrateOpusToOpus1m` |

### `migrations/migrateReplBridgeEnabledToRemoteControlAtStartup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `migrateReplBridgeEnabledToRemoteControlAtStartup` |

### `migrations/migrateSonnet1mToSonnet45.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export function | `migrateSonnet1mToSonnet45` |

### `migrations/migrateSonnet45ToSonnet46.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export function | `migrateSonnet45ToSonnet46` |

### `migrations/resetAutoModeOptInForDefaultOffer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export function | `resetAutoModeOptInForDefaultOffer` |

### `migrations/resetProToOpusDefault.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `resetProToOpusDefault` |

### `moreright/useMoreRight.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `M` |
| 9 | export function | `useMoreRight` |

### `native-ts/color-diff/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | type | `HLJSApi` |
| 35 | function | `hljs` |
| 52 | export type | `Hunk` |
| 60 | export type | `SyntaxTheme` |
| 65 | export type | `NativeModule` |
| 75 | type | `Color` |
| 76 | type | `Style` |
| 77 | type | `Block` |
| 78 | type | `ColorMode` |
| 84 | function | `rgb` |
| 88 | function | `ansiIdx` |
| 95 | function | `detectColorMode` |
| 105 | function | `ansi256FromRgb` |
| 129 | function | `colorToEscape` |
| 147 | function | `asTerminalEscaped` |
| 168 | type | `Marker` |
| 170 | type | `Theme` |
| 182 | function | `defaultSyntaxThemeName` |
| 282 | function | `buildTheme` |
| 364 | function | `defaultStyle` |
| 368 | function | `lineBackground` |
| 379 | function | `wordBackground` |
| 390 | function | `decorationColor` |
| 406 | type | `HljsNode` |
| 422 | function | `detectLanguage` |
| 453 | function | `scopeColor` |
| 469 | function | `flattenHljs` |
| 491 | function | `hasRootNode` |
| 504 | function | `highlightLine` |
| 544 | type | `Range` |
| 550 | function | `tokenize` |
| 576 | function | `findAdjacentPairs` |
| 604 | function | `wordDiffStrings` |
| 642 | type | `Highlight` |
| 648 | function | `removeNewlines` |
| 659 | function | `charWidth` |
| 663 | function | `wrapText` |
| 726 | function | `addLineNumber` |
| 747 | function | `addMarker` |
| 758 | function | `dimContent` |
| 768 | function | `applyBackground` |
| 819 | function | `intoLines` |
| 832 | function | `maxLineNumber` |
| 838 | function | `parseMarker` |
| 842 | export class | `ColorDiff` |
| 935 | export class | `ColorFile` |
| 970 | export function | `getSyntaxTheme` |
| 982 | export function | `getNativeModule` |
| 991 | export constant | `__test` |

### `native-ts/file-index/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `SearchResult` |
| 43 | export class | `FileIndex` |
| 297 | function | `scoreBonusAt` |
| 305 | function | `isBoundary` |
| 317 | function | `isLower` |
| 321 | function | `isUpper` |
| 325 | export function | `yieldToEventLoop` |
| 336 | function | `computeTopLevelEntries` |
| 369 | export default | `default` |

### `native-ts/yoga-layout/enums.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export constant | `Align` |
| 18 | export type | `Align` |
| 20 | export constant | `BoxSizing` |
| 24 | export type | `BoxSizing` |
| 26 | export constant | `Dimension` |
| 30 | export type | `Dimension` |
| 32 | export constant | `Direction` |
| 37 | export type | `Direction` |
| 39 | export constant | `Display` |
| 44 | export type | `Display` |
| 46 | export constant | `Edge` |
| 57 | export type | `Edge` |
| 59 | export constant | `Errata` |
| 67 | export type | `Errata` |
| 69 | export constant | `ExperimentalFeature` |
| 72 | export type | `ExperimentalFeature` |
| 75 | export constant | `FlexDirection` |
| 81 | export type | `FlexDirection` |
| 83 | export constant | `Gutter` |
| 88 | export type | `Gutter` |
| 90 | export constant | `Justify` |
| 98 | export type | `Justify` |
| 100 | export constant | `MeasureMode` |
| 105 | export type | `MeasureMode` |
| 107 | export constant | `Overflow` |
| 112 | export type | `Overflow` |
| 114 | export constant | `PositionType` |
| 119 | export type | `PositionType` |
| 121 | export constant | `Unit` |
| 127 | export type | `Unit` |
| 129 | export constant | `Wrap` |
| 134 | export type | `Wrap` |

### `native-ts/yoga-layout/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 82 | export type | `Value` |
| 90 | function | `pointValue` |
| 93 | function | `percentValue` |
| 97 | function | `resolveValue` |
| 108 | function | `isDefined` |
| 113 | function | `sameFloat` |
| 120 | type | `Layout` |
| 134 | type | `Style` |
| 167 | function | `defaultStyle` |
| 204 | function | `resolveEdge` |
| 233 | function | `resolveEdgeRaw` |
| 250 | function | `isMarginAuto` |
| 256 | function | `hasAnyAutoEdge` |
| 260 | function | `hasAnyDefinedEdge` |
| 269 | function | `resolveEdges4Into` |
| 312 | function | `isRow` |
| 315 | function | `isReverse` |
| 318 | function | `crossAxis` |
| 321 | function | `leadingEdge` |
| 333 | function | `trailingEdge` |
| 349 | export type | `MeasureFunction` |
| 356 | export type | `Size` |
| 361 | export type | `Config` |
| 374 | function | `createConfig` |
| 403 | export class | `Node` |
| 969 | function | `cacheWrite` |
| 1022 | function | `commitCacheOutputs` |
| 1044 | export function | `getYogaCounters` |
| 1058 | function | `layoutNode` |
| 1904 | function | `layoutAbsoluteChild` |
| 2023 | function | `justifyAbsolute` |
| 2039 | function | `alignAbsolute` |
| 2059 | function | `computeFlexBasis` |
| 2174 | function | `hasMeasureFuncInSubtree` |
| 2182 | function | `resolveFlexibleLengths` |
| 2284 | function | `isStretchAlign` |
| 2294 | function | `resolveChildAlign` |
| 2304 | function | `calculateBaseline` |
| 2325 | function | `isBaselineLayout` |
| 2334 | function | `childMarginForAxis` |
| 2345 | function | `resolveGap` |
| 2352 | function | `boundAxis` |
| 2386 | function | `zeroLayoutRecursive` |
| 2406 | function | `collectLayoutChildren` |
| 2435 | function | `roundLayout` |
| 2478 | function | `isWholeNumber` |
| 2483 | function | `roundValue` |
| 2511 | function | `parseDimension` |
| 2528 | function | `physicalEdge` |
| 2548 | export type | `Yoga` |
| 2574 | export function | `loadYoga` |
| 2578 | export default | `default` |

### `query/config.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `QueryConfig` |
| 29 | export function | `buildQueryConfig` |

### `query/deps.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export type | `QueryDeps` |
| 33 | export function | `productionDeps` |

### `query/stopHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 60 | type | `StopHookResult` |

### `query/tokenBudget.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `BudgetTracker` |
| 13 | export function | `createBudgetTracker` |
| 22 | type | `ContinueDecision` |
| 31 | type | `StopDecision` |
| 43 | export type | `TokenBudgetDecision` |
| 45 | export function | `checkTokenBudget` |

### `schemas/hooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | function | `buildHookSchemas` |
| 176 | export constant | `HookCommandSchema` |
| 194 | export constant | `HookMatcherSchema` |
| 211 | export constant | `HooksSchema` |
| 216 | export type | `HookCommand` |
| 217 | export type | `BashCommandHook` |
| 218 | export type | `PromptHook` |
| 219 | export type | `AgentHook` |
| 220 | export type | `HttpHook` |
| 221 | export type | `HookMatcher` |
| 222 | export type | `HooksSettings` |

### `startup/agentMemorySnapshotUpdate.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export async function | `processPendingAgentMemorySnapshotUpdate` |

### `startup/antMiscCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `registerAntMiscCommands` |

### `startup/antVersionCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `registerAntVersionCommands` |

### `startup/assistantViewerLaunch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | type | `LaunchReplRoot` |
| 16 | type | `LaunchReplAppProps` |
| 17 | type | `LaunchReplProps` |
| 18 | type | `LaunchReplRenderAndRun` |
| 19 | type | `ExitWithError` |
| 20 | type | `ExitWithMessage` |
| 22 | export async function | `launchAssistantViewerSession` |

### `startup/authCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `registerAuthCommands` |

### `startup/autoModeCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `registerAutoModeCommands` |

### `startup/bridgeCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `registerBridgeCommands` |

### `startup/channelFlags.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | function | `parseChannelEntries` |
| 47 | function | `joinPluginIds` |
| 58 | export function | `prepareChannelFlags` |

### `startup/chicagoMcpSetup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export async function | `prepareChicagoMcpSetup` |

### `startup/claudeInChromeSetup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export type | `PreparedClaudeInChromeSetup` |
| 25 | export function | `prepareClaudeInChromeSetup` |

### `startup/cliAgentMerge.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `mergeCliAgents` |

### `startup/commandAgentJoin.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `JoinedCommandsAndAgents` |
| 17 | export async function | `joinCommandsAndAgents` |

### `startup/commanderHelp.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | type | `CommanderOptionLike` |
| 11 | export function | `createSortedHelpConfig` |

### `startup/conditionalRootOptions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `registerConditionalRootOptions` |

### `startup/continueConversationLaunch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `LaunchRoot` |
| 9 | type | `LaunchAppProps` |
| 10 | type | `LaunchReplProps` |
| 11 | type | `RenderAndRun` |
| 12 | type | `ExitWithError` |
| 13 | type | `ResumeContext` |
| 14 | type | `MainThreadAgentDefinition` |
| 16 | export async function | `launchContinueConversation` |

### `startup/deferredPrefetches.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | function | `prefetchSystemContextIfSafe` |
| 54 | export function | `startDeferredPrefetches` |

### `startup/directConnectCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `registerDirectConnectCommands` |

### `startup/directConnectLaunch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `LaunchReplRoot` |
| 9 | type | `LaunchReplAppProps` |
| 10 | type | `LaunchReplProps` |
| 11 | type | `LaunchReplRenderAndRun` |
| 12 | type | `ExitWithError` |
| 14 | export type | `PendingDirectConnectLaunch` |
| 20 | export async function | `launchDirectConnectInteractiveSession` |

### `startup/doctorCommand.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `registerDoctorCommand` |

### `startup/dynamicMcpConfigPreparation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export async function | `prepareDynamicMcpConfig` |

### `startup/enterpriseMcpValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `validateEnterpriseMcpConfigCompatibility` |

### `startup/fileResourceDownloads.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `FileDownloadPromise` |
| 9 | export function | `startFileResourceDownloads` |

### `startup/finalResumeDispatch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `ResumeDispatchOptions` |
| 5 | export async function | `launchFinalResumeDispatch` |

### `startup/forceLoginOrgValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export async function | `validateInteractiveForceLoginOrg` |

### `startup/freshSessionLaunch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | type | `LaunchRoot` |
| 7 | type | `LaunchAppProps` |
| 8 | type | `LaunchReplProps` |
| 9 | type | `RenderAndRun` |
| 10 | type | `FreshSessionMode` |
| 12 | export async function | `launchFreshSession` |

### `startup/freshSessionMessages.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `InitialMessage` |
| 9 | export function | `prepareFreshSessionInitialMessages` |

### `startup/gracefulShutdownGuard.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `shouldSkipAfterGracefulShutdown` |

### `startup/headlessCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `prepareHeadlessCommands` |

### `startup/headlessCommandStore.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `prepareHeadlessCommandStore` |

### `startup/headlessGlobalState.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `prepareHeadlessGlobalState` |

### `startup/headlessInitialState.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `prepareHeadlessInitialState` |

### `startup/headlessLaunchSequence.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export async function | `launchHeadlessAfterStore` |

### `startup/headlessMcpConnect.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export async function | `connectHeadlessMcpServers` |

### `startup/headlessPermissionChecks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `kickOffHeadlessPermissionChecks` |

### `startup/headlessPrintRuntime.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `HeadlessPrintRunner` |
| 9 | export async function | `prepareHeadlessPrintRuntime` |

### `startup/headlessRunInvocation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `startHeadlessRun` |

### `startup/headlessRunOptions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `HeadlessRunOptions` |
| 5 | export function | `prepareHeadlessRunOptions` |

### `startup/headlessSessionStartHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `HeadlessSessionStartHooksPromise` |
| 7 | export function | `startHeadlessSessionStartHooks` |

### `startup/inputOutputValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `validateInputOutputOptions` |

### `startup/installCommand.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `registerInstallCommand` |

### `startup/interactiveSessionStartHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `InteractiveSessionStartHooksPromise` |
| 7 | export function | `startInteractiveSessionStartHooks` |

### `startup/interactiveSettingsValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export async function | `showInteractiveSettingsValidationDialog` |

### `startup/mainThreadAgentPromptModel.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `PreparedMainThreadAgentPromptModel` |
| 13 | export function | `prepareMainThreadAgentPromptAndModel` |

### `startup/mainThreadAgentSelection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `MainThreadAgentSelection` |
| 18 | export function | `selectMainThreadAgent` |

### `startup/mcpCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `registerMcpCommands` |

### `startup/mcpConfigAssembly.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `AssembledMcpConfigs` |
| 14 | export async function | `assembleResolvedMcpConfigs` |

### `startup/mcpConfigPromises.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export type | `PreparedMcpConfigPromises` |
| 21 | export function | `prepareMcpConfigPromises` |

### `startup/mcpResourcePrefetch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `McpResourcePrefetchResult` |
| 13 | export function | `createMcpResourcePrefetchPromise` |

### `startup/migrations.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export function | `runMigrations` |

### `startup/nonInteractiveForceLoginOrgValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export async function | `validateNonInteractiveForceLoginOrg` |

### `startup/nonInteractivePrefetch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `startNonInteractivePrefetches` |

### `startup/permissionModePreparation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `PreparedPermissionMode` |
| 14 | export function | `preparePermissionMode` |

### `startup/pluginCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `registerPluginCommands` |

### `startup/pluginStartupBookkeeping.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export async function | `runPluginStartupBookkeeping` |

### `startup/postOnboardingAuthRefresh.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `processPostOnboardingAuthRefresh` |

### `startup/promptOptions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `PreparedPromptOptions` |
| 11 | export function | `preparePromptOptions` |

### `startup/promptToolLoading.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `GetInputPrompt` |
| 12 | export type | `PreparedPromptAndTools` |
| 17 | export async function | `preparePromptAndTools` |

### `startup/remoteSessionLaunch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | type | `LaunchReplRoot` |
| 22 | type | `LaunchReplAppProps` |
| 23 | type | `LaunchReplProps` |
| 24 | type | `LaunchReplRenderAndRun` |
| 25 | type | `ExitWithError` |
| 27 | export async function | `launchRemoteSession` |

### `startup/replayUserMessages.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `prepareEffectiveReplayUserMessages` |

### `startup/resumeFileDownloads.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `ExitWithError` |
| 9 | export async function | `waitForResumeFileDownloads` |

### `startup/resumeInputPreparation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export async function | `prepareResumeInputs` |

### `startup/resumeLaunchDispatch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `LaunchRoot` |
| 8 | type | `LaunchAppProps` |
| 9 | type | `LaunchReplProps` |
| 10 | type | `LaunchResumeChooserProps` |
| 11 | type | `RenderAndRun` |
| 13 | type | `ResumeLaunchData` |
| 15 | export function | `prepareResumeLaunchData` |
| 39 | export async function | `launchResumeDataOrChooser` |

### `startup/resumeSourceLoading.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `ExitWithError` |
| 19 | type | `ResumeContext` |
| 21 | export async function | `loadOrdinaryResumeSources` |

### `startup/rootActionPreflight.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `prepareRootActionPrompt` |

### `startup/rootOptions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `registerRootOptions` |

### `startup/sdkSendUserMessageOptIn.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `prepareSdkSendUserMessageOptIn` |

### `startup/sessionIdValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `validateSessionIdOption` |

### `startup/settingsFlags.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | function | `loadSettingsFromFlag` |
| 68 | function | `loadSettingSourcesFromFlag` |
| 86 | export function | `eagerLoadSettings` |

### `startup/setupBootstrap.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `PreparedSetupBootstrap` |
| 22 | export async function | `prepareSetupBootstrap` |

### `startup/startupBackgroundPrefetches.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `startStartupBackgroundPrefetches` |

### `startup/structuredOutput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `PreparedStructuredOutput` |
| 17 | export function | `prepareStructuredOutput` |

### `startup/teammateCustomAgentPrompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `TeammateCustomAgentPromptOptions` |
| 13 | export function | `appendTeammateCustomAgentPrompt` |

### `startup/teammatePrompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `TeammatePromptOptions` |
| 9 | export function | `appendTeammatePromptAddendum` |

### `startup/telemetry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export function | `logManagedSettings` |
| 53 | export function | `logSessionTelemetry` |
| 66 | function | `getCertEnvVarTelemetry` |
| 83 | export async function | `logStartupTelemetry` |

### `startup/teleportResume.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export async function | `resumeTeleportSession` |

### `startup/thinkingRuntime.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `prepareThinkingRuntime` |

### `startup/toolPermissionContextPreparation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `PreparedToolPermissionContext` |
| 18 | export async function | `prepareToolPermissionContext` |

### `startup/updateCommand.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `registerUpdateCommand` |

### `startup/utilityCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `registerUtilityCommands` |

### `types/command.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `LocalCommandResult` |
| 25 | export type | `PromptCommand` |
| 62 | export type | `LocalCommandCall` |
| 70 | export type | `LocalCommandModule` |
| 74 | type | `LocalCommand` |
| 80 | export type | `LocalJSXCommandContext` |
| 100 | export type | `ResumeEntrypoint` |
| 107 | export type | `CommandResultDisplay` |
| 117 | export type | `LocalJSXCommandOnDone` |
| 131 | export type | `LocalJSXCommandCall` |
| 140 | export type | `LocalJSXCommandModule` |
| 144 | type | `LocalJSXCommand` |
| 169 | export type | `CommandAvailability` |
| 175 | export type | `CommandBase` |
| 205 | export type | `Command` |
| 209 | export function | `getCommandName` |
| 214 | export function | `isCommandEnabled` |

### `types/generated/events_mono/claude_code/v1/claude_code_internal_event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export interface | `GitHubActionsMetadata` |
| 22 | export interface | `EnvironmentMetadata` |
| 68 | export interface | `SlackContext` |
| 80 | export interface | `ClaudeCodeInternalEvent` |
| 132 | function | `createBaseGitHubActionsMetadata` |
| 136 | export constant | `GitHubActionsMetadata` |
| 181 | function | `createBaseEnvironmentMetadata` |
| 221 | export constant | `EnvironmentMetadata` |
| 493 | function | `createBaseSlackContext` |
| 502 | export constant | `SlackContext` |
| 552 | function | `createBaseClaudeCodeInternalEvent` |
| 586 | export constant | `ClaudeCodeInternalEvent` |
| 814 | type | `Builtin` |
| 823 | type | `DeepPartial` |
| 833 | type | `KeysOfUnion` |
| 834 | type | `Exact` |
| 840 | function | `fromTimestamp` |
| 846 | function | `fromJsonTimestamp` |
| 856 | function | `isSet` |
| 860 | interface | `MessageFns` |

### `types/generated/events_mono/common/v1/auth.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export interface | `PublicApiAuth` |
| 16 | function | `createBasePublicApiAuth` |
| 20 | export constant | `PublicApiAuth` |
| 65 | type | `Builtin` |
| 74 | type | `DeepPartial` |
| 84 | type | `KeysOfUnion` |
| 85 | type | `Exact` |
| 91 | function | `isSet` |
| 95 | interface | `MessageFns` |

### `types/generated/events_mono/growthbook/v1/growthbook_experiment_event.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export interface | `GrowthbookExperimentEvent` |
| 43 | function | `createBaseGrowthbookExperimentEvent` |
| 60 | export constant | `GrowthbookExperimentEvent` |
| 172 | type | `Builtin` |
| 181 | type | `DeepPartial` |
| 191 | type | `KeysOfUnion` |
| 192 | type | `Exact` |
| 198 | function | `fromTimestamp` |
| 204 | function | `fromJsonTimestamp` |
| 214 | function | `isSet` |
| 218 | interface | `MessageFns` |

### `types/generated/google/protobuf/timestamp.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 100 | export interface | `Timestamp` |
| 116 | function | `createBaseTimestamp` |
| 120 | export constant | `Timestamp` |
| 152 | type | `Builtin` |
| 161 | type | `DeepPartial` |
| 171 | type | `KeysOfUnion` |
| 172 | type | `Exact` |
| 178 | function | `isSet` |
| 182 | interface | `MessageFns` |

### `types/hooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `isHookEvent` |
| 28 | export constant | `promptRequestSchema` |
| 42 | export type | `PromptRequest` |
| 44 | export type | `PromptResponse` |
| 50 | export constant | `syncHookResponseSchema` |
| 169 | export constant | `hookJSONOutputSchema` |
| 179 | type | `SchemaHookJSONOutput` |
| 182 | export function | `isSyncHookJSONOutput` |
| 189 | export function | `isAsyncHookJSONOutput` |
| 197 | type | `Assert` |
| 198 | type | `_assertSDKTypesMatch` |
| 203 | export type | `HookCallbackContext` |
| 211 | export type | `HookCallback` |
| 228 | export type | `HookCallbackMatcher` |
| 234 | export type | `HookProgress` |
| 243 | export type | `HookBlockingError` |
| 248 | export type | `PermissionRequestResult` |
| 260 | export type | `HookResult` |
| 277 | export type | `AggregatedHookResult` |

### `types/ids.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `SessionId` |
| 17 | export type | `AgentId` |
| 23 | export function | `asSessionId` |
| 31 | export function | `asAgentId` |
| 42 | export function | `toAgentId` |

### `types/logs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `SerializedMessage` |
| 19 | export type | `LogOption` |
| 55 | export type | `SummaryMessage` |
| 61 | export type | `CustomTitleMessage` |
| 75 | export type | `AiTitleMessage` |
| 81 | export type | `LastPromptMessage` |
| 93 | export type | `TaskSummaryMessage` |
| 100 | export type | `TagMessage` |
| 106 | export type | `AgentNameMessage` |
| 112 | export type | `AgentColorMessage` |
| 118 | export type | `AgentSettingMessage` |
| 128 | export type | `PRLinkMessage` |
| 137 | export type | `ModeEntry` |
| 149 | export type | `PersistedWorktreeSession` |
| 167 | export type | `WorktreeStateEntry` |
| 181 | export type | `ContentReplacementEntry` |
| 188 | export type | `FileHistorySnapshotMessage` |
| 198 | export type | `FileAttributionState` |
| 208 | export type | `AttributionSnapshotMessage` |
| 221 | export type | `TranscriptMessage` |
| 233 | export type | `SpeculationAcceptMessage` |
| 255 | export type | `ContextCollapseCommitEntry` |
| 282 | export type | `ContextCollapseSnapshotEntry` |
| 297 | export type | `Entry` |
| 319 | export function | `sortLogs` |

### `types/permissions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export constant | `EXTERNAL_PERMISSION_MODES` |
| 24 | export type | `ExternalPermissionMode` |
| 28 | export type | `InternalPermissionMode` |
| 29 | export type | `PermissionMode` |
| 33 | export constant | `INTERNAL_PERMISSION_MODES` |
| 38 | export constant | `PERMISSION_MODES` |
| 44 | export type | `PermissionBehavior` |
| 54 | export type | `PermissionRuleSource` |
| 67 | export type | `PermissionRuleValue` |
| 75 | export type | `PermissionRule` |
| 88 | export type | `PermissionUpdateDestination` |
| 98 | export type | `PermissionUpdate` |
| 138 | export type | `WorkingDirectorySource` |
| 143 | export type | `AdditionalWorkingDirectory` |
| 157 | export type | `PermissionCommandMetadata` |
| 167 | export type | `PermissionMetadata` |
| 174 | export type | `PermissionAllowDecision` |
| 190 | export type | `PendingClassifierCheck` |
| 199 | export type | `PermissionAskDecision` |
| 231 | export type | `PermissionDenyDecision` |
| 241 | export type | `PermissionDecision` |
| 251 | export type | `PermissionResult` |
| 271 | export type | `PermissionDecisionReason` |
| 330 | export type | `ClassifierResult` |
| 337 | export type | `ClassifierBehavior` |
| 339 | export type | `ClassifierUsage` |
| 346 | export type | `YoloClassifierResult` |
| 403 | export type | `RiskLevel` |
| 405 | export type | `PermissionExplanation` |
| 419 | export type | `ToolPermissionRulesBySource` |
| 427 | export type | `ToolPermissionContext` |

### `types/plugin.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `BuiltinPluginDefinition` |
| 37 | export type | `PluginRepository` |
| 44 | export type | `PluginConfig` |
| 48 | export type | `LoadedPlugin` |
| 72 | export type | `PluginComponent` |
| 101 | export type | `PluginError` |
| 285 | export type | `PluginLoadResult` |
| 295 | export function | `getPluginErrorMessage` |

### `types/textInputTypes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `InlineGhostText` |
| 27 | export type | `BaseTextInputProps` |
| 207 | export type | `VimTextInputProps` |
| 222 | export type | `VimMode` |
| 227 | export type | `BaseInputState` |
| 252 | export type | `TextInputState` |
| 257 | export type | `VimInputState` |
| 265 | export type | `PromptInputMode` |
| 271 | export type | `EditablePromptInputMode` |
| 294 | export type | `QueuePriority` |
| 299 | export type | `QueuedCommand` |
| 367 | export function | `isValidImagePaste` |
| 372 | export function | `getImagePasteIds` |
| 384 | export type | `OrphanedPermission` |

### `upstreamproxy/relay.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | type | `WSCtor` |
| 37 | type | `WebSocketLike` |
| 66 | export function | `encodeChunk` |
| 87 | export function | `decodeChunk` |
| 105 | export type | `UpstreamProxyRelay` |
| 110 | type | `ConnState` |
| 135 | type | `ClientSocket` |
| 140 | function | `newConnState` |
| 155 | export async function | `startUpstreamProxyRelay` |
| 176 | function | `startBunRelay` |
| 245 | export async function | `startNodeRelay` |
| 295 | function | `handleData` |
| 344 | function | `openTunnel` |
| 430 | function | `sendKeepalive` |
| 436 | function | `forwardToWs` |
| 444 | function | `cleanupConn` |

### `upstreamproxy/upstreamproxy.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export constant | `SESSION_TOKEN_PATH` |
| 65 | type | `UpstreamProxyState` |
| 79 | export async function | `initUpstreamProxy` |
| 160 | export function | `getUpstreamProxyEnv` |
| 202 | export function | `resetUpstreamProxyForTests` |
| 206 | async function | `readToken` |
| 225 | function | `setNonDumpable` |
| 254 | async function | `downloadCaBundle` |

### `vim/motions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `resolveMotion` |
| 30 | function | `applySingleMotion` |
| 72 | export function | `isInclusiveMotion` |
| 80 | export function | `isLinewiseMotion` |

### `vim/operators.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export type | `OperatorContext` |
| 42 | export function | `executeOperatorMotion` |
| 59 | export function | `executeOperatorFind` |
| 80 | export function | `executeOperatorTextObj` |
| 102 | export function | `executeLineOp` |
| 171 | export function | `executeX` |
| 199 | export function | `executeReplace` |
| 222 | export function | `executeToggleCase` |
| 258 | export function | `executeJoin` |
| 294 | export function | `executePaste` |
| 348 | export function | `executeIndent` |
| 397 | export function | `executeOpenLine` |
| 425 | function | `getLineStartOffset` |
| 429 | function | `getOperatorRange` |
| 482 | function | `getOperatorRangeForFind` |
| 493 | function | `applyOperator` |
| 524 | export function | `executeOperatorG` |
| 541 | export function | `executeOperatorGg` |

### `vim/textObjects.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export type | `TextObjectRange` |
| 38 | export function | `findTextObject` |
| 60 | function | `findWordObject` |
| 118 | function | `findQuoteObject` |
| 149 | function | `findBracketObject` |

### `vim/transitions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 43 | export type | `TransitionContext` |
| 51 | export type | `TransitionResult` |
| 59 | export function | `transition` |
| 98 | function | `handleNormalInput` |
| 206 | function | `handleOperatorInput` |
| 248 | function | `fromIdle` |
| 265 | function | `fromCount` |
| 283 | function | `fromOperator` |
| 310 | function | `fromOperatorCount` |
| 334 | function | `fromOperatorFind` |
| 350 | function | `fromOperatorTextObj` |
| 369 | function | `fromFind` |
| 385 | function | `fromG` |
| 420 | function | `fromOperatorG` |
| 438 | function | `fromReplace` |
| 450 | function | `fromIndent` |
| 465 | function | `executeRepeatFind` |

### `vim/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | export type | `Operator` |
| 35 | export type | `FindType` |
| 37 | export type | `TextObjScope` |
| 49 | export type | `VimState` |
| 59 | export type | `CommandState` |
| 81 | export type | `PersistentState` |
| 92 | export type | `RecordedChange` |
| 125 | export constant | `OPERATORS` |
| 131 | export function | `isOperatorKey` |
| 135 | export constant | `SIMPLE_MOTIONS` |
| 151 | export constant | `FIND_KEYS` |
| 153 | export constant | `TEXT_OBJ_SCOPES` |
| 158 | export function | `isTextObjScopeKey` |
| 164 | export constant | `TEXT_OBJ_TYPES` |
| 182 | export constant | `MAX_VIM_COUNT` |
| 188 | export function | `createInitialVimState` |
| 192 | export function | `createInitialPersistentState` |

### `voice/voiceModeEnabled.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `isVoiceGrowthBookEnabled` |
| 32 | export function | `hasVoiceAuth` |
| 52 | export function | `isVoiceModeEnabled` |


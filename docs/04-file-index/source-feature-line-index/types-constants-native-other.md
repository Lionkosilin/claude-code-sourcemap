# Source Feature Line Index: types-constants-native-other

## Purpose
List feature anchors and line numbers for files in the `types-constants-native-other` group.

## Source Facts
- Files in this group: 155.
- Files with detected feature anchors: 155.
- Detected feature anchors: 1489.

## Files

### `bootstrap/state.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | type/type-alias | type | `RegisteredHookMatcher` |
| 37 | 0 | type/type-alias | export type | `ChannelEntry` |
| 41 | 0 | type/type-alias | export type | `AttributedCounter` |
| 42 | 1 | type member | interface/type method signature | `add` |
| 45 | 0 | type/type-alias | type | `State` |
| 260 | 0 | declaration | function | `getInitialState` |
| 429 | 0 | constant/internal value | constant | `STATE` |
| 431 | 0 | declaration | export function | `getSessionId` |
| 435 | 0 | declaration | export function | `regenerateSessionId` |
| 452 | 0 | declaration | export function | `getParentSessionId` |
| 468 | 0 | declaration | export function | `switchSession` |
| 481 | 0 | constant/internal value | constant | `sessionSwitched` |
| 489 | 0 | constant/exported value | export constant | `onSessionSwitch` |
| 496 | 0 | declaration | export function | `getSessionProjectDir` |
| 500 | 0 | declaration | export function | `getOriginalCwd` |
| 511 | 0 | declaration | export function | `getProjectRoot` |
| 515 | 0 | declaration | export function | `setOriginalCwd` |
| 523 | 0 | declaration | export function | `setProjectRoot` |
| 527 | 0 | declaration | export function | `getCwdState` |
| 531 | 0 | declaration | export function | `setCwdState` |
| 535 | 0 | declaration | export function | `getDirectConnectServerUrl` |
| 539 | 0 | declaration | export function | `setDirectConnectServerUrl` |
| 543 | 0 | declaration | export function | `addToTotalDurationState` |
| 551 | 0 | declaration | export function | `resetTotalDurationStateAndCost_FOR_TESTS_ONLY` |
| 557 | 0 | declaration | export function | `addToTotalCostState` |
| 566 | 0 | declaration | export function | `getTotalCostUSD` |
| 570 | 0 | declaration | export function | `getTotalAPIDuration` |
| 574 | 0 | declaration | export function | `getTotalDuration` |
| 578 | 0 | declaration | export function | `getTotalAPIDurationWithoutRetries` |
| 582 | 0 | declaration | export function | `getTotalToolDuration` |
| 586 | 0 | declaration | export function | `addToToolDuration` |
| 592 | 0 | declaration | export function | `getTurnHookDurationMs` |
| 596 | 0 | declaration | export function | `addToTurnHookDuration` |
| 601 | 0 | declaration | export function | `resetTurnHookDuration` |
| 606 | 0 | declaration | export function | `getTurnHookCount` |
| 610 | 0 | declaration | export function | `getTurnToolDurationMs` |
| 614 | 0 | declaration | export function | `resetTurnToolDuration` |
| 619 | 0 | declaration | export function | `getTurnToolCount` |
| 623 | 0 | declaration | export function | `getTurnClassifierDurationMs` |
| 627 | 0 | declaration | export function | `addToTurnClassifierDuration` |
| 632 | 0 | declaration | export function | `resetTurnClassifierDuration` |
| 637 | 0 | declaration | export function | `getTurnClassifierCount` |
| 641 | 0 | declaration | export function | `getStatsStore` |
| 642 | 1 | type member | interface/type method signature | `observe` |
| 647 | 0 | declaration | export function | `setStatsStore` |
| 665 | 0 | constant/internal value | constant | `interactionTimeDirty` |
| 667 | 0 | declaration | export function | `updateLastInteractionTime` |
| 680 | 0 | declaration | export function | `flushInteractionTime` |
| 686 | 0 | declaration | function | `flushInteractionTime_inner` |
| 691 | 0 | declaration | export function | `addToTotalLinesChanged` |
| 696 | 0 | declaration | export function | `getTotalLinesAdded` |
| 700 | 0 | declaration | export function | `getTotalLinesRemoved` |
| 704 | 0 | declaration | export function | `getTotalInputTokens` |
| 708 | 0 | declaration | export function | `getTotalOutputTokens` |
| 712 | 0 | declaration | export function | `getTotalCacheReadInputTokens` |
| 716 | 0 | declaration | export function | `getTotalCacheCreationInputTokens` |
| 720 | 0 | declaration | export function | `getTotalWebSearchRequests` |
| 724 | 0 | constant/internal value | constant | `outputTokensAtTurnStart` |
| 725 | 0 | constant/internal value | constant | `currentTurnTokenBudget` |
| 726 | 0 | declaration | export function | `getTurnOutputTokens` |
| 729 | 0 | declaration | export function | `getCurrentTurnTokenBudget` |
| 732 | 0 | constant/internal value | constant | `budgetContinuationCount` |
| 733 | 0 | declaration | export function | `snapshotOutputTokensForTurn` |
| 738 | 0 | declaration | export function | `getBudgetContinuationCount` |
| 741 | 0 | declaration | export function | `incrementBudgetContinuationCount` |
| 745 | 0 | declaration | export function | `setHasUnknownModelCost` |
| 749 | 0 | declaration | export function | `hasUnknownModelCost` |
| 753 | 0 | declaration | export function | `getLastMainRequestId` |
| 757 | 0 | declaration | export function | `setLastMainRequestId` |
| 761 | 0 | declaration | export function | `getLastApiCompletionTimestamp` |
| 765 | 0 | declaration | export function | `setLastApiCompletionTimestamp` |
| 771 | 0 | declaration | export function | `markPostCompaction` |
| 777 | 0 | declaration | export function | `consumePostCompaction` |
| 783 | 0 | declaration | export function | `getLastInteractionTime` |
| 792 | 0 | constant/internal value | constant | `scrollDraining` |
| 794 | 0 | constant/internal value | constant | `SCROLL_DRAIN_IDLE_MS` |
| 798 | 0 | declaration | export function | `markScrollActivity` |
| 811 | 0 | declaration | export function | `getIsScrollDraining` |
| 818 | 0 | declaration | export async function | `waitForScrollIdle` |
| 826 | 0 | declaration | export function | `getModelUsage` |
| 830 | 0 | declaration | export function | `getUsageForModel` |
| 838 | 0 | declaration | export function | `getMainLoopModelOverride` |
| 842 | 0 | declaration | export function | `getInitialMainLoopModel` |
| 846 | 0 | declaration | export function | `setMainLoopModelOverride` |
| 852 | 0 | declaration | export function | `setInitialMainLoopModel` |
| 856 | 0 | declaration | export function | `getSdkBetas` |
| 860 | 0 | declaration | export function | `setSdkBetas` |
| 864 | 0 | declaration | export function | `resetCostState` |
| 881 | 0 | declaration | export function | `setCostStateForRestore` |
| 919 | 0 | declaration | export function | `resetStateForTests` |
| 933 | 0 | declaration | export function | `getModelStrings` |
| 938 | 0 | declaration | export function | `setModelStrings` |
| 944 | 0 | declaration | export function | `resetModelStringsForTestingOnly` |
| 948 | 0 | declaration | export function | `setMeter` |
| 989 | 0 | declaration | export function | `getMeter` |
| 993 | 0 | declaration | export function | `getSessionCounter` |
| 997 | 0 | declaration | export function | `getLocCounter` |
| 1001 | 0 | declaration | export function | `getPrCounter` |
| 1005 | 0 | declaration | export function | `getCommitCounter` |
| 1009 | 0 | declaration | export function | `getCostCounter` |
| 1013 | 0 | declaration | export function | `getTokenCounter` |
| 1017 | 0 | declaration | export function | `getCodeEditToolDecisionCounter` |
| 1021 | 0 | declaration | export function | `getActiveTimeCounter` |
| 1025 | 0 | declaration | export function | `getLoggerProvider` |
| 1029 | 0 | declaration | export function | `setLoggerProvider` |
| 1033 | 0 | declaration | export function | `getEventLogger` |
| 1037 | 0 | declaration | export function | `setEventLogger` |
| 1043 | 0 | declaration | export function | `getMeterProvider` |
| 1047 | 0 | declaration | export function | `setMeterProvider` |
| 1050 | 0 | declaration | export function | `getTracerProvider` |
| 1053 | 0 | declaration | export function | `setTracerProvider` |
| 1057 | 0 | declaration | export function | `getIsNonInteractiveSession` |
| 1061 | 0 | declaration | export function | `getIsInteractive` |
| 1065 | 0 | declaration | export function | `setIsInteractive` |
| 1069 | 0 | declaration | export function | `getClientType` |
| 1073 | 0 | declaration | export function | `setClientType` |
| 1077 | 0 | declaration | export function | `getSdkAgentProgressSummariesEnabled` |
| 1081 | 0 | declaration | export function | `setSdkAgentProgressSummariesEnabled` |
| 1085 | 0 | declaration | export function | `getKairosActive` |
| 1089 | 0 | declaration | export function | `setKairosActive` |
| 1093 | 0 | declaration | export function | `getStrictToolResultPairing` |
| 1097 | 0 | declaration | export function | `setStrictToolResultPairing` |
| 1104 | 0 | declaration | export function | `getUserMsgOptIn` |
| 1108 | 0 | declaration | export function | `setUserMsgOptIn` |
| 1112 | 0 | declaration | export function | `getSessionSource` |
| 1116 | 0 | declaration | export function | `setSessionSource` |
| 1120 | 0 | declaration | export function | `getQuestionPreviewFormat` |
| 1124 | 0 | declaration | export function | `setQuestionPreviewFormat` |
| 1128 | 0 | declaration | export function | `getAgentColorMap` |
| 1132 | 0 | declaration | export function | `getFlagSettingsPath` |
| 1136 | 0 | declaration | export function | `setFlagSettingsPath` |
| 1140 | 0 | declaration | export function | `getFlagSettingsInline` |
| 1144 | 0 | declaration | export function | `setFlagSettingsInline` |
| 1150 | 0 | declaration | export function | `getSessionIngressToken` |
| 1154 | 0 | declaration | export function | `setSessionIngressToken` |
| 1158 | 0 | declaration | export function | `getOauthTokenFromFd` |
| 1162 | 0 | declaration | export function | `setOauthTokenFromFd` |
| 1166 | 0 | declaration | export function | `getApiKeyFromFd` |
| 1170 | 0 | declaration | export function | `setApiKeyFromFd` |
| 1174 | 0 | declaration | export function | `setLastAPIRequest` |
| 1180 | 0 | declaration | export function | `getLastAPIRequest` |
| 1187 | 0 | declaration | export function | `setLastAPIRequestMessages` |
| 1193 | 0 | declaration | export function | `getLastAPIRequestMessages` |
| 1199 | 0 | declaration | export function | `setLastClassifierRequests` |
| 1203 | 0 | declaration | export function | `getLastClassifierRequests` |
| 1207 | 0 | declaration | export function | `setCachedClaudeMdContent` |
| 1211 | 0 | declaration | export function | `getCachedClaudeMdContent` |
| 1215 | 0 | declaration | export function | `addToInMemoryErrorLog` |
| 1226 | 0 | declaration | export function | `getAllowedSettingSources` |
| 1230 | 0 | declaration | export function | `setAllowedSettingSources` |
| 1234 | 0 | declaration | export function | `preferThirdPartyAuthentication` |
| 1239 | 0 | declaration | export function | `setInlinePlugins` |
| 1243 | 0 | declaration | export function | `getInlinePlugins` |
| 1247 | 0 | declaration | export function | `setChromeFlagOverride` |
| 1251 | 0 | declaration | export function | `getChromeFlagOverride` |
| 1255 | 0 | declaration | export function | `setUseCoworkPlugins` |
| 1260 | 0 | declaration | export function | `getUseCoworkPlugins` |
| 1264 | 0 | declaration | export function | `setSessionBypassPermissionsMode` |
| 1268 | 0 | declaration | export function | `getSessionBypassPermissionsMode` |
| 1272 | 0 | declaration | export function | `setScheduledTasksEnabled` |
| 1276 | 0 | declaration | export function | `getScheduledTasksEnabled` |
| 1280 | 0 | type/type-alias | export type | `SessionCronTask` |
| 1294 | 0 | declaration | export function | `getSessionCronTasks` |
| 1298 | 0 | declaration | export function | `addSessionCronTask` |
| 1307 | 0 | declaration | export function | `removeSessionCronTasks` |
| 1317 | 0 | declaration | export function | `setSessionTrustAccepted` |
| 1321 | 0 | declaration | export function | `getSessionTrustAccepted` |
| 1325 | 0 | declaration | export function | `setSessionPersistenceDisabled` |
| 1329 | 0 | declaration | export function | `isSessionPersistenceDisabled` |
| 1333 | 0 | declaration | export function | `hasExitedPlanModeInSession` |
| 1337 | 0 | declaration | export function | `setHasExitedPlanMode` |
| 1341 | 0 | declaration | export function | `needsPlanModeExitAttachment` |
| 1345 | 0 | declaration | export function | `setNeedsPlanModeExitAttachment` |
| 1349 | 0 | declaration | export function | `handlePlanModeTransition` |
| 1365 | 0 | declaration | export function | `needsAutoModeExitAttachment` |
| 1369 | 0 | declaration | export function | `setNeedsAutoModeExitAttachment` |
| 1373 | 0 | declaration | export function | `handleAutoModeTransition` |
| 1402 | 0 | declaration | export function | `hasShownLspRecommendationThisSession` |
| 1406 | 0 | declaration | export function | `setLspRecommendationShownThisSession` |
| 1411 | 0 | declaration | export function | `setInitJsonSchema` |
| 1415 | 0 | declaration | export function | `getInitJsonSchema` |
| 1419 | 0 | declaration | export function | `registerHookCallbacks` |
| 1436 | 0 | declaration | export function | `getRegisteredHooks` |
| 1442 | 0 | declaration | export function | `clearRegisteredHooks` |
| 1446 | 0 | declaration | export function | `clearRegisteredPluginHooks` |
| 1463 | 0 | declaration | export function | `resetSdkInitState` |
| 1468 | 0 | declaration | export function | `getPlanSlugCache` |
| 1472 | 0 | declaration | export function | `getSessionCreatedTeams` |
| 1477 | 0 | declaration | export function | `setTeleportedSessionInfo` |
| 1487 | 0 | declaration | export function | `getTeleportedSessionInfo` |
| 1495 | 0 | declaration | export function | `markFirstTeleportMessageLogged` |
| 1502 | 0 | type/type-alias | export type | `InvokedSkillInfo` |
| 1510 | 0 | declaration | export function | `addInvokedSkill` |
| 1526 | 0 | declaration | export function | `getInvokedSkills` |
| 1530 | 0 | declaration | export function | `getInvokedSkillsForAgent` |
| 1543 | 0 | declaration | export function | `clearInvokedSkills` |
| 1557 | 0 | declaration | export function | `clearInvokedSkillsForAgent` |
| 1566 | 0 | constant/internal value | constant | `MAX_SLOW_OPERATIONS` |
| 1567 | 0 | constant/internal value | constant | `SLOW_OPERATION_TTL_MS` |
| 1569 | 0 | declaration | export function | `addSlowOperation` |
| 1595 | 0 | declaration | export function | `getSlowOperations` |
| 1623 | 0 | declaration | export function | `getMainThreadAgentType` |
| 1627 | 0 | declaration | export function | `setMainThreadAgentType` |
| 1631 | 0 | declaration | export function | `getIsRemoteMode` |
| 1635 | 0 | declaration | export function | `setIsRemoteMode` |
| 1641 | 0 | declaration | export function | `getSystemPromptSectionCache` |
| 1645 | 0 | declaration | export function | `setSystemPromptSectionCacheEntry` |
| 1652 | 0 | declaration | export function | `clearSystemPromptSectionState` |
| 1658 | 0 | declaration | export function | `getLastEmittedDate` |
| 1662 | 0 | declaration | export function | `setLastEmittedDate` |
| 1666 | 0 | declaration | export function | `getAdditionalDirectoriesForClaudeMd` |
| 1670 | 0 | declaration | export function | `setAdditionalDirectoriesForClaudeMd` |
| 1676 | 0 | declaration | export function | `getAllowedChannels` |
| 1680 | 0 | declaration | export function | `setAllowedChannels` |
| 1684 | 0 | declaration | export function | `getHasDevChannels` |
| 1688 | 0 | declaration | export function | `setHasDevChannels` |
| 1692 | 0 | declaration | export function | `getPromptCache1hAllowlist` |
| 1696 | 0 | declaration | export function | `setPromptCache1hAllowlist` |
| 1700 | 0 | declaration | export function | `getPromptCache1hEligible` |
| 1704 | 0 | declaration | export function | `setPromptCache1hEligible` |
| 1708 | 0 | declaration | export function | `getAfkModeHeaderLatched` |
| 1712 | 0 | declaration | export function | `setAfkModeHeaderLatched` |
| 1716 | 0 | declaration | export function | `getFastModeHeaderLatched` |
| 1720 | 0 | declaration | export function | `setFastModeHeaderLatched` |
| 1724 | 0 | declaration | export function | `getCacheEditingHeaderLatched` |
| 1728 | 0 | declaration | export function | `setCacheEditingHeaderLatched` |
| 1732 | 0 | declaration | export function | `getThinkingClearLatched` |
| 1736 | 0 | declaration | export function | `setThinkingClearLatched` |
| 1744 | 0 | declaration | export function | `clearBetaHeaderLatches` |
| 1751 | 0 | declaration | export function | `getPromptId` |
| 1755 | 0 | declaration | export function | `setPromptId` |

### `constants/apiLimits.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | constant/exported value | export constant | `API_IMAGE_MAX_BASE64_SIZE` |
| 29 | 0 | function-valued constant | export function constant | `IMAGE_TARGET_RAW_SIZE` |
| 42 | 0 | constant/exported value | export constant | `IMAGE_MAX_WIDTH` |
| 43 | 0 | constant/exported value | export constant | `IMAGE_MAX_HEIGHT` |
| 54 | 0 | constant/exported value | export constant | `PDF_TARGET_RAW_SIZE` |
| 59 | 0 | constant/exported value | export constant | `API_PDF_MAX_PAGES` |
| 66 | 0 | constant/exported value | export constant | `PDF_EXTRACT_SIZE_THRESHOLD` |
| 72 | 0 | constant/exported value | export constant | `PDF_MAX_EXTRACT_SIZE` |
| 77 | 0 | constant/exported value | export constant | `PDF_MAX_PAGES_PER_READ` |
| 83 | 0 | constant/exported value | export constant | `PDF_AT_MENTION_INLINE_THRESHOLD` |
| 94 | 0 | constant/exported value | export constant | `API_MAX_MEDIA_PER_REQUEST` |

### `constants/betas.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `CLAUDE_CODE_20250219_BETA_HEADER` |
| 4 | 0 | constant/exported value | export constant | `INTERLEAVED_THINKING_BETA_HEADER` |
| 6 | 0 | constant/exported value | export constant | `CONTEXT_1M_BETA_HEADER` |
| 7 | 0 | constant/exported value | export constant | `CONTEXT_MANAGEMENT_BETA_HEADER` |
| 8 | 0 | constant/exported value | export constant | `STRUCTURED_OUTPUTS_BETA_HEADER` |
| 9 | 0 | constant/exported value | export constant | `WEB_SEARCH_BETA_HEADER` |
| 13 | 0 | constant/exported value | export constant | `TOOL_SEARCH_BETA_HEADER_1P` |
| 14 | 0 | constant/exported value | export constant | `TOOL_SEARCH_BETA_HEADER_3P` |
| 15 | 0 | constant/exported value | export constant | `EFFORT_BETA_HEADER` |
| 16 | 0 | constant/exported value | export constant | `TASK_BUDGETS_BETA_HEADER` |
| 17 | 0 | constant/exported value | export constant | `PROMPT_CACHING_SCOPE_BETA_HEADER` |
| 19 | 0 | constant/exported value | export constant | `FAST_MODE_BETA_HEADER` |
| 20 | 0 | constant/exported value | export constant | `REDACT_THINKING_BETA_HEADER` |
| 21 | 0 | constant/exported value | export constant | `TOKEN_EFFICIENT_TOOLS_BETA_HEADER` |
| 23 | 0 | constant/exported value | export constant | `SUMMARIZE_CONNECTOR_TEXT_BETA_HEADER` |
| 26 | 0 | constant/exported value | export constant | `AFK_MODE_BETA_HEADER` |
| 29 | 0 | constant/exported value | export constant | `CLI_INTERNAL_BETA_HEADER` |
| 31 | 0 | constant/exported value | export constant | `ADVISOR_BETA_HEADER` |
| 38 | 0 | constant/exported value | export constant | `BEDROCK_EXTRA_PARAMS_HEADERS` |
| 48 | 0 | constant/exported value | export constant | `VERTEX_COUNT_TOKENS_ALLOWED_BETAS` |

### `constants/common.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `getLocalISODate` |
| 24 | 0 | function-valued constant | export function constant | `getSessionStartDate` |
| 28 | 0 | declaration | export function | `getLocalMonthYear` |

### `constants/cyberRiskInstruction.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | constant/exported value | export constant | `CYBER_RISK_INSTRUCTION` |

### `constants/errorIds.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/exported value | export constant | `E_TOOL_USE_SUMMARY_GENERATION_FAILED` |

### `constants/figures.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `BLACK_CIRCLE` |
| 5 | 0 | constant/exported value | export constant | `BULLET_OPERATOR` |
| 6 | 0 | constant/exported value | export constant | `TEARDROP_ASTERISK` |
| 7 | 0 | constant/exported value | export constant | `UP_ARROW` |
| 8 | 0 | constant/exported value | export constant | `DOWN_ARROW` |
| 9 | 0 | constant/exported value | export constant | `LIGHTNING_BOLT` |
| 10 | 0 | constant/exported value | export constant | `EFFORT_LOW` |
| 11 | 0 | constant/exported value | export constant | `EFFORT_MEDIUM` |
| 12 | 0 | constant/exported value | export constant | `EFFORT_HIGH` |
| 13 | 0 | constant/exported value | export constant | `EFFORT_MAX` |
| 16 | 0 | constant/exported value | export constant | `PLAY_ICON` |
| 17 | 0 | constant/exported value | export constant | `PAUSE_ICON` |
| 20 | 0 | constant/exported value | export constant | `REFRESH_ARROW` |
| 21 | 0 | constant/exported value | export constant | `CHANNEL_ARROW` |
| 22 | 0 | constant/exported value | export constant | `INJECTED_ARROW` |
| 23 | 0 | constant/exported value | export constant | `FORK_GLYPH` |
| 26 | 0 | constant/exported value | export constant | `DIAMOND_OPEN` |
| 27 | 0 | constant/exported value | export constant | `DIAMOND_FILLED` |
| 28 | 0 | constant/exported value | export constant | `REFERENCE_MARK` |
| 31 | 0 | constant/exported value | export constant | `FLAG_ICON` |
| 34 | 0 | constant/exported value | export constant | `BLOCKQUOTE_BAR` |
| 35 | 0 | constant/exported value | export constant | `HEAVY_HORIZONTAL` |
| 38 | 0 | constant/exported value | export constant | `BRIDGE_SPINNER_FRAMES` |
| 44 | 0 | constant/exported value | export constant | `BRIDGE_READY_INDICATOR` |
| 45 | 0 | constant/exported value | export constant | `BRIDGE_FAILED_INDICATOR` |

### `constants/files.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/exported value | export constant | `BINARY_EXTENSIONS` |
| 117 | 0 | declaration | export function | `hasBinaryExtension` |
| 125 | 0 | constant/internal value | constant | `BINARY_CHECK_SIZE` |
| 131 | 0 | declaration | export function | `isBinaryContent` |

### `constants/github-app.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `PR_TITLE` |
| 3 | 0 | constant/exported value | export constant | `GITHUB_ACTION_SETUP_DOCS_URL` |
| 6 | 0 | constant/exported value | export constant | `WORKFLOW_CONTENT` |
| 58 | 0 | constant/exported value | export constant | `PR_BODY` |
| 100 | 0 | constant/exported value | export constant | `CODE_REVIEW_PLUGIN_WORKFLOW_CONTENT` |

### `constants/keys.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `getGrowthBookClientKey` |

### `constants/messages.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `NO_CONTENT_MESSAGE` |

### `constants/oauth.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | type | `OauthConfigType` |
| 6 | 0 | declaration | function | `getOauthConfigType` |
| 18 | 0 | declaration | export function | `fileSuffixForOauthConfig` |
| 33 | 0 | constant/exported value | export constant | `CLAUDE_AI_INFERENCE_SCOPE` |
| 34 | 0 | constant/exported value | export constant | `CLAUDE_AI_PROFILE_SCOPE` |
| 35 | 0 | constant/internal value | constant | `CONSOLE_SCOPE` |
| 36 | 0 | constant/exported value | export constant | `OAUTH_BETA_HEADER` |
| 39 | 0 | constant/exported value | export constant | `CONSOLE_OAUTH_SCOPES` |
| 45 | 0 | constant/exported value | export constant | `CLAUDE_AI_OAUTH_SCOPES` |
| 56 | 0 | constant/exported value | export constant | `ALL_OAUTH_SCOPES` |
| 60 | 0 | type/type-alias | type | `OauthConfig` |
| 84 | 0 | constant/internal value | constant | `PROD_OAUTH_CONFIG` |
| 113 | 0 | constant/exported value | export constant | `MCP_CLIENT_METADATA_URL` |
| 118 | 0 | constant/internal value | constant | `STAGING_OAUTH_CONFIG` |
| 148 | 0 | declaration | function | `getLocalOauthConfig` |
| 179 | 0 | constant/internal value | constant | `ALLOWED_OAUTH_BASE_URLS` |
| 186 | 0 | declaration | export function | `getOauthConfig` |
| 187 | 1 | function-valued constant | function constant | `config` |

### `constants/outputStyles.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `OutputStyleConfig` |
| 25 | 0 | type/type-alias | export type | `OutputStyles` |
| 30 | 0 | constant/internal value | constant | `EXPLANATORY_FEATURE_PROMPT` |
| 39 | 0 | constant/exported value | export constant | `DEFAULT_OUTPUT_STYLE_NAME` |
| 41 | 0 | constant/exported value | export constant | `OUTPUT_STYLE_CONFIG` |
| 137 | 0 | function-valued constant | export function constant | `getAllOutputStyles` |
| 177 | 0 | declaration | export function | `clearAllOutputStylesCache` |
| 181 | 0 | declaration | export async function | `getOutputStyleConfig` |
| 207 | 1 | function-valued constant | function constant | `outputStyle` |
| 213 | 0 | declaration | export function | `hasCustomOutputStyle` |

### `constants/product.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `PRODUCT_URL` |
| 4 | 0 | constant/exported value | export constant | `CLAUDE_AI_BASE_URL` |
| 5 | 0 | constant/exported value | export constant | `CLAUDE_AI_STAGING_BASE_URL` |
| 6 | 0 | constant/exported value | export constant | `CLAUDE_AI_LOCAL_BASE_URL` |
| 12 | 0 | declaration | export function | `isRemoteSessionStaging` |
| 26 | 0 | declaration | export function | `isRemoteSessionLocal` |
| 39 | 0 | declaration | export function | `getClaudeAiBaseUrl` |
| 65 | 0 | declaration | export function | `getRemoteSessionUrl` |

### `constants/prompts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 66 | 0 | constant/internal value | constant | `getCachedMCConfigForFRC` |
| 72 | 0 | constant/internal value | constant | `proactiveModule` |
| 76 | 0 | constant/internal value | constant | `BRIEF_PROACTIVE_SECTION` |
| 82 | 0 | constant/internal value | constant | `briefToolModule` |
| 86 | 0 | constant/internal value | constant | `DISCOVER_SKILLS_TOOL_NAME` |
| 95 | 0 | constant/internal value | constant | `skillSearchFeatureCheck` |
| 102 | 0 | constant/exported value | export constant | `CLAUDE_CODE_DOCS_MAP_URL` |
| 114 | 0 | constant/exported value | export constant | `SYSTEM_PROMPT_DYNAMIC_BOUNDARY` |
| 118 | 0 | constant/internal value | constant | `FRONTIER_MODEL_NAME` |
| 121 | 0 | constant/internal value | constant | `CLAUDE_4_5_OR_4_6_MODEL_IDS` |
| 127 | 0 | declaration | function | `getHooksSection` |
| 131 | 0 | declaration | function | `getSystemRemindersSection` |
| 136 | 0 | declaration | function | `getAntModelOverrideSection` |
| 142 | 0 | declaration | function | `getLanguageSection` |
| 151 | 0 | declaration | function | `getOutputStyleSection` |
| 160 | 0 | declaration | function | `getMcpInstructionsSection` |
| 167 | 0 | declaration | export function | `prependBullets` |
| 175 | 0 | declaration | function | `getSimpleIntroSection` |
| 186 | 0 | declaration | function | `getSimpleSystemSection` |
| 199 | 0 | declaration | function | `getSimpleDoingTasksSection` |
| 255 | 0 | declaration | function | `getActionsSection` |
| 269 | 0 | declaration | function | `getUsingYourToolsSection` |
| 316 | 0 | declaration | function | `getAgentToolSection` |
| 333 | 0 | declaration | function | `getDiscoverSkillsGuidance` |
| 352 | 0 | declaration | function | `getSessionSpecificGuidanceSection` |
| 403 | 0 | declaration | function | `getOutputEfficiencySection` |
| 430 | 0 | declaration | function | `getSimpleToneAndStyleSection` |
| 444 | 0 | declaration | export async function | `getSystemPrompt` |
| 579 | 0 | declaration | function | `getMcpInstructions` |
| 606 | 0 | declaration | export async function | `computeEnvInfo` |
| 651 | 0 | declaration | export async function | `computeSimpleEnvInfo` |
| 713 | 0 | declaration | function | `getKnowledgeCutoff` |
| 732 | 0 | declaration | function | `getShellInfoLine` |
| 745 | 0 | declaration | export function | `getUnameSR` |
| 758 | 0 | constant/exported value | export constant | `DEFAULT_AGENT_PROMPT` |
| 760 | 0 | declaration | export async function | `enhanceSystemPromptWithEnvDetails` |
| 797 | 0 | declaration | export function | `getScratchpadInstructions` |
| 821 | 0 | declaration | function | `getFunctionResultClearingSection` |
| 841 | 0 | constant/internal value | constant | `SUMMARIZE_TOOL_RESULTS_SECTION` |
| 843 | 0 | declaration | function | `getBriefSection` |
| 860 | 0 | declaration | function | `getProactiveSection` |

### `constants/spinnerVerbs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `getSpinnerVerbs` |
| 16 | 0 | constant/exported value | export constant | `SPINNER_VERBS` |

### `constants/system.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `DEFAULT_PREFIX` |
| 11 | 0 | constant/internal value | constant | `AGENT_SDK_CLAUDE_CODE_PRESET_PREFIX` |
| 12 | 0 | constant/internal value | constant | `AGENT_SDK_PREFIX` |
| 14 | 0 | constant/internal value | constant | `CLI_SYSPROMPT_PREFIX_VALUES` |
| 20 | 0 | type/type-alias | export type | `CLISyspromptPrefix` |
| 26 | 0 | constant/exported value | export constant | `CLI_SYSPROMPT_PREFIXES` |
| 30 | 0 | declaration | export function | `getCLISyspromptPrefix` |
| 52 | 0 | declaration | function | `isAttributionHeaderEnabled` |
| 73 | 0 | declaration | export function | `getAttributionHeader` |

### `constants/systemPromptSections.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | type | `ComputeFn` |
| 10 | 0 | type/type-alias | type | `SystemPromptSection` |
| 20 | 0 | declaration | export function | `systemPromptSection` |
| 32 | 0 | declaration | export function | `DANGEROUS_uncachedSystemPromptSection` |
| 43 | 0 | declaration | export async function | `resolveSystemPromptSections` |
| 65 | 0 | declaration | export function | `clearSystemPromptSections` |

### `constants/toolLimits.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/exported value | export constant | `DEFAULT_MAX_RESULT_SIZE_CHARS` |
| 22 | 0 | constant/exported value | export constant | `MAX_TOOL_RESULT_TOKENS` |
| 28 | 0 | constant/exported value | export constant | `BYTES_PER_TOKEN` |
| 33 | 0 | constant/exported value | export constant | `MAX_TOOL_RESULT_BYTES` |
| 49 | 0 | constant/exported value | export constant | `MAX_TOOL_RESULTS_PER_MESSAGE_CHARS` |
| 56 | 0 | constant/exported value | export constant | `TOOL_SUMMARY_MAX_LENGTH` |

### `constants/tools.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | constant/exported value | export constant | `ALL_AGENT_DISALLOWED_TOOLS` |
| 48 | 0 | constant/exported value | export constant | `CUSTOM_AGENT_DISALLOWED_TOOLS` |
| 55 | 0 | constant/exported value | export constant | `ASYNC_AGENT_ALLOWED_TOOLS` |
| 77 | 0 | constant/exported value | export constant | `IN_PROCESS_TEAMMATE_ALLOWED_TOOLS` |
| 107 | 0 | constant/exported value | export constant | `COORDINATOR_MODE_ALLOWED_TOOLS` |

### `constants/turnCompletionVerbs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `TURN_COMPLETION_VERBS` |

### `constants/xml.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/exported value | export constant | `COMMAND_NAME_TAG` |
| 3 | 0 | constant/exported value | export constant | `COMMAND_MESSAGE_TAG` |
| 4 | 0 | constant/exported value | export constant | `COMMAND_ARGS_TAG` |
| 8 | 0 | constant/exported value | export constant | `BASH_INPUT_TAG` |
| 9 | 0 | constant/exported value | export constant | `BASH_STDOUT_TAG` |
| 10 | 0 | constant/exported value | export constant | `BASH_STDERR_TAG` |
| 11 | 0 | constant/exported value | export constant | `LOCAL_COMMAND_STDOUT_TAG` |
| 12 | 0 | constant/exported value | export constant | `LOCAL_COMMAND_STDERR_TAG` |
| 13 | 0 | constant/exported value | export constant | `LOCAL_COMMAND_CAVEAT_TAG` |
| 16 | 0 | constant/exported value | export constant | `TERMINAL_OUTPUT_TAGS` |
| 25 | 0 | constant/exported value | export constant | `TICK_TAG` |
| 28 | 0 | constant/exported value | export constant | `TASK_NOTIFICATION_TAG` |
| 29 | 0 | constant/exported value | export constant | `TASK_ID_TAG` |
| 30 | 0 | constant/exported value | export constant | `TOOL_USE_ID_TAG` |
| 31 | 0 | constant/exported value | export constant | `TASK_TYPE_TAG` |
| 32 | 0 | constant/exported value | export constant | `OUTPUT_FILE_TAG` |
| 33 | 0 | constant/exported value | export constant | `STATUS_TAG` |
| 34 | 0 | constant/exported value | export constant | `SUMMARY_TAG` |
| 35 | 0 | constant/exported value | export constant | `REASON_TAG` |
| 36 | 0 | constant/exported value | export constant | `WORKTREE_TAG` |
| 37 | 0 | constant/exported value | export constant | `WORKTREE_PATH_TAG` |
| 38 | 0 | constant/exported value | export constant | `WORKTREE_BRANCH_TAG` |
| 41 | 0 | constant/exported value | export constant | `ULTRAPLAN_TAG` |
| 45 | 0 | constant/exported value | export constant | `REMOTE_REVIEW_TAG` |
| 49 | 0 | constant/exported value | export constant | `REMOTE_REVIEW_PROGRESS_TAG` |
| 52 | 0 | constant/exported value | export constant | `TEAMMATE_MESSAGE_TAG` |
| 55 | 0 | constant/exported value | export constant | `CHANNEL_MESSAGE_TAG` |
| 56 | 0 | constant/exported value | export constant | `CHANNEL_TAG` |
| 59 | 0 | constant/exported value | export constant | `CROSS_SESSION_MESSAGE_TAG` |
| 63 | 0 | constant/exported value | export constant | `FORK_BOILERPLATE_TAG` |
| 66 | 0 | constant/exported value | export constant | `FORK_DIRECTIVE_PREFIX` |
| 69 | 0 | constant/exported value | export constant | `COMMON_HELP_ARGS` |
| 72 | 0 | constant/exported value | export constant | `COMMON_INFO_ARGS` |

### `keybindings/defaultBindings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `IMAGE_PASTE_KEY` |
| 21 | 0 | constant/internal value | constant | `SUPPORTS_TERMINAL_VT_MODE` |
| 30 | 0 | constant/internal value | constant | `MODE_CYCLE_KEY` |
| 32 | 0 | constant/exported value | export constant | `DEFAULT_BINDINGS` |

### `keybindings/KeybindingContext.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | type | `HandlerRegistration` |
| 11 | 1 | nested feature | object function property | `handler` |
| 13 | 0 | type/type-alias | type | `KeybindingContextValue` |
| 15 | 1 | nested feature | object function property | `resolve` |
| 18 | 1 | nested feature | object function property | `setPendingChord` |
| 21 | 1 | nested feature | object function property | `getDisplayText` |
| 33 | 1 | nested feature | object function property | `registerActiveContext` |
| 36 | 1 | nested feature | object function property | `unregisterActiveContext` |
| 39 | 1 | nested feature | object function property | `registerHandler` |
| 42 | 1 | nested feature | object function property | `invokeAction` |
| 44 | 0 | constant/internal value | constant | `KeybindingContext` |
| 45 | 0 | type/type-alias | type | `ProviderProps` |
| 51 | 1 | nested feature | object function property | `setPendingChord` |
| 53 | 1 | nested feature | object function property | `registerActiveContext` |
| 54 | 1 | nested feature | object function property | `unregisterActiveContext` |
| 59 | 0 | declaration | export function | `KeybindingProvider` |
| 183 | 0 | declaration | function | `_temp` |
| 184 | 0 | declaration | export function | `useKeybindingContext` |
| 196 | 0 | declaration | export function | `useOptionalKeybindingContext` |
| 215 | 0 | declaration | export function | `useRegisterKeybindingContext` |

### `keybindings/KeybindingProviderSetup.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | constant/internal value | constant | `CHORD_TIMEOUT_MS` |
| 31 | 0 | type/type-alias | type | `Props` |
| 59 | 0 | declaration | function | `useKeybindingWarnings` |
| 113 | 0 | declaration | function | `_temp2` |
| 116 | 0 | declaration | function | `_temp` |
| 119 | 0 | declaration | export function | `KeybindingSetup` |
| 149 | 2 | nested feature | object function property | `handler` |
| 188 | 1 | nested feature | method/function body | `useEffect` |
| 221 | 0 | type/type-alias | type | `HandlerRegistration` |
| 224 | 1 | nested feature | object function property | `handler` |
| 226 | 0 | declaration | function | `ChordInterceptor` |

### `keybindings/loadUserBindings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 1 | type/type-alias | type | `KeybindingWarning` |
| 41 | 0 | declaration | export function | `isKeybindingCustomizationEnabled` |
| 51 | 0 | constant/internal value | constant | `FILE_STABILITY_THRESHOLD_MS` |
| 56 | 0 | constant/internal value | constant | `FILE_STABILITY_POLL_INTERVAL_MS` |
| 61 | 0 | type/type-alias | export type | `KeybindingsLoadResult` |
| 66 | 0 | constant/internal value | constant | `watcher` |
| 67 | 0 | constant/internal value | constant | `initialized` |
| 68 | 0 | constant/internal value | constant | `disposed` |
| 69 | 0 | constant/internal value | constant | `cachedBindings` |
| 70 | 0 | constant/internal value | constant | `cachedWarnings` |
| 71 | 0 | constant/internal value | constant | `keybindingsChanged` |
| 77 | 0 | constant/internal value | constant | `lastCustomBindingsLogDate` |
| 83 | 0 | declaration | function | `logCustomBindingsLoadedOncePerDay` |
| 95 | 0 | declaration | function | `isKeybindingBlock` |
| 108 | 0 | declaration | function | `isKeybindingBlockArray` |
| 115 | 0 | declaration | export function | `getKeybindingsPath` |
| 122 | 0 | declaration | function | `getDefaultParsedBindings` |
| 133 | 0 | declaration | export async function | `loadKeybindings` |
| 243 | 0 | declaration | export function | `loadKeybindingsSync` |
| 259 | 0 | declaration | export function | `loadKeybindingsSyncWithWarnings` |
| 353 | 0 | declaration | export async function | `initializeKeybindingWatcher` |
| 409 | 0 | declaration | export function | `disposeKeybindingWatcher` |
| 422 | 0 | constant/exported value | export constant | `subscribeToKeybindingChanges` |
| 424 | 0 | declaration | async function | `handleChange` |
| 439 | 0 | declaration | function | `handleDelete` |
| 454 | 0 | declaration | export function | `getCachedKeybindingWarnings` |
| 461 | 0 | declaration | export function | `resetKeybindingLoaderForTesting` |

### `keybindings/match.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | type | `InkModifiers` |
| 15 | 0 | declaration | function | `getInkModifiers` |
| 29 | 0 | declaration | export function | `getKeyName` |
| 60 | 0 | declaration | function | `modifiersMatch` |
| 86 | 0 | declaration | export function | `matchesKeystroke` |
| 111 | 0 | declaration | export function | `matchesBinding` |

### `keybindings/parser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `parseKeystroke` |
| 80 | 0 | declaration | export function | `parseChord` |
| 89 | 0 | declaration | export function | `keystrokeToString` |
| 105 | 0 | declaration | function | `keyToDisplayName` |
| 143 | 0 | declaration | export function | `chordToString` |
| 151 | 0 | type/type-alias | type | `DisplayPlatform` |
| 157 | 0 | declaration | export function | `keystrokeToDisplayString` |
| 181 | 0 | declaration | export function | `chordToDisplayString` |
| 191 | 0 | declaration | export function | `parseBindings` |

### `keybindings/reservedShortcuts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `ReservedShortcut` |
| 16 | 0 | constant/exported value | export constant | `NON_REBINDABLE` |
| 43 | 0 | constant/exported value | export constant | `TERMINAL_RESERVED` |
| 59 | 0 | constant/exported value | export constant | `MACOS_RESERVED` |
| 73 | 0 | declaration | export function | `getReservedShortcuts` |
| 91 | 0 | declaration | export function | `normalizeKeyForComparison` |
| 95 | 0 | declaration | function | `normalizeStep` |

### `keybindings/resolver.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `ResolveResult` |
| 15 | 0 | type/type-alias | export type | `ChordResolveResult` |
| 32 | 0 | declaration | export function | `resolveKey` |
| 67 | 0 | declaration | export function | `getBindingDisplayText` |
| 82 | 0 | declaration | function | `buildKeystroke` |
| 107 | 0 | declaration | export function | `keystrokesEqual` |
| 123 | 0 | declaration | function | `chordPrefixMatches` |
| 140 | 0 | declaration | function | `chordExactlyMatches` |
| 166 | 0 | declaration | export function | `resolveKeyWithChordState` |

### `keybindings/schema.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/exported value | export constant | `KEYBINDING_CONTEXTS` |
| 64 | 0 | constant/exported value | export constant | `KEYBINDING_ACTIONS` |
| 177 | 0 | constant/exported value | export constant | `KeybindingBlockSchema` |
| 214 | 0 | constant/exported value | export constant | `KeybindingsSchema` |
| 234 | 0 | type/type-alias | export type | `KeybindingsSchemaType` |

### `keybindings/shortcutFormat.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 19 | 0 | constant/internal value | constant | `LOGGED_FALLBACKS` |
| 38 | 0 | declaration | export function | `getShortcutDisplay` |

### `keybindings/template.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | function | `filterReservedShortcuts` |
| 40 | 0 | declaration | export function | `generateKeybindingsTemplate` |

### `keybindings/useKeybinding.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `Options` |
| 33 | 0 | declaration | export function | `useKeybinding` |
| 42 | 1 | nested feature | method/function body | `useEffect` |
| 113 | 0 | declaration | export function | `useKeybindings` |
| 128 | 1 | nested feature | method/function body | `useEffect` |

### `keybindings/useShortcutDisplay.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 0 | declaration | export function | `useShortcutDisplay` |
| 42 | 1 | nested feature | method/function body | `useEffect` |

### `keybindings/validate.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/type-alias | export type | `KeybindingWarningType` |
| 26 | 0 | type/type-alias | export type | `KeybindingWarning` |
| 39 | 0 | declaration | function | `isKeybindingBlock` |
| 52 | 0 | declaration | function | `isKeybindingBlockArray` |
| 60 | 0 | constant/internal value | constant | `VALID_CONTEXTS` |
| 84 | 0 | declaration | function | `isValidContext` |
| 91 | 0 | declaration | function | `validateKeystroke` |
| 130 | 0 | declaration | function | `validateBlock` |
| 258 | 0 | declaration | export function | `checkDuplicateKeysInJson` |
| 289 | 3 | function-valued constant | function constant | `count` |
| 312 | 0 | declaration | export function | `validateUserConfig` |
| 336 | 0 | declaration | export function | `checkDuplicates` |
| 373 | 0 | declaration | export function | `checkReservedShortcuts` |
| 405 | 0 | declaration | function | `getUserBindingsForValidation` |
| 425 | 0 | declaration | export function | `validateBindings` |
| 456 | 0 | declaration | export function | `formatWarning` |
| 470 | 0 | declaration | export function | `formatWarnings` |

### `migrations/migrateAutoUpdatesToSettings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `migrateAutoUpdatesToSettings` |

### `migrations/migrateBypassPermissionsAcceptedToSettings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | declaration | export function | `migrateBypassPermissionsAcceptedToSettings` |

### `migrations/migrateEnableAllProjectMcpServersToSettings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | export function | `migrateEnableAllProjectMcpServersToSettings` |

### `migrations/migrateFennecToOpus.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export function | `migrateFennecToOpus` |

### `migrations/migrateLegacyOpusToCurrent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 0 | declaration | export function | `migrateLegacyOpusToCurrent` |

### `migrations/migrateOpusToOpus1m.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | declaration | export function | `migrateOpusToOpus1m` |

### `migrations/migrateReplBridgeEnabledToRemoteControlAtStartup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `migrateReplBridgeEnabledToRemoteControlAtStartup` |
| 15 | 2 | function-valued constant | function constant | `oldValue` |

### `migrations/migrateSonnet1mToSonnet45.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | declaration | export function | `migrateSonnet1mToSonnet45` |

### `migrations/migrateSonnet45ToSonnet46.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 0 | declaration | export function | `migrateSonnet45ToSonnet46` |

### `migrations/resetAutoModeOptInForDefaultOffer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | declaration | export function | `resetAutoModeOptInForDefaultOffer` |

### `migrations/resetProToOpusDefault.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `resetProToOpusDefault` |

### `moreright/useMoreRight.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | type | `M` |
| 9 | 0 | declaration | export function | `useMoreRight` |
| 11 | 1 | nested feature | object function property | `setMessages` |
| 13 | 1 | nested feature | object function property | `setInputValue` |
| 14 | 1 | nested feature | object function property | `setToolJSX` |
| 16 | 1 | nested feature | object function property | `onBeforeQuery` |
| 17 | 1 | nested feature | object function property | `onTurnComplete` |
| 18 | 1 | nested feature | object function property | `render` |
| 21 | 2 | nested feature | object function property | `onBeforeQuery` |
| 22 | 2 | nested feature | object function property | `onTurnComplete` |
| 23 | 2 | nested feature | object function property | `render` |

### `native-ts/color-diff/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | type/type-alias | type | `HLJSApi` |
| 34 | 0 | constant/internal value | constant | `cachedHljs` |
| 35 | 0 | declaration | function | `hljs` |
| 52 | 0 | type/type-alias | export type | `Hunk` |
| 60 | 0 | type/type-alias | export type | `SyntaxTheme` |
| 65 | 0 | type/type-alias | export type | `NativeModule` |
| 68 | 1 | nested feature | object function property | `getSyntaxTheme` |
| 75 | 0 | type/type-alias | type | `Color` |
| 76 | 0 | type/type-alias | type | `Style` |
| 77 | 0 | type/type-alias | type | `Block` |
| 78 | 0 | type/type-alias | type | `ColorMode` |
| 80 | 0 | constant/internal value | constant | `RESET` |
| 81 | 0 | constant/internal value | constant | `DIM` |
| 82 | 0 | constant/internal value | constant | `UNDIM` |
| 84 | 0 | declaration | function | `rgb` |
| 88 | 0 | declaration | function | `ansiIdx` |
| 93 | 0 | constant/internal value | constant | `DEFAULT_BG` |
| 95 | 0 | declaration | function | `detectColorMode` |
| 104 | 0 | constant/internal value | constant | `CUBE_LEVELS` |
| 105 | 0 | declaration | function | `ansi256FromRgb` |
| 106 | 1 | function-valued constant | function constant | `q` |
| 124 | 1 | function-valued constant | function constant | `dCube` |
| 125 | 1 | function-valued constant | function constant | `dGrey` |
| 129 | 0 | declaration | function | `colorToEscape` |
| 147 | 0 | declaration | function | `asTerminalEscaped` |
| 168 | 0 | type/type-alias | type | `Marker` |
| 170 | 0 | type/type-alias | type | `Theme` |
| 182 | 0 | declaration | function | `defaultSyntaxThemeName` |
| 190 | 0 | constant/internal value | constant | `MONOKAI_SCOPES` |
| 218 | 0 | constant/internal value | constant | `GITHUB_SCOPES` |
| 248 | 0 | constant/internal value | constant | `STORAGE_KEYWORDS` |
| 267 | 0 | constant/internal value | constant | `ANSI_SCOPES` |
| 282 | 0 | declaration | function | `buildTheme` |
| 364 | 0 | declaration | function | `defaultStyle` |
| 368 | 0 | declaration | function | `lineBackground` |
| 379 | 0 | declaration | function | `wordBackground` |
| 390 | 0 | declaration | function | `decorationColor` |
| 406 | 0 | type/type-alias | type | `HljsNode` |
| 414 | 0 | constant/internal value | constant | `FILENAME_LANGS` |
| 422 | 0 | declaration | function | `detectLanguage` |
| 453 | 0 | declaration | function | `scopeColor` |
| 469 | 0 | declaration | function | `flattenHljs` |
| 491 | 0 | declaration | function | `hasRootNode` |
| 502 | 0 | constant/internal value | constant | `loggedEmitterShapeError` |
| 504 | 0 | declaration | function | `highlightLine` |
| 544 | 0 | type/type-alias | type | `Range` |
| 546 | 0 | constant/internal value | constant | `CHANGE_THRESHOLD` |
| 550 | 0 | declaration | function | `tokenize` |
| 576 | 0 | declaration | function | `findAdjacentPairs` |
| 604 | 0 | declaration | function | `wordDiffStrings` |
| 642 | 0 | type/type-alias | type | `Highlight` |
| 648 | 0 | declaration | function | `removeNewlines` |
| 659 | 0 | declaration | function | `charWidth` |
| 663 | 0 | declaration | function | `wrapText` |
| 726 | 0 | declaration | function | `addLineNumber` |
| 747 | 0 | declaration | function | `addMarker` |
| 758 | 0 | declaration | function | `dimContent` |
| 768 | 0 | declaration | function | `applyBackground` |
| 819 | 0 | declaration | function | `intoLines` |
| 832 | 0 | declaration | function | `maxLineNumber` |
| 838 | 0 | declaration | function | `parseMarker` |
| 842 | 0 | type/class | export class | `ColorDiff` |
| 860 | 1 | nested feature | method/function body | `render` |
| 876 | 2 | type/type-alias | type | `Entry` |
| 935 | 0 | type/class | export class | `ColorFile` |
| 939 | 1 | nested feature | method/function body | `constructor` |
| 944 | 1 | nested feature | method/function body | `render` |
| 970 | 0 | declaration | export function | `getSyntaxTheme` |
| 980 | 0 | constant/internal value | constant | `cachedModule` |
| 982 | 0 | declaration | export function | `getNativeModule` |
| 988 | 0 | re-export | type re-export | `ColorDiffClass` |
| 991 | 0 | constant/exported value | export constant | `__test` |

### `native-ts/file-index/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | export type | `SearchResult` |
| 24 | 0 | constant/internal value | constant | `SCORE_MATCH` |
| 25 | 0 | constant/internal value | constant | `BONUS_BOUNDARY` |
| 26 | 0 | constant/internal value | constant | `BONUS_CAMEL` |
| 27 | 0 | constant/internal value | constant | `BONUS_CONSECUTIVE` |
| 28 | 0 | constant/internal value | constant | `BONUS_FIRST_CHAR` |
| 29 | 0 | constant/internal value | constant | `PENALTY_GAP_START` |
| 30 | 0 | constant/internal value | constant | `PENALTY_GAP_EXTENSION` |
| 32 | 0 | constant/internal value | constant | `TOP_LEVEL_CACHE_LIMIT` |
| 33 | 0 | constant/internal value | constant | `MAX_QUERY_LEN` |
| 38 | 0 | constant/internal value | constant | `CHUNK_MS` |
| 41 | 0 | constant/internal value | constant | `posBuf` |
| 43 | 0 | type/class | export class | `FileIndex` |
| 58 | 1 | nested feature | method/function body | `loadFromFileList` |
| 83 | 1 | nested feature | method/function body | `loadFromFileListAsync` |
| 97 | 1 | nested feature | object function property | `markQueryable` |
| 135 | 1 | nested feature | method/function body | `buildIndex` |
| 143 | 1 | nested feature | method/function body | `resetArrays` |
| 156 | 1 | nested feature | method/function body | `indexPath` |
| 173 | 1 | nested feature | method/function body | `search` |
| 263 | 5 | function-valued constant | function constant | `mid` |
| 297 | 0 | declaration | function | `scoreBonusAt` |
| 305 | 0 | declaration | function | `isBoundary` |
| 317 | 0 | declaration | function | `isLower` |
| 321 | 0 | declaration | function | `isUpper` |
| 325 | 0 | declaration | export function | `yieldToEventLoop` |
| 329 | 0 | re-export | re-export | `CHUNK_MS` |
| 336 | 0 | declaration | function | `computeTopLevelEntries` |
| 369 | 0 | default export | export default | `default` |
| 370 | 0 | re-export | type re-export | `FileIndexType` |

### `native-ts/yoga-layout/enums.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/exported value | export constant | `Align` |
| 18 | 0 | type/type-alias | export type | `Align` |
| 20 | 0 | constant/exported value | export constant | `BoxSizing` |
| 24 | 0 | type/type-alias | export type | `BoxSizing` |
| 26 | 0 | constant/exported value | export constant | `Dimension` |
| 30 | 0 | type/type-alias | export type | `Dimension` |
| 32 | 0 | constant/exported value | export constant | `Direction` |
| 37 | 0 | type/type-alias | export type | `Direction` |
| 39 | 0 | constant/exported value | export constant | `Display` |
| 44 | 0 | type/type-alias | export type | `Display` |
| 46 | 0 | constant/exported value | export constant | `Edge` |
| 57 | 0 | type/type-alias | export type | `Edge` |
| 59 | 0 | constant/exported value | export constant | `Errata` |
| 67 | 0 | type/type-alias | export type | `Errata` |
| 69 | 0 | constant/exported value | export constant | `ExperimentalFeature` |
| 72 | 0 | type/type-alias | export type | `ExperimentalFeature` |
| 75 | 0 | constant/exported value | export constant | `FlexDirection` |
| 81 | 0 | type/type-alias | export type | `FlexDirection` |
| 83 | 0 | constant/exported value | export constant | `Gutter` |
| 88 | 0 | type/type-alias | export type | `Gutter` |
| 90 | 0 | constant/exported value | export constant | `Justify` |
| 98 | 0 | type/type-alias | export type | `Justify` |
| 100 | 0 | constant/exported value | export constant | `MeasureMode` |
| 105 | 0 | type/type-alias | export type | `MeasureMode` |
| 107 | 0 | constant/exported value | export constant | `Overflow` |
| 112 | 0 | type/type-alias | export type | `Overflow` |
| 114 | 0 | constant/exported value | export constant | `PositionType` |
| 119 | 0 | type/type-alias | export type | `PositionType` |
| 121 | 0 | constant/exported value | export constant | `Unit` |
| 127 | 0 | type/type-alias | export type | `Unit` |
| 129 | 0 | constant/exported value | export constant | `Wrap` |
| 134 | 0 | type/type-alias | export type | `Wrap` |

### `native-ts/yoga-layout/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 82 | 0 | type/type-alias | export type | `Value` |
| 87 | 0 | constant/internal value | constant | `UNDEFINED_VALUE` |
| 88 | 0 | constant/internal value | constant | `AUTO_VALUE` |
| 90 | 0 | declaration | function | `pointValue` |
| 93 | 0 | declaration | function | `percentValue` |
| 97 | 0 | declaration | function | `resolveValue` |
| 108 | 0 | declaration | function | `isDefined` |
| 113 | 0 | declaration | function | `sameFloat` |
| 120 | 0 | type/type-alias | type | `Layout` |
| 134 | 0 | type/type-alias | type | `Style` |
| 167 | 0 | declaration | function | `defaultStyle` |
| 199 | 0 | constant/internal value | constant | `EDGE_LEFT` |
| 200 | 0 | constant/internal value | constant | `EDGE_TOP` |
| 201 | 0 | constant/internal value | constant | `EDGE_RIGHT` |
| 202 | 0 | constant/internal value | constant | `EDGE_BOTTOM` |
| 204 | 0 | declaration | function | `resolveEdge` |
| 233 | 0 | declaration | function | `resolveEdgeRaw` |
| 250 | 0 | declaration | function | `isMarginAuto` |
| 256 | 0 | declaration | function | `hasAnyAutoEdge` |
| 260 | 0 | declaration | function | `hasAnyDefinedEdge` |
| 269 | 0 | declaration | function | `resolveEdges4Into` |
| 312 | 0 | declaration | function | `isRow` |
| 315 | 0 | declaration | function | `isReverse` |
| 318 | 0 | declaration | function | `crossAxis` |
| 321 | 0 | declaration | function | `leadingEdge` |
| 333 | 0 | declaration | function | `trailingEdge` |
| 349 | 0 | type/type-alias | export type | `MeasureFunction` |
| 356 | 0 | type/type-alias | export type | `Size` |
| 361 | 0 | type/type-alias | export type | `Config` |
| 365 | 1 | type member | interface/type method signature | `free` |
| 366 | 1 | type member | interface/type method signature | `isExperimentalFeatureEnabled` |
| 367 | 1 | type member | interface/type method signature | `setExperimentalFeatureEnabled` |
| 368 | 1 | type member | interface/type method signature | `setPointScaleFactor` |
| 369 | 1 | type member | interface/type method signature | `getErrata` |
| 370 | 1 | type member | interface/type method signature | `setErrata` |
| 371 | 1 | type member | interface/type method signature | `setUseWebDefaults` |
| 374 | 0 | declaration | function | `createConfig` |
| 379 | 2 | nested feature | method/function body | `free` |
| 380 | 2 | nested feature | method/function body | `isExperimentalFeatureEnabled` |
| 383 | 2 | nested feature | method/function body | `setExperimentalFeatureEnabled` |
| 384 | 2 | nested feature | method/function body | `setPointScaleFactor` |
| 387 | 2 | nested feature | method/function body | `getErrata` |
| 390 | 2 | nested feature | method/function body | `setErrata` |
| 393 | 2 | nested feature | method/function body | `setUseWebDefaults` |
| 403 | 0 | type/class | export class | `Node` |
| 498 | 1 | nested feature | method/function body | `constructor` |
| 520 | 1 | nested feature | method/function body | `insertChild` |
| 525 | 1 | nested feature | method/function body | `removeChild` |
| 533 | 1 | nested feature | method/function body | `getChild` |
| 536 | 1 | nested feature | method/function body | `getChildCount` |
| 539 | 1 | nested feature | method/function body | `getParent` |
| 545 | 1 | nested feature | method/function body | `free` |
| 553 | 1 | nested feature | method/function body | `freeRecursive` |
| 557 | 1 | nested feature | method/function body | `reset` |
| 577 | 1 | nested feature | method/function body | `markDirty` |
| 581 | 1 | nested feature | method/function body | `isDirty` |
| 584 | 1 | nested feature | method/function body | `hasNewLayout` |
| 587 | 1 | nested feature | method/function body | `markLayoutSeen` |
| 591 | 1 | nested feature | method/function body | `setMeasureFunc` |
| 595 | 1 | nested feature | method/function body | `unsetMeasureFunc` |
| 602 | 1 | nested feature | method/function body | `getComputedLeft` |
| 605 | 1 | nested feature | method/function body | `getComputedTop` |
| 608 | 1 | nested feature | method/function body | `getComputedWidth` |
| 611 | 1 | nested feature | method/function body | `getComputedHeight` |
| 614 | 1 | nested feature | method/function body | `getComputedRight` |
| 618 | 1 | nested feature | method/function body | `getComputedBottom` |
| 622 | 1 | nested feature | method/function body | `getComputedLayout` |
| 639 | 1 | nested feature | method/function body | `getComputedBorder` |
| 642 | 1 | nested feature | method/function body | `getComputedPadding` |
| 645 | 1 | nested feature | method/function body | `getComputedMargin` |
| 651 | 1 | nested feature | method/function body | `setWidth` |
| 655 | 1 | nested feature | method/function body | `setWidthPercent` |
| 659 | 1 | nested feature | method/function body | `setWidthAuto` |
| 663 | 1 | nested feature | method/function body | `setHeight` |
| 667 | 1 | nested feature | method/function body | `setHeightPercent` |
| 671 | 1 | nested feature | method/function body | `setHeightAuto` |
| 675 | 1 | nested feature | method/function body | `setMinWidth` |
| 679 | 1 | nested feature | method/function body | `setMinWidthPercent` |
| 683 | 1 | nested feature | method/function body | `setMinHeight` |
| 687 | 1 | nested feature | method/function body | `setMinHeightPercent` |
| 691 | 1 | nested feature | method/function body | `setMaxWidth` |
| 695 | 1 | nested feature | method/function body | `setMaxWidthPercent` |
| 699 | 1 | nested feature | method/function body | `setMaxHeight` |
| 703 | 1 | nested feature | method/function body | `setMaxHeightPercent` |
| 710 | 1 | nested feature | method/function body | `setFlexDirection` |
| 714 | 1 | nested feature | method/function body | `setFlexGrow` |
| 718 | 1 | nested feature | method/function body | `setFlexShrink` |
| 722 | 1 | nested feature | method/function body | `setFlex` |
| 739 | 1 | nested feature | method/function body | `setFlexBasis` |
| 743 | 1 | nested feature | method/function body | `setFlexBasisPercent` |
| 747 | 1 | nested feature | method/function body | `setFlexBasisAuto` |
| 751 | 1 | nested feature | method/function body | `setFlexWrap` |
| 758 | 1 | nested feature | method/function body | `setAlignItems` |
| 762 | 1 | nested feature | method/function body | `setAlignSelf` |
| 766 | 1 | nested feature | method/function body | `setAlignContent` |
| 770 | 1 | nested feature | method/function body | `setJustifyContent` |
| 777 | 1 | nested feature | method/function body | `setDisplay` |
| 781 | 1 | nested feature | method/function body | `getDisplay` |
| 784 | 1 | nested feature | method/function body | `setPositionType` |
| 788 | 1 | nested feature | method/function body | `setPosition` |
| 793 | 1 | nested feature | method/function body | `setPositionPercent` |
| 798 | 1 | nested feature | method/function body | `setPositionAuto` |
| 803 | 1 | nested feature | method/function body | `setOverflow` |
| 807 | 1 | nested feature | method/function body | `setDirection` |
| 811 | 1 | nested feature | method/function body | `setBoxSizing` |
| 817 | 1 | nested feature | method/function body | `setMargin` |
| 826 | 1 | nested feature | method/function body | `setMarginPercent` |
| 832 | 1 | nested feature | method/function body | `setMarginAuto` |
| 838 | 1 | nested feature | method/function body | `setPadding` |
| 843 | 1 | nested feature | method/function body | `setPaddingPercent` |
| 848 | 1 | nested feature | method/function body | `setBorder` |
| 853 | 1 | nested feature | method/function body | `setGap` |
| 857 | 1 | nested feature | method/function body | `setGapPercent` |
| 864 | 1 | nested feature | method/function body | `getFlexDirection` |
| 867 | 1 | nested feature | method/function body | `getJustifyContent` |
| 870 | 1 | nested feature | method/function body | `getAlignItems` |
| 873 | 1 | nested feature | method/function body | `getAlignSelf` |
| 876 | 1 | nested feature | method/function body | `getAlignContent` |
| 879 | 1 | nested feature | method/function body | `getFlexGrow` |
| 882 | 1 | nested feature | method/function body | `getFlexShrink` |
| 885 | 1 | nested feature | method/function body | `getFlexBasis` |
| 888 | 1 | nested feature | method/function body | `getFlexWrap` |
| 891 | 1 | nested feature | method/function body | `getWidth` |
| 894 | 1 | nested feature | method/function body | `getHeight` |
| 897 | 1 | nested feature | method/function body | `getOverflow` |
| 900 | 1 | nested feature | method/function body | `getPositionType` |
| 903 | 1 | nested feature | method/function body | `getDirection` |
| 909 | 1 | nested feature | method/function body | `copyStyle` |
| 910 | 1 | nested feature | method/function body | `setDirtiedFunc` |
| 911 | 1 | nested feature | method/function body | `unsetDirtiedFunc` |
| 912 | 1 | nested feature | method/function body | `setIsReferenceBaseline` |
| 916 | 1 | nested feature | method/function body | `isReferenceBaseline` |
| 919 | 1 | nested feature | method/function body | `setAspectRatio` |
| 920 | 1 | nested feature | method/function body | `getAspectRatio` |
| 923 | 1 | nested feature | method/function body | `setAlwaysFormsContainingBlock` |
| 966 | 0 | constant/internal value | constant | `DEFAULT_CONFIG` |
| 968 | 0 | constant/internal value | constant | `CACHE_SLOTS` |
| 969 | 0 | declaration | function | `cacheWrite` |
| 1022 | 0 | declaration | function | `commitCacheOutputs` |
| 1039 | 0 | constant/internal value | constant | `_generation` |
| 1040 | 0 | constant/internal value | constant | `_yogaNodesVisited` |
| 1041 | 0 | constant/internal value | constant | `_yogaMeasureCalls` |
| 1042 | 0 | constant/internal value | constant | `_yogaCacheHits` |
| 1043 | 0 | constant/internal value | constant | `_yogaLiveNodes` |
| 1044 | 0 | declaration | export function | `getYogaCounters` |
| 1058 | 0 | declaration | function | `layoutNode` |
| 1904 | 0 | declaration | function | `layoutAbsoluteChild` |
| 2023 | 0 | declaration | function | `justifyAbsolute` |
| 2039 | 0 | declaration | function | `alignAbsolute` |
| 2059 | 0 | declaration | function | `computeFlexBasis` |
| 2174 | 0 | declaration | function | `hasMeasureFuncInSubtree` |
| 2182 | 0 | declaration | function | `resolveFlexibleLengths` |
| 2284 | 0 | declaration | function | `isStretchAlign` |
| 2294 | 0 | declaration | function | `resolveChildAlign` |
| 2304 | 0 | declaration | function | `calculateBaseline` |
| 2325 | 0 | declaration | function | `isBaselineLayout` |
| 2334 | 0 | declaration | function | `childMarginForAxis` |
| 2345 | 0 | declaration | function | `resolveGap` |
| 2352 | 0 | declaration | function | `boundAxis` |
| 2374 | 2 | function-valued constant | function constant | `m` |
| 2380 | 2 | function-valued constant | function constant | `m` |
| 2386 | 0 | declaration | function | `zeroLayoutRecursive` |
| 2406 | 0 | declaration | function | `collectLayoutChildren` |
| 2435 | 0 | declaration | function | `roundLayout` |
| 2478 | 0 | declaration | function | `isWholeNumber` |
| 2483 | 0 | declaration | function | `roundValue` |
| 2511 | 0 | declaration | function | `parseDimension` |
| 2528 | 0 | declaration | function | `physicalEdge` |
| 2548 | 0 | type/type-alias | export type | `Yoga` |
| 2550 | 2 | type member | interface/type method signature | `create` |
| 2551 | 2 | type member | interface/type method signature | `destroy` |
| 2554 | 2 | type member | interface/type method signature | `create` |
| 2555 | 2 | type member | interface/type method signature | `createDefault` |
| 2556 | 2 | type member | interface/type method signature | `createWithConfig` |
| 2557 | 2 | type member | interface/type method signature | `destroy` |
| 2561 | 0 | constant/internal value | constant | `YOGA_INSTANCE` |
| 2564 | 2 | nested feature | method/function body | `destroy` |
| 2567 | 2 | nested feature | object function property | `create` |
| 2568 | 2 | nested feature | object function property | `createDefault` |
| 2569 | 2 | nested feature | object function property | `createWithConfig` |
| 2570 | 2 | nested feature | method/function body | `destroy` |
| 2574 | 0 | declaration | export function | `loadYoga` |
| 2578 | 0 | default export | export default | `default` |

### `query/config.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | export type | `QueryConfig` |
| 29 | 0 | declaration | export function | `buildQueryConfig` |

### `query/deps.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | type/type-alias | export type | `QueryDeps` |
| 30 | 1 | nested feature | object function property | `uuid` |
| 33 | 0 | declaration | export function | `productionDeps` |

### `query/stopHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 42 | 0 | constant/internal value | constant | `extractMemoriesModule` |
| 45 | 0 | constant/internal value | constant | `jobClassifierModule` |
| 60 | 0 | type/type-alias | type | `StopHookResult` |

### `query/tokenBudget.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `COMPLETION_THRESHOLD` |
| 4 | 0 | constant/internal value | constant | `DIMINISHING_THRESHOLD` |
| 6 | 0 | type/type-alias | export type | `BudgetTracker` |
| 13 | 0 | declaration | export function | `createBudgetTracker` |
| 22 | 0 | type/type-alias | type | `ContinueDecision` |
| 31 | 0 | type/type-alias | type | `StopDecision` |
| 43 | 0 | type/type-alias | export type | `TokenBudgetDecision` |
| 45 | 0 | declaration | export function | `checkTokenBudget` |

### `schemas/hooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | constant/internal value | constant | `IfConditionSchema` |
| 31 | 0 | declaration | function | `buildHookSchemas` |
| 176 | 0 | constant/exported value | export constant | `HookCommandSchema` |
| 194 | 0 | constant/exported value | export constant | `HookMatcherSchema` |
| 211 | 0 | constant/exported value | export constant | `HooksSchema` |
| 216 | 0 | type/type-alias | export type | `HookCommand` |
| 217 | 0 | type/type-alias | export type | `BashCommandHook` |
| 218 | 0 | type/type-alias | export type | `PromptHook` |
| 219 | 0 | type/type-alias | export type | `AgentHook` |
| 220 | 0 | type/type-alias | export type | `HttpHook` |
| 221 | 0 | type/type-alias | export type | `HookMatcher` |
| 222 | 0 | type/type-alias | export type | `HooksSettings` |

### `startup/agentMemorySnapshotUpdate.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `AgentDefinition` |
| 9 | 0 | declaration | export async function | `processPendingAgentMemorySnapshotUpdate` |

### `startup/antMiscCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `registerAntMiscCommands` |
| 8 | 2 | function-valued constant | function constant | `validateLogId` |

### `startup/antVersionCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `registerAntVersionCommands` |

### `startup/assistantViewerLaunch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | type | `LaunchReplRoot` |
| 16 | 0 | type/type-alias | type | `LaunchReplAppProps` |
| 17 | 0 | type/type-alias | type | `LaunchReplProps` |
| 18 | 0 | type/type-alias | type | `LaunchReplRenderAndRun` |
| 19 | 0 | type/type-alias | type | `ExitWithError` |
| 20 | 0 | type/type-alias | type | `ExitWithMessage` |
| 22 | 0 | declaration | export async function | `launchAssistantViewerSession` |
| 101 | 4 | nested feature | object function property | `beforeExit` |
| 134 | 1 | function-valued constant | function constant | `getAccessToken` |

### `startup/authCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `registerAuthCommands` |

### `startup/autoModeCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `registerAutoModeCommands` |

### `startup/bridgeCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `registerBridgeCommands` |

### `startup/channelFlags.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `ChannelEntry` |
| 9 | 0 | declaration | function | `parseChannelEntries` |
| 47 | 0 | declaration | function | `joinPluginIds` |
| 58 | 0 | declaration | export function | `prepareChannelFlags` |

### `startup/chicagoMcpSetup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export async function | `prepareChicagoMcpSetup` |

### `startup/claudeInChromeSetup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | type/type-alias | export type | `PreparedClaudeInChromeSetup` |
| 25 | 0 | declaration | export function | `prepareClaudeInChromeSetup` |
| 90 | 3 | nested feature | method/function body | `logForDebugging` |

### `startup/cliAgentMerge.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AgentDefinition` |
| 3 | 1 | type/type-alias | type | `AgentDefinitionsResult` |
| 10 | 0 | declaration | export function | `mergeCliAgents` |

### `startup/commandAgentJoin.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AgentDefinitionsResult` |
| 11 | 0 | type/type-alias | export type | `JoinedCommandsAndAgents` |
| 17 | 0 | declaration | export async function | `joinCommandsAndAgents` |

### `startup/commanderHelp.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | type | `CommanderOptionLike` |
| 11 | 0 | declaration | export function | `createSortedHelpConfig` |
| 15 | 1 | function-valued constant | function constant | `getOptionSortKey` |
| 22 | 2 | nested feature | object function property | `compareOptions` |

### `startup/conditionalRootOptions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `registerConditionalRootOptions` |

### `startup/continueConversationLaunch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | type | `LaunchRoot` |
| 9 | 0 | type/type-alias | type | `LaunchAppProps` |
| 10 | 0 | type/type-alias | type | `LaunchReplProps` |
| 11 | 0 | type/type-alias | type | `RenderAndRun` |
| 12 | 0 | type/type-alias | type | `ExitWithError` |
| 13 | 0 | type/type-alias | type | `ResumeContext` |
| 14 | 0 | type/type-alias | type | `MainThreadAgentDefinition` |
| 16 | 0 | declaration | export async function | `launchContinueConversation` |
| 38 | 1 | nested feature | object function property | `activateProactive` |
| 39 | 1 | nested feature | object function property | `activateBrief` |

### `startup/deferredPrefetches.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | declaration | function | `prefetchSystemContextIfSafe` |
| 54 | 0 | declaration | export function | `startDeferredPrefetches` |
| 65 | 1 | nested feature | method/function body | `isBareMode` |

### `startup/directConnectCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `registerDirectConnectCommands` |
| 73 | 3 | function-valued constant | async function constant | `shutdown` |

### `startup/directConnectLaunch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | type | `LaunchReplRoot` |
| 9 | 0 | type/type-alias | type | `LaunchReplAppProps` |
| 10 | 0 | type/type-alias | type | `LaunchReplProps` |
| 11 | 0 | type/type-alias | type | `LaunchReplRenderAndRun` |
| 12 | 0 | type/type-alias | type | `ExitWithError` |
| 14 | 0 | type/type-alias | export type | `PendingDirectConnectLaunch` |
| 20 | 0 | declaration | export async function | `launchDirectConnectInteractiveSession` |

### `startup/doctorCommand.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `registerDoctorCommand` |

### `startup/dynamicMcpConfigPreparation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | declaration | export async function | `prepareDynamicMcpConfig` |

### `startup/enterpriseMcpValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export function | `validateEnterpriseMcpConfigCompatibility` |

### `startup/fileResourceDownloads.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `FileDownloadPromise` |
| 9 | 0 | declaration | export function | `startFileResourceDownloads` |

### `startup/finalResumeDispatch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `ResumeDispatchOptions` |
| 5 | 0 | declaration | export async function | `launchFinalResumeDispatch` |
| 34 | 1 | nested feature | object function property | `activateProactive` |
| 35 | 1 | nested feature | object function property | `activateBrief` |
| 53 | 2 | nested feature | object function property | `activateProactive` |
| 54 | 2 | nested feature | object function property | `activateBrief` |

### `startup/forceLoginOrgValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export async function | `validateInteractiveForceLoginOrg` |

### `startup/freshSessionLaunch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | type | `LaunchRoot` |
| 7 | 0 | type/type-alias | type | `LaunchAppProps` |
| 8 | 0 | type/type-alias | type | `LaunchReplProps` |
| 9 | 0 | type/type-alias | type | `RenderAndRun` |
| 10 | 0 | type/type-alias | type | `FreshSessionMode` |
| 12 | 0 | declaration | export async function | `launchFreshSession` |
| 38 | 1 | nested feature | object function property | `activateProactive` |
| 39 | 1 | nested feature | object function property | `activateBrief` |

### `startup/freshSessionMessages.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `InitialMessage` |
| 9 | 0 | declaration | export function | `prepareFreshSessionInitialMessages` |

### `startup/gracefulShutdownGuard.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `shouldSkipAfterGracefulShutdown` |

### `startup/headlessCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `prepareHeadlessCommands` |

### `startup/headlessCommandStore.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `prepareHeadlessCommandStore` |

### `startup/headlessGlobalState.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `prepareHeadlessGlobalState` |

### `startup/headlessInitialState.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `prepareHeadlessInitialState` |

### `startup/headlessLaunchSequence.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export async function | `launchHeadlessAfterStore` |
| 71 | 2 | nested feature | object function property | `getAppState` |

### `startup/headlessMcpConnect.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | constant/internal value | constant | `CLAUDE_AI_MCP_TIMEOUT_MS` |
| 22 | 0 | declaration | export async function | `connectHeadlessMcpServers` |
| 31 | 1 | function-valued constant | function constant | `connectMcpBatch` |

### `startup/headlessPermissionChecks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `kickOffHeadlessPermissionChecks` |

### `startup/headlessPrintRuntime.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `HeadlessPrintRunner` |
| 9 | 0 | declaration | export async function | `prepareHeadlessPrintRuntime` |

### `startup/headlessRunInvocation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `startHeadlessRun` |

### `startup/headlessRunOptions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `HeadlessRunOptions` |
| 5 | 0 | declaration | export function | `prepareHeadlessRunOptions` |

### `startup/headlessSessionStartHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `HeadlessSessionStartHooksPromise` |
| 7 | 0 | declaration | export function | `startHeadlessSessionStartHooks` |

### `startup/inputOutputValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `validateInputOutputOptions` |

### `startup/installCommand.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `registerInstallCommand` |

### `startup/interactiveSessionStartHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `InteractiveSessionStartHooksPromise` |
| 7 | 0 | declaration | export function | `startInteractiveSessionStartHooks` |

### `startup/interactiveSettingsValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export async function | `showInteractiveSettingsValidationDialog` |
| 21 | 3 | nested feature | object function property | `onExit` |

### `startup/mainThreadAgentPromptModel.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `ModelName` |
| 8 | 0 | type/type-alias | export type | `PreparedMainThreadAgentPromptModel` |
| 13 | 0 | declaration | export function | `prepareMainThreadAgentPromptAndModel` |

### `startup/mainThreadAgentSelection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AgentDefinition` |
| 5 | 1 | type/type-alias | type | `AgentDefinitionsResult` |
| 12 | 0 | type/type-alias | export type | `MainThreadAgentSelection` |
| 18 | 0 | declaration | export function | `selectMainThreadAgent` |

### `startup/mcpCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `registerMcpCommands` |

### `startup/mcpConfigAssembly.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `AssembledMcpConfigs` |
| 14 | 0 | declaration | export async function | `assembleResolvedMcpConfigs` |
| 22 | 1 | nested feature | object function property | `getMcpConfigResolvedMs` |

### `startup/mcpConfigPromises.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | export type | `PreparedMcpConfigPromises` |
| 18 | 1 | nested feature | object function property | `getMcpConfigResolvedMs` |
| 21 | 0 | declaration | export function | `prepareMcpConfigPromises` |
| 64 | 1 | function-valued constant | function constant | `mcpConfigPromise` |
| 77 | 2 | nested feature | object function property | `getMcpConfigResolvedMs` |

### `startup/mcpResourcePrefetch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | type | `McpResourcePrefetchResult` |
| 7 | 0 | constant/internal value | constant | `EMPTY_MCP_PREFETCH_RESULT` |
| 13 | 0 | declaration | export function | `createMcpResourcePrefetchPromise` |

### `startup/migrations.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `CURRENT_MIGRATION_VERSION` |
| 20 | 0 | declaration | export function | `runMigrations` |
| 43 | 1 | nested feature | method/function body | `migrateChangelogFromConfig` |

### `startup/nonInteractiveForceLoginOrgValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export async function | `validateNonInteractiveForceLoginOrg` |

### `startup/nonInteractivePrefetch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `startNonInteractivePrefetches` |

### `startup/permissionModePreparation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `PreparedPermissionMode` |
| 14 | 0 | declaration | export function | `preparePermissionMode` |

### `startup/pluginCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export function | `registerPluginCommands` |
| 10 | 1 | function-valued constant | function constant | `coworkOption` |

### `startup/pluginStartupBookkeeping.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export async function | `runPluginStartupBookkeeping` |

### `startup/postOnboardingAuthRefresh.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `processPostOnboardingAuthRefresh` |

### `startup/promptOptions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `PreparedPromptOptions` |
| 11 | 0 | declaration | export function | `preparePromptOptions` |

### `startup/promptToolLoading.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `GetInputPrompt` |
| 12 | 0 | type/type-alias | export type | `PreparedPromptAndTools` |
| 17 | 0 | declaration | export async function | `preparePromptAndTools` |
| 30 | 1 | nested feature | object function property | `maybeActivateProactive` |

### `startup/remoteSessionLaunch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 21 | 0 | type/type-alias | type | `LaunchReplRoot` |
| 22 | 0 | type/type-alias | type | `LaunchReplAppProps` |
| 23 | 0 | type/type-alias | type | `LaunchReplProps` |
| 24 | 0 | type/type-alias | type | `LaunchReplRenderAndRun` |
| 25 | 0 | type/type-alias | type | `ExitWithError` |
| 27 | 0 | declaration | export async function | `launchRemoteSession` |
| 136 | 1 | function-valued constant | function constant | `getAccessTokenForRemote` |

### `startup/replayUserMessages.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `prepareEffectiveReplayUserMessages` |

### `startup/resumeFileDownloads.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `ExitWithError` |
| 9 | 0 | declaration | export async function | `waitForResumeFileDownloads` |

### `startup/resumeInputPreparation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export async function | `prepareResumeInputs` |

### `startup/resumeLaunchDispatch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `LaunchRoot` |
| 8 | 0 | type/type-alias | type | `LaunchAppProps` |
| 9 | 0 | type/type-alias | type | `LaunchReplProps` |
| 10 | 0 | type/type-alias | type | `LaunchResumeChooserProps` |
| 11 | 0 | type/type-alias | type | `RenderAndRun` |
| 13 | 0 | type/type-alias | type | `ResumeLaunchData` |
| 15 | 0 | declaration | export function | `prepareResumeLaunchData` |
| 39 | 0 | declaration | export async function | `launchResumeDataOrChooser` |
| 64 | 1 | nested feature | object function property | `activateProactive` |
| 65 | 1 | nested feature | object function property | `activateBrief` |

### `startup/resumeSourceLoading.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 14 | 1 | type/type-alias | type | `ProcessedResume` |
| 18 | 0 | type/type-alias | type | `ExitWithError` |
| 19 | 0 | type/type-alias | type | `ResumeContext` |
| 21 | 0 | declaration | export async function | `loadOrdinaryResumeSources` |

### `startup/rootActionPreflight.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `prepareRootActionPrompt` |

### `startup/rootOptions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `registerRootOptions` |

### `startup/sdkSendUserMessageOptIn.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `prepareSdkSendUserMessageOptIn` |

### `startup/sessionIdValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `validateSessionIdOption` |

### `startup/settingsFlags.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | function | `loadSettingsFromFlag` |
| 68 | 0 | declaration | function | `loadSettingSourcesFromFlag` |
| 86 | 0 | declaration | export function | `eagerLoadSettings` |

### `startup/setupBootstrap.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `AgentDefinitionsResult` |
| 16 | 0 | type/type-alias | export type | `PreparedSetupBootstrap` |
| 22 | 0 | declaration | export async function | `prepareSetupBootstrap` |

### `startup/startupBackgroundPrefetches.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `startStartupBackgroundPrefetches` |

### `startup/structuredOutput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 12 | 0 | type/type-alias | export type | `PreparedStructuredOutput` |
| 17 | 0 | declaration | export function | `prepareStructuredOutput` |

### `startup/teammateCustomAgentPrompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `TeammateCustomAgentPromptOptions` |
| 13 | 0 | declaration | export function | `appendTeammateCustomAgentPrompt` |

### `startup/teammatePrompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `TeammatePromptOptions` |
| 9 | 0 | declaration | export function | `appendTeammatePromptAddendum` |

### `startup/telemetry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 32 | 0 | declaration | export function | `logManagedSettings` |
| 53 | 0 | declaration | export function | `logSessionTelemetry` |
| 66 | 0 | declaration | function | `getCertEnvVarTelemetry` |
| 83 | 0 | declaration | export async function | `logStartupTelemetry` |

### `startup/teleportResume.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 30 | 0 | declaration | export async function | `resumeTeleportSession` |

### `startup/thinkingRuntime.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `ThinkingConfig` |
| 6 | 0 | declaration | export function | `prepareThinkingRuntime` |

### `startup/toolPermissionContextPreparation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `DangerousPermissionInfo` |
| 13 | 0 | type/type-alias | export type | `PreparedToolPermissionContext` |
| 18 | 0 | declaration | export async function | `prepareToolPermissionContext` |

### `startup/updateCommand.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `registerUpdateCommand` |

### `startup/utilityCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `registerUtilityCommands` |

### `types/command.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/type-alias | export type | `LocalCommandResult` |
| 25 | 0 | type/type-alias | export type | `PromptCommand` |
| 62 | 0 | type/type-alias | export type | `LocalCommandCall` |
| 70 | 0 | type/type-alias | export type | `LocalCommandModule` |
| 74 | 0 | type/type-alias | type | `LocalCommand` |
| 77 | 1 | nested feature | object function property | `load` |
| 80 | 0 | type/type-alias | export type | `LocalJSXCommandContext` |
| 82 | 1 | nested feature | object function property | `setMessages` |
| 88 | 1 | nested feature | object function property | `onChangeAPIKey` |
| 100 | 0 | type/type-alias | export type | `ResumeEntrypoint` |
| 107 | 0 | type/type-alias | export type | `CommandResultDisplay` |
| 117 | 0 | type/type-alias | export type | `LocalJSXCommandOnDone` |
| 131 | 0 | type/type-alias | export type | `LocalJSXCommandCall` |
| 140 | 0 | type/type-alias | export type | `LocalJSXCommandModule` |
| 144 | 0 | type/type-alias | type | `LocalJSXCommand` |
| 151 | 1 | nested feature | object function property | `load` |
| 169 | 0 | type/type-alias | export type | `CommandAvailability` |
| 175 | 0 | type/type-alias | export type | `CommandBase` |
| 205 | 0 | type/type-alias | export type | `Command` |
| 209 | 0 | declaration | export function | `getCommandName` |
| 214 | 0 | declaration | export function | `isCommandEnabled` |

### `types/generated/events_mono/claude_code/v1/claude_code_internal_event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/interface | export interface | `GitHubActionsMetadata` |
| 22 | 0 | type/interface | export interface | `EnvironmentMetadata` |
| 68 | 0 | type/interface | export interface | `SlackContext` |
| 80 | 0 | type/interface | export interface | `ClaudeCodeInternalEvent` |
| 132 | 0 | declaration | function | `createBaseGitHubActionsMetadata` |
| 136 | 0 | constant/exported value | export constant | `GitHubActionsMetadata` |
| 137 | 1 | nested feature | method/function body | `fromJSON` |
| 151 | 1 | nested feature | method/function body | `toJSON` |
| 181 | 0 | declaration | function | `createBaseEnvironmentMetadata` |
| 221 | 0 | constant/exported value | export constant | `EnvironmentMetadata` |
| 222 | 1 | nested feature | method/function body | `fromJSON` |
| 326 | 1 | nested feature | method/function body | `toJSON` |
| 493 | 0 | declaration | function | `createBaseSlackContext` |
| 502 | 0 | constant/exported value | export constant | `SlackContext` |
| 503 | 1 | nested feature | method/function body | `fromJSON` |
| 518 | 1 | nested feature | method/function body | `toJSON` |
| 552 | 0 | declaration | function | `createBaseClaudeCodeInternalEvent` |
| 586 | 0 | constant/exported value | export constant | `ClaudeCodeInternalEvent` |
| 587 | 1 | nested feature | method/function body | `fromJSON` |
| 671 | 1 | nested feature | method/function body | `toJSON` |
| 814 | 0 | type/type-alias | type | `Builtin` |
| 823 | 0 | type/type-alias | type | `DeepPartial` |
| 833 | 0 | type/type-alias | type | `KeysOfUnion` |
| 834 | 0 | type/type-alias | type | `Exact` |
| 840 | 0 | declaration | function | `fromTimestamp` |
| 841 | 1 | function-valued constant | function constant | `millis` |
| 846 | 0 | declaration | function | `fromJsonTimestamp` |
| 856 | 0 | declaration | function | `isSet` |
| 860 | 0 | type/interface | interface | `MessageFns` |
| 861 | 1 | type member | interface/type method signature | `fromJSON` |
| 862 | 1 | type member | interface/type method signature | `toJSON` |

### `types/generated/events_mono/common/v1/auth.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/interface | export interface | `PublicApiAuth` |
| 16 | 0 | declaration | function | `createBasePublicApiAuth` |
| 20 | 0 | constant/exported value | export constant | `PublicApiAuth` |
| 21 | 1 | nested feature | method/function body | `fromJSON` |
| 35 | 1 | nested feature | method/function body | `toJSON` |
| 65 | 0 | type/type-alias | type | `Builtin` |
| 74 | 0 | type/type-alias | type | `DeepPartial` |
| 84 | 0 | type/type-alias | type | `KeysOfUnion` |
| 85 | 0 | type/type-alias | type | `Exact` |
| 91 | 0 | declaration | function | `isSet` |
| 95 | 0 | type/interface | interface | `MessageFns` |
| 96 | 1 | type member | interface/type method signature | `fromJSON` |
| 97 | 1 | type member | interface/type method signature | `toJSON` |

### `types/generated/events_mono/growthbook/v1/growthbook_experiment_event.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/interface | export interface | `GrowthbookExperimentEvent` |
| 43 | 0 | declaration | function | `createBaseGrowthbookExperimentEvent` |
| 60 | 0 | constant/exported value | export constant | `GrowthbookExperimentEvent` |
| 62 | 1 | nested feature | method/function body | `fromJSON` |
| 103 | 1 | nested feature | method/function body | `toJSON` |
| 172 | 0 | type/type-alias | type | `Builtin` |
| 181 | 0 | type/type-alias | type | `DeepPartial` |
| 191 | 0 | type/type-alias | type | `KeysOfUnion` |
| 192 | 0 | type/type-alias | type | `Exact` |
| 198 | 0 | declaration | function | `fromTimestamp` |
| 199 | 1 | function-valued constant | function constant | `millis` |
| 204 | 0 | declaration | function | `fromJsonTimestamp` |
| 214 | 0 | declaration | function | `isSet` |
| 218 | 0 | type/interface | interface | `MessageFns` |
| 219 | 1 | type member | interface/type method signature | `fromJSON` |
| 220 | 1 | type member | interface/type method signature | `toJSON` |

### `types/generated/google/protobuf/timestamp.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 100 | 0 | type/interface | export interface | `Timestamp` |
| 116 | 0 | declaration | function | `createBaseTimestamp` |
| 120 | 0 | constant/exported value | export constant | `Timestamp` |
| 121 | 1 | nested feature | method/function body | `fromJSON` |
| 128 | 1 | nested feature | method/function body | `toJSON` |
| 152 | 0 | type/type-alias | type | `Builtin` |
| 161 | 0 | type/type-alias | type | `DeepPartial` |
| 171 | 0 | type/type-alias | type | `KeysOfUnion` |
| 172 | 0 | type/type-alias | type | `Exact` |
| 178 | 0 | declaration | function | `isSet` |
| 182 | 0 | type/interface | interface | `MessageFns` |
| 183 | 1 | type member | interface/type method signature | `fromJSON` |
| 184 | 1 | type member | interface/type method signature | `toJSON` |

### `types/hooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `HookEvent` |
| 7 | 1 | type/type-alias | type | `HookInput` |
| 8 | 1 | type/type-alias | type | `PermissionUpdate` |
| 22 | 0 | declaration | export function | `isHookEvent` |
| 28 | 0 | constant/exported value | export constant | `promptRequestSchema` |
| 42 | 0 | type/type-alias | export type | `PromptRequest` |
| 44 | 0 | type/type-alias | export type | `PromptResponse` |
| 50 | 0 | constant/exported value | export constant | `syncHookResponseSchema` |
| 169 | 0 | constant/exported value | export constant | `hookJSONOutputSchema` |
| 179 | 0 | type/type-alias | type | `SchemaHookJSONOutput` |
| 182 | 0 | declaration | export function | `isSyncHookJSONOutput` |
| 189 | 0 | declaration | export function | `isAsyncHookJSONOutput` |
| 197 | 0 | type/type-alias | type | `Assert` |
| 198 | 0 | type/type-alias | type | `_assertSDKTypesMatch` |
| 203 | 0 | type/type-alias | export type | `HookCallbackContext` |
| 204 | 1 | nested feature | object function property | `getAppState` |
| 206 | 1 | nested feature | object function property | `updater` |
| 211 | 0 | type/type-alias | export type | `HookCallback` |
| 228 | 0 | type/type-alias | export type | `HookCallbackMatcher` |
| 234 | 0 | type/type-alias | export type | `HookProgress` |
| 243 | 0 | type/type-alias | export type | `HookBlockingError` |
| 248 | 0 | type/type-alias | export type | `PermissionRequestResult` |
| 260 | 0 | type/type-alias | export type | `HookResult` |
| 277 | 0 | type/type-alias | export type | `AggregatedHookResult` |

### `types/ids.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `SessionId` |
| 17 | 0 | type/type-alias | export type | `AgentId` |
| 23 | 0 | declaration | export function | `asSessionId` |
| 31 | 0 | declaration | export function | `asAgentId` |
| 35 | 0 | constant/internal value | constant | `AGENT_ID_PATTERN` |
| 42 | 0 | declaration | export function | `toAgentId` |

### `types/logs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `SerializedMessage` |
| 19 | 0 | type/type-alias | export type | `LogOption` |
| 55 | 0 | type/type-alias | export type | `SummaryMessage` |
| 61 | 0 | type/type-alias | export type | `CustomTitleMessage` |
| 75 | 0 | type/type-alias | export type | `AiTitleMessage` |
| 81 | 0 | type/type-alias | export type | `LastPromptMessage` |
| 93 | 0 | type/type-alias | export type | `TaskSummaryMessage` |
| 100 | 0 | type/type-alias | export type | `TagMessage` |
| 106 | 0 | type/type-alias | export type | `AgentNameMessage` |
| 112 | 0 | type/type-alias | export type | `AgentColorMessage` |
| 118 | 0 | type/type-alias | export type | `AgentSettingMessage` |
| 128 | 0 | type/type-alias | export type | `PRLinkMessage` |
| 137 | 0 | type/type-alias | export type | `ModeEntry` |
| 149 | 0 | type/type-alias | export type | `PersistedWorktreeSession` |
| 167 | 0 | type/type-alias | export type | `WorktreeStateEntry` |
| 181 | 0 | type/type-alias | export type | `ContentReplacementEntry` |
| 188 | 0 | type/type-alias | export type | `FileHistorySnapshotMessage` |
| 198 | 0 | type/type-alias | export type | `FileAttributionState` |
| 208 | 0 | type/type-alias | export type | `AttributionSnapshotMessage` |
| 221 | 0 | type/type-alias | export type | `TranscriptMessage` |
| 233 | 0 | type/type-alias | export type | `SpeculationAcceptMessage` |
| 255 | 0 | type/type-alias | export type | `ContextCollapseCommitEntry` |
| 282 | 0 | type/type-alias | export type | `ContextCollapseSnapshotEntry` |
| 297 | 0 | type/type-alias | export type | `Entry` |
| 319 | 0 | declaration | export function | `sortLogs` |

### `types/permissions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/exported value | export constant | `EXTERNAL_PERMISSION_MODES` |
| 24 | 0 | type/type-alias | export type | `ExternalPermissionMode` |
| 28 | 0 | type/type-alias | export type | `InternalPermissionMode` |
| 29 | 0 | type/type-alias | export type | `PermissionMode` |
| 33 | 0 | constant/exported value | export constant | `INTERNAL_PERMISSION_MODES` |
| 38 | 0 | constant/exported value | export constant | `PERMISSION_MODES` |
| 44 | 0 | type/type-alias | export type | `PermissionBehavior` |
| 54 | 0 | type/type-alias | export type | `PermissionRuleSource` |
| 67 | 0 | type/type-alias | export type | `PermissionRuleValue` |
| 75 | 0 | type/type-alias | export type | `PermissionRule` |
| 88 | 0 | type/type-alias | export type | `PermissionUpdateDestination` |
| 98 | 0 | type/type-alias | export type | `PermissionUpdate` |
| 138 | 0 | type/type-alias | export type | `WorkingDirectorySource` |
| 143 | 0 | type/type-alias | export type | `AdditionalWorkingDirectory` |
| 157 | 0 | type/type-alias | export type | `PermissionCommandMetadata` |
| 167 | 0 | type/type-alias | export type | `PermissionMetadata` |
| 174 | 0 | type/type-alias | export type | `PermissionAllowDecision` |
| 190 | 0 | type/type-alias | export type | `PendingClassifierCheck` |
| 199 | 0 | type/type-alias | export type | `PermissionAskDecision` |
| 231 | 0 | type/type-alias | export type | `PermissionDenyDecision` |
| 241 | 0 | type/type-alias | export type | `PermissionDecision` |
| 251 | 0 | type/type-alias | export type | `PermissionResult` |
| 271 | 0 | type/type-alias | export type | `PermissionDecisionReason` |
| 330 | 0 | type/type-alias | export type | `ClassifierResult` |
| 337 | 0 | type/type-alias | export type | `ClassifierBehavior` |
| 339 | 0 | type/type-alias | export type | `ClassifierUsage` |
| 346 | 0 | type/type-alias | export type | `YoloClassifierResult` |
| 403 | 0 | type/type-alias | export type | `RiskLevel` |
| 405 | 0 | type/type-alias | export type | `PermissionExplanation` |
| 419 | 0 | type/type-alias | export type | `ToolPermissionRulesBySource` |
| 427 | 0 | type/type-alias | export type | `ToolPermissionContext` |

### `types/plugin.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | re-export | type re-export | `PluginAuthor` |
| 18 | 0 | type/type-alias | export type | `BuiltinPluginDefinition` |
| 37 | 0 | type/type-alias | export type | `PluginRepository` |
| 44 | 0 | type/type-alias | export type | `PluginConfig` |
| 48 | 0 | type/type-alias | export type | `LoadedPlugin` |
| 72 | 0 | type/type-alias | export type | `PluginComponent` |
| 101 | 0 | type/type-alias | export type | `PluginError` |
| 285 | 0 | type/type-alias | export type | `PluginLoadResult` |
| 295 | 0 | declaration | export function | `getPluginErrorMessage` |

### `types/textInputTypes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | export type | `InlineGhostText` |
| 27 | 0 | type/type-alias | export type | `BaseTextInputProps` |
| 162 | 1 | nested feature | object function property | `onChangeCursorOffset` |
| 207 | 0 | type/type-alias | export type | `VimTextInputProps` |
| 222 | 0 | type/type-alias | export type | `VimMode` |
| 227 | 0 | type/type-alias | export type | `BaseInputState` |
| 228 | 1 | nested feature | object function property | `onInput` |
| 231 | 1 | nested feature | object function property | `setOffset` |
| 252 | 0 | type/type-alias | export type | `TextInputState` |
| 257 | 0 | type/type-alias | export type | `VimInputState` |
| 259 | 1 | nested feature | object function property | `setMode` |
| 265 | 0 | type/type-alias | export type | `PromptInputMode` |
| 271 | 0 | type/type-alias | export type | `EditablePromptInputMode` |
| 294 | 0 | type/type-alias | export type | `QueuePriority` |
| 299 | 0 | type/type-alias | export type | `QueuedCommand` |
| 367 | 0 | declaration | export function | `isValidImagePaste` |
| 372 | 0 | declaration | export function | `getImagePasteIds` |
| 384 | 0 | type/type-alias | export type | `OrphanedPermission` |

### `upstreamproxy/relay.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 31 | 0 | type/type-alias | type | `WSCtor` |
| 37 | 0 | type/type-alias | type | `WebSocketLike` |
| 51 | 0 | constant/internal value | constant | `MAX_CHUNK_BYTES` |
| 54 | 0 | constant/internal value | constant | `PING_INTERVAL_MS` |
| 66 | 0 | declaration | export function | `encodeChunk` |
| 87 | 0 | declaration | export function | `decodeChunk` |
| 105 | 0 | type/type-alias | export type | `UpstreamProxyRelay` |
| 107 | 1 | nested feature | object function property | `stop` |
| 110 | 0 | type/type-alias | type | `ConnState` |
| 135 | 0 | type/type-alias | type | `ClientSocket` |
| 136 | 1 | nested feature | object function property | `write` |
| 137 | 1 | nested feature | object function property | `end` |
| 140 | 0 | declaration | function | `newConnState` |
| 155 | 0 | declaration | export async function | `startUpstreamProxyRelay` |
| 176 | 0 | declaration | function | `startBunRelay` |
| 186 | 1 | type/type-alias | type | `BunState` |
| 193 | 3 | nested feature | method/function body | `open` |
| 196 | 3 | nested feature | method/function body | `data` |
| 199 | 5 | nested feature | object function property | `write` |
| 211 | 5 | nested feature | object function property | `end` |
| 215 | 3 | nested feature | method/function body | `drain` |
| 227 | 3 | nested feature | method/function body | `close` |
| 230 | 3 | nested feature | method/function body | `error` |
| 239 | 2 | nested feature | object function property | `stop` |
| 245 | 0 | declaration | export async function | `startNodeRelay` |
| 260 | 3 | nested feature | object function property | `write` |
| 263 | 3 | nested feature | object function property | `end` |
| 285 | 4 | nested feature | object function property | `stop` |
| 295 | 0 | declaration | function | `handleData` |
| 344 | 0 | declaration | function | `openTunnel` |
| 430 | 0 | declaration | function | `sendKeepalive` |
| 436 | 0 | declaration | function | `forwardToWs` |
| 444 | 0 | declaration | function | `cleanupConn` |

### `upstreamproxy/upstreamproxy.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 31 | 0 | constant/exported value | export constant | `SESSION_TOKEN_PATH` |
| 32 | 0 | constant/internal value | constant | `SYSTEM_CA_BUNDLE` |
| 37 | 0 | constant/internal value | constant | `NO_PROXY_LIST` |
| 65 | 0 | type/type-alias | type | `UpstreamProxyState` |
| 71 | 0 | constant/internal value | constant | `state` |
| 79 | 0 | declaration | export async function | `initUpstreamProxy` |
| 160 | 0 | declaration | export function | `getUpstreamProxyEnv` |
| 202 | 0 | declaration | export function | `resetUpstreamProxyForTests` |
| 206 | 0 | declaration | async function | `readToken` |
| 225 | 0 | declaration | function | `setNonDumpable` |
| 254 | 0 | declaration | async function | `downloadCaBundle` |

### `vim/motions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `resolveMotion` |
| 30 | 0 | declaration | function | `applySingleMotion` |
| 72 | 0 | declaration | export function | `isInclusiveMotion` |
| 80 | 0 | declaration | export function | `isLinewiseMotion` |

### `vim/operators.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | type/type-alias | export type | `OperatorContext` |
| 29 | 1 | nested feature | object function property | `setText` |
| 30 | 1 | nested feature | object function property | `setOffset` |
| 31 | 1 | nested feature | object function property | `enterInsert` |
| 32 | 1 | nested feature | object function property | `getRegister` |
| 33 | 1 | nested feature | object function property | `setRegister` |
| 34 | 1 | nested feature | object function property | `getLastFind` |
| 35 | 1 | nested feature | object function property | `setLastFind` |
| 36 | 1 | nested feature | object function property | `recordChange` |
| 42 | 0 | declaration | export function | `executeOperatorMotion` |
| 59 | 0 | declaration | export function | `executeOperatorFind` |
| 80 | 0 | declaration | export function | `executeOperatorTextObj` |
| 102 | 0 | declaration | export function | `executeLineOp` |
| 171 | 0 | declaration | export function | `executeX` |
| 199 | 0 | declaration | export function | `executeReplace` |
| 222 | 0 | declaration | export function | `executeToggleCase` |
| 258 | 0 | declaration | export function | `executeJoin` |
| 270 | 2 | function-valued constant | function constant | `nextLine` |
| 294 | 0 | declaration | export function | `executePaste` |
| 348 | 0 | declaration | export function | `executeIndent` |
| 387 | 1 | function-valued constant | function constant | `firstNonBlank` |
| 397 | 0 | declaration | export function | `executeOpenLine` |
| 425 | 0 | declaration | function | `getLineStartOffset` |
| 429 | 0 | declaration | function | `getOperatorRange` |
| 482 | 0 | declaration | function | `getOperatorRangeForFind` |
| 493 | 0 | declaration | function | `applyOperator` |
| 524 | 0 | declaration | export function | `executeOperatorG` |
| 541 | 0 | declaration | export function | `executeOperatorGg` |

### `vim/textObjects.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | export type | `TextObjectRange` |
| 19 | 0 | constant/internal value | constant | `PAIRS` |
| 38 | 0 | declaration | export function | `findTextObject` |
| 60 | 0 | declaration | function | `findWordObject` |
| 84 | 1 | function-valued constant | function constant | `graphemeAt` |
| 85 | 1 | function-valued constant | function constant | `offsetAt` |
| 87 | 1 | function-valued constant | function constant | `isWs` |
| 88 | 1 | function-valued constant | function constant | `isWord` |
| 89 | 1 | function-valued constant | function constant | `isPunct` |
| 118 | 0 | declaration | function | `findQuoteObject` |
| 149 | 0 | declaration | function | `findBracketObject` |

### `vim/transitions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 1 | type/type-alias | type | `OperatorContext` |
| 26 | 1 | type/type-alias | type | `CommandState` |
| 28 | 1 | type/type-alias | type | `FindType` |
| 33 | 1 | type/type-alias | type | `Operator` |
| 37 | 1 | type/type-alias | type | `TextObjScope` |
| 43 | 0 | type/type-alias | export type | `TransitionContext` |
| 51 | 0 | type/type-alias | export type | `TransitionResult` |
| 59 | 0 | declaration | export function | `transition` |
| 98 | 0 | declaration | function | `handleNormalInput` |
| 109 | 3 | nested feature | object function property | `execute` |
| 148 | 3 | nested feature | object function property | `execute` |
| 173 | 3 | nested feature | object function property | `execute` |
| 179 | 3 | nested feature | object function property | `execute` |
| 189 | 3 | nested feature | object function property | `execute` |
| 206 | 0 | declaration | function | `handleOperatorInput` |
| 248 | 0 | declaration | function | `fromIdle` |
| 255 | 3 | nested feature | object function property | `execute` |
| 265 | 0 | declaration | function | `fromCount` |
| 283 | 0 | declaration | function | `fromOperator` |
| 310 | 0 | declaration | function | `fromOperatorCount` |
| 334 | 0 | declaration | function | `fromOperatorFind` |
| 345 | 2 | nested feature | object function property | `execute` |
| 350 | 0 | declaration | function | `fromOperatorTextObj` |
| 362 | 3 | nested feature | object function property | `execute` |
| 369 | 0 | declaration | function | `fromFind` |
| 375 | 2 | nested feature | object function property | `execute` |
| 385 | 0 | declaration | function | `fromG` |
| 392 | 3 | nested feature | object function property | `execute` |
| 402 | 4 | nested feature | object function property | `execute` |
| 414 | 3 | nested feature | object function property | `execute` |
| 420 | 0 | declaration | function | `fromOperatorG` |
| 427 | 3 | nested feature | object function property | `execute` |
| 438 | 0 | declaration | function | `fromReplace` |
| 450 | 0 | declaration | function | `fromIndent` |
| 465 | 0 | declaration | function | `executeRepeatFind` |

### `vim/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | type/type-alias | export type | `Operator` |
| 35 | 0 | type/type-alias | export type | `FindType` |
| 37 | 0 | type/type-alias | export type | `TextObjScope` |
| 49 | 0 | type/type-alias | export type | `VimState` |
| 59 | 0 | type/type-alias | export type | `CommandState` |
| 81 | 0 | type/type-alias | export type | `PersistentState` |
| 92 | 0 | type/type-alias | export type | `RecordedChange` |
| 125 | 0 | constant/exported value | export constant | `OPERATORS` |
| 131 | 0 | declaration | export function | `isOperatorKey` |
| 135 | 0 | constant/exported value | export constant | `SIMPLE_MOTIONS` |
| 151 | 0 | constant/exported value | export constant | `FIND_KEYS` |
| 153 | 0 | constant/exported value | export constant | `TEXT_OBJ_SCOPES` |
| 158 | 0 | declaration | export function | `isTextObjScopeKey` |
| 164 | 0 | constant/exported value | export constant | `TEXT_OBJ_TYPES` |
| 182 | 0 | constant/exported value | export constant | `MAX_VIM_COUNT` |
| 188 | 0 | declaration | export function | `createInitialVimState` |
| 192 | 0 | declaration | export function | `createInitialPersistentState` |

### `voice/voiceModeEnabled.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export function | `isVoiceGrowthBookEnabled` |
| 32 | 0 | declaration | export function | `hasVoiceAuth` |
| 52 | 0 | declaration | export function | `isVoiceModeEnabled` |


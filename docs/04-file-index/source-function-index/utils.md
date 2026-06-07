# Source Function Index: utils

## Purpose
List top-level declarations and line numbers for files in the `utils` group.

## Source Facts
- Files in this group: 564.
- Files with detected declarations: 562.
- Detected declarations: 4911.

## Files

### `utils/abortController.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `createAbortController` |
| 30 | function | `propagateAbort` |
| 44 | function | `removeAbortHandler` |
| 68 | export function | `createChildAbortController` |

### `utils/activityManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `ActivityManagerOptions` |
| 13 | export class | `ActivityManager` |
| 164 | export constant | `activityManager` |

### `utils/advisor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `AdvisorServerToolUseBlock` |
| 16 | export type | `AdvisorToolResultBlock` |
| 34 | export type | `AdvisorBlock` |
| 36 | export function | `isAdvisorBlock` |
| 46 | type | `AdvisorConfig` |
| 53 | function | `getAdvisorConfig` |
| 60 | export function | `isAdvisorEnabled` |
| 71 | export function | `canUserConfigureAdvisor` |
| 75 | export function | `getExperimentAdvisorModels` |
| 89 | export function | `modelSupportsAdvisor` |
| 99 | export function | `isValidAdvisorModel` |
| 108 | export function | `getInitialAdvisorSetting` |
| 115 | export function | `getAdvisorUsage` |
| 130 | export constant | `ADVISOR_TOOL_INSTRUCTIONS` |

### `utils/agentContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export type | `SubagentContext` |
| 60 | export type | `TeammateAgentContext` |
| 91 | export type | `AgentContext` |
| 100 | export function | `getAgentContext` |
| 108 | export function | `runWithAgentContext` |
| 115 | export function | `isSubagentContext` |
| 124 | export function | `isTeammateAgentContext` |
| 141 | export function | `getSubagentLogName` |
| 163 | export function | `consumeInvokingRequestId` |

### `utils/agenticSessionSearch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 50 | type | `AgenticSearchResult` |
| 57 | function | `extractMessageText` |
| 86 | function | `extractTranscript` |
| 113 | function | `logContainsQuery` |
| 146 | export async function | `agenticSessionSearch` |

### `utils/agentId.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export function | `formatAgentId` |
| 46 | export function | `parseAgentId` |
| 62 | export function | `generateRequestId` |
| 74 | export function | `parseRequestId` |

### `utils/agentSwarmsEnabled.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | function | `isAgentTeamsFlagSet` |
| 24 | export function | `isAgentSwarmsEnabled` |

### `utils/analyzeContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 75 | export constant | `TOOL_TOKEN_COUNT_OVERHEAD` |
| 77 | async function | `countTokensWithFallback` |
| 111 | interface | `ContextCategory` |
| 119 | interface | `GridSquare` |
| 128 | interface | `MemoryFile` |
| 134 | interface | `McpTool` |
| 141 | export interface | `DeferredBuiltinTool` |
| 147 | export interface | `SystemToolDetail` |
| 152 | export interface | `SystemPromptSectionDetail` |
| 157 | interface | `Agent` |
| 163 | interface | `SlashCommandInfo` |
| 170 | interface | `SkillFrontmatter` |
| 179 | interface | `SkillInfo` |
| 190 | export interface | `ContextData` |
| 234 | export async function | `countToolDefinitionTokens` |
| 261 | function | `extractSectionName` |
| 272 | async function | `countSystemTokens` |
| 320 | async function | `countMemoryFileTokens` |
| 363 | async function | `countBuiltInToolTokens` |
| 517 | function | `findSkillTool` |
| 521 | async function | `countSlashCommandTokens` |
| 554 | async function | `countSkillTokens` |
| 616 | export async function | `countMcpToolTokens` |
| 732 | async function | `countCustomAgentTokens` |
| 770 | type | `MessageBreakdown` |
| 782 | function | `processAssistantMessage` |
| 805 | function | `processUserMessage` |
| 839 | function | `processAttachment` |
| 853 | async function | `approximateMessageTokens` |
| 918 | export async function | `analyzeContextUsage` |

### `utils/ansiToPng.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 46 | function | `makeFallbackGlyph` |
| 60 | function | `decodeFont` |
| 74 | export type | `AnsiToPngOptions` |
| 91 | export function | `ansiToPng` |
| 156 | function | `lineWidthCells` |
| 162 | function | `fillBackground` |
| 181 | function | `blitShade` |
| 213 | function | `blitGlyph` |
| 246 | function | `roundCorners` |
| 272 | function | `makeCrcTable` |
| 284 | function | `crc32` |
| 292 | function | `chunk` |
| 307 | function | `encodePng` |

### `utils/ansiToSvg.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `AnsiColor` |
| 35 | export constant | `DEFAULT_FG` |
| 36 | export constant | `DEFAULT_BG` |
| 38 | export type | `TextSpan` |
| 44 | export type | `ParsedLine` |
| 53 | export function | `parseAnsi` |
| 150 | function | `get256Color` |
| 192 | export type | `AnsiToSvgOptions` |
| 207 | export function | `ansiToSvg` |

### `utils/api.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 69 | type | `BetaToolWithExtras` |
| 80 | export type | `CacheScope` |
| 81 | export type | `SystemPromptBlock` |
| 96 | function | `filterSwarmFieldsFromSchema` |
| 119 | export async function | `toolToAPISchema` |
| 269 | function | `logStripOnce` |
| 281 | export function | `logAPIPrefix` |
| 321 | export function | `splitSysPromptPrefix` |
| 437 | export function | `appendSystemContext` |
| 449 | export function | `prependUserContext` |
| 479 | export async function | `logContextMetrics` |
| 566 | export function | `normalizeToolInput` |
| 685 | export function | `normalizeToolInputForAPI` |

### `utils/apiPreconnect.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `preconnectAnthropicApi` |

### `utils/appleTerminalBackup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `markTerminalSetupInProgress` |
| 15 | export function | `markTerminalSetupComplete` |
| 22 | function | `getTerminalRecoveryInfo` |
| 33 | export function | `getTerminalPlistPath` |
| 37 | export async function | `backupTerminalPreferences` |
| 73 | type | `RestoreResult` |
| 82 | export async function | `checkAndRestoreTerminalBackup` |

### `utils/argumentSubstitution.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `parseArguments` |
| 50 | export function | `parseArgumentNames` |
| 76 | export function | `generateProgressiveArgumentHint` |
| 94 | export function | `substituteArguments` |

### `utils/array.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export function | `intersperse` |
| 5 | export function | `count` |
| 11 | export function | `uniq` |

### `utils/asciicast.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `getRecordFilePath` |
| 46 | export function | `_resetRecordingStateForTesting` |
| 55 | export function | `getSessionRecordingPaths` |
| 82 | export async function | `renameRecordingForSession` |
| 111 | type | `AsciicastRecorder` |
| 118 | function | `getTerminalSize` |
| 131 | export async function | `flushAsciicastRecorder` |
| 140 | export function | `installAsciicastRecorder` |

### `utils/attachments.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 254 | export constant | `TODO_REMINDER_CONFIG` |
| 259 | export constant | `PLAN_MODE_ATTACHMENT_CONFIG` |
| 264 | export constant | `AUTO_MODE_ATTACHMENT_CONFIG` |
| 279 | export constant | `RELEVANT_MEMORIES_CONFIG` |
| 291 | export constant | `VERIFY_PLAN_REMINDER_CONFIG` |
| 295 | export type | `FileAttachment` |
| 307 | export type | `CompactFileReferenceAttachment` |
| 314 | export type | `PDFReferenceAttachment` |
| 323 | export type | `AlreadyReadFileAttachment` |
| 335 | export type | `AgentMentionAttachment` |
| 340 | export type | `AsyncHookResponseAttachment` |
| 352 | export type | `HookAttachment` |
| 381 | export type | `HookPermissionDecisionAttachment` |
| 388 | export type | `HookSystemMessageAttachment` |
| 396 | export type | `HookCancelledAttachment` |
| 405 | export type | `HookErrorDuringExecutionAttachment` |
| 415 | export type | `HookSuccessAttachment` |
| 428 | export type | `HookNonBlockingErrorAttachment` |
| 440 | export type | `Attachment` |
| 719 | export type | `TeammateMailboxAttachment` |
| 730 | export type | `TeamContextAttachment` |
| 743 | export async function | `getAttachments` |
| 1005 | async function | `maybe` |
| 1046 | export async function | `getQueuedCommandAttachments` |
| 1085 | export function | `getAgentPendingMessageAttachments` |
| 1103 | async function | `buildImageContentBlocks` |
| 1131 | function | `getPlanModeAttachmentTurnCount` |
| 1169 | function | `countPlanModeAttachmentsSinceLastExit` |
| 1186 | async function | `getPlanModeAttachments` |
| 1248 | async function | `getPlanModeExitAttachment` |
| 1275 | function | `getAutoModeAttachmentTurnCount` |
| 1319 | function | `countAutoModeAttachmentsSinceLastExit` |
| 1335 | async function | `getAutoModeAttachments` |
| 1380 | async function | `getAutoModeExitAttachment` |
| 1415 | export function | `getDateChangeAttachments` |
| 1446 | function | `getUltrathinkEffortAttachment` |
| 1455 | export function | `getDeferredToolsDeltaAttachment` |
| 1490 | export function | `getAgentListingDeltaAttachment` |
| 1559 | export function | `getMcpInstructionsDeltaAttachment` |
| 1587 | function | `getCriticalSystemReminderAttachment` |
| 1597 | function | `getOutputStyleAttachment` |
| 1614 | async function | `getSelectedLinesFromIDE` |
| 1656 | export function | `getDirectoriesToProcess` |
| 1698 | function | `isInstructionsMemoryType` |
| 1710 | export function | `memoryFilesToAttachments` |
| 1792 | async function | `getNestedMemoryAttachmentsForFile` |
| 1864 | async function | `getOpenedFileFromIDE` |
| 1894 | async function | `processAtMentionedFiles` |
| 1966 | function | `processAgentMentions` |
| 1995 | async function | `processMcpResourceAttachments` |
| 2063 | export async function | `getChangedFiles` |
| 2167 | async function | `getNestedMemoryAttachments` |
| 2196 | async function | `getRelevantMemoryAttachments` |
| 2251 | export function | `collectSurfacedMemories` |
| 2279 | export async function | `readMemoriesForSurfacing` |
| 2327 | export function | `memoryHeader` |
| 2346 | export type | `MemoryPrefetch` |
| 2361 | export function | `startRelevantMemoryPrefetch` |
| 2426 | type | `ToolResultBlock` |
| 2432 | function | `isToolResultBlock` |
| 2447 | function | `hasToolResultContent` |
| 2465 | export function | `collectRecentSuccessfulTools` |
| 2520 | export function | `filterDuplicateMemoryAttachments` |
| 2547 | async function | `getDynamicSkillAttachments` |
| 2612 | export function | `resetSentSkillNames` |
| 2633 | export function | `suppressNextSkillListing` |
| 2651 | export function | `filterToBundledAndMcp` |
| 2661 | async function | `getSkillListingAttachments` |
| 2757 | export function | `extractAtMentionedFiles` |
| 2792 | export function | `extractMcpResourceMentions` |
| 2802 | export function | `extractAgentMentions` |
| 2830 | interface | `AtMentionedFileLines` |
| 2836 | export function | `parseAtMentionedFileLines` |
| 2854 | async function | `getDiagnosticAttachments` |
| 2883 | async function | `getLSPDiagnosticAttachments` |
| 2986 | export async function | `tryGetPDFReference` |
| 3020 | export async function | `generateFileAttachment` |
| 3201 | export function | `createAttachmentMessage` |
| 3212 | function | `getTodoReminderTurnCounts` |
| 3266 | async function | `getTodoReminderAttachments` |
| 3319 | function | `getTaskReminderTurnCounts` |
| 3375 | async function | `getTaskReminderAttachments` |
| 3439 | async function | `getUnifiedTaskAttachments` |
| 3464 | async function | `getAsyncHookResponseAttachments` |
| 3532 | async function | `getTeammateMailboxAttachments` |
| 3775 | function | `getTeamContextAttachment` |
| 3807 | function | `getTokenUsageAttachment` |
| 3828 | function | `getOutputTokenUsageAttachment` |
| 3846 | function | `getMaxBudgetUsdAttachment` |
| 3872 | export function | `getVerifyPlanReminderTurnCount` |
| 3894 | async function | `getVerifyPlanReminderAttachment` |
| 3931 | export function | `getCompactionReminderAttachment` |
| 3963 | export function | `getContextEfficiencyAttachment` |
| 3986 | function | `isFileReadDenied` |

### `utils/attribution.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | export type | `AttributionTexts` |
| 52 | export function | `getAttributionTexts` |
| 104 | function | `isTerminalOutput` |
| 119 | export function | `countUserPromptsInMessages` |
| 171 | function | `countUserPromptsFromEntries` |
| 185 | async function | `getPRAttributionData` |
| 225 | function | `countMemoryFileAccessFromEntries` |
| 251 | async function | `getTranscriptStats` |
| 297 | export async function | `getEnhancedPRAttribution` |

### `utils/auth.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 91 | function | `isManagedOAuthContext` |
| 100 | export function | `isAnthropicAuthEnabled` |
| 153 | export function | `getAuthTokenSource` |
| 208 | export type | `ApiKeySource` |
| 214 | export function | `getAnthropicApiKey` |
| 219 | export function | `hasAnthropicApiKeyAuth` |
| 226 | export function | `getAnthropicApiKeyWithSource` |
| 355 | export function | `getConfiguredApiKeyHelper` |
| 366 | function | `isApiKeyHelperFromProjectOrLocalSettings` |
| 383 | function | `getConfiguredAwsAuthRefresh` |
| 391 | export function | `isAwsAuthRefreshFromProjectSettings` |
| 408 | function | `getConfiguredAwsCredentialExport` |
| 416 | export function | `isAwsCredentialExportFromProjectSettings` |
| 435 | export function | `calculateApiKeyHelperTTL` |
| 464 | export function | `getApiKeyHelperElapsedMs` |
| 469 | export async function | `getApiKeyFromApiKeyHelper` |
| 501 | async function | `_runAndCache` |
| 538 | async function | `_executeApiKeyHelper` |
| 581 | export function | `getApiKeyFromApiKeyHelperCached` |
| 585 | export function | `clearApiKeyHelperCache` |
| 591 | export function | `prefetchApiKeyFromApiKeyHelperIfSafe` |
| 612 | async function | `runAwsAuthRefresh` |
| 650 | export function | `refreshAwsAuth` |
| 705 | async function | `getAwsCredsFromCredentialExport` |
| 787 | export constant | `refreshAndGetAwsCredentials` |
| 809 | export function | `clearAwsCredentialsCache` |
| 816 | function | `getConfiguredGcpAuthRefresh` |
| 824 | export function | `isGcpAuthRefreshFromProjectSettings` |
| 847 | export async function | `checkGcpCredentialsValid` |
| 875 | async function | `runGcpAuthRefresh` |
| 917 | export function | `refreshGcpAuth` |
| 974 | export constant | `refreshGcpCredentialsIfNeeded` |
| 983 | export function | `clearGcpCredentialsCache` |
| 994 | export function | `prefetchGcpCredentialsIfSafe` |
| 1023 | export function | `prefetchAwsCredentialsAndBedRockInfoIfSafe` |
| 1051 | export function constant | `getApiKeyFromConfigOrMacOSKeychain` |
| 1089 | function | `isValidApiKey` |
| 1094 | export async function | `saveApiKey` |
| 1162 | export function | `isCustomApiKeyApproved` |
| 1170 | export async function | `removeApiKey` |
| 1185 | async function | `maybeRemoveApiKeyFromMacOSKeychain` |
| 1194 | export function | `saveOAuthTokensIfNeeded` |
| 1255 | export function constant | `getClaudeAIOAuthTokens` |
| 1308 | export function | `clearOAuthTokenCache` |
| 1320 | async function | `invalidateOAuthCacheIfDiskChanged` |
| 1360 | export function | `handleOAuth401Error` |
| 1373 | async function | `handleOAuth401ErrorImpl` |
| 1399 | export async function | `getClaudeAIOAuthTokensAsync` |
| 1427 | export function | `checkAndRefreshOAuthTokenIfNeeded` |
| 1447 | async function | `checkAndRefreshOAuthTokenIfNeededImpl` |
| 1564 | export function | `isClaudeAISubscriber` |
| 1580 | export function | `hasProfileScope` |
| 1586 | export function | `is1PApiCustomer` |
| 1615 | export function | `getOauthAccountInfo` |
| 1623 | export function | `isOverageProvisioningAllowed` |
| 1647 | export function | `hasOpusAccess` |
| 1662 | export function | `getSubscriptionType` |
| 1679 | export function | `isMaxSubscriber` |
| 1683 | export function | `isTeamSubscriber` |
| 1687 | export function | `isTeamPremiumSubscriber` |
| 1694 | export function | `isEnterpriseSubscriber` |
| 1698 | export function | `isProSubscriber` |
| 1702 | export function | `getRateLimitTier` |
| 1714 | export function | `getSubscriptionName` |
| 1732 | export function | `isUsing3PServices` |
| 1743 | function | `getConfiguredOtelHeadersHelper` |
| 1751 | export function | `isOtelHeadersHelperFromProjectOrLocalSettings` |
| 1770 | export function | `getOtelHeadersFromHelper` |
| 1842 | function | `isConsumerPlan` |
| 1846 | export function | `isConsumerSubscriber` |
| 1855 | export type | `UserAccountInfo` |
| 1863 | export function | `getAccountInformation` |
| 1911 | export type | `OrgValidationResult` |
| 1923 | export async function | `validateForceLoginOrg` |
| 2002 | class | `GcpCredentialsTimeoutError` |

### `utils/authFileDescriptor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export constant | `CCR_OAUTH_TOKEN_PATH` |
| 22 | export constant | `CCR_API_KEY_PATH` |
| 23 | export constant | `CCR_SESSION_INGRESS_TOKEN_PATH` |
| 30 | export function | `maybePersistTokenForSubprocesses` |
| 57 | export function | `readTokenFromWellKnownFile` |
| 97 | function | `getCredentialFromFd` |
| 173 | export function | `getOAuthTokenFromFileDescriptor` |
| 188 | export function | `getApiKeyFromFileDescriptor` |

### `utils/authPortable.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export async function | `maybeRemoveApiKeyFromMacOSKeychainThrows` |
| 17 | export function | `normalizeApiKeyForConfig` |

### `utils/autoModeDenials.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `AutoModeDenial` |
| 19 | export function | `recordAutoModeDenial` |
| 24 | export function | `getAutoModeDenials` |

### `utils/autoRunIssue.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `Props` |
| 17 | export function | `AutoRunIssueNotification` |
| 77 | export type | `AutoRunIssueReason` |
| 82 | export function | `shouldAutoRunIssue` |
| 101 | export function | `getAutoRunCommand` |
| 112 | export function | `getAutoRunIssueReasonText` |

### `utils/autoUpdater.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | class | `AutoUpdaterError` |
| 35 | export type | `InstallStatus` |
| 41 | export type | `AutoUpdaterResult` |
| 47 | export type | `MaxVersionConfig` |
| 70 | export async function | `assertMinVersion` |
| 108 | export async function | `getMaxVersion` |
| 120 | export async function | `getMaxVersionMessage` |
| 128 | async function | `getMaxVersionConfig` |
| 145 | export function | `shouldSkipVersion` |
| 168 | export function | `getLockFilePath` |
| 176 | async function | `acquireLock` |
| 254 | async function | `releaseLock` |
| 270 | async function | `getInstallationPrefix` |
| 292 | export async function | `checkGlobalInstallPermissions` |
| 319 | export async function | `getLatestVersion` |
| 346 | export type | `NpmDistTags` |
| 355 | export async function | `getNpmDistTags` |
| 384 | export async function | `getLatestVersionFromGcs` |
| 403 | export async function | `getGcsDistTags` |
| 421 | export async function | `getVersionHistory` |
| 456 | export async function | `installGlobalPackage` |
| 539 | async function | `removeClaudeAliasesFromShellConfigs` |

### `utils/aws.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `AwsCredentials` |
| 12 | export type | `AwsStsOutput` |
| 16 | type | `AwsError` |
| 20 | export function | `isAwsCredentialsProviderError` |
| 25 | export function | `isValidAwsStsOutput` |
| 50 | export async function | `checkStsCallerIdentity` |
| 61 | export async function | `clearAwsIniCache` |

### `utils/awsAuthStatusManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `AwsAuthStatus` |
| 18 | export class | `AwsAuthStatusManager` |

### `utils/background/remote/preconditions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export async function | `checkNeedsClaudeAiLogin` |
| 36 | export async function | `checkIsGitClean` |
| 45 | export async function | `checkHasRemoteEnvironment` |
| 59 | export function | `checkIsInGitRepo` |
| 67 | export async function | `checkHasGitRemote` |
| 78 | export async function | `checkGithubAppInstalled` |
| 164 | export async function | `checkGithubTokenSynced` |
| 213 | type | `RepoAccessMethod` |
| 221 | export async function | `checkRepoForRemoteAccess` |

### `utils/background/remote/remoteSession.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export type | `BackgroundRemoteSession` |
| 31 | export type | `BackgroundRemoteSessionPrecondition` |
| 45 | export async function | `checkBackgroundRemoteSessionEligibility` |

### `utils/backgroundHousekeeping.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `startBackgroundHousekeeping` |

### `utils/bash/ast.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export type | `Redirect` |
| 31 | export type | `SimpleCommand` |
| 42 | export type | `ParseForSecurityResult` |
| 94 | function | `containsAnyPlaceholder` |
| 213 | export function | `nodeTypeId` |
| 331 | function | `maskBracesInQuotedContexts` |
| 381 | export async function | `parseForSecurity` |
| 400 | export function | `parseForSecurityFromAst` |
| 462 | function | `walkProgram` |
| 482 | function | `collectCommands` |

### `utils/bash/bashParser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `TsNode` |
| 20 | type | `ParserModule` |
| 39 | export function | `ensureParserInitialized` |
| 44 | export function | `getParserModule` |
| 50 | type | `TokenType` |
| 68 | type | `Token` |
| 87 | export constant | `SHELL_KEYWORDS` |
| 110 | type | `Lexer` |
| 123 | type | `HeredocPending` |
| 134 | function | `makeLexer` |
| 146 | function | `advance` |
| 162 | function | `peek` |
| 166 | function | `byteAt` |
| 196 | function | `isWordChar` |
| 222 | function | `isWordStart` |
| 226 | function | `isIdentStart` |
| 230 | function | `isIdentChar` |
| 234 | function | `isDigit` |
| 238 | function | `isHexDigit` |
| 242 | function | `isBaseDigit` |
| 252 | function | `isHeredocDelimChar` |
| 272 | function | `skipBlanks` |
| 302 | function | `nextToken` |
| 2807 | function | `parseExpansionRest` |
| 2926 | function constant | `flushSeg` |
| 3036 | function | `parseExpansionRegexSegmented` |
| 3101 | function | `parseBacktick` |
| 3152 | function | `parseIf` |
| 3189 | function | `parseWhile` |
| 3200 | function | `parseFor` |
| 3306 | function | `parseDoGroup` |
| 3322 | function | `parseCase` |
| 3350 | function | `parseCaseItem` |
| 3441 | function | `parseCasePattern` |
| 3525 | function | `parseCasePatternSegmented` |
| 3565 | function | `parseFunction` |
| 3598 | function | `parseDeclaration` |
| 3650 | function | `parseUnset` |
| 3688 | function | `consumeKeyword` |
| 3701 | function | `parseTestExpr` |
| 3705 | function | `parseTestOr` |
| 3733 | function | `parseTestAnd` |
| 3757 | function | `parseTestUnary` |
| 3791 | function | `parseTestNegatablePrimary` |
| 3821 | function | `parseTestBinary` |
| 3937 | function | `parseTestRegexRhs` |
| 3982 | function | `parseTestExtglobRhs` |
| 4063 | function | `parseTestPrimary` |
| 4077 | type | `ArithMode` |
| 4129 | function | `parseArithExpr` |
| 4138 | function | `parseArithCommaList` |
| 4157 | function | `parseArithTernary` |
| 4191 | function | `scanArithOp` |
| 4232 | function | `parseArithBinary` |
| 4264 | function | `parseArithUnary` |
| 4302 | function | `parseArithPostfix` |
| 4321 | function | `parseArithPrimary` |
| 4426 | function | `isArithStop` |

### `utils/bash/bashPipeCommand.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `rearrangePipeCommand` |

### `utils/bash/commands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | function | `generatePlaceholders` |
| 47 | function | `isStaticRedirectTarget` |
| 85 | export function | `splitCommandWithOperators` |
| 251 | export function | `filterControlOperators` |
| 265 | export function | `splitCommand_DEPRECATED` |
| 388 | export function | `isHelpCommand` |
| 510 | export constant | `getCommandSubcommandPrefix` |
| 518 | export function | `clearCommandPrefixCaches` |
| 539 | function | `isCommandList` |
| 609 | export function | `isUnsafeCompoundCommand_DEPRECATED` |
| 634 | export function | `extractOutputRedirections` |
| 792 | function | `isOperator` |
| 798 | function | `isSimpleTarget` |
| 830 | function | `hasDangerousExpansion` |
| 860 | function | `handleRedirection` |
| 1093 | function | `handleFileDescriptorRedirection` |
| 1143 | function | `detectCommandSubstitution` |
| 1171 | function | `needsQuoting` |
| 1190 | function | `addToken` |
| 1195 | function | `reconstructCommand` |

### `utils/bash/heredoc.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | function | `generatePlaceholderSalt` |
| 73 | export type | `HeredocInfo` |
| 88 | export type | `HeredocExtractionResult` |
| 113 | export function | `extractHeredocs` |
| 231 | function constant | `advanceScan` |
| 693 | function | `restoreHeredocsInString` |
| 711 | export function | `restoreHeredocs` |
| 731 | export function | `containsHeredoc` |

### `utils/bash/ParsedCommand.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `OutputRedirection` |
| 21 | export interface | `IParsedCommand` |
| 42 | export class | `RegexParsedCommand_DEPRECATED` |
| 101 | type | `RedirectionNode` |
| 106 | function | `visitNodes` |
| 113 | function | `extractPipePositions` |
| 131 | function | `extractRedirectionNodes` |
| 151 | class | `TreeSitterParsedCommand` |
| 240 | async function constant | `getTreeSitterAvailable` |
| 255 | export function | `buildParsedCommandFromRoot` |
| 270 | async function | `doParse` |
| 305 | export constant | `ParsedCommand` |

### `utils/bash/parser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `Node` |
| 12 | export interface | `ParsedCommandData` |
| 37 | function | `logLoadOnce` |
| 50 | export async function | `ensureInitialized` |
| 56 | export async function | `parseCommand` |
| 93 | export constant | `PARSE_ABORTED` |
| 104 | export async function | `parseCommandRaw` |
| 138 | function | `findCommandNode` |
| 175 | function | `extractEnvVars` |
| 189 | export function | `extractCommandArguments` |
| 224 | function | `stripQuotes` |

### `utils/bash/prefix.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `isKnownSubcommand` |
| 28 | export async function | `getCommandPrefixStatic` |
| 72 | async function | `handleWrapper` |
| 135 | export async function | `getCompoundCommandPrefixesStatic` |
| 182 | function | `longestCommonPrefix` |

### `utils/bash/registry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `CommandSpec` |
| 12 | export type | `Argument` |
| 23 | export type | `Option` |
| 30 | export async function | `loadFigSpec` |
| 44 | export constant | `getCommandSpec` |

### `utils/bash/shellCompletion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `ShellCompletionType` |
| 18 | type | `InputContext` |
| 26 | function | `isCommandOperator` |
| 38 | function | `getCompletionTypeFromPrefix` |
| 55 | function | `findLastStringToken` |
| 66 | function | `isNewCommandContext` |
| 80 | function | `parseInputContext` |
| 142 | function | `getBashCompletionCommand` |
| 163 | function | `getZshCompletionCommand` |
| 184 | async function | `getCompletionsForShell` |
| 221 | export async function | `getShellCompletions` |

### `utils/bash/shellPrefix.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `formatShellPrefixCommand` |

### `utils/bash/shellQuote.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `ShellParseResult` |
| 20 | export type | `ShellQuoteResult` |
| 24 | export function | `tryParseShellCommand` |
| 47 | export function | `tryQuoteShellArgs` |
| 117 | export function | `hasMalformedTokens` |
| 190 | export function | `hasShellQuoteSingleQuoteBug` |
| 267 | export function | `quote` |

### `utils/bash/shellQuoting.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | function | `containsHeredoc` |
| 27 | function | `containsMultilineString` |
| 46 | export function | `quoteShellCommand` |
| 81 | export function | `hasStdinRedirect` |
| 93 | export function | `shouldAddStdinRedirect` |
| 126 | export function | `rewriteWindowsNullRedirect` |

### `utils/bash/ShellSnapshot.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | function | `createArgv0ShellFunction` |
| 65 | export function | `createRipgrepShellIntegration` |
| 153 | export function | `createFindGrepShellIntegration` |
| 181 | function | `getConfigFile` |
| 197 | function | `getUserSnapshotContent` |
| 269 | async function | `getClaudeCodeSnapshotContent` |
| 345 | async function | `getSnapshotScript` |
| 413 | export function constant | `createAndSaveSnapshot` |

### `utils/bash/specs/alias.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export default | `default` |

### `utils/bash/specs/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export default | `default` |

### `utils/bash/specs/nohup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export default | `default` |

### `utils/bash/specs/pyright.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export default | `default` |

### `utils/bash/specs/sleep.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export default | `default` |

### `utils/bash/specs/srun.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export default | `default` |

### `utils/bash/specs/time.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export default | `default` |

### `utils/bash/specs/timeout.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export default | `default` |

### `utils/bash/treeSitterAnalysis.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `TreeSitterNode` |
| 21 | export type | `QuoteContext` |
| 30 | export type | `CompoundStructure` |
| 45 | export type | `DangerousPatterns` |
| 58 | export type | `TreeSitterAnalysis` |
| 66 | type | `QuoteSpans` |
| 88 | function | `collectQuoteSpans` |
| 142 | function | `buildPositionSet` |
| 159 | function | `dropContainedSpans` |
| 178 | function | `removeSpans` |
| 194 | function | `replaceSpansKeepQuotes` |
| 224 | export function | `extractQuoteContext` |
| 296 | export function | `extractCompoundStructure` |
| 421 | export function | `hasActualOperatorNodes` |
| 448 | export function | `extractDangerousPatterns` |
| 496 | export function | `analyzeCommand` |

### `utils/betas.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 43 | function | `partitionBetasByAllowlist` |
| 64 | export function | `filterAllowedSdkBetas` |
| 92 | export function | `modelSupportsISP` |
| 114 | function | `vertexModelSupportsWebSearch` |
| 125 | export function | `modelSupportsContextManagement` |
| 142 | export function | `modelSupportsStructuredOutputs` |
| 160 | export function | `modelSupportsAutoMode` |
| 202 | export function | `getToolSearchBetaHeader` |
| 215 | export function | `shouldIncludeFirstPartyOnlyBetas` |
| 227 | export function | `shouldUseGlobalCacheScope` |
| 234 | export function constant | `getAllModelBetas` |
| 371 | export function constant | `getModelBetas` |
| 379 | export function constant | `getBedrockExtraBodyParamsBetas` |
| 397 | export function | `getMergedBetas` |
| 430 | export function | `clearBetasCaches` |

### `utils/billing.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `hasConsoleBillingAccess` |
| 49 | export function | `setMockBillingAccessOverride` |
| 53 | export function | `hasClaudeAiBillingAccess` |

### `utils/binaryCheck.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export async function | `isBinaryInstalled` |
| 51 | export function | `clearBinaryCache` |

### `utils/browser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | function | `validateUrl` |
| 24 | export async function | `openPath` |
| 39 | export async function | `openBrowser` |

### `utils/bufferedWriter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | type | `WriteFn` |
| 3 | export type | `BufferedWriter` |
| 9 | export function | `createBufferedWriter` |

### `utils/bundledMode.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `isRunningWithBun` |
| 16 | export function | `isInBundledMode` |

### `utils/caCerts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | export function constant | `getCACertificates` |
| 112 | export function | `clearCACertsCache` |

### `utils/caCertsConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | export function | `applyExtraCACertsFromConfig` |
| 59 | function | `getExtraCertsPathFromConfig` |

### `utils/cachePaths.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | function | `sanitizePath` |
| 21 | function | `getProjectDir` |
| 25 | export constant | `CACHE_PATHS` |

### `utils/CircularBuffer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export class | `CircularBuffer` |

### `utils/classifierApprovals.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | type | `ClassifierApproval` |
| 19 | export function | `setClassifierApproval` |
| 32 | export function | `getClassifierApproval` |
| 41 | export function | `setYoloClassifierApproval` |
| 51 | export function | `getYoloClassifierApproval` |
| 62 | export function | `setClassifierChecking` |
| 68 | export function | `clearClassifierChecking` |
| 74 | export constant | `subscribeClassifierChecking` |
| 76 | export function | `isClassifierChecking` |
| 80 | export function | `deleteClassifierApproval` |
| 84 | export function | `clearClassifierApprovals` |

### `utils/classifierApprovalsHook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `useIsClassifierChecking` |

### `utils/claudeCodeHints.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export type | `ClaudeCodeHintType` |
| 23 | export type | `ClaudeCodeHint` |
| 72 | export function | `extractClaudeCodeHints` |
| 122 | function | `parseAttrs` |
| 130 | function | `firstCommandToken` |
| 155 | export function | `setPendingHint` |
| 162 | export function | `clearPendingHint` |
| 170 | export function | `markShownThisSession` |
| 174 | export constant | `subscribeToPendingHint` |
| 176 | export function | `getPendingHintSnapshot` |
| 180 | export function | `hasShownHintThisSession` |
| 185 | export function | `_resetClaudeCodeHintStore` |
| 190 | export constant | `_test` |

### `utils/claudeDesktop.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export async function | `getClaudeDesktopConfigPath` |
| 98 | export async function | `readClaudeDesktopMcpServers` |

### `utils/claudeInChrome/chromeNativeHost.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | function | `log` |
| 50 | export function | `sendChromeMessage` |
| 59 | export async function | `runChromeNativeHost` |
| 92 | type | `ToolRequest` |
| 97 | type | `McpClient` |
| 103 | class | `ChromeNativeHost` |
| 440 | class | `ChromeMessageReader` |

### `utils/claudeInChrome/common.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export constant | `CLAUDE_IN_CHROME_MCP_SERVER_NAME` |
| 20 | type | `BrowserConfig` |
| 39 | export constant | `CHROMIUM_BROWSERS` |
| 219 | export constant | `BROWSER_DETECTION_ORDER` |
| 232 | export function | `getAllBrowserDataPaths` |
| 280 | export function | `getAllNativeMessagingHostsDirs` |
| 322 | export function | `getAllWindowsRegistryKeys` |
| 345 | export async function | `detectAvailableBrowser` |
| 411 | export function | `isClaudeInChromeMCPServer` |
| 418 | export function | `trackClaudeInChromeTabId` |
| 425 | export function | `isTrackedClaudeInChromeTabId` |
| 429 | export async function | `openInChrome` |
| 474 | export function | `getSocketDir` |
| 481 | export function | `getSecureSocketPath` |
| 492 | export function | `getAllSocketPaths` |
| 529 | function | `getSocketName` |
| 534 | function | `getUsername` |

### `utils/claudeInChrome/mcpServer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 42 | function | `isPermissionMode` |
| 51 | function | `getChromeBridgeUrl` |
| 74 | function | `isLocalBridge` |
| 85 | export function | `createChromeContext` |
| 248 | export async function | `runClaudeInChromeMcpServer` |
| 277 | class | `DebugLogger` |

### `utils/claudeInChrome/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `BASE_CHROME_PROMPT` |
| 53 | export constant | `CHROME_TOOL_SEARCH_INSTRUCTIONS` |
| 68 | export function | `getChromeSystemPrompt` |
| 76 | export constant | `CLAUDE_IN_CHROME_SKILL_HINT` |
| 83 | export constant | `CLAUDE_IN_CHROME_SKILL_HINT_WITH_WEBBROWSER` |

### `utils/claudeInChrome/setup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | export function | `shouldEnableClaudeInChrome` |
| 72 | export function | `shouldAutoEnableClaudeInChrome` |
| 91 | export function | `setupClaudeInChrome` |
| 177 | function | `getNativeMessagingHostsDirs` |
| 191 | export async function | `installChromeNativeHostManifest` |
| 271 | function | `registerWindowsNativeHosts` |
| 308 | async function | `createWrapperScript` |
| 362 | function | `isChromeExtensionInstalled_CACHED_MAY_BE_STALE` |
| 391 | export async function | `isChromeExtensionInstalled` |

### `utils/claudeInChrome/setupPortable.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export constant | `CHROME_EXTENSION_URL` |
| 14 | function | `getExtensionIds` |
| 21 | export type | `ChromiumBrowser` |
| 30 | export type | `BrowserPath` |
| 35 | type | `Logger` |
| 48 | type | `BrowserDataConfig` |
| 97 | export function | `getAllBrowserDataPathsPortable` |
| 147 | export async function | `detectExtensionInstallationPortable` |
| 218 | export async function | `isChromeExtensionInstalledPortable` |
| 230 | export function | `isChromeExtensionInstalled` |

### `utils/claudeInChrome/toolRendering.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `ChromeToolName` |
| 17 | function | `renderChromeToolUseMessage` |
| 124 | function | `renderChromeViewTabLink` |
| 149 | export function | `renderChromeToolResultMessage` |
| 221 | export function | `getClaudeInChromeMCPToolOverrides` |
| 259 | function | `isMCPToolResult` |

### `utils/claudemd.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 92 | export constant | `MAX_MEMORY_CHARACTER_COUNT` |
| 229 | export type | `MemoryFileInfo` |
| 245 | function | `pathInOriginalCwd` |
| 254 | function | `parseFrontmatterPaths` |

### `utils/cleanup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | function | `getCutoffDate` |
| 33 | export type | `CleanupResult` |
| 38 | export function | `addCleanupResults` |
| 48 | export function | `convertFileNameToDate` |
| 55 | async function | `cleanupOldFilesInDirectory` |
| 93 | export async function | `cleanupOldMessageFiles` |
| 134 | async function | `unlinkIfOld` |
| 147 | async function | `tryRmdir` |
| 155 | export async function | `cleanupOldSessionFiles` |

### `utils/cleanupRegistry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `registerCleanup` |
| 23 | export async function | `runCleanupFunctions` |

### `utils/cliArgs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `eagerParseCliFlag` |
| 49 | export function | `extractArgsAfterDoubleDash` |

### `utils/cliHighlight.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `CliHighlight` |
| 23 | async function | `loadCliHighlight` |
| 38 | export function | `getCliHighlightPromise` |
| 49 | export async function | `getLanguageName` |

### `utils/codeIndexing.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `CodeIndexingTool` |
| 126 | export function | `detectCodeIndexingFromCommand` |
| 159 | export function | `detectCodeIndexingFromMcpTool` |
| 196 | export function | `detectCodeIndexingFromMcpServerName` |

### `utils/collapseBackgroundBashNotifications.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | function | `isCompletedBackgroundBash` |
| 41 | export function | `collapseBackgroundBashNotifications` |

### `utils/collapseHookSummaries.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | function | `isLabeledHookSummary` |
| 21 | export function | `collapseHookSummaries` |

### `utils/collapseReadSearch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 47 | export type | `SearchOrReadResult` |
| 71 | function | `getFilePathFromToolInput` |
| 81 | function | `isMemorySearch` |
| 109 | function | `isMemoryWriteOrEdit` |
| 125 | function | `commandAsHint` |
| 143 | export function | `getToolSearchOrReadInfo` |
| 244 | export function | `getSearchOrReadFromContent` |
| 278 | function | `isToolSearchOrRead` |
| 290 | function | `getCollapsibleToolInfo` |
| 331 | function | `isTextBreaker` |
| 345 | function | `isNonCollapsibleToolUse` |
| 370 | function | `isPreToolHookSummary` |
| 384 | function | `shouldSkipMessage` |
| 406 | function | `isCollapsibleToolUse` |
| 431 | function | `isCollapsibleToolResult` |
| 452 | function | `getToolUseIdsFromMessage` |
| 473 | export function | `getToolUseIdsFromCollapsedGroup` |
| 486 | export function | `hasAnyToolInProgress` |
| 500 | export function | `getDisplayMessageFromCollapsed` |
| 513 | function | `countToolUses` |
| 524 | function | `getFilePathsFromReadMessage` |
| 555 | function | `scanBashResultForGitOps` |
| 581 | type | `GroupAccumulator` |
| 625 | function | `createEmptyGroup` |
| 661 | function | `createCollapsedGroup` |
| 762 | export function | `collapseReadSearchGroups` |
| 961 | export function | `getSearchReadSummaryText` |
| 1074 | export function | `summarizeRecentActivities` |

### `utils/collapseTeammateShutdowns.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | function | `isTeammateShutdownAttachment` |
| 18 | export function | `collapseTeammateShutdowns` |

### `utils/combinedAbortSignal.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `createCombinedAbortSignal` |

### `utils/commandLifecycle.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | type | `CommandLifecycleState` |
| 3 | type | `CommandLifecycleListener` |
| 10 | export function | `setCommandLifecycleListener` |
| 16 | export function | `notifyCommandLifecycle` |

### `utils/commitAttribution.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 83 | export function | `getAttributionRepoRoot` |
| 98 | export function | `getRepoClassCached` |
| 106 | export function | `isInternalModelRepoCached` |
| 114 | export constant | `isInternalModelRepo` |
| 135 | export function | `sanitizeSurfaceKey` |
| 154 | export function | `sanitizeModelName` |
| 173 | export type | `AttributionState` |
| 197 | export type | `AttributionSummary` |
| 207 | export type | `FileAttribution` |
| 217 | export type | `AttributionData` |
| 229 | export function | `getClientSurface` |
| 237 | export function | `buildSurfaceKey` |
| 244 | export function | `computeContentHash` |
| 252 | export function | `normalizeFilePath` |
| 296 | export function | `expandFilePath` |
| 306 | export function | `createEmptyAttributionState` |
| 325 | function | `computeFileModificationState` |
| 387 | export async function | `getFileMtime` |
| 402 | export function | `trackFileModification` |
| 439 | export function | `trackFileCreation` |
| 453 | export function | `trackFileDeletion` |
| 489 | export function | `trackBulkFileChanges` |
| 548 | export async function | `calculateCommitAttribution` |
| 751 | export async function | `getGitDiffSize` |
| 793 | export async function | `isFileDeleted` |
| 817 | export async function | `getStagedFiles` |
| 843 | export async function | `isGitTransientState` |
| 872 | export function | `stateToSnapshotMessage` |
| 899 | export function | `restoreAttributionStateFromSnapshots` |
| 934 | export function | `attributionRestoreStateFromLog` |
| 950 | export function | `incrementPromptCount` |

### `utils/completionCache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | type | `ShellInfo` |
| 24 | function | `detectShell` |
| 63 | function | `formatPathLink` |
| 75 | export async function | `setupShellCompletion` |
| 140 | export async function | `regenerateCompletionCache` |

### `utils/computerUse/appNames.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | type | `InstalledAppLike` |
| 112 | function | `isUserFacingPath` |
| 123 | function | `isNoisyName` |
| 132 | function | `sanitizeCore` |
| 150 | function | `sanitizeAppNames` |
| 159 | function | `sanitizeTrustedNames` |
| 168 | export function | `filterAppsForDescription` |

### `utils/computerUse/cleanup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export async function | `cleanupComputerUseAfterTurn` |

### `utils/computerUse/common.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `COMPUTER_USE_MCP_SERVER_NAME` |
| 13 | export constant | `CLI_HOST_BUNDLE_ID` |
| 43 | export function | `getTerminalBundleId` |
| 54 | export constant | `CLI_CU_CAPABILITIES` |
| 59 | export function | `isComputerUseMCPServer` |

### `utils/computerUse/computerUseLock.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | type | `ComputerUseLock` |
| 22 | export type | `AcquireResult` |
| 26 | export type | `CheckResult` |
| 34 | function | `isComputerUseLock` |
| 44 | function | `getLockPath` |
| 48 | async function | `readLock` |
| 65 | function | `isProcessRunning` |
| 79 | async function | `tryCreateExclusive` |
| 94 | function | `registerLockCleanup` |
| 110 | export async function | `checkComputerUseLock` |
| 130 | export function | `isLockHeldLocally` |
| 148 | export async function | `tryAcquireComputerUseLock` |
| 202 | export async function | `releaseComputerUseLock` |

### `utils/computerUse/drainRunLoop.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | function | `drainTick` |
| 24 | function | `retain` |
| 32 | function | `release` |
| 44 | function | `timeoutReject` |
| 54 | export constant | `retainPump` |
| 55 | export constant | `releasePump` |
| 61 | export async function | `drainRunLoop` |

### `utils/computerUse/escHotkey.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export function | `registerEscHotkey` |
| 40 | export function | `unregisterEscHotkey` |
| 51 | export function | `notifyExpectedEscape` |

### `utils/computerUse/executor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 60 | function | `computeTargetDims` |
| 70 | async function | `readClipboardViaPbpaste` |
| 80 | async function | `writeClipboardViaPbcopy` |
| 90 | type | `Input` |
| 97 | function | `isBareEscape` |
| 113 | async function | `moveAndSettle` |
| 131 | async function | `releasePressed` |
| 150 | async function | `withModifiers` |
| 180 | async function | `typeViaClipboard` |
| 217 | async function | `animatedMove` |
| 259 | export function | `createCliExecutor` |
| 652 | export async function | `unhideComputerUseApps` |

### `utils/computerUse/gates.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `ChicagoConfig` |
| 26 | function | `readConfig` |
| 39 | function | `hasRequiredSubscription` |
| 45 | export function | `getChicagoEnabled` |
| 60 | export function | `getChicagoSubGates` |
| 69 | export function | `getChicagoCoordinateMode` |

### `utils/computerUse/hostAdapter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | class | `DebugLogger` |
| 38 | export function | `getComputerUseHostAdapter` |

### `utils/computerUse/inputLoader.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `requireComputerUseInput` |

### `utils/computerUse/mcpServer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | async function | `tryGetInstalledAppNames` |
| 60 | export async function | `createComputerUseMcpServerForCli` |
| 85 | export async function | `runComputerUseMcpServer` |

### `utils/computerUse/setup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export function | `setupComputerUseMCP` |

### `utils/computerUse/swiftLoader.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `requireComputerUseSwift` |

### `utils/computerUse/toolRendering.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | type | `CuToolInput` |
| 18 | function | `fmtCoord` |
| 43 | export function | `getComputerUseMCPRenderingOverrides` |

### `utils/computerUse/wrapper.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | type | `CallOverride` |
| 31 | type | `Binding` |
| 51 | function | `tuc` |
| 56 | function | `formatLockHeld` |
| 59 | export function | `buildSessionContext` |
| 230 | function | `getOrBind` |
| 245 | type | `ComputerUseMCPToolOverrides` |
| 248 | export function | `getComputerUseMCPToolOverrides` |
| 296 | async function | `runPermissionDialog` |

### `utils/concurrentSessions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `SessionKind` |
| 19 | export type | `SessionStatus` |
| 21 | function | `getSessionsDir` |
| 31 | function | `envSessionKind` |
| 44 | export function | `isBgSession` |
| 59 | export async function | `registerSession` |
| 116 | async function | `updatePidFile` |
| 131 | export async function | `updateSessionName` |
| 144 | export async function | `updateSessionBridgeId` |
| 155 | export async function | `updateSessionActivity` |
| 168 | export async function | `countConcurrentSessions` |

### `utils/config.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 54 | export type | `PastedContent` |
| 64 | export interface | `SerializedStructuredHistoryEntry` |
| 69 | export interface | `HistoryEntry` |
| 74 | export type | `ReleaseChannel` |
| 76 | export type | `ProjectConfig` |
| 150 | export type | `InstallMethod` |
| 159 | export type | `NotificationChannel` |
| 161 | export type | `AccountInfo` |
| 177 | export type | `EditorMode` |
| 179 | export type | `DiffTool` |
| 181 | export type | `OutputStyle` |
| 183 | export type | `GlobalConfig` |
| 585 | function | `createDefaultGlobalConfig` |
| 625 | export constant | `DEFAULT_GLOBAL_CONFIG` |
| 627 | export constant | `GLOBAL_CONFIG_KEYS` |
| 668 | export type | `GlobalConfigKey` |
| 670 | export function | `isGlobalConfigKey` |
| 674 | export constant | `PROJECT_CONFIG_KEYS` |
| 680 | export type | `ProjectConfigKey` |
| 693 | export function | `resetTrustDialogAcceptedCacheForTesting` |
| 697 | export function | `checkHasTrustDialogAccepted` |
| 705 | function | `computeTrustDialogAccepted` |
| 752 | export function | `isPathTrusted` |
| 772 | export function | `isProjectConfigKey` |
| 783 | function | `wouldLoseAuthState` |
| 797 | export function | `saveGlobalConfig` |
| 883 | export function | `getGlobalConfigWriteCount` |
| 887 | export constant | `CONFIG_WRITE_DISPLAY_THRESHOLD` |
| 889 | function | `reportConfigCacheStats` |
| 912 | function | `migrateConfigFields` |
| 966 | function | `removeProjectHistory` |
| 997 | function | `startGlobalConfigFreshnessWatcher` |
| 1039 | function | `writeThroughGlobalConfigCache` |
| 1044 | export function | `getGlobalConfig` |
| 1094 | export function | `getRemoteControlAtStartup` |
| 1103 | export function | `getCustomApiKeyStatus` |
| 1116 | function | `saveConfig` |
| 1153 | function | `saveConfigWithLock` |
| 1334 | export function | `enableConfigs` |
| 1362 | function | `getConfigBackupDir` |
| 1372 | function | `findMostRecentBackup` |
| 1421 | function | `getConfig` |
| 1588 | export function constant | `getProjectPathForConfig` |
| 1602 | export function | `getCurrentProjectConfig` |
| 1625 | export function | `saveCurrentProjectConfig` |
| 1700 | export function | `isAutoUpdaterDisabled` |
| 1710 | export function | `shouldSkipPluginAutoupdate` |
| 1717 | export type | `AutoUpdaterDisabledReason` |
| 1722 | export function | `formatAutoUpdaterDisabledReason` |
| 1735 | export function | `getAutoUpdaterDisabledReason` |
| 1757 | export function | `getOrCreateUserID` |
| 1768 | export function | `recordFirstStartTime` |
| 1779 | export function | `getMemoryPath` |
| 1801 | export function | `getManagedClaudeRulesDir` |
| 1805 | export function | `getUserClaudeRulesDir` |
| 1810 | export constant | `_getConfigForTesting` |
| 1811 | export constant | `_wouldLoseAuthStateForTesting` |
| 1812 | export function | `_setGlobalConfigCacheForTesting` |

### `utils/configConstants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `NOTIFICATION_CHANNELS` |
| 15 | export constant | `EDITOR_MODES` |
| 21 | export constant | `TEAMMATE_MODES` |

### `utils/contentArray.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export function | `insertBlockAfterToolResults` |

### `utils/context.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export constant | `MODEL_CONTEXT_WINDOW_DEFAULT` |
| 12 | export constant | `COMPACT_MAX_OUTPUT_TOKENS` |
| 24 | export constant | `CAPPED_DEFAULT_MAX_TOKENS` |
| 25 | export constant | `ESCALATED_MAX_TOKENS` |
| 31 | export function | `is1mContextDisabled` |
| 35 | export function | `has1mContext` |
| 43 | export function | `modelSupports1M` |
| 51 | export function | `getContextWindowForModel` |
| 100 | export function | `getSonnet1mExpTreatmentEnabled` |
| 118 | export function | `calculateContextPercentages` |
| 149 | export function | `getModelMaxOutputTokens` |
| 219 | export function | `getMaxThinkingTokensForModel` |

### `utils/contextAnalysis.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | type | `TokenStats` |
| 27 | export function | `analyzeContext` |
| 99 | function | `processBlock` |
| 191 | function | `increment` |
| 195 | export function | `tokenStatsToStatsigMetrics` |

### `utils/contextSuggestions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `SuggestionSeverity` |
| 13 | export type | `ContextSuggestion` |
| 31 | export function | `generateContextSuggestions` |
| 55 | function | `checkNearCapacity` |
| 70 | function | `checkLargeToolResults` |
| 98 | function | `getLargeToolSuggestion` |
| 151 | function | `checkReadResultBloat` |
| 187 | function | `checkMemoryBloat` |
| 219 | function | `checkAutoCompactDisabled` |

### `utils/controlMessageCompat.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `normalizeControlMessageKeys` |

### `utils/conversationRecovery.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 77 | function | `migrateLegacyAttachmentTypes` |
| 134 | export type | `TeleportRemoteResponse` |
| 139 | export type | `TurnInterruptionState` |
| 143 | export type | `DeserializeResult` |
| 154 | export function | `deserializeMessages` |
| 164 | export function | `deserializeMessagesWithInterruptDetection` |
| 258 | type | `InternalInterruptionState` |
| 272 | function | `detectTurnInterruption` |
| 348 | function | `isTerminalToolResult` |
| 382 | export function | `restoreSkillStateFromMessages` |
| 416 | export async function | `loadMessagesFromJsonlPath` |
| 456 | export async function | `loadConversationForResume` |

### `utils/cron.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `CronFields` |
| 18 | type | `FieldRange` |
| 31 | function | `expandField` |
| 83 | export function | `parseCronExpression` |
| 119 | export function | `computeNextCronRun` |
| 200 | function | `formatLocalTime` |
| 207 | function | `formatUtcTimeAsLocal` |
| 218 | export function | `cronToHuman` |

### `utils/cronJitterConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 67 | export function | `getCronJitterConfig` |

### `utils/cronScheduler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 53 | export function | `isRecurringTaskAged` |
| 62 | type | `CronSchedulerOptions` |
| 130 | export type | `CronScheduler` |
| 142 | export function | `createCronScheduler` |
| 542 | export function | `buildMissedTaskNotification` |

### `utils/cronTasks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export type | `CronTask` |
| 72 | type | `CronFile` |
| 81 | export function | `getCronFilePath` |
| 91 | export async function | `readCronTasks` |
| 146 | export function | `hasCronTasksSync` |
| 165 | export async function | `writeCronTasks` |
| 194 | export async function | `addCronTask` |
| 231 | export async function | `removeCronTasks` |
| 261 | export async function | `markCronTasksFired` |
| 288 | export async function | `listAllCronTasks` |
| 302 | export function | `nextCronRunMs` |
| 315 | export type | `CronJitterConfig` |
| 348 | export constant | `DEFAULT_CRON_JITTER_CONFIG` |
| 362 | function | `jitterFrac` |
| 381 | export function | `jitteredNextCronRunMs` |
| 421 | export function | `oneShotJitteredNextCronRunMs` |
| 453 | export function | `findMissedTasks` |

### `utils/cronTasksLock.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | type | `SchedulerLock` |
| 40 | export type | `SchedulerLockOptions` |
| 49 | function | `getLockPath` |
| 53 | async function | `readLock` |
| 64 | async function | `tryCreateExclusive` |
| 93 | function | `registerLockCleanup` |
| 111 | export async function | `tryAcquireSchedulerLock` |
| 178 | export async function | `releaseSchedulerLock` |

### `utils/crossProjectResume.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `CrossProjectResumeResult` |
| 30 | export function | `checkCrossProjectResume` |

### `utils/crypto.ts`

- No top-level declarations detected by the generator.

### `utils/Cursor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export function | `pushToKillRing` |
| 51 | export function | `getLastKill` |
| 55 | export function | `getKillRingItem` |
| 62 | export function | `getKillRingSize` |
| 66 | export function | `clearKillRing` |
| 75 | export function | `resetKillAccumulation` |
| 80 | export function | `recordYank` |
| 87 | export function | `canYankPop` |
| 91 | export function | `yankPop` |
| 105 | export function | `updateYankLength` |
| 109 | export function | `resetYankState` |
| 134 | export constant | `VIM_WORD_CHAR_REGEX` |
| 135 | export constant | `WHITESPACE_REGEX` |
| 138 | export function constant | `isVimWordChar` |
| 140 | export function constant | `isVimWhitespace` |
| 142 | export function constant | `isVimPunctuation` |
| 145 | type | `WrappedText` |
| 146 | type | `Position` |
| 151 | export class | `Cursor` |
| 1108 | class | `WrappedLine` |
| 1125 | export class | `MeasuredText` |

### `utils/cwd.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `runWithCwdOverride` |
| 19 | export function | `pwd` |
| 26 | export function | `getCwd` |

### `utils/debug.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `DebugLogLevel` |
| 34 | export function constant | `getMinDebugLogLevel` |
| 44 | export function constant | `isDebugMode` |
| 64 | export function | `enableDebugLogging` |
| 73 | export function constant | `getDebugFilter` |
| 85 | export function constant | `isDebugToStdErr` |
| 91 | export function constant | `getDebugFilePath` |
| 104 | function | `shouldLogDebugMessage` |
| 128 | export function | `setHasFormattedOutput` |
| 131 | export function | `getHasFormattedOutput` |
| 140 | async function | `appendAsync` |
| 153 | function | `noop` |
| 155 | function | `getDebugWriter` |
| 198 | export async function | `flushDebugLogs` |
| 203 | export function | `logForDebugging` |
| 230 | export function | `getDebugLogPath` |
| 242 | async function constant | `updateLatestDebugLogSymlink` |
| 258 | export function | `logAntError` |

### `utils/debugFilter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `DebugFilter` |
| 16 | export function constant | `parseDebugFilter` |
| 65 | export function | `extractDebugCategories` |
| 116 | export function | `shouldShowDebugCategories` |
| 145 | export function | `shouldShowDebugMessage` |

### `utils/deepLink/banner.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export type | `DeepLinkBannerInfo` |
| 54 | export function | `buildDeepLinkBanner` |
| 88 | export async function | `readLastFetchTime` |
| 104 | async function | `mtimeOrUndefined` |
| 118 | function | `tildify` |

### `utils/deepLink/parseDeepLink.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export constant | `DEEP_LINK_PROTOCOL` |
| 25 | export type | `DeepLinkAction` |
| 36 | function | `containsControlChars` |
| 84 | export function | `parseDeepLink` |
| 158 | export function | `buildDeepLink` |

### `utils/deepLink/protocolHandler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export async function | `handleDeepLinkUri` |
| 84 | export async function | `handleUrlSchemeLaunch` |
| 117 | async function | `resolveCwd` |

### `utils/deepLink/registerProtocol.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | export constant | `MACOS_BUNDLE_ID` |
| 48 | function | `linuxDesktopPath` |
| 56 | function | `linuxExecLine` |
| 59 | function | `windowsCommandValue` |
| 75 | async function | `registerMacos` |
| 144 | async function | `registerLinux` |
| 185 | async function | `registerWindows` |
| 215 | export async function | `registerProtocolHandler` |
| 241 | async function | `resolveClaudePath` |
| 263 | export async function | `isProtocolHandlerCurrent` |
| 298 | export async function | `ensureDeepLinkProtocolRegistered` |

### `utils/deepLink/terminalLauncher.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export type | `TerminalInfo` |
| 64 | async function | `detectMacosTerminal` |
| 127 | async function | `detectLinuxTerminal` |
| 157 | async function | `detectWindowsTerminal` |
| 183 | export async function | `detectTerminal` |
| 214 | export async function | `launchInTerminal` |
| 255 | async function | `launchMacosTerminal` |
| 359 | async function | `launchLinuxTerminal` |
| 419 | async function | `launchWindowsTerminal` |
| 476 | function | `spawnDetached` |
| 505 | function | `buildShellCommand` |
| 519 | function | `shellQuote` |
| 526 | function | `appleScriptQuote` |
| 536 | function | `psQuote` |
| 553 | function | `cmdQuote` |

### `utils/deepLink/terminalPreference.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export function | `updateDeepLinkTerminalPreference` |

### `utils/desktopDeepLink.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | function | `isDevMode` |
| 35 | function | `buildDesktopDeepLink` |
| 50 | async function | `isDesktopInstalled` |
| 89 | async function | `getDesktopVersion` |
| 129 | export type | `DesktopInstallStatus` |
| 137 | export async function | `getDesktopInstallStatus` |
| 168 | async function | `openDeepLink` |
| 206 | export async function | `openCurrentSessionInDesktop` |

### `utils/detectRepository.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `ParsedRepository` |
| 13 | export function | `clearRepositoryCaches` |
| 17 | export async function | `detectCurrentRepository` |
| 32 | export async function | `detectCurrentRepositoryWithHost` |
| 68 | export function | `getCachedRepository` |
| 87 | export function | `parseGitRemote` |
| 132 | export function | `parseGitHubRepository` |
| 170 | function | `looksLikeRealHostname` |

### `utils/diagLogs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `DiagnosticLogLevel` |
| 7 | type | `DiagnosticLogEntry` |
| 27 | export function | `logForDiagnosticsNoPII` |
| 59 | function | `getDiagnosticLogFile` |
| 72 | export async function | `withDiagnosticsTiming` |

### `utils/diff.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export constant | `CONTEXT_LINES` |
| 10 | export constant | `DIFF_TIMEOUT_MS` |
| 17 | export function | `adjustHunkLineNumbers` |
| 35 | function | `escapeForDiff` |
| 39 | function | `unescapeFromDiff` |
| 49 | export function | `countLinesChanged` |
| 81 | export function | `getPatchFromContents` |
| 128 | export function | `getPatchForDisplay` |

### `utils/directMemberMessage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `parseDirectMemberMessage` |
| 22 | export type | `DirectMessageResult` |
| 30 | type | `WriteToMailboxFn` |
| 39 | export async function | `sendDirectMemberMessage` |

### `utils/displayTags.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export function | `stripDisplayTags` |
| 37 | export function | `stripDisplayTagsAllowEmpty` |
| 49 | export function | `stripIdeContextTags` |

### `utils/doctorContextWarnings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export type | `ContextWarning` |
| 36 | export type | `ContextWarnings` |
| 43 | async function | `checkClaudeMdFiles` |
| 73 | async function | `checkAgentDescriptions` |
| 119 | async function | `checkMcpTools` |
| 212 | async function | `checkUnreachableRules` |
| 246 | export async function | `checkContextWarnings` |

### `utils/doctorDiagnostic.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 46 | export type | `InstallationType` |
| 54 | export type | `DiagnosticInfo` |
| 73 | function | `getNormalizedPaths` |
| 86 | export async function | `getCurrentInstallationType` |
| 150 | async function | `getInstallationPath` |
| 191 | export function | `getInvokedBinary` |
| 205 | async function | `detectMultipleInstallations` |
| 317 | async function | `detectConfigurationIssues` |
| 487 | export function | `detectLinuxGlobPatternWarnings` |
| 514 | export async function | `getDoctorDiagnostic` |

### `utils/dxt/helpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export async function | `validateManifest` |
| 39 | export async function | `parseAndValidateManifestFromText` |
| 56 | export async function | `parseAndValidateManifestFromBytes` |
| 67 | export function | `generateExtensionId` |

### `utils/dxt/zip.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `ZipValidationState` |
| 28 | type | `ZipFileMetadata` |
| 36 | type | `FileValidationResult` |
| 44 | export function | `isPathSafe` |
| 63 | export function | `validateZipFile` |
| 113 | export async function | `unzipFile` |
| 160 | export function | `parseZipModes` |
| 209 | export async function | `readAndUnzipFile` |

### `utils/earlyInput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export function | `startCapturingEarlyInput` |
| 72 | function | `processChunk` |
| 142 | export function | `stopCapturingEarlyInput` |
| 164 | export function | `consumeEarlyInput` |
| 174 | export function | `hasEarlyInput` |
| 182 | export function | `seedEarlyInput` |
| 189 | export function | `isCapturingEarlyInput` |

### `utils/editor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | function | `isCommandAvailable` |
| 49 | export function | `classifyGuiEditor` |
| 58 | function | `guiGotoArgv` |
| 81 | export function | `openFileInExternalEditor` |
| 164 | export function constant | `getExternalEditor` |

### `utils/effort.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export constant | `EFFORT_LEVELS` |
| 20 | export type | `EffortValue` |
| 23 | export function | `modelSupportsEffort` |
| 53 | export function | `modelSupportsMaxEffort` |
| 67 | export function | `isEffortLevel` |
| 71 | export function | `parseEffortValue` |
| 95 | export function | `toPersistableEffort` |
| 107 | export function | `getInitialEffortSetting` |
| 126 | export function | `resolvePickerEffortPersistence` |
| 136 | export function | `getEffortEnvOverride` |
| 152 | export function | `resolveAppliedEffort` |
| 174 | export function | `getDisplayedEffortLevel` |
| 188 | export function | `getEffortSuffix` |
| 198 | export function | `isValidNumericEffort` |
| 202 | export function | `convertEffortValueToLevel` |
| 224 | export function | `getEffortLevelDescription` |
| 243 | export function | `getEffortValueDescription` |
| 254 | export type | `OpusDefaultEffortConfig` |
| 267 | export function | `getOpusDefaultEffortConfig` |
| 279 | export function | `getDefaultEffortForModel` |

### `utils/embeddedTools.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `hasEmbeddedSearchTools` |
| 27 | export function | `embeddedSearchToolsBinaryPath` |

### `utils/env.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | type | `Platform` |
| 14 | export function constant | `getGlobalClaudeFile` |
| 28 | async function constant | `hasInternetAccess` |
| 40 | async function | `isCommandAvailable` |
| 49 | async function constant | `detectPackageManagers` |
| 59 | async function constant | `detectRuntimes` |
| 73 | function constant | `isWslEnvironment` |
| 89 | function constant | `isNpmFromWindowsPath` |
| 111 | function | `isConductor` |
| 115 | export constant | `JETBRAINS_IDES` |
| 135 | function | `detectTerminal` |
| 240 | export function constant | `detectDeploymentEnvironment` |
| 308 | function | `isSSHSession` |
| 316 | export constant | `env` |
| 341 | export function | `getHostPlatformForAnalytics` |

### `utils/envDynamic.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | async function constant | `getIsDocker` |
| 18 | function | `getIsBubblewrapSandbox` |
| 52 | function | `isMuslEnvironment` |
| 64 | async function | `detectJetBrainsIDEFromParentProcessAsync` |
| 98 | export async function | `getTerminalWithJetBrainsDetectionAsync` |
| 114 | export function | `getTerminalWithJetBrainsDetection` |
| 136 | export async function | `initJetBrainsDetection` |
| 143 | export constant | `envDynamic` |

### `utils/envUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function constant | `getClaudeConfigHomeDir` |
| 16 | export function | `getTeamsDir` |
| 24 | export function | `hasNodeOption` |
| 32 | export function | `isEnvTruthy` |
| 39 | export function | `isEnvDefinedFalsy` |
| 60 | export function | `isBareMode` |
| 72 | export function | `parseEnvVars` |
| 96 | export function | `getAWSRegion` |
| 103 | export function | `getDefaultVertexRegion` |
| 111 | export function | `shouldMaintainProjectWorkingDir` |
| 118 | export function | `isRunningOnHomespace` |
| 136 | export function | `isInProtectedNamespace` |
| 171 | export function | `getVertexRegionForModel` |

### `utils/envValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `EnvVarValidationResult` |
| 9 | export function | `validateBoundedIntEnvVar` |

### `utils/errorLogSink.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export function | `getErrorsPath` |
| 36 | export function | `getMCPLogsPath` |
| 40 | type | `JsonlWriter` |
| 46 | function | `createJsonlWriter` |
| 68 | export function | `_flushLogWritersForTesting` |
| 78 | export function | `_clearLogWritersForTesting` |
| 85 | function | `getLogWriter` |
| 111 | function | `appendToLog` |
| 128 | function | `extractServerMessage` |
| 152 | function | `logErrorImpl` |
| 179 | function | `logMCPErrorImpl` |
| 200 | function | `logMCPDebugImpl` |
| 225 | export function | `initializeErrorLogSink` |

### `utils/errors.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export class | `ClaudeError` |
| 10 | export class | `MalformedCommandError` |
| 12 | export class | `AbortError` |
| 27 | export function | `isAbortError` |
| 39 | export class | `ConfigParseError` |
| 51 | export class | `ShellError` |
| 63 | export class | `TeleportOperationError` |
| 93 | export class | `TelemetrySafeError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 103 | export function | `hasExactErrorMessage` |
| 111 | export function | `toError` |
| 119 | export function | `errorMessage` |
| 128 | export function | `getErrnoCode` |
| 139 | export function | `isENOENT` |
| 148 | export function | `getErrnoPath` |
| 161 | export function | `shortErrorStack` |
| 186 | export function | `isFsInaccessible` |
| 197 | export type | `AxiosErrorKind` |
| 213 | export function | `classifyAxiosError` |

### `utils/exampleCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | function | `isCoreFile` |
| 39 | export function | `countAndSortItems` |
| 56 | export function | `pickDiverseCoreFiles` |
| 86 | async function | `getFrequentlyModifiedFiles` |
| 142 | export function constant | `getExampleCommandFromCache` |
| 162 | export async function constant | `refreshExampleCommands` |

### `utils/execFileNoThrow.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `ExecFileOptions` |
| 26 | export function | `execFileNoThrow` |
| 46 | type | `ExecFileWithCwdOptions` |
| 58 | type | `ExecaResultWithError` |
| 73 | function | `getErrorMessage` |
| 89 | export function | `execFileNoThrowWithCwd` |

### `utils/execFileNoThrowPortable.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | type | `ExecSyncOptions` |
| 19 | export function | `execSyncWithDefaults_DEPRECATED` |
| 24 | export function | `execSyncWithDefaults_DEPRECATED` |
| 32 | export function | `execSyncWithDefaults_DEPRECATED` |
| 41 | export function | `execSyncWithDefaults_DEPRECATED` |

### `utils/execSyncWrapper.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `execSync_DEPRECATED` |
| 20 | export function | `execSync_DEPRECATED` |
| 24 | export function | `execSync_DEPRECATED` |
| 28 | export function | `execSync_DEPRECATED` |
| 32 | export function | `execSync_DEPRECATED` |

### `utils/exportRenderer.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | function | `StaticKeybindingProvider` |
| 37 | function | `normalizedUpperBound` |
| 55 | export async function | `streamRenderedMessages` |
| 91 | export async function | `renderMessagesToPlainText` |

### `utils/extraUsage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `isBilledAsExtraUsage` |

### `utils/fastMode.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export function | `isFastModeEnabled` |
| 42 | export function | `isFastModeAvailable` |
| 49 | type | `AuthType` |
| 51 | function | `getDisabledReasonMessage` |
| 72 | export function | `getFastModeUnavailableReason` |
| 143 | export constant | `FAST_MODE_MODEL_DISPLAY` |
| 145 | export function | `getFastModeModel` |
| 149 | export function | `getInitialFastModeSetting` |
| 167 | export function | `isFastModeSupportedByModel` |
| 183 | export type | `FastModeRuntimeState` |
| 191 | export type | `CooldownReason` |
| 196 | export constant | `onCooldownTriggered` |
| 197 | export constant | `onCooldownExpired` |
| 199 | export function | `getFastModeRuntimeState` |
| 214 | export function | `triggerFastModeCooldown` |
| 235 | export function | `clearFastModeCooldown` |
| 244 | export function | `handleFastModeRejectedByAPI` |
| 261 | export constant | `onFastModeOverageRejection` |
| 263 | function | `getOverageDisabledMessage` |
| 286 | function | `isOutOfCreditsReason` |
| 295 | export function | `handleFastModeOverageRejection` |
| 315 | export function | `isFastModeCooldown` |
| 319 | export function | `getFastModeState` |
| 339 | export type | `FastModeDisabledReason` |
| 351 | type | `FastModeOrgStatus` |
| 360 | export constant | `onOrgFastModeChanged` |
| 362 | type | `FastModeResponse` |
| 367 | async function | `fetchFastModeStatus` |
| 392 | export function | `resolveFastModeStatusFromCache` |
| 407 | export async function | `prefetchFastModeStatus` |

### `utils/file.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export type | `File` |
| 39 | export async function | `pathExists` |
| 48 | export constant | `MAX_OUTPUT_SIZE` |
| 50 | export function | `readFileSafe` |
| 66 | export function | `getFileModificationTime` |
| 77 | export async function | `getFileModificationTimeAsync` |
| 84 | export function | `writeTextContent` |
| 100 | export function | `detectFileEncoding` |
| 120 | export function | `detectLineEndings` |
| 137 | export function | `convertLeadingTabsToSpaces` |
| 144 | export function | `getAbsoluteAndRelativePaths` |
| 155 | export function | `getDisplayPath` |
| 178 | export function | `findSimilarFile` |
| 213 | export constant | `FILE_NOT_FOUND_CWD_NOTE` |
| 228 | export async function | `suggestPathUnderCwd` |
| 278 | export function | `isCompactLinePrefixEnabled` |
| 290 | export function | `addLineNumbers` |
| 325 | export function | `stripLineNumberPrefix` |
| 335 | export function | `isDirEmpty` |
| 349 | export function | `readFileSyncCached` |
| 362 | export function | `writeFileSyncAndFlush_DEPRECATED` |
| 480 | export function | `getDesktopPath` |
| 547 | export function | `isFileWithinReadSizeLimit` |
| 565 | export function | `normalizePathForComparison` |
| 582 | export function | `pathsEqual` |

### `utils/fileHistory.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | type | `BackupFileName` |
| 33 | export type | `FileHistoryBackup` |
| 39 | export type | `FileHistorySnapshot` |
| 45 | export type | `FileHistoryState` |
| 55 | export type | `DiffStats` |
| 63 | export function | `fileHistoryEnabled` |
| 73 | function | `fileHistoryEnabledSdk` |
| 86 | export async function | `fileHistoryTrackEdit` |
| 198 | export async function | `fileHistoryMakeSnapshot` |
| 347 | export async function | `fileHistoryRewind` |
| 399 | export function | `fileHistoryCanRestore` |
| 414 | export async function | `fileHistoryGetDiffStats` |
| 494 | export async function | `fileHistoryHasAnyChanges` |
| 537 | async function | `applySnapshot` |
| 600 | export async function | `checkOriginFileChanged` |
| 640 | function | `compareStatsAndContent` |
| 677 | async function | `computeDiffStatsForFile` |
| 725 | function | `getBackupFileName` |
| 733 | function | `resolveBackupPath` |
| 748 | async function | `createBackup` |
| 804 | async function | `restoreBackup` |
| 847 | function | `getBackupFileNameFirstVersion` |
| 867 | function | `maybeShortenFilePath` |
| 878 | function | `maybeExpandFilePath` |
| 888 | export function | `fileHistoryRestoreStateFromLog` |
| 922 | export async function | `copyFileHistoryForResume` |
| 1054 | async function | `notifyVscodeSnapshotFilesUpdated` |
| 1101 | async function | `readFileAsyncOrNull` |
| 1110 | function | `maybeDumpStateForDebug` |

### `utils/fileOperationAnalytics.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | function | `hashFilePath` |
| 22 | function | `hashFileContent` |
| 37 | export function | `logFileOperation` |

### `utils/filePersistence/filePersistence.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 51 | export async function | `runFilePersistence` |
| 150 | async function | `executeBYOCPersistence` |
| 247 | function | `executeCloudPersistence` |
| 256 | export async function | `executeFilePersistence` |
| 278 | export function | `isFilePersistenceEnabled` |

### `utils/filePersistence/outputsScanner.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `logDebug` |
| 25 | export function | `getEnvironmentKind` |
| 33 | function | `hasParentPath` |
| 39 | function | `hasPath` |
| 43 | function | `getEntryParentPath` |
| 62 | export async function | `findModifiedFiles` |

### `utils/fileRead.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `LineEndingType` |
| 20 | export function | `detectEncodingForResolvedPath` |
| 51 | export function | `detectLineEndingsForString` |
| 75 | export function | `readFileSyncWithMetadata` |
| 100 | export function | `readFileSync` |

### `utils/fileReadCache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | type | `CachedFileData` |
| 14 | class | `FileReadCache` |
| 96 | export constant | `fileReadCache` |

### `utils/fileStateCache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `FileState` |
| 18 | export constant | `READ_FILE_STATE_CACHE_SIZE` |
| 30 | export class | `FileStateCache` |
| 101 | export function | `createFileStateCacheWithSizeLimit` |
| 109 | export function | `cacheToObject` |
| 116 | export function | `cacheKeys` |
| 122 | export function | `cloneFileStateCache` |
| 129 | export function | `mergeFileStateCaches` |

### `utils/findExecutable.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `findExecutable` |

### `utils/fingerprint.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `FINGERPRINT_SALT` |
| 16 | export function | `extractFirstMessageText` |
| 50 | export function | `computeFingerprint` |
| 71 | export function | `computeFingerprintFromMessages` |

### `utils/forkedAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 57 | export type | `CacheSafeParams` |
| 75 | export function | `saveCacheSafeParams` |
| 79 | export function | `getLastCacheSafeParams` |
| 83 | export type | `ForkedAgentParams` |
| 115 | export type | `ForkedAgentResult` |
| 131 | export function | `createCacheSafeParams` |
| 147 | export function | `createGetAppStateWithAllowedTools` |
| 176 | export type | `PreparedForkedContext` |
| 191 | export async function | `prepareForkedCommandContext` |
| 237 | export function | `extractResultText` |
| 260 | export type | `SubagentContextOverrides` |
| 345 | export function | `createSubagentContext` |
| 489 | export async function | `runForkedAgent` |
| 631 | function | `logForkAgentQueryEvent` |

### `utils/format.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `formatFileSize` |
| 30 | export function | `formatSecondsShort` |
| 34 | export function | `formatDuration` |
| 100 | function constant | `getNumberFormatter` |
| 124 | export function | `formatNumber` |
| 133 | export function | `formatTokens` |
| 137 | type | `RelativeTimeStyle` |
| 139 | type | `RelativeTimeOptions` |
| 144 | export function | `formatRelativeTime` |
| 186 | export function | `formatRelativeTimeAgo` |
| 203 | export function | `formatLogMetadata` |
| 238 | export function | `formatResetTime` |
| 291 | export function | `formatResetText` |

### `utils/formatBriefTimestamp.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `formatBriefTimestamp` |
| 58 | function | `getLocale` |
| 79 | function | `startOfDay` |

### `utils/fpsTracker.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export type | `FpsMetrics` |
| 6 | export class | `FpsTracker` |

### `utils/frontmatterParser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `FrontmatterData` |
| 61 | export type | `ParsedMarkdown` |
| 85 | function | `quoteProblematicValues` |
| 123 | export constant | `FRONTMATTER_REGEX` |
| 130 | export function | `parseFrontmatter` |
| 189 | export function | `splitPathInFrontmatter` |
| 240 | function | `expandBraces` |
| 275 | export function | `parsePositiveIntFromFrontmatter` |
| 304 | export function | `coerceDescriptionToString` |
| 332 | export function | `parseBooleanFrontmatter` |
| 339 | export type | `FrontmatterShell` |
| 351 | export function | `parseShellFrontmatter` |

### `utils/fsOperations.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export type | `FsOperations` |
| 138 | export function | `safeResolvePath` |
| 187 | export function | `isDuplicatePath` |
| 215 | export function | `resolveDeepestExistingAncestorSync` |
| 288 | export function | `getPathsForPermissionCheck` |
| 384 | export constant | `NodeFsOperations` |
| 613 | export function | `setFsImplementation` |
| 621 | export function | `getFsImplementation` |
| 629 | export function | `setOriginalFsImplementation` |
| 633 | export type | `ReadFileRangeResult` |
| 644 | export async function | `readFileRange` |
| 682 | export async function | `tailFile` |

### `utils/fullscreen.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | function | `isTmuxControlModeEnvHeuristic` |
| 56 | function | `probeTmuxControlModeSync` |
| 97 | export function | `isTmuxControlMode` |
| 102 | export function | `_resetTmuxControlModeProbeForTesting` |
| 112 | export function | `isFullscreenEnvEnabled` |
| 140 | export function | `isMouseTrackingEnabled` |
| 151 | export function | `isMouseClicksDisabled` |
| 162 | export function | `isFullscreenActive` |
| 180 | export async function | `maybeGetTmuxMouseHint` |
| 199 | export function | `_resetForTesting` |

### `utils/generatedFiles.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 85 | export function | `isGeneratedFile` |
| 134 | export function | `filterGeneratedFiles` |

### `utils/generators.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export async function | `lastX` |
| 14 | export async function | `returnValue` |
| 24 | type | `QueuedGenerator` |
| 74 | export async function | `toArray` |

### `utils/genericProcessUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export function | `isProcessRunning` |
| 36 | export async function | `getAncestorPidsAsync` |
| 94 | export function | `getProcessCommand` |
| 115 | export async function | `getAncestorCommandsAsync` |
| 163 | export function | `getChildPids` |

### `utils/getWorktreePaths.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export async function | `getWorktreePaths` |

### `utils/getWorktreePathsPortable.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export async function | `getWorktreePathsPortable` |

### `utils/ghPrStatus.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `PrReviewState` |
| 13 | export type | `PrStatus` |
| 26 | export function | `deriveReviewState` |
| 46 | export async function | `fetchPrStatus` |

### `utils/git.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 97 | export constant | `findGitRoot` |
| 99 | function | `createFindGitRoot` |
| 195 | export constant | `findCanonicalGitRoot` |
| 197 | function | `createFindCanonicalGitRoot` |
| 212 | export function constant | `gitExe` |
| 218 | export async function constant | `getIsGit` |
| 231 | export function | `getGitDir` |
| 235 | export async function | `isAtGitRoot` |
| 253 | export function constant | `dirIsInGitRepo` |
| 257 | export function constant | `getHead` |
| 261 | export function constant | `getBranch` |
| 265 | export function constant | `getDefaultBranch` |
| 269 | export function constant | `getRemoteUrl` |
| 283 | export function | `normalizeGitRemoteUrl` |
| 329 | export async function | `getRepoRemoteHash` |
| 340 | export function constant | `getIsHeadOnRemote` |
| 347 | export function constant | `hasUnpushedCommits` |
| 356 | export function constant | `getIsClean` |
| 369 | export function constant | `getChangedFiles` |
| 384 | export type | `GitFileStatus` |
| 389 | export function constant | `getFileStatus` |
| 419 | export function constant | `getWorktreeCount` |
| 429 | export function constant | `stashToCleanState` |
| 463 | export type | `GitRepoState` |
| 472 | export async function | `getGitState` |
| 504 | export async function | `getGithubRepo` |
| 528 | export type | `PreservedGitState` |
| 562 | export async function | `findRemoteBase` |
| 608 | function | `isShallowClone` |
| 616 | async function | `captureUntrackedFiles` |
| 724 | export async function | `preserveGitStateForIssue` |
| 847 | function | `isLocalHost` |
| 876 | export function | `isCurrentDirectoryBareGitRepo` |

### `utils/git/gitConfigParser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export async function | `parseGitConfigValue` |
| 36 | export function | `parseConfigString` |
| 78 | function | `parseKeyValue` |
| 114 | function | `parseValue` |
| 186 | function | `trimTrailingWhitespace` |
| 198 | function | `matchesSectionHeader` |
| 270 | function | `isKeyChar` |

### `utils/git/gitFilesystem.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `clearResolveGitDirCache` |
| 40 | export async function | `resolveGitDir` |
| 98 | export function | `isSafeRefName` |

### `utils/git/gitignore.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export async function | `isPathGitignored` |
| 43 | export function | `getGlobalGitignorePath` |
| 53 | export async function | `addFileGlobRuleToGitignore` |

### `utils/gitDiff.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `GitDiffStats` |
| 22 | export type | `PerFileStats` |
| 29 | export type | `GitDiffResult` |
| 49 | export async function | `fetchGitDiff` |
| 114 | export async function | `fetchGitDiffHunks` |
| 137 | export type | `NumstatResult` |
| 148 | export function | `parseGitNumstat` |
| 200 | export function | `parseGitDiff` |
| 307 | async function | `isInTransientGitState` |
| 334 | async function | `fetchUntrackedFiles` |
| 371 | export function | `parseShortstat` |
| 386 | export type | `ToolUseDiff` |
| 405 | export async function | `fetchSingleFileGitDiff` |
| 448 | function | `parseRawDiffToToolUseDiff` |
| 490 | async function | `getDiffRef` |
| 504 | async function | `generateSyntheticDiff` |

### `utils/github/ghAuthStatus.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `GhAuthStatus` |
| 17 | export async function | `getGhAuthStatus` |

### `utils/githubRepoPathMapping.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export async function | `updateGithubRepoPathMapping` |
| 83 | export function | `getKnownPathsForRepo` |
| 94 | export async function | `filterExistingPaths` |
| 105 | export async function | `validateRepoAtPath` |
| 133 | export function | `removePathFromRepo` |

### `utils/gitSettings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `shouldIncludeGitInstructions` |

### `utils/glob.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `extractGlobBaseDirectory` |

### `utils/gracefulShutdown.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 59 | function | `cleanupTerminalModes` |
| 144 | function | `printResumeHint` |
| 193 | function | `forceExit` |
| 237 | export function constant | `setupGracefulShutdown` |
| 336 | export function | `gracefulShutdownSync` |
| 367 | export function | `isShuttingDown` |
| 372 | export function | `resetShutdownState` |
| 386 | export function | `getPendingShutdownForTesting` |
| 391 | export async function | `gracefulShutdown` |
| 525 | class | `CleanupTimeoutError` |

### `utils/groupToolUses.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `MessageWithoutProgress` |
| 15 | export type | `GroupingResult` |
| 25 | function | `getToolsWithGrouping` |
| 34 | function | `getToolUseInfo` |
| 54 | export function | `applyGrouping` |

### `utils/handlePromptSubmit.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | function | `exit` |
| 39 | type | `BaseExecutionParams` |
| 81 | type | `ExecuteUserInputParams` |
| 86 | export type | `PromptInputHelpers` |
| 92 | export type | `HandlePromptSubmitParams` |
| 120 | export async function | `handlePromptSubmit` |
| 396 | async function | `executeUserInput` |

### `utils/hash.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `djb2Hash` |
| 19 | export function | `hashContent` |
| 34 | export function | `hashPair` |

### `utils/headlessProfiler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 48 | function | `clearHeadlessMarks` |
| 62 | export function | `headlessProfilerStartTurn` |
| 83 | export function | `headlessProfilerCheckpoint` |
| 103 | export function | `logHeadlessProfilerTurn` |

### `utils/heapDumpService.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export type | `HeapDumpResult` |
| 36 | export type | `MemoryDiagnostics` |
| 88 | export async function | `captureMemoryDiagnostics` |
| 221 | export async function | `performHeapDump` |
| 284 | async function | `writeHeapSnapshot` |

### `utils/heatmap.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `HeatmapOptions` |
| 10 | type | `Percentiles` |
| 19 | function | `calculatePercentiles` |
| 39 | export function | `generateHeatmap` |
| 168 | function | `getIntensity` |
| 183 | function | `getHeatmapChar` |

### `utils/highlightMatch.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `highlightMatch` |

### `utils/hooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 176 | export function | `getSessionEndHookTimeoutMs` |
| 184 | function | `executeInBackground` |
| 286 | export function | `shouldSkipHookDueToTrust` |
| 301 | export function | `createBaseHookInput` |
| 330 | export interface | `HookBlockingError` |
| 336 | export type | `ElicitationResponse` |
| 338 | export interface | `HookResult` |
| 359 | export type | `AggregatedHookResult` |
| 382 | function | `validateHookJson` |
| 399 | function | `parseHookOutput` |
| 453 | function | `parseHttpHookOutput` |
| 489 | function | `processHookJSONOutput` |
| 747 | async function | `execCommandHook` |
| 932 | function constant | `safeCwd` |
| 1346 | function | `matchesPattern` |
| 1383 | type | `IfConditionMatcher` |
| 1390 | async function | `prepareIfConditionMatcher` |
| 1423 | type | `FunctionHookMatcher` |
| 1432 | type | `MatchedHook` |
| 1440 | function | `isInternalHook` |
| 1453 | function | `hookDedupKey` |
| 1461 | function | `getPluginHookCounts` |
| 1484 | function | `getHookTypeCounts` |
| 1492 | function | `getHooksConfig` |
| 1582 | function | `hasHookForEvent` |
| 1603 | export async function | `getMatchingHooks` |
| 1882 | export function | `getPreToolHookBlockingMessage` |
| 1894 | export function | `getStopHookMessage` |
| 1903 | export function | `getTeammateIdleHookMessage` |
| 1914 | export function | `getTaskCreatedHookMessage` |
| 1925 | export function | `getTaskCompletedHookMessage` |
| 1936 | export function | `getUserPromptSubmitHookBlockingMessage` |
| 2974 | export type | `HookOutsideReplResult` |
| 2983 | export function | `hasBlockingResult` |
| 3003 | async function | `executeHooksOutsideREPL` |
| 3570 | export async function | `executeNotificationHooks` |
| 3594 | export async function | `executeStopFailureHooks` |
| 3961 | export async function | `executePreCompactHooks` |
| 4034 | export async function | `executePostCompactHooks` |
| 4097 | export async function | `executeSessionEndHooks` |
| 4194 | export type | `ConfigChangeSource` |
| 4214 | export async function | `executeConfigChangeHooks` |
| 4241 | async function | `executeEnvHooks` |
| 4260 | export function | `executeCwdChangedHooks` |
| 4278 | export function | `executeFileChangedHooks` |
| 4296 | export type | `InstructionsLoadReason` |
| 4303 | export type | `InstructionsMemoryType` |
| 4314 | export function | `hasInstructionsLoadedHook` |
| 4335 | export async function | `executeInstructionsLoadedHooks` |
| 4372 | export type | `ElicitationHookResult` |
| 4378 | export type | `ElicitationResultHookResult` |
| 4388 | function | `parseElicitationHookOutput` |
| 4470 | export async function | `executeElicitationHooks` |
| 4525 | export async function | `executeElicitationResultHooks` |
| 4584 | export async function | `executeStatusLineCommand` |
| 4675 | export async function | `executeFileSuggestionCommand` |
| 4740 | async function | `executeFunctionHook` |
| 4840 | async function | `executeHookCallback` |
| 4910 | export function | `hasWorktreeCreateHook` |
| 4928 | export async function | `executeWorktreeCreateHook` |
| 4967 | export async function | `executeWorktreeRemoveHook` |
| 5005 | function | `getHookDefinitionsForTelemetry` |

### `utils/hooks/apiQueryHookHelper.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `ApiQueryHookContext` |
| 16 | export type | `ApiQueryHookConfig` |
| 40 | export type | `ApiQueryResult` |
| 56 | export function | `createApiQueryHook` |

### `utils/hooks/AsyncHookRegistry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `PendingAsyncHook` |
| 30 | export function | `registerPendingAsyncHook` |
| 85 | export function | `getPendingAsyncHooks` |
| 91 | async function | `finalizeHook` |
| 113 | export async function | `checkForAsyncHookResponses` |
| 270 | export function | `removeDeliveredAsyncHooks` |
| 281 | export async function | `finalizePendingAsyncHooks` |
| 304 | export function | `clearAllAsyncHooks` |

### `utils/hooks/execAgentHook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export async function | `execAgentHook` |

### `utils/hooks/execHttpHook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | async function | `getSandboxProxyConfig` |
| 49 | function | `getHttpHookPolicy` |
| 64 | function | `urlMatchesPattern` |
| 76 | function | `sanitizeHeaderValue` |
| 89 | function | `interpolateEnvVars` |
| 123 | export async function | `execHttpHook` |

### `utils/hooks/execPromptHook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export async function | `execPromptHook` |

### `utils/hooks/fileChangedWatcher.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `setEnvHookNotifier` |
| 28 | export function | `initializeFileChangedWatcher` |
| 48 | function | `resolveWatchPaths` |
| 67 | function | `startWatching` |
| 80 | function | `handleFileEvent` |
| 108 | export function | `updateWatchPaths` |
| 122 | function | `restartWatching` |
| 133 | export async function | `onCwdChangedForHooks` |
| 177 | function | `dispose` |
| 189 | export function | `resetFileChangedWatcherForTesting` |

### `utils/hooks/hookEvents.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export type | `HookStartedEvent` |
| 29 | export type | `HookProgressEvent` |
| 39 | export type | `HookResponseEvent` |
| 51 | export type | `HookExecutionEvent` |
| 55 | export type | `HookEventHandler` |
| 61 | export function | `registerHookEventHandler` |
| 72 | function | `emit` |
| 83 | function | `shouldEmit` |
| 93 | export function | `emitHookStarted` |
| 108 | export function | `emitHookProgress` |
| 124 | export function | `startHookProgressInterval` |
| 153 | export function | `emitHookResponse` |
| 184 | export function | `setAllHookEventsEnabled` |
| 188 | export function | `clearHookEventState` |

### `utils/hooks/hookHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export constant | `hookResponseSchema` |
| 30 | export function | `addArgumentsToPrompt` |
| 41 | export function | `createStructuredOutputTool` |
| 70 | export function | `registerStructuredOutputEnforcement` |

### `utils/hooks/hooksConfigManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `MatcherMetadata` |
| 16 | export type | `HookEventMetadata` |
| 26 | export function constant | `getHookEventMetadata` |
| 270 | export function | `groupHooksByEventAndMatcher` |
| 368 | export function | `getSortedMatchersForEvent` |
| 380 | export function | `getHooksForMatcher` |
| 395 | export function | `getMatcherMetadata` |

### `utils/hooks/hooksConfigSnapshot.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `getHooksFromAllowedSources` |
| 62 | export function | `shouldAllowManagedHooksOnly` |
| 83 | export function | `shouldDisableAllHooksIncludingManaged` |
| 95 | export function | `captureHooksConfigSnapshot` |
| 104 | export function | `updateHooksConfigSnapshot` |
| 119 | export function | `getHooksConfigFromSnapshot` |
| 130 | export function | `resetHooksConfigSnapshot` |

### `utils/hooks/hooksSettings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `HookSource` |
| 22 | export interface | `IndividualHookConfig` |
| 33 | export function | `isHookEqual` |
| 68 | export function | `getHookDisplayText` |
| 92 | export function | `getAllHooks` |
| 163 | export function | `getHooksForEvent` |
| 170 | export function | `hookSourceDescriptionDisplayString` |

### `utils/hooks/postSamplingHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `REPLHookContext` |
| 20 | export type | `PostSamplingHook` |
| 31 | export function | `registerPostSamplingHook` |
| 38 | export function | `clearPostSamplingHooks` |
| 45 | export async function | `executePostSamplingHooks` |

### `utils/hooks/registerFrontmatterHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `registerFrontmatterHooks` |

### `utils/hooks/registerSkillHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export function | `registerSkillHooks` |

### `utils/hooks/sessionHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | type | `OnHookSuccess` |
| 15 | export type | `FunctionHookCallback` |
| 24 | export type | `FunctionHook` |
| 33 | type | `SessionHookMatcher` |
| 42 | export type | `SessionStore` |
| 62 | export type | `SessionHooksState` |
| 68 | export function | `addSessionHook` |
| 93 | export function | `addFunctionHook` |
| 120 | export function | `removeFunctionHook` |
| 167 | function | `addHookToSession` |
| 225 | export function | `removeSessionHook` |
| 271 | export type | `SessionDerivedHookMatcher` |
| 282 | function | `convertToHookMatchers` |
| 302 | export function | `getSessionHooks` |
| 332 | type | `FunctionHookMatcher` |
| 345 | export function | `getSessionFunctionHooks` |
| 397 | export function | `getSessionHookCallback` |
| 437 | export function | `clearSessionHooks` |

### `utils/hooks/skillImprovement.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | export type | `SkillUpdate` |
| 39 | function | `formatRecentMessages` |
| 58 | function | `findProjectSkill` |
| 68 | function | `createSkillImprovementHook` |
| 175 | export function | `initSkillImprovement` |
| 188 | export async function | `applySkillImprovement` |

### `utils/hooks/ssrfGuard.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 42 | export function | `isBlockedAddress` |
| 55 | function | `isBlockedV4` |
| 88 | function | `isBlockedV6` |
| 133 | function | `expandIPv6Groups` |
| 187 | function | `extractMappedIPv4` |
| 216 | export function | `ssrfGuardedLookup` |
| 285 | function | `ssrfError` |

### `utils/horizontalScroll.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export type | `HorizontalScrollWindow` |
| 21 | export function | `calculateHorizontalScrollWindow` |

### `utils/http.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `getUserAgent` |
| 37 | export function | `getMCPUserAgent` |
| 56 | export function | `getWebFetchUserAgent` |
| 60 | export type | `AuthHeaders` |
| 69 | export function | `getAuthHeaders` |
| 115 | export async function | `withOAuth401Retry` |

### `utils/hyperlink.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export constant | `OSC8_START` |
| 8 | export constant | `OSC8_END` |
| 10 | type | `HyperlinkOptions` |
| 24 | export function | `createHyperlink` |

### `utils/ide.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 49 | function | `isProcessRunning` |
| 61 | function | `makeAncestorPidLookup` |
| 73 | type | `LockfileJsonContent` |
| 82 | type | `IdeLockfileInfo` |
| 92 | export type | `DetectedIDEInfo` |
| 102 | export type | `IdeType` |
| 122 | type | `IdeConfig` |
| 259 | export function | `isVSCodeIde` |
| 265 | export function | `isJetBrainsIde` |
| 271 | export function constant | `isSupportedVSCodeTerminal` |
| 275 | export function constant | `isSupportedJetBrainsTerminal` |
| 279 | export function constant | `isSupportedTerminal` |
| 287 | export function | `getTerminalIdeType` |
| 298 | export async function | `getSortedIdeLockfiles` |
| 346 | async function | `readIdeLockfile` |
| 402 | async function | `checkIdeConnection` |
| 440 | async function constant | `getWindowsUserProfile` |
| 462 | export async function | `getIdeLockfilesPaths` |
| 522 | export async function | `cleanupStaleIdeLockfiles` |
| 583 | export interface | `IDEExtensionInstallationStatus` |
| 590 | export async function | `maybeInstallIDEExtension` |
| 626 | export async function | `findAvailableIDE` |
| 664 | export async function | `detectIDEs` |
| 829 | export async function | `maybeNotifyIDEConnected` |
| 838 | export function | `hasAccessToIDEExtensionDiffFeature` |
| 852 | export async function | `isIDEExtensionInstalled` |
| 879 | async function | `installIDEExtension` |
| 913 | function | `getInstallationEnv` |
| 927 | function | `getClaudeCodeVersion` |
| 931 | async function | `getInstalledVSCodeExtensionVersion` |
| 951 | function | `getVSCodeIDECommandByParentProcess` |
| 1017 | async function | `getVSCodeIDECommand` |
| 1051 | export async function | `isCursorInstalled` |
| 1056 | export async function | `isWindsurfInstalled` |
| 1061 | export async function | `isVSCodeInstalled` |
| 1075 | async function | `detectRunningIDEsImpl` |
| 1154 | export async function | `detectRunningIDEs` |
| 1164 | export async function | `detectRunningIDEsCached` |
| 1175 | export function | `resetDetectRunningIDEs` |
| 1179 | export function | `getConnectedIdeName` |
| 1188 | export function | `getIdeClientName` |
| 1214 | export function | `toIDEDisplayName` |
| 1251 | export function | `getConnectedIdeClient` |
| 1270 | export async function | `closeOpenDiffs` |
| 1288 | export async function | `initializeIdeIntegration` |
| 1353 | function constant | `detectHostIP` |
| 1392 | async function | `installFromArtifactory` |

### `utils/idePathConversion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export interface | `IDEPathConverter` |
| 25 | export class | `WindowsToWSLConverter` |
| 79 | export function | `checkWSLDistroMatch` |

### `utils/idleTimeout.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `createIdleTimeoutManager` |

### `utils/imagePaste.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | type | `SupportedPlatform` |
| 30 | export constant | `PASTE_THRESHOLD` |
| 31 | function | `getClipboardCommands` |
| 87 | export type | `ImageWithDimensions` |
| 96 | export async function | `hasImageInClipboard` |
| 124 | export async function | `getImageFromClipboard` |
| 244 | export async function | `getImagePathFromClipboard` |
| 270 | export constant | `IMAGE_EXTENSION_REGEX` |
| 277 | function | `removeOuterQuotes` |
| 293 | function | `stripBackslashEscapes` |
| 324 | export function | `isImageFilePath` |
| 335 | export function | `asImageFilePath` |
| 351 | export async function | `tryReadImageFromPath` |

### `utils/imageResizer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | type | `ImageMediaType` |
| 37 | export class | `ImageResizeError` |
| 50 | function | `classifyImageError` |
| 130 | function | `hashString` |
| 138 | export type | `ImageDimensions` |
| 145 | export interface | `ResizeResult` |
| 151 | interface | `ImageCompressionContext` |
| 159 | interface | `CompressedImageResult` |
| 169 | export async function | `maybeResizeAndDownsampleImageBuffer` |
| 435 | export interface | `ImageBlockWithDimensions` |
| 445 | export async function | `maybeResizeAndDownsampleImageBlock` |
| 498 | export async function | `compressImageBuffer` |
| 583 | export async function | `compressImageBufferWithTokenLimit` |
| 600 | export async function | `compressImageBlock` |
| 632 | function | `createCompressedImageResult` |
| 646 | async function | `tryProgressiveResizing` |
| 682 | function | `applyFormatOptimizations` |
| 702 | async function | `tryPalettePNG` |
| 725 | async function | `tryJPEGConversion` |
| 745 | async function | `createUltraCompressedJPEG` |
| 769 | export function | `detectImageFormatFromBuffer` |
| 819 | export function | `detectImageFormatFromBase64` |
| 835 | export function | `createImageMetadataText` |

### `utils/imageStore.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `getImageStoreDir` |
| 25 | async function | `ensureImageStoreDir` |
| 33 | function | `getImagePath` |
| 41 | export function | `cacheImagePath` |
| 54 | export async function | `storeImage` |
| 84 | export async function | `storeImages` |
| 104 | export function | `getStoredImagePath` |
| 111 | export function | `clearStoredImagePaths` |
| 115 | function | `evictOldestIfAtCap` |
| 129 | export async function | `cleanupOldImageCaches` |

### `utils/imageValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `OversizedImage` |
| 16 | export class | `ImageSizeError` |
| 40 | function | `isBase64ImageBlock` |
| 65 | export function | `validateImagesForAPI` |

### `utils/immediateCommand.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `shouldInferenceConfigCommandBeImmediate` |

### `utils/ink.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `toInkColor` |

### `utils/inProcessTeammateHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | type | `SetAppState` |
| 33 | export function | `findInProcessTeammateTaskId` |
| 55 | export function | `setAwaitingPlanApproval` |
| 77 | export function | `handlePlanApprovalResponse` |
| 97 | export function | `isPermissionRelatedResponse` |

### `utils/intl.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `getGraphemeSegmenter` |
| 26 | export function | `firstGrapheme` |
| 37 | export function | `lastGrapheme` |
| 46 | export function | `getWordSegmenter` |
| 56 | export function | `getRelativeTimeFormat` |
| 72 | export function | `getTimeZone` |
| 84 | export function | `getSystemLocaleLanguage` |

### `utils/iTermBackup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `markITerm2SetupComplete` |
| 14 | function | `getIterm2RecoveryInfo` |
| 25 | function | `getITerm2PlistPath` |
| 34 | type | `RestoreResult` |
| 43 | export async function | `checkAndRestoreITerm2Backup` |

### `utils/jetbrains.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | function | `buildCommonPluginDirectoryPaths` |
| 85 | async function | `detectPluginDirectories` |
| 134 | export async function | `isJetBrainsPluginInstalled` |
| 153 | async function | `isJetBrainsPluginInstalledMemoized` |
| 171 | export async function | `isJetBrainsPluginInstalledCached` |
| 187 | export function | `isJetBrainsPluginInstalledCachedSync` |

### `utils/json.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `CachedParse` |
| 31 | function | `parseJSONUncached` |
| 45 | export constant | `safeParseJSON` |
| 46 | function | `safeParseJSON` |
| 65 | export function | `safeParseJSONC` |
| 89 | type | `BunJSONLParseChunk` |
| 94 | function constant | `bunJSONLParse` |
| 102 | function | `parseJSONLBun` |
| 129 | function | `parseJSONLBuffer` |
| 155 | function | `parseJSONLString` |
| 182 | export function | `parseJSONL` |
| 201 | export async function | `readJSONLFile` |
| 228 | export function | `addItemToJSONCArray` |

### `utils/jsonRead.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `stripBOM` |

### `utils/keyboardShortcuts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `MACOS_OPTION_SPECIAL_CHARS` |
| 10 | export function | `isMacosOptionChar` |

### `utils/lazySchema.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `lazySchema` |

### `utils/listSessionsImpl.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | export type | `SessionInfo` |
| 47 | export type | `ListSessionsOptions` |
| 79 | export function | `parseSessionInfoFromLite` |
| 156 | type | `Candidate` |
| 169 | export async function | `listCandidates` |
| 204 | async function | `readCandidate` |
| 230 | function | `compareDesc` |
| 235 | async function | `applySortAndLimit` |
| 278 | async function | `readAllAndSort` |
| 309 | async function | `gatherProjectCandidates` |
| 406 | async function | `gatherAllCandidates` |
| 439 | export async function | `listSessionsImpl` |

### `utils/localInstaller.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | function | `getLocalInstallDir` |
| 22 | export function | `getLocalClaudePath` |
| 29 | export function | `isRunningFromLocalInstallation` |
| 38 | async function | `writeIfMissing` |
| 56 | export async function | `ensureLocalPackageEnvironment` |
| 97 | export async function | `installOrUpdateClaudePackage` |
| 144 | export async function | `localInstallationExists` |
| 156 | export function | `getShellType` |

### `utils/lockfile.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `Lockfile` |
| 18 | function | `getLockfile` |
| 26 | export function | `lock` |
| 33 | export function | `lockSync` |
| 37 | export function | `unlock` |
| 41 | export function | `check` |

### `utils/log.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export function | `getLogDisplayTitle` |
| 60 | export function | `dateToFilename` |
| 69 | function | `addToInMemoryErrorLog` |
| 82 | export type | `ErrorLogSink` |
| 91 | type | `QueuedErrorEvent` |
| 109 | export function | `attachErrorLogSink` |
| 154 | function constant | `isHardFailMode` |
| 158 | export function | `logError` |
| 201 | export function | `getInMemoryErrors` |
| 209 | export function | `loadErrorLogs` |
| 218 | export async function | `getErrorLogByIndex` |
| 231 | async function | `loadLogList` |
| 285 | function | `parseISOString` |
| 300 | export function | `logMCPError` |
| 314 | export function | `logMCPDebug` |
| 331 | export function | `captureAPIRequest` |
| 358 | export function | `_resetErrorLogForTesting` |

### `utils/logoV2Utils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export type | `LayoutMode` |
| 26 | export type | `LayoutDimensions` |
| 35 | export function | `getLayoutMode` |
| 43 | export function | `calculateLayoutDimensions` |
| 80 | export function | `calculateOptimalLeftWidth` |
| 97 | export function | `formatWelcomeMessage` |
| 108 | export function | `truncatePath` |
| 189 | export async function | `getRecentActivity` |
| 224 | export function | `getRecentActivitySync` |
| 231 | export function | `formatReleaseNoteForDisplay` |
| 242 | export function | `getLogoDisplayData` |
| 272 | export function | `formatModelAndBilling` |
| 312 | export function | `getRecentReleaseNotesSync` |

### `utils/mailbox.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export type | `MessageSource` |
| 5 | export type | `Message` |
| 14 | type | `Waiter` |
| 19 | export class | `Mailbox` |

### `utils/managedEnv.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | function | `withoutSSHTunnelVars` |
| 45 | function | `withoutHostManagedProviderVars` |
| 71 | function | `withoutCcdSpawnEnvKeys` |
| 85 | function | `filterSettingsEnv` |
| 124 | export function | `applySafeConfigEnvironmentVariables` |
| 187 | export function | `applyConfigEnvironmentVariables` |

### `utils/managedEnvConstants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 64 | export function | `isProviderManagedEnvVar` |
| 75 | export constant | `DANGEROUS_SHELL_SETTINGS` |
| 108 | export constant | `SAFE_ENV_VARS` |

### `utils/markdown.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export function | `configureMarked` |
| 36 | export function | `applyMarkdown` |
| 49 | export function | `formatToken` |
| 295 | function | `linkifyIssueReferences` |
| 310 | function | `numberToLetter` |
| 336 | function | `numberToRoman` |
| 347 | function | `getListNumber` |
| 366 | export function | `padAligned` |

### `utils/markdownConfigLoader.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export constant | `CLAUDE_CONFIG_DIRECTORIES` |
| 38 | export type | `ClaudeConfigDirectory` |
| 40 | export type | `MarkdownFile` |
| 52 | export function | `extractDescriptionFromMarkdown` |
| 77 | function | `parseToolListString` |
| 113 | export function | `parseAgentToolsFromFrontmatter` |
| 132 | export function | `parseSlashCommandToolsFromFrontmatter` |
| 159 | async function | `getFileIdentity` |
| 191 | function | `resolveStopBoundary` |
| 234 | export function | `getProjectDirsUpToHome` |
| 297 | export function constant | `loadMarkdownFilesForSubdir` |
| 451 | async function | `findMarkdownFilesNative` |
| 546 | async function | `loadMarkdownFiles` |

### `utils/mcp/dateTimeParser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `DateTimeParseResult` |
| 23 | export async function | `parseNaturalLanguageDateTime` |
| 117 | export function | `looksLikeISO8601` |

### `utils/mcp/elicitationValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `ValidationResult` |
| 43 | export function constant | `isEnumSchema` |
| 52 | export function | `isMultiSelectEnumSchema` |
| 67 | export function | `getMultiSelectValues` |
| 80 | export function | `getMultiSelectLabels` |
| 93 | export function | `getMultiSelectLabel` |
| 104 | export function | `getEnumValues` |
| 117 | export function | `getEnumLabels` |
| 130 | export function | `getEnumLabel` |
| 135 | function | `getZodSchema` |
| 225 | export function | `validateElicitationInput` |
| 245 | function constant | `hasStringFormat` |
| 258 | export function | `getFormatHint` |
| 293 | export function | `isDateTimeSchema` |
| 307 | export async function | `validateElicitationInputAsync` |

### `utils/mcpInstructionsDelta.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `McpInstructionsDelta` |
| 24 | export type | `ClientSideInstruction` |
| 37 | export function | `isMcpInstructionsDeltaEnabled` |
| 55 | export function | `getMcpInstructionsDelta` |

### `utils/mcpOutputStorage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `getFormatDescription` |
| 39 | export function | `getLargeOutputInstructions` |
| 66 | export function | `extensionForMimeType` |
| 125 | export function | `isBinaryContentType` |
| 138 | export type | `PersistBinaryResult` |
| 148 | export async function | `persistBinaryContent` |
| 181 | export function | `getBinaryBlobSavedMessage` |

### `utils/mcpValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export constant | `MCP_TOKEN_COUNT_THRESHOLD_FACTOR` |
| 15 | export constant | `IMAGE_TOKEN_ESTIMATE` |
| 26 | export function | `getMaxMcpOutputTokens` |
| 49 | export type | `MCPToolResult` |
| 51 | function | `isTextBlock` |
| 55 | function | `isImageBlock` |
| 59 | export function | `getContentSizeEstimate` |
| 77 | function | `getMaxMcpOutputChars` |
| 81 | function | `getTruncationMessage` |
| 87 | function | `truncateString` |
| 94 | async function | `truncateContentBlocks` |
| 151 | export async function | `mcpContentNeedsTruncation` |
| 180 | export async function | `truncateMcpContent` |
| 200 | export async function | `truncateMcpContentIfNeeded` |

### `utils/mcpWebSocketTransport.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | type | `WebSocketLike` |
| 22 | export class | `WebSocketTransport` |

### `utils/memoize.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `CacheEntry` |
| 11 | type | `MemoizedFunction` |
| 18 | type | `LRUMemoizedFunction` |
| 40 | export function | `memoizeWithTTL` |
| 120 | export function | `memoizeWithTTLAsync` |
| 234 | export function | `memoizeWithLRU` |

### `utils/memory/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `MEMORY_TYPE_VALUES` |
| 12 | export type | `MemoryType` |

### `utils/memory/versions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `projectIsInGitRepo` |

### `utils/memoryFileDetection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | function | `toPosix` |
| 31 | function | `toComparable` |
| 40 | export function | `detectSessionFileType` |
| 65 | export function | `detectSessionPatternType` |
| 87 | export function | `isAutoMemFile` |
| 94 | export type | `MemoryScope` |
| 106 | export function | `memoryScopeForPath` |
| 119 | function | `isAgentMemFile` |
| 133 | export function | `isAutoManagedMemoryFile` |
| 152 | export function | `isMemoryDirectory` |
| 215 | export function | `isShellCommandTargetingMemory` |
| 277 | export function | `isAutoManagedMemoryPattern` |

### `utils/messagePredicates.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `isHumanTurn` |

### `utils/messageQueueManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export type | `SetAppState` |
| 28 | function | `logOperation` |
| 58 | function | `notifySubscribers` |
| 71 | export constant | `subscribeToCommandQueue` |
| 78 | export function | `getCommandQueueSnapshot` |
| 90 | export function | `getCommandQueue` |
| 97 | export function | `getCommandQueueLength` |
| 104 | export function | `hasCommandsInQueue` |
| 113 | export function | `recheckCommandQueue` |
| 128 | export function | `enqueue` |
| 142 | export function | `enqueuePendingNotification` |
| 167 | export function | `dequeue` |
| 199 | export function | `dequeueAll` |
| 219 | export function | `peek` |
| 244 | export function | `dequeueAllMatching` |
| 273 | export function | `remove` |
| 298 | export function | `removeByFilter` |
| 322 | export function | `clearCommandQueue` |
| 334 | export function | `resetCommandQueue` |
| 347 | export function | `isPromptInputModeEditable` |
| 359 | export function | `isQueuedCommandEditable` |
| 368 | export function | `isQueuedCommandVisible` |
| 382 | function | `extractTextFromValue` |
| 390 | function | `extractImagesFromValue` |
| 415 | export type | `PopAllEditableResult` |
| 428 | export function | `popAllEditable` |
| 491 | export constant | `subscribeToPendingNotifications` |
| 494 | export function | `getPendingNotificationsSnapshot` |
| 499 | export constant | `hasPendingNotifications` |
| 502 | export constant | `getPendingNotificationsCount` |
| 505 | export constant | `recheckPendingNotifications` |
| 508 | export function | `dequeuePendingNotification` |
| 513 | export constant | `resetPendingNotifications` |
| 516 | export constant | `clearPendingNotifications` |
| 525 | export function | `getCommandsByMaxPriority` |
| 541 | export function | `isSlashCommand` |

### `utils/messages.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 89 | type | `HookAttachmentWithName` |
| 166 | function | `getTeammateMailbox` |
| 185 | export function | `withMemoryCorrectionHint` |
| 200 | export function | `deriveShortMessageId` |
| 207 | export constant | `INTERRUPT_MESSAGE` |
| 208 | export constant | `INTERRUPT_MESSAGE_FOR_TOOL_USE` |
| 210 | export constant | `CANCEL_MESSAGE` |
| 212 | export constant | `REJECT_MESSAGE` |
| 214 | export constant | `REJECT_MESSAGE_WITH_REASON_PREFIX` |
| 216 | export constant | `SUBAGENT_REJECT_MESSAGE` |
| 218 | export constant | `SUBAGENT_REJECT_MESSAGE_WITH_REASON_PREFIX` |
| 220 | export constant | `PLAN_REJECTION_PREFIX` |
| 226 | export constant | `DENIAL_WORKAROUND_GUIDANCE` |
| 234 | export function | `AUTO_REJECT_MESSAGE` |
| 237 | export function | `DONT_ASK_REJECT_MESSAGE` |
| 240 | export constant | `NO_RESPONSE_REQUESTED` |
| 246 | export constant | `SYNTHETIC_TOOL_RESULT_PLACEHOLDER` |
| 257 | export function | `isClassifierDenial` |
| 267 | export function | `buildYoloRejectionMessage` |
| 288 | export function | `buildClassifierUnavailableMessage` |
| 300 | export constant | `SYNTHETIC_MODEL` |
| 302 | export constant | `SYNTHETIC_MESSAGES` |
| 310 | export function | `isSyntheticMessage` |
| 321 | function | `isSyntheticApiErrorMessage` |
| 331 | export function | `getLastAssistantMessage` |
| 341 | export function | `hasToolCallsInLastAssistantTurn` |
| 355 | function | `baseCreateAssistantMessage` |
| 411 | export function | `createAssistantMessage` |
| 435 | export function | `createAssistantAPIErrorMessage` |
| 460 | export function | `createUserMessage` |
| 525 | export function | `prepareUserContent` |
| 545 | export function | `createUserInterruptionMessage` |
| 566 | export function | `createSyntheticUserCaveatMessage` |
| 576 | export function | `formatCommandInputTags` |
| 590 | export function | `createModelSwitchBreadcrumbs` |
| 603 | export function | `createProgressMessage` |
| 622 | export function | `createToolResultStopMessage` |
| 633 | export function | `extractTag` |
| 689 | export function | `isNotEmptyMessage` |
| 725 | export function | `deriveUUID` |
| 731 | export function | `normalizeMessages` |
| 734 | export function | `normalizeMessages` |
| 737 | export function | `normalizeMessages` |
| 740 | export function | `normalizeMessages` |
| 741 | export function | `normalizeMessages` |
| 825 | type | `ToolUseRequestMessage` |
| 829 | export function | `isToolUseRequestMessage` |
| 839 | type | `ToolUseResultMessage` |
| 843 | export function | `isToolUseResultMessage` |
| 855 | export function | `reorderMessagesInUI` |
| 1028 | function | `isHookAttachmentMessage` |
| 1044 | function | `getInProgressHookCount` |
| 1059 | function | `getResolvedHookCount` |
| 1079 | export function | `hasUnresolvedHooks` |
| 1098 | export function | `getToolResultIDs` |
| 1115 | export function | `getSiblingToolUseIDs` |
| 1146 | export type | `MessageLookups` |
| 1170 | export function | `buildMessageLookups` |
| 1343 | export constant | `EMPTY_LOOKUPS` |
| 1362 | export constant | `EMPTY_STRING_SET` |
| 1373 | export function | `buildSubagentLookups` |
| 1421 | export function | `getSiblingToolUseIDsFromLookup` |
| 1435 | export function | `getProgressMessagesFromLookup` |
| 1449 | export function | `hasUnresolvedHooksFromLookup` |
| 1461 | export function | `getToolUseIDs` |
| 1481 | export function | `reorderAttachmentsForAPI` |
| 1529 | export function | `isSystemLocalCommandMessage` |
| 1541 | function | `stripUnavailableToolReferencesFromUserMessage` |
| 1620 | function | `appendMessageTagToUserMessage` |
| 1677 | export function | `stripToolReferenceBlocksFromUserMessage` |
| 1742 | export function | `stripCallerFieldFromAssistantMessage` |
| 1778 | function | `contentHasToolReference` |
| 1797 | function | `ensureSystemReminderWrap` |
| 1835 | function | `smooshSystemReminderSiblings` |
| 1884 | function | `sanitizeErrorToolResultContent` |
| 1933 | function | `relocateToolReferenceSiblings` |
| 1989 | export function | `normalizeMessagesForAPI` |
| 2372 | export function | `mergeUserMessagesAndToolResults` |
| 2389 | export function | `mergeAssistantMessages` |
| 2402 | function | `isToolResultMessage` |
| 2411 | export function | `mergeUserMessages` |
| 2451 | function | `mergeAdjacentUserMessages` |
| 2470 | function | `hoistToolResults` |
| 2485 | function | `normalizeUserTextContent` |
| 2505 | function | `joinTextAtSeam` |
| 2517 | type | `ToolResultContentItem` |
| 2534 | function | `smooshIntoToolResult` |
| 2600 | export function | `mergeUserContentBlocks` |
| 2651 | export function | `normalizeContentFromAPI` |
| 2753 | export function | `isEmptyMessageText` |
| 2761 | export function | `stripPromptXMLTags` |
| 2765 | export function | `getToolUseID` |
| 2795 | export function | `filterUnresolvedToolUses` |
| 2843 | export function | `getAssistantMessageText` |
| 2861 | export function | `getUserMessageText` |
| 2873 | export function | `textForResubmit` |
| 2893 | export function | `extractTextContent` |
| 2903 | export function | `getContentText` |
| 2915 | export type | `StreamingToolUse` |
| 2921 | export type | `StreamingThinking` |
| 2930 | export function | `handleMessageFromStream` |
| 3097 | export function | `wrapInSystemReminder` |
| 3101 | export function | `wrapMessagesInSystemReminder` |
| 3136 | function | `getPlanModeInstructions` |
| 3156 | export constant | `PLAN_PHASE4_CONTROL` |
| 3190 | function | `getPlanPhase4Section` |
| 3207 | function | `getPlanModeV2Instructions` |
| 3299 | function | `getReadOnlyToolNames` |
| 3323 | function | `getPlanModeInterviewInstructions` |
| 3385 | function | `getPlanModeV2SparseInstructions` |
| 3399 | function | `getPlanModeV2SubAgentInstructions` |
| 3419 | function | `getAutoModeInstructions` |
| 3428 | function | `getAutoModeFullInstructions` |
| 3445 | function | `getAutoModeSparseInstructions` |
| 3453 | export function | `normalizeAttachmentForAPI` |
| 4288 | function | `createToolResultMessage` |
| 4325 | function | `createToolUseMessage` |
| 4335 | export function | `createSystemMessage` |
| 4354 | export function | `createPermissionRetryMessage` |
| 4369 | export function | `createBridgeStatusMessage` |
| 4385 | export function | `createScheduledTaskFireMessage` |
| 4398 | export function | `createStopHookSummaryMessage` |
| 4428 | export function | `createTurnDurationMessage` |
| 4447 | export function | `createAwaySummaryMessage` |
| 4460 | export function | `createMemorySavedMessage` |
| 4473 | export function | `createAgentsKilledMessage` |
| 4483 | export function | `createApiMetricsMessage` |
| 4516 | export function | `createCommandInputMessage` |
| 4530 | export function | `createCompactBoundaryMessage` |
| 4557 | export function | `createMicrocompactBoundaryMessage` |
| 4585 | export function | `createSystemAPIErrorMessage` |
| 4608 | export function | `isCompactBoundaryMessage` |
| 4618 | export function | `findLastCompactBoundaryIndex` |
| 4643 | export function | `getMessagesAfterCompactBoundary` |
| 4658 | export function | `shouldShowUserMessage` |
| 4679 | export function | `isThinkingMessage` |
| 4691 | export function | `countToolCalls` |
| 4719 | export function | `hasSuccessfulToolCall` |
| 4763 | type | `ThinkingBlockType` |
| 4771 | function | `isThinkingBlock` |
| 4781 | function | `filterTrailingThinkingFromLastAssistant` |
| 4835 | function | `hasOnlyWhitespaceTextContent` |
| 4869 | export function | `filterWhitespaceOnlyAssistantMessages` |
| 4872 | export function | `filterWhitespaceOnlyAssistantMessages` |
| 4875 | export function | `filterWhitespaceOnlyAssistantMessages` |
| 4933 | function | `ensureNonEmptyAssistantContent` |
| 4991 | export function | `filterOrphanedThinkingOnlyMessages` |
| 4994 | export function | `filterOrphanedThinkingOnlyMessages` |
| 4997 | export function | `filterOrphanedThinkingOnlyMessages` |
| 5066 | export function | `stripSignatureBlocks` |
| 5105 | export function | `createToolUseSummaryMessage` |
| 5133 | export function | `ensureToolResultPairing` |
| 5466 | export function | `stripAdvisorBlocks` |
| 5496 | export function | `wrapCommandText` |

### `utils/messages/mappers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export function | `toInternalMessages` |
| 76 | type | `SDKCompactMetadata` |
| 78 | export function | `toSDKCompactMetadata` |
| 98 | export function | `fromSDKCompactMetadata` |
| 115 | export function | `toSDKMessages` |
| 196 | export function | `localCommandOutputToSDKAssistantMessage` |
| 221 | export function | `toSDKRateLimitInfo` |
| 260 | function | `normalizeAssistantMessageForSDK` |

### `utils/messages/systemInit.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export function | `sdkCompatToolName` |
| 27 | type | `CommandLike` |
| 29 | export type | `SystemInitInputs` |
| 53 | export function | `buildSystemInitMessage` |

### `utils/model/agent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export constant | `AGENT_MODEL_OPTIONS` |
| 13 | export type | `AgentModelAlias` |
| 15 | export type | `AgentModelOption` |
| 25 | export function | `getDefaultSubagentModel` |
| 37 | export function | `getAgentModel` |
| 110 | function | `aliasMatchesParentTier` |
| 124 | export function | `getAgentModelDisplay` |
| 134 | export function | `getAgentModelOptions` |

### `utils/model/aliases.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `MODEL_ALIASES` |
| 10 | export type | `ModelAlias` |
| 12 | export function | `isModelAlias` |
| 21 | export constant | `MODEL_FAMILY_ALIASES` |
| 23 | export function | `isModelFamilyAlias` |

### `utils/model/antModels.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `AntModel` |
| 18 | export type | `AntModelSwitchCalloutConfig` |
| 24 | export type | `AntModelOverrideConfig` |
| 34 | export function | `getAntModelOverrideConfig` |
| 44 | export function | `getAntModels` |
| 51 | export function | `resolveAntModel` |

### `utils/model/bedrock.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function constant | `getBedrockInferenceProfiles` |
| 43 | export function | `findFirstMatch` |
| 50 | async function | `createBedrockClient` |
| 96 | export async function | `createBedrockRuntimeClient` |
| 141 | export function constant | `getInferenceProfileBackingModel` |
| 181 | export function | `isFoundationModel` |
| 199 | export function | `extractModelIdFromArn` |
| 210 | export type | `BedrockRegionPrefix` |
| 222 | export function | `getBedrockRegionPrefix` |
| 248 | export function | `applyBedrockRegionPrefix` |

### `utils/model/check1mAccess.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | function | `isExtraUsageEnabled` |
| 46 | export function | `checkOpus1mAccess` |
| 60 | export function | `checkSonnet1mAccess` |

### `utils/model/configs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `ModelConfig` |
| 9 | export constant | `CLAUDE_3_7_SONNET_CONFIG` |
| 16 | export constant | `CLAUDE_3_5_V2_SONNET_CONFIG` |
| 23 | export constant | `CLAUDE_3_5_HAIKU_CONFIG` |
| 30 | export constant | `CLAUDE_HAIKU_4_5_CONFIG` |
| 37 | export constant | `CLAUDE_SONNET_4_CONFIG` |
| 44 | export constant | `CLAUDE_SONNET_4_5_CONFIG` |
| 51 | export constant | `CLAUDE_OPUS_4_CONFIG` |
| 58 | export constant | `CLAUDE_OPUS_4_1_CONFIG` |
| 65 | export constant | `CLAUDE_OPUS_4_5_CONFIG` |
| 72 | export constant | `CLAUDE_OPUS_4_6_CONFIG` |
| 79 | export constant | `CLAUDE_SONNET_4_6_CONFIG` |
| 87 | export constant | `ALL_MODEL_CONFIGS` |
| 101 | export type | `ModelKey` |
| 104 | export type | `CanonicalModelId` |
| 108 | export constant | `CANONICAL_MODEL_IDS` |
| 113 | export constant | `CANONICAL_ID_TO_KEY` |

### `utils/model/contextWindowUpgradeCheck.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | function | `getAvailableUpgrade` |
| 35 | export function | `getUpgradeMessage` |

### `utils/model/deprecation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | type | `DeprecatedModelInfo` |
| 15 | type | `NotDeprecatedInfo` |
| 19 | type | `DeprecationInfo` |
| 21 | type | `DeprecationEntry` |
| 66 | function | `getDeprecatedModelInfo` |
| 88 | export function | `getModelDeprecationWarning` |

### `utils/model/model.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export type | `ModelShortName` |
| 33 | export type | `ModelName` |
| 34 | export type | `ModelSetting` |
| 36 | export function | `getSmallFastModel` |
| 40 | export function | `isNonCustomOpusModel` |
| 61 | export function | `getUserSpecifiedModelSetting` |
| 92 | export function | `getMainLoopModel` |
| 100 | export function | `getBestModel` |
| 105 | export function | `getDefaultOpusModel` |
| 119 | export function | `getDefaultSonnetModel` |
| 131 | export function | `getDefaultHaikuModel` |
| 145 | export function | `getRuntimeMainLoopModel` |
| 178 | export function | `getDefaultMainLoopModelSetting` |
| 206 | export function | `getDefaultMainLoopModel` |
| 217 | export function | `firstPartyNameToCanonical` |
| 279 | export function | `getCanonicalName` |
| 286 | export function | `getClaudeAiUserDefaultModelDescription` |
| 298 | export function | `renderDefaultModelSetting` |
| 307 | export function | `getOpus46PricingSuffix` |
| 314 | export function | `isOpus1mMergeEnabled` |
| 334 | export function | `renderModelSetting` |
| 349 | export function | `getPublicModelDisplayName` |
| 386 | function | `maskModelCodename` |
| 395 | export function | `renderModelName` |
| 425 | export function | `getPublicModelName` |
| 445 | export function | `parseUserSpecifiedModel` |
| 523 | export function | `resolveSkillModelOverride` |
| 545 | function | `isLegacyOpusFirstParty` |
| 552 | export function | `isLegacyModelRemapEnabled` |
| 556 | export function | `modelDisplayString` |
| 570 | export function | `getMarketingNameForModel` |
| 616 | export function | `normalizeModelStringForAPI` |

### `utils/model/modelAllowlist.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | function | `modelBelongsToFamily` |
| 27 | function | `prefixMatchesModel` |
| 39 | function | `modelMatchesVersionPrefix` |
| 65 | function | `familyHasSpecificEntries` |
| 100 | export function | `isModelAllowed` |

### `utils/model/modelCapabilities.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export type | `ModelCapability` |
| 38 | function | `getCacheDir` |
| 42 | function | `getCachePath` |
| 46 | function | `isModelCapabilitiesEligible` |
| 54 | function | `sortForMatching` |
| 61 | function constant | `loadCache` |
| 75 | export function | `getModelCapability` |
| 85 | export async function | `refreshModelCapabilities` |

### `utils/model/modelOptions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export type | `ModelOption` |
| 45 | export function | `getDefaultOptionForUser` |
| 76 | function | `getCustomSonnetOption` |
| 96 | function | `getSonnet46Option` |
| 107 | function | `getCustomOpusOption` |
| 124 | function | `getOpus41Option` |
| 133 | function | `getOpus46Option` |
| 143 | export function | `getSonnet46_1MOption` |
| 154 | export function | `getOpus46_1MOption` |
| 165 | function | `getCustomHaikuOption` |
| 181 | function | `getHaiku45Option` |
| 192 | function | `getHaiku35Option` |
| 203 | function | `getHaikuOption` |
| 211 | function | `getMaxOpusOption` |
| 219 | export function | `getMaxSonnet46_1MOption` |
| 229 | export function | `getMaxOpus46_1MOption` |
| 238 | function | `getMergedOpus1MOption` |
| 261 | function | `getOpusPlanOption` |
| 271 | function | `getModelOptionsBase` |
| 385 | function | `getModelFamilyInfo` |
| 431 | function | `getKnownModelOption` |
| 461 | export function | `getModelOptions` |
| 531 | function | `filterModelOptionsByAllowlist` |

### `utils/model/modelStrings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export type | `ModelStrings` |
| 25 | function | `getBuiltinModelStrings` |
| 33 | async function | `getBedrockModelStrings` |
| 63 | function | `applyModelOverrides` |
| 84 | export function | `resolveOverriddenModel` |
| 118 | function | `initModelStrings` |
| 136 | export function | `getModelStrings` |
| 152 | export async function | `ensureModelStringsInitialized` |

### `utils/model/modelSupportOverrides.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `ModelCapabilityOverride` |
| 30 | export function constant | `get3PModelCapabilityOverride` |

### `utils/model/providers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `APIProvider` |
| 6 | export function | `getAPIProvider` |
| 16 | export function | `getAPIProviderForStatsig` |
| 25 | export function | `isFirstPartyAnthropicBaseUrl` |

### `utils/model/validateModel.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export async function | `validateModel` |
| 84 | function | `handleValidationError` |
| 144 | function | `get3PFallbackSuggestion` |

### `utils/modelCost.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export type | `ModelCosts` |
| 36 | export constant | `COST_TIER_3_15` |
| 45 | export constant | `COST_TIER_15_75` |
| 54 | export constant | `COST_TIER_5_25` |
| 63 | export constant | `COST_TIER_30_150` |
| 72 | export constant | `COST_HAIKU_35` |
| 81 | export constant | `COST_HAIKU_45` |
| 94 | export function | `getOpus46CostTier` |
| 104 | export constant | `MODEL_COSTS` |
| 131 | function | `tokensToUSDCost` |
| 144 | export function | `getModelCosts` |
| 166 | function | `trackUnknownModelCost` |
| 177 | export function | `calculateUSDCost` |
| 186 | export function | `calculateCostFromTokens` |
| 204 | function | `formatPrice` |
| 217 | export function | `formatModelPricing` |
| 226 | export function | `getModelPricingString` |

### `utils/modifiers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export type | `ModifierKey` |
| 9 | export function | `prewarmModifiers` |
| 27 | export function | `isModifierPressed` |

### `utils/mtls.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `MTLSConfig` |
| 16 | export type | `TLSConfig` |
| 23 | export function constant | `getMTLSConfig` |
| 78 | export function constant | `getMTLSAgent` |
| 100 | export function | `getWebSocketTLSOptions` |
| 117 | export function | `getTLSFetchOptions` |
| 157 | export function | `clearMTLSCache` |
| 166 | export function | `configureGlobalMTLS` |

### `utils/nativeInstaller/download.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export constant | `ARTIFACTORY_REGISTRY_URL` |
| 30 | export async function | `getLatestVersionFromArtifactory` |
| 74 | export async function | `getLatestVersionFromBinaryRepo` |
| 112 | export async function | `getLatestVersion` |
| 151 | export async function | `downloadVersionFromArtifactory` |
| 275 | function | `getStallTimeoutMs` |
| 282 | class | `StallTimeoutError` |
| 293 | async function | `downloadAndVerifyBinary` |
| 382 | export async function | `downloadVersionFromBinaryRepo` |
| 487 | export async function | `downloadVersion` |
| 522 | export constant | `STALL_TIMEOUT_MS` |
| 523 | export constant | `_downloadAndVerifyBinaryForTesting` |

### `utils/nativeInstaller/index.ts`

- No top-level declarations detected by the generator.

### `utils/nativeInstaller/installer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 74 | export constant | `VERSION_RETENTION_COUNT` |
| 81 | export type | `SetupMessage` |
| 87 | export function | `getPlatform` |
| 111 | export function | `getBinaryName` |
| 115 | function | `getBaseDirectories` |
| 134 | async function | `isPossibleClaudeBinary` |
| 153 | async function | `getVersionPaths` |
| 181 | async function | `tryWithVersionLock` |
| 300 | async function | `atomicMoveToInstallPath` |
| 328 | async function | `installVersionFromPackage` |
| 385 | async function | `installVersionFromBinary` |
| 424 | async function | `installVersion` |
| 441 | async function | `performVersionUpdate` |
| 490 | async function | `versionIsAvailable` |
| 495 | async function | `updateLatest` |
| 623 | export async function | `removeDirectoryIfEmpty` |
| 639 | async function | `updateSymlink` |
| 800 | export async function | `checkInstall` |
| 942 | type | `InstallLatestResult` |
| 956 | export function | `installLatest` |
| 976 | async function | `installLatestImpl` |
| 1018 | async function | `getVersionFromSymlink` |
| 1033 | function | `getLockFilePathFromVersionPath` |
| 1048 | export async function | `lockCurrentVersion` |
| 1158 | function | `logLockAcquisitionError` |
| 1171 | async function | `forceRemoveLock` |
| 1184 | export async function | `cleanupOldVersions` |
| 1446 | async function | `isNpmSymlink` |
| 1465 | export async function | `removeInstalledSymlink` |
| 1492 | export async function | `cleanupShellAliases` |
| 1525 | async function | `manualRemoveNpmPackage` |
| 1609 | async function | `attemptNpmUninstall` |
| 1656 | export async function | `cleanupNpmInstallations` |

### `utils/nativeInstaller/packageManagers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `PackageManager` |
| 29 | export function constant | `getOsRelease` |
| 45 | function | `isDistroFamily` |
| 62 | export function | `detectMise` |
| 81 | export function | `detectAsdf` |
| 103 | export function | `detectHomebrew` |
| 133 | export function | `detectWinget` |
| 167 | export async function constant | `detectPacman` |
| 200 | export async function constant | `detectDeb` |
| 233 | export async function constant | `detectRpm` |
| 267 | export async function constant | `detectApk` |
| 302 | export async function constant | `getPackageManager` |

### `utils/nativeInstaller/pidLock.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | export function | `isPidBasedLockingEnabled` |
| 54 | export type | `VersionLockContent` |
| 64 | export type | `LockInfo` |
| 82 | export function | `isProcessRunning` |
| 101 | function | `isClaudeProcess` |
| 137 | export function | `readLockContent` |
| 164 | export function | `isLockActive` |
| 210 | function | `writeLockFile` |
| 238 | export async function | `tryAcquireLock` |
| 299 | export async function | `acquireProcessLifetimeLock` |
| 330 | export async function | `withLock` |
| 352 | export function | `getAllLockInfo` |
| 394 | export function | `cleanupStaleLocks` |

### `utils/notebook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | function | `isLargeOutputs` |
| 34 | function | `processOutputText` |
| 41 | function | `extractImage` |
| 59 | function | `processOutput` |
| 83 | function | `processCell` |
| 119 | function | `cellContentToToolResult` |
| 134 | function | `cellOutputToToolResult` |
| 155 | function | `getToolResultFromCell` |
| 164 | export async function | `readNotebook` |
| 188 | export function | `mapNotebookCellsToToolResult` |
| 217 | export function | `parseCellId` |

### `utils/objectGroupBy.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `objectGroupBy` |

### `utils/pasteStore.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | function | `getPasteStoreDir` |
| 21 | export function | `hashPastedText` |
| 28 | function | `getPastePath` |
| 37 | export async function | `storePastedText` |
| 59 | export async function | `retrievePastedText` |
| 76 | export async function | `cleanupOldPastes` |

### `utils/path.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export function | `expandPath` |
| 95 | export function | `toRelativePath` |
| 109 | export function | `getDirectoryForPath` |
| 133 | export function | `containsPathTraversal` |
| 149 | export function | `normalizePathForConfigKey` |

### `utils/pdf.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export type | `PDFError` |
| 25 | export type | `PDFResult` |
| 34 | export async function | `readPDF` |
| 119 | export async function | `getPDFPageCount` |
| 137 | export type | `PDFExtractPagesResult` |
| 152 | export function | `resetPdftoppmCache` |
| 160 | export async function | `isPdftoppmAvailable` |
| 179 | export async function | `extractPDFPages` |

### `utils/pdfUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `DOCUMENT_EXTENSIONS` |
| 16 | export function | `parsePDFPageRange` |
| 59 | export function | `isPDFSupported` |
| 67 | export function | `isPDFExtension` |

### `utils/peerAddress.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `parseAddress` |

### `utils/permissions/autoModeState.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `setAutoModeActive` |
| 15 | export function | `isAutoModeActive` |
| 19 | export function | `setAutoModeFlagCli` |
| 23 | export function | `getAutoModeFlagCli` |
| 27 | export function | `setAutoModeCircuitBroken` |
| 31 | export function | `isAutoModeCircuitBroken` |
| 35 | export function | `_resetForTesting` |

### `utils/permissions/bashClassifier.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `PROMPT_PREFIX` |
| 5 | export type | `ClassifierResult` |
| 12 | export type | `ClassifierBehavior` |
| 14 | export function | `extractPromptDescription` |
| 20 | export function | `createPromptRuleContent` |
| 24 | export function | `isClassifierPermissionsEnabled` |
| 28 | export function | `getBashPromptDenyDescriptions` |
| 32 | export function | `getBashPromptAskDescriptions` |
| 36 | export function | `getBashPromptAllowDescriptions` |
| 40 | export async function | `classifyBashCommand` |
| 55 | export async function | `generateGenericDescription` |

### `utils/permissions/bypassPermissionsKillswitch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export async function | `checkAndDisableBypassPermissionsIfNeeded` |
| 53 | export function | `resetBypassPermissionsCheck` |
| 57 | export function | `useKickOffCheckAndDisableBypassPermissionsIfNeeded` |
| 74 | export async function | `checkAndDisableAutoModeIfNeeded` |
| 123 | export function | `resetAutoModeGateCheck` |
| 127 | export function | `useKickOffCheckAndDisableAutoModeIfNeeded` |

### `utils/permissions/classifierDecision.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 96 | export function | `isAutoModeAllowlistedTool` |

### `utils/permissions/classifierShared.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `extractToolUseBlock` |
| 30 | export function | `parseClassifierResponse` |

### `utils/permissions/dangerousPatterns.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export constant | `CROSS_PLATFORM_CODE_EXEC` |
| 44 | export constant | `DANGEROUS_BASH_PATTERNS` |

### `utils/permissions/denialTracking.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `DenialTrackingState` |
| 12 | export constant | `DENIAL_LIMITS` |
| 17 | export function | `createDenialTrackingState` |
| 24 | export function | `recordDenial` |
| 32 | export function | `recordSuccess` |
| 40 | export function | `shouldFallbackToPrompting` |

### `utils/permissions/filesystem.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 57 | export constant | `DANGEROUS_FILES` |
| 74 | export constant | `DANGEROUS_DIRECTORIES` |
| 90 | export function | `normalizeCaseForComparison` |
| 101 | export function | `getClaudeSkillScope` |

### `utils/permissions/getNextPermissionMode.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | function | `canCycleToAuto` |
| 34 | export function | `getNextPermissionMode` |
| 88 | export function | `cyclePermissionMode` |

### `utils/permissions/pathValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export type | `FileOperationType` |
| 29 | export type | `PathCheckResult` |
| 34 | export type | `ResolvedPathCheckResult` |
| 38 | export function | `formatDirectoryList` |
| 57 | export function | `getGlobBaseDirectory` |
| 80 | export function | `expandTilde` |
| 101 | export function | `isPathInSandboxWriteAllowlist` |
| 128 | function constant | `getResolvedSandboxConfigPath` |
| 141 | export function | `isPathAllowed` |
| 269 | export function | `validateGlobPattern` |
| 331 | export function | `isDangerousRemovalPath` |

### `utils/permissions/permissionExplainer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export type | `RiskLevel` |
| 28 | export type | `PermissionExplanation` |
| 35 | type | `GenerateExplanationParams` |
| 86 | function | `formatToolInput` |
| 102 | function | `extractConversationContext` |
| 139 | export function | `isPermissionExplainerEnabled` |
| 147 | export async function | `generatePermissionExplanation` |

### `utils/permissions/PermissionMode.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export constant | `permissionModeSchema` |
| 22 | export constant | `externalPermissionModeSchema` |
| 26 | type | `ModeColorKey` |
| 34 | type | `PermissionModeConfig` |
| 97 | export function | `isExternalPermissionMode` |
| 107 | function | `getModeConfig` |
| 111 | export function | `toExternalPermissionMode` |
| 117 | export function | `permissionModeFromString` |
| 123 | export function | `permissionModeTitle` |
| 127 | export function | `isDefaultMode` |
| 131 | export function | `permissionModeShortTitle` |
| 135 | export function | `permissionModeSymbol` |
| 139 | export function | `getModeColor` |

### `utils/permissions/PermissionPromptToolResultSchema.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export constant | `inputSchema` |
| 28 | export type | `Input` |
| 75 | export constant | `outputSchema` |
| 79 | export type | `Output` |
| 84 | export function | `permissionPromptToolResultToPermissionDecision` |

### `utils/permissions/PermissionResult.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `getRuleBehaviorDescription` |

### `utils/permissions/PermissionRule.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export constant | `permissionBehaviorSchema` |
| 35 | export constant | `permissionRuleValueSchema` |

### `utils/permissions/permissionRuleParser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `normalizeLegacyToolName` |
| 35 | export function | `getLegacyToolNames` |
| 55 | export function | `escapeRuleContent` |
| 74 | export function | `unescapeRuleContent` |
| 93 | export function | `permissionRuleValueFromString` |
| 144 | export function | `permissionRuleValueToString` |
| 158 | function | `findFirstUnescapedChar` |
| 181 | function | `findLastUnescapedChar` |

### `utils/permissions/permissions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 116 | export function | `permissionRuleSourceDisplayString` |
| 122 | export function | `getAllowRules` |
| 137 | export function | `createPermissionRequestMessage` |
| 213 | export function | `getDenyRules` |
| 223 | export function | `getAskRules` |
| 238 | function | `toolMatchesRule` |
| 275 | export function | `toolAlwaysAllowedRule` |
| 287 | export function | `getDenyRuleForTool` |
| 297 | export function | `getAskRuleForTool` |
| 308 | export function | `getDenyRuleForAgent` |
| 325 | export function | `filterDeniedAgents` |
| 349 | export function | `getRuleByContentsForTool` |
| 362 | export function | `getRuleByContentsForToolName` |
| 400 | async function | `runPermissionRequestHooksForHeadlessAgent` |
| 473 | export function constant | `hasPermissionsToUseTool` |
| 963 | function | `persistDenialState` |
| 984 | function | `handleDenialLimitExceeded` |
| 1071 | export async function | `checkRuleBasedPermissions` |
| 1158 | async function | `hasPermissionsToUseToolInner` |
| 1321 | type | `EditPermissionRuleArgs` |
| 1329 | export async function | `deletePermissionRule` |
| 1375 | function | `convertRulesToUpdates` |
| 1408 | export function | `applyPermissionRulesToPermissionContext` |
| 1419 | export function | `syncPermissionRulesFromDisk` |
| 1477 | function | `getUpdatedInputOrFallback` |

### `utils/permissions/permissionSetup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 94 | export function | `isDangerousBashPermission` |
| 157 | export function | `isDangerousPowerShellPermission` |
| 240 | export function | `isDangerousTaskPermission` |
| 247 | function | `formatPermissionSource` |
| 258 | export type | `DangerousPermissionInfo` |
| 272 | function | `isDangerousClassifierPermission` |
| 295 | export function | `findDangerousClassifierPermissions` |
| 351 | export function | `isOverlyBroadBashAllowRule` |
| 365 | export function | `isOverlyBroadPowerShellAllowRule` |
| 379 | export function | `findOverlyBroadBashPermissions` |
| 417 | export function | `findOverlyBroadPowerShellPermissions` |
| 456 | function | `isPermissionUpdateDestination` |
| 472 | export function | `removeDangerousPermissions` |
| 510 | export function | `stripDangerousPermissionsForAutoMode` |
| 561 | export function | `restoreDangerousPermissions` |
| 597 | export function | `transitionPermissionMode` |
| 652 | export function | `parseBaseToolsFromCLI` |
| 670 | function | `isSymlinkTo` |
| 689 | export function | `initialPermissionModeFromCLI` |
| 813 | export function | `parseToolListFromCLI` |
| 872 | export async function | `initializeToolPermissionContext` |
| 1035 | export type | `AutoModeGateCheckResult` |
| 1045 | export type | `AutoModeUnavailableReason` |
| 1047 | export function | `getAutoModeUnavailableNotification` |
| 1078 | export async function | `verifyAutoModeGateAccess` |
| 1265 | export function | `shouldDisableBypassPermissions` |
| 1269 | function | `isAutoModeDisabledBySettings` |
| 1283 | export function | `isAutoModeGateEnabled` |
| 1294 | export function | `getAutoModeUnavailableReason` |
| 1311 | export type | `AutoModeEnabledState` |
| 1315 | function | `parseAutoModeEnabledState` |
| 1328 | export function | `getAutoModeEnabledState` |
| 1344 | export function | `getAutoModeEnabledStateIfCached` |
| 1362 | export function | `hasAutoModeOptInAnySource` |
| 1371 | export function | `isBypassPermissionsModeDisabled` |
| 1389 | export function | `createDisabledBypassPermissionsContext` |
| 1411 | export async function | `checkAndDisableBypassPermissions` |
| 1433 | export function | `isDefaultPermissionModeAuto` |
| 1446 | export function | `shouldPlanUseAutoMode` |
| 1462 | export function | `prepareContextForPlanMode` |
| 1502 | export function | `transitionPlanAutoMode` |

### `utils/permissions/permissionsLoader.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `shouldAllowManagedPermissionRulesOnly` |
| 42 | export function | `shouldShowAlwaysAllowOptions` |
| 61 | function | `getSettingsForSourceLenient_FOR_EDITING_ONLY_NOT_FOR_READING` |
| 91 | function | `settingsJsonToRules` |
| 120 | export function | `loadAllPermissionRulesFromDisk` |
| 140 | export function | `getPermissionRulesForSource` |
| 147 | export type | `PermissionRuleFromEditableSettings` |
| 163 | export function | `deletePermissionRuleFromSettings` |
| 218 | function | `getEmptyPermissionSettingsJson` |
| 229 | export function | `addPermissionRulesToSettings` |

### `utils/permissions/PermissionUpdate.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export function | `extractRules` |
| 45 | export function | `hasRules` |
| 55 | export function | `applyPermissionUpdate` |
| 196 | export function | `applyPermissionUpdates` |
| 208 | export function | `supportsPersistence` |
| 222 | export function | `persistPermissionUpdate` |
| 349 | export function | `persistPermissionUpdates` |
| 361 | export function | `createReadRuleSuggestion` |

### `utils/permissions/PermissionUpdateSchema.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export constant | `permissionUpdateDestinationSchema` |
| 42 | export constant | `permissionUpdateSchema` |

### `utils/permissions/shadowedRuleDetection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export type | `ShadowType` |
| 19 | export type | `UnreachableRule` |
| 30 | export type | `DetectUnreachableRulesOptions` |
| 43 | type | `ShadowResult` |
| 61 | export function | `isSharedSettingSource` |
| 72 | function | `formatSource` |
| 79 | function | `generateFixSuggestion` |
| 111 | function | `isAllowRuleShadowedByAskRule` |
| 160 | function | `isAllowRuleShadowedByDenyRule` |
| 193 | export function | `detectUnreachableRules` |

### `utils/permissions/shellRuleMatching.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export type | `ShellPermissionRule` |
| 43 | export function | `permissionRuleExtractPrefix` |
| 54 | export function | `hasWildcards` |
| 90 | export function | `matchWildcardPattern` |
| 159 | export function | `parsePermissionRule` |
| 189 | export function | `suggestionForExactCommand` |
| 211 | export function | `suggestionForPrefix` |

### `utils/permissions/yoloClassifier.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 50 | function | `txtRequire` |
| 71 | function | `isUsingExternalPermissions` |
| 85 | export type | `AutoModeRules` |
| 100 | export function | `getDefaultExternalAutoModeRules` |
| 108 | function | `extractTaggedBullets` |
| 125 | export function | `buildDefaultExternalSystemPrompt` |
| 144 | function | `getAutoModeDumpDir` |
| 153 | async function | `maybeDumpAutoMode` |
| 186 | export function | `getAutoModeClassifierErrorDumpPath` |
| 200 | export function | `getAutoModeClassifierTranscript` |
| 213 | async function | `dumpErrorPrompts` |
| 260 | export constant | `YOLO_CLASSIFIER_TOOL_NAME` |
| 287 | type | `TranscriptBlock` |
| 291 | export type | `TranscriptEntry` |
| 302 | export function | `buildTranscriptEntries` |
| 362 | type | `ToolLookup` |
| 364 | function | `buildToolLookup` |
| 384 | function | `toCompactBlock` |
| 426 | function | `toCompact` |
| 434 | export function | `buildTranscriptForClassifier` |
| 460 | function | `buildClaudeMdMessage` |
| 484 | export async function | `buildYoloSystemPrompt` |
| 567 | function | `stripThinking` |
| 578 | function | `parseXmlBlock` |
| 590 | function | `parseXmlReason` |
| 601 | function | `parseXmlThinking` |
| 609 | function | `extractUsage` |
| 624 | function | `extractRequestId` |
| 633 | function | `combineUsage` |
| 648 | function | `replaceOutputFormatWithXml` |
| 683 | function | `getClassifierThinkingConfig` |
| 711 | async function | `classifyYoloActionXml` |
| 1012 | export async function | `classifyYoloAction` |
| 1308 | type | `TwoStageMode` |
| 1310 | type | `AutoModeConfig` |
| 1334 | function | `getClassifierModel` |
| 1353 | function | `resolveTwoStageClassifier` |
| 1374 | function | `isTwoStageClassifierEnabled` |
| 1379 | function | `isJsonlTranscriptEnabled` |
| 1413 | type | `AutoModeOutcome` |
| 1425 | function | `logAutoModeOutcome` |
| 1463 | function | `detectPromptTooLong` |
| 1477 | function | `getTwoStageMode` |
| 1487 | export function | `formatActionForClassifier` |

### `utils/planModeV2.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `getPlanModeV2AgentCount` |
| 31 | export function | `getPlanModeV2ExploreAgentCount` |
| 50 | export function | `isPlanModeInterviewPhaseEnabled` |
| 64 | export type | `PewterLedgerVariant` |
| 88 | export function | `getPewterLedgerVariant` |

### `utils/plans.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export function | `getPlanSlug` |
| 54 | export function | `setPlanSlug` |
| 62 | export function | `clearPlanSlug` |
| 71 | export function | `clearAllPlanSlugs` |
| 79 | export function constant | `getPlansDirectory` |
| 119 | export function | `getPlanFilePath` |
| 135 | export function | `getPlan` |
| 149 | function | `getSlugFromLog` |
| 164 | export async function | `copyPlanForResume` |
| 239 | export async function | `copyPlanForFork` |
| 279 | function | `recoverPlanFromMessages` |
| 332 | function | `findFileSnapshotEntry` |
| 360 | export async function | `persistFileSnapshotIfRemote` |

### `utils/platform.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `Platform` |
| 9 | export constant | `SUPPORTED_PLATFORMS` |
| 11 | export function constant | `getPlatform` |
| 51 | export function constant | `getWslVersion` |
| 81 | export type | `LinuxDistroInfo` |
| 87 | export function constant | `getLinuxDistroInfo` |
| 129 | export async function | `detectVcs` |

### `utils/plugins/addDirPluginSettings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `ExtraKnownMarketplace` |
| 34 | export function | `getAddDirEnabledPlugins` |
| 56 | export function | `getAddDirExtraMarketplaces` |

### `utils/plugins/cacheUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export function | `clearAllPluginCaches` |
| 44 | export function | `clearAllCaches` |
| 56 | export async function | `markPluginVersionOrphaned` |
| 74 | export async function | `cleanupOrphanedPluginVersionsInBackground` |
| 118 | function | `getOrphanedAtPath` |
| 122 | async function | `removeOrphanedAtMarker` |
| 133 | function | `getInstalledVersionPaths` |
| 149 | async function | `processOrphanedPluginVersion` |
| 179 | async function | `removeIfEmpty` |
| 189 | async function | `readSubdirs` |

### `utils/plugins/dependencyResolver.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export function | `qualifyDependency` |
| 53 | export type | `DependencyLookupResult` |
| 58 | export type | `ResolutionResult` |
| 95 | export async function | `resolveDependencyClosure` |
| 177 | export function | `verifyAndDemote` |
| 244 | export function | `findReverseDependents` |
| 275 | export function | `getEnabledPluginIdsForScope` |
| 289 | export function | `formatDependencyCountSuffix` |
| 300 | export function | `formatReverseDependentsSuffix` |

### `utils/plugins/fetchTelemetry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export type | `PluginFetchSource` |
| 29 | export type | `PluginFetchOutcome` |
| 54 | function | `extractHost` |
| 75 | function | `isOfficialRepo` |
| 79 | export function | `logPluginFetch` |
| 108 | export function | `classifyFetchError` |

### `utils/plugins/gitAvailability.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | async function | `isCommandAvailable` |
| 42 | export async function constant | `checkGitAvailable` |
| 59 | export function | `markGitUnavailable` |
| 67 | export function | `clearGitAvailabilityCache` |

### `utils/plugins/headlessPluginInstall.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 43 | export async function | `installPluginsForHeadless` |

### `utils/plugins/hintRecommendation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 41 | export type | `PluginHintRecommendation` |
| 65 | export function | `maybeRecordPluginHint` |
| 94 | export function | `_resetHintRecommendationForTesting` |
| 103 | export async function | `resolvePluginHint` |
| 141 | export function | `markHintPluginShown` |
| 156 | export function | `disableHintRecommendations` |

### `utils/plugins/installCounts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | type | `InstallCountsCache` |
| 44 | type | `GitHubStatsResponse` |
| 54 | function | `getInstallCountsCachePath` |
| 62 | async function | `loadInstallCountsCache` |
| 149 | async function | `saveInstallCountsCache` |
| 184 | async function | `fetchInstallCountsFromGitHub` |
| 225 | export async function | `getInstallCounts` |
| 273 | export function | `formatInstallCount` |

### `utils/plugins/installedPluginsManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | type | `InstalledPluginsMapV2` |
| 41 | export type | `PersistableScope` |
| 78 | export function | `getInstalledPluginsFilePath` |
| 86 | export function | `getInstalledPluginsV2FilePath` |
| 99 | export function | `clearInstalledPluginsCache` |
| 115 | export function | `migrateToSinglePluginFile` |
| 192 | function | `cleanupLegacyCache` |
| 250 | export function | `resetMigrationState` |
| 259 | function | `readInstalledPluginsFileRaw` |
| 284 | function | `migrateV1ToV2` |
| 315 | export function | `loadInstalledPluginsV2` |
| 370 | function | `saveInstalledPluginsV2` |
| 406 | export function | `addPluginInstallation` |
| 452 | export function | `removePluginInstallation` |
| 488 | export function | `getInMemoryInstalledPlugins` |
| 502 | export function | `loadInstalledPluginsFromDisk` |
| 537 | export function | `updateInstallationPathOnDisk` |
| 595 | export function | `hasPendingUpdates` |
| 625 | export function | `getPendingUpdateCount` |
| 656 | export function | `getPendingUpdatesDetails` |
| 702 | export function | `resetInMemoryState` |
| 714 | export async function | `initializeVersionedPlugins` |
| 746 | export function | `removeAllPluginsForMarketplace` |
| 800 | export function | `isInstallationRelevantToCurrentProject` |
| 818 | export function | `isPluginInstalled` |
| 849 | export function | `isPluginGloballyInstalled` |
| 874 | export function | `addInstalledPlugin` |
| 924 | export function | `removeInstalledPlugin` |
| 965 | export function | `deletePluginCache` |
| 1002 | async function | `getGitCommitSha` |
| 1010 | function | `getPluginVersionFromManifest` |
| 1048 | export async function | `migrateFromEnabledPlugins` |

### `utils/plugins/loadPluginAgents.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 37 | async function | `loadAgentsFromDirectory` |
| 65 | async function | `loadAgentFromFile` |
| 231 | export function constant | `loadPluginAgents` |
| 346 | export function | `clearPluginAgentCache` |

### `utils/plugins/loadPluginCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | type | `PluginMarkdownFile` |
| 46 | type | `LoadConfig` |
| 53 | function | `isSkillFile` |
| 60 | function | `getCommandNameFromFile` |
| 102 | async function | `collectMarkdownFiles` |
| 135 | function | `transformPluginSkillFiles` |
| 169 | async function | `loadCommandsFromDirectory` |
| 218 | function | `createPluginCommand` |
| 414 | export async function constant | `getPluginCommands` |
| 679 | export function | `clearPluginCommandCache` |
| 687 | async function | `loadSkillsFromDirectory` |
| 840 | export async function constant | `getPluginSkills` |
| 944 | export function | `clearPluginSkillsCache` |

### `utils/plugins/loadPluginHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | function | `convertPluginHooksToMatchers` |
| 91 | export async function constant | `loadPluginHooks` |
| 159 | export function | `clearPluginHookCache` |
| 179 | export async function | `pruneRemovedPluginHooks` |
| 212 | export function | `resetHotReloadState` |
| 233 | export function | `getPluginAffectingSettingsSnapshot` |
| 255 | export function | `setupPluginHookHotReload` |

### `utils/plugins/loadPluginOutputStyles.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | async function | `loadOutputStylesFromDirectory` |
| 36 | async function | `loadOutputStyleFromFile` |
| 87 | export function constant | `loadPluginOutputStyles` |
| 176 | export function | `clearPluginOutputStyleCache` |

### `utils/plugins/lspPluginIntegration.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | function | `validatePathWithinPlugin` |
| 57 | export async function | `loadPluginLspServers` |
| 127 | async function | `loadLspServersFromManifest` |
| 229 | export function | `resolvePluginLspEnvironment` |
| 298 | export function | `addPluginScopeToLspServers` |
| 322 | export async function | `getPluginLspServers` |
| 363 | export async function | `extractLspServersFromPlugins` |

### `utils/plugins/lspRecommendation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export type | `LspPluginRecommendation` |
| 46 | function | `isOfficialMarketplace` |
| 53 | type | `LspInfo` |
| 67 | function | `extractLspInfoFromManifest` |
| 108 | function | `isRecord` |
| 112 | function | `extractFromServerConfigRecord` |
| 147 | type | `LspPluginInfo` |
| 160 | async function | `getLspPluginsFromMarketplaces` |
| 222 | export async function | `getMatchingLspPlugins` |
| 316 | export function | `addToNeverSuggest` |
| 334 | export function | `incrementIgnoredCount` |
| 351 | export function | `isLspRecommendationsDisabled` |
| 362 | export function | `resetIgnoredCount` |

### `utils/plugins/managedPlugins.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `getManagedPluginNames` |

### `utils/plugins/marketplaceHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `formatFailureDetails` |
| 38 | export function | `getMarketplaceSourceDisplay` |
| 60 | export function | `createPluginId` |
| 71 | export async function | `loadMarketplacesWithGracefulDegradation` |
| 119 | export function | `formatMarketplaceLoadingErrors` |
| 143 | function | `formatFailureNames` |
| 149 | function | `formatFailureErrors` |
| 159 | export function | `getStrictKnownMarketplaces` |
| 171 | export function | `getBlockedMarketplaces` |
| 183 | export function | `getPluginTrustMessage` |
| 191 | function | `areSourcesEqual` |
| 235 | export function | `extractHostFromSource` |
| 278 | function | `doesSourceMatchHostPattern` |
| 305 | function | `doesSourceMatchPathPattern` |
| 327 | export function | `getHostPatternsFromAllowlist` |
| 348 | function | `extractGitHubRepoFromGitUrl` |
| 371 | function | `blockedConstraintMatches` |
| 391 | function | `areSourcesEquivalentForBlocklist` |
| 461 | export function | `isSourceInBlocklist` |
| 480 | export function | `isSourceAllowedByPolicy` |
| 510 | export function | `formatSourceForDisplay` |
| 538 | export type | `EmptyMarketplaceReason` |
| 550 | export async function | `detectEmptyMarketplaceReason` |

### `utils/plugins/marketplaceManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 93 | type | `LoadedPluginMarketplace` |
| 102 | function | `getKnownMarketplacesFile` |
| 110 | export function | `getMarketplacesCacheDir` |
| 122 | export function | `clearMarketplacesCache` |
| 129 | export type | `KnownMarketplacesConfig` |
| 138 | export type | `DeclaredMarketplace` |
| 161 | export function | `getDeclaredMarketplaces` |
| 200 | export function | `getMarketplaceDeclaringSource` |
| 226 | export function | `saveMarketplaceToSettings` |
| 264 | export async function | `loadKnownMarketplacesConfig` |
| 309 | export async function | `loadKnownMarketplacesConfigSafe` |
| 327 | export async function | `saveKnownMarketplacesConfig` |
| 380 | export async function | `registerSeedMarketplaces` |
| 436 | async function | `readSeedKnownMarketplaces` |
| 473 | async function | `findSeedMarketplaceLocation` |
| 496 | function | `seedDirFor` |
| 517 | function | `getPluginGitTimeoutMs` |
| 528 | export async function | `gitPull` |
| 609 | async function | `gitSubmoduleUpdate` |
| 649 | function | `enhanceGitPullErrorMessages` |
| 723 | async function | `isGitHubSshLikelyConfigured` |
| 767 | function | `isAuthenticationError` |
| 781 | function | `extractSshHost` |
| 803 | export async function | `gitClone` |
| 998 | export type | `MarketplaceProgressCallback` |
| 1007 | function | `safeCallProgress` |
| 1034 | export async function | `reconcileSparseCheckout` |
| 1084 | async function | `cacheMarketplaceFromGit` |
| 1186 | function | `redactHeaders` |
| 1213 | function | `redactUrlCredentials` |
| 1256 | async function | `cacheMarketplaceFromUrl` |
| 1355 | function | `getCachePathForSource` |
| 1372 | async function | `parseFileWithSchema` |
| 1433 | async function | `loadAndCacheMarketplace` |
| 1782 | export async function | `addMarketplaceSource` |
| 1937 | export async function | `removeMarketplaceSource` |
| 2058 | async function | `readCachedMarketplace` |
| 2081 | export async function | `getMarketplaceCacheOnly` |
| 2122 | export function constant | `getMarketplace` |
| 2188 | export async function | `getPluginByIdCacheOnly` |
| 2238 | export async function | `getPluginById` |
| 2296 | export async function | `refreshAllMarketplaces` |
| 2365 | export async function | `refreshMarketplace` |
| 2587 | export async function | `setMarketplaceAutoUpdate` |
| 2641 | export constant | `_test` |

### `utils/plugins/mcpbHandler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export type | `UserConfigValues` |
| 35 | export type | `UserConfigSchema` |
| 40 | export type | `McpbLoadResult` |
| 50 | export type | `McpbNeedsConfigResult` |
| 63 | export type | `McpbCacheMetadata` |
| 74 | export type | `ProgressCallback` |
| 79 | export function | `isMcpbSource` |
| 86 | function | `isUrl` |
| 93 | function | `generateContentHash` |
| 100 | function | `getMcpbCacheDir` |
| 107 | function | `getMetadataPath` |
| 124 | function | `serverSecretsKey` |
| 141 | export function | `loadMcpServerUserConfig` |
| 193 | export function | `saveMcpServerUserConfig` |
| 346 | export function | `validateUserConfig` |
| 413 | async function | `generateMcpConfig` |
| 443 | async function | `loadCacheMetadata` |
| 468 | async function | `saveCacheMetadata` |
| 482 | async function | `downloadMcpb` |
| 550 | async function | `extractMcpbContents` |
| 622 | export async function | `checkMcpbChanged` |
| 698 | export async function | `loadMcpbFile` |

### `utils/plugins/mcpPluginIntegration.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | async function | `loadMcpServersFromMcpb` |
| 131 | export async function | `loadPluginMcpServers` |
| 219 | async function | `loadMcpServersFromFile` |
| 272 | export type | `UnconfiguredChannel` |
| 290 | export function | `getUnconfiguredChannels` |
| 326 | function | `loadChannelUserConfig` |
| 341 | export function | `addPluginScopeToServers` |
| 366 | export async function | `extractMcpServersFromPlugins` |
| 440 | function | `buildMcpUserConfig` |
| 465 | export function | `resolvePluginMcpEnvironment` |
| 589 | export async function | `getPluginMcpServers` |

### `utils/plugins/officialMarketplace.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export constant | `OFFICIAL_MARKETPLACE_SOURCE` |
| 25 | export constant | `OFFICIAL_MARKETPLACE_NAME` |

### `utils/plugins/officialMarketplaceGcs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | type | `SafeString` |
| 47 | export async function | `fetchOfficialMarketplaceFromGcs` |
| 196 | export function | `classifyGcsError` |

### `utils/plugins/officialMarketplaceStartupCheck.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export type | `OfficialMarketplaceSkipReason` |
| 47 | export function | `isOfficialMarketplaceAutoInstallDisabled` |
| 56 | export constant | `RETRY_CONFIG` |
| 66 | function | `calculateNextRetryDelay` |
| 76 | function | `shouldRetryInstallation` |
| 122 | export type | `OfficialMarketplaceCheckResult` |
| 147 | export async function | `checkAndInstallOfficialMarketplace` |

### `utils/plugins/orphanedPluginFilter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export async function | `getGlobExclusionsForPluginCache` |

### `utils/plugins/parseMarketplaceInput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export async function | `parseMarketplaceInput` |

### `utils/plugins/performStartupChecks.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `SetAppState` |
| 24 | export async function | `performStartupChecks` |

### `utils/plugins/pluginAutoupdate.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | export type | `PluginAutoUpdateCallback` |
| 51 | export function | `onPluginsAutoUpdated` |
| 71 | export function | `getAutoUpdatedPluginNames` |
| 84 | async function | `getAutoUpdateEnabledMarketplaces` |
| 108 | async function | `updatePlugin` |
| 161 | export async function | `updatePluginsForMarketplaces` |
| 206 | async function | `updatePlugins` |
| 227 | export function | `autoUpdateMarketplacesAndPluginsInBackground` |

### `utils/plugins/pluginBlocklist.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | export function | `detectDelistedPlugins` |
| 64 | export async function | `detectAndUninstallDelistedPlugins` |

### `utils/plugins/pluginDirectories.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | function | `getPluginsDirectoryName` |
| 53 | export function | `getPluginsDirectory` |
| 85 | export function | `getPluginSeedDirs` |
| 92 | function | `sanitizePluginId` |
| 98 | export function | `pluginDataDirPath` |
| 119 | export function | `getPluginDataDir` |
| 130 | export async function | `getPluginDataDirSize` |
| 168 | export async function | `deletePluginDataDir` |

### `utils/plugins/pluginFlagging.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export type | `FlaggedPlugin` |
| 36 | function | `getFlaggedPluginsPath` |
| 40 | function | `parsePluginsData` |
| 75 | async function | `readFromDisk` |
| 86 | async function | `writeToDisk` |
| 117 | export async function | `loadFlaggedPlugins` |
| 142 | export function | `getFlaggedPlugins` |
| 151 | export async function | `addFlaggedPlugin` |
| 172 | export async function | `markFlaggedPluginsSeen` |
| 199 | export async function | `removeFlaggedPlugin` |

### `utils/plugins/pluginIdentifier.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export type | `ExtendedPluginScope` |
| 20 | export type | `PersistablePluginScope` |
| 26 | export constant | `SETTING_SOURCE_TO_SCOPE` |
| 37 | export type | `ParsedPluginIdentifier` |
| 51 | export function | `parsePluginIdentifier` |
| 65 | export function | `buildPluginId` |
| 75 | export function | `isOfficialMarketplaceName` |
| 104 | export function | `scopeToSettingSource` |
| 119 | export function | `settingSourceToScope` |

### `utils/plugins/pluginInstallationHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 64 | export type | `PluginInstallationInfo` |
| 73 | export function | `getCurrentTimestamp` |
| 87 | export function | `validatePathWithinBase` |
| 128 | export async function | `cacheAndRegisterPlugin` |
| 239 | export function | `registerPluginInstallation` |
| 264 | export function | `parsePluginId` |
| 282 | export type | `InstallCoreResult` |
| 304 | export function | `formatResolutionError` |
| 348 | export async function | `installResolvedPlugin` |
| 486 | export type | `InstallPluginResult` |
| 493 | export type | `InstallPluginParams` |
| 506 | export async function | `installPluginFromMarketplace` |

### `utils/plugins/pluginLoader.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 126 | export function | `getPluginCachePath` |
| 139 | export function | `getVersionedCachePathIn` |
| 172 | export function | `getVersionedCachePath` |
| 183 | export function | `getVersionedZipCachePath` |
| 195 | async function | `probeSeedCache` |
| 220 | export async function | `probeSeedCacheAnyVersion` |
| 249 | export function | `getLegacyCachePath` |
| 266 | export async function | `resolvePluginPath` |
| 293 | export async function | `copyDir` |
| 365 | export async function | `copyPluginToVersionedCache` |
| 470 | function | `validateGitUrl` |
| 492 | export async function | `installFromNpm` |
| 534 | export async function | `gitClone` |
| 645 | async function | `installFromGit` |
| 662 | async function | `installFromGitHub` |
| 686 | function | `resolveGitSubdirUrl` |
| 718 | export async function | `installFromGitSubdir` |
| 856 | async function | `installFromLocal` |
| 873 | export function | `generateTemporaryCacheNameForPlugin` |
| 911 | export async function | `cachePlugin` |
| 1147 | export async function | `loadPluginManifest` |
| 1224 | async function | `loadPluginHooks` |
| 1265 | async function | `validatePluginPaths` |
| 1348 | export async function | `createPluginFromPath` |
| 1788 | function | `parsePluginSettings` |
| 1807 | async function | `loadPluginSettings` |
| 1854 | function | `mergeHooksSettings` |
| 1888 | async function | `loadPluginsFromMarketplaces` |
| 2098 | async function | `loadPluginFromMarketplaceEntryCacheOnly` |
| 2191 | async function | `loadPluginFromMarketplaceEntry` |
| 2420 | async function | `finishLoadingPluginFromPath` |
| 2928 | async function | `loadSessionOnlyPlugins` |
| 3009 | export function | `mergePluginSources` |
| 3096 | export async function constant | `loadAllPlugins` |
| 3137 | export function constant | `loadAllPluginsCacheOnly` |
| 3155 | async function | `assemblePluginLoadResult` |
| 3225 | export function | `clearPluginCache` |
| 3250 | function | `mergePluginSettings` |
| 3281 | export function | `cachePluginSettings` |
| 3300 | function | `isRecord` |

### `utils/plugins/pluginOptionsStorage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export type | `PluginOptionValues` |
| 32 | export type | `PluginOptionSchema` |
| 44 | export function | `getPluginStorageId` |
| 56 | export function constant | `loadPluginOptions` |
| 79 | export function | `clearPluginOptionsCache` |
| 90 | export function | `savePluginOptions` |
| 210 | export function | `deletePluginOptions` |
| 282 | export function | `getUnconfiguredOptions` |
| 326 | export function | `substitutePluginVariables` |
| 356 | export function | `substituteUserConfigVariables` |
| 385 | export function | `substituteUserConfigInContent` |

### `utils/plugins/pluginPolicy.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `isPluginBlockedByPolicy` |

### `utils/plugins/pluginStartupCheck.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | export async function | `checkEnabledPlugins` |
| 96 | export function | `getPluginEditableScopes` |
| 170 | export function | `isPersistableScope` |
| 181 | export function | `settingSourceToScope` |
| 197 | export async function | `getInstalledPlugins` |
| 216 | export async function | `findMissingPlugins` |
| 255 | export type | `PluginInstallResult` |
| 263 | type | `InstallableScope` |
| 272 | export async function | `installSelectedPlugins` |

### `utils/plugins/pluginVersioning.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export async function | `calculatePluginVersion` |
| 114 | export function | `getGitCommitSha` |
| 127 | export function | `getVersionFromPath` |
| 155 | export function | `isVersionedPath` |

### `utils/plugins/reconciler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export type | `MarketplaceDiff` |
| 50 | export function | `diffMarketplaces` |
| 85 | export type | `ReconcileOptions` |
| 91 | export type | `ReconcileProgressEvent` |
| 102 | export type | `ReconcileResult` |
| 114 | export async function | `reconcileMarketplaces` |
| 249 | function | `normalizeSource` |

### `utils/plugins/refresh.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | type | `SetAppState` |
| 40 | export type | `RefreshActivePluginsResult` |
| 72 | export async function | `refreshActivePlugins` |
| 199 | function | `mergePluginErrors` |
| 211 | function | `errorKey` |

### `utils/plugins/schemas.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export constant | `ALLOWED_OFFICIAL_MARKETPLACE_NAMES` |
| 48 | export function | `isMarketplaceAutoUpdate` |
| 71 | export constant | `BLOCKED_OFFICIAL_NAME_PATTERN` |
| 87 | export function | `isBlockedOfficialName` |
| 107 | export constant | `OFFICIAL_GITHUB_ORG` |
| 119 | export function | `validateOfficialNameSource` |
| 251 | export constant | `PluginAuthorSchema` |
| 328 | export constant | `PluginHooksSchema` |
| 385 | export constant | `CommandMetadataSchema` |
| 708 | export constant | `LspServerConfigSchema` |
| 884 | export constant | `PluginManifestSchema` |
| 906 | export constant | `MarketplaceSourceSchema` |

### `utils/plugins/validatePlugin.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export type | `ValidationResult` |
| 40 | export type | `ValidationError` |
| 46 | export type | `ValidationWarning` |
| 54 | function | `detectManifestType` |
| 75 | function | `formatZodErrors` |
| 92 | function | `checkPathTraversal` |
| 113 | function | `marketplaceSourceHint` |
| 129 | export async function | `validatePluginManifest` |
| 310 | export async function | `validateMarketplaceManifest` |
| 517 | function | `validateComponentFile` |
| 646 | async function | `validateHooksJson` |
| 718 | async function | `collectMarkdown` |
| 763 | export async function | `validatePluginContents` |
| 814 | export async function | `validateManifest` |

### `utils/plugins/walkPluginMarkdown.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export async function | `walkPluginMarkdown` |

### `utils/plugins/zipCache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 55 | export function | `isPluginZipCacheEnabled` |
| 64 | export function | `getPluginZipCachePath` |
| 75 | export function | `getZipCacheKnownMarketplacesPath` |
| 86 | export function | `getZipCacheInstalledPluginsPath` |
| 97 | export function | `getZipCacheMarketplacesDir` |
| 108 | export function | `getZipCachePluginsDir` |
| 125 | export async function | `getSessionPluginCachePath` |
| 146 | export async function | `cleanupSessionPluginCache` |
| 166 | export function | `resetSessionPluginCache` |
| 175 | export async function | `atomicWriteToZipCache` |
| 205 | type | `ZipEntry` |
| 216 | export async function | `createZipFromDirectory` |
| 235 | async function | `collectFilesForZip` |
| 331 | export async function | `extractZipToDirectory` |
| 371 | export async function | `convertDirectoryToZipInPlace` |
| 384 | export function | `getMarketplaceJsonRelativePath` |
| 402 | export function | `isMarketplaceSourceSupportedByZipCache` |

### `utils/plugins/zipCacheAdapters.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export async function | `readZipCacheKnownMarketplaces` |
| 58 | export async function | `writeZipCacheKnownMarketplaces` |
| 72 | export async function | `readMarketplaceJson` |
| 100 | export async function | `saveMarketplaceJsonToZipCache` |
| 120 | async function | `readMarketplaceJsonContent` |
| 141 | export async function | `syncMarketplacesToZipCache` |

### `utils/powershell/dangerousCmdlets.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export constant | `FILEPATH_EXECUTION_CMDLETS` |
| 28 | export constant | `DANGEROUS_SCRIPT_BLOCK_CMDLETS` |
| 45 | export constant | `MODULE_LOADING_CMDLETS` |
| 72 | function | `aliasesOf` |
| 82 | export constant | `NETWORK_CMDLETS` |
| 92 | export constant | `ALIAS_HIJACK_CMDLETS` |
| 110 | export constant | `WMI_CIM_CMDLETS` |
| 129 | export constant | `ARG_GATED_CMDLETS` |
| 158 | export function constant | `NEVER_SUGGEST` |

### `utils/powershell/parser.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | type | `PipelineElementType` |
| 27 | type | `CommandElementType` |
| 43 | export type | `CommandElementChild` |
| 52 | type | `StatementType` |
| 72 | export type | `ParsedCommandElement` |
| 100 | type | `ParsedRedirection` |
| 113 | type | `ParsedStatement` |
| 146 | type | `ParsedVariable` |
| 156 | type | `ParseError` |
| 164 | export type | `ParsedPowerShellCommand` |
| 208 | function | `getParseTimeoutMs` |
| 226 | export type | `RawCommandElement` |
| 234 | export type | `RawRedirection` |
| 241 | export type | `RawPipelineElement` |
| 249 | export type | `RawStatement` |
| 264 | type | `RawParsedOutput` |
| 315 | export constant | `PARSE_SCRIPT_BODY` |
| 333 | function | `Get` |
| 350 | function | `Get` |
| 365 | function | `Get` |
| 412 | function | `Process` |
| 622 | function constant | `SCRIPT_CHARS_BUDGET` |
| 627 | export constant | `WINDOWS_MAX_COMMAND_LENGTH` |
| 638 | export constant | `MAX_COMMAND_LENGTH` |
| 653 | function | `makeInvalidResult` |
| 669 | function | `toUtf16LeBase64` |
| 687 | function | `buildParseScript` |
| 703 | function | `ensureArray` |
| 712 | export function | `mapStatementType` |
| 749 | export function | `mapElementType` |
| 800 | export function | `classifyCommandName` |
| 814 | export function | `stripModulePrefix` |
| 830 | export function | `transformCommandAst` |
| 939 | export function | `transformExpressionElement` |
| 962 | export function | `transformRedirection` |
| 1002 | export function | `transformStatement` |
| 1106 | function | `transformRawOutput` |
| 1136 | async function | `parsePowerShellCommandImpl` |
| 1303 | type | `SecurityFlags` |
| 1326 | export constant | `COMMON_ALIASES` |
| 1467 | export function | `getAllCommandNames` |
| 1486 | export function | `getAllCommands` |
| 1507 | export function | `getAllRedirections` |
| 1533 | export function | `getVariablesByScope` |
| 1545 | export function | `hasCommandNamed` |
| 1578 | export function | `hasDirectoryChange` |
| 1594 | export function | `isSingleCommand` |
| 1608 | export function | `commandHasArg` |
| 1627 | export constant | `PS_TOKENIZER_DASH_CHARS` |
| 1647 | export function | `isPowerShellParameter` |
| 1663 | export function | `commandHasArgAbbreviation` |
| 1690 | export function | `getPipelineSegments` |
| 1703 | export function | `isNullRedirectionTarget` |
| 1713 | export function | `getFileRedirections` |
| 1728 | export function | `deriveSecurityFlags` |

### `utils/powershell/staticPrefix.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | async function | `extractPrefixFromElement` |
| 166 | export async function | `getCommandPrefixStatic` |
| 204 | export async function | `getCompoundCommandPrefixesStatic` |
| 294 | function | `wordAlignedLCP` |

### `utils/preflightChecks.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export interface | `PreflightCheckResult` |
| 17 | async function | `checkEndpoints` |
| 75 | interface | `PreflightStepProps` |
| 78 | export function | `PreflightStep` |
| 148 | function | `_temp` |

### `utils/privacyLevel.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `PrivacyLevel` |
| 20 | export function | `getPrivacyLevel` |
| 34 | export function | `isEssentialTrafficOnly` |
| 42 | export function | `isTelemetryDisabled` |
| 50 | export function | `getEssentialTrafficOnlyReason` |

### `utils/process.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | function | `handleEPIPE` |
| 12 | export function | `registerProcessOutputErrorHandlers` |
| 17 | function | `writeOut` |
| 28 | export function | `writeToStdout` |
| 32 | export function | `writeToStderr` |
| 38 | export function | `exitWithError` |
| 50 | export function | `peekForStdinData` |

### `utils/processUserInput/processBashCommand.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export async function | `processBashCommand` |

### `utils/processUserInput/processSlashCommand.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 49 | type | `SlashCommandResult` |
| 62 | async function | `executeForkedSlashCommand` |
| 304 | export function | `looksLikeCommand` |
| 309 | export async function | `processSlashCommand` |
| 525 | async function | `getMessagesForSlashCommand` |
| 778 | function | `formatCommandInput` |
| 786 | export function | `formatSkillLoadingMetadata` |
| 794 | function | `formatSlashCommandLoadingMetadata` |
| 803 | function | `formatCommandLoadingMetadata` |
| 817 | export async function | `processPromptSlashCommand` |
| 827 | async function | `getMessagesForPromptSlashCommand` |

### `utils/processUserInput/processTextPrompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `processTextPrompt` |

### `utils/processUserInput/processUserInput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 62 | export type | `ProcessUserInputContext` |
| 64 | export type | `ProcessUserInputBaseResult` |
| 85 | export async function | `processUserInput` |
| 274 | function | `applyTruncation` |
| 281 | async function | `processUserInputBase` |
| 592 | function | `addImageMetadataMessage` |

### `utils/profilerBase.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `getPerformance` |
| 22 | export function | `formatMs` |
| 33 | export function | `formatTimelineLine` |

### `utils/promptCategory.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `getQuerySourceForAgent` |
| 36 | export function | `getQuerySourceForREPL` |

### `utils/promptEditor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | function | `isGuiEditor` |
| 25 | export type | `EditorResult` |
| 31 | export function | `editFileInEditor` |
| 107 | function | `recollapsePastedContent` |
| 138 | export function | `editPromptInEditor` |

### `utils/promptShellExecution.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | type | `ShellOut` |
| 20 | type | `PromptShellTool` |
| 35 | function constant | `getPowerShellTool` |
| 69 | export async function | `executeShellCommandsInPrompt` |
| 145 | function | `formatBashOutput` |
| 167 | function | `formatBashError` |

### `utils/proxy.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export function | `disableKeepAlive` |
| 33 | export function | `_resetKeepAliveForTesting` |
| 41 | export function | `getAddressFamily` |
| 57 | type | `EnvLike` |
| 64 | export function | `getProxyUrl` |
| 73 | export function | `getNoProxy` |
| 88 | export function | `shouldBypassProxy` |
| 135 | function | `createHttpsProxyAgent` |
| 168 | export function | `createAxiosInstance` |
| 198 | export function constant | `getProxyAgent` |
| 243 | export function | `getWebSocketProxyAgent` |
| 263 | export function | `getWebSocketProxyUrl` |
| 288 | export function | `getProxyFetchOptions` |
| 327 | export function | `configureGlobalAgents` |
| 394 | export async function | `getAWSClientProxyConfig` |
| 423 | export function | `clearProxyCache` |

### `utils/queryContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 44 | export async function | `fetchSystemPromptParts` |
| 88 | export async function | `buildSideQuestionFallbackParams` |

### `utils/QueryGuard.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | export class | `QueryGuard` |

### `utils/queryHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | export type | `PermissionPromptTool` |
| 56 | export function | `isResultSuccessful` |
| 346 | export function | `extractReadFilesFromMessages` |
| 507 | export function | `extractBashToolsFromMessages` |
| 543 | function | `extractCliName` |

### `utils/queryProfiler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 50 | export function | `startQueryProfile` |
| 69 | export function | `queryCheckpoint` |
| 89 | export function | `endQueryProfile` |
| 98 | function | `getSlowWarning` |
| 129 | function | `getQueryProfileReport` |
| 216 | function | `getPhaseSummary` |
| 298 | export function | `logQueryProfileReport` |

### `utils/queueProcessor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | type | `ProcessQueueParams` |
| 13 | type | `ProcessQueueResult` |
| 20 | function | `isSlashCommand` |
| 52 | export function | `processQueueIfReady` |
| 93 | export function | `hasQueuedCommands` |

### `utils/readEditContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `CHUNK_SIZE` |
| 5 | export constant | `MAX_SCAN_BYTES` |
| 8 | export type | `EditContext` |
| 31 | export async function | `readEditContext` |
| 48 | export async function | `openForScan` |
| 60 | export async function | `scanForContext` |
| 123 | export async function | `readCapped` |
| 148 | function | `indexOfWithin` |
| 153 | function | `countNewlines` |
| 160 | function | `normalizeCRLF` |
| 171 | async function | `sliceContext` |

### `utils/readFileInRange.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 46 | export type | `ReadFileRangeResult` |
| 57 | export class | `FileTooLargeError` |
| 73 | export async function | `readFileInRange` |
| 128 | function | `readFileInRangeFast` |
| 200 | type | `StreamState` |
| 218 | function | `streamOnOpen` |
| 224 | function | `streamOnData` |
| 306 | function | `streamOnEnd` |
| 344 | function | `readFileInRangeStreaming` |

### `utils/releaseNotes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | export constant | `CHANGELOG_URL` |
| 37 | function | `getChangelogCachePath` |
| 46 | export function | `_resetChangelogCacheForTesting` |
| 55 | export async function | `migrateChangelogFromConfig` |
| 82 | export async function | `fetchAndStoreChangelog` |
| 126 | export async function | `getStoredChangelog` |
| 147 | export function | `getStoredChangelogFromMemory` |
| 156 | export function | `parseChangelog` |
| 207 | export function | `getRecentReleaseNotes` |
| 249 | export function | `getAllReleaseNotes` |
| 287 | export async function | `checkForReleaseNotes` |
| 335 | export function | `checkForReleaseNotesSync` |

### `utils/renderOptions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | function | `getStdinOverride` |
| 68 | export function | `getBaseRenderOptions` |

### `utils/ripgrep.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | type | `RipgrepConfig` |
| 31 | function constant | `getRipgrepConfig` |
| 67 | export function | `ripgrepCommand` |
| 87 | function | `isEagainError` |
| 98 | export class | `RipgrepTimeoutError` |
| 108 | function | `ripGrepRaw` |
| 246 | async function | `ripGrepFileCount` |
| 295 | export async function | `ripGrepStream` |
| 345 | export async function | `ripGrep` |
| 476 | export function constant | `countFilesRoundedRg` |
| 535 | export function | `getRipgrepStatus` |
| 551 | async function constant | `testRipgrepOnFirstUse` |
| 620 | async function | `codesignRipgrepIfNecessary` |

### `utils/sandbox/sandbox-adapter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 63 | function | `permissionRuleValueFromString` |
| 78 | function | `permissionRuleExtractPrefix` |
| 99 | export function | `resolvePathPatternForSandbox` |

### `utils/sandbox/sandbox-ui-utils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `removeSandboxViolationTags` |

### `utils/sanitization.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export function | `partiallySanitizeUnicode` |
| 67 | export function | `recursivelySanitizeUnicode` |
| 68 | export function | `recursivelySanitizeUnicode` |
| 69 | export function | `recursivelySanitizeUnicode` |
| 70 | export function | `recursivelySanitizeUnicode` |
| 71 | export function | `recursivelySanitizeUnicode` |

### `utils/screenshotClipboard.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export async function | `copyAnsiToClipboard` |
| 46 | async function | `copyPngToClipboard` |

### `utils/sdkEventQueue.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | type | `TaskStartedEvent` |
| 17 | type | `TaskProgressEvent` |
| 41 | type | `TaskNotificationSdkEvent` |
| 62 | type | `SessionStateChangedEvent` |
| 68 | export type | `SdkEvent` |
| 77 | export function | `enqueueSdkEvent` |
| 89 | export function | `drainSdkEvents` |
| 114 | export function | `emitTaskTerminatedSdk` |

### `utils/secureStorage/fallbackStorage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `createFallbackStorage` |

### `utils/secureStorage/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `getSecureStorage` |

### `utils/secureStorage/keychainPrefetch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 43 | type | `SpawnResult` |
| 45 | function | `spawnSecurity` |
| 69 | export function | `startKeychainPrefetch` |
| 96 | export async function | `ensureKeychainPrefetchCompleted` |
| 104 | export function | `getLegacyApiKeyPrefetchResult` |
| 114 | export function | `clearLegacyApiKeyPrefetch` |

### `utils/secureStorage/macOsKeychainHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export constant | `CREDENTIALS_SERVICE_SUFFIX` |
| 29 | export function | `getMacOsKeychainStorageServiceName` |
| 43 | export function | `getUsername` |
| 69 | export constant | `KEYCHAIN_CACHE_TTL_MS` |
| 87 | export function | `clearKeychainCache` |
| 98 | export function | `primeKeychainCacheFromPrefetch` |

### `utils/secureStorage/macOsKeychainStorage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export constant | `macOsKeychainStorage` |
| 178 | async function | `doReadAsync` |
| 211 | export function | `isMacOsKeychainLocked` |

### `utils/secureStorage/plainTextStorage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | function | `getStoragePath` |
| 19 | export constant | `plainTextStorage` |

### `utils/semanticBoolean.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `semanticBoolean` |

### `utils/semanticNumber.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export function | `semanticNumber` |

### `utils/semver.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | function | `getNpmSemver` |
| 19 | export function | `gt` |
| 26 | export function | `gte` |
| 33 | export function | `lt` |
| 40 | export function | `lte` |
| 47 | export function | `satisfies` |
| 54 | export function | `order` |

### `utils/sequential.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | type | `QueueItem` |
| 19 | export function | `sequential` |

### `utils/sessionActivity.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export type | `SessionActivityReason` |
| 30 | function | `startHeartbeatTimer` |
| 42 | function | `startIdleTimer` |
| 53 | function | `clearIdleTimer` |
| 60 | export function | `registerSessionActivityCallback` |
| 68 | export function | `unregisterSessionActivityCallback` |
| 78 | export function | `sendSessionActivitySignal` |
| 84 | export function | `isSessionActivityTrackingActive` |
| 92 | export function | `startSessionActivity` |
| 121 | export function | `stopSessionActivity` |

### `utils/sessionEnvironment.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export async function | `getSessionEnvDirPath` |
| 25 | export async function | `getHookEnvFilePath` |
| 33 | export async function | `clearCwdEnvFiles` |
| 55 | export function | `invalidateSessionEnvCache` |
| 60 | export async function | `getSessionEnvironmentScript` |
| 155 | function | `sortHookEnvFiles` |

### `utils/sessionEnvVars.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `getSessionEnvVars` |
| 12 | export function | `setSessionEnvVar` |
| 16 | export function | `deleteSessionEnvVar` |
| 20 | export function | `clearSessionEnvVars` |

### `utils/sessionFileAccessHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 49 | function | `getFilePathFromInput` |
| 75 | function | `getSessionFileTypeFromInput` |
| 123 | export function | `isMemoryFileAccess` |
| 146 | async function | `handleSessionFileAccess` |
| 233 | export function | `registerSessionFileAccessHooks` |

### `utils/sessionIngressAuth.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `getTokenFromFileDescriptor` |
| 101 | export function | `getSessionIngressAuthToken` |
| 117 | export function | `getSessionIngressAuthHeaders` |
| 138 | export function | `updateSessionIngressAuthToken` |

### `utils/sessionRestore.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 64 | type | `ResumeResult` |
| 77 | function | `extractTodosFromTranscript` |
| 99 | export function | `restoreSessionStateFromLog` |
| 157 | export function | `computeRestoredAttributionState` |
| 175 | export function | `computeStandaloneAgentContext` |
| 200 | export function | `restoreAgentFromSession` |
| 251 | export async function | `refreshAgentDefinitionsForModeSwitch` |
| 276 | export type | `ProcessedResume` |
| 289 | type | `CoordinatorModeApi` |
| 297 | type | `ResumeLoadResult` |
| 332 | export function | `restoreWorktreeForResume` |
| 380 | export function | `exitRestoredWorktree` |
| 409 | export async function | `processResumedConversation` |

### `utils/sessionStart.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `SessionStartHooksOptions` |
| 28 | export function | `takeInitialUserMessage` |
| 35 | export async function | `processSessionStartHooks` |
| 177 | export async function | `processSetupHooks` |

### `utils/sessionState.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export type | `SessionState` |
| 15 | export type | `RequiresActionDetails` |
| 32 | export type | `SessionExternalMetadata` |
| 47 | type | `SessionStateChangedListener` |
| 51 | type | `SessionMetadataChangedListener` |
| 54 | type | `PermissionModeChangedListener` |
| 60 | export function | `setSessionStateChangedListener` |
| 66 | export function | `setSessionMetadataChangedListener` |
| 79 | export function | `setPermissionModeChangedListener` |
| 88 | export function | `getSessionState` |
| 92 | export function | `notifySessionStateChanged` |
| 136 | export function | `notifySessionMetadataChanged` |
| 148 | export function | `notifyPermissionModeChanged` |

### `utils/sessionStorage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 101 | type | `Transcript` |
| 139 | export function | `isTranscriptMessage` |
| 154 | export function | `isChainParticipant` |
| 158 | type | `LegacyProgressEntry` |
| 169 | function | `isLegacyProgressEntry` |
| 194 | export function | `isEphemeralToolProgress` |
| 198 | export function | `getProjectsDir` |
| 202 | export function | `getTranscriptPath` |
| 207 | export function | `getTranscriptPathForSession` |
| 229 | export constant | `MAX_TRANSCRIPT_READ_BYTES` |
| 236 | export function | `setAgentTranscriptSubdir` |
| 243 | export function | `clearAgentTranscriptSubdir` |
| 247 | export function | `getAgentTranscriptPath` |
| 260 | function | `getAgentMetadataPath` |
| 264 | export type | `AgentMetadata` |
| 283 | export async function | `writeAgentMetadata` |
| 292 | export async function | `readAgentMetadata` |
| 305 | export type | `RemoteAgentMetadata` |
| 320 | function | `getRemoteAgentsDir` |
| 327 | function | `getRemoteAgentMetadataPath` |
| 337 | export async function | `writeRemoteAgentMetadata` |
| 346 | export async function | `readRemoteAgentMetadata` |
| 359 | export async function | `deleteRemoteAgentMetadata` |
| 373 | export async function | `listRemoteAgentMetadata` |
| 401 | export function | `sessionIdExists` |
| 414 | export function | `getNodeEnv` |
| 419 | export function | `getUserType` |
| 423 | function | `getEntrypoint` |
| 427 | export function | `isCustomTitleEnabled` |
| 436 | export function constant | `getProjectDir` |
| 443 | function | `getProject` |
| 473 | export function | `resetProjectFlushStateForTesting` |
| 482 | export function | `resetProjectForTesting` |
| 486 | export function | `setSessionFileForTesting` |
| 490 | type | `InternalEventWriter` |
| 501 | export function | `setInternalEventWriter` |
| 505 | type | `InternalEventReader` |
| 514 | export function | `setInternalEventReader` |
| 526 | export function | `setRemoteIngressUrlForTesting` |
| 532 | class | `Project` |
| 1386 | export type | `TeamInfo` |
| 1408 | export async function | `recordTranscript` |
| 1451 | export async function | `recordSidechainTranscript` |
| 1464 | export async function | `recordQueueOperation` |
| 1472 | export async function | `removeTranscriptMessage` |
| 1476 | export async function | `recordFileHistorySnapshot` |
| 1488 | export async function | `recordAttributionSnapshot` |
| 1494 | export async function | `recordContentReplacement` |
| 1505 | export async function | `resetSessionFilePointer` |
| 1530 | export function | `adoptResumedSessionFile` |
| 1541 | export async function | `recordContextCollapseCommit` |
| 1563 | export async function | `recordContextCollapseSnapshot` |
| 1583 | export async function | `flushSessionStorage` |
| 1587 | export async function | `hydrateRemoteSession` |
| 1632 | export async function | `hydrateFromCCRv2InternalEvents` |
| 1725 | function | `extractFirstPrompt` |
| 1746 | export function | `getFirstMeaningfulUserMessageTextContent` |
| 1814 | export function | `removeExtraFields` |
| 1839 | function | `applyPreservedSegmentRelinks` |
| 1982 | function | `applySnipRemovals` |
| 2046 | function | `findLatestMessage` |
| 2069 | export function | `buildConversationChain` |
| 2118 | function | `recoverOrphanedParallelToolResults` |
| 2224 | export function | `checkResumeConsistency` |
| 2248 | function | `buildFileHistorySnapshotChain` |
| 2280 | function | `buildAttributionSnapshotChain` |
| 2294 | export async function | `loadTranscriptFromFile` |
| 2399 | function | `hasVisibleUserContent` |
| 2430 | function | `hasVisibleAssistantContent` |
| 2453 | function | `countVisibleMessages` |
| 2479 | function | `convertToLogOption` |
| 2526 | async function | `trackSessionBranchingAnalytics` |
| 2559 | export async function | `fetchLogs` |
| 2572 | function | `appendEntryToFile` |
| 2592 | function | `readFileTailSync` |
| 2617 | export async function | `saveCustomTitle` |
| 2667 | export function | `saveAiGeneratedTitle` |
| 2681 | export function | `saveTaskSummary` |
| 2690 | export async function | `saveTag` |
| 2705 | export async function | `linkSessionToPR` |
| 2731 | export function | `getCurrentSessionTag` |
| 2739 | export function | `getCurrentSessionTitle` |
| 2749 | export function | `getCurrentSessionAgentColor` |
| 2758 | export function | `restoreSessionMetadata` |
| 2792 | export function | `clearSessionMetadata` |
| 2815 | export function | `reAppendSessionMetadata` |
| 2819 | export async function | `saveAgentName` |
| 2838 | export async function | `saveAgentColor` |
| 2861 | export function | `saveAgentSetting` |
| 2870 | export function | `cacheSessionTitle` |
| 2879 | export function | `saveMode` |
| 2889 | export function | `saveWorktreeState` |
| 2927 | export function | `getSessionIdFromLog` |
| 2940 | export function | `isLiteLog` |
| 2949 | export async function | `loadFullLog` |
| 3065 | export async function | `searchSessionsByCustomTitle` |
| 3130 | function | `resolveMetadataBuf` |
| 3157 | async function | `scanPreBoundaryMetadata` |
| 3275 | function | `pickDepthOneUuidCandidate` |
| 3306 | function | `walkChainBeforeParse` |
| 3472 | export async function | `loadTranscriptFile` |
| 3818 | async function | `loadSessionFile` |
| 3842 | function constant | `getSessionMessages` |
| 3854 | export function | `clearSessionMessagesCache` |
| 3861 | export async function | `doesMessageExistInSession` |
| 3869 | export async function | `getLastSessionLog` |
| 3939 | export async function | `loadMessageLogs` |
| 3963 | export async function | `loadAllProjectsMessageLogs` |
| 3978 | async function | `loadAllProjectsMessageLogsFull` |
| 4018 | export async function | `loadAllProjectsMessageLogsProgressive` |
| 4064 | export type | `SessionLogResult` |
| 4073 | export async function | `loadSameRepoMessageLogs` |
| 4086 | export async function | `loadSameRepoMessageLogsProgressive` |
| 4113 | async function | `getStatOnlyLogsForWorktrees` |
| 4190 | export async function | `getAgentTranscript` |
| 4244 | export function | `extractAgentIdsFromMessages` |
| 4271 | export function | `extractTeammateTranscriptsFromTasks` |
| 4297 | export async function | `loadSubagentTranscripts` |
| 4325 | export async function | `loadAllSubagentTranscriptsFromDisk` |
| 4351 | export function | `isLoggableMessage` |
| 4369 | function | `collectReplIds` |
| 4396 | function | `transformMessagesForExternalTranscript` |
| 4450 | export function | `cleanMessagesForLogging` |
| 4468 | export async function | `getLogByIndex` |
| 4478 | export async function | `findUnresolvedToolUse` |
| 4526 | export async function | `getSessionFilesWithMtime` |
| 4579 | type | `LiteMetadata` |
| 4598 | export async function | `loadAllLogsFromSessionFile` |
| 4701 | async function | `getLogsWithoutIndex` |
| 4739 | async function | `readLiteMetadata` |
| 4818 | function | `extractFirstPromptFromChunk` |
| 4921 | function | `extractJsonStringFieldPrefix` |
| 4955 | function | `deduplicateLogsBySessionId` |
| 4975 | export async function | `getSessionFilesLite` |
| 5023 | async function | `enrichLog` |
| 5077 | export async function | `enrichLogs` |

### `utils/sessionStoragePortable.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export constant | `LITE_READ_BUF_SIZE` |
| 26 | export function | `validateUuid` |
| 39 | export function | `unescapeJsonString` |
| 53 | export function | `extractJsonStringField` |
| 82 | export function | `extractLastJsonStringField` |
| 135 | export function | `extractFirstPromptFromHead` |
| 215 | export async function | `readHeadAndTail` |
| 244 | export type | `LiteSessionFile` |
| 256 | export async function | `readSessionLite` |
| 293 | export constant | `MAX_SANITIZED_LENGTH` |
| 295 | function | `simpleHash` |
| 311 | export function | `sanitizePath` |
| 325 | export function | `getProjectsDir` |
| 329 | export function | `getProjectDir` |
| 339 | export async function | `canonicalizePath` |
| 354 | export async function | `findProjectDir` |
| 403 | export async function | `resolveSessionFilePath` |
| 480 | export constant | `SKIP_PRECOMPACT_THRESHOLD` |
| 485 | function | `compactBoundaryMarker` |
| 493 | function | `parseBoundaryLine` |
| 523 | type | `Sink` |
| 525 | function | `sinkWrite` |
| 539 | function | `hasPrefix` |
| 557 | type | `LoadState` |
| 572 | function | `processStraddle` |
| 614 | function | `scanChunkLines` |
| 664 | function | `captureSnap` |
| 689 | function | `captureCarry` |
| 699 | function | `finalizeOutput` |
| 717 | export async function | `readTranscriptForLoad` |

### `utils/sessionTitle.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | export function | `extractConversationText` |
| 79 | export async function | `generateSessionTitle` |

### `utils/sessionUrl.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `ParsedSessionUrl` |
| 20 | export function | `parseSessionIdentifier` |

### `utils/set.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `difference` |
| 17 | export function | `intersects` |
| 32 | export function | `every` |
| 44 | export function | `union` |

### `utils/settings/allErrors.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export function | `getSettingsWithAllErrors` |

### `utils/settings/applySettingsChange.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | export function | `applySettingsChange` |

### `utils/settings/changeDetector.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 84 | export async function | `initialize` |
| 154 | export function | `dispose` |
| 173 | export constant | `subscribe` |
| 180 | async function | `getWatchTargets` |
| 252 | function | `settingSourceToConfigChangeSource` |
| 268 | function | `handleChange` |
| 308 | function | `handleAdd` |
| 330 | function | `handleDelete` |
| 362 | function | `getSourceForPath` |
| 381 | function | `startMdmPoll` |
| 437 | function | `fanOut` |
| 447 | export function | `notifyChange` |
| 461 | export function | `resetForTesting` |
| 482 | export constant | `settingsChangeDetector` |

### `utils/settings/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export constant | `SETTING_SOURCES` |
| 24 | export type | `SettingSource` |
| 26 | export function | `getSettingSourceName` |
| 46 | export function | `getSourceDisplayName` |
| 72 | export function | `getSettingSourceDisplayNameLowercase` |
| 100 | export function | `getSettingSourceDisplayNameCapitalized` |
| 128 | export function | `parseSettingSourcesFlag` |
| 159 | export function | `getEnabledSettingSources` |
| 174 | export function | `isSettingSourceEnabled` |
| 182 | export type | `EditableSettingSource` |
| 191 | export constant | `SOURCES` |
| 201 | export constant | `CLAUDE_CODE_SETTINGS_SCHEMA_URL` |

### `utils/settings/internalWrites.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `markInternalWrite` |
| 26 | export function | `consumeInternalWrite` |
| 35 | export function | `clearInternalWrites` |

### `utils/settings/managedPath.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function constant | `getManagedFilePath` |
| 32 | export function constant | `getManagedSettingsDropInDir` |

### `utils/settings/mdm/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export constant | `MACOS_PREFERENCE_DOMAIN` |
| 23 | export constant | `WINDOWS_REGISTRY_KEY_PATH_HKLM` |
| 25 | export constant | `WINDOWS_REGISTRY_KEY_PATH_HKCU` |
| 29 | export constant | `WINDOWS_REGISTRY_VALUE_NAME` |
| 32 | export constant | `PLUTIL_PATH` |
| 35 | export constant | `PLUTIL_ARGS_PREFIX` |
| 38 | export constant | `MDM_SUBPROCESS_TIMEOUT_MS` |
| 45 | export function | `getMacOSPlistPaths` |

### `utils/settings/mdm/rawRead.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export type | `RawReadResult` |
| 32 | function | `execFilePromise` |
| 55 | export function | `fireRawRead` |
| 120 | export function | `startMdmRawRead` |
| 128 | export function | `getMdmRawReadPromise` |

### `utils/settings/mdm/settings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 53 | type | `MdmResult` |
| 67 | export function | `startMdmSettingsLoad` |
| 104 | export async function | `ensureMdmSettingsLoaded` |
| 124 | export function | `getMdmSettings` |
| 132 | export function | `getHkcuSettings` |
| 143 | export function | `clearMdmSettingsCache` |
| 152 | export function | `setMdmSettingsCache` |
| 166 | export async function | `refreshMdmSettings` |
| 183 | export function | `parseCommandOutputAsSettings` |
| 208 | export function | `parseRegQueryStdout` |
| 228 | function | `consumeRawReadResult` |
| 280 | function | `hasManagedSettingsFile` |

### `utils/settings/permissionValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | function | `isEscaped` |
| 29 | function | `countUnescapedChar` |
| 43 | function | `hasUnescapedEmptyParens` |
| 58 | export function | `validatePermissionRule` |

### `utils/settings/pluginOnlyPolicy.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `CustomizationSurface` |
| 19 | export function | `isRestrictedToPluginOnly` |
| 58 | export function | `isSourceAdminTrusted` |

### `utils/settings/schemaOutput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `generateSettingsJSONSchema` |

### `utils/settings/settings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 58 | function | `getManagedSettingsFilePath` |
| 74 | export function | `loadManagedFileSettings` |
| 127 | export function | `getManagedFileSettingsPresence` |
| 157 | function | `handleFileSystemError` |
| 178 | export function | `parseSettingsFile` |
| 201 | function | `parseSettingsFileUncached` |
| 239 | export function | `getSettingsRootPathForSource` |
| 264 | function | `getUserSettingsFilePath` |
| 274 | export function | `getSettingsFilePathForSource` |
| 298 | export function | `getRelativeSettingsFilePathForSource` |
| 309 | export function | `getSettingsForSource` |
| 319 | function | `getSettingsForSourceUncached` |
| 375 | export function | `getPolicySettingsOrigin` |
| 416 | export function | `updateSettingsForSource` |
| 529 | function | `mergeArrays` |
| 538 | export function | `settingsMergeCustomizer` |
| 558 | export function | `getManagedSettingsKeysForLogging` |
| 645 | function | `loadSettingsFromDisk` |
| 812 | export function | `getInitialSettings` |
| 820 | export constant | `getSettings_DEPRECATED` |
| 822 | export type | `SettingsWithSources` |
| 836 | export function | `getSettingsWithSources` |
| 856 | export function | `getSettingsWithErrors` |
| 882 | export function | `hasSkipDangerousModePermissionPrompt` |
| 896 | export function | `hasAutoModeOptIn` |
| 918 | export function | `getUseAutoModeDuringPlan` |
| 936 | export function | `getAutoModeConfig` |
| 984 | export function | `rawSettingsContainsKey` |

### `utils/settings/settingsCache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `getSessionSettingsCache` |
| 11 | export function | `setSessionSettingsCache` |
| 22 | export function | `getCachedSettingsForSource` |
| 29 | export function | `setCachedSettingsForSource` |
| 41 | type | `ParsedSettings` |
| 47 | export function | `getCachedParsedFile` |
| 51 | export function | `setCachedParsedFile` |
| 55 | export function | `resetSettingsCache` |
| 68 | export function | `getPluginSettingsBase` |
| 72 | export function | `setPluginSettingsBase` |
| 78 | export function | `clearPluginSettingsBase` |

### `utils/settings/toolValidationConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `ToolValidationConfig` |
| 26 | export constant | `TOOL_VALIDATION_CONFIG` |

### `utils/settings/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | export constant | `EnvironmentVariablesSchema` |
| 42 | export constant | `PermissionsSchema` |
| 91 | export constant | `ExtraKnownMarketplaceSchema` |
| 115 | export constant | `AllowedMcpServerEntrySchema` |

### `utils/settings/validateEditTool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `validateInputForSettingsFileEdit` |

### `utils/settings/validation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | function | `isInvalidTypeIssue` |
| 23 | function | `isInvalidValueIssue` |
| 31 | function | `isUnrecognizedKeysIssue` |
| 37 | function | `isTooSmallIssue` |
| 46 | export type | `FieldPath` |
| 48 | export type | `ValidationError` |
| 74 | export type | `SettingsWithErrors` |
| 85 | function | `getReceivedType` |
| 92 | function | `extractReceivedFromMessage` |
| 97 | export function | `formatZodError` |
| 179 | export function | `validateSettingsFileContent` |
| 224 | export function | `filterInvalidPermissionRules` |

### `utils/settings/validationTips.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | type | `ZodIssueCodeType` |
| 6 | export type | `ValidationTip` |
| 11 | export type | `TipContext` |
| 21 | type | `TipMatcher` |

### `utils/Shell.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 46 | export type | `ShellConfig` |
| 50 | function | `isExecutable` |
| 73 | export async function | `findSuitableShell` |
| 139 | async function | `getShellConfigImpl` |
| 146 | export function constant | `getShellConfig` |
| 148 | export async function constant | `getPsProvider` |
| 161 | export type | `ExecOptions` |
| 181 | export async function | `exec` |
| 447 | export function | `setCwd` |

### `utils/shell/bashProvider.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | function | `getDisableExtglobCommand` |
| 58 | export async function | `createBashShellProvider` |

### `utils/shell/outputLimits.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export constant | `BASH_MAX_OUTPUT_UPPER_LIMIT` |
| 4 | export constant | `BASH_MAX_OUTPUT_DEFAULT` |
| 6 | export function | `getMaxOutputLength` |

### `utils/shell/powershellDetection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | async function | `probePath` |
| 24 | export async function | `findPowerShell` |
| 65 | export function | `getCachedPowerShellPath` |
| 72 | export type | `PowerShellEdition` |
| 87 | export async function | `getPowerShellEdition` |
| 105 | export function | `resetPowerShellCache` |

### `utils/shell/powershellProvider.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `buildPowerShellArgs` |
| 23 | function | `encodePowerShellCommand` |
| 27 | export function | `createPowerShellProvider` |

### `utils/shell/prefix.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 49 | export type | `CommandPrefixResult` |
| 57 | export type | `CommandSubcommandPrefixResult` |
| 64 | export type | `PrefixExtractorConfig` |
| 92 | export function | `createCommandPrefixExtractor` |
| 138 | export function | `createSubcommandPrefixExtractor` |
| 172 | async function | `getCommandPrefixImpl` |
| 332 | async function | `getCommandSubcommandPrefixImpl` |

### `utils/shell/readOnlyCommandValidation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `FlagArgType` |
| 26 | export type | `ExternalCommandConfig` |
| 107 | export constant | `GIT_READ_ONLY_COMMANDS` |

### `utils/shell/resolveDefaultShell.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `resolveDefaultShell` |

### `utils/shell/shellProvider.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `SHELL_TYPES` |
| 2 | export type | `ShellType` |
| 3 | export constant | `DEFAULT_HOOK_SHELL` |
| 5 | export type | `ShellProvider` |

### `utils/shell/shellToolUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export constant | `SHELL_TOOL_NAMES` |
| 17 | export function | `isPowerShellToolEnabled` |

### `utils/shell/specPrefix.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export constant | `DEPTH_RULES` |
| 40 | function | `isKnownSubcommand` |
| 51 | function | `flagTakesArg` |
| 71 | function | `findFirstSubcommand` |
| 88 | export async function | `buildPrefix` |
| 139 | async function | `calculateDepth` |
| 211 | async function | `shouldStopAtArg` |

### `utils/ShellCommand.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `ExecResult` |
| 32 | export type | `ShellCommand` |
| 56 | function | `prependStderr` |
| 66 | class | `StreamWrapper` |
| 114 | class | `ShellCommandImpl` |
| 387 | export function | `wrapSpawn` |
| 408 | class | `AbortedShellCommand` |
| 437 | export function | `createAbortedCommand` |
| 447 | export function | `createFailedCommand` |

### `utils/shellConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export constant | `CLAUDE_ALIAS_REGEX` |
| 14 | type | `EnvLike` |
| 16 | type | `ShellConfigOptions` |
| 26 | export function | `getShellConfigPaths` |
| 45 | export function | `filterClaudeAliases` |
| 81 | export async function | `readFileLines` |
| 96 | export async function | `writeFileLines` |
| 114 | export async function | `findClaudeAlias` |
| 142 | export async function | `findValidClaudeAlias` |

### `utils/sideQuery.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | type | `MessageParam` |
| 22 | type | `TextBlockParam` |
| 23 | type | `Tool` |
| 24 | type | `ToolChoice` |
| 25 | type | `BetaMessage` |
| 26 | type | `BetaJSONOutputFormat` |
| 27 | type | `BetaThinkingConfigParam` |
| 29 | export type | `SideQueryOptions` |
| 69 | function | `extractFirstUserMessageText` |
| 107 | export async function | `sideQuery` |

### `utils/sideQuestion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `findBtwTriggerPositions` |
| 43 | export type | `SideQuestionResult` |
| 53 | export async function | `runSideQuestion` |
| 125 | function | `extractSideQuestionResponse` |

### `utils/signal.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `Signal` |
| 27 | export function | `createSignal` |

### `utils/sinks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `initSinks` |

### `utils/skills/skillChangeDetector.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 85 | export async function | `initialize` |
| 146 | export function | `dispose` |
| 169 | export constant | `subscribe` |
| 171 | async function | `getWatchablePaths` |
| 237 | function | `handleChange` |
| 255 | function | `scheduleReload` |
| 284 | export async function | `resetForTesting` |
| 306 | export constant | `skillChangeDetector` |

### `utils/slashCommandParsing.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `ParsedSlashCommand` |
| 25 | export function | `parseSlashCommand` |

### `utils/sleep.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export function | `sleep` |
| 56 | function | `rejectWithTimeout` |
| 70 | export function | `withTimeout` |

### `utils/sliceAnsi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | function | `isEndCode` |
| 16 | function | `filterStartCodes` |
| 26 | export default function | `sliceAnsi` |

### `utils/slowOperations.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | type | `WriteFileOptionsWithFlush` |
| 29 | function constant | `SLOW_OPERATION_THRESHOLD_MS` |
| 59 | export function | `callerFrame` |
| 75 | function | `buildDescription` |
| 96 | class | `AntSlowLogger` |
| 130 | function | `slowLoggingAnt` |
| 138 | function | `slowLoggingExternal` |
| 170 | export function | `jsonStringify` |
| 175 | export function | `jsonStringify` |
| 180 | export function | `jsonStringify` |
| 204 | export function constant | `jsonParse` |
| 221 | export function | `clone` |
| 234 | export function | `cloneDeep` |
| 248 | export function | `writeFileSync_DEPRECATED` |

### `utils/standaloneAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `getStandaloneAgentName` |

### `utils/startupProfiler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 65 | export function | `profileCheckpoint` |
| 81 | function | `getReport` |
| 123 | export function | `profileReport` |
| 147 | export function | `isDetailedProfilingEnabled` |
| 151 | export function | `getStartupPerfLogPath` |
| 159 | export function | `logStartupPerf` |

### `utils/staticRender.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `RenderOnceAndExit` |
| 62 | function | `extractFirstFrame` |
| 74 | export function | `renderToAnsiString` |
| 112 | export async function | `renderToString` |

### `utils/stats.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export type | `DailyActivity` |
| 33 | export type | `DailyModelTokens` |
| 38 | export type | `StreakInfo` |
| 46 | export type | `SessionStats` |
| 53 | export type | `ClaudeCodeStats` |
| 92 | type | `ProcessedStats` |
| 106 | type | `ProcessOptions` |
| 117 | async function | `processSessionFiles` |
| 374 | async function | `getAllSessionFiles` |
| 440 | function | `cacheToStats` |
| 640 | export async function | `aggregateClaudeCodeStats` |
| 712 | export type | `StatsDateRange` |
| 718 | export async function | `aggregateClaudeCodeStatsForRange` |
| 749 | function | `processedStatsToClaudeCodeStats` |
| 847 | function | `getNextDay` |
| 853 | function | `calculateStreaks` |
| 940 | function | `extractShotCountFromMessages` |
| 994 | export async function | `readSessionStartDate` |
| 1038 | function | `getEmptyStats` |

### `utils/statsCache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export constant | `STATS_CACHE_VERSION` |
| 27 | export async function | `withStatsCacheLock` |
| 53 | export type | `PersistedStatsCache` |
| 77 | export function | `getStatsCachePath` |
| 81 | function | `getEmptyCache` |
| 107 | function | `migrateStatsCache` |
| 147 | export async function | `loadStatsCache` |
| 214 | export async function | `saveStatsCache` |
| 260 | export function | `mergeCacheWithNewStats` |
| 403 | export function | `toDateString` |
| 415 | export function | `getTodayDateString` |
| 422 | export function | `getYesterdayDateString` |
| 432 | export function | `isDateBefore` |

### `utils/status.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export type | `Property` |
| 27 | export type | `Diagnostic` |
| 28 | export function | `buildSandboxProperties` |
| 38 | export function | `buildIDEProperties` |
| 89 | export function | `buildMcpProperties` |
| 116 | export async function | `buildMemoryDiagnostics` |
| 126 | export function | `buildSettingSourcesProperties` |
| 175 | export async function | `buildInstallationDiagnostics` |
| 179 | export async function | `buildInstallationHealthDiagnostics` |
| 200 | export function | `buildAccountProperties` |
| 240 | export function | `buildAPIProviderProperties` |
| 354 | export function | `getModelDisplayLabel` |

### `utils/statusNoticeDefinitions.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export type | `StatusNoticeType` |
| 18 | export type | `StatusNoticeContext` |
| 23 | export type | `StatusNoticeDefinition` |
| 192 | export constant | `statusNoticeDefinitions` |
| 195 | export function | `getActiveNotices` |

### `utils/statusNoticeHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `AGENT_DESCRIPTIONS_THRESHOLD` |
| 9 | export function | `getAgentDescriptionsTotalTokens` |

### `utils/stream.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export class | `Stream` |

### `utils/streamJsonStdoutGuard.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `STDOUT_GUARD_MARKER` |
| 14 | function | `isJsonLine` |
| 49 | export function | `installStreamJsonStdoutGuard` |
| 116 | export function | `_resetStreamJsonStdoutGuardForTesting` |

### `utils/streamlinedTransform.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | type | `ToolCounts` |
| 52 | function | `categorizeToolName` |
| 60 | function | `createEmptyToolCounts` |
| 73 | function | `getToolSummaryText` |
| 109 | function | `accumulateToolUses` |
| 130 | export function | `createStreamlinedTransformer` |
| 199 | export function | `shouldIncludeInStreamlined` |

### `utils/stringUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `escapeRegExp` |
| 20 | export function | `capitalize` |
| 32 | export function | `plural` |
| 44 | export function | `firstLineOf` |
| 54 | export function | `countCharInString` |
| 72 | export function | `normalizeFullWidthDigits` |
| 82 | export function | `normalizeFullWidthSpace` |
| 98 | export function | `safeJoinLines` |
| 140 | export class | `EndTruncatingAccumulator` |
| 229 | export function | `truncateToLines` |

### `utils/subprocessEnv.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 73 | export function | `registerUpstreamProxyEnvFn` |
| 79 | export function | `subprocessEnv` |

### `utils/suggestions/commandSuggestions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `CommandSearchItem` |
| 30 | function | `getCommandFuse` |
| 86 | function | `isCommandMetadata` |
| 99 | export type | `MidInputSlashCommand` |
| 114 | export function | `findMidInputSlashCommand` |
| 164 | export function | `getBestCommandMatch` |
| 200 | export function | `isCommandInput` |
| 208 | export function | `hasCommandArgs` |
| 221 | export function | `formatCommand` |
| 233 | function | `getCommandId` |
| 250 | function | `findMatchedAlias` |
| 265 | function | `createCommandSuggestionItem` |
| 292 | export function | `generateCommandSuggestions` |
| 503 | export function | `applyCommandSuggestion` |
| 542 | function | `cleanWord` |
| 552 | export function | `findSlashCommandPositions` |

### `utils/suggestions/directoryCompletion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `DirectoryEntry` |
| 15 | export type | `PathEntry` |
| 21 | export type | `CompletionOptions` |
| 26 | export type | `PathCompletionOptions` |
| 31 | type | `ParsedPath` |
| 55 | export function | `parsePartialPath` |
| 84 | export async function | `scanDirectory` |
| 121 | export async function | `getDirectoryCompletions` |
| 145 | export function | `clearDirectoryCache` |
| 152 | export function | `isPathLikeToken` |
| 168 | export async function | `scanDirectoryForPaths` |
| 208 | export async function | `getPathCompletions` |
| 260 | export function | `clearPathCache` |

### `utils/suggestions/shellHistoryCompletion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `ShellHistoryMatch` |
| 23 | async function | `getShellHistoryCommands` |
| 62 | export function | `clearShellHistoryCache` |
| 74 | export function | `prependToShellHistoryCache` |
| 91 | export async function | `getShellHistoryCompletion` |

### `utils/suggestions/skillUsageTracking.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `recordSkillUsage` |
| 44 | export function | `getSkillUsageScore` |

### `utils/suggestions/slackChannelSuggestions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export constant | `subscribeKnownChannels` |
| 23 | function | `findSlackClient` |
| 29 | async function | `fetchChannels` |
| 73 | function | `unwrapResults` |
| 87 | function | `parseChannels` |
| 102 | export function | `hasSlackMcpServer` |
| 106 | export function | `getKnownChannelsVersion` |
| 110 | export function | `findSlackChannelPositions` |
| 129 | function | `mcpQueryFor` |
| 140 | function | `findReusableCacheEntry` |
| 159 | export async function | `getSlackChannelSuggestions` |
| 203 | export function | `clearSlackChannelCache` |

### `utils/swarm/backends/detection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export function | `isInsideTmuxSync` |
| 50 | export async function | `isInsideTmux` |
| 66 | export function | `getLeaderPaneId` |
| 73 | export async function | `isTmuxAvailable` |
| 90 | export function | `isInITerm2` |
| 109 | export constant | `IT2_COMMAND` |
| 117 | export async function | `isIt2CliAvailable` |
| 125 | export function | `resetDetectionCache` |

### `utils/swarm/backends/InProcessBackend.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export class | `InProcessBackend` |
| 337 | export function | `createInProcessBackend` |

### `utils/swarm/backends/it2Setup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export type | `PythonPackageManager` |
| 19 | export type | `It2InstallResult` |
| 28 | export type | `It2VerifyResult` |
| 40 | export async function | `detectPythonPackageManager` |
| 79 | export async function | `isIt2CliAvailable` |
| 90 | export async function | `installIt2` |
| 152 | export async function | `verifyIt2Setup` |
| 200 | export function | `getPythonApiInstructions` |
| 214 | export function | `markIt2SetupComplete` |
| 229 | export function | `setPreferTmuxOverIterm2` |
| 243 | export function | `getPreferTmuxOverIterm2` |

### `utils/swarm/backends/ITermBackend.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | function | `acquirePaneCreationLock` |
| 36 | function | `runIt2` |
| 50 | function | `parseSplitOutput` |
| 63 | function | `getLeaderSessionId` |
| 79 | export class | `ITermBackend` |

### `utils/swarm/backends/PaneBackendExecutor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | export class | `PaneBackendExecutor` |
| 350 | export function | `createPaneBackendExecutor` |

### `utils/swarm/backends/registry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 74 | export async function | `ensureBackendsRegistered` |
| 85 | export function | `registerTmuxBackend` |
| 93 | export function | `registerITermBackend` |
| 106 | function | `createTmuxBackend` |
| 119 | function | `createITermBackend` |
| 136 | export async function | `detectAndGetBackend` |
| 259 | function | `getTmuxInstallInstructions` |
| 295 | export function | `getBackendByType` |
| 308 | export function | `getCachedBackend` |
| 317 | export function | `getCachedDetectionResult` |
| 326 | export function | `markInProcessFallback` |
| 335 | function | `getTeammateMode` |
| 351 | export function | `isInProcessEnabled` |
| 396 | export function | `getResolvedTeammateMode` |
| 404 | export function | `getInProcessBackend` |
| 425 | export async function | `getTeammateExecutor` |
| 442 | async function | `getPaneBackendExecutor` |
| 457 | export function | `resetBackendDetection` |

### `utils/swarm/backends/teammateModeSnapshot.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `TeammateMode` |
| 25 | export function | `setCliTeammateModeOverride` |
| 33 | export function | `getCliTeammateModeOverride` |
| 43 | export function | `clearCliTeammateModeOverride` |
| 56 | export function | `captureTeammateModeSnapshot` |
| 75 | export function | `getTeammateModeFromSnapshot` |

### `utils/swarm/backends/TmuxBackend.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | function | `waitForPaneShellReady` |
| 43 | function | `acquirePaneCreationLock` |
| 59 | function | `getTmuxColorName` |
| 77 | function | `runTmuxInUserSession` |
| 87 | function | `runTmuxInSwarm` |
| 104 | export class | `TmuxBackend` |

### `utils/swarm/backends/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `BackendType` |
| 15 | export type | `PaneBackendType` |
| 22 | export type | `PaneId` |
| 27 | export type | `CreatePaneResult` |
| 39 | export type | `PaneBackend` |
| 173 | export type | `BackendDetectionResult` |
| 191 | export type | `TeammateIdentity` |
| 205 | export type | `TeammateSpawnConfig` |
| 230 | export type | `TeammateSpawnResult` |
| 259 | export type | `TeammateMessage` |
| 279 | export type | `TeammateExecutor` |
| 309 | export function | `isPaneBackend` |

### `utils/swarm/constants.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `TEAM_LEAD_NAME` |
| 2 | export constant | `SWARM_SESSION_NAME` |
| 3 | export constant | `SWARM_VIEW_WINDOW_NAME` |
| 4 | export constant | `TMUX_COMMAND` |
| 5 | export constant | `HIDDEN_SESSION_NAME` |
| 12 | export function | `getSwarmSocketName` |
| 21 | export constant | `TEAMMATE_COMMAND_ENV_VAR` |
| 27 | export constant | `TEAMMATE_COLOR_ENV_VAR` |
| 33 | export constant | `PLAN_MODE_REQUIRED_ENV_VAR` |

### `utils/swarm/inProcessRunner.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 112 | type | `SetAppStateFn` |
| 128 | function | `createInProcessCanUseTool` |
| 457 | function | `formatAsTeammateMessage` |
| 471 | export type | `InProcessRunnerConfig` |
| 507 | export type | `InProcessRunnerResult` |
| 519 | function | `updateTaskState` |
| 547 | async function | `sendMessageToLeader` |
| 569 | async function | `sendIdleNotification` |
| 595 | function | `findAvailableTask` |
| 610 | function | `formatTaskAsPrompt` |
| 624 | async function | `tryClaimNextTask` |
| 662 | type | `WaitResult` |
| 689 | async function | `waitForNextPromptOrShutdown` |
| 883 | export async function | `runInProcessTeammate` |
| 1544 | export function | `startInProcessTeammate` |

### `utils/swarm/It2SetupPrompt.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | type | `SetupStep` |
| 12 | type | `Props` |
| 16 | export function | `It2SetupPrompt` |
| 377 | function | `_temp` |

### `utils/swarm/leaderPermissionBridge.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `SetToolUseConfirmQueueFn` |
| 20 | export type | `SetToolPermissionContextFn` |
| 28 | export function | `registerLeaderToolUseConfirmQueue` |
| 34 | export function | `getLeaderToolUseConfirmQueue` |
| 38 | export function | `unregisterLeaderToolUseConfirmQueue` |
| 42 | export function | `registerLeaderSetToolPermissionContext` |
| 48 | export function | `getLeaderSetToolPermissionContext` |
| 52 | export function | `unregisterLeaderSetToolPermissionContext` |

### `utils/swarm/permissionSync.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 49 | export constant | `SwarmPermissionRequestSchema` |
| 88 | export type | `SwarmPermissionRequest` |
| 95 | export type | `PermissionResolution` |
| 112 | export function | `getPermissionDir` |
| 119 | function | `getPendingDir` |
| 126 | function | `getResolvedDir` |
| 133 | async function | `ensurePermissionDirsAsync` |
| 146 | function | `getPendingRequestPath` |
| 153 | function | `getResolvedRequestPath` |
| 160 | export function | `generateRequestId` |
| 167 | export function | `createPermissionRequest` |
| 215 | export async function | `writePermissionRequest` |
| 256 | export async function | `readPendingPermissions` |
| 320 | export async function | `readResolvedPermission` |
| 360 | export async function | `resolvePermission` |
| 452 | export async function | `cleanupOldResolutions` |
| 523 | export type | `PermissionResponse` |
| 544 | export async function | `pollForResponse` |
| 570 | export async function | `removeWorkerResponse` |
| 581 | export function | `isTeamLeader` |
| 596 | export function | `isSwarmWorker` |
| 607 | export async function | `deleteResolvedPermission` |
| 641 | export constant | `submitPermissionRequest` |
| 651 | export async function | `getLeaderName` |
| 676 | export async function | `sendPermissionRequestViaMailbox` |
| 734 | export async function | `sendPermissionResponseViaMailbox` |
| 792 | export function | `generateSandboxRequestId` |
| 805 | export async function | `sendSandboxPermissionRequestViaMailbox` |
| 882 | export async function | `sendSandboxPermissionResponseViaMailbox` |

### `utils/swarm/reconnection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export function | `computeInitialTeamContext` |
| 75 | export function | `initializeTeammateContextFromSession` |

### `utils/swarm/spawnInProcess.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 45 | type | `SetAppStateFn` |
| 51 | export type | `SpawnContext` |
| 59 | export type | `InProcessSpawnConfig` |
| 77 | export type | `InProcessSpawnOutput` |
| 104 | export async function | `spawnInProcessTeammate` |
| 227 | export function | `killInProcessTeammate` |

### `utils/swarm/spawnUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export function | `getTeammateCommand` |
| 38 | export function | `buildInheritedCliFlags` |
| 135 | export function | `buildInheritedEnvVars` |

### `utils/swarm/teamHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export constant | `inputSchema` |
| 45 | export type | `SpawnTeamOutput` |
| 51 | export type | `CleanupOutput` |
| 57 | export type | `TeamAllowedPath` |
| 64 | export type | `TeamFile` |
| 92 | export type | `Input` |
| 94 | export type | `Output` |
| 100 | export function | `sanitizeName` |
| 108 | export function | `sanitizeAgentName` |
| 115 | export function | `getTeamDir` |
| 122 | export function | `getTeamFilePath` |
| 131 | export function | `readTeamFile` |
| 147 | export async function | `readTeamFileAsync` |
| 166 | function | `writeTeamFile` |
| 175 | export async function | `writeTeamFileAsync` |
| 188 | export function | `removeTeammateFromTeamFile` |
| 235 | export function | `addHiddenPaneId` |
| 259 | export function | `removeHiddenPaneId` |
| 285 | export function | `removeMemberFromTeam` |
| 326 | export function | `removeMemberByAgentId` |
| 357 | export function | `setMemberMode` |
| 397 | export function | `syncTeammateMode` |
| 415 | export function | `setMultipleMemberModes` |
| 454 | export async function | `setMemberActive` |
| 492 | async function | `destroyWorktree` |
| 560 | export function | `registerTeamForSessionCleanup` |
| 568 | export function | `unregisterTeamForSessionCleanup` |
| 576 | export async function | `cleanupSessionTeams` |
| 598 | async function | `killOrphanedTeammatePanes` |
| 641 | export async function | `cleanupTeamDirectories` |

### `utils/swarm/teammateInit.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | export function | `initializeTeammateHooks` |

### `utils/swarm/teammateLayoutManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | async function | `getBackend` |
| 22 | export function | `assignTeammateColor` |
| 38 | export function | `getTeammateColor` |
| 48 | export function | `clearTeammateColors` |
| 57 | export async function | `isInsideTmux` |
| 76 | export async function | `createTeammatePaneInSwarmView` |
| 88 | export async function | `enablePaneBorderStatus` |
| 100 | export async function | `sendCommandToPane` |

### `utils/swarm/teammateModel.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `getHardcodedTeammateModelFallback` |

### `utils/swarm/teammatePromptAddendum.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `TEAMMATE_SYSTEM_PROMPT_ADDENDUM` |

### `utils/systemDirectories.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `SystemDirectories` |
| 14 | type | `EnvLike` |
| 16 | type | `SystemDirectoriesOptions` |
| 27 | export function | `getSystemDirectories` |

### `utils/systemPrompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | function | `isProactiveActive_SAFE_TO_CALL_ANYWHERE` |
| 41 | export function | `buildEffectiveSystemPrompt` |

### `utils/systemPromptType.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `SystemPrompt` |
| 12 | export function | `asSystemPrompt` |

### `utils/systemTheme.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `SystemTheme` |
| 24 | export function | `getSystemThemeName` |
| 35 | export function | `setCachedSystemTheme` |
| 42 | export function | `resolveThemeSetting` |
| 60 | export function | `themeFromOscColor` |
| 68 | type | `Rgb` |
| 70 | function | `parseOscRgb` |
| 97 | function | `hexComponent` |
| 109 | function | `detectFromColorFgBg` |

### `utils/taggedId.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | function | `base58Encode` |
| 36 | function | `uuidToBigInt` |
| 51 | export function | `toTaggedId` |

### `utils/task/diskOutput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export constant | `MAX_TASK_OUTPUT_BYTES` |
| 31 | export constant | `MAX_TASK_OUTPUT_BYTES_DISPLAY` |
| 50 | export function | `getTaskOutputDir` |
| 58 | export function | `_resetTaskOutputDirForTest` |
| 65 | async function | `ensureOutputDir` |
| 72 | export function | `getTaskOutputPath` |
| 83 | function | `track` |
| 97 | export class | `DiskTaskOutput` |
| 245 | export async function | `_clearOutputsForTest` |
| 255 | function | `getOrCreateOutput` |
| 268 | export function | `appendTaskOutput` |
| 276 | export async function | `flushTaskOutput` |
| 288 | export function | `evictTaskOutput` |
| 304 | export async function | `getTaskOutputDelta` |
| 336 | export async function | `getTaskOutput` |
| 362 | export async function | `getTaskOutputSize` |
| 378 | export async function | `cleanupTaskOutput` |
| 400 | export function | `initTaskOutput` |
| 427 | export function | `initTaskOutputAsSymlink` |

### `utils/task/framework.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export constant | `POLL_INTERVAL_MS` |
| 25 | export constant | `STOPPED_DISPLAY_MS` |
| 28 | export constant | `PANEL_GRACE_MS` |
| 31 | export type | `TaskAttachment` |
| 41 | type | `SetAppState` |
| 48 | export function | `updateTaskState` |
| 77 | export function | `registerTask` |
| 125 | export function | `evictTerminalTask` |
| 149 | export function | `getRunningTasks` |
| 158 | export async function | `generateTaskAttachments` |
| 213 | export function | `applyTaskOffsetsAndEvictions` |
| 255 | export async function | `pollTasks` |
| 274 | function | `enqueueTaskNotification` |
| 295 | function | `getStatusText` |

### `utils/task/outputFormatting.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export constant | `TASK_MAX_OUTPUT_UPPER_LIMIT` |
| 5 | export constant | `TASK_MAX_OUTPUT_DEFAULT` |
| 7 | export function | `getMaxTaskOutputLength` |
| 22 | export function | `formatTaskOutput` |

### `utils/task/sdkProgress.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `emitTaskProgress` |

### `utils/task/TaskOutput.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `ProgressCallback` |
| 32 | export class | `TaskOutput` |

### `utils/tasks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `setLeaderTeamName` |
| 43 | export function | `clearLeaderTeamName` |
| 53 | export constant | `onTasksUpdated` |
| 61 | export function | `notifyTasksUpdated` |
| 69 | export constant | `TASK_STATUSES` |
| 71 | export constant | `TaskStatusSchema` |
| 74 | export type | `TaskStatus` |
| 76 | export constant | `TaskSchema` |
| 89 | export type | `Task` |
| 110 | function | `getHighWaterMarkPath` |
| 114 | async function | `readHighWaterMark` |
| 125 | async function | `writeHighWaterMark` |
| 133 | export function | `isTodoV2Enabled` |
| 147 | export async function | `resetTaskList` |
| 199 | export function | `getTaskListId` |
| 217 | export function | `sanitizePathComponent` |
| 221 | export function | `getTasksDir` |
| 229 | export function | `getTaskPath` |
| 233 | export async function | `ensureTasksDir` |
| 246 | async function | `findHighestTaskIdFromFiles` |
| 271 | async function | `findHighestTaskId` |
| 284 | export async function | `createTask` |
| 310 | export async function | `getTask` |
| 354 | async function | `updateTaskUnsafe` |
| 370 | export async function | `updateTask` |
| 393 | export async function | `deleteTask` |
| 443 | export async function | `listTasks` |
| 458 | export async function | `blockTask` |
| 488 | export type | `ClaimTaskResult` |
| 504 | function | `getTaskListLockPath` |
| 511 | async function | `ensureTaskListLockFile` |
| 525 | export type | `ClaimTaskOptions` |
| 541 | export async function | `claimTask` |
| 618 | async function | `claimTaskWithBusyCheck` |
| 697 | export type | `TeamMember` |
| 706 | export type | `AgentStatus` |
| 717 | function | `sanitizeName` |
| 724 | async function | `readTeamMembers` |
| 763 | export async function | `getAgentStatuses` |
| 803 | export type | `UnassignTasksResult` |
| 818 | export async function | `unassignTeammateTasks` |
| 862 | export constant | `DEFAULT_TASKS_MODE_TASK_LIST_ID` |

### `utils/teamDiscovery.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `TeamSummary` |
| 18 | export type | `TeammateStatus` |
| 39 | export function | `getTeammateStatuses` |

### `utils/teammate.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | export function | `getParentSessionId` |
| 56 | export function | `setDynamicTeamContext` |
| 72 | export function | `clearDynamicTeamContext` |
| 79 | export function | `getDynamicTeamContext` |
| 88 | export function | `getAgentId` |
| 98 | export function | `getAgentName` |
| 111 | export function | `getTeamName` |
| 125 | export function | `isTeammate` |
| 138 | export function | `getTeammateColor` |
| 149 | export function | `isPlanModeRequired` |
| 171 | export function | `isTeamLead` |
| 205 | export function | `hasActiveInProcessTeammates` |
| 220 | export function | `hasWorkingInProcessTeammates` |
| 238 | export function | `waitForTeammatesToBecomeIdle` |

### `utils/teammateContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export type | `TeammateContext` |
| 47 | export function | `getTeammateContext` |
| 59 | export function | `runWithTeammateContext` |
| 70 | export function | `isInProcessTeammate` |
| 83 | export function | `createTeammateContext` |

### `utils/teammateMailbox.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 43 | export type | `TeammateMessage` |
| 56 | export function | `getInboxPath` |
| 71 | async function | `ensureInboxDir` |
| 84 | export async function | `readMailbox` |
| 115 | export async function | `readUnreadMessages` |
| 134 | export async function | `writeToMailbox` |
| 201 | export async function | `markMessageAsReadByIndex` |
| 279 | export async function | `markMessagesAsRead` |
| 349 | export async function | `clearMailbox` |
| 373 | export function | `formatTeammateMessages` |
| 394 | export type | `IdleNotificationMessage` |
| 410 | export function | `createIdleNotification` |
| 435 | export function | `isIdleNotification` |
| 453 | export type | `PermissionRequestMessage` |
| 468 | export type | `PermissionResponseMessage` |
| 488 | export function | `createPermissionRequestMessage` |
| 512 | export function | `createPermissionResponseMessage` |
| 541 | export function | `isPermissionRequest` |
| 558 | export function | `isPermissionResponse` |
| 576 | export type | `SandboxPermissionRequestMessage` |
| 597 | export type | `SandboxPermissionResponseMessage` |
| 612 | export function | `createSandboxPermissionRequestMessage` |
| 633 | export function | `createSandboxPermissionResponseMessage` |
| 650 | export function | `isSandboxPermissionRequest` |
| 667 | export function | `isSandboxPermissionResponse` |
| 684 | export constant | `PlanApprovalRequestMessageSchema` |
| 695 | export type | `PlanApprovalRequestMessage` |
| 702 | export constant | `PlanApprovalResponseMessageSchema` |
| 713 | export type | `PlanApprovalResponseMessage` |
| 720 | export constant | `ShutdownRequestMessageSchema` |
| 730 | export type | `ShutdownRequestMessage` |
| 737 | export constant | `ShutdownApprovedMessageSchema` |
| 748 | export type | `ShutdownApprovedMessage` |
| 755 | export constant | `ShutdownRejectedMessageSchema` |
| 765 | export type | `ShutdownRejectedMessage` |
| 772 | export function | `createShutdownRequestMessage` |
| 789 | export function | `createShutdownApprovedMessage` |
| 808 | export function | `createShutdownRejectedMessage` |
| 831 | export async function | `sendShutdownRequestToMailbox` |
| 868 | export function | `isShutdownRequest` |
| 885 | export function | `isPlanApprovalRequest` |
| 902 | export function | `isShutdownApproved` |
| 919 | export function | `isShutdownRejected` |
| 936 | export function | `isPlanApprovalResponse` |
| 953 | export type | `TaskAssignmentMessage` |
| 965 | export function | `isTaskAssignment` |
| 983 | export type | `TeamPermissionUpdateMessage` |
| 1001 | export function | `isTeamPermissionUpdate` |
| 1019 | export constant | `ModeSetRequestMessageSchema` |
| 1027 | export type | `ModeSetRequestMessage` |
| 1034 | export function | `createModeSetRequestMessage` |
| 1048 | export function | `isModeSetRequest` |
| 1073 | export function | `isStructuredProtocolMessage` |
| 1101 | export async function | `markMessagesAsReadByPredicate` |
| 1149 | export function | `getLastPeerDmSummary` |

### `utils/teamMemoryOps.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `isTeamMemorySearch` |
| 26 | export function | `isTeamMemoryWriteOrEdit` |
| 42 | export function | `appendTeamMemorySummaryParts` |

### `utils/telemetry/betaSessionTracing.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | type | `APIMessage` |
| 65 | export function | `clearBetaTracingState` |
| 78 | export function | `isBetaTracingEnabled` |
| 103 | export function | `truncateContent` |
| 122 | function | `shortHash` |
| 129 | function | `hashSystemPrompt` |
| 136 | function | `hashMessage` |
| 149 | function | `extractSystemReminderContent` |
| 157 | interface | `FormattedMessages` |
| 166 | function | `formatMessagesForContext` |
| 210 | export interface | `LLMRequestNewContext` |
| 223 | export function | `addBetaInteractionAttributes` |
| 247 | export function | `addBetaLLMRequestAttributes` |
| 406 | export function | `addBetaLLMResponseAttributes` |
| 449 | export function | `addBetaToolInputAttributes` |
| 474 | export function | `addBetaToolResultAttributes` |

### `utils/telemetry/bigqueryExporter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | type | `DataPoint` |
| 28 | type | `Metric` |
| 35 | type | `InternalMetricsPayload` |
| 40 | export class | `BigQueryMetricsExporter` |

### `utils/telemetry/events.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | function | `isUserPromptLoggingEnabled` |
| 17 | export function | `redactIfDisabled` |
| 21 | export async function | `logOTelEvent` |

### `utils/telemetry/instrumentation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 73 | class | `TelemetryTimeoutError` |
| 75 | function | `telemetryTimeout` |
| 87 | export function | `bootstrapTelemetry` |
| 121 | export function | `parseExporterTypes` |
| 130 | async function | `getOtlpReaders` |
| 217 | async function | `getOtlpLogExporters` |
| 273 | async function | `getOtlpTraceExporters` |
| 324 | export function | `isTelemetryEnabled` |
| 328 | function | `getBigQueryExportingReader` |
| 336 | function | `isBigQueryMetricsEnabled` |
| 353 | async function | `initializeBetaTracing` |
| 421 | export async function | `initializeTelemetry` |
| 707 | export async function | `flushTelemetry` |
| 749 | function | `parseOtelHeadersEnvVar` |
| 768 | function | `getOTLPExporterConfig` |

### `utils/telemetry/logger.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export class | `ClaudeCodeDiagLogger` |

### `utils/telemetry/perfettoTracing.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 47 | export type | `TraceEventPhase` |
| 58 | export type | `TraceEvent` |
| 74 | type | `AgentInfo` |
| 85 | type | `PendingSpan` |
| 128 | function | `stringToNumericHash` |
| 135 | function | `getProcessIdForAgent` |
| 147 | function | `getCurrentAgentInfo` |
| 172 | function | `getTimestamp` |
| 179 | function | `generateSpanId` |
| 187 | function | `evictStaleSpans` |
| 214 | function | `buildTraceDocument` |
| 232 | function | `evictOldestEvents` |
| 253 | export function | `initializePerfettoTracing` |
| 340 | function | `emitProcessMetadata` |
| 384 | export function | `isPerfettoTracingEnabled` |
| 392 | export function | `registerAgent` |
| 416 | export function | `unregisterAgent` |
| 425 | export function | `startLLMRequestPerfettoSpan` |
| 468 | export function | `endLLMRequestPerfettoSpan` |
| 690 | export function | `startToolPerfettoSpan` |
| 727 | export function | `endToolPerfettoSpan` |
| 768 | export function | `startUserInputPerfettoSpan` |
| 801 | export function | `endUserInputPerfettoSpan` |
| 840 | export function | `emitPerfettoInstant` |
| 863 | export function | `emitPerfettoCounter` |
| 885 | export function | `startInteractionPerfettoSpan` |
| 918 | export function | `endInteractionPerfettoSpan` |
| 951 | function | `stopWriteInterval` |
| 965 | function | `closeOpenSpans` |
| 990 | async function | `periodicWrite` |
| 1011 | async function | `writePerfettoTrace` |
| 1042 | function | `writePerfettoTraceSync` |
| 1076 | export function | `getPerfettoEvents` |
| 1083 | export function | `resetPerfettoTracer` |
| 1106 | export async function | `triggerPeriodicWriteForTesting` |
| 1113 | export function | `evictStaleSpansForTesting` |
| 1117 | export constant | `MAX_EVENTS_FOR_TESTING` |
| 1118 | export function | `evictOldestEventsForTesting` |

### `utils/telemetry/pluginTelemetry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 48 | export function | `hashPluginId` |
| 66 | export type | `TelemetryPluginScope` |
| 72 | export function | `getTelemetryPluginScope` |
| 88 | export type | `EnabledVia` |
| 95 | export type | `InvocationTrigger` |
| 101 | export type | `SkillExecutionContext` |
| 104 | export type | `InstallSource` |
| 110 | export function | `getEnabledVia` |
| 133 | export function | `buildPluginTelemetryFields` |
| 173 | export function | `buildPluginCommandTelemetryFields` |
| 191 | export function | `logPluginsEnabledForSession` |
| 231 | export type | `PluginCommandErrorCategory` |
| 238 | export function | `classifyPluginCommandError` |
| 267 | export function | `logPluginLoadErrors` |

### `utils/telemetry/sessionTracing.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 47 | type | `APIMessage` |
| 49 | type | `SpanType` |
| 57 | interface | `SpanContext` |
| 81 | function | `getSpanId` |
| 100 | function | `ensureCleanupInterval` |
| 126 | export function | `isEnhancedTelemetryEnabled` |
| 148 | function | `isAnyTracingEnabled` |
| 152 | function | `getTracer` |
| 156 | function | `createSpanAttributes` |
| 176 | export function | `startInteractionSpan` |
| 237 | export function | `endInteractionSpan` |
| 274 | export function | `startLLMRequestSpan` |
| 353 | export function | `endLLMRequestSpan` |
| 466 | export function | `startToolSpan` |
| 526 | export function | `startToolBlockedOnUserSpan` |
| 577 | export function | `endToolBlockedOnUserSpan` |
| 626 | export function | `startToolExecutionSpan` |
| 657 | export function | `endToolExecutionSpan` |
| 691 | export function | `endToolSpan` |
| 738 | function | `isToolContentLoggingEnabled` |
| 747 | export function | `addToolContentEvent` |
| 778 | export function | `getCurrentSpan` |
| 788 | export async function | `executeInSpan` |
| 844 | export function | `startHookSpan` |
| 887 | export function | `endHookSpan` |

### `utils/telemetry/skillLoadedEvent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export async function | `logSkillsLoaded` |

### `utils/telemetryAttributes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | function | `shouldIncludeAttribute` |
| 29 | export function | `getTelemetryAttributes` |

### `utils/teleport.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 43 | export type | `TeleportResult` |
| 47 | export type | `TeleportProgressStep` |
| 48 | export type | `TeleportProgressCallback` |
| 54 | function | `createTeleportResumeSystemMessage` |
| 66 | function | `createTeleportResumeUserMessage` |
| 72 | type | `TeleportToRemoteResponse` |
| 92 | type | `TitleAndBranch` |
| 102 | async function | `generateTitleAndBranch` |
| 172 | export async function | `validateGitState` |
| 187 | async function | `fetchFromOrigin` |
| 215 | async function | `ensureUpstreamIsSet` |
| 251 | async function | `checkoutBranch` |
| 287 | async function | `getCurrentBranch` |
| 301 | export function | `processMessagesForTeleportResume` |
| 315 | export async function | `checkOutTeleportedSessionBranch` |
| 349 | export type | `RepoValidationResult` |
| 367 | export async function | `validateSessionRepository` |
| 430 | export async function | `teleportResumeCodeSession` |
| 509 | async function | `handleTeleportPrerequisites` |
| 544 | export async function | `teleportToRemoteWithErrorHandling` |
| 565 | export async function | `teleportFromSessionsAPI` |
| 621 | export type | `PollRemoteSessionResponse` |
| 633 | export async function | `pollRemoteSessionEvents` |
| 730 | export async function | `teleportToRemote` |
| 1200 | export async function | `archiveRemoteSession` |

### `utils/teleport/api.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export constant | `CCR_BYOC_BETA` |
| 24 | export function | `isTransientNetworkError` |
| 47 | export async function | `axiosGetWithRetry` |
| 84 | export type | `SessionStatus` |
| 86 | export type | `GitSource` |
| 93 | export type | `KnowledgeBaseSource` |
| 98 | export type | `SessionContextSource` |
| 101 | export type | `OutcomeGitInfo` |
| 107 | export type | `GitRepositoryOutcome` |
| 112 | export type | `Outcome` |
| 114 | export type | `SessionContext` |
| 127 | export type | `SessionResource` |
| 138 | export type | `ListSessionsResponse` |
| 145 | export constant | `CodeSessionSchema` |
| 175 | export type | `CodeSession` |
| 181 | export async function | `prepareApiRequest` |
| 204 | export async function | `fetchCodeSessionsFromSessionsAPI` |
| 276 | export function | `getOAuthHeaders` |
| 289 | export async function | `fetchSession` |
| 334 | export function | `getBranchFromSession` |
| 349 | export type | `RemoteMessageContent` |
| 361 | export async function | `sendEventToRemoteSession` |
| 425 | export async function | `updateSessionTitle` |

### `utils/teleport/environments.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `EnvironmentKind` |
| 10 | export type | `EnvironmentState` |
| 12 | export type | `EnvironmentResource` |
| 20 | export type | `EnvironmentListResponse` |
| 32 | export async function | `fetchEnvironments` |
| 76 | export async function | `createDefaultCloudEnvironment` |

### `utils/teleport/environmentSelection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export type | `EnvironmentSelectionInfo` |
| 24 | export async function | `getEnvironmentSelectionInfo` |

### `utils/teleport/gitBundle.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | type | `BundleScope` |
| 30 | export type | `BundleUploadResult` |
| 40 | type | `BundleFailReason` |
| 42 | type | `BundleCreateResult` |
| 50 | async function | `_bundleWithFallback` |
| 152 | export async function | `createAndUploadGitBundle` |

### `utils/tempfile.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `generateTempFilePath` |

### `utils/terminal.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | function | `wrapText` |
| 71 | export function | `renderTruncatedContent` |
| 119 | export function | `isOutputLineTruncated` |

### `utils/terminalPanel.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export function | `getTerminalPanelSocket` |
| 43 | export function | `getTerminalPanel` |
| 50 | class | `TerminalPanel` |

### `utils/textHighlighting.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `TextHighlight` |
| 21 | export type | `TextSegment` |
| 27 | export function | `segmentTextByHighlights` |
| 62 | class | `HighlightSegmenter` |
| 164 | function | `reduceCodes` |

### `utils/theme.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `Theme` |
| 91 | export constant | `THEME_NAMES` |
| 101 | export type | `ThemeName` |
| 103 | export constant | `THEME_SETTINGS` |
| 109 | export type | `ThemeSetting` |
| 598 | export function | `getTheme` |
| 626 | export function | `themeColorToAnsi` |

### `utils/thinking.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `ThinkingConfig` |
| 19 | export function | `isUltrathinkEnabled` |
| 29 | export function | `hasUltrathinkKeyword` |
| 36 | export function | `findThinkingTriggerPositions` |
| 80 | export function | `getRainbowColor` |
| 90 | export function | `modelSupportsThinking` |
| 113 | export function | `modelSupportsAdaptiveThinking` |
| 146 | export function | `shouldEnableThinkingByDefault` |

### `utils/timeouts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `EnvLike` |
| 12 | export function | `getDefaultBashTimeoutMs` |
| 28 | export function | `getMaxBashTimeoutMs` |

### `utils/tmuxSocket.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 44 | async function | `execTmux` |
| 91 | export function | `getClaudeSocketName` |
| 102 | export function | `getClaudeSocketPath` |
| 110 | export function | `setClaudeSocketInfo` |
| 118 | export function | `isSocketInitialized` |
| 135 | export function | `getClaudeTmuxEnv` |
| 151 | export async function | `checkTmuxAvailable` |
| 178 | export function | `isTmuxAvailable` |
| 187 | export function | `markTmuxToolUsed` |
| 195 | export function | `hasTmuxToolBeenUsed` |
| 208 | export async function | `ensureSocketInitialized` |
| 252 | async function | `killTmuxServer` |
| 268 | async function | `doInitialize` |
| 418 | export function | `resetSocketState` |

### `utils/todo/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `TodoItemSchema` |
| 15 | export type | `TodoItem` |
| 17 | export constant | `TodoListSchema` |
| 18 | export type | `TodoList` |

### `utils/tokenBudget.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | function | `parseBudgetMatch` |
| 21 | export function | `parseTokenBudget` |
| 31 | export function | `findTokenBudgetPositions` |
| 66 | export function | `getBudgetContinuationMessage` |

### `utils/tokens.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `getTokenUsage` |
| 28 | function | `getAssistantMessageId` |
| 46 | export function | `getTokenCountFromUsage` |
| 55 | export function | `tokenCountFromLastAPIResponse` |
| 79 | export function | `finalContextTokensFromLastResponse` |
| 123 | export function | `messageTokenCountFromLastAPIResponse` |
| 138 | export function | `getCurrentUsage` |
| 159 | export function | `doesMostRecentAssistantMessageExceed200k` |
| 183 | export function | `getAssistantMessageContentLength` |
| 226 | export function | `tokenCountWithEstimation` |

### `utils/toolErrors.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `formatError` |
| 24 | export function | `getErrorParts` |
| 47 | function | `formatValidationPath` |
| 66 | export function | `formatZodValidationError` |

### `utils/toolPool.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `isPrActivitySubscriptionTool` |
| 35 | export function | `applyCoordinatorToolFilter` |
| 55 | export function | `mergeAndFilterTools` |

### `utils/toolResultStorage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export constant | `TOOL_RESULTS_SUBDIR` |
| 30 | export constant | `PERSISTED_OUTPUT_TAG` |
| 31 | export constant | `PERSISTED_OUTPUT_CLOSING_TAG` |
| 34 | export constant | `TOOL_RESULT_CLEARED_MESSAGE` |
| 55 | export function | `getPersistenceThreshold` |
| 81 | export type | `PersistedToolResult` |
| 90 | export type | `PersistToolResultError` |
| 97 | function | `getSessionDir` |
| 104 | export function | `getToolResultsDir` |
| 109 | export constant | `PREVIEW_SIZE_BYTES` |
| 114 | export function | `getToolResultPath` |
| 122 | export async function | `ensureToolResultsDir` |
| 137 | export async function | `persistToolResult` |
| 189 | export function | `buildLargeToolResultMessage` |
| 205 | export async function | `processToolResultBlock` |
| 232 | export async function | `processPreMappedToolResultBlock` |
| 250 | export function | `isToolResultContentEmpty` |
| 272 | async function | `maybePersistLargeToolResult` |
| 339 | export function | `generatePreview` |
| 361 | export function | `isPersistError` |
| 390 | export type | `ContentReplacementState` |
| 395 | export function | `createContentReplacementState` |
| 405 | export function | `cloneContentReplacementState` |
| 421 | export function | `getPerMessageBudgetLimit` |
| 447 | export function | `provisionContentReplacementState` |
| 475 | export type | `ContentReplacementRecord` |
| 481 | export type | `ToolResultReplacementRecord` |
| 486 | type | `ToolResultCandidate` |
| 492 | type | `CandidatePartition` |
| 498 | function | `isContentAlreadyCompacted` |
| 507 | function | `hasImageBlock` |
| 518 | function | `contentSize` |
| 536 | function | `buildToolNameMap` |
| 557 | function | `collectCandidatesFromMessage` |
| 600 | function | `collectCandidatesByMessage` |
| 649 | function | `partitionByPriorDecision` |
| 675 | function | `selectFreshToReplace` |
| 699 | function | `replaceToolResultContents` |
| 728 | async function | `buildReplacement` |
| 769 | export async function | `enforceToolResultBudget` |
| 924 | export async function | `applyToolResultBudget` |
| 960 | export function | `reconstructContentReplacementState` |
| 1001 | export function | `reconstructForSubagentResume` |
| 1017 | function | `getFileSystemErrorMessage` |

### `utils/toolSchemaCache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `CachedSchema` |
| 20 | export function | `getToolSchemaCache` |
| 24 | export function | `clearToolSchemaCache` |

### `utils/toolSearch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 55 | function | `parseAutoPercentage` |
| 75 | function | `isAutoToolSearchMode` |
| 83 | function | `getAutoToolSearchPercentage` |
| 104 | function | `getAutoToolSearchTokenThreshold` |
| 115 | export function | `getAutoToolSearchCharThreshold` |
| 124 | function constant | `getDeferredToolTokenCount` |
| 161 | export type | `ToolSearchMode` |
| 172 | export function | `getToolSearchMode` |
| 210 | function | `getUnsupportedToolReferencePatterns` |
| 239 | export function | `modelSupportsToolReference` |
| 270 | export function | `isToolSearchEnabledOptimistic` |
| 330 | export function | `isToolSearchToolAvailable` |
| 340 | async function | `calculateDeferredToolDescriptionChars` |
| 385 | export async function | `isToolSearchEnabled` |
| 479 | export function | `isToolReferenceBlock` |
| 491 | function | `isToolReferenceWithName` |
| 505 | type | `ToolResultBlock` |
| 513 | function | `isToolResultBlockWithContent` |
| 545 | export function | `extractDiscoveredToolNames` |
| 594 | export type | `DeferredToolsDelta` |
| 614 | export type | `DeferredToolsDeltaScanContext` |
| 629 | export function | `isDeferredToolsDeltaEnabled` |
| 646 | export function | `getDeferredToolsDelta` |
| 712 | async function | `checkAutoThreshold` |

### `utils/transcriptSearch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `renderableSearchText` |
| 32 | function | `computeSearchText` |
| 134 | export function | `toolUseSearchText` |
| 171 | export function | `toolResultSearchText` |

### `utils/treeify.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `TreeNode` |
| 9 | export type | `TreeifyOptions` |
| 21 | type | `TreeCharacters` |
| 39 | export function | `treeify` |

### `utils/truncate.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `truncatePathMiddle` |
| 63 | export function | `truncateToWidth` |
| 82 | export function | `truncateStartToWidth` |
| 108 | export function | `truncateToWidthNoEllipsis` |
| 134 | export function | `truncate` |
| 160 | export function | `wrapText` |

### `utils/ultraplan/ccrSession.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export type | `PollFailReason` |
| 34 | export class | `UltraplanPollError` |
| 48 | export constant | `ULTRAPLAN_TELEPORT_SENTINEL` |
| 50 | export type | `ScanResult` |
| 66 | export type | `UltraplanPhase` |
| 80 | export class | `ExitPlanModeScanner` |
| 183 | export type | `PollResult` |
| 198 | export async function | `pollForApprovedExitPlanMode` |
| 310 | function | `contentToText` |
| 321 | function | `extractTeleportPlan` |
| 333 | function | `extractApprovedPlan` |

### `utils/ultraplan/keyword.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | type | `TriggerPosition` |
| 46 | function | `findKeywordTriggerPositions` |
| 97 | export function | `findUltraplanTriggerPositions` |
| 101 | export function | `findUltrareviewTriggerPositions` |
| 107 | export function | `hasUltraplanKeyword` |
| 111 | export function | `hasUltrareviewKeyword` |
| 120 | export function | `replaceUltraplanKeyword` |

### `utils/unaryLogging.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `CompletionType` |
| 12 | type | `LogEvent` |
| 23 | export async function | `logUnaryEvent` |

### `utils/undercover.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | export function | `isUndercover` |
| 39 | export function | `getUndercoverInstructions` |
| 80 | export function | `shouldShowUndercoverAutoNotice` |

### `utils/user.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export type | `GitHubActionsMetadata` |
| 34 | export type | `CoreUserData` |
| 53 | export async function | `initUser` |
| 67 | export function | `resetUserCache` |
| 78 | export function constant | `getCoreUserData` |
| 133 | export function | `getUserForGrowthBook` |
| 137 | function | `getEmail` |
| 162 | async function | `getEmailAsync` |
| 185 | export async function constant | `getGitEmail` |

### `utils/userAgent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `getClaudeCodeUserAgent` |

### `utils/userPromptKeywords.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `matchesNegativeKeyword` |
| 16 | export function | `matchesKeepGoingKeyword` |

### `utils/uuid.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `validateUuid` |
| 24 | export function | `createAgentId` |

### `utils/warningHandler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export constant | `MAX_WARNING_KEYS` |
| 16 | function | `isRunningFromBuildDirectory` |
| 43 | function | `isInternalWarning` |
| 52 | export function | `resetWarningHandler` |
| 60 | export function | `initializeWarningHandler` |

### `utils/which.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | async function | `whichNodeAsync` |
| 33 | function | `whichNodeSync` |
| 71 | export constant | `which` |
| 81 | export constant | `whichSync` |

### `utils/windowsPaths.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | function | `checkPathExists` |
| 29 | function | `findExecutable` |
| 87 | export function | `setShellIfWindows` |
| 98 | export function constant | `findGitBashPath` |
| 128 | export constant | `windowsPathToPosixPath` |
| 148 | export constant | `posixPathToWindowsPath` |

### `utils/withResolvers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export function | `withResolvers` |

### `utils/words.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 767 | function | `randomInt` |
| 777 | function | `pickRandom` |
| 785 | export function | `generateWordSlug` |
| 796 | export function | `generateShortWordSlug` |

### `utils/workloadContext.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export type | `Workload` |
| 26 | export constant | `WORKLOAD_CRON` |
| 32 | export function | `getWorkload` |
| 52 | export function | `runWithWorkload` |

### `utils/worktree.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 66 | export function | `validateWorktreeSlug` |
| 90 | async function | `mkdirRecursive` |
| 102 | async function | `symlinkDirectories` |
| 140 | export type | `WorktreeSession` |
| 158 | export function | `getCurrentWorktreeSession` |
| 167 | export function | `restoreWorktreeSession` |
| 171 | export function | `generateTmuxSessionName` |
| 180 | type | `WorktreeCreateResult` |
| 204 | function | `worktreesDir` |
| 217 | function | `flattenSlug` |
| 221 | export function | `worktreeBranchName` |
| 225 | function | `worktreePathFor` |
| 235 | async function | `getOrCreateWorktree` |
| 391 | export async function | `copyWorktreeIncludeFiles` |
| 510 | async function | `performPostCreationSetup` |
| 633 | export function | `parsePRReference` |
| 653 | export async function | `isTmuxAvailable` |
| 658 | export function | `getTmuxInstallInstructions` |
| 673 | export async function | `createTmuxSessionForWorktree` |
| 693 | export async function | `killTmuxSession` |
| 702 | export async function | `createWorktreeForSession` |
| 780 | export async function | `keepWorktree` |
| 813 | export async function | `cleanupWorktree` |
| 902 | export async function | `createAgentWorktree` |
| 961 | export async function | `removeAgentWorktree` |
| 1058 | export async function | `cleanupStaleAgentWorktrees` |
| 1144 | export async function | `hasWorktreeChanges` |
| 1180 | export async function | `execIntoTmuxWorktree` |

### `utils/worktreeModeEnabled.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `isWorktreeModeEnabled` |

### `utils/xdg.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `EnvLike` |
| 15 | type | `XDGOptions` |
| 20 | function | `resolveOptions` |
| 32 | export function | `getXDGStateHome` |
| 42 | export function | `getXDGCacheHome` |
| 52 | export function | `getXDGDataHome` |
| 62 | export function | `getUserBinDir` |

### `utils/xml.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `escapeXml` |
| 14 | export function | `escapeXmlAttr` |

### `utils/yaml.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export function | `parseYaml` |

### `utils/zodToJsonSchema.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `JsonSchema7Type` |
| 17 | export function | `zodToJsonSchema` |


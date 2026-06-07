# Source Function Index: services

## Purpose
List top-level declarations and line numbers for files in the `services` group.

## Source Facts
- Files in this group: 130.
- Files with detected declarations: 130.
- Detected declarations: 1220.

## Files

### `services/AgentSummary/agentSummary.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | function | `buildSummaryPrompt` |
| 46 | export function | `startAgentSummarization` |

### `services/analytics/config.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `isAnalyticsDisabled` |
| 36 | export function | `isFeedbackSurveyDisabled` |

### `services/analytics/datadog.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 85 | function | `camelToSnakeCase` |
| 89 | type | `DatadogLog` |
| 102 | async function | `flushLogs` |
| 121 | function | `scheduleFlush` |
| 130 | export async function constant | `initializeDatadog` |
| 151 | export async function | `shutdownDatadog` |
| 160 | export async function | `trackDatadogEvent` |
| 295 | function constant | `getUserBucket` |
| 301 | function | `getFlushIntervalMs` |

### `services/analytics/firstPartyEventLogger.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export type | `EventSamplingConfig` |
| 43 | export function | `getEventSamplingConfig` |
| 57 | export function | `shouldSampleEvent` |
| 88 | type | `BatchConfig` |
| 97 | function | `getBatchConfig` |
| 116 | export async function | `shutdown1PEventLogging` |
| 141 | export function | `is1PEventLoggingEnabled` |
| 156 | async function | `logEventTo1PAsync` |
| 216 | export function | `logEventTo1P` |
| 235 | export type | `GrowthBookExperimentData` |
| 245 | function | `getEnvironmentForGrowthBook` |
| 255 | export function | `logGrowthBookExperimentTo1P` |
| 312 | export function | `initialize1PEventLogging` |
| 407 | export async function | `reinitialize1PEventLoggingIfConfigChanged` |

### `services/analytics/firstPartyEventLoggingExporter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 44 | function | `getStorageDir` |
| 49 | type | `FirstPartyEventLoggingEvent` |
| 54 | type | `FirstPartyEventLoggingPayload` |
| 73 | export class | `FirstPartyEventLoggingExporter` |
| 781 | function | `getAxiosErrorContext` |

### `services/analytics/growthbook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export type | `GrowthBookUserAttributes` |
| 53 | type | `MalformedFeatureDefinition` |
| 70 | type | `StoredExperimentData` |
| 106 | type | `GrowthBookRefreshListener` |
| 110 | function | `callSafe` |
| 139 | export function | `onGrowthBookRefresh` |
| 170 | function | `getEnvOverrides` |
| 199 | export function | `hasGrowthBookEnvOverride` |
| 211 | function | `getConfigOverrides` |
| 227 | export function | `getAllGrowthBookFeatures` |
| 234 | export function | `getGrowthBookConfigOverrides` |
| 245 | export function | `setGrowthBookConfigOverride` |
| 273 | export function | `clearGrowthBookConfigOverrides` |
| 296 | function | `logExposureForFeature` |
| 327 | async function | `processRemoteEvalPayload` |
| 407 | function | `syncRemoteEvalToDisk` |
| 422 | function | `isGrowthBookEnabled` |
| 439 | export function | `getApiBaseUrlHost` |
| 454 | function | `getUserAttributes` |
| 490 | function constant | `getGrowthBookClient` |
| 622 | export function constant | `initializeGrowthBook` |
| 670 | async function | `getFeatureValueInternal` |
| 719 | export async function | `getFeatureValue_DEPRECATED` |
| 734 | export function | `getFeatureValue_CACHED_MAY_BE_STALE` |
| 783 | export function | `getFeatureValue_CACHED_WITH_REFRESH` |
| 804 | export function | `checkStatsigFeatureGate_CACHED_MAY_BE_STALE` |
| 851 | export async function | `checkSecurityRestrictionGate` |
| 904 | export async function | `checkGate_CACHED_OR_BLOCKING` |
| 943 | export function | `refreshGrowthBookAfterAuthChange` |
| 987 | export function | `resetGrowthBook` |
| 1027 | export async function | `refreshGrowthBookFeatures` |
| 1087 | export function | `setupPeriodicGrowthBookRefresh` |
| 1115 | export function | `stopPeriodicGrowthBookRefresh` |
| 1136 | export async function | `getDynamicConfig_BLOCKS_ON_INIT` |
| 1150 | export function | `getDynamicConfig_CACHED_MAY_BE_STALE` |

### `services/analytics/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 33 | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 45 | export function | `stripProtoFields` |
| 61 | type | `LogEventMetadata` |
| 63 | type | `QueuedEvent` |
| 72 | export type | `AnalyticsSink` |
| 95 | export function | `attachAnalyticsSink` |
| 133 | export function | `logEvent` |
| 154 | export async function | `logEventAsync` |
| 170 | export function | `_resetForTesting` |

### `services/analytics/metadata.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 57 | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 70 | export function | `sanitizeToolNameForAnalytics` |
| 86 | export function | `isToolDetailsLoggingEnabled` |
| 102 | export function | `isAnalyticsToolDetailsLoggingEnabled` |
| 145 | export function | `mcpToolDetailsForAnalytics` |
| 176 | export function | `extractMcpToolDetails` |
| 215 | export function | `extractSkillName` |
| 242 | function | `truncateToolInputValue` |
| 291 | export function | `extractToolInputForTelemetry` |
| 323 | export function | `getFileExtensionForAnalytics` |
| 372 | export function | `getFileExtensionsFromBashCommand` |
| 417 | export type | `EnvContext` |
| 457 | export type | `ProcessMetrics` |
| 472 | export type | `EventMetadata` |
| 501 | export type | `EnrichMetadataOptions` |
| 514 | function | `getAgentIdentification` |
| 566 | function constant | `getVersionBase` |
| 574 | async function constant | `buildEnvContext` |
| 648 | function | `buildProcessMetrics` |
| 693 | export async function | `getEventMetadata` |
| 749 | export type | `FirstPartyEventLoggingCoreMetadata` |
| 771 | export type | `FirstPartyEventLoggingMetadata` |
| 796 | export function | `to1PEventFormat` |

### `services/analytics/sink.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | type | `LogEventMetadata` |
| 29 | function | `shouldTrackDatadog` |
| 48 | function | `logEventImpl` |
| 80 | function | `logEventAsyncImpl` |
| 96 | export function | `initializeAnalyticsGates` |
| 109 | export function | `initializeAnalyticsSink` |

### `services/analytics/sinkKillswitch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export type | `SinkName` |
| 18 | export function | `isSinkKilled` |

### `services/api/adminRequests.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export type | `AdminRequestType` |
| 7 | export type | `AdminRequestStatus` |
| 9 | export type | `AdminRequestSeatUpgradeDetails` |
| 14 | export type | `AdminRequestCreateParams` |
| 24 | export type | `AdminRequest` |
| 49 | export async function | `createAdminRequest` |
| 71 | export async function | `getMyAdminRequests` |
| 94 | type | `AdminRequestEligibilityResponse` |
| 102 | export async function | `checkAdminRequestEligibility` |

### `services/api/bootstrap.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 40 | type | `BootstrapResponse` |
| 42 | async function | `fetchBootstrapAPI` |
| 114 | export async function | `fetchBootstrapData` |

### `services/api/claude.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 260 | type | `JsonValue` |
| 261 | type | `JsonObject` |
| 262 | type | `JsonArray` |
| 272 | export function | `getExtraBodyParams` |
| 333 | export function | `getPromptCachingEnabled` |
| 358 | export function | `getCacheControl` |
| 393 | function | `should1hCacheTTL` |
| 440 | function | `configureEffortParams` |
| 473 | type | `TaskBudgetParam` |
| 479 | export function | `configureTaskBudgetParams` |
| 503 | export function | `getAPIMetadata` |
| 530 | export async function | `verifyApiKey` |
| 588 | export function | `userMessageToMessageParam` |
| 633 | export function | `assistantMessageToMessageParam` |
| 676 | export type | `Options` |
| 709 | export async function | `queryModelWithoutStreaming` |
| 786 | function | `shouldDeferLspTool` |
| 807 | function | `getNonstreamingFallbackTimeoutMs` |
| 928 | function | `getPreviousRequestIdFromMessages` |
| 940 | function | `isMedia` |
| 946 | function | `isToolResult` |
| 956 | export function | `stripExcessMediaItems` |
| 2898 | export function | `cleanupStream` |
| 2924 | export function | `updateUsage` |
| 2993 | export function | `accumulateUsage` |
| 3040 | function | `isToolResultBlock` |
| 3052 | type | `CachedMCEditsBlock` |
| 3057 | type | `CachedMCPinnedEdits` |
| 3063 | export function | `addCacheBreakpoints` |
| 3213 | export function | `buildSystemPromptBlocks` |
| 3239 | type | `HaikuOptions` |
| 3241 | export async function | `queryHaiku` |
| 3293 | type | `QueryWithModelOptions` |
| 3300 | export async function | `queryWithModel` |
| 3354 | export constant | `MAX_NON_STREAMING_TOKENS` |
| 3364 | export function | `adjustParamsForNonStreaming` |
| 3394 | function | `isMaxTokensCapEnabled` |
| 3399 | export function | `getMaxOutputTokensForModel` |

### `services/api/client.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 73 | function | `createStderrLogger` |
| 88 | export async function | `getAnthropicClient` |
| 318 | async function | `configureApiKeyHeaders` |
| 330 | function | `getCustomHeaders` |
| 356 | export constant | `CLIENT_REQUEST_ID_HEADER` |
| 358 | function | `buildFetch` |

### `services/api/dumpPrompts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | function | `hashString` |
| 17 | type | `DumpState` |
| 29 | export function | `getLastApiRequests` |
| 36 | export function | `clearApiRequestCache` |
| 40 | export function | `clearDumpState` |
| 44 | export function | `clearAllDumpState` |
| 48 | export function | `addApiRequestToCache` |
| 59 | export function | `getDumpPromptsPath` |
| 67 | function | `appendToFile` |
| 74 | function | `initFingerprint` |
| 90 | function | `dumpRequest` |
| 146 | export function | `createDumpPromptsFetch` |

### `services/api/emptyUsage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `EMPTY_USAGE` |

### `services/api/errors.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 54 | export constant | `API_ERROR_MESSAGE_PREFIX` |
| 56 | export function | `startsWithApiErrorPrefix` |
| 62 | export constant | `PROMPT_TOO_LONG_ERROR_MESSAGE` |
| 64 | export function | `isPromptTooLongMessage` |
| 85 | export function | `parsePromptTooLongTokenCounts` |
| 104 | export function | `getPromptTooLongTokenGap` |
| 133 | export function | `isMediaSizeError` |
| 147 | export function | `isMediaSizeErrorMessage` |
| 154 | export constant | `CREDIT_BALANCE_TOO_LOW_ERROR_MESSAGE` |
| 155 | export constant | `INVALID_API_KEY_ERROR_MESSAGE` |
| 156 | export constant | `INVALID_API_KEY_ERROR_MESSAGE_EXTERNAL` |
| 158 | export constant | `ORG_DISABLED_ERROR_MESSAGE_ENV_KEY_WITH_OAUTH` |
| 160 | export constant | `ORG_DISABLED_ERROR_MESSAGE_ENV_KEY` |
| 162 | export constant | `TOKEN_REVOKED_ERROR_MESSAGE` |
| 164 | export constant | `CCR_AUTH_ERROR_MESSAGE` |
| 166 | export constant | `REPEATED_529_ERROR_MESSAGE` |
| 167 | export constant | `CUSTOM_OFF_SWITCH_MESSAGE` |
| 169 | export constant | `API_TIMEOUT_ERROR_MESSAGE` |
| 170 | export function | `getPdfTooLargeErrorMessage` |
| 176 | export function | `getPdfPasswordProtectedErrorMessage` |
| 181 | export function | `getPdfInvalidErrorMessage` |
| 186 | export function | `getImageTooLargeErrorMessage` |
| 191 | export function | `getRequestTooLargeErrorMessage` |
| 197 | export constant | `OAUTH_ORG_NOT_ALLOWED_ERROR_MESSAGE` |
| 200 | export function | `getTokenRevokedErrorMessage` |
| 206 | export function | `getOauthOrgNotAllowedErrorMessage` |
| 217 | function | `isCCRMode` |
| 222 | function | `logToolUseToolResultMismatch` |
| 387 | export function | `isValidAPIMessage` |
| 401 | type | `AmazonError` |
| 411 | export function | `extractUnknownErrorFormat` |
| 425 | export function | `getAssistantMessageFromError` |
| 940 | function | `get3PModelFallbackSuggestion` |
| 965 | export function | `classifyAPIError` |
| 1163 | export function | `categorizeRetryableAPIError` |
| 1184 | export function | `getErrorMessageIfRefusal` |

### `services/api/errorUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export type | `ConnectionErrorDetails` |
| 42 | export function | `extractConnectionErrorDetails` |
| 94 | export function | `getSSLErrorHint` |
| 107 | function | `sanitizeMessageHTML` |
| 122 | export function | `sanitizeAPIError` |
| 144 | type | `NestedAPIError` |
| 151 | function | `hasNestedError` |
| 169 | function | `extractNestedErrorMessage` |
| 200 | export function | `formatAPIError` |

### `services/api/filesApi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | function | `getDefaultApiBaseUrl` |
| 40 | function | `logDebugError` |
| 44 | function | `logDebug` |
| 52 | export type | `File` |
| 60 | export type | `FilesApiConfig` |
| 72 | export type | `DownloadResult` |
| 87 | type | `RetryResult` |
| 97 | async function | `retryWithBackoff` |
| 132 | export async function | `downloadFile` |
| 187 | export function | `buildDownloadPath` |
| 219 | export async function | `downloadAndSaveFile` |
| 280 | async function | `parallelWithLimit` |
| 317 | export async function | `downloadSessionFiles` |
| 354 | export type | `UploadResult` |
| 378 | export async function | `uploadFile` |
| 555 | class | `UploadNonRetriableError` |
| 570 | export async function | `uploadSessionFiles` |
| 602 | export type | `FileMetadata` |
| 617 | export async function | `listFilesCreatedAfter` |
| 722 | export function | `parseFileSpecs` |

### `services/api/firstTokenDate.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export async function | `fetchAndStoreClaudeCodeFirstTokenDate` |

### `services/api/grove.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export type | `AccountSettings` |
| 30 | export type | `GroveConfig` |
| 42 | export type | `ApiResult` |
| 52 | export function constant | `getGroveSettings` |
| 90 | export async function | `markGroveNoticeViewed` |
| 120 | export async function | `updateGroveSettings` |
| 157 | export async function | `isQualifiedForGrove` |
| 198 | async function | `fetchAndStoreGroveConfig` |
| 232 | export function constant | `getGroveNoticeConfig` |
| 284 | export function | `calculateShouldShowGrove` |
| 323 | export async function | `checkGroveForNonInteractive` |

### `services/api/logging.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 46 | export type | `GlobalCacheStrategy` |
| 48 | function | `getErrorMessage` |
| 56 | type | `KnownGateway` |
| 107 | function | `detectGateway` |
| 141 | function | `getAnthropicEnvMetadata` |
| 164 | function | `getBuildAgeMinutes` |
| 171 | export function | `logAPIQuery` |
| 235 | export function | `logAPIError` |
| 398 | function | `logAPISuccess` |
| 581 | export function | `logAPISuccessAndDuration` |

### `services/api/metricsOptOut.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `MetricsEnabledResponse` |
| 16 | type | `MetricsStatus` |
| 33 | async function | `_fetchMetricsEnabled` |
| 53 | async function | `_checkMetricsEnabledAPI` |
| 94 | async function | `refreshMetricsStatus` |
| 128 | export async function | `checkMetricsEnabled` |
| 157 | export function constant | `_clearMetricsEnabledCacheForTesting` |

### `services/api/overageCreditGrant.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `OverageCreditGrantInfo` |
| 17 | type | `CachedGrantEntry` |
| 29 | async function | `fetchOverageCreditGrant` |
| 48 | export function | `getCachedOverageCreditGrant` |
| 61 | export function | `invalidateOverageCreditGrantCache` |
| 77 | export async function | `refreshOverageCreditGrantCache` |
| 127 | export function | `formatGrantAmount` |

### `services/api/promptCacheBreakDetection.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | function | `getCacheBreakDiffPath` |
| 28 | type | `PreviousState` |
| 71 | type | `PendingChanges` |
| 126 | export constant | `CACHE_TTL_1HOUR_MS` |
| 129 | function | `isExcludedModel` |
| 149 | function | `getTrackingKey` |
| 160 | function | `stripCacheControl` |
| 170 | function | `computeHash` |
| 183 | function | `sanitizeToolName` |
| 187 | function | `computePerToolHashes` |
| 198 | function | `getSystemCharCount` |
| 206 | function | `buildDiffableContent` |
| 227 | export type | `PromptStateSnapshot` |
| 247 | export function | `recordPromptState` |
| 437 | export async function | `checkResponseForCacheBreak` |
| 673 | export function | `notifyCacheDeletion` |
| 689 | export function | `notifyCompaction` |
| 700 | export function | `cleanupAgentTracking` |
| 704 | export function | `resetPromptCacheBreakDetection` |
| 708 | async function | `writeCacheBreakDiff` |

### `services/api/referral.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export async function | `fetchReferralEligibility` |
| 47 | export async function | `fetchReferralRedemptions` |
| 71 | function | `shouldCheckForPasses` |
| 83 | export function | `checkCachedPassesEligibility` |
| 139 | export function | `formatCreditAmount` |
| 150 | export function | `getCachedReferrerReward` |
| 162 | export function | `getCachedRemainingPasses` |
| 174 | export async function | `fetchAndStorePassesEligibility` |
| 231 | export async function | `getCachedOrFetchPassesEligibility` |
| 274 | export async function | `prefetchPassesEligibility` |

### `services/api/sessionIngress.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | interface | `SessionIngressError` |
| 42 | function | `getOrCreateSequentialAppend` |
| 63 | async function | `appendSessionLogImpl` |
| 193 | export async function | `appendSessionLog` |
| 217 | export async function | `getSessionLogs` |
| 246 | export async function | `getSessionLogsViaOAuth` |
| 267 | type | `TeleportEventsResponse` |
| 291 | export async function | `getTeleportEvents` |
| 420 | async function | `fetchSessionLogsFromUrl` |
| 491 | function | `findLastUuid` |
| 502 | export function | `clearSession` |
| 511 | export function | `clearAllSessions` |

### `services/api/ultrareviewQuota.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `UltrareviewQuotaResponse` |
| 19 | export async function | `fetchUltrareviewQuota` |

### `services/api/usage.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `RateLimit` |
| 17 | export type | `ExtraUsage` |
| 24 | export type | `Utilization` |
| 33 | export async function | `fetchUtilization` |

### `services/api/withRetry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 50 | function constant | `abortError` |
| 55 | export constant | `BASE_DELAY_MS` |
| 84 | function | `shouldRetry529` |
| 100 | function | `isPersistentRetryEnabled` |
| 106 | function | `isTransientCapacityError` |
| 112 | function | `isStaleConnectionError` |
| 120 | export interface | `RetryContext` |
| 127 | interface | `RetryOptions` |
| 144 | export class | `CannotRetryError` |
| 160 | export class | `FallbackTriggeredError` |
| 519 | function | `getRetryAfter` |
| 530 | export function | `getRetryDelay` |
| 550 | export function | `parseMaxTokensContextOverflowError` |
| 600 | function | `isFastModeNotEnabledError` |
| 610 | export function | `is529Error` |
| 623 | function | `isOAuthTokenRevokedError` |
| 631 | function | `isBedrockAuthError` |
| 650 | function | `handleAwsCredentialError` |
| 660 | function | `isGoogleAuthLibraryCredentialError` |
| 670 | function | `isVertexAuthError` |
| 688 | function | `handleGcpCredentialError` |
| 696 | function | `shouldRetry` |
| 789 | export function | `getDefaultMaxRetries` |
| 795 | function | `getMaxRetries` |
| 803 | function | `getRetryAfterMs` |
| 814 | function | `getRateLimitResetDelayMs` |

### `services/autoDream/autoDream.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 58 | type | `AutoDreamConfig` |
| 73 | function | `getConfig` |
| 95 | function | `isGateOpen` |
| 105 | function | `isForced` |
| 109 | type | `AppendSystemMessageFn` |
| 122 | export function | `initAutoDream` |
| 281 | function | `makeDreamProgressWatcher` |
| 319 | export async function | `executeAutoDream` |

### `services/autoDream/config.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export function | `isAutoDreamEnabled` |

### `services/autoDream/consolidationLock.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | function | `lockPath` |
| 29 | export async function | `readLastConsolidatedAt` |
| 46 | export async function | `tryAcquireConsolidationLock` |
| 91 | export async function | `rollbackConsolidationLock` |
| 118 | export async function | `listSessionsTouchedSince` |
| 130 | export async function | `recordConsolidation` |

### `services/autoDream/consolidationPrompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `buildConsolidationPrompt` |

### `services/awaySummary.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `buildAwaySummaryPrompt` |
| 29 | export async function | `generateAwaySummary` |

### `services/claudeAiLimits.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | type | `QuotaStatus` |
| 29 | type | `RateLimitType` |
| 38 | type | `EarlyWarningThreshold` |
| 43 | type | `EarlyWarningConfig` |
| 87 | export function | `getRateLimitDisplayName` |
| 98 | function | `computeTimeProgress` |
| 107 | export type | `OverageDisabledReason` |
| 122 | export type | `ClaudeAILimits` |
| 139 | export constant | `currentLimits` |
| 150 | type | `RawWindowUtilization` |
| 154 | type | `RawUtilization` |
| 160 | export function | `getRawUtilization` |
| 164 | function | `extractRawUtilization` |
| 181 | type | `StatusChangeListener` |
| 182 | export constant | `statusListeners` |
| 184 | export function | `emitStatusChange` |
| 199 | async function | `makeTestQuery` |
| 220 | export async function | `checkQuotaStatus` |
| 255 | function | `getHeaderBasedEarlyWarning` |
| 301 | function | `getTimeRelativeEarlyWarning` |
| 347 | function | `getEarlyWarningFromHeaders` |
| 376 | function | `computeNewLimitsFromHeaders` |
| 441 | function | `cacheExtraUsageDisabledReason` |
| 454 | export function | `extractQuotaStatusFromHeaders` |
| 487 | export function | `extractQuotaStatusFromError` |

### `services/claudeAiLimitsHook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export function | `useClaudeAiLimits` |

### `services/compact/apiMicrocompact.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | export type | `ContextEditStrategy` |
| 59 | export type | `ContextManagementConfig` |
| 64 | export function | `getAPIContextManagement` |

### `services/compact/autoCompact.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | export function | `getEffectiveContextWindowSize` |
| 51 | export type | `AutoCompactTrackingState` |
| 62 | export constant | `AUTOCOMPACT_BUFFER_TOKENS` |
| 63 | export constant | `WARNING_THRESHOLD_BUFFER_TOKENS` |
| 64 | export constant | `ERROR_THRESHOLD_BUFFER_TOKENS` |
| 65 | export constant | `MANUAL_COMPACT_BUFFER_TOKENS` |
| 72 | export function | `getAutoCompactThreshold` |
| 93 | export function | `calculateTokenWarningState` |
| 147 | export function | `isAutoCompactEnabled` |
| 160 | export async function | `shouldAutoCompact` |
| 241 | export async function | `autoCompactIfNeeded` |

### `services/compact/compact.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 122 | export constant | `POST_COMPACT_MAX_FILES_TO_RESTORE` |
| 123 | export constant | `POST_COMPACT_TOKEN_BUDGET` |
| 124 | export constant | `POST_COMPACT_MAX_TOKENS_PER_FILE` |
| 129 | export constant | `POST_COMPACT_MAX_TOKENS_PER_SKILL` |
| 130 | export constant | `POST_COMPACT_SKILLS_TOKEN_BUDGET` |
| 145 | export function | `stripImagesFromMessages` |
| 211 | export function | `stripReinjectedAttachments` |
| 225 | export constant | `ERROR_MESSAGE_NOT_ENOUGH_MESSAGES` |
| 243 | export function | `truncateHeadForPTLRetry` |
| 293 | export constant | `ERROR_MESSAGE_PROMPT_TOO_LONG` |
| 295 | export constant | `ERROR_MESSAGE_USER_ABORT` |
| 296 | export constant | `ERROR_MESSAGE_INCOMPLETE_RESPONSE` |
| 299 | export interface | `CompactionResult` |
| 317 | export type | `RecompactionInfo` |
| 330 | export function | `buildPostCompactMessages` |
| 349 | export function | `annotateBoundaryWithPreservedSegment` |
| 374 | export function | `mergeHookInstructions` |
| 387 | export async function | `compactConversation` |
| 772 | export async function | `partialCompactConversation` |
| 1108 | function | `addErrorNotificationIfNeeded` |
| 1125 | export function | `createCompactCanUseTool` |
| 1136 | async function | `streamCompactSummary` |
| 1415 | export async function | `createPostCompactFileAttachments` |
| 1470 | export function | `createPlanAttachmentIfNeeded` |
| 1494 | export function | `createSkillAttachmentIfNeeded` |
| 1542 | export async function | `createPlanModeAttachmentIfNeeded` |
| 1568 | export async function | `createAsyncAgentAttachmentsIfNeeded` |
| 1610 | function | `collectReadToolFilePaths` |
| 1666 | function | `truncateToTokens` |
| 1674 | function | `shouldExcludeFromPostCompactRestore` |

### `services/compact/compactWarningHook.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export function | `useCompactWarningSuppression` |

### `services/compact/compactWarningState.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `compactWarningStore` |
| 11 | export function | `suppressCompactWarning` |
| 16 | export function | `clearCompactWarningSuppression` |

### `services/compact/grouping.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `groupMessagesByApiRound` |

### `services/compact/microCompact.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export constant | `TIME_BASED_MC_CLEARED_MESSAGE` |
| 62 | async function | `getCachedMCModule` |
| 71 | function | `ensureCachedMCState` |
| 88 | export function | `consumePendingCacheEdits` |
| 100 | export function | `getPinnedCacheEdits` |
| 111 | export function | `pinCacheEdits` |
| 124 | export function | `markToolsSentToAPIState` |
| 130 | export function | `resetMicrocompactState` |
| 138 | function | `calculateToolResultTokens` |
| 164 | export function | `estimateMessageTokens` |
| 207 | export type | `PendingCacheEdits` |
| 215 | export type | `MicrocompactResult` |
| 226 | function | `collectCompactableToolIds` |
| 249 | function | `isMainThreadSource` |
| 253 | export async function | `microcompactMessages` |
| 305 | async function | `cachedMicrocompactPath` |
| 422 | export function | `evaluateTimeBasedTrigger` |
| 446 | function | `maybeTimeBasedMicrocompact` |

### `services/compact/postCompactCleanup.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export function | `runPostCompactCleanup` |

### `services/compact/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 274 | export function | `getPartialCompactPrompt` |
| 293 | export function | `getCompactPrompt` |
| 311 | export function | `formatCompactSummary` |
| 337 | export function | `getCompactUserSummaryMessage` |

### `services/compact/sessionMemoryCompact.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 47 | export type | `SessionMemoryCompactConfig` |
| 57 | export constant | `DEFAULT_SM_COMPACT_CONFIG` |
| 74 | export function | `setSessionMemoryCompactConfig` |
| 86 | export function | `getSessionMemoryCompactConfig` |
| 93 | export function | `resetSessionMemoryCompactConfig` |
| 102 | async function | `initSessionMemoryCompactConfig` |
| 135 | export function | `hasTextBlocks` |
| 155 | function | `getToolResultIds` |
| 175 | function | `hasToolUseWithIds` |
| 232 | export function | `adjustIndexToPreserveAPIInvariants` |
| 324 | export function | `calculateMessagesToKeepIndex` |
| 403 | export function | `shouldUseSessionMemoryCompaction` |
| 437 | function | `createCompactionResultFromSessionMemory` |
| 514 | export async function | `trySessionMemoryCompaction` |

### `services/compact/timeBasedMCConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `TimeBasedMCConfig` |
| 36 | export function | `getTimeBasedMCConfig` |

### `services/diagnosticTracking.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | class | `DiagnosticsTrackingError` |
| 14 | export interface | `Diagnostic` |
| 25 | export interface | `DiagnosticFile` |
| 30 | export class | `DiagnosticTrackingService` |
| 397 | export constant | `diagnosticTracker` |

### `services/extractMemories/extractMemories.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 78 | function | `isModelVisibleMessage` |
| 82 | function | `countModelVisibleMessagesSince` |
| 121 | function | `hasMemoryWritesSince` |
| 154 | function | `denyAutoMemTool` |
| 171 | export function | `createAutoMemCanUseTool` |
| 232 | function | `getWrittenFilePath` |
| 251 | function | `extractWrittenPaths` |
| 275 | type | `AppendSystemMessageFn` |
| 296 | export function | `initExtractMemories` |
| 598 | export async function | `executeExtractMemories` |
| 611 | export async function | `drainPendingExtraction` |

### `services/extractMemories/prompts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 29 | function | `opener` |
| 50 | export function | `buildExtractAutoOnlyPrompt` |
| 101 | export function | `buildExtractCombinedPrompt` |

### `services/internalLogging.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | async function constant | `getKubernetesNamespace` |
| 35 | export async function constant | `getContainerId` |
| 71 | export async function | `logPermissionContextForAnts` |

### `services/lsp/config.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export async function | `getAllLspServers` |

### `services/lsp/LSPClient.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export type | `LSPClient` |
| 51 | export function | `createLSPClient` |

### `services/lsp/LSPDiagnosticRegistry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `PendingLSPDiagnostic` |
| 65 | export function | `registerPendingLSPDiagnostic` |
| 91 | function | `severityToNumber` |
| 110 | function | `createDiagnosticKey` |
| 136 | function | `deduplicateDiagnosticFiles` |
| 193 | export function | `checkForLSPDiagnostics` |
| 346 | export function | `clearAllLSPDiagnostics` |
| 357 | export function | `resetAllLSPDiagnosticState` |
| 372 | export function | `clearDeliveredDiagnosticsForFile` |
| 384 | export function | `getPendingLSPDiagnosticCount` |

### `services/lsp/LSPServerInstance.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | export type | `LSPServerInstance` |
| 90 | export function | `createLSPServerInstance` |
| 499 | function | `withTimeout` |

### `services/lsp/LSPServerManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export type | `LSPServerManager` |
| 59 | export function | `createLSPServerManager` |

### `services/lsp/manager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `InitializationState` |
| 48 | export function | `_resetLspManagerForTesting` |
| 63 | export function | `getLspServerManager` |
| 76 | export function | `getInitializationStatus` |
| 100 | export function | `isLspConnected` |
| 121 | export async function | `waitForInitialization` |
| 145 | export function | `initializeLspServerManager` |
| 226 | export function | `reinitializeLspServerManager` |
| 267 | export async function | `shutdownLspServerManager` |

### `services/lsp/passiveFeedback.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `mapLSPSeverity` |
| 43 | export function | `formatDiagnosticsForAttachment` |
| 105 | export type | `HandlerRegistrationResult` |
| 125 | export function | `registerLSPNotificationHandlers` |

### `services/MagicDocs/magicDocs.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | type | `MagicDocInfo` |
| 44 | export function | `clearTrackedMagicDocs` |
| 52 | export function | `detectMagicDocHeader` |
| 87 | export function | `registerMagicDoc` |
| 99 | function | `getMagicDocsAgent` |
| 114 | async function | `updateMagicDoc` |
| 242 | export async function | `initMagicDocs` |

### `services/MagicDocs/prompts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | function | `getUpdatePromptTemplate` |
| 66 | async function | `loadMagicDocsPrompt` |
| 81 | function | `substituteVariables` |
| 98 | export async function | `buildMagicDocsUpdatePrompt` |

### `services/mcp/auth.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 71 | type | `MCPRefreshFailureReason` |
| 84 | type | `MCPOAuthFlowErrorReason` |
| 112 | function | `redactSensitiveUrlParams` |
| 157 | export async function | `normalizeOAuthErrorBody` |
| 198 | function | `createAuthFetch` |
| 256 | async function | `fetchAuthServerMetadata` |
| 313 | export class | `AuthenticationCancelledError` |
| 325 | export function | `getServerKey` |
| 349 | export function | `hasMcpDiscoveryButNoToken` |
| 381 | async function | `revokeToken` |
| 467 | export async function | `revokeServerTokens` |
| 620 | export function | `clearServerTokensFromLocalStorage` |
| 636 | type | `WWWAuthenticateParams` |
| 641 | type | `XaaFailureStage` |
| 664 | async function | `performMCPXaaAuth` |
| 847 | export async function | `performMCPOAuthFlow` |
| 1354 | export function | `wrapFetchWithStepUpDetection` |
| 1376 | export class | `ClaudeAuthProvider` |
| 2362 | export async function | `readClientSecret` |
| 2399 | export function | `saveMcpClientSecret` |
| 2416 | export function | `clearMcpClientConfig` |
| 2430 | export function | `getMcpClientConfig` |
| 2445 | function | `getScopeFromMetadata` |

### `services/mcp/channelAllowlist.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export type | `ChannelAllowlistEntry` |
| 37 | export function | `getChannelAllowlist` |
| 51 | export function | `isChannelsEnabled` |
| 67 | export function | `isChannelAllowlisted` |

### `services/mcp/channelNotification.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 37 | export constant | `ChannelMessageNotificationSchema` |
| 62 | export constant | `CHANNEL_PERMISSION_METHOD` |
| 64 | export constant | `ChannelPermissionNotificationSchema` |
| 85 | export constant | `CHANNEL_PERMISSION_REQUEST_METHOD` |
| 87 | export type | `ChannelPermissionRequestParams` |
| 106 | export function | `wrapChannelMessage` |
| 127 | export function | `getEffectiveChannelAllowlist` |
| 140 | export type | `ChannelGateResult` |
| 161 | export function | `findChannelEntry` |
| 191 | export function | `gateChannelServer` |

### `services/mcp/channelPermissions.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export function | `isChannelPermissionRelayEnabled` |
| 40 | export type | `ChannelPermissionResponse` |
| 46 | export type | `ChannelPermissionCallbacks` |
| 75 | export constant | `PERMISSION_REPLY_RE` |
| 112 | function | `hashToId` |
| 140 | export function | `shortRequestId` |
| 160 | export function | `truncateForPreview` |
| 177 | export function | `filterPermissionRelayClients` |
| 209 | export function | `createChannelPermissionCallbacks` |

### `services/mcp/claudeai.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | type | `ClaudeAIMcpServer` |
| 24 | type | `ClaudeAIMcpServersResponse` |
| 39 | export function constant | `fetchClaudeAIMcpConfigsIfEligible` |
| 140 | export function | `clearClaudeAIMcpConfigsCache` |
| 154 | export function | `markClaudeAiMcpConnected` |
| 162 | export function | `hasClaudeAiMcpEverConnected` |

### `services/mcp/client.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 152 | export class | `McpAuthError` |
| 165 | class | `McpSessionExpiredError` |
| 177 | export class | `McpToolCallError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 193 | export function | `isMcpSessionExpiredError` |
| 224 | function | `getMcpToolTimeoutMs` |
| 259 | type | `McpAuthCacheData` |
| 261 | function | `getMcpAuthCachePath` |
| 271 | function | `getMcpAuthCache` |
| 280 | async function | `isMcpAuthCached` |
| 293 | function | `setMcpAuthCacheEntry` |
| 311 | export function | `clearMcpAuthCache` |
| 323 | function | `mcpBaseUrlAnalytics` |
| 340 | function | `handleRemoteAuthFailure` |
| 372 | export function | `createClaudeAiProxyFetch` |
| 425 | type | `WsClientLike` |
| 436 | async function | `createNodeWsClient` |
| 456 | function | `getConnectionTimeoutMs` |
| 492 | export function | `wrapFetchWithTimeout` |
| 552 | export function | `getMcpServerConnectionBatchSize` |
| 556 | function | `getRemoteMcpServerConnectionBatchSize` |
| 563 | function | `isLocalMcpServer` |
| 569 | function | `isIncludedMcpTool` |
| 581 | export function | `getServerCacheKey` |
| 595 | export function constant | `connectToServer` |
| 1240 | function constant | `closeTransportAndRejectPending` |
| 1249 | function constant | `isTerminalConnectionError` |
| 1404 | function constant | `cleanup` |
| 1577 | function constant | `wrappedCleanup` |
| 1648 | export async function | `clearServerCache` |
| 1688 | export async function | `ensureConnectedClient` |
| 1710 | export function | `areMcpConfigsEqual` |
| 1733 | export function | `mcpToolInputToAutoClassifierInput` |
| 1743 | export constant | `fetchToolsForClient` |
| 2000 | export constant | `fetchResourcesForClient` |
| 2033 | export constant | `fetchCommandsForClient` |
| 2116 | export async function | `callIdeRpc` |
| 2137 | export async function | `reconnectMcpServerImpl` |
| 2218 | async function | `processBatched` |
| 2226 | export async function | `getMcpToolsCommandsAndResources` |
| 2408 | export function | `prefetchAllMcpResources` |
| 2478 | export async function | `transformResultContent` |
| 2598 | async function | `persistBlobToTextBlock` |
| 2632 | export type | `MCPResultType` |
| 2634 | export type | `TransformedMCPResult` |
| 2644 | export function | `inferCompactSchema` |
| 2662 | export async function | `transformMCPResult` |
| 2713 | function | `contentContainsImages` |
| 2720 | export async function | `processMCPResult` |
| 2806 | type | `MCPToolCallResult` |
| 2813 | export async function | `callMCPToolWithUrlElicitationRetry` |
| 3029 | async function | `callMCPTool` |
| 3247 | function | `extractToolUseId` |
| 3262 | export async function | `setupSdkMcpClients` |

### `services/mcp/config.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 62 | export function | `getEnterpriseMcpFilePath` |
| 69 | function | `addScopeToServers` |
| 88 | async function | `writeMcpjsonFile` |
| 137 | function | `getServerCommandArray` |
| 149 | function | `commandArraysMatch` |
| 160 | function | `getServerUrl` |
| 182 | export function | `unwrapCcrProxyUrl` |
| 202 | export function | `getMcpServerSignature` |
| 223 | export function | `dedupPluginMcpServers` |
| 281 | export function | `dedupClaudeAiMcpServers` |
| 320 | function | `urlPatternToRegex` |
| 331 | function | `urlMatchesPattern` |
| 341 | function | `getMcpAllowlistSettings` |
| 353 | function | `getMcpDenylistSettings` |
| 364 | function | `isMcpServerDenied` |
| 417 | function | `isMcpServerAllowedByPolicy` |
| 536 | export function | `filterMcpServersByPolicy` |
| 556 | function | `expandEnvVars` |
| 625 | export async function | `addMcpConfig` |
| 769 | export async function | `removeMcpConfig` |
| 843 | export function | `getProjectMcpConfigsFromCwd` |
| 888 | export function | `getMcpConfigsByScope` |
| 1033 | export function | `getMcpConfigByName` |
| 1071 | export async function | `getClaudeCodeMcpConfigs` |
| 1258 | export async function | `getAllMcpConfigs` |
| 1297 | export function | `parseMcpConfig` |
| 1384 | export function | `parseMcpConfigFromFilePath` |
| 1470 | export function constant | `doesEnterpriseMcpConfigExist` |
| 1485 | export function | `shouldAllowManagedMcpServersOnly` |
| 1494 | export function | `areMcpConfigsAllowedWithEnterpriseMcpConfig` |
| 1519 | function | `isDefaultDisabledBuiltin` |
| 1528 | export function | `isMcpServerDisabled` |
| 1538 | function | `toggleMembership` |
| 1553 | export function | `setMcpServerEnabled` |

### `services/mcp/elicitationHandler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export type | `ElicitationWaitingState` |
| 29 | export type | `ElicitationRequestEvent` |
| 49 | function | `getElicitationMode` |
| 54 | function | `findElicitationInQueue` |
| 68 | export function | `registerElicitationHandler` |
| 214 | export async function | `runElicitationHooks` |
| 264 | export async function | `runElicitationResultHooks` |

### `services/mcp/envExpansion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `expandEnvVarsInString` |

### `services/mcp/headersHelper.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | function | `isMcpServerFromProjectOrLocalSettings` |
| 32 | export async function | `getMcpHeadersFromHelper` |
| 125 | export async function | `getMcpServerHeaders` |

### `services/mcp/InProcessTransport.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | class | `InProcessTransport` |
| 57 | export function | `createLinkedTransportPair` |

### `services/mcp/MCPConnectionManager.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | interface | `MCPConnectionContextValue` |
| 17 | export function | `useMcpReconnect` |
| 24 | export function | `useMcpToggleEnabled` |
| 31 | interface | `MCPConnectionManagerProps` |
| 38 | export function | `MCPConnectionManager` |

### `services/mcp/mcpStringUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `mcpInfoFromString` |
| 39 | export function | `getMcpPrefix` |
| 50 | export function | `buildMcpToolName` |
| 60 | export function | `getToolNameForPermissionCheck` |
| 75 | export function | `getMcpDisplayName` |
| 88 | export function | `extractMcpToolDisplayName` |

### `services/mcp/normalization.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export function | `normalizeNameForMCP` |

### `services/mcp/oauthPort.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export function | `buildRedirectUri` |
| 27 | function | `getMcpOAuthCallbackPort` |
| 36 | export async function | `findAvailablePort` |

### `services/mcp/officialRegistry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `RegistryServer` |
| 11 | type | `RegistryResponse` |
| 19 | function | `normalizeUrl` |
| 33 | export async function | `prefetchOfficialMcpUrls` |
| 66 | export function | `isOfficialMcpUrl` |
| 70 | export function | `resetOfficialMcpUrlsForTesting` |

### `services/mcp/SdkControlTransport.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 45 | export type | `SendMcpMessageCallback` |
| 60 | export class | `SdkControlClientTransport` |
| 109 | export class | `SdkControlServerTransport` |

### `services/mcp/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export constant | `ConfigScopeSchema` |
| 21 | export type | `ConfigScope` |
| 23 | export constant | `TransportSchema` |
| 26 | export type | `Transport` |
| 28 | export constant | `McpStdioServerConfigSchema` |
| 58 | export constant | `McpSSEServerConfigSchema` |
| 69 | export constant | `McpSSEIDEServerConfigSchema` |
| 79 | export constant | `McpWebSocketIDEServerConfigSchema` |
| 89 | export constant | `McpHTTPServerConfigSchema` |
| 99 | export constant | `McpWebSocketServerConfigSchema` |
| 108 | export constant | `McpSdkServerConfigSchema` |
| 116 | export constant | `McpClaudeAIProxyServerConfigSchema` |
| 124 | export constant | `McpServerConfigSchema` |
| 137 | export type | `McpStdioServerConfig` |
| 140 | export type | `McpSSEServerConfig` |
| 143 | export type | `McpSSEIDEServerConfig` |
| 146 | export type | `McpWebSocketIDEServerConfig` |
| 149 | export type | `McpHTTPServerConfig` |
| 152 | export type | `McpWebSocketServerConfig` |
| 155 | export type | `McpSdkServerConfig` |
| 158 | export type | `McpClaudeAIProxyServerConfig` |
| 161 | export type | `McpServerConfig` |
| 163 | export type | `ScopedMcpServerConfig` |
| 171 | export constant | `McpJsonConfigSchema` |
| 177 | export type | `McpJsonConfig` |
| 180 | export type | `ConnectedMCPServer` |
| 194 | export type | `FailedMCPServer` |
| 201 | export type | `NeedsAuthMCPServer` |
| 207 | export type | `PendingMCPServer` |
| 215 | export type | `DisabledMCPServer` |
| 221 | export type | `MCPServerConnection` |
| 229 | export type | `ServerResource` |
| 232 | export interface | `SerializedTool` |
| 246 | export interface | `SerializedClient` |
| 252 | export interface | `MCPCliState` |

### `services/mcp/useManageMCPConnections.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 95 | function | `getErrorKey` |
| 103 | function | `addErrorsToAppState` |
| 143 | export function | `useManageMCPConnections` |
| 1131 | function | `getTransportDisplayName` |

### `services/mcp/utils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 39 | export function | `filterToolsByServer` |
| 52 | export function | `commandBelongsToServer` |
| 70 | export function | `filterCommandsByServer` |
| 85 | export function | `filterMcpPromptsByServer` |
| 102 | export function | `filterResourcesByServer` |
| 115 | export function | `excludeToolsByServer` |
| 129 | export function | `excludeCommandsByServer` |
| 142 | export function | `excludeResourcesByServer` |
| 157 | export function | `hashMcpConfig` |
| 185 | export function | `excludeStalePluginClients` |
| 232 | export function | `isToolFromMcpServer` |
| 245 | export function | `isMcpTool` |
| 254 | export function | `isMcpCommand` |
| 263 | export function | `describeMcpConfigFilePath` |
| 282 | export function | `getScopeLabel` |
| 301 | export function | `ensureConfigScope` |
| 313 | export function | `ensureTransport` |
| 325 | export function | `parseHeaders` |
| 351 | export function | `getProjectMcpServerStatus` |
| 413 | export function | `getMcpServerScopeFromToolName` |
| 439 | function | `isStdioConfig` |
| 445 | function | `isSSEConfig` |
| 449 | function | `isHTTPConfig` |
| 453 | function | `isWebSocketConfig` |
| 466 | export function | `extractAgentMcpServers` |
| 561 | export function | `getLoggingSafeMcpBaseUrl` |

### `services/mcp/vscodeSdkMcp.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | type | `AutoModeEnabledState` |
| 14 | function | `readAutoModeEnabledState` |
| 22 | export constant | `LogEventNotificationSchema` |
| 39 | export function | `notifyVscodeFileUpdated` |
| 64 | export function | `setupVscodeSdkMcp` |

### `services/mcp/xaa.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 42 | function | `makeXaaFetch` |
| 61 | function | `normalizeUrl` |
| 77 | export class | `XaaTokenExchangeError` |
| 94 | function | `redactTokens` |
| 126 | export type | `ProtectedResourceMetadata` |
| 135 | export async function | `discoverProtectedResource` |
| 167 | export type | `AuthorizationServerMetadata` |
| 178 | export async function | `discoverAuthorizationServer` |
| 214 | export type | `JwtAuthGrantResult` |
| 233 | export async function | `requestJwtAuthorizationGrant` |
| 312 | export type | `XaaTokenResult` |
| 320 | export type | `XaaResult` |
| 337 | export async function | `exchangeJwtAuthGrant` |
| 402 | export type | `XaaConfig` |
| 426 | export async function | `performCrossAppAccess` |

### `services/mcp/xaaIdpLogin.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 32 | export function | `isXaaEnabled` |
| 36 | export type | `XaaIdpSettings` |
| 47 | export function | `getXaaIdpSettings` |
| 55 | export type | `IdpLoginOptions` |
| 84 | export function | `issuerKey` |
| 99 | export function | `getCachedIdpIdToken` |
| 109 | function | `saveIdpIdToken` |
| 133 | export function | `saveIdpIdTokenFromJwt` |
| 143 | export function | `clearIdpIdToken` |
| 159 | export function | `saveIdpClientSecret` |
| 177 | export function | `getIdpClientSecret` |
| 187 | export function | `clearIdpClientSecret` |
| 202 | export async function | `discoverOidc` |
| 252 | function | `jwtExp` |
| 272 | function | `waitForCallback` |
| 401 | export async function | `acquireIdpIdToken` |

### `services/mcpServerApproval.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export async function | `handleMcpjsonServerApprovals` |

### `services/mockRateLimits.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `MockHeaders` |
| 43 | export type | `MockHeaderKey` |
| 60 | export type | `MockScenario` |
| 92 | type | `ExceededLimit` |
| 100 | export function | `setMockHeader` |
| 186 | function | `updateRetryAfter` |
| 210 | function | `updateRepresentativeClaim` |
| 249 | export function | `addExceededLimit` |
| 276 | export function | `setMockEarlyWarning` |
| 312 | export function | `clearMockEarlyWarning` |
| 321 | export function | `setMockRateLimitScenario` |
| 602 | export function | `getMockHeaderless429Message` |
| 616 | export function | `getMockHeaders` |
| 627 | export function | `getMockStatus` |
| 678 | export function | `clearMockHeaders` |
| 689 | export function | `applyMockHeaders` |
| 713 | export function | `shouldProcessMockLimits` |
| 720 | export function | `getCurrentMockScenario` |
| 758 | export function | `getScenarioDescription` |
| 806 | export function | `setMockSubscriptionType` |
| 816 | export function | `getMockSubscriptionType` |
| 825 | export function | `shouldUseMockSubscription` |
| 834 | export function | `setMockBillingAccess` |
| 843 | export function | `isMockFastModeRateLimitScenario` |
| 847 | export function | `checkMockFastModeRateLimit` |

### `services/notifier.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `NotificationOptions` |
| 18 | export async function | `sendNotification` |
| 40 | async function | `sendToChannel` |
| 77 | async function | `sendAuto` |
| 106 | function | `generateKittyId` |
| 110 | async function | `isAppleTerminalBellDisabled` |

### `services/oauth/auth-code-listener.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export class | `AuthCodeListener` |

### `services/oauth/client.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export function | `shouldUseClaudeAIAuth` |
| 42 | export function | `parseScopes` |
| 46 | export function | `buildAuthUrl` |
| 107 | export async function | `exchangeCodeForTokens` |
| 146 | export async function | `refreshOAuthToken` |
| 276 | export async function | `fetchAndStoreUserRoles` |
| 311 | export async function | `createAndStoreApiKey` |
| 344 | export function | `isOAuthTokenExpired` |
| 355 | export async function | `fetchProfileInfo` |
| 426 | export async function | `getOrganizationUUID` |
| 451 | export async function | `populateOAuthAccountInfoIfNeeded` |
| 517 | export function | `storeOAuthAccountInfo` |

### `services/oauth/crypto.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | function | `base64URLEncode` |
| 11 | export function | `generateCodeVerifier` |
| 15 | export function | `generateCodeChallenge` |
| 21 | export function | `generateState` |

### `services/oauth/getOauthProfile.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export async function | `getOauthProfileFromApiKey` |
| 37 | export async function | `getOauthProfileFromOauthToken` |

### `services/oauth/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export class | `OAuthService` |

### `services/plugins/pluginCliCommands.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 40 | type | `PluginCliCommand` |
| 53 | function | `handlePluginCommandError` |
| 103 | export async function | `installPlugin` |
| 153 | export async function | `uninstallPlugin` |
| 195 | export async function | `enablePlugin` |
| 236 | export async function | `disablePlugin` |
| 275 | export async function | `disableAllPlugins` |
| 300 | export async function | `updatePluginCli` |

### `services/plugins/PluginInstallationManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | type | `SetAppState` |
| 30 | function | `updateMarketplaceStatus` |
| 60 | export async function | `performBackgroundPluginInstallations` |

### `services/plugins/pluginOperations.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 72 | export constant | `VALID_INSTALLABLE_SCOPES` |
| 75 | export type | `InstallableScope` |
| 78 | export constant | `VALID_UPDATE_SCOPES` |
| 90 | export function | `assertInstallableScope` |
| 104 | export function | `isInstallableScope` |
| 114 | export function | `getProjectPathForScope` |
| 128 | export function | `isPluginEnabledAtProjectScope` |
| 141 | export type | `PluginOperationResult` |
| 154 | export type | `PluginUpdateResult` |
| 180 | function | `findPluginInSettings` |
| 206 | function | `findPluginByIdentifier` |
| 230 | function | `resolveDelistedPluginId` |
| 258 | export function | `getPluginInstallationFromV2` |
| 321 | export async function | `installPluginOp` |
| 427 | export async function | `uninstallPluginOp` |
| 573 | export async function | `setPluginEnabledOp` |
| 756 | export async function | `enablePluginOp` |
| 770 | export async function | `disablePluginOp` |
| 782 | export async function | `disableAllPluginsOp` |
| 829 | export async function | `updatePluginOp` |
| 896 | async function | `performPluginUpdate` |

### `services/policyLimits/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 50 | function | `isNodeError` |
| 79 | export function | `_resetPolicyLimitsForTesting` |
| 94 | export function | `initializePolicyLimitsLoadingPromise` |
| 119 | function | `getCachePath` |
| 126 | function | `getPolicyLimitsEndpoint` |
| 133 | function | `sortKeysDeep` |
| 152 | function | `computeChecksum` |
| 167 | export function | `isPolicyLimitsEligible` |
| 217 | export async function | `waitForPolicyLimitsToLoad` |
| 227 | function | `getAuthHeaders` |
| 267 | async function | `fetchWithRetry` |
| 300 | async function | `fetchPolicyLimits` |
| 392 | function | `loadCachedRestrictions` |
| 410 | async function | `saveCachedRestrictions` |
| 432 | async function | `fetchAndLoadPolicyLimits` |
| 510 | export function | `isPolicyAllowed` |
| 531 | function | `getRestrictionsFromCache` |
| 556 | export async function | `loadPolicyLimits` |
| 581 | export async function | `refreshPolicyLimits` |
| 595 | export async function | `clearPolicyLimitsCache` |
| 613 | async function | `pollPolicyLimits` |
| 635 | export function | `startBackgroundPolling` |
| 658 | export function | `stopBackgroundPolling` |

### `services/policyLimits/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `PolicyLimitsResponseSchema` |
| 14 | export type | `PolicyLimitsResponse` |
| 21 | export type | `PolicyLimitsFetchResult` |

### `services/preventSleep.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export function | `startPreventSleep` |
| 49 | export function | `stopPreventSleep` |
| 64 | export function | `forceStopPreventSleep` |
| 70 | function | `startRestartInterval` |
| 94 | function | `stopRestartInterval` |
| 101 | function | `spawnCaffeinate` |
| 153 | function | `killCaffeinate` |

### `services/PromptSuggestion/promptSuggestion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | export type | `PromptVariant` |
| 33 | export function | `getPromptVariant` |
| 37 | export function | `shouldEnablePromptSuggestion` |
| 96 | export function | `abortPromptSuggestion` |
| 107 | export function | `getSuggestionSuppressReason` |
| 125 | export async function | `tryGenerateSuggestion` |
| 184 | export async function | `executePromptSuggestion` |
| 241 | export function | `getParentCacheSuppressReason` |
| 294 | export async function | `generateSuggestion` |
| 354 | export function | `shouldFilterSuggestion` |
| 462 | export function | `logSuggestionOutcome` |
| 499 | export function | `logSuggestionSuppressed` |

### `services/PromptSuggestion/speculation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 72 | function | `safeRemoveOverlay` |
| 80 | function | `getOverlayPath` |
| 84 | function | `denySpeculation` |
| 99 | async function | `copyOverlayToMain` |
| 119 | export type | `ActiveSpeculationState` |
| 124 | function | `logSpeculation` |
| 155 | function | `countToolsInMessages` |
| 166 | function | `getBoundaryTool` |
| 181 | function | `getBoundaryDetail` |
| 197 | function | `isUserMessageWithArrayContent` |
| 203 | export function | `prepareMessagesForInjection` |
| 273 | function | `createSpeculationFeedbackMessage` |
| 310 | function | `updateActiveSpeculationState` |
| 330 | function | `resetSpeculationState` |
| 337 | export function | `isSpeculationEnabled` |
| 345 | async function | `generatePipelinedSuggestion` |
| 402 | export async function | `startSpeculation` |
| 717 | export async function | `acceptSpeculation` |
| 802 | export function | `abortSpeculation` |
| 835 | export async function | `handleSpeculationAccept` |

### `services/rateLimitMessages.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export constant | `RATE_LIMIT_ERROR_PREFIXES` |
| 32 | export function | `isRateLimitErrorMessage` |
| 36 | export type | `RateLimitMessage` |
| 45 | export function | `getRateLimitMessage` |
| 110 | export function | `getRateLimitErrorMessage` |
| 128 | export function | `getRateLimitWarning` |
| 143 | function | `getLimitReachedText` |
| 199 | function | `getEarlyWarningText` |
| 261 | function | `getWarningUpsellText` |
| 303 | export function | `getUsingOverageText` |
| 333 | function | `formatLimitReachedText` |

### `services/rateLimitMocking.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `processRateLimitHeaders` |
| 32 | export function | `shouldProcessRateLimits` |
| 42 | export function | `checkMockRateLimitError` |
| 137 | export function | `isMockRateLimitError` |

### `services/remoteManagedSettings/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 77 | export function | `initializeRemoteManagedSettingsLoadingPromise` |
| 105 | function | `getRemoteManagedSettingsEndpoint` |
| 112 | function | `sortKeysDeep` |
| 131 | export function | `computeChecksumFromSettings` |
| 144 | export function | `isEligibleForRemoteManagedSettings` |
| 155 | export async function | `waitForRemoteManagedSettingsToLoad` |
| 166 | function | `getRemoteSettingsAuthHeaders` |
| 209 | async function | `fetchWithRetry` |
| 248 | async function | `fetchRemoteManagedSettings` |
| 367 | async function | `saveSettings` |
| 391 | export async function | `clearRemoteManagedSettingsCache` |
| 415 | async function | `fetchAndLoadRemoteManagedSettings` |
| 514 | export async function | `loadRemoteManagedSettings` |
| 562 | export async function | `refreshRemoteManagedSettings` |
| 584 | async function | `pollRemoteSettings` |
| 612 | export function | `startBackgroundPolling` |
| 633 | export function | `stopBackgroundPolling` |

### `services/remoteManagedSettings/securityCheck.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `SecurityCheckResult` |
| 22 | export async function | `checkManagedSettingsSecurity` |
| 67 | export function | `handleSecurityCheckResult` |

### `services/remoteManagedSettings/syncCache.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export function | `resetSyncCache` |
| 49 | export function | `isRemoteManagedSettingsEligible` |

### `services/remoteManagedSettings/syncCacheState.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 37 | export function | `setSessionCache` |
| 41 | export function | `resetSyncCache` |
| 46 | export function | `setEligibility` |
| 51 | export function | `getSettingsPath` |
| 57 | function | `loadSettings` |
| 70 | export function | `getRemoteManagedSettingsSyncFromCache` |

### `services/remoteManagedSettings/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export constant | `RemoteManagedSettingsResponseSchema` |
| 18 | export type | `RemoteManagedSettingsResponse` |
| 25 | export type | `RemoteManagedSettingsFetchResult` |

### `services/SessionMemory/prompts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export constant | `DEFAULT_SESSION_MEMORY_TEMPLATE` |
| 43 | function | `getDefaultUpdatePrompt` |
| 86 | export async function | `loadSessionMemoryTemplate` |
| 111 | export async function | `loadSessionMemoryPrompt` |
| 134 | function | `analyzeSectionSizes` |
| 164 | function | `generateSectionReminders` |
| 201 | function | `substituteVariables` |
| 220 | export async function | `isSessionMemoryEmpty` |
| 226 | export async function | `buildSessionMemoryUpdatePrompt` |
| 256 | export function | `truncateSessionMemoryForCompact` |
| 298 | function | `flushSessionSection` |

### `services/SessionMemory/sessionMemory.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 80 | function | `isSessionMemoryGateEnabled` |
| 88 | function | `getSessionMemoryRemoteConfig` |
| 104 | export function | `resetLastMemoryMessageUuid` |
| 108 | function | `countToolCallsSince` |
| 134 | export function | `shouldExtractMemory` |
| 183 | async function | `setupSessionMemoryFile` |
| 240 | function constant | `initSessionMemoryConfigIfNeeded` |
| 357 | export function | `initSessionMemory` |
| 377 | export type | `ManualExtractionResult` |
| 387 | export async function | `manuallyExtractSessionMemory` |
| 460 | export function | `createMemoryFileCanUseTool` |
| 488 | function | `updateLastSummarizedMessageIdIfSafe` |

### `services/SessionMemory/sessionMemoryUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export type | `SessionMemoryConfig` |
| 32 | export constant | `DEFAULT_SESSION_MEMORY_CONFIG` |
| 58 | export function | `getLastSummarizedMessageId` |
| 65 | export function | `setLastSummarizedMessageId` |
| 74 | export function | `markExtractionStarted` |
| 81 | export function | `markExtractionCompleted` |
| 89 | export async function | `waitForSessionMemoryExtraction` |
| 110 | export async function | `getSessionMemoryContent` |
| 131 | export function | `setSessionMemoryConfig` |
| 143 | export function | `getSessionMemoryConfig` |
| 151 | export function | `recordExtractionTokenCount` |
| 158 | export function | `isSessionMemoryInitialized` |
| 165 | export function | `markSessionMemoryInitialized` |
| 173 | export function | `hasMetInitializationThreshold` |
| 184 | export function | `hasMetUpdateThreshold` |
| 194 | export function | `getToolCallsBetweenUpdates` |
| 201 | export function | `resetSessionMemoryState` |

### `services/settingsSync/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 60 | export async function | `uploadUserSettingsInBackground` |
| 118 | export function | `_resetDownloadPromiseForTesting` |
| 129 | export function | `downloadUserSettings` |
| 152 | export function | `redownloadUserSettings` |
| 157 | async function | `doDownloadUserSettings` |
| 212 | function | `isUsingOAuth` |
| 223 | function | `getSettingsSyncEndpoint` |
| 227 | function | `getSettingsSyncAuthHeaders` |
| 247 | async function | `fetchUserSettingsOnce` |
| 315 | async function | `fetchUserSettings` |
| 347 | async function | `uploadUserSettings` |
| 398 | async function | `tryReadFileForSync` |
| 418 | async function | `buildEntriesFromLocalFiles` |
| 461 | async function | `writeFileForSync` |
| 488 | async function | `applyRemoteEntriesToLocal` |

### `services/settingsSync/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export constant | `UserSyncContentSchema` |
| 25 | export constant | `UserSyncDataSchema` |
| 35 | export type | `UserSyncData` |
| 40 | export type | `SettingsSyncFetchResult` |
| 51 | export type | `SettingsSyncUploadResult` |
| 61 | export constant | `SYNC_KEYS` |

### `services/teamMemorySync/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 100 | export type | `SyncState` |
| 121 | export function | `createSyncState` |
| 134 | export function | `hashContent` |
| 142 | function | `isErrnoException` |
| 151 | function | `isUsingOAuth` |
| 163 | function | `getTeamMemorySyncEndpoint` |
| 169 | function | `getAuthHeaders` |
| 188 | async function | `fetchTeamMemoryOnce` |
| 315 | async function | `fetchTeamMemoryHashes` |
| 387 | async function | `fetchTeamMemory` |
| 426 | export function | `batchDeltaByBytes` |
| 462 | async function | `uploadTeamMemory` |
| 567 | async function | `readLocalTeamMemory` |
| 689 | async function | `writeRemoteEntriesToLocal` |
| 762 | export function | `isTeamMemorySyncAvailable` |
| 770 | export async function | `pullTeamMemory` |
| 889 | export async function | `pushTeamMemory` |
| 1153 | export async function | `syncTeamMemory` |
| 1195 | function | `logPull` |
| 1218 | function | `logPush` |

### `services/teamMemorySync/secretScanner.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | type | `SecretRule` |
| 32 | export type | `SecretMatch` |
| 229 | function | `getCompiledRules` |
| 243 | function | `ruleIdToLabel` |
| 277 | export function | `scanForSecrets` |
| 301 | export function | `getSecretLabel` |
| 312 | export function | `redactSecrets` |

### `services/teamMemorySync/teamMemSecretGuard.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export function | `checkTeamMemSecrets` |

### `services/teamMemorySync/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export constant | `TeamMemoryContentSchema` |
| 29 | export constant | `TeamMemoryDataSchema` |
| 47 | export constant | `TeamMemoryTooManyEntriesSchema` |
| 59 | export type | `TeamMemoryData` |
| 66 | export type | `SkippedSecretFile` |
| 77 | export type | `TeamMemorySyncFetchResult` |
| 94 | export type | `TeamMemoryHashesResult` |
| 107 | export type | `TeamMemorySyncPushResult` |
| 129 | export type | `TeamMemorySyncUploadResult` |

### `services/teamMemorySync/watcher.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 61 | export function | `isPermanentFailure` |
| 84 | async function | `executePush` |
| 132 | function | `schedulePush` |
| 167 | async function | `startFileWatcher` |
| 252 | export async function | `startTeamMemoryWatcher` |
| 314 | export async function | `notifyTeamMemoryWrite` |
| 327 | export async function | `stopTeamMemoryWatcher` |
| 365 | export function | `_resetWatcherStateForTesting` |
| 385 | export function | `_startFileWatcherForTesting` |

### `services/tips/tipHistory.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | export function | `recordTipShown` |
| 12 | export function | `getSessionsSinceLastShown` |

### `services/tips/tipRegistry.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 60 | async function | `isOfficialMarketplaceInstalled` |
| 69 | async function | `isMarketplacePluginRelevant` |
| 655 | function | `getCustomTips` |
| 668 | export async function | `getRelevantTips` |

### `services/tips/tipScheduler.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `selectTipWithLongestTimeSinceShown` |
| 32 | export async function | `getTipToShowOnSpinner` |
| 48 | export function | `recordShownTip` |

### `services/tokenEstimation.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | function | `hasThinkingBlocks` |
| 66 | function | `stripToolSearchFieldsFromMessages` |
| 124 | export async function | `countTokensWithAPI` |
| 140 | export async function | `countMessagesTokensWithAPI` |
| 203 | export function | `roughTokenCountEstimation` |
| 215 | export function | `bytesPerTokenForFileType` |
| 234 | export function | `roughTokenCountEstimationForFileType` |
| 251 | export async function | `countTokensViaHaikuFallback` |
| 327 | export function | `roughTokenCountEstimationForMessages` |
| 341 | export function | `roughTokenCountEstimationForMessage` |
| 371 | function | `roughTokenCountEstimationForContent` |
| 391 | function | `roughTokenCountEstimationForBlock` |
| 437 | async function | `countTokensWithBedrock` |

### `services/tools/StreamingToolExecutor.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `MessageUpdate` |
| 19 | type | `ToolStatus` |
| 21 | type | `TrackedTool` |
| 40 | export class | `StreamingToolExecutor` |
| 521 | function | `markToolUseAsComplete` |

### `services/tools/toolExecution.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 134 | export constant | `HOOK_TIMING_DISPLAY_THRESHOLD_MS` |
| 150 | export function | `classifyToolError` |
| 181 | function | `ruleSourceToOTelSource` |
| 207 | function | `decisionReasonToOTelSource` |
| 252 | function | `getNextImagePasteId` |
| 264 | export type | `MessageUpdateLazy` |
| 272 | export type | `McpServerType` |
| 283 | function | `findMcpServerConnection` |
| 308 | function | `getMcpServerType` |
| 326 | function | `getMcpServerBaseUrlFromToolName` |
| 492 | function | `streamedCheckPermissionsAndCallTool` |
| 578 | export function | `buildSchemaNotSentHint` |
| 599 | async function | `checkPermissionsAndCallTool` |

### `services/tools/toolHooks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | export type | `PostToolUseHooksResult` |
| 332 | export async function | `resolveHookPermissionDecision` |

### `services/tools/toolOrchestration.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | function | `getMaxToolUseConcurrency` |
| 14 | export type | `MessageUpdate` |
| 84 | type | `Batch` |
| 91 | function | `partitionToolCalls` |
| 179 | function | `markToolUseAsComplete` |

### `services/toolUseSummary/toolUseSummaryGenerator.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | type | `ToolInfo` |
| 32 | export type | `GenerateToolUseSummaryParams` |
| 45 | export async function | `generateToolUseSummary` |
| 102 | function | `truncateJson` |

### `services/vcr.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | function | `shouldUseVCR` |
| 39 | async function | `withFixture` |
| 88 | export async function | `withVCR` |
| 163 | function | `addCachedCostToTotalSessionCost` |
| 175 | function | `mapMessages` |
| 221 | function | `mapValuesDeep` |
| 238 | function | `mapAssistantMessage` |
| 278 | function | `mapMessage` |
| 291 | function | `dehydrateValue` |
| 338 | function | `hydrateValue` |
| 382 | export async function | `withTokenCountVCR` |

### `services/voice.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | type | `AudioNapi` |
| 24 | function | `loadAudioNapi` |
| 49 | function | `hasCommand` |
| 72 | type | `ArecordProbeResult` |
| 75 | function | `probeArecord` |
| 120 | export function | `_resetArecordProbeForTesting` |
| 130 | function | `linuxHasAlsaCards` |
| 141 | export function | `_resetAlsaCardsForTesting` |
| 145 | type | `PackageManagerInfo` |
| 151 | function | `detectPackageManager` |
| 190 | export async function | `checkVoiceDependencies` |
| 231 | export type | `RecordingAvailability` |
| 241 | export async function | `requestMicrophonePermission` |
| 259 | export async function | `checkRecordingAvailability` |
| 335 | export async function | `startRecording` |
| 398 | function | `startSoxRecording` |
| 468 | function | `startArecordRecording` |
| 515 | export function | `stopRecording` |

### `services/voiceKeyterms.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 40 | export function | `splitIdentifier` |
| 48 | function | `fileNameWords` |
| 63 | export async function | `getVoiceKeyterms` |

### `services/voiceStreamSTT.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 44 | export constant | `FINALIZE_TIMEOUTS_MS` |
| 51 | export type | `VoiceStreamCallbacks` |
| 60 | export type | `FinalizeSource` |
| 67 | export type | `VoiceStreamConnection` |
| 75 | type | `VoiceStreamTranscriptText` |
| 80 | type | `VoiceStreamTranscriptEndpoint` |
| 84 | type | `VoiceStreamTranscriptError` |
| 90 | type | `VoiceStreamMessage` |
| 98 | export function | `isVoiceStreamAvailable` |
| 111 | export async function | `connectVoiceStream` |


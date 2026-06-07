# Source Feature Line Index: services

## Purpose
List feature anchors and line numbers for files in the `services` group.

## Source Facts
- Files in this group: 130.
- Files with detected feature anchors: 130.
- Detected feature anchors: 2096.

## Files

### `services/AgentSummary/agentSummary.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 1 | type/type-alias | type | `CacheSafeParams` |
| 26 | 0 | constant/internal value | constant | `SUMMARY_INTERVAL_MS` |
| 28 | 0 | declaration | function | `buildSummaryPrompt` |
| 40 | 1 | type member | interface/type method signature | `Bad` |
| 41 | 1 | type member | interface/type method signature | `Bad` |
| 42 | 1 | type member | interface/type method signature | `Bad` |
| 43 | 1 | type member | interface/type method signature | `Bad` |
| 46 | 0 | declaration | export function | `startAgentSummarization` |
| 61 | 1 | declaration | async function | `runSummary` |
| 94 | 3 | function-valued constant | async function constant | `canUseTool` |
| 157 | 1 | declaration | function | `scheduleNext` |
| 162 | 1 | declaration | function | `stop` |

### `services/analytics/config.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `isAnalyticsDisabled` |
| 36 | 0 | declaration | export function | `isFeedbackSurveyDisabled` |

### `services/analytics/datadog.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `DATADOG_LOGS_ENDPOINT` |
| 14 | 0 | constant/internal value | constant | `DATADOG_CLIENT_TOKEN` |
| 15 | 0 | constant/internal value | constant | `DEFAULT_FLUSH_INTERVAL_MS` |
| 16 | 0 | constant/internal value | constant | `MAX_BATCH_SIZE` |
| 17 | 0 | constant/internal value | constant | `NETWORK_TIMEOUT_MS` |
| 19 | 0 | constant/internal value | constant | `DATADOG_ALLOWED_EVENTS` |
| 66 | 0 | constant/internal value | constant | `TAG_FIELDS` |
| 85 | 0 | declaration | function | `camelToSnakeCase` |
| 89 | 0 | type/type-alias | type | `DatadogLog` |
| 98 | 0 | constant/internal value | constant | `logBatch` |
| 99 | 0 | constant/internal value | constant | `flushTimer` |
| 100 | 0 | constant/internal value | constant | `datadogInitialized` |
| 102 | 0 | declaration | async function | `flushLogs` |
| 121 | 0 | declaration | function | `scheduleFlush` |
| 130 | 0 | function-valued constant | export async function constant | `initializeDatadog` |
| 151 | 0 | declaration | export async function | `shutdownDatadog` |
| 160 | 0 | declaration | export async function | `trackDatadogEvent` |
| 281 | 0 | constant/internal value | constant | `NUM_USER_BUCKETS` |
| 295 | 0 | function-valued constant | function constant | `getUserBucket` |
| 301 | 0 | declaration | function | `getFlushIntervalMs` |

### `services/analytics/firstPartyEventLogger.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | type/type-alias | export type | `EventSamplingConfig` |
| 38 | 0 | constant/internal value | constant | `EVENT_SAMPLING_CONFIG_NAME` |
| 43 | 0 | declaration | export function | `getEventSamplingConfig` |
| 57 | 0 | declaration | export function | `shouldSampleEvent` |
| 87 | 0 | constant/internal value | constant | `BATCH_CONFIG_NAME` |
| 88 | 0 | type/type-alias | type | `BatchConfig` |
| 97 | 0 | declaration | function | `getBatchConfig` |
| 105 | 0 | constant/internal value | constant | `firstPartyEventLogger` |
| 106 | 0 | constant/internal value | constant | `firstPartyEventLoggerProvider` |
| 110 | 0 | constant/internal value | constant | `lastBatchConfig` |
| 116 | 0 | declaration | export async function | `shutdown1PEventLogging` |
| 141 | 0 | declaration | export function | `is1PEventLoggingEnabled` |
| 156 | 0 | declaration | async function | `logEventTo1PAsync` |
| 216 | 0 | declaration | export function | `logEventTo1P` |
| 235 | 0 | type/type-alias | export type | `GrowthBookExperimentData` |
| 245 | 0 | declaration | function | `getEnvironmentForGrowthBook` |
| 255 | 0 | declaration | export function | `logGrowthBookExperimentTo1P` |
| 300 | 0 | constant/internal value | constant | `DEFAULT_LOGS_EXPORT_INTERVAL_MS` |
| 301 | 0 | constant/internal value | constant | `DEFAULT_MAX_EXPORT_BATCH_SIZE` |
| 302 | 0 | constant/internal value | constant | `DEFAULT_MAX_QUEUE_SIZE` |
| 312 | 0 | declaration | export function | `initialize1PEventLogging` |
| 368 | 2 | nested feature | object function property | `isKilled` |
| 407 | 0 | declaration | export async function | `reinitialize1PEventLoggingIfConfigChanged` |

### `services/analytics/firstPartyEventLoggingExporter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 38 | 0 | constant/internal value | constant | `BATCH_UUID` |
| 41 | 0 | constant/internal value | constant | `FILE_PREFIX` |
| 44 | 0 | declaration | function | `getStorageDir` |
| 49 | 0 | type/type-alias | type | `FirstPartyEventLoggingEvent` |
| 54 | 0 | type/type-alias | type | `FirstPartyEventLoggingPayload` |
| 73 | 0 | type/class | export class | `FirstPartyEventLoggingExporter` |
| 86 | 1 | nested feature | object function property | `fn` |
| 142 | 1 | nested feature | method/function body | `getQueuedEventCount` |
| 148 | 1 | nested feature | method/function body | `getCurrentBatchFilePath` |
| 210 | 1 | nested feature | method/function body | `deleteFile` |
| 220 | 1 | nested feature | method/function body | `retryPreviousBatches` |
| 242 | 1 | nested feature | method/function body | `retryFileInBackground` |
| 279 | 1 | nested feature | object function property | `resultCallback` |
| 308 | 1 | nested feature | object function property | `resultCallback` |
| 445 | 1 | nested feature | method/function body | `scheduleBackoffRetry` |
| 469 | 1 | nested feature | method/function body | `retryFailedEvents` |
| 519 | 1 | nested feature | method/function body | `resetBackoff` |
| 630 | 1 | nested feature | method/function body | `hrTimeToDate` |
| 678 | 3 | function-valued constant | function constant | `eventMetadata` |
| 764 | 1 | nested feature | method/function body | `shutdown` |
| 773 | 1 | nested feature | method/function body | `forceFlush` |
| 781 | 0 | declaration | function | `getAxiosErrorContext` |

### `services/analytics/growthbook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 1 | type/type-alias | type | `GitHubActionsMetadata` |
| 32 | 0 | type/type-alias | export type | `GrowthBookUserAttributes` |
| 53 | 0 | type/type-alias | type | `MalformedFeatureDefinition` |
| 59 | 0 | constant/internal value | constant | `client` |
| 62 | 0 | constant/internal value | constant | `currentBeforeExitHandler` |
| 63 | 0 | constant/internal value | constant | `currentExitHandler` |
| 67 | 0 | constant/internal value | constant | `clientCreatedWithAuth` |
| 70 | 0 | type/type-alias | type | `StoredExperimentData` |
| 77 | 0 | constant/internal value | constant | `experimentDataByFeature` |
| 81 | 0 | constant/internal value | constant | `remoteEvalFeatureValues` |
| 84 | 0 | constant/internal value | constant | `pendingExposures` |
| 89 | 0 | constant/internal value | constant | `loggedExposures` |
| 94 | 0 | constant/internal value | constant | `reinitializingPromise` |
| 106 | 0 | type/type-alias | type | `GrowthBookRefreshListener` |
| 107 | 0 | constant/internal value | constant | `refreshed` |
| 110 | 0 | declaration | function | `callSafe` |
| 139 | 0 | declaration | export function | `onGrowthBookRefresh` |
| 145 | 2 | nested feature | method/function body | `queueMicrotask` |
| 167 | 0 | constant/internal value | constant | `envOverrides` |
| 168 | 0 | constant/internal value | constant | `envOverridesParsed` |
| 170 | 0 | declaration | function | `getEnvOverrides` |
| 199 | 0 | declaration | export function | `hasGrowthBookEnvOverride` |
| 211 | 0 | declaration | function | `getConfigOverrides` |
| 227 | 0 | declaration | export function | `getAllGrowthBookFeatures` |
| 234 | 0 | declaration | export function | `getGrowthBookConfigOverrides` |
| 245 | 0 | declaration | export function | `setGrowthBookConfigOverride` |
| 273 | 0 | declaration | export function | `clearGrowthBookConfigOverrides` |
| 296 | 0 | declaration | function | `logExposureForFeature` |
| 327 | 0 | declaration | async function | `processRemoteEvalPayload` |
| 407 | 0 | declaration | function | `syncRemoteEvalToDisk` |
| 422 | 0 | declaration | function | `isGrowthBookEnabled` |
| 439 | 0 | declaration | export function | `getApiBaseUrlHost` |
| 454 | 0 | declaration | function | `getUserAttributes` |
| 490 | 0 | function-valued constant | function constant | `getGrowthBookClient` |
| 540 | 3 | nested feature | object function property | `log` |
| 622 | 0 | function-valued constant | export function constant | `initializeGrowthBook` |
| 670 | 0 | declaration | async function | `getFeatureValueInternal` |
| 719 | 0 | declaration | export async function | `getFeatureValue_DEPRECATED` |
| 734 | 0 | declaration | export function | `getFeatureValue_CACHED_MAY_BE_STALE` |
| 783 | 0 | declaration | export function | `getFeatureValue_CACHED_WITH_REFRESH` |
| 804 | 0 | declaration | export function | `checkStatsigFeatureGate_CACHED_MAY_BE_STALE` |
| 851 | 0 | declaration | export async function | `checkSecurityRestrictionGate` |
| 904 | 0 | declaration | export async function | `checkGate_CACHED_OR_BLOCKING` |
| 943 | 0 | declaration | export function | `refreshGrowthBookAfterAuthChange` |
| 987 | 0 | declaration | export function | `resetGrowthBook` |
| 1013 | 0 | constant/internal value | constant | `GROWTHBOOK_REFRESH_INTERVAL_MS` |
| 1017 | 0 | constant/internal value | constant | `refreshInterval` |
| 1018 | 0 | constant/internal value | constant | `beforeExitListener` |
| 1027 | 0 | declaration | export async function | `refreshGrowthBookFeatures` |
| 1087 | 0 | declaration | export function | `setupPeriodicGrowthBookRefresh` |
| 1115 | 0 | declaration | export function | `stopPeriodicGrowthBookRefresh` |
| 1136 | 0 | declaration | export async function | `getDynamicConfig_BLOCKS_ON_INIT` |
| 1150 | 0 | declaration | export function | `getDynamicConfig_CACHED_MAY_BE_STALE` |

### `services/analytics/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | type/type-alias | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 33 | 0 | type/type-alias | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 45 | 0 | declaration | export function | `stripProtoFields` |
| 61 | 0 | type/type-alias | type | `LogEventMetadata` |
| 63 | 0 | type/type-alias | type | `QueuedEvent` |
| 72 | 0 | type/type-alias | export type | `AnalyticsSink` |
| 73 | 1 | nested feature | object function property | `logEvent` |
| 81 | 0 | constant/internal value | constant | `eventQueue` |
| 84 | 0 | constant/internal value | constant | `sink` |
| 95 | 0 | declaration | export function | `attachAnalyticsSink` |
| 113 | 2 | nested feature | method/function body | `queueMicrotask` |
| 133 | 0 | declaration | export function | `logEvent` |
| 154 | 0 | declaration | export async function | `logEventAsync` |
| 170 | 0 | declaration | export function | `_resetForTesting` |

### `services/analytics/metadata.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 57 | 0 | type/type-alias | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 70 | 0 | declaration | export function | `sanitizeToolNameForAnalytics` |
| 86 | 0 | declaration | export function | `isToolDetailsLoggingEnabled` |
| 102 | 0 | declaration | export function | `isAnalyticsToolDetailsLoggingEnabled` |
| 129 | 0 | constant/internal value | constant | `BUILTIN_MCP_SERVER_NAMES` |
| 145 | 0 | declaration | export function | `mcpToolDetailsForAnalytics` |
| 176 | 0 | declaration | export function | `extractMcpToolDetails` |
| 215 | 0 | declaration | export function | `extractSkillName` |
| 236 | 0 | constant/internal value | constant | `TOOL_INPUT_STRING_TRUNCATE_AT` |
| 237 | 0 | constant/internal value | constant | `TOOL_INPUT_STRING_TRUNCATE_TO` |
| 238 | 0 | constant/internal value | constant | `TOOL_INPUT_MAX_JSON_CHARS` |
| 239 | 0 | constant/internal value | constant | `TOOL_INPUT_MAX_COLLECTION_ITEMS` |
| 240 | 0 | constant/internal value | constant | `TOOL_INPUT_MAX_DEPTH` |
| 242 | 0 | declaration | function | `truncateToolInputValue` |
| 291 | 0 | declaration | export function | `extractToolInputForTelemetry` |
| 311 | 0 | constant/internal value | constant | `MAX_FILE_EXTENSION_LENGTH` |
| 323 | 0 | declaration | export function | `getFileExtensionForAnalytics` |
| 340 | 0 | constant/internal value | constant | `FILE_COMMANDS` |
| 361 | 0 | constant/internal value | constant | `COMPOUND_OPERATOR_REGEX` |
| 364 | 0 | constant/internal value | constant | `WHITESPACE_REGEX` |
| 372 | 0 | declaration | export function | `getFileExtensionsFromBashCommand` |
| 417 | 0 | type/type-alias | export type | `EnvContext` |
| 457 | 0 | type/type-alias | export type | `ProcessMetrics` |
| 472 | 0 | type/type-alias | export type | `EventMetadata` |
| 501 | 0 | type/type-alias | export type | `EnrichMetadataOptions` |
| 514 | 0 | declaration | function | `getAgentIdentification` |
| 566 | 0 | function-valued constant | function constant | `getVersionBase` |
| 574 | 0 | function-valued constant | async function constant | `buildEnvContext` |
| 642 | 0 | constant/internal value | constant | `prevCpuUsage` |
| 643 | 0 | constant/internal value | constant | `prevWallTimeMs` |
| 648 | 0 | declaration | function | `buildProcessMetrics` |
| 693 | 0 | declaration | export async function | `getEventMetadata` |
| 749 | 0 | type/type-alias | export type | `FirstPartyEventLoggingCoreMetadata` |
| 771 | 0 | type/type-alias | export type | `FirstPartyEventLoggingMetadata` |
| 796 | 0 | declaration | export function | `to1PEventFormat` |

### `services/analytics/sink.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | type | `LogEventMetadata` |
| 20 | 0 | constant/internal value | constant | `DATADOG_GATE_NAME` |
| 23 | 0 | constant/internal value | constant | `isDatadogGateEnabled` |
| 29 | 0 | declaration | function | `shouldTrackDatadog` |
| 48 | 0 | declaration | function | `logEventImpl` |
| 80 | 0 | declaration | function | `logEventAsyncImpl` |
| 96 | 0 | declaration | export function | `initializeAnalyticsGates` |
| 109 | 0 | declaration | export function | `initializeAnalyticsSink` |

### `services/analytics/sinkKillswitch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `SINK_KILLSWITCH_CONFIG_NAME` |
| 6 | 0 | type/type-alias | export type | `SinkName` |
| 18 | 0 | declaration | export function | `isSinkKilled` |

### `services/api/adminRequests.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | export type | `AdminRequestType` |
| 7 | 0 | type/type-alias | export type | `AdminRequestStatus` |
| 9 | 0 | type/type-alias | export type | `AdminRequestSeatUpgradeDetails` |
| 14 | 0 | type/type-alias | export type | `AdminRequestCreateParams` |
| 24 | 0 | type/type-alias | export type | `AdminRequest` |
| 49 | 0 | declaration | export async function | `createAdminRequest` |
| 71 | 0 | declaration | export async function | `getMyAdminRequests` |
| 94 | 0 | type/type-alias | type | `AdminRequestEligibilityResponse` |
| 102 | 0 | declaration | export async function | `checkAdminRequestEligibility` |

### `services/api/bootstrap.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | constant/internal value | constant | `bootstrapResponseSchema` |
| 40 | 0 | type/type-alias | type | `BootstrapResponse` |
| 42 | 0 | declaration | async function | `fetchBootstrapAPI` |
| 114 | 0 | declaration | export async function | `fetchBootstrapData` |

### `services/api/claude.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 1 | type/type-alias | type | `QueryChainTracking` |
| 34 | 1 | type/type-alias | type | `Tool` |
| 35 | 1 | type/type-alias | type | `ToolPermissionContext` |
| 36 | 1 | type/type-alias | type | `Tools` |
| 41 | 1 | type/type-alias | type | `ConnectorTextBlock` |
| 42 | 1 | type/type-alias | type | `ConnectorTextDelta` |
| 53 | 1 | type/type-alias | type | `CacheScope` |
| 93 | 1 | type/type-alias | type | `SystemPrompt` |
| 105 | 0 | constant/internal value | constant | `autoModeStateModule` |
| 184 | 1 | type/type-alias | type | `ThinkingConfig` |
| 214 | 1 | type/type-alias | type | `LLMRequestNewContext` |
| 219 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 240 | 1 | type/type-alias | type | `GlobalCacheStrategy` |
| 244 | 1 | type/type-alias | type | `NonNullableUsage` |
| 255 | 1 | type/type-alias | type | `RetryContext` |
| 260 | 0 | type/type-alias | type | `JsonValue` |
| 261 | 0 | type/type-alias | type | `JsonObject` |
| 262 | 0 | type/type-alias | type | `JsonArray` |
| 272 | 0 | declaration | export function | `getExtraBodyParams` |
| 333 | 0 | declaration | export function | `getPromptCachingEnabled` |
| 358 | 0 | declaration | export function | `getCacheControl` |
| 393 | 0 | declaration | function | `should1hCacheTTL` |
| 440 | 0 | declaration | function | `configureEffortParams` |
| 473 | 0 | type/type-alias | type | `TaskBudgetParam` |
| 479 | 0 | declaration | export function | `configureTaskBudgetParams` |
| 503 | 0 | declaration | export function | `getAPIMetadata` |
| 530 | 0 | declaration | export async function | `verifyApiKey` |
| 588 | 0 | declaration | export function | `userMessageToMessageParam` |
| 633 | 0 | declaration | export function | `assistantMessageToMessageParam` |
| 676 | 0 | type/type-alias | export type | `Options` |
| 677 | 1 | nested feature | object function property | `getToolPermissionContext` |
| 709 | 0 | declaration | export async function | `queryModelWithoutStreaming` |
| 786 | 0 | declaration | function | `shouldDeferLspTool` |
| 807 | 0 | declaration | function | `getNonstreamingFallbackTimeoutMs` |
| 928 | 0 | declaration | function | `getPreviousRequestIdFromMessages` |
| 940 | 0 | declaration | function | `isMedia` |
| 946 | 0 | declaration | function | `isToolResult` |
| 956 | 0 | declaration | export function | `stripExcessMediaItems` |
| 1208 | 1 | function-valued constant | function constant | `willDefer` |
| 1519 | 1 | declaration | function | `releaseStreamResources` |
| 1538 | 1 | function-valued constant | function constant | `paramsFromContext` |
| 1885 | 2 | declaration | function | `clearStreamIdleTimers` |
| 1895 | 2 | declaration | function | `resetStreamIdleTimer` |
| 2855 | 0 | constant/internal value | constant | `logMessageCount` |
| 2856 | 0 | constant/internal value | constant | `logMessageTokens` |
| 2898 | 0 | declaration | export function | `cleanupStream` |
| 2924 | 0 | declaration | export function | `updateUsage` |
| 2993 | 0 | declaration | export function | `accumulateUsage` |
| 3040 | 0 | declaration | function | `isToolResultBlock` |
| 3052 | 0 | type/type-alias | type | `CachedMCEditsBlock` |
| 3057 | 0 | type/type-alias | type | `CachedMCPinnedEdits` |
| 3063 | 0 | declaration | export function | `addCacheBreakpoints` |
| 3116 | 1 | function-valued constant | function constant | `deduplicateEdits` |
| 3213 | 0 | declaration | export function | `buildSystemPromptBlocks` |
| 3239 | 0 | type/type-alias | type | `HaikuOptions` |
| 3241 | 0 | declaration | export async function | `queryHaiku` |
| 3281 | 4 | nested feature | method/function body | `getToolPermissionContext` |
| 3293 | 0 | type/type-alias | type | `QueryWithModelOptions` |
| 3300 | 0 | declaration | export async function | `queryWithModel` |
| 3339 | 4 | nested feature | method/function body | `getToolPermissionContext` |
| 3354 | 0 | constant/exported value | export constant | `MAX_NON_STREAMING_TOKENS` |
| 3364 | 0 | declaration | export function | `adjustParamsForNonStreaming` |
| 3394 | 0 | declaration | function | `isMaxTokensCapEnabled` |
| 3399 | 0 | declaration | export function | `getMaxOutputTokensForModel` |

### `services/api/client.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 73 | 0 | declaration | function | `createStderrLogger` |
| 75 | 2 | nested feature | object function property | `error` |
| 79 | 2 | nested feature | object function property | `warn` |
| 81 | 2 | nested feature | object function property | `info` |
| 82 | 2 | nested feature | object function property | `debug` |
| 88 | 0 | declaration | export async function | `getAnthropicClient` |
| 269 | 3 | nested feature | object function property | `getClient` |
| 270 | 4 | nested feature | object function property | `getRequestHeaders` |
| 318 | 0 | declaration | async function | `configureApiKeyHeaders` |
| 330 | 0 | declaration | function | `getCustomHeaders` |
| 356 | 0 | constant/exported value | export constant | `CLIENT_REQUEST_ID_HEADER` |
| 358 | 0 | declaration | function | `buildFetch` |

### `services/api/dumpPrompts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | function | `hashString` |
| 14 | 0 | constant/internal value | constant | `MAX_CACHED_REQUESTS` |
| 15 | 0 | constant/internal value | constant | `cachedApiRequests` |
| 17 | 0 | type/type-alias | type | `DumpState` |
| 27 | 0 | constant/internal value | constant | `dumpState` |
| 29 | 0 | declaration | export function | `getLastApiRequests` |
| 36 | 0 | declaration | export function | `clearApiRequestCache` |
| 40 | 0 | declaration | export function | `clearDumpState` |
| 44 | 0 | declaration | export function | `clearAllDumpState` |
| 48 | 0 | declaration | export function | `addApiRequestToCache` |
| 59 | 0 | declaration | export function | `getDumpPromptsPath` |
| 67 | 0 | declaration | function | `appendToFile` |
| 74 | 0 | declaration | function | `initFingerprint` |
| 90 | 0 | declaration | function | `dumpRequest` |
| 102 | 2 | function-valued constant | function constant | `messages` |
| 146 | 0 | declaration | export function | `createDumpPromptsFetch` |
| 176 | 3 | nested feature | method/function body | `void` |

### `services/api/emptyUsage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/exported value | export constant | `EMPTY_USAGE` |

### `services/api/errors.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 43 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 47 | 1 | type/type-alias | type | `ClaudeAILimits` |
| 49 | 1 | type/type-alias | type | `OverageDisabledReason` |
| 54 | 0 | constant/exported value | export constant | `API_ERROR_MESSAGE_PREFIX` |
| 56 | 0 | declaration | export function | `startsWithApiErrorPrefix` |
| 62 | 0 | constant/exported value | export constant | `PROMPT_TOO_LONG_ERROR_MESSAGE` |
| 64 | 0 | declaration | export function | `isPromptTooLongMessage` |
| 85 | 0 | declaration | export function | `parsePromptTooLongTokenCounts` |
| 104 | 0 | declaration | export function | `getPromptTooLongTokenGap` |
| 133 | 0 | declaration | export function | `isMediaSizeError` |
| 147 | 0 | declaration | export function | `isMediaSizeErrorMessage` |
| 154 | 0 | constant/exported value | export constant | `CREDIT_BALANCE_TOO_LOW_ERROR_MESSAGE` |
| 155 | 0 | constant/exported value | export constant | `INVALID_API_KEY_ERROR_MESSAGE` |
| 156 | 0 | constant/exported value | export constant | `INVALID_API_KEY_ERROR_MESSAGE_EXTERNAL` |
| 158 | 0 | constant/exported value | export constant | `ORG_DISABLED_ERROR_MESSAGE_ENV_KEY_WITH_OAUTH` |
| 160 | 0 | constant/exported value | export constant | `ORG_DISABLED_ERROR_MESSAGE_ENV_KEY` |
| 162 | 0 | constant/exported value | export constant | `TOKEN_REVOKED_ERROR_MESSAGE` |
| 164 | 0 | constant/exported value | export constant | `CCR_AUTH_ERROR_MESSAGE` |
| 166 | 0 | constant/exported value | export constant | `REPEATED_529_ERROR_MESSAGE` |
| 167 | 0 | constant/exported value | export constant | `CUSTOM_OFF_SWITCH_MESSAGE` |
| 169 | 0 | constant/exported value | export constant | `API_TIMEOUT_ERROR_MESSAGE` |
| 170 | 0 | declaration | export function | `getPdfTooLargeErrorMessage` |
| 176 | 0 | declaration | export function | `getPdfPasswordProtectedErrorMessage` |
| 181 | 0 | declaration | export function | `getPdfInvalidErrorMessage` |
| 186 | 0 | declaration | export function | `getImageTooLargeErrorMessage` |
| 191 | 0 | declaration | export function | `getRequestTooLargeErrorMessage` |
| 197 | 0 | constant/exported value | export constant | `OAUTH_ORG_NOT_ALLOWED_ERROR_MESSAGE` |
| 200 | 0 | declaration | export function | `getTokenRevokedErrorMessage` |
| 206 | 0 | declaration | export function | `getOauthOrgNotAllowedErrorMessage` |
| 217 | 0 | declaration | function | `isCCRMode` |
| 222 | 0 | declaration | function | `logToolUseToolResultMismatch` |
| 387 | 0 | declaration | export function | `isValidAPIMessage` |
| 401 | 0 | type/type-alias | type | `AmazonError` |
| 411 | 0 | declaration | export function | `extractUnknownErrorFormat` |
| 425 | 0 | declaration | export function | `getAssistantMessageFromError` |
| 940 | 0 | declaration | function | `get3PModelFallbackSuggestion` |
| 965 | 0 | declaration | export function | `classifyAPIError` |
| 1163 | 0 | declaration | export function | `categorizeRetryableAPIError` |
| 1184 | 0 | declaration | export function | `getErrorMessageIfRefusal` |

### `services/api/errorUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/internal value | constant | `SSL_ERROR_CODES` |
| 31 | 0 | type/type-alias | export type | `ConnectionErrorDetails` |
| 42 | 0 | declaration | export function | `extractConnectionErrorDetails` |
| 94 | 0 | declaration | export function | `getSSLErrorHint` |
| 107 | 0 | declaration | function | `sanitizeMessageHTML` |
| 122 | 0 | declaration | export function | `sanitizeAPIError` |
| 144 | 0 | type/type-alias | type | `NestedAPIError` |
| 151 | 0 | declaration | function | `hasNestedError` |
| 169 | 0 | declaration | function | `extractNestedErrorMessage` |
| 200 | 0 | declaration | export function | `formatAPIError` |

### `services/api/filesApi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 27 | 0 | constant/internal value | constant | `FILES_API_BETA_HEADER` |
| 28 | 0 | constant/internal value | constant | `ANTHROPIC_VERSION` |
| 32 | 0 | declaration | function | `getDefaultApiBaseUrl` |
| 40 | 0 | declaration | function | `logDebugError` |
| 44 | 0 | declaration | function | `logDebug` |
| 52 | 0 | type/type-alias | export type | `File` |
| 60 | 0 | type/type-alias | export type | `FilesApiConfig` |
| 72 | 0 | type/type-alias | export type | `DownloadResult` |
| 80 | 0 | constant/internal value | constant | `MAX_RETRIES` |
| 81 | 0 | constant/internal value | constant | `BASE_DELAY_MS` |
| 82 | 0 | constant/internal value | constant | `MAX_FILE_SIZE_BYTES` |
| 87 | 0 | type/type-alias | type | `RetryResult` |
| 97 | 0 | declaration | async function | `retryWithBackoff` |
| 132 | 0 | declaration | export async function | `downloadFile` |
| 153 | 4 | nested feature | object function property | `validateStatus` |
| 187 | 0 | declaration | export function | `buildDownloadPath` |
| 219 | 0 | declaration | export async function | `downloadAndSaveFile` |
| 270 | 0 | constant/internal value | constant | `DEFAULT_CONCURRENCY` |
| 280 | 0 | declaration | async function | `parallelWithLimit` |
| 288 | 1 | declaration | async function | `worker` |
| 317 | 0 | declaration | export async function | `downloadSessionFiles` |
| 354 | 0 | type/type-alias | export type | `UploadResult` |
| 378 | 0 | declaration | export async function | `uploadFile` |
| 468 | 5 | nested feature | object function property | `validateStatus` |
| 555 | 0 | type/class | class | `UploadNonRetriableError` |
| 556 | 1 | nested feature | method/function body | `constructor` |
| 570 | 0 | declaration | export async function | `uploadSessionFiles` |
| 602 | 0 | type/type-alias | export type | `FileMetadata` |
| 617 | 0 | declaration | export async function | `listFilesCreatedAfter` |
| 650 | 5 | nested feature | object function property | `validateStatus` |
| 722 | 0 | declaration | export function | `parseFileSpecs` |

### `services/api/firstTokenDate.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | declaration | export async function | `fetchAndStoreClaudeCodeFirstTokenDate` |

### `services/api/grove.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 23 | 0 | constant/internal value | constant | `GROVE_CACHE_EXPIRATION_MS` |
| 25 | 0 | type/type-alias | export type | `AccountSettings` |
| 30 | 0 | type/type-alias | export type | `GroveConfig` |
| 42 | 0 | type/type-alias | export type | `ApiResult` |
| 52 | 0 | function-valued constant | export function constant | `getGroveSettings` |
| 90 | 0 | declaration | export async function | `markGroveNoticeViewed` |
| 120 | 0 | declaration | export async function | `updateGroveSettings` |
| 157 | 0 | declaration | export async function | `isQualifiedForGrove` |
| 198 | 0 | declaration | async function | `fetchAndStoreGroveConfig` |
| 232 | 0 | function-valued constant | export function constant | `getGroveNoticeConfig` |
| 284 | 0 | declaration | export function | `calculateShouldShowGrove` |
| 323 | 0 | declaration | export async function | `checkGroveForNonInteractive` |

### `services/api/logging.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 1 | type/type-alias | type | `Span` |
| 34 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 42 | 0 | re-export | type re-export | `NonNullableUsage` |
| 43 | 0 | re-export | re-export | `EMPTY_USAGE` |
| 46 | 0 | type/type-alias | export type | `GlobalCacheStrategy` |
| 48 | 0 | declaration | function | `getErrorMessage` |
| 56 | 0 | type/type-alias | type | `KnownGateway` |
| 98 | 0 | constant/internal value | constant | `GATEWAY_HOST_SUFFIXES` |
| 107 | 0 | declaration | function | `detectGateway` |
| 141 | 0 | declaration | function | `getAnthropicEnvMetadata` |
| 164 | 0 | declaration | function | `getBuildAgeMinutes` |
| 171 | 0 | declaration | export function | `logAPIQuery` |
| 235 | 0 | declaration | export function | `logAPIError` |
| 398 | 0 | declaration | function | `logAPISuccess` |
| 581 | 0 | declaration | export function | `logAPISuccessAndDuration` |

### `services/api/metricsOptOut.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | type | `MetricsEnabledResponse` |
| 16 | 0 | type/type-alias | type | `MetricsStatus` |
| 22 | 0 | constant/internal value | constant | `CACHE_TTL_MS` |
| 27 | 0 | constant/internal value | constant | `DISK_CACHE_TTL_MS` |
| 33 | 0 | declaration | async function | `_fetchMetricsEnabled` |
| 53 | 0 | declaration | async function | `_checkMetricsEnabledAPI` |
| 84 | 0 | constant/internal value | constant | `memoizedCheckMetrics` |
| 94 | 0 | declaration | async function | `refreshMetricsStatus` |
| 128 | 0 | declaration | export async function | `checkMetricsEnabled` |
| 157 | 0 | function-valued constant | export function constant | `_clearMetricsEnabledCacheForTesting` |

### `services/api/overageCreditGrant.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `OverageCreditGrantInfo` |
| 17 | 0 | type/type-alias | type | `CachedGrantEntry` |
| 22 | 0 | constant/internal value | constant | `CACHE_TTL_MS` |
| 29 | 0 | declaration | async function | `fetchOverageCreditGrant` |
| 48 | 0 | declaration | export function | `getCachedOverageCreditGrant` |
| 61 | 0 | declaration | export function | `invalidateOverageCreditGrantCache` |
| 77 | 0 | declaration | export async function | `refreshOverageCreditGrantCache` |
| 127 | 0 | declaration | export function | `formatGrantAmount` |
| 137 | 0 | re-export | type re-export | `OverageCreditGrantCacheEntry` |

### `services/api/promptCacheBreakDetection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 19 | 0 | declaration | function | `getCacheBreakDiffPath` |
| 28 | 0 | type/type-alias | type | `PreviousState` |
| 68 | 1 | nested feature | object function property | `buildDiffableContent` |
| 71 | 0 | type/type-alias | type | `PendingChanges` |
| 98 | 1 | nested feature | object function property | `buildPrevDiffableContent` |
| 101 | 0 | constant/internal value | constant | `previousStateBySource` |
| 107 | 0 | constant/internal value | constant | `MAX_TRACKED_SOURCES` |
| 109 | 0 | constant/internal value | constant | `TRACKED_SOURCE_PREFIXES` |
| 120 | 0 | constant/internal value | constant | `MIN_CACHE_MISS_TOKENS` |
| 125 | 0 | constant/internal value | constant | `CACHE_TTL_5MIN_MS` |
| 126 | 0 | constant/exported value | export constant | `CACHE_TTL_1HOUR_MS` |
| 129 | 0 | declaration | function | `isExcludedModel` |
| 149 | 0 | declaration | function | `getTrackingKey` |
| 160 | 0 | declaration | function | `stripCacheControl` |
| 170 | 0 | declaration | function | `computeHash` |
| 183 | 0 | declaration | function | `sanitizeToolName` |
| 187 | 0 | declaration | function | `computePerToolHashes` |
| 198 | 0 | declaration | function | `getSystemCharCount` |
| 206 | 0 | declaration | function | `buildDiffableContent` |
| 227 | 0 | type/type-alias | export type | `PromptStateSnapshot` |
| 247 | 0 | declaration | export function | `recordPromptState` |
| 285 | 2 | function-valued constant | function constant | `computeToolHashes` |
| 288 | 2 | function-valued constant | function constant | `lazyDiffableContent` |
| 437 | 0 | declaration | export async function | `checkResponseForCacheBreak` |
| 673 | 0 | declaration | export function | `notifyCacheDeletion` |
| 689 | 0 | declaration | export function | `notifyCompaction` |
| 700 | 0 | declaration | export function | `cleanupAgentTracking` |
| 704 | 0 | declaration | export function | `resetPromptCacheBreakDetection` |
| 708 | 0 | declaration | async function | `writeCacheBreakDiff` |

### `services/api/referral.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/internal value | constant | `CACHE_EXPIRATION_MS` |
| 24 | 0 | constant/internal value | constant | `fetchInProgress` |
| 26 | 0 | declaration | export async function | `fetchReferralEligibility` |
| 47 | 0 | declaration | export async function | `fetchReferralRedemptions` |
| 71 | 0 | declaration | function | `shouldCheckForPasses` |
| 83 | 0 | declaration | export function | `checkCachedPassesEligibility` |
| 128 | 0 | constant/internal value | constant | `CURRENCY_SYMBOLS` |
| 139 | 0 | declaration | export function | `formatCreditAmount` |
| 150 | 0 | declaration | export function | `getCachedReferrerReward` |
| 162 | 0 | declaration | export function | `getCachedRemainingPasses` |
| 174 | 0 | declaration | export async function | `fetchAndStorePassesEligibility` |
| 231 | 0 | declaration | export async function | `getCachedOrFetchPassesEligibility` |
| 274 | 0 | declaration | export async function | `prefetchPassesEligibility` |

### `services/api/sessionIngress.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/interface | interface | `SessionIngressError` |
| 23 | 0 | constant/internal value | constant | `lastUuidMap` |
| 25 | 0 | constant/internal value | constant | `MAX_RETRIES` |
| 26 | 0 | constant/internal value | constant | `BASE_DELAY_MS` |
| 42 | 0 | declaration | function | `getOrCreateSequentialAppend` |
| 63 | 0 | declaration | async function | `appendSessionLogImpl` |
| 79 | 4 | nested feature | object function property | `validateStatus` |
| 193 | 0 | declaration | export async function | `appendSessionLog` |
| 217 | 0 | declaration | export async function | `getSessionLogs` |
| 246 | 0 | declaration | export async function | `getSessionLogsViaOAuth` |
| 267 | 0 | type/type-alias | type | `TeleportEventsResponse` |
| 291 | 0 | declaration | export async function | `getTeleportEvents` |
| 325 | 4 | nested feature | object function property | `validateStatus` |
| 420 | 0 | declaration | async function | `fetchSessionLogsFromUrl` |
| 429 | 3 | nested feature | object function property | `validateStatus` |
| 491 | 0 | declaration | function | `findLastUuid` |
| 502 | 0 | declaration | export function | `clearSession` |
| 511 | 0 | declaration | export function | `clearAllSessions` |

### `services/api/ultrareviewQuota.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `UltrareviewQuotaResponse` |
| 19 | 0 | declaration | export async function | `fetchUltrareviewQuota` |

### `services/api/usage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `RateLimit` |
| 17 | 0 | type/type-alias | export type | `ExtraUsage` |
| 24 | 0 | type/type-alias | export type | `Utilization` |
| 33 | 0 | declaration | export async function | `fetchUtilization` |

### `services/api/withRetry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 1 | type/type-alias | type | `CooldownReason` |
| 40 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 50 | 0 | function-valued constant | function constant | `abortError` |
| 52 | 0 | constant/internal value | constant | `DEFAULT_MAX_RETRIES` |
| 53 | 0 | constant/internal value | constant | `FLOOR_OUTPUT_TOKENS` |
| 54 | 0 | constant/internal value | constant | `MAX_529_RETRIES` |
| 55 | 0 | constant/exported value | export constant | `BASE_DELAY_MS` |
| 62 | 0 | constant/internal value | constant | `FOREGROUND_529_RETRY_SOURCES` |
| 84 | 0 | declaration | function | `shouldRetry529` |
| 96 | 0 | constant/internal value | constant | `PERSISTENT_MAX_BACKOFF_MS` |
| 97 | 0 | constant/internal value | constant | `PERSISTENT_RESET_CAP_MS` |
| 98 | 0 | constant/internal value | constant | `HEARTBEAT_INTERVAL_MS` |
| 100 | 0 | declaration | function | `isPersistentRetryEnabled` |
| 106 | 0 | declaration | function | `isTransientCapacityError` |
| 112 | 0 | declaration | function | `isStaleConnectionError` |
| 120 | 0 | type/interface | export interface | `RetryContext` |
| 127 | 0 | type/interface | interface | `RetryOptions` |
| 144 | 0 | type/class | export class | `CannotRetryError` |
| 160 | 0 | type/class | export class | `FallbackTriggeredError` |
| 519 | 0 | declaration | function | `getRetryAfter` |
| 530 | 0 | declaration | export function | `getRetryDelay` |
| 550 | 0 | declaration | export function | `parseMaxTokensContextOverflowError` |
| 600 | 0 | declaration | function | `isFastModeNotEnabledError` |
| 610 | 0 | declaration | export function | `is529Error` |
| 623 | 0 | declaration | function | `isOAuthTokenRevokedError` |
| 631 | 0 | declaration | function | `isBedrockAuthError` |
| 650 | 0 | declaration | function | `handleAwsCredentialError` |
| 660 | 0 | declaration | function | `isGoogleAuthLibraryCredentialError` |
| 670 | 0 | declaration | function | `isVertexAuthError` |
| 688 | 0 | declaration | function | `handleGcpCredentialError` |
| 696 | 0 | declaration | function | `shouldRetry` |
| 789 | 0 | declaration | export function | `getDefaultMaxRetries` |
| 795 | 0 | declaration | function | `getMaxRetries` |
| 799 | 0 | constant/internal value | constant | `DEFAULT_FAST_MODE_FALLBACK_HOLD_MS` |
| 800 | 0 | constant/internal value | constant | `SHORT_RETRY_THRESHOLD_MS` |
| 801 | 0 | constant/internal value | constant | `MIN_COOLDOWN_MS` |
| 803 | 0 | declaration | function | `getRetryAfterMs` |
| 814 | 0 | declaration | function | `getRateLimitResetDelayMs` |

### `services/autoDream/autoDream.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 56 | 0 | constant/internal value | constant | `SESSION_SCAN_INTERVAL_MS` |
| 58 | 0 | type/type-alias | type | `AutoDreamConfig` |
| 63 | 0 | constant/internal value | constant | `DEFAULTS` |
| 73 | 0 | declaration | function | `getConfig` |
| 95 | 0 | declaration | function | `isGateOpen` |
| 105 | 0 | declaration | function | `isForced` |
| 109 | 0 | type/type-alias | type | `AppendSystemMessageFn` |
| 122 | 0 | declaration | export function | `initAutoDream` |
| 140 | 2 | function-valued constant | function constant | `hoursSince` |
| 281 | 0 | declaration | function | `makeDreamProgressWatcher` |
| 319 | 0 | declaration | export async function | `executeAutoDream` |

### `services/autoDream/config.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `isAutoDreamEnabled` |

### `services/autoDream/consolidationLock.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `LOCK_FILE` |
| 19 | 0 | constant/internal value | constant | `HOLDER_STALE_MS` |
| 21 | 0 | declaration | function | `lockPath` |
| 29 | 0 | declaration | export async function | `readLastConsolidatedAt` |
| 46 | 0 | declaration | export async function | `tryAcquireConsolidationLock` |
| 91 | 0 | declaration | export async function | `rollbackConsolidationLock` |
| 118 | 0 | declaration | export async function | `listSessionsTouchedSince` |
| 130 | 0 | declaration | export async function | `recordConsolidation` |

### `services/autoDream/consolidationPrompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `buildConsolidationPrompt` |

### `services/awaySummary.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `RECENT_MESSAGE_WINDOW` |
| 18 | 0 | declaration | function | `buildAwaySummaryPrompt` |
| 29 | 0 | declaration | export async function | `generateAwaySummary` |
| 48 | 4 | nested feature | object function property | `getToolPermissionContext` |

### `services/claudeAiLimits.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | type/type-alias | type | `QuotaStatus` |
| 29 | 0 | type/type-alias | type | `RateLimitType` |
| 36 | 0 | re-export | type re-export | `RateLimitType` |
| 38 | 0 | type/type-alias | type | `EarlyWarningThreshold` |
| 43 | 0 | type/type-alias | type | `EarlyWarningConfig` |
| 53 | 0 | constant/internal value | constant | `EARLY_WARNING_CONFIGS` |
| 73 | 0 | constant/internal value | constant | `EARLY_WARNING_CLAIM_MAP` |
| 79 | 0 | constant/internal value | constant | `RATE_LIMIT_DISPLAY_NAMES` |
| 87 | 0 | declaration | export function | `getRateLimitDisplayName` |
| 98 | 0 | declaration | function | `computeTimeProgress` |
| 107 | 0 | type/type-alias | export type | `OverageDisabledReason` |
| 122 | 0 | type/type-alias | export type | `ClaudeAILimits` |
| 139 | 0 | constant/exported value | export constant | `currentLimits` |
| 150 | 0 | type/type-alias | type | `RawWindowUtilization` |
| 154 | 0 | type/type-alias | type | `RawUtilization` |
| 158 | 0 | constant/internal value | constant | `rawUtilization` |
| 160 | 0 | declaration | export function | `getRawUtilization` |
| 164 | 0 | declaration | function | `extractRawUtilization` |
| 181 | 0 | type/type-alias | type | `StatusChangeListener` |
| 182 | 0 | constant/exported value | export constant | `statusListeners` |
| 184 | 0 | declaration | export function | `emitStatusChange` |
| 199 | 0 | declaration | async function | `makeTestQuery` |
| 220 | 0 | declaration | export async function | `checkQuotaStatus` |
| 255 | 0 | declaration | function | `getHeaderBasedEarlyWarning` |
| 301 | 0 | declaration | function | `getTimeRelativeEarlyWarning` |
| 347 | 0 | declaration | function | `getEarlyWarningFromHeaders` |
| 376 | 0 | declaration | function | `computeNewLimitsFromHeaders` |
| 441 | 0 | declaration | function | `cacheExtraUsageDisabledReason` |
| 454 | 0 | declaration | export function | `extractQuotaStatusFromHeaders` |
| 487 | 0 | declaration | export function | `extractQuotaStatusFromError` |

### `services/claudeAiLimitsHook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `ClaudeAILimits` |
| 8 | 0 | declaration | export function | `useClaudeAiLimits` |
| 11 | 1 | nested feature | method/function body | `useEffect` |
| 12 | 2 | function-valued constant | function constant | `listener` |

### `services/compact/apiMicrocompact.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `DEFAULT_MAX_INPUT_TOKENS` |
| 17 | 0 | constant/internal value | constant | `DEFAULT_TARGET_INPUT_TOKENS` |
| 19 | 0 | constant/internal value | constant | `TOOLS_CLEARABLE_RESULTS` |
| 28 | 0 | constant/internal value | constant | `TOOLS_CLEARABLE_USES` |
| 35 | 0 | type/type-alias | export type | `ContextEditStrategy` |
| 59 | 0 | type/type-alias | export type | `ContextManagementConfig` |
| 64 | 0 | declaration | export function | `getAPIContextManagement` |

### `services/compact/autoCompact.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 1 | type/type-alias | type | `CompactionResult` |
| 23 | 1 | type/type-alias | type | `RecompactionInfo` |
| 30 | 0 | constant/internal value | constant | `MAX_OUTPUT_TOKENS_FOR_SUMMARY` |
| 33 | 0 | declaration | export function | `getEffectiveContextWindowSize` |
| 51 | 0 | type/type-alias | export type | `AutoCompactTrackingState` |
| 62 | 0 | constant/exported value | export constant | `AUTOCOMPACT_BUFFER_TOKENS` |
| 63 | 0 | constant/exported value | export constant | `WARNING_THRESHOLD_BUFFER_TOKENS` |
| 64 | 0 | constant/exported value | export constant | `ERROR_THRESHOLD_BUFFER_TOKENS` |
| 65 | 0 | constant/exported value | export constant | `MANUAL_COMPACT_BUFFER_TOKENS` |
| 70 | 0 | constant/internal value | constant | `MAX_CONSECUTIVE_AUTOCOMPACT_FAILURES` |
| 72 | 0 | declaration | export function | `getAutoCompactThreshold` |
| 93 | 0 | declaration | export function | `calculateTokenWarningState` |
| 147 | 0 | declaration | export function | `isAutoCompactEnabled` |
| 160 | 0 | declaration | export async function | `shouldAutoCompact` |
| 241 | 0 | declaration | export async function | `autoCompactIfNeeded` |

### `services/compact/compact.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `sessionTranscriptModule` |
| 51 | 1 | type/type-alias | type | `CacheSafeParams` |
| 96 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 122 | 0 | constant/exported value | export constant | `POST_COMPACT_MAX_FILES_TO_RESTORE` |
| 123 | 0 | constant/exported value | export constant | `POST_COMPACT_TOKEN_BUDGET` |
| 124 | 0 | constant/exported value | export constant | `POST_COMPACT_MAX_TOKENS_PER_FILE` |
| 129 | 0 | constant/exported value | export constant | `POST_COMPACT_MAX_TOKENS_PER_SKILL` |
| 130 | 0 | constant/exported value | export constant | `POST_COMPACT_SKILLS_TOKEN_BUDGET` |
| 131 | 0 | constant/internal value | constant | `MAX_COMPACT_STREAMING_RETRIES` |
| 145 | 0 | declaration | export function | `stripImagesFromMessages` |
| 211 | 0 | declaration | export function | `stripReinjectedAttachments` |
| 225 | 0 | constant/exported value | export constant | `ERROR_MESSAGE_NOT_ENOUGH_MESSAGES` |
| 227 | 0 | constant/internal value | constant | `MAX_PTL_RETRIES` |
| 228 | 0 | constant/internal value | constant | `PTL_RETRY_MARKER` |
| 243 | 0 | declaration | export function | `truncateHeadForPTLRetry` |
| 293 | 0 | constant/exported value | export constant | `ERROR_MESSAGE_PROMPT_TOO_LONG` |
| 295 | 0 | constant/exported value | export constant | `ERROR_MESSAGE_USER_ABORT` |
| 296 | 0 | constant/exported value | export constant | `ERROR_MESSAGE_INCOMPLETE_RESPONSE` |
| 299 | 0 | type/interface | export interface | `CompactionResult` |
| 317 | 0 | type/type-alias | export type | `RecompactionInfo` |
| 330 | 0 | declaration | export function | `buildPostCompactMessages` |
| 349 | 0 | declaration | export function | `annotateBoundaryWithPreservedSegment` |
| 374 | 0 | declaration | export function | `mergeHookInstructions` |
| 387 | 0 | declaration | export async function | `compactConversation` |
| 772 | 0 | declaration | export async function | `partialCompactConversation` |
| 1108 | 0 | declaration | function | `addErrorNotificationIfNeeded` |
| 1125 | 0 | declaration | export function | `createCompactCanUseTool` |
| 1136 | 0 | declaration | async function | `streamCompactSummary` |
| 1309 | 5 | nested feature | method/function body | `getToolPermissionContext` |
| 1370 | 5 | nested feature | object function property | `abortError` |
| 1415 | 0 | declaration | export async function | `createPostCompactFileAttachments` |
| 1470 | 0 | declaration | export function | `createPlanAttachmentIfNeeded` |
| 1494 | 0 | declaration | export function | `createSkillAttachmentIfNeeded` |
| 1542 | 0 | declaration | export async function | `createPlanModeAttachmentIfNeeded` |
| 1568 | 0 | declaration | export async function | `createAsyncAgentAttachmentsIfNeeded` |
| 1610 | 0 | declaration | function | `collectReadToolFilePaths` |
| 1657 | 0 | constant/internal value | constant | `SKILL_TRUNCATION_MARKER` |
| 1666 | 0 | declaration | function | `truncateToTokens` |
| 1674 | 0 | declaration | function | `shouldExcludeFromPostCompactRestore` |

### `services/compact/compactWarningHook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | export function | `useCompactWarningSuppression` |

### `services/compact/compactWarningState.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/exported value | export constant | `compactWarningStore` |
| 11 | 0 | declaration | export function | `suppressCompactWarning` |
| 16 | 0 | declaration | export function | `clearCompactWarningSuppression` |

### `services/compact/grouping.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | declaration | export function | `groupMessagesByApiRound` |

### `services/compact/microCompact.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 1 | type/type-alias | type | `TimeBasedMCConfig` |
| 36 | 0 | constant/exported value | export constant | `TIME_BASED_MC_CLEARED_MESSAGE` |
| 38 | 0 | constant/internal value | constant | `IMAGE_MAX_TOKEN_SIZE` |
| 41 | 0 | constant/internal value | constant | `COMPACTABLE_TOOLS` |
| 56 | 0 | constant/internal value | constant | `cachedMCModule` |
| 57 | 0 | constant/internal value | constant | `cachedMCState` |
| 62 | 0 | declaration | async function | `getCachedMCModule` |
| 71 | 0 | declaration | function | `ensureCachedMCState` |
| 88 | 0 | declaration | export function | `consumePendingCacheEdits` |
| 100 | 0 | declaration | export function | `getPinnedCacheEdits` |
| 111 | 0 | declaration | export function | `pinCacheEdits` |
| 124 | 0 | declaration | export function | `markToolsSentToAPIState` |
| 130 | 0 | declaration | export function | `resetMicrocompactState` |
| 138 | 0 | declaration | function | `calculateToolResultTokens` |
| 164 | 0 | declaration | export function | `estimateMessageTokens` |
| 207 | 0 | type/type-alias | export type | `PendingCacheEdits` |
| 215 | 0 | type/type-alias | export type | `MicrocompactResult` |
| 226 | 0 | declaration | function | `collectCompactableToolIds` |
| 249 | 0 | declaration | function | `isMainThreadSource` |
| 253 | 0 | declaration | export async function | `microcompactMessages` |
| 305 | 0 | declaration | async function | `cachedMicrocompactPath` |
| 422 | 0 | declaration | export function | `evaluateTimeBasedTrigger` |
| 446 | 0 | declaration | function | `maybeTimeBasedMicrocompact` |

### `services/compact/postCompactCleanup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 31 | 0 | declaration | export function | `runPostCompactCleanup` |

### `services/compact/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `proactiveModule` |
| 19 | 0 | constant/internal value | constant | `NO_TOOLS_PREAMBLE` |
| 31 | 0 | constant/internal value | constant | `DETAILED_ANALYSIS_INSTRUCTION_BASE` |
| 46 | 0 | constant/internal value | constant | `DETAILED_ANALYSIS_INSTRUCTION_PARTIAL` |
| 61 | 0 | constant/internal value | constant | `BASE_COMPACT_PROMPT` |
| 145 | 0 | constant/internal value | constant | `PARTIAL_COMPACT_PROMPT` |
| 208 | 0 | constant/internal value | constant | `PARTIAL_COMPACT_UP_TO_PROMPT` |
| 269 | 0 | constant/internal value | constant | `NO_TOOLS_TRAILER` |
| 274 | 0 | declaration | export function | `getPartialCompactPrompt` |
| 293 | 0 | declaration | export function | `getCompactPrompt` |
| 311 | 0 | declaration | export function | `formatCompactSummary` |
| 337 | 0 | declaration | export function | `getCompactUserSummaryMessage` |

### `services/compact/sessionMemoryCompact.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 38 | 1 | type/type-alias | type | `CompactionResult` |
| 47 | 0 | type/type-alias | export type | `SessionMemoryCompactConfig` |
| 57 | 0 | constant/exported value | export constant | `DEFAULT_SM_COMPACT_CONFIG` |
| 64 | 0 | constant/internal value | constant | `smCompactConfig` |
| 69 | 0 | constant/internal value | constant | `configInitialized` |
| 74 | 0 | declaration | export function | `setSessionMemoryCompactConfig` |
| 86 | 0 | declaration | export function | `getSessionMemoryCompactConfig` |
| 93 | 0 | declaration | export function | `resetSessionMemoryCompactConfig` |
| 102 | 0 | declaration | async function | `initSessionMemoryCompactConfig` |
| 135 | 0 | declaration | export function | `hasTextBlocks` |
| 155 | 0 | declaration | function | `getToolResultIds` |
| 175 | 0 | declaration | function | `hasToolUseWithIds` |
| 232 | 0 | declaration | export function | `adjustIndexToPreserveAPIInvariants` |
| 324 | 0 | declaration | export function | `calculateMessagesToKeepIndex` |
| 403 | 0 | declaration | export function | `shouldUseSessionMemoryCompaction` |
| 437 | 0 | declaration | function | `createCompactionResultFromSessionMemory` |
| 514 | 0 | declaration | export async function | `trySessionMemoryCompaction` |

### `services/compact/timeBasedMCConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | export type | `TimeBasedMCConfig` |
| 30 | 0 | constant/internal value | constant | `TIME_BASED_MC_CONFIG_DEFAULTS` |
| 36 | 0 | declaration | export function | `getTimeBasedMCConfig` |

### `services/diagnosticTracking.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/class | class | `DiagnosticsTrackingError` |
| 12 | 0 | constant/internal value | constant | `MAX_DIAGNOSTICS_SUMMARY_CHARS` |
| 14 | 0 | type/interface | export interface | `Diagnostic` |
| 25 | 0 | type/interface | export interface | `DiagnosticFile` |
| 30 | 0 | type/class | export class | `DiagnosticTrackingService` |
| 44 | 1 | nested feature | method/function body | `getInstance` |
| 51 | 1 | nested feature | method/function body | `initialize` |
| 61 | 1 | nested feature | method/function body | `shutdown` |
| 72 | 1 | nested feature | method/function body | `reset` |
| 78 | 1 | nested feature | method/function body | `normalizeFileUri` |
| 103 | 1 | nested feature | method/function body | `ensureFileOpened` |
| 135 | 1 | nested feature | method/function body | `beforeFileEdited` |
| 188 | 2 | nested feature | method/function body | `getNewDiagnostics` |
| 285 | 2 | nested feature | method/function body | `parseDiagnosticResult` |
| 296 | 2 | nested feature | method/function body | `areDiagnosticsEqual` |
| 309 | 2 | nested feature | method/function body | `areDiagnosticArraysEqual` |
| 330 | 2 | nested feature | method/function body | `handleQueryStart` |
| 352 | 2 | nested feature | method/function body | `formatDiagnosticsSummary` |
| 385 | 2 | nested feature | method/function body | `getSeveritySymbol` |
| 397 | 1 | constant/exported value | export constant | `diagnosticTracker` |

### `services/extractMemories/extractMemories.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 65 | 0 | constant/internal value | constant | `teamMemPaths` |
| 78 | 0 | declaration | function | `isModelVisibleMessage` |
| 82 | 0 | declaration | function | `countModelVisibleMessagesSince` |
| 121 | 0 | declaration | function | `hasMemoryWritesSince` |
| 136 | 2 | function-valued constant | function constant | `content` |
| 154 | 0 | declaration | function | `denyAutoMemTool` |
| 171 | 0 | declaration | export function | `createAutoMemCanUseTool` |
| 232 | 0 | declaration | function | `getWrittenFilePath` |
| 245 | 2 | function-valued constant | function constant | `fp` |
| 251 | 0 | declaration | function | `extractWrittenPaths` |
| 257 | 2 | function-valued constant | function constant | `content` |
| 275 | 0 | type/type-alias | type | `AppendSystemMessageFn` |
| 288 | 0 | constant/internal value | constant | `drainer` |
| 296 | 0 | declaration | export function | `initExtractMemories` |
| 329 | 1 | declaration | async function | `runExtraction` |
| 527 | 1 | declaration | async function | `executeExtractMemoriesImpl` |
| 598 | 0 | declaration | export async function | `executeExtractMemories` |
| 611 | 0 | declaration | export async function | `drainPendingExtraction` |

### `services/extractMemories/prompts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | declaration | function | `opener` |
| 50 | 0 | declaration | export function | `buildExtractAutoOnlyPrompt` |
| 101 | 0 | declaration | export function | `buildExtractCombinedPrompt` |

### `services/internalLogging.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 17 | 0 | function-valued constant | async function constant | `getKubernetesNamespace` |
| 35 | 0 | function-valued constant | export async function constant | `getContainerId` |
| 43 | 2 | function-valued constant | function constant | `mountinfo` |
| 71 | 0 | declaration | export async function | `logPermissionContextForAnts` |

### `services/lsp/config.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export async function | `getAllLspServers` |

### `services/lsp/LSPClient.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `MessageConnection` |
| 21 | 0 | type/type-alias | export type | `LSPClient` |
| 32 | 1 | nested feature | object function property | `initialize` |
| 34 | 1 | nested feature | object function property | `sendNotification` |
| 35 | 1 | nested feature | object function property | `onNotification` |
| 38 | 1 | nested feature | object function property | `handler` |
| 40 | 1 | nested feature | object function property | `stop` |
| 51 | 0 | declaration | export function | `createLSPClient` |
| 66 | 2 | nested feature | object function property | `handler` |
| 70 | 2 | nested feature | object function property | `handler` |
| 73 | 1 | declaration | function | `checkStartFailed` |
| 80 | 2 | method/accessor | get accessor | `capabilities` |
| 84 | 2 | method/accessor | get accessor | `isInitialized` |
| 117 | 5 | function-valued constant | function constant | `onSpawn` |
| 121 | 5 | function-valued constant | function constant | `onError` |
| 125 | 5 | function-valued constant | function constant | `cleanup` |
| 218 | 5 | nested feature | object function property | `log` |
| 256 | 2 | nested feature | method/function body | `initialize` |
| 316 | 2 | nested feature | method/function body | `sendNotification` |
| 337 | 2 | nested feature | method/function body | `onNotification` |
| 354 | 2 | nested feature | object function property | `handler` |
| 373 | 2 | nested feature | method/function body | `stop` |

### `services/lsp/LSPDiagnosticRegistry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `PendingLSPDiagnostic` |
| 42 | 0 | constant/internal value | constant | `MAX_DIAGNOSTICS_PER_FILE` |
| 43 | 0 | constant/internal value | constant | `MAX_TOTAL_DIAGNOSTICS` |
| 46 | 0 | constant/internal value | constant | `MAX_DELIVERED_FILES` |
| 49 | 0 | constant/internal value | constant | `pendingDiagnostics` |
| 54 | 0 | constant/internal value | constant | `deliveredDiagnostics` |
| 65 | 0 | declaration | export function | `registerPendingLSPDiagnostic` |
| 91 | 0 | declaration | function | `severityToNumber` |
| 110 | 0 | declaration | function | `createDiagnosticKey` |
| 136 | 0 | declaration | function | `deduplicateDiagnosticFiles` |
| 193 | 0 | declaration | export function | `checkForLSPDiagnostics` |
| 346 | 0 | declaration | export function | `clearAllLSPDiagnostics` |
| 357 | 0 | declaration | export function | `resetAllLSPDiagnosticState` |
| 372 | 0 | declaration | export function | `clearDeliveredDiagnosticsForFile` |
| 384 | 0 | declaration | export function | `getPendingLSPDiagnosticCount` |

### `services/lsp/LSPServerInstance.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `LSP_ERROR_CONTENT_MODIFIED` |
| 22 | 0 | constant/internal value | constant | `MAX_RETRIES_FOR_TRANSIENT_ERRORS` |
| 28 | 0 | constant/internal value | constant | `RETRY_BASE_DELAY_MS` |
| 33 | 0 | type/type-alias | export type | `LSPServerInstance` |
| 47 | 1 | type member | interface/type method signature | `start` |
| 49 | 1 | type member | interface/type method signature | `stop` |
| 51 | 1 | type member | interface/type method signature | `restart` |
| 53 | 1 | type member | interface/type method signature | `isHealthy` |
| 55 | 1 | type member | interface/type method signature | `sendRequest` |
| 57 | 1 | type member | interface/type method signature | `sendNotification` |
| 59 | 1 | type member | interface/type method signature | `onNotification` |
| 63 | 1 | nested feature | object function property | `handler` |
| 90 | 0 | declaration | export function | `createLSPServerInstance` |
| 135 | 1 | declaration | async function | `start` |
| 274 | 1 | declaration | async function | `stop` |
| 300 | 1 | declaration | async function | `restart` |
| 338 | 1 | declaration | function | `isHealthy` |
| 355 | 1 | declaration | async function | `sendRequest` |
| 381 | 4 | function-valued constant | function constant | `errorCode` |
| 416 | 1 | declaration | async function | `sendNotification` |
| 445 | 1 | declaration | function | `onNotification` |
| 447 | 1 | nested feature | object function property | `handler` |
| 461 | 1 | declaration | function | `onRequest` |
| 463 | 1 | nested feature | object function property | `handler` |
| 472 | 2 | method/accessor | get accessor | `state` |
| 475 | 2 | method/accessor | get accessor | `startTime` |
| 478 | 2 | method/accessor | get accessor | `lastError` |
| 481 | 2 | method/accessor | get accessor | `restartCount` |
| 499 | 0 | declaration | function | `withTimeout` |

### `services/lsp/LSPServerManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `LSPServerInstance` |
| 16 | 0 | type/type-alias | export type | `LSPServerManager` |
| 18 | 1 | type member | interface/type method signature | `initialize` |
| 20 | 1 | type member | interface/type method signature | `shutdown` |
| 22 | 1 | type member | interface/type method signature | `getServerForFile` |
| 24 | 1 | type member | interface/type method signature | `ensureServerStarted` |
| 32 | 1 | type member | interface/type method signature | `getAllServers` |
| 34 | 1 | type member | interface/type method signature | `openFile` |
| 36 | 1 | type member | interface/type method signature | `changeFile` |
| 38 | 1 | type member | interface/type method signature | `saveFile` |
| 40 | 1 | type member | interface/type method signature | `closeFile` |
| 42 | 1 | type member | interface/type method signature | `isFileOpen` |
| 59 | 0 | declaration | export function | `createLSPServerManager` |
| 71 | 1 | declaration | async function | `initialize` |
| 157 | 1 | declaration | async function | `shutdown` |
| 192 | 1 | declaration | function | `getServerForFile` |
| 215 | 1 | declaration | async function | `ensureServerStarted` |
| 244 | 1 | declaration | async function | `sendRequest` |
| 266 | 1 | declaration | function | `getAllServers` |
| 270 | 1 | declaration | async function | `openFile` |
| 312 | 1 | declaration | async function | `changeFile` |
| 349 | 1 | declaration | async function | `saveFile` |
| 377 | 1 | declaration | async function | `closeFile` |
| 402 | 1 | declaration | function | `isFileOpen` |

### `services/lsp/manager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 1 | type/type-alias | type | `LSPServerManager` |
| 14 | 0 | type/type-alias | type | `InitializationState` |
| 25 | 0 | constant/internal value | constant | `initializationState` |
| 35 | 0 | constant/internal value | constant | `initializationGeneration` |
| 48 | 0 | declaration | export function | `_resetLspManagerForTesting` |
| 63 | 0 | declaration | export function | `getLspServerManager` |
| 76 | 0 | declaration | export function | `getInitializationStatus` |
| 100 | 0 | declaration | export function | `isLspConnected` |
| 121 | 0 | declaration | export async function | `waitForInitialization` |
| 145 | 0 | declaration | export function | `initializeLspServerManager` |
| 226 | 0 | declaration | export function | `reinitializeLspServerManager` |
| 267 | 0 | declaration | export async function | `shutdownLspServerManager` |

### `services/lsp/passiveFeedback.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | function | `mapLSPSeverity` |
| 43 | 0 | declaration | export function | `formatDiagnosticsForAttachment` |
| 105 | 0 | type/type-alias | export type | `HandlerRegistrationResult` |
| 125 | 0 | declaration | export function | `registerLSPNotificationHandlers` |

### `services/MagicDocs/magicDocs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 1 | type/type-alias | type | `Output` |
| 21 | 1 | type/type-alias | type | `REPLHookContext` |
| 33 | 0 | constant/internal value | constant | `MAGIC_DOC_HEADER_PATTERN` |
| 35 | 0 | constant/internal value | constant | `ITALICS_PATTERN` |
| 38 | 0 | type/type-alias | type | `MagicDocInfo` |
| 42 | 0 | constant/internal value | constant | `trackedMagicDocs` |
| 44 | 0 | declaration | export function | `clearTrackedMagicDocs` |
| 52 | 0 | declaration | export function | `detectMagicDocHeader` |
| 87 | 0 | declaration | export function | `registerMagicDoc` |
| 99 | 0 | declaration | function | `getMagicDocsAgent` |
| 107 | 2 | nested feature | object function property | `getSystemPrompt` |
| 114 | 0 | declaration | async function | `updateMagicDoc` |
| 172 | 1 | function-valued constant | async function constant | `canUseTool` |
| 217 | 0 | constant/internal value | constant | `updateMagicDocs` |
| 242 | 0 | declaration | export async function | `initMagicDocs` |
| 245 | 2 | nested feature | method/function body | `registerFileReadListener` |

### `services/MagicDocs/prompts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | function | `getUpdatePromptTemplate` |
| 66 | 0 | declaration | async function | `loadMagicDocsPrompt` |
| 81 | 0 | declaration | function | `substituteVariables` |
| 98 | 0 | declaration | export async function | `buildMagicDocsUpdatePrompt` |

### `services/mcp/auth.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `OAuthClientProvider` |
| 5 | 1 | type/type-alias | type | `OAuthDiscoveryState` |
| 17 | 1 | type/type-alias | type | `AuthorizationServerMetadata` |
| 18 | 1 | type/type-alias | type | `OAuthClientInformation` |
| 19 | 1 | type/type-alias | type | `OAuthClientInformationFull` |
| 20 | 1 | type/type-alias | type | `OAuthClientMetadata` |
| 23 | 1 | type/type-alias | type | `OAuthTokens` |
| 65 | 0 | constant/internal value | constant | `AUTH_REQUEST_TIMEOUT_MS` |
| 71 | 0 | type/type-alias | type | `MCPRefreshFailureReason` |
| 84 | 0 | type/type-alias | type | `MCPOAuthFlowErrorReason` |
| 94 | 0 | constant/internal value | constant | `MAX_LOCK_RETRIES` |
| 100 | 0 | constant/internal value | constant | `SENSITIVE_OAUTH_PARAMS` |
| 112 | 0 | declaration | function | `redactSensitiveUrlParams` |
| 147 | 0 | constant/internal value | constant | `NONSTANDARD_INVALID_GRANT_ALIASES` |
| 157 | 0 | declaration | export async function | `normalizeOAuthErrorBody` |
| 198 | 0 | declaration | function | `createAuthFetch` |
| 212 | 2 | function-valued constant | function constant | `abort` |
| 218 | 2 | function-valued constant | function constant | `cleanup` |
| 256 | 0 | declaration | async function | `fetchAuthServerMetadata` |
| 304 | 0 | constant/internal value | constant | `url` |
| 313 | 0 | type/class | export class | `AuthenticationCancelledError` |
| 314 | 1 | nested feature | method/function body | `constructor` |
| 325 | 0 | declaration | export function | `getServerKey` |
| 349 | 0 | declaration | export function | `hasMcpDiscoveryButNoToken` |
| 381 | 0 | declaration | async function | `revokeToken` |
| 467 | 0 | declaration | export async function | `revokeServerTokens` |
| 620 | 0 | declaration | export function | `clearServerTokensFromLocalStorage` |
| 636 | 0 | type/type-alias | type | `WWWAuthenticateParams` |
| 641 | 0 | type/type-alias | type | `XaaFailureStage` |
| 664 | 0 | declaration | async function | `performMCPXaaAuth` |
| 847 | 0 | declaration | export async function | `performMCPOAuthFlow` |
| 1009 | 2 | function-valued constant | function constant | `cleanup` |
| 1031 | 3 | function-valued constant | function constant | `resolveOnce` |
| 1036 | 3 | function-valued constant | function constant | `rejectOnce` |
| 1354 | 0 | declaration | export function | `wrapFetchWithStepUpDetection` |
| 1376 | 0 | type/class | export class | `ClaudeAuthProvider` |
| 1409 | 1 | method/accessor | get accessor | `redirectUrl` |
| 1413 | 1 | method/accessor | get accessor | `authorizationUrl` |
| 1417 | 1 | method/accessor | get accessor | `clientMetadata` |
| 1445 | 1 | method/accessor | get accessor | `clientMetadataUrl` |
| 1468 | 1 | nested feature | method/function body | `markStepUpPending` |
| 1473 | 1 | nested feature | method/function body | `state` |
| 1482 | 1 | nested feature | method/function body | `clientInformation` |
| 1540 | 1 | nested feature | method/function body | `tokens` |
| 1623 | 2 | function-valued constant | function constant | `expiresIn` |
| 1704 | 1 | nested feature | method/function body | `saveTokens` |
| 1751 | 1 | nested feature | method/function body | `xaaRefresh` |
| 1852 | 1 | nested feature | method/function body | `redirectToAuthorization` |
| 2108 | 4 | nested feature | object function property | `onCompromised` |
| 2145 | 3 | function-valued constant | function constant | `expiresIn` |
| 2183 | 1 | function-valued constant | function constant | `emitRefreshEvent` |
| 2300 | 5 | function-valued constant | function constant | `expiresIn` |
| 2362 | 0 | declaration | export async function | `readClientSecret` |
| 2378 | 2 | function-valued constant | function constant | `onData` |
| 2399 | 0 | declaration | export function | `saveMcpClientSecret` |
| 2416 | 0 | declaration | export function | `clearMcpClientConfig` |
| 2430 | 0 | declaration | export function | `getMcpClientConfig` |
| 2445 | 0 | declaration | function | `getScopeFromMetadata` |

### `services/mcp/channelAllowlist.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | type/type-alias | export type | `ChannelAllowlistEntry` |
| 28 | 0 | constant/internal value | constant | `ChannelAllowlistSchema` |
| 37 | 0 | declaration | export function | `getChannelAllowlist` |
| 51 | 0 | declaration | export function | `isChannelsEnabled` |
| 67 | 0 | declaration | export function | `isChannelAllowlisted` |

### `services/mcp/channelNotification.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 1 | type/type-alias | type | `ChannelAllowlistEntry` |
| 37 | 0 | constant/exported value | export constant | `ChannelMessageNotificationSchema` |
| 62 | 0 | constant/exported value | export constant | `CHANNEL_PERMISSION_METHOD` |
| 64 | 0 | constant/exported value | export constant | `ChannelPermissionNotificationSchema` |
| 85 | 0 | constant/exported value | export constant | `CHANNEL_PERMISSION_REQUEST_METHOD` |
| 87 | 0 | type/type-alias | export type | `ChannelPermissionRequestParams` |
| 104 | 0 | constant/internal value | constant | `SAFE_META_KEY` |
| 106 | 0 | declaration | export function | `wrapChannelMessage` |
| 127 | 0 | declaration | export function | `getEffectiveChannelAllowlist` |
| 140 | 0 | type/type-alias | export type | `ChannelGateResult` |
| 161 | 0 | declaration | export function | `findChannelEntry` |
| 191 | 0 | declaration | export function | `gateChannelServer` |

### `services/mcp/channelPermissions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | declaration | export function | `isChannelPermissionRelayEnabled` |
| 40 | 0 | type/type-alias | export type | `ChannelPermissionResponse` |
| 46 | 0 | type/type-alias | export type | `ChannelPermissionCallbacks` |
| 50 | 1 | nested feature | object function property | `handler` |
| 75 | 0 | constant/exported value | export constant | `PERMISSION_REPLY_RE` |
| 78 | 0 | constant/internal value | constant | `ID_ALPHABET` |
| 85 | 0 | constant/internal value | constant | `ID_AVOID_SUBSTRINGS` |
| 112 | 0 | declaration | function | `hashToId` |
| 140 | 0 | declaration | export function | `shortRequestId` |
| 160 | 0 | declaration | export function | `truncateForPreview` |
| 177 | 0 | declaration | export function | `filterPermissionRelayClients` |
| 209 | 0 | declaration | export function | `createChannelPermissionCallbacks` |
| 216 | 2 | nested feature | method/function body | `onResponse` |
| 228 | 2 | nested feature | method/function body | `resolve` |

### `services/mcp/claudeai.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 16 | 0 | type/type-alias | type | `ClaudeAIMcpServer` |
| 24 | 0 | type/type-alias | type | `ClaudeAIMcpServersResponse` |
| 30 | 0 | constant/internal value | constant | `FETCH_TIMEOUT_MS` |
| 31 | 0 | constant/internal value | constant | `MCP_SERVERS_BETA_HEADER` |
| 39 | 0 | function-valued constant | export function constant | `fetchClaudeAIMcpConfigsIfEligible` |
| 140 | 0 | declaration | export function | `clearClaudeAIMcpConfigsCache` |
| 154 | 0 | declaration | export function | `markClaudeAiMcpConnected` |
| 162 | 0 | declaration | export function | `hasClaudeAiMcpEverConnected` |

### `services/mcp/client.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `SSEClientTransportOptions` |
| 15 | 1 | type/type-alias | type | `StreamableHTTPClientTransportOptions` |
| 19 | 1 | type/type-alias | type | `FetchLike` |
| 20 | 1 | type/type-alias | type | `Transport` |
| 25 | 1 | type/type-alias | type | `ElicitRequestURLParams` |
| 26 | 1 | type/type-alias | type | `ElicitResult` |
| 28 | 1 | type/type-alias | type | `JSONRPCMessage` |
| 29 | 1 | type/type-alias | type | `ListPromptsResult` |
| 33 | 1 | type/type-alias | type | `ListToolsResult` |
| 36 | 1 | type/type-alias | type | `PromptMessage` |
| 37 | 1 | type/type-alias | type | `ResourceLink` |
| 49 | 1 | type/type-alias | type | `Tool` |
| 50 | 1 | type/type-alias | type | `ToolCallProgress` |
| 84 | 1 | type/type-alias | type | `MCPToolResult` |
| 104 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 108 | 1 | type/type-alias | type | `ElicitationWaitingState` |
| 117 | 0 | constant/internal value | constant | `fetchMcpSkillsForClient` |
| 152 | 0 | type/class | export class | `McpAuthError` |
| 154 | 1 | nested feature | method/function body | `constructor` |
| 165 | 0 | type/class | class | `McpSessionExpiredError` |
| 166 | 1 | nested feature | method/function body | `constructor` |
| 177 | 0 | type/class | export class | `McpToolCallError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 193 | 0 | declaration | export function | `isMcpSessionExpiredError` |
| 211 | 0 | constant/internal value | constant | `DEFAULT_MCP_TOOL_TIMEOUT_MS` |
| 218 | 0 | constant/internal value | constant | `MAX_MCP_DESCRIPTION_LENGTH` |
| 224 | 0 | declaration | function | `getMcpToolTimeoutMs` |
| 235 | 0 | constant/internal value | constant | `claudeInChromeToolRendering` |
| 241 | 0 | constant/internal value | constant | `computerUseWrapper` |
| 245 | 0 | constant/internal value | constant | `isComputerUseMCPServer` |
| 257 | 0 | constant/internal value | constant | `MCP_AUTH_CACHE_TTL_MS` |
| 259 | 0 | type/type-alias | type | `McpAuthCacheData` |
| 261 | 0 | declaration | function | `getMcpAuthCachePath` |
| 269 | 0 | constant/internal value | constant | `authCachePromise` |
| 271 | 0 | declaration | function | `getMcpAuthCache` |
| 280 | 0 | declaration | async function | `isMcpAuthCached` |
| 291 | 0 | constant/internal value | constant | `writeChain` |
| 293 | 0 | declaration | function | `setMcpAuthCacheEntry` |
| 311 | 0 | declaration | export function | `clearMcpAuthCache` |
| 323 | 0 | declaration | function | `mcpBaseUrlAnalytics` |
| 340 | 0 | declaration | function | `handleRemoteAuthFailure` |
| 372 | 0 | declaration | export function | `createClaudeAiProxyFetch` |
| 374 | 2 | function-valued constant | async function constant | `doRequest` |
| 425 | 0 | type/type-alias | type | `WsClientLike` |
| 427 | 1 | type member | interface/type method signature | `close` |
| 428 | 1 | type member | interface/type method signature | `send` |
| 436 | 0 | declaration | async function | `createNodeWsClient` |
| 449 | 0 | constant/internal value | constant | `IMAGE_MIME_TYPES` |
| 456 | 0 | declaration | function | `getConnectionTimeoutMs` |
| 463 | 0 | constant/internal value | constant | `MCP_REQUEST_TIMEOUT_MS` |
| 471 | 0 | constant/internal value | constant | `MCP_STREAMABLE_HTTP_ACCEPT` |
| 492 | 0 | declaration | export function | `wrapFetchWithTimeout` |
| 494 | 2 | function-valued constant | function constant | `method` |
| 526 | 2 | function-valued constant | function constant | `abort` |
| 532 | 2 | function-valued constant | function constant | `cleanup` |
| 552 | 0 | declaration | export function | `getMcpServerConnectionBatchSize` |
| 556 | 0 | declaration | function | `getRemoteMcpServerConnectionBatchSize` |
| 563 | 0 | declaration | function | `isLocalMcpServer` |
| 568 | 0 | constant/internal value | constant | `ALLOWED_IDE_TOOLS` |
| 569 | 0 | declaration | function | `isIncludedMcpTool` |
| 581 | 0 | declaration | export function | `getServerCacheKey` |
| 595 | 0 | function-valued constant | export function constant | `connectToServer` |
| 649 | 4 | nested feature | object function property | `fetch` |
| 687 | 5 | nested feature | object function property | `fetch` |
| 802 | 0 | constant/internal value | constant | `authProvider` |
| 805 | 0 | constant/internal value | constant | `combinedHeaders` |
| 812 | 0 | constant/internal value | constant | `hasOAuthTokens` |
| 815 | 0 | constant/internal value | constant | `proxyOptions` |
| 821 | 0 | constant/internal value | constant | `transportOptions` |
| 843 | 0 | constant/internal value | constant | `headersForLogging` |
| 874 | 0 | constant/internal value | constant | `tokens` |
| 879 | 0 | constant/internal value | constant | `oauthConfig` |
| 880 | 0 | constant/internal value | constant | `proxyUrl` |
| 885 | 0 | constant/internal value | constant | `fetchWithAuth` |
| 887 | 0 | constant/internal value | constant | `proxyOptions` |
| 888 | 0 | constant/internal value | constant | `transportOptions` |
| 966 | 0 | constant/internal value | constant | `stderrHandler` |
| 967 | 0 | constant/internal value | constant | `stderrOutput` |
| 985 | 0 | constant/internal value | constant | `client` |
| 1048 | 0 | constant/internal value | constant | `connectPromise` |
| 1049 | 0 | constant/internal value | constant | `timeoutPromise` |
| 1109 | 0 | constant/internal value | constant | `errorObj` |
| 1135 | 1 | function-valued constant | function constant | `errorCode` |
| 1157 | 0 | constant/internal value | constant | `capabilities` |
| 1158 | 0 | constant/internal value | constant | `serverVersion` |
| 1159 | 0 | constant/internal value | constant | `rawInstructions` |
| 1160 | 0 | constant/internal value | constant | `instructions` |
| 1217 | 0 | constant/internal value | constant | `connectionStartTime` |
| 1218 | 0 | constant/internal value | constant | `hasErrorOccurred` |
| 1221 | 0 | constant/internal value | constant | `originalOnerror` |
| 1222 | 0 | constant/internal value | constant | `originalOnclose` |
| 1227 | 0 | constant/internal value | constant | `consecutiveConnectionErrors` |
| 1228 | 0 | constant/internal value | constant | `MAX_ERRORS_BEFORE_RECONNECT` |
| 1232 | 0 | constant/internal value | constant | `hasTriggeredClose` |
| 1240 | 0 | function-valued constant | function constant | `closeTransportAndRejectPending` |
| 1249 | 0 | function-valued constant | function constant | `isTerminalConnectionError` |
| 1404 | 0 | function-valued constant | async function constant | `cleanup` |
| 1574 | 0 | constant/internal value | constant | `cleanupUnregister` |
| 1577 | 0 | function-valued constant | async function constant | `wrappedCleanup` |
| 1582 | 0 | constant/internal value | constant | `connectionDurationMs` |
| 1606 | 0 | constant/internal value | constant | `connectionDurationMs` |
| 1648 | 0 | declaration | export async function | `clearServerCache` |
| 1688 | 0 | declaration | export async function | `ensureConnectedClient` |
| 1710 | 0 | declaration | export function | `areMcpConfigsEqual` |
| 1726 | 0 | constant/internal value | constant | `MCP_FETCH_CACHE_SIZE` |
| 1733 | 0 | declaration | export function | `mcpToolInputToAutoClassifierInput` |
| 1743 | 0 | constant/exported value | export constant | `fetchToolsForClient` |
| 1752 | 2 | function-valued constant | function constant | `result` |
| 1786 | 4 | nested feature | method/function body | `description` |
| 1789 | 4 | nested feature | method/function body | `prompt` |
| 1795 | 4 | nested feature | method/function body | `isConcurrencySafe` |
| 1798 | 4 | nested feature | method/function body | `isReadOnly` |
| 1801 | 4 | nested feature | method/function body | `toAutoClassifierInput` |
| 1804 | 4 | nested feature | method/function body | `isDestructive` |
| 1807 | 4 | nested feature | method/function body | `isOpenWorld` |
| 1810 | 4 | nested feature | method/function body | `isSearchOrReadCommand` |
| 1814 | 4 | nested feature | method/function body | `checkPermissions` |
| 1972 | 4 | nested feature | method/function body | `userFacingName` |
| 2000 | 0 | constant/exported value | export constant | `fetchResourcesForClient` |
| 2033 | 0 | constant/exported value | export constant | `fetchCommandsForClient` |
| 2043 | 2 | function-valued constant | function constant | `result` |
| 2062 | 4 | nested feature | object function property | `isEnabled` |
| 2066 | 4 | nested feature | method/function body | `userFacingName` |
| 2073 | 4 | nested feature | method/function body | `getPromptForCommand` |
| 2116 | 0 | declaration | export async function | `callIdeRpc` |
| 2137 | 0 | declaration | export async function | `reconnectMcpServerImpl` |
| 2218 | 0 | declaration | async function | `processBatched` |
| 2226 | 0 | declaration | export async function | `getMcpToolsCommandsAndResources` |
| 2282 | 1 | function-valued constant | async function constant | `processServer` |
| 2408 | 0 | declaration | export function | `prefetchAllMcpResources` |
| 2478 | 0 | declaration | export async function | `transformResultContent` |
| 2598 | 0 | declaration | async function | `persistBlobToTextBlock` |
| 2632 | 0 | type/type-alias | export type | `MCPResultType` |
| 2634 | 0 | type/type-alias | export type | `TransformedMCPResult` |
| 2644 | 0 | declaration | export function | `inferCompactSchema` |
| 2662 | 0 | declaration | export async function | `transformMCPResult` |
| 2687 | 3 | function-valued constant | function constant | `transformedContent` |
| 2713 | 0 | declaration | function | `contentContainsImages` |
| 2720 | 0 | declaration | export async function | `processMCPResult` |
| 2806 | 0 | type/type-alias | type | `MCPToolCallResult` |
| 2813 | 0 | declaration | export async function | `callMCPToolWithUrlElicitationRetry` |
| 2831 | 1 | nested feature | object function property | `setAppState` |
| 2955 | 6 | function-valued constant | function constant | `onAbort` |
| 2975 | 9 | nested feature | object function property | `respond` |
| 2984 | 9 | nested feature | object function property | `onWaitingDismiss` |
| 3029 | 0 | declaration | async function | `callMCPTool` |
| 3247 | 0 | declaration | function | `extractToolUseId` |
| 3262 | 0 | declaration | export async function | `setupSdkMcpClients` |
| 3307 | 4 | nested feature | object function property | `cleanup` |

### `services/mcp/config.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 1 | type/type-alias | type | `SettingsJson` |
| 40 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 46 | 1 | type/type-alias | type | `ConfigScope` |
| 47 | 1 | type/type-alias | type | `McpHTTPServerConfig` |
| 48 | 1 | type/type-alias | type | `McpJsonConfig` |
| 50 | 1 | type/type-alias | type | `McpServerConfig` |
| 52 | 1 | type/type-alias | type | `McpSSEServerConfig` |
| 53 | 1 | type/type-alias | type | `McpStdioServerConfig` |
| 54 | 1 | type/type-alias | type | `McpWebSocketServerConfig` |
| 55 | 1 | type/type-alias | type | `ScopedMcpServerConfig` |
| 62 | 0 | declaration | export function | `getEnterpriseMcpFilePath` |
| 69 | 0 | declaration | function | `addScopeToServers` |
| 88 | 0 | declaration | async function | `writeMcpjsonFile` |
| 137 | 0 | declaration | function | `getServerCommandArray` |
| 149 | 0 | declaration | function | `commandArraysMatch` |
| 160 | 0 | declaration | function | `getServerUrl` |
| 171 | 0 | constant/internal value | constant | `CCR_PROXY_PATH_MARKERS` |
| 182 | 0 | declaration | export function | `unwrapCcrProxyUrl` |
| 202 | 0 | declaration | export function | `getMcpServerSignature` |
| 223 | 0 | declaration | export function | `dedupPluginMcpServers` |
| 281 | 0 | declaration | export function | `dedupClaudeAiMcpServers` |
| 320 | 0 | declaration | function | `urlPatternToRegex` |
| 331 | 0 | declaration | function | `urlMatchesPattern` |
| 341 | 0 | declaration | function | `getMcpAllowlistSettings` |
| 353 | 0 | declaration | function | `getMcpDenylistSettings` |
| 364 | 0 | declaration | function | `isMcpServerDenied` |
| 417 | 0 | declaration | function | `isMcpServerAllowedByPolicy` |
| 536 | 0 | declaration | export function | `filterMcpServersByPolicy` |
| 556 | 0 | declaration | function | `expandEnvVars` |
| 562 | 1 | declaration | function | `expandString` |
| 625 | 0 | declaration | export async function | `addMcpConfig` |
| 769 | 0 | declaration | export async function | `removeMcpConfig` |
| 843 | 0 | declaration | export function | `getProjectMcpConfigsFromCwd` |
| 888 | 0 | declaration | export function | `getMcpConfigsByScope` |
| 1033 | 0 | declaration | export function | `getMcpConfigByName` |
| 1071 | 0 | declaration | export async function | `getClaudeCodeMcpConfigs` |
| 1258 | 0 | declaration | export async function | `getAllMcpConfigs` |
| 1297 | 0 | declaration | export function | `parseMcpConfig` |
| 1384 | 0 | declaration | export function | `parseMcpConfigFromFilePath` |
| 1470 | 0 | function-valued constant | export function constant | `doesEnterpriseMcpConfigExist` |
| 1485 | 0 | declaration | export function | `shouldAllowManagedMcpServersOnly` |
| 1494 | 0 | declaration | export function | `areMcpConfigsAllowedWithEnterpriseMcpConfig` |
| 1512 | 0 | constant/internal value | constant | `DEFAULT_DISABLED_BUILTIN` |
| 1519 | 0 | declaration | function | `isDefaultDisabledBuiltin` |
| 1528 | 0 | declaration | export function | `isMcpServerDisabled` |
| 1538 | 0 | declaration | function | `toggleMembership` |
| 1553 | 0 | declaration | export function | `setMcpServerEnabled` |

### `services/mcp/elicitationHandler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `ElicitRequestParams` |
| 6 | 1 | type/type-alias | type | `ElicitResult` |
| 17 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 22 | 0 | type/type-alias | export type | `ElicitationWaitingState` |
| 29 | 0 | type/type-alias | export type | `ElicitationRequestEvent` |
| 40 | 1 | nested feature | object function property | `respond` |
| 49 | 0 | declaration | function | `getElicitationMode` |
| 54 | 0 | declaration | function | `findElicitationInQueue` |
| 68 | 0 | declaration | export function | `registerElicitationHandler` |
| 115 | 5 | function-valued constant | function constant | `onAbort` |
| 138 | 8 | nested feature | object function property | `respond` |
| 214 | 0 | declaration | export async function | `runElicitationHooks` |
| 264 | 0 | declaration | export async function | `runElicitationResultHooks` |

### `services/mcp/envExpansion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `expandEnvVarsInString` |

### `services/mcp/headersHelper.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | declaration | function | `isMcpServerFromProjectOrLocalSettings` |
| 32 | 0 | declaration | export async function | `getMcpHeadersFromHelper` |
| 125 | 0 | declaration | export async function | `getMcpServerHeaders` |

### `services/mcp/InProcessTransport.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/class | class | `InProcessTransport` |
| 20 | 1 | nested feature | method/function body | `_setPeer` |
| 24 | 1 | nested feature | method/function body | `start` |
| 26 | 1 | nested feature | method/function body | `send` |
| 32 | 2 | nested feature | method/function body | `queueMicrotask` |
| 37 | 1 | nested feature | method/function body | `close` |
| 57 | 0 | declaration | export function | `createLinkedTransportPair` |

### `services/mcp/MCPConnectionManager.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/interface | interface | `MCPConnectionContextValue` |
| 8 | 1 | nested feature | object function property | `reconnectMcpServer` |
| 14 | 1 | nested feature | object function property | `toggleMcpServer` |
| 16 | 0 | constant/internal value | constant | `MCPConnectionContext` |
| 17 | 0 | declaration | export function | `useMcpReconnect` |
| 24 | 0 | declaration | export function | `useMcpToggleEnabled` |
| 31 | 0 | type/interface | interface | `MCPConnectionManagerProps` |
| 38 | 0 | declaration | export function | `MCPConnectionManager` |

### `services/mcp/mcpStringUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `mcpInfoFromString` |
| 39 | 0 | declaration | export function | `getMcpPrefix` |
| 50 | 0 | declaration | export function | `buildMcpToolName` |
| 60 | 0 | declaration | export function | `getToolNameForPermissionCheck` |
| 75 | 0 | declaration | export function | `getMcpDisplayName` |
| 88 | 0 | declaration | export function | `extractMcpToolDisplayName` |

### `services/mcp/normalization.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `CLAUDEAI_SERVER_PREFIX` |
| 17 | 0 | declaration | export function | `normalizeNameForMCP` |

### `services/mcp/oauthPort.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `REDIRECT_PORT_RANGE` |
| 13 | 0 | constant/internal value | constant | `REDIRECT_PORT_FALLBACK` |
| 21 | 0 | declaration | export function | `buildRedirectUri` |
| 27 | 0 | declaration | function | `getMcpOAuthCallbackPort` |
| 36 | 0 | declaration | export async function | `findAvailablePort` |

### `services/mcp/officialRegistry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | type | `RegistryServer` |
| 11 | 0 | type/type-alias | type | `RegistryResponse` |
| 17 | 0 | constant/internal value | constant | `officialUrls` |
| 19 | 0 | declaration | function | `normalizeUrl` |
| 33 | 0 | declaration | export async function | `prefetchOfficialMcpUrls` |
| 66 | 0 | declaration | export function | `isOfficialMcpUrl` |
| 70 | 0 | declaration | export function | `resetOfficialMcpUrlsForTesting` |

### `services/mcp/SdkControlTransport.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 45 | 0 | type/type-alias | export type | `SendMcpMessageCallback` |
| 60 | 0 | type/class | export class | `SdkControlClientTransport` |
| 72 | 1 | nested feature | method/function body | `start` |
| 74 | 1 | nested feature | method/function body | `send` |
| 88 | 1 | nested feature | method/function body | `close` |
| 109 | 0 | type/class | export class | `SdkControlServerTransport` |
| 112 | 1 | nested feature | method/function body | `constructor` |
| 118 | 1 | nested feature | method/function body | `start` |
| 120 | 1 | nested feature | method/function body | `send` |
| 129 | 1 | nested feature | method/function body | `close` |

### `services/mcp/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/exported value | export constant | `ConfigScopeSchema` |
| 21 | 0 | type/type-alias | export type | `ConfigScope` |
| 23 | 0 | constant/exported value | export constant | `TransportSchema` |
| 26 | 0 | type/type-alias | export type | `Transport` |
| 28 | 0 | constant/exported value | export constant | `McpStdioServerConfigSchema` |
| 41 | 0 | constant/internal value | constant | `McpXaaConfigSchema` |
| 43 | 0 | constant/internal value | constant | `McpOAuthConfigSchema` |
| 58 | 0 | constant/exported value | export constant | `McpSSEServerConfigSchema` |
| 69 | 0 | constant/exported value | export constant | `McpSSEIDEServerConfigSchema` |
| 79 | 0 | constant/exported value | export constant | `McpWebSocketIDEServerConfigSchema` |
| 89 | 0 | constant/exported value | export constant | `McpHTTPServerConfigSchema` |
| 99 | 0 | constant/exported value | export constant | `McpWebSocketServerConfigSchema` |
| 108 | 0 | constant/exported value | export constant | `McpSdkServerConfigSchema` |
| 116 | 0 | constant/exported value | export constant | `McpClaudeAIProxyServerConfigSchema` |
| 124 | 0 | constant/exported value | export constant | `McpServerConfigSchema` |
| 137 | 0 | type/type-alias | export type | `McpStdioServerConfig` |
| 140 | 0 | type/type-alias | export type | `McpSSEServerConfig` |
| 143 | 0 | type/type-alias | export type | `McpSSEIDEServerConfig` |
| 146 | 0 | type/type-alias | export type | `McpWebSocketIDEServerConfig` |
| 149 | 0 | type/type-alias | export type | `McpHTTPServerConfig` |
| 152 | 0 | type/type-alias | export type | `McpWebSocketServerConfig` |
| 155 | 0 | type/type-alias | export type | `McpSdkServerConfig` |
| 158 | 0 | type/type-alias | export type | `McpClaudeAIProxyServerConfig` |
| 161 | 0 | type/type-alias | export type | `McpServerConfig` |
| 163 | 0 | type/type-alias | export type | `ScopedMcpServerConfig` |
| 171 | 0 | constant/exported value | export constant | `McpJsonConfigSchema` |
| 177 | 0 | type/type-alias | export type | `McpJsonConfig` |
| 180 | 0 | type/type-alias | export type | `ConnectedMCPServer` |
| 191 | 1 | nested feature | object function property | `cleanup` |
| 194 | 0 | type/type-alias | export type | `FailedMCPServer` |
| 201 | 0 | type/type-alias | export type | `NeedsAuthMCPServer` |
| 207 | 0 | type/type-alias | export type | `PendingMCPServer` |
| 215 | 0 | type/type-alias | export type | `DisabledMCPServer` |
| 221 | 0 | type/type-alias | export type | `MCPServerConnection` |
| 229 | 0 | type/type-alias | export type | `ServerResource` |
| 232 | 0 | type/interface | export interface | `SerializedTool` |
| 246 | 0 | type/interface | export interface | `SerializedClient` |
| 252 | 0 | type/interface | export interface | `MCPCliState` |

### `services/mcp/useManageMCPConnections.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | constant/internal value | constant | `fetchMcpSkillsForClient` |
| 27 | 0 | constant/internal value | constant | `clearSkillIndexCache` |
| 41 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 75 | 1 | type/type-alias | type | `ChannelPermissionCallbacks` |
| 88 | 0 | constant/internal value | constant | `MAX_RECONNECT_ATTEMPTS` |
| 89 | 0 | constant/internal value | constant | `INITIAL_BACKOFF_MS` |
| 90 | 0 | constant/internal value | constant | `MAX_BACKOFF_MS` |
| 95 | 0 | declaration | function | `getErrorKey` |
| 103 | 0 | declaration | function | `addErrorsToAppState` |
| 143 | 0 | declaration | export function | `useManageMCPConnections` |
| 179 | 1 | nested feature | method/function body | `useEffect` |
| 208 | 1 | type/type-alias | type | `PendingUpdate` |
| 336 | 5 | nested feature | method/function body | `clearServerCache` |
| 371 | 6 | function-valued constant | async function constant | `reconnectWithBackoff` |
| 772 | 1 | nested feature | method/function body | `useEffect` |
| 773 | 2 | declaration | async function | `initializeServersAsPending` |
| 858 | 1 | nested feature | method/function body | `useEffect` |
| 861 | 2 | declaration | async function | `loadAndConnectMcpConfigs` |
| 1027 | 1 | nested feature | method/function body | `useEffect` |
| 1131 | 0 | declaration | function | `getTransportDisplayName` |

### `services/mcp/utils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 1 | type/type-alias | type | `ConfigScope` |
| 22 | 1 | type/type-alias | type | `MCPServerConnection` |
| 23 | 1 | type/type-alias | type | `McpHTTPServerConfig` |
| 24 | 1 | type/type-alias | type | `McpServerConfig` |
| 25 | 1 | type/type-alias | type | `McpSSEServerConfig` |
| 26 | 1 | type/type-alias | type | `McpStdioServerConfig` |
| 27 | 1 | type/type-alias | type | `McpWebSocketServerConfig` |
| 28 | 1 | type/type-alias | type | `ScopedMcpServerConfig` |
| 29 | 1 | type/type-alias | type | `ServerResource` |
| 39 | 0 | declaration | export function | `filterToolsByServer` |
| 52 | 0 | declaration | export function | `commandBelongsToServer` |
| 70 | 0 | declaration | export function | `filterCommandsByServer` |
| 85 | 0 | declaration | export function | `filterMcpPromptsByServer` |
| 102 | 0 | declaration | export function | `filterResourcesByServer` |
| 115 | 0 | declaration | export function | `excludeToolsByServer` |
| 129 | 0 | declaration | export function | `excludeCommandsByServer` |
| 142 | 0 | declaration | export function | `excludeResourcesByServer` |
| 157 | 0 | declaration | export function | `hashMcpConfig` |
| 185 | 0 | declaration | export function | `excludeStalePluginClients` |
| 232 | 0 | declaration | export function | `isToolFromMcpServer` |
| 245 | 0 | declaration | export function | `isMcpTool` |
| 254 | 0 | declaration | export function | `isMcpCommand` |
| 263 | 0 | declaration | export function | `describeMcpConfigFilePath` |
| 282 | 0 | declaration | export function | `getScopeLabel` |
| 301 | 0 | declaration | export function | `ensureConfigScope` |
| 313 | 0 | declaration | export function | `ensureTransport` |
| 325 | 0 | declaration | export function | `parseHeaders` |
| 351 | 0 | declaration | export function | `getProjectMcpServerStatus` |
| 413 | 0 | declaration | export function | `getMcpServerScopeFromToolName` |
| 439 | 0 | declaration | function | `isStdioConfig` |
| 445 | 0 | declaration | function | `isSSEConfig` |
| 449 | 0 | declaration | function | `isHTTPConfig` |
| 453 | 0 | declaration | function | `isWebSocketConfig` |
| 466 | 0 | declaration | export function | `extractAgentMcpServers` |
| 561 | 0 | declaration | export function | `getLoggingSafeMcpBaseUrl` |

### `services/mcp/vscodeSdkMcp.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | type | `AutoModeEnabledState` |
| 14 | 0 | declaration | function | `readAutoModeEnabledState` |
| 22 | 0 | constant/exported value | export constant | `LogEventNotificationSchema` |
| 33 | 0 | constant/internal value | constant | `vscodeMcpClient` |
| 39 | 0 | declaration | export function | `notifyVscodeFileUpdated` |
| 64 | 0 | declaration | export function | `setupVscodeSdkMcp` |

### `services/mcp/xaa.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | constant/internal value | constant | `XAA_REQUEST_TIMEOUT_MS` |
| 31 | 0 | constant/internal value | constant | `TOKEN_EXCHANGE_GRANT` |
| 32 | 0 | constant/internal value | constant | `JWT_BEARER_GRANT` |
| 33 | 0 | constant/internal value | constant | `ID_JAG_TOKEN_TYPE` |
| 34 | 0 | constant/internal value | constant | `ID_TOKEN_TYPE` |
| 42 | 0 | declaration | function | `makeXaaFetch` |
| 54 | 0 | constant/internal value | constant | `defaultFetch` |
| 61 | 0 | declaration | function | `normalizeUrl` |
| 77 | 0 | type/class | export class | `XaaTokenExchangeError` |
| 79 | 1 | nested feature | method/function body | `constructor` |
| 91 | 0 | constant/internal value | constant | `SENSITIVE_TOKEN_RE` |
| 94 | 0 | declaration | function | `redactTokens` |
| 101 | 0 | constant/internal value | constant | `TokenExchangeResponseSchema` |
| 112 | 0 | constant/internal value | constant | `JwtBearerResponseSchema` |
| 126 | 0 | type/type-alias | export type | `ProtectedResourceMetadata` |
| 135 | 0 | declaration | export async function | `discoverProtectedResource` |
| 167 | 0 | type/type-alias | export type | `AuthorizationServerMetadata` |
| 178 | 0 | declaration | export async function | `discoverAuthorizationServer` |
| 214 | 0 | type/type-alias | export type | `JwtAuthGrantResult` |
| 233 | 0 | declaration | export async function | `requestJwtAuthorizationGrant` |
| 312 | 0 | type/type-alias | export type | `XaaTokenResult` |
| 320 | 0 | type/type-alias | export type | `XaaResult` |
| 337 | 0 | declaration | export async function | `exchangeJwtAuthGrant` |
| 402 | 0 | type/type-alias | export type | `XaaConfig` |
| 426 | 0 | declaration | export async function | `performCrossAppAccess` |

### `services/mcp/xaaIdpLogin.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `OAuthClientInformation` |
| 15 | 1 | type/type-alias | type | `OpenIdProviderDiscoveryMetadata` |
| 32 | 0 | declaration | export function | `isXaaEnabled` |
| 36 | 0 | type/type-alias | export type | `XaaIdpSettings` |
| 47 | 0 | declaration | export function | `getXaaIdpSettings` |
| 51 | 0 | constant/internal value | constant | `IDP_LOGIN_TIMEOUT_MS` |
| 52 | 0 | constant/internal value | constant | `IDP_REQUEST_TIMEOUT_MS` |
| 53 | 0 | constant/internal value | constant | `ID_TOKEN_EXPIRY_BUFFER_S` |
| 55 | 0 | type/type-alias | export type | `IdpLoginOptions` |
| 84 | 0 | declaration | export function | `issuerKey` |
| 99 | 0 | declaration | export function | `getCachedIdpIdToken` |
| 109 | 0 | declaration | function | `saveIdpIdToken` |
| 133 | 0 | declaration | export function | `saveIdpIdTokenFromJwt` |
| 143 | 0 | declaration | export function | `clearIdpIdToken` |
| 159 | 0 | declaration | export function | `saveIdpClientSecret` |
| 177 | 0 | declaration | export function | `getIdpClientSecret` |
| 187 | 0 | declaration | export function | `clearIdpClientSecret` |
| 202 | 0 | declaration | export async function | `discoverOidc` |
| 252 | 0 | declaration | function | `jwtExp` |
| 272 | 0 | declaration | function | `waitForCallback` |
| 281 | 1 | function-valued constant | function constant | `cleanup` |
| 298 | 2 | function-valued constant | function constant | `resolveOnce` |
| 304 | 2 | function-valued constant | function constant | `rejectOnce` |
| 401 | 0 | declaration | export async function | `acquireIdpIdToken` |
| 459 | 2 | nested feature | object function property | `fetchFn` |

### `services/mcpServerApproval.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export async function | `handleMcpjsonServerApprovals` |
| 24 | 2 | function-valued constant | function constant | `done` |

### `services/mockRateLimits.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | type | `MockHeaders` |
| 43 | 0 | type/type-alias | export type | `MockHeaderKey` |
| 60 | 0 | type/type-alias | export type | `MockScenario` |
| 82 | 0 | constant/internal value | constant | `mockHeaders` |
| 83 | 0 | constant/internal value | constant | `mockEnabled` |
| 84 | 0 | constant/internal value | constant | `mockHeaderless429Message` |
| 85 | 0 | constant/internal value | constant | `mockSubscriptionType` |
| 86 | 0 | constant/internal value | constant | `mockFastModeRateLimitDurationMs` |
| 87 | 0 | constant/internal value | constant | `mockFastModeRateLimitExpiresAt` |
| 89 | 0 | constant/internal value | constant | `DEFAULT_MOCK_SUBSCRIPTION` |
| 92 | 0 | type/type-alias | type | `ExceededLimit` |
| 97 | 0 | constant/internal value | constant | `exceededLimits` |
| 100 | 0 | declaration | export function | `setMockHeader` |
| 111 | 1 | function-valued constant | function constant | `fullKey` |
| 186 | 0 | declaration | function | `updateRetryAfter` |
| 210 | 0 | declaration | function | `updateRepresentativeClaim` |
| 249 | 0 | declaration | export function | `addExceededLimit` |
| 276 | 0 | declaration | export function | `setMockEarlyWarning` |
| 312 | 0 | declaration | export function | `clearMockEarlyWarning` |
| 321 | 0 | declaration | export function | `setMockRateLimitScenario` |
| 602 | 0 | declaration | export function | `getMockHeaderless429Message` |
| 616 | 0 | declaration | export function | `getMockHeaders` |
| 627 | 0 | declaration | export function | `getMockStatus` |
| 678 | 0 | declaration | export function | `clearMockHeaders` |
| 689 | 0 | declaration | export function | `applyMockHeaders` |
| 713 | 0 | declaration | export function | `shouldProcessMockLimits` |
| 720 | 0 | declaration | export function | `getCurrentMockScenario` |
| 758 | 0 | declaration | export function | `getScenarioDescription` |
| 806 | 0 | declaration | export function | `setMockSubscriptionType` |
| 816 | 0 | declaration | export function | `getMockSubscriptionType` |
| 825 | 0 | declaration | export function | `shouldUseMockSubscription` |
| 834 | 0 | declaration | export function | `setMockBillingAccess` |
| 843 | 0 | declaration | export function | `isMockFastModeRateLimitScenario` |
| 847 | 0 | declaration | export function | `checkMockFastModeRateLimit` |

### `services/notifier.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 12 | 0 | type/type-alias | export type | `NotificationOptions` |
| 18 | 0 | declaration | export async function | `sendNotification` |
| 38 | 0 | constant/internal value | constant | `DEFAULT_TITLE` |
| 40 | 0 | declaration | async function | `sendToChannel` |
| 77 | 0 | declaration | async function | `sendAuto` |
| 106 | 0 | declaration | function | `generateKittyId` |
| 110 | 0 | declaration | async function | `isAppleTerminalBellDisabled` |

### `services/oauth/auth-code-listener.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/class | export class | `AuthCodeListener` |
| 27 | 1 | nested feature | method/function body | `constructor` |
| 37 | 1 | nested feature | method/function body | `start` |
| 54 | 1 | nested feature | method/function body | `getPort` |
| 58 | 1 | nested feature | method/function body | `hasPendingResponse` |
| 64 | 1 | nested feature | object function property | `onReady` |
| 111 | 1 | nested feature | method/function body | `handleErrorRedirect` |
| 125 | 1 | nested feature | method/function body | `startLocalListener` |
| 134 | 1 | nested feature | method/function body | `handleRedirect` |
| 177 | 1 | nested feature | method/function body | `handleError` |
| 183 | 1 | nested feature | method/function body | `resolve` |
| 191 | 1 | nested feature | method/function body | `reject` |
| 199 | 1 | nested feature | method/function body | `close` |

### `services/oauth/client.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 38 | 0 | declaration | export function | `shouldUseClaudeAIAuth` |
| 42 | 0 | declaration | export function | `parseScopes` |
| 46 | 0 | declaration | export function | `buildAuthUrl` |
| 107 | 0 | declaration | export async function | `exchangeCodeForTokens` |
| 146 | 0 | declaration | export async function | `refreshOAuthToken` |
| 276 | 0 | declaration | export async function | `fetchAndStoreUserRoles` |
| 311 | 0 | declaration | export async function | `createAndStoreApiKey` |
| 344 | 0 | declaration | export function | `isOAuthTokenExpired` |
| 355 | 0 | declaration | export async function | `fetchProfileInfo` |
| 426 | 0 | declaration | export async function | `getOrganizationUUID` |
| 451 | 0 | declaration | export async function | `populateOAuthAccountInfoIfNeeded` |
| 517 | 0 | declaration | export function | `storeOAuthAccountInfo` |

### `services/oauth/crypto.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | function | `base64URLEncode` |
| 11 | 0 | declaration | export function | `generateCodeVerifier` |
| 15 | 0 | declaration | export function | `generateCodeChallenge` |
| 21 | 0 | declaration | export function | `generateState` |

### `services/oauth/getOauthProfile.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export async function | `getOauthProfileFromApiKey` |
| 37 | 0 | declaration | export async function | `getOauthProfileFromOauthToken` |

### `services/oauth/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | type/class | export class | `OAuthService` |
| 28 | 1 | nested feature | method/function body | `constructor` |
| 33 | 1 | nested feature | object function property | `authURLHandler` |
| 136 | 1 | nested feature | object function property | `onReady` |
| 194 | 1 | nested feature | method/function body | `cleanup` |

### `services/plugins/pluginCliCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 23 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 30 | 1 | type/type-alias | type | `InstallableScope` |
| 38 | 0 | re-export | re-export | `VALID_INSTALLABLE_SCOPES` |
| 40 | 0 | type/type-alias | type | `PluginCliCommand` |
| 53 | 0 | declaration | function | `handlePluginCommandError` |
| 103 | 0 | declaration | export async function | `installPlugin` |
| 153 | 0 | declaration | export async function | `uninstallPlugin` |
| 195 | 0 | declaration | export async function | `enablePlugin` |
| 236 | 0 | declaration | export async function | `disablePlugin` |
| 275 | 0 | declaration | export async function | `disableAllPlugins` |
| 300 | 0 | declaration | export async function | `updatePluginCli` |

### `services/plugins/PluginInstallationManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | type/type-alias | type | `SetAppState` |
| 30 | 0 | declaration | function | `updateMarketplaceStatus` |
| 60 | 0 | declaration | export async function | `performBackgroundPluginInstallations` |
| 102 | 3 | nested feature | object function property | `onProgress` |

### `services/plugins/pluginOperations.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 72 | 0 | constant/exported value | export constant | `VALID_INSTALLABLE_SCOPES` |
| 75 | 0 | type/type-alias | export type | `InstallableScope` |
| 78 | 0 | constant/exported value | export constant | `VALID_UPDATE_SCOPES` |
| 90 | 0 | declaration | export function | `assertInstallableScope` |
| 104 | 0 | declaration | export function | `isInstallableScope` |
| 114 | 0 | declaration | export function | `getProjectPathForScope` |
| 128 | 0 | declaration | export function | `isPluginEnabledAtProjectScope` |
| 141 | 0 | type/type-alias | export type | `PluginOperationResult` |
| 154 | 0 | type/type-alias | export type | `PluginUpdateResult` |
| 180 | 0 | declaration | function | `findPluginInSettings` |
| 206 | 0 | declaration | function | `findPluginByIdentifier` |
| 230 | 0 | declaration | function | `resolveDelistedPluginId` |
| 258 | 0 | declaration | export function | `getPluginInstallationFromV2` |
| 321 | 0 | declaration | export async function | `installPluginOp` |
| 427 | 0 | declaration | export async function | `uninstallPluginOp` |
| 573 | 0 | declaration | export async function | `setPluginEnabledOp` |
| 756 | 0 | declaration | export async function | `enablePluginOp` |
| 770 | 0 | declaration | export async function | `disablePluginOp` |
| 782 | 0 | declaration | export async function | `disableAllPluginsOp` |
| 829 | 0 | declaration | export async function | `updatePluginOp` |
| 896 | 0 | declaration | async function | `performPluginUpdate` |

### `services/policyLimits/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 45 | 1 | type/type-alias | type | `PolicyLimitsFetchResult` |
| 46 | 1 | type/type-alias | type | `PolicyLimitsResponse` |
| 50 | 0 | declaration | function | `isNodeError` |
| 55 | 0 | constant/internal value | constant | `CACHE_FILENAME` |
| 56 | 0 | constant/internal value | constant | `FETCH_TIMEOUT_MS` |
| 57 | 0 | constant/internal value | constant | `DEFAULT_MAX_RETRIES` |
| 58 | 0 | constant/internal value | constant | `POLLING_INTERVAL_MS` |
| 61 | 0 | constant/internal value | constant | `pollingIntervalId` |
| 62 | 0 | constant/internal value | constant | `cleanupRegistered` |
| 65 | 0 | constant/internal value | constant | `loadingCompletePromise` |
| 66 | 0 | constant/internal value | constant | `loadingCompleteResolve` |
| 69 | 0 | constant/internal value | constant | `LOADING_PROMISE_TIMEOUT_MS` |
| 72 | 0 | constant/internal value | constant | `sessionCache` |
| 79 | 0 | declaration | export function | `_resetPolicyLimitsForTesting` |
| 94 | 0 | declaration | export function | `initializePolicyLimitsLoadingPromise` |
| 103 | 3 | nested feature | method/function body | `setTimeout` |
| 119 | 0 | declaration | function | `getCachePath` |
| 126 | 0 | declaration | function | `getPolicyLimitsEndpoint` |
| 133 | 0 | declaration | function | `sortKeysDeep` |
| 152 | 0 | declaration | function | `computeChecksum` |
| 167 | 0 | declaration | export function | `isPolicyLimitsEligible` |
| 217 | 0 | declaration | export async function | `waitForPolicyLimitsToLoad` |
| 227 | 0 | declaration | function | `getAuthHeaders` |
| 267 | 0 | declaration | async function | `fetchWithRetry` |
| 300 | 0 | declaration | async function | `fetchPolicyLimits` |
| 328 | 3 | nested feature | object function property | `validateStatus` |
| 392 | 0 | declaration | function | `loadCachedRestrictions` |
| 410 | 0 | declaration | async function | `saveCachedRestrictions` |
| 432 | 0 | declaration | async function | `fetchAndLoadPolicyLimits` |
| 502 | 0 | constant/internal value | constant | `ESSENTIAL_TRAFFIC_DENY_ON_MISS` |
| 510 | 0 | declaration | export function | `isPolicyAllowed` |
| 531 | 0 | declaration | function | `getRestrictionsFromCache` |
| 556 | 0 | declaration | export async function | `loadPolicyLimits` |
| 581 | 0 | declaration | export async function | `refreshPolicyLimits` |
| 595 | 0 | declaration | export async function | `clearPolicyLimitsCache` |
| 613 | 0 | declaration | async function | `pollPolicyLimits` |
| 635 | 0 | declaration | export function | `startBackgroundPolling` |
| 658 | 0 | declaration | export function | `stopBackgroundPolling` |

### `services/policyLimits/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/exported value | export constant | `PolicyLimitsResponseSchema` |
| 14 | 0 | type/type-alias | export type | `PolicyLimitsResponse` |
| 21 | 0 | type/type-alias | export type | `PolicyLimitsFetchResult` |

### `services/preventSleep.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/internal value | constant | `CAFFEINATE_TIMEOUT_SECONDS` |
| 25 | 0 | constant/internal value | constant | `RESTART_INTERVAL_MS` |
| 27 | 0 | constant/internal value | constant | `caffeinateProcess` |
| 28 | 0 | constant/internal value | constant | `restartInterval` |
| 29 | 0 | constant/internal value | constant | `refCount` |
| 30 | 0 | constant/internal value | constant | `cleanupRegistered` |
| 36 | 0 | declaration | export function | `startPreventSleep` |
| 49 | 0 | declaration | export function | `stopPreventSleep` |
| 64 | 0 | declaration | export function | `forceStopPreventSleep` |
| 70 | 0 | declaration | function | `startRestartInterval` |
| 94 | 0 | declaration | function | `stopRestartInterval` |
| 101 | 0 | declaration | function | `spawnCaffeinate` |
| 115 | 2 | nested feature | method/function body | `registerCleanup` |
| 153 | 0 | declaration | function | `killCaffeinate` |

### `services/PromptSuggestion/promptSuggestion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `CacheSafeParams` |
| 23 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 0 | constant/internal value | constant | `currentAbortController` |
| 31 | 0 | type/type-alias | export type | `PromptVariant` |
| 33 | 0 | declaration | export function | `getPromptVariant` |
| 37 | 0 | declaration | export function | `shouldEnablePromptSuggestion` |
| 96 | 0 | declaration | export function | `abortPromptSuggestion` |
| 107 | 0 | declaration | export function | `getSuggestionSuppressReason` |
| 125 | 0 | declaration | export async function | `tryGenerateSuggestion` |
| 184 | 0 | declaration | export async function | `executePromptSuggestion` |
| 239 | 0 | constant/internal value | constant | `MAX_PARENT_UNCACHED_TOKENS` |
| 241 | 0 | declaration | export function | `getParentCacheSuppressReason` |
| 258 | 0 | constant/internal value | constant | `SUGGESTION_PROMPT` |
| 289 | 0 | constant/internal value | constant | `SUGGESTION_PROMPTS` |
| 294 | 0 | declaration | export async function | `generateSuggestion` |
| 302 | 1 | function-valued constant | async function constant | `canUseTool` |
| 354 | 0 | declaration | export function | `shouldFilterSuggestion` |
| 462 | 0 | declaration | export function | `logSuggestionOutcome` |
| 499 | 0 | declaration | export function | `logSuggestionSuppressed` |

### `services/PromptSuggestion/speculation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `AppState` |
| 10 | 1 | type/type-alias | type | `SpeculationResult` |
| 11 | 1 | type/type-alias | type | `SpeculationState` |
| 23 | 1 | type/type-alias | type | `FileStateCache` |
| 28 | 1 | type/type-alias | type | `CacheSafeParams` |
| 47 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 58 | 0 | constant/internal value | constant | `MAX_SPECULATION_TURNS` |
| 59 | 0 | constant/internal value | constant | `MAX_SPECULATION_MESSAGES` |
| 61 | 0 | constant/internal value | constant | `WRITE_TOOLS` |
| 62 | 0 | constant/internal value | constant | `SAFE_READ_ONLY_TOOLS` |
| 72 | 0 | declaration | function | `safeRemoveOverlay` |
| 80 | 0 | declaration | function | `getOverlayPath` |
| 84 | 0 | declaration | function | `denySpeculation` |
| 99 | 0 | declaration | async function | `copyOverlayToMain` |
| 119 | 0 | type/type-alias | export type | `ActiveSpeculationState` |
| 124 | 0 | declaration | function | `logSpeculation` |
| 155 | 0 | declaration | function | `countToolsInMessages` |
| 166 | 0 | declaration | function | `getBoundaryTool` |
| 181 | 0 | declaration | function | `getBoundaryDetail` |
| 197 | 0 | declaration | function | `isUserMessageWithArrayContent` |
| 203 | 0 | declaration | export function | `prepareMessagesForInjection` |
| 206 | 1 | type/type-alias | type | `ToolResult` |
| 212 | 1 | function-valued constant | function constant | `isToolResult` |
| 217 | 1 | function-valued constant | function constant | `isSuccessful` |
| 233 | 1 | function-valued constant | function constant | `keep` |
| 273 | 0 | declaration | function | `createSpeculationFeedbackMessage` |
| 310 | 0 | declaration | function | `updateActiveSpeculationState` |
| 330 | 0 | declaration | function | `resetSpeculationState` |
| 337 | 0 | declaration | export function | `isSpeculationEnabled` |
| 345 | 0 | declaration | async function | `generatePipelinedSuggestion` |
| 402 | 0 | declaration | export async function | `startSpeculation` |
| 442 | 3 | nested feature | object function property | `abort` |
| 461 | 3 | nested feature | object function property | `canUseTool` |
| 478 | 6 | function-valued constant | function constant | `editPath` |
| 637 | 3 | nested feature | object function property | `onMessage` |
| 717 | 0 | declaration | export async function | `acceptSpeculation` |
| 802 | 0 | declaration | export function | `abortSpeculation` |
| 835 | 0 | declaration | export async function | `handleSpeculationAccept` |
| 841 | 1 | nested feature | object function property | `setMessages` |

### `services/rateLimitMessages.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `FEEDBACK_CHANNEL_ANT` |
| 21 | 0 | constant/exported value | export constant | `RATE_LIMIT_ERROR_PREFIXES` |
| 32 | 0 | declaration | export function | `isRateLimitErrorMessage` |
| 36 | 0 | type/type-alias | export type | `RateLimitMessage` |
| 45 | 0 | declaration | export function | `getRateLimitMessage` |
| 110 | 0 | declaration | export function | `getRateLimitErrorMessage` |
| 128 | 0 | declaration | export function | `getRateLimitWarning` |
| 143 | 0 | declaration | function | `getLimitReachedText` |
| 199 | 0 | declaration | function | `getEarlyWarningText` |
| 261 | 0 | declaration | function | `getWarningUpsellText` |
| 303 | 0 | declaration | export function | `getUsingOverageText` |
| 333 | 0 | declaration | function | `formatLimitReachedText` |

### `services/rateLimitMocking.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `processRateLimitHeaders` |
| 32 | 0 | declaration | export function | `shouldProcessRateLimits` |
| 42 | 0 | declaration | export function | `checkMockRateLimitError` |
| 137 | 0 | declaration | export function | `isMockRateLimitError` |
| 144 | 0 | re-export | re-export | `shouldProcessMockLimits` |

### `services/remoteManagedSettings/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 1 | type/type-alias | type | `SettingsJson` |
| 47 | 1 | type/type-alias | type | `RemoteManagedSettingsFetchResult` |
| 52 | 0 | constant/internal value | constant | `SETTINGS_TIMEOUT_MS` |
| 53 | 0 | constant/internal value | constant | `DEFAULT_MAX_RETRIES` |
| 54 | 0 | constant/internal value | constant | `POLLING_INTERVAL_MS` |
| 57 | 0 | constant/internal value | constant | `pollingIntervalId` |
| 61 | 0 | constant/internal value | constant | `loadingCompletePromise` |
| 62 | 0 | constant/internal value | constant | `loadingCompleteResolve` |
| 66 | 0 | constant/internal value | constant | `LOADING_PROMISE_TIMEOUT_MS` |
| 77 | 0 | declaration | export function | `initializeRemoteManagedSettingsLoadingPromise` |
| 88 | 3 | nested feature | method/function body | `setTimeout` |
| 105 | 0 | declaration | function | `getRemoteManagedSettingsEndpoint` |
| 112 | 0 | declaration | function | `sortKeysDeep` |
| 131 | 0 | declaration | export function | `computeChecksumFromSettings` |
| 144 | 0 | declaration | export function | `isEligibleForRemoteManagedSettings` |
| 155 | 0 | declaration | export async function | `waitForRemoteManagedSettingsToLoad` |
| 166 | 0 | declaration | function | `getRemoteSettingsAuthHeaders` |
| 209 | 0 | declaration | async function | `fetchWithRetry` |
| 248 | 0 | declaration | async function | `fetchRemoteManagedSettings` |
| 283 | 3 | nested feature | object function property | `validateStatus` |
| 367 | 0 | declaration | async function | `saveSettings` |
| 391 | 0 | declaration | export async function | `clearRemoteManagedSettingsCache` |
| 415 | 0 | declaration | async function | `fetchAndLoadRemoteManagedSettings` |
| 514 | 0 | declaration | export async function | `loadRemoteManagedSettings` |
| 562 | 0 | declaration | export async function | `refreshRemoteManagedSettings` |
| 584 | 0 | declaration | async function | `pollRemoteSettings` |
| 612 | 0 | declaration | export function | `startBackgroundPolling` |
| 633 | 0 | declaration | export function | `stopBackgroundPolling` |

### `services/remoteManagedSettings/securityCheck.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `SecurityCheckResult` |
| 22 | 0 | declaration | export async function | `checkManagedSettingsSecurity` |
| 43 | 2 | nested feature | method/function body | `void` |
| 67 | 0 | declaration | export function | `handleSecurityCheckResult` |

### `services/remoteManagedSettings/syncCache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | declaration | export function | `resetSyncCache` |
| 49 | 0 | declaration | export function | `isRemoteManagedSettingsEligible` |

### `services/remoteManagedSettings/syncCacheState.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | constant/internal value | constant | `SETTINGS_FILENAME` |
| 34 | 0 | constant/internal value | constant | `sessionCache` |
| 37 | 0 | declaration | export function | `setSessionCache` |
| 41 | 0 | declaration | export function | `resetSyncCache` |
| 46 | 0 | declaration | export function | `setEligibility` |
| 51 | 0 | declaration | export function | `getSettingsPath` |
| 57 | 0 | declaration | function | `loadSettings` |
| 70 | 0 | declaration | export function | `getRemoteManagedSettingsSyncFromCache` |

### `services/remoteManagedSettings/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/exported value | export constant | `RemoteManagedSettingsResponseSchema` |
| 18 | 0 | type/type-alias | export type | `RemoteManagedSettingsResponse` |
| 25 | 0 | type/type-alias | export type | `RemoteManagedSettingsFetchResult` |

### `services/SessionMemory/prompts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `MAX_SECTION_LENGTH` |
| 9 | 0 | constant/internal value | constant | `MAX_TOTAL_SESSION_MEMORY_TOKENS` |
| 11 | 0 | constant/exported value | export constant | `DEFAULT_SESSION_MEMORY_TEMPLATE` |
| 43 | 0 | declaration | function | `getDefaultUpdatePrompt` |
| 86 | 0 | declaration | export async function | `loadSessionMemoryTemplate` |
| 111 | 0 | declaration | export async function | `loadSessionMemoryPrompt` |
| 134 | 0 | declaration | function | `analyzeSectionSizes` |
| 164 | 0 | declaration | function | `generateSectionReminders` |
| 201 | 0 | declaration | function | `substituteVariables` |
| 220 | 0 | declaration | export async function | `isSessionMemoryEmpty` |
| 226 | 0 | declaration | export async function | `buildSessionMemoryUpdatePrompt` |
| 256 | 0 | declaration | export function | `truncateSessionMemoryForCompact` |
| 298 | 0 | declaration | function | `flushSessionSection` |

### `services/SessionMemory/sessionMemory.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `Output` |
| 28 | 1 | type/type-alias | type | `REPLHookContext` |
| 59 | 1 | type/type-alias | type | `SessionMemoryConfig` |
| 80 | 0 | declaration | function | `isSessionMemoryGateEnabled` |
| 88 | 0 | declaration | function | `getSessionMemoryRemoteConfig` |
| 104 | 0 | declaration | export function | `resetLastMemoryMessageUuid` |
| 108 | 0 | declaration | function | `countToolCallsSince` |
| 134 | 0 | declaration | export function | `shouldExtractMemory` |
| 183 | 0 | declaration | async function | `setupSessionMemoryFile` |
| 240 | 0 | function-valued constant | function constant | `initSessionMemoryConfigIfNeeded` |
| 270 | 0 | constant/internal value | constant | `hasLoggedGateFailure` |
| 272 | 0 | constant/internal value | constant | `extractSessionMemory` |
| 357 | 0 | declaration | export function | `initSessionMemory` |
| 377 | 0 | type/type-alias | export type | `ManualExtractionResult` |
| 387 | 0 | declaration | export async function | `manuallyExtractSessionMemory` |
| 460 | 0 | declaration | export function | `createMemoryFileCanUseTool` |
| 488 | 0 | declaration | function | `updateLastSummarizedMessageIdIfSafe` |

### `services/SessionMemory/sessionMemoryUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `EXTRACTION_WAIT_TIMEOUT_MS` |
| 13 | 0 | constant/internal value | constant | `EXTRACTION_STALE_THRESHOLD_MS` |
| 18 | 0 | type/type-alias | export type | `SessionMemoryConfig` |
| 32 | 0 | constant/exported value | export constant | `DEFAULT_SESSION_MEMORY_CONFIG` |
| 39 | 0 | constant/internal value | constant | `sessionMemoryConfig` |
| 50 | 0 | constant/internal value | constant | `tokensAtLastExtraction` |
| 53 | 0 | constant/internal value | constant | `sessionMemoryInitialized` |
| 58 | 0 | declaration | export function | `getLastSummarizedMessageId` |
| 65 | 0 | declaration | export function | `setLastSummarizedMessageId` |
| 74 | 0 | declaration | export function | `markExtractionStarted` |
| 81 | 0 | declaration | export function | `markExtractionCompleted` |
| 89 | 0 | declaration | export async function | `waitForSessionMemoryExtraction` |
| 110 | 0 | declaration | export async function | `getSessionMemoryContent` |
| 131 | 0 | declaration | export function | `setSessionMemoryConfig` |
| 143 | 0 | declaration | export function | `getSessionMemoryConfig` |
| 151 | 0 | declaration | export function | `recordExtractionTokenCount` |
| 158 | 0 | declaration | export function | `isSessionMemoryInitialized` |
| 165 | 0 | declaration | export function | `markSessionMemoryInitialized` |
| 173 | 0 | declaration | export function | `hasMetInitializationThreshold` |
| 184 | 0 | declaration | export function | `hasMetUpdateThreshold` |
| 194 | 0 | declaration | export function | `getToolCallsBetweenUpdates` |
| 201 | 0 | declaration | export function | `resetSessionMemoryState` |

### `services/settingsSync/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 45 | 1 | type/type-alias | type | `SettingsSyncFetchResult` |
| 46 | 1 | type/type-alias | type | `SettingsSyncUploadResult` |
| 51 | 0 | constant/internal value | constant | `SETTINGS_SYNC_TIMEOUT_MS` |
| 52 | 0 | constant/internal value | constant | `DEFAULT_MAX_RETRIES` |
| 53 | 0 | constant/internal value | constant | `MAX_FILE_SIZE_BYTES` |
| 60 | 0 | declaration | export async function | `uploadUserSettingsInBackground` |
| 115 | 0 | constant/internal value | constant | `downloadPromise` |
| 118 | 0 | declaration | export function | `_resetDownloadPromiseForTesting` |
| 129 | 0 | declaration | export function | `downloadUserSettings` |
| 152 | 0 | declaration | export function | `redownloadUserSettings` |
| 157 | 0 | declaration | async function | `doDownloadUserSettings` |
| 212 | 0 | declaration | function | `isUsingOAuth` |
| 223 | 0 | declaration | function | `getSettingsSyncEndpoint` |
| 227 | 0 | declaration | function | `getSettingsSyncAuthHeaders` |
| 247 | 0 | declaration | async function | `fetchUserSettingsOnce` |
| 269 | 3 | nested feature | object function property | `validateStatus` |
| 315 | 0 | declaration | async function | `fetchUserSettings` |
| 347 | 0 | declaration | async function | `uploadUserSettings` |
| 398 | 0 | declaration | async function | `tryReadFileForSync` |
| 418 | 0 | declaration | async function | `buildEntriesFromLocalFiles` |
| 461 | 0 | declaration | async function | `writeFileForSync` |
| 488 | 0 | declaration | async function | `applyRemoteEntriesToLocal` |
| 497 | 1 | function-valued constant | function constant | `exceedsSizeLimit` |

### `services/settingsSync/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/exported value | export constant | `UserSyncContentSchema` |
| 25 | 0 | constant/exported value | export constant | `UserSyncDataSchema` |
| 35 | 0 | type/type-alias | export type | `UserSyncData` |
| 40 | 0 | type/type-alias | export type | `SettingsSyncFetchResult` |
| 51 | 0 | type/type-alias | export type | `SettingsSyncUploadResult` |
| 61 | 0 | constant/exported value | export constant | `SYNC_KEYS` |
| 64 | 1 | nested feature | object function property | `projectSettings` |
| 66 | 1 | nested feature | object function property | `projectMemory` |

### `services/teamMemorySync/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 62 | 1 | type/type-alias | type | `SkippedSecretFile` |
| 64 | 1 | type/type-alias | type | `TeamMemoryHashesResult` |
| 65 | 1 | type/type-alias | type | `TeamMemorySyncFetchResult` |
| 66 | 1 | type/type-alias | type | `TeamMemorySyncPushResult` |
| 67 | 1 | type/type-alias | type | `TeamMemorySyncUploadResult` |
| 71 | 0 | constant/internal value | constant | `TEAM_MEMORY_SYNC_TIMEOUT_MS` |
| 75 | 0 | constant/internal value | constant | `MAX_FILE_SIZE_BYTES` |
| 89 | 0 | constant/internal value | constant | `MAX_PUT_BODY_BYTES` |
| 90 | 0 | constant/internal value | constant | `MAX_RETRIES` |
| 91 | 0 | constant/internal value | constant | `MAX_CONFLICT_RETRIES` |
| 100 | 0 | type/type-alias | export type | `SyncState` |
| 121 | 0 | declaration | export function | `createSyncState` |
| 134 | 0 | declaration | export function | `hashContent` |
| 142 | 0 | declaration | function | `isErrnoException` |
| 151 | 0 | declaration | function | `isUsingOAuth` |
| 163 | 0 | declaration | function | `getTeamMemorySyncEndpoint` |
| 169 | 0 | declaration | function | `getAuthHeaders` |
| 188 | 0 | declaration | async function | `fetchTeamMemoryOnce` |
| 215 | 3 | nested feature | object function property | `validateStatus` |
| 315 | 0 | declaration | async function | `fetchTeamMemoryHashes` |
| 330 | 3 | nested feature | object function property | `validateStatus` |
| 387 | 0 | declaration | async function | `fetchTeamMemory` |
| 426 | 0 | declaration | export function | `batchDeltaByBytes` |
| 436 | 1 | function-valued constant | function constant | `entryBytes` |
| 462 | 0 | declaration | async function | `uploadTeamMemory` |
| 491 | 3 | nested feature | object function property | `validateStatus` |
| 567 | 0 | declaration | async function | `readLocalTeamMemory` |
| 575 | 1 | declaration | async function | `walkDir` |
| 689 | 0 | declaration | async function | `writeRemoteEntriesToLocal` |
| 762 | 0 | declaration | export function | `isTeamMemorySyncAvailable` |
| 770 | 0 | declaration | export async function | `pullTeamMemory` |
| 889 | 0 | declaration | export async function | `pushTeamMemory` |
| 1153 | 0 | declaration | export async function | `syncTeamMemory` |
| 1195 | 0 | declaration | function | `logPull` |
| 1218 | 0 | declaration | function | `logPush` |

### `services/teamMemorySync/secretScanner.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | type/type-alias | type | `SecretRule` |
| 32 | 0 | type/type-alias | export type | `SecretMatch` |
| 46 | 0 | constant/internal value | constant | `ANT_KEY_PFX` |
| 48 | 0 | constant/internal value | constant | `SECRET_RULES` |
| 227 | 0 | constant/internal value | constant | `compiledRules` |
| 229 | 0 | declaration | function | `getCompiledRules` |
| 243 | 0 | declaration | function | `ruleIdToLabel` |
| 277 | 0 | declaration | export function | `scanForSecrets` |
| 301 | 0 | declaration | export function | `getSecretLabel` |
| 310 | 0 | constant/internal value | constant | `redactRules` |
| 312 | 0 | declaration | export function | `redactSecrets` |

### `services/teamMemorySync/teamMemSecretGuard.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `checkTeamMemSecrets` |

### `services/teamMemorySync/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/exported value | export constant | `TeamMemoryContentSchema` |
| 29 | 0 | constant/exported value | export constant | `TeamMemoryDataSchema` |
| 47 | 0 | constant/exported value | export constant | `TeamMemoryTooManyEntriesSchema` |
| 59 | 0 | type/type-alias | export type | `TeamMemoryData` |
| 66 | 0 | type/type-alias | export type | `SkippedSecretFile` |
| 77 | 0 | type/type-alias | export type | `TeamMemorySyncFetchResult` |
| 94 | 0 | type/type-alias | export type | `TeamMemoryHashesResult` |
| 107 | 0 | type/type-alias | export type | `TeamMemorySyncPushResult` |
| 129 | 0 | type/type-alias | export type | `TeamMemorySyncUploadResult` |

### `services/teamMemorySync/watcher.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 31 | 1 | type/type-alias | type | `SyncState` |
| 35 | 0 | constant/internal value | constant | `DEBOUNCE_MS` |
| 38 | 0 | constant/internal value | constant | `watcher` |
| 39 | 0 | constant/internal value | constant | `debounceTimer` |
| 40 | 0 | constant/internal value | constant | `pushInProgress` |
| 41 | 0 | constant/internal value | constant | `hasPendingChanges` |
| 42 | 0 | constant/internal value | constant | `currentPushPromise` |
| 43 | 0 | constant/internal value | constant | `watcherStarted` |
| 51 | 0 | constant/internal value | constant | `pushSuppressedReason` |
| 61 | 0 | declaration | export function | `isPermanentFailure` |
| 76 | 0 | constant/internal value | constant | `syncState` |
| 84 | 0 | declaration | async function | `executePush` |
| 132 | 0 | declaration | function | `schedulePush` |
| 167 | 0 | declaration | async function | `startFileWatcher` |
| 252 | 0 | declaration | export async function | `startTeamMemoryWatcher` |
| 314 | 0 | declaration | export async function | `notifyTeamMemoryWrite` |
| 327 | 0 | declaration | export async function | `stopTeamMemoryWatcher` |
| 365 | 0 | declaration | export function | `_resetWatcherStateForTesting` |
| 385 | 0 | declaration | export function | `_startFileWatcherForTesting` |

### `services/tips/tipHistory.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | export function | `recordTipShown` |
| 12 | 0 | declaration | export function | `getSessionsSinceLastShown` |

### `services/tips/tipRegistry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 60 | 0 | declaration | async function | `isOfficialMarketplaceInstalled` |
| 69 | 0 | declaration | async function | `isMarketplacePluginRelevant` |
| 95 | 0 | constant/internal value | constant | `externalTips` |
| 98 | 1 | nested feature | object function property | `content` |
| 101 | 1 | nested feature | method/function body | `isRelevant` |
| 108 | 1 | nested feature | object function property | `content` |
| 111 | 1 | nested feature | object function property | `isRelevant` |
| 123 | 1 | nested feature | object function property | `content` |
| 126 | 1 | nested feature | object function property | `isRelevant` |
| 145 | 1 | nested feature | object function property | `content` |
| 148 | 1 | nested feature | object function property | `isRelevant` |
| 160 | 1 | nested feature | object function property | `content` |
| 163 | 1 | nested feature | object function property | `isRelevant` |
| 171 | 1 | nested feature | object function property | `content` |
| 176 | 1 | nested feature | method/function body | `isRelevant` |
| 186 | 1 | nested feature | object function property | `content` |
| 191 | 1 | nested feature | method/function body | `isRelevant` |
| 202 | 1 | nested feature | object function property | `content` |
| 207 | 1 | nested feature | method/function body | `isRelevant` |
| 219 | 1 | nested feature | object function property | `content` |
| 221 | 1 | nested feature | method/function body | `isRelevant` |
| 228 | 1 | nested feature | object function property | `content` |
| 230 | 1 | nested feature | object function property | `isRelevant` |
| 234 | 1 | nested feature | object function property | `content` |
| 237 | 1 | nested feature | object function property | `isRelevant` |
| 241 | 1 | nested feature | object function property | `content` |
| 244 | 1 | nested feature | object function property | `isRelevant` |
| 250 | 1 | nested feature | object function property | `content` |
| 253 | 1 | nested feature | object function property | `isRelevant` |
| 257 | 1 | nested feature | object function property | `content` |
| 260 | 1 | nested feature | method/function body | `isRelevant` |
| 267 | 1 | nested feature | object function property | `content` |
| 270 | 1 | nested feature | object function property | `isRelevant` |
| 274 | 1 | nested feature | object function property | `content` |
| 277 | 1 | nested feature | object function property | `isRelevant` |
| 281 | 1 | nested feature | object function property | `content` |
| 284 | 1 | nested feature | method/function body | `isRelevant` |
| 308 | 1 | nested feature | object function property | `content` |
| 310 | 1 | nested feature | method/function body | `isRelevant` |
| 327 | 1 | nested feature | object function property | `content` |
| 330 | 1 | nested feature | object function property | `isRelevant` |
| 334 | 1 | nested feature | object function property | `content` |
| 336 | 1 | nested feature | object function property | `isRelevant` |
| 340 | 1 | nested feature | object function property | `content` |
| 343 | 1 | nested feature | method/function body | `isRelevant` |
| 350 | 1 | nested feature | object function property | `content` |
| 353 | 1 | nested feature | object function property | `isRelevant` |
| 357 | 1 | nested feature | object function property | `content` |
| 360 | 1 | nested feature | object function property | `isRelevant` |
| 364 | 1 | nested feature | object function property | `content` |
| 367 | 1 | nested feature | object function property | `isRelevant` |
| 371 | 1 | nested feature | object function property | `content` |
| 374 | 1 | nested feature | object function property | `isRelevant` |
| 378 | 1 | nested feature | object function property | `content` |
| 381 | 1 | nested feature | object function property | `isRelevant` |
| 385 | 1 | nested feature | object function property | `content` |
| 388 | 1 | nested feature | object function property | `isRelevant` |
| 393 | 1 | nested feature | object function property | `content` |
| 396 | 1 | nested feature | method/function body | `isRelevant` |
| 403 | 1 | nested feature | object function property | `content` |
| 408 | 1 | nested feature | object function property | `isRelevant` |
| 412 | 1 | nested feature | object function property | `content` |
| 415 | 1 | nested feature | object function property | `isRelevant` |
| 419 | 1 | nested feature | object function property | `content` |
| 422 | 1 | nested feature | method/function body | `isRelevant` |
| 429 | 1 | nested feature | object function property | `content` |
| 432 | 1 | nested feature | method/function body | `isRelevant` |
| 439 | 1 | nested feature | object function property | `content` |
| 442 | 1 | nested feature | object function property | `isRelevant` |
| 446 | 1 | nested feature | object function property | `content` |
| 451 | 1 | nested feature | object function property | `isRelevant` |
| 461 | 1 | nested feature | object function property | `content` |
| 464 | 1 | nested feature | object function property | `isRelevant` |
| 468 | 1 | nested feature | object function property | `content` |
| 471 | 1 | nested feature | object function property | `isRelevant` |
| 475 | 1 | nested feature | object function property | `content` |
| 478 | 1 | nested feature | method/function body | `isRelevant` |
| 492 | 1 | nested feature | object function property | `content` |
| 497 | 1 | nested feature | object function property | `isRelevant` |
| 504 | 1 | nested feature | object function property | `content` |
| 509 | 1 | nested feature | object function property | `isRelevant` |
| 517 | 1 | nested feature | object function property | `content` |
| 528 | 1 | nested feature | object function property | `isRelevant` |
| 547 | 1 | nested feature | object function property | `content` |
| 557 | 1 | nested feature | object function property | `isRelevant` |
| 569 | 1 | nested feature | object function property | `content` |
| 579 | 1 | nested feature | object function property | `isRelevant` |
| 592 | 1 | nested feature | object function property | `content` |
| 600 | 1 | nested feature | object function property | `isRelevant` |
| 611 | 1 | nested feature | object function property | `content` |
| 620 | 1 | nested feature | object function property | `isRelevant` |
| 624 | 1 | nested feature | object function property | `content` |
| 626 | 1 | nested feature | method/function body | `isRelevant` |
| 635 | 0 | constant/internal value | constant | `internalOnlyTips` |
| 640 | 1 | nested feature | object function property | `content` |
| 643 | 1 | nested feature | object function property | `isRelevant` |
| 647 | 1 | nested feature | object function property | `content` |
| 650 | 1 | nested feature | object function property | `isRelevant` |
| 655 | 0 | declaration | function | `getCustomTips` |
| 662 | 2 | nested feature | object function property | `content` |
| 664 | 2 | nested feature | object function property | `isRelevant` |
| 668 | 0 | declaration | export async function | `getRelevantTips` |

### `services/tips/tipScheduler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 10 | 0 | declaration | export function | `selectTipWithLongestTimeSinceShown` |
| 32 | 0 | declaration | export async function | `getTipToShowOnSpinner` |
| 48 | 0 | declaration | export function | `recordShownTip` |

### `services/tokenEstimation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | constant/internal value | constant | `TOKEN_COUNT_THINKING_BUDGET` |
| 33 | 0 | constant/internal value | constant | `TOKEN_COUNT_MAX_TOKENS` |
| 38 | 0 | declaration | function | `hasThinkingBlocks` |
| 66 | 0 | declaration | function | `stripToolSearchFieldsFromMessages` |
| 95 | 5 | function-valued constant | function constant | `filteredContent` |
| 124 | 0 | declaration | export async function | `countTokensWithAPI` |
| 140 | 0 | declaration | export async function | `countMessagesTokensWithAPI` |
| 203 | 0 | declaration | export function | `roughTokenCountEstimation` |
| 215 | 0 | declaration | export function | `bytesPerTokenForFileType` |
| 234 | 0 | declaration | export function | `roughTokenCountEstimationForFileType` |
| 251 | 0 | declaration | export async function | `countTokensViaHaikuFallback` |
| 327 | 0 | declaration | export function | `roughTokenCountEstimationForMessages` |
| 341 | 0 | declaration | export function | `roughTokenCountEstimationForMessage` |
| 371 | 0 | declaration | function | `roughTokenCountEstimationForContent` |
| 391 | 0 | declaration | function | `roughTokenCountEstimationForBlock` |
| 437 | 0 | declaration | async function | `countTokensWithBedrock` |

### `services/tools/StreamingToolExecutor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | type | `MessageUpdate` |
| 19 | 0 | type/type-alias | type | `ToolStatus` |
| 21 | 0 | type/type-alias | type | `TrackedTool` |
| 40 | 0 | type/class | export class | `StreamingToolExecutor` |
| 69 | 1 | nested feature | method/function body | `discard` |
| 76 | 1 | nested feature | method/function body | `addTool` |
| 129 | 1 | nested feature | method/function body | `canExecuteTool` |
| 140 | 1 | nested feature | method/function body | `processQueue` |
| 233 | 1 | nested feature | method/function body | `getToolInterruptBehavior` |
| 243 | 1 | nested feature | method/function body | `getToolDescription` |
| 254 | 1 | nested feature | method/function body | `updateInterruptibleState` |
| 265 | 1 | nested feature | method/function body | `executeTool` |
| 276 | 2 | function-valued constant | async function constant | `collectResults` |
| 445 | 1 | nested feature | method/function body | `hasPendingProgress` |
| 495 | 1 | nested feature | method/function body | `hasCompletedResults` |
| 502 | 1 | nested feature | method/function body | `hasExecutingTools` |
| 509 | 1 | nested feature | method/function body | `hasUnfinishedTools` |
| 516 | 1 | nested feature | method/function body | `getUpdatedContext` |
| 521 | 0 | declaration | function | `markToolUseAsComplete` |

### `services/tools/toolExecution.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 33 | 1 | type/type-alias | type | `Tool` |
| 34 | 1 | type/type-alias | type | `ToolProgress` |
| 35 | 1 | type/type-alias | type | `ToolProgressData` |
| 36 | 1 | type/type-alias | type | `ToolUseContext` |
| 134 | 0 | constant/exported value | export constant | `HOOK_TIMING_DISPLAY_THRESHOLD_MS` |
| 137 | 0 | constant/internal value | constant | `SLOW_PHASE_LOG_THRESHOLD_MS` |
| 150 | 0 | declaration | export function | `classifyToolError` |
| 181 | 0 | declaration | function | `ruleSourceToOTelSource` |
| 207 | 0 | declaration | function | `decisionReasonToOTelSource` |
| 252 | 0 | declaration | function | `getNextImagePasteId` |
| 264 | 0 | type/type-alias | export type | `MessageUpdateLazy` |
| 268 | 2 | nested feature | object function property | `modifyContext` |
| 272 | 0 | type/type-alias | export type | `McpServerType` |
| 283 | 0 | declaration | function | `findMcpServerConnection` |
| 308 | 0 | declaration | function | `getMcpServerType` |
| 326 | 0 | declaration | function | `getMcpServerBaseUrlFromToolName` |
| 492 | 0 | declaration | function | `streamedCheckPermissionsAndCallTool` |
| 578 | 0 | declaration | export function | `buildSchemaNotSentHint` |
| 599 | 0 | declaration | async function | `checkPermissionsAndCallTool` |
| 912 | 1 | type member | interface/type method signature | `isBetaTracingEnabled` |
| 1403 | 2 | declaration | async function | `addToolResult` |

### `services/tools/toolHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 27 | 1 | type/type-alias | type | `PermissionDecisionReason` |
| 28 | 1 | type/type-alias | type | `PermissionResult` |
| 35 | 0 | type/type-alias | export type | `PostToolUseHooksResult` |
| 332 | 0 | declaration | export async function | `resolveHookPermissionDecision` |

### `services/tools/toolOrchestration.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | function | `getMaxToolUseConcurrency` |
| 14 | 0 | type/type-alias | export type | `MessageUpdate` |
| 84 | 0 | type/type-alias | type | `Batch` |
| 91 | 0 | declaration | function | `partitionToolCalls` |
| 179 | 0 | declaration | function | `markToolUseAsComplete` |

### `services/toolUseSummary/toolUseSummaryGenerator.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `TOOL_USE_SUMMARY_SYSTEM_PROMPT` |
| 26 | 0 | type/type-alias | type | `ToolInfo` |
| 32 | 0 | type/type-alias | export type | `GenerateToolUseSummaryParams` |
| 45 | 0 | declaration | export async function | `generateToolUseSummary` |
| 102 | 0 | declaration | function | `truncateJson` |

### `services/vcr.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | function | `shouldUseVCR` |
| 39 | 0 | declaration | async function | `withFixture` |
| 88 | 0 | declaration | export async function | `withVCR` |
| 163 | 0 | declaration | function | `addCachedCostToTotalSessionCost` |
| 175 | 0 | declaration | function | `mapMessages` |
| 221 | 0 | declaration | function | `mapValuesDeep` |
| 238 | 0 | declaration | function | `mapAssistantMessage` |
| 278 | 0 | declaration | function | `mapMessage` |
| 291 | 0 | declaration | function | `dehydrateValue` |
| 338 | 0 | declaration | function | `hydrateValue` |
| 382 | 0 | declaration | export async function | `withTokenCountVCR` |
| 393 | 1 | function-valued constant | function constant | `dehydrated` |

### `services/voice.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | type/type-alias | type | `AudioNapi` |
| 21 | 0 | constant/internal value | constant | `audioNapi` |
| 22 | 0 | constant/internal value | constant | `audioNapiPromise` |
| 24 | 0 | declaration | function | `loadAudioNapi` |
| 40 | 0 | constant/internal value | constant | `RECORDING_SAMPLE_RATE` |
| 41 | 0 | constant/internal value | constant | `RECORDING_CHANNELS` |
| 44 | 0 | constant/internal value | constant | `SILENCE_DURATION_SECS` |
| 45 | 0 | constant/internal value | constant | `SILENCE_THRESHOLD` |
| 49 | 0 | declaration | function | `hasCommand` |
| 72 | 0 | type/type-alias | type | `ArecordProbeResult` |
| 73 | 0 | constant/internal value | constant | `arecordProbe` |
| 75 | 0 | declaration | function | `probeArecord` |
| 120 | 0 | declaration | export function | `_resetArecordProbeForTesting` |
| 128 | 0 | constant/internal value | constant | `linuxAlsaCardsMemo` |
| 130 | 0 | declaration | function | `linuxHasAlsaCards` |
| 141 | 0 | declaration | export function | `_resetAlsaCardsForTesting` |
| 145 | 0 | type/type-alias | type | `PackageManagerInfo` |
| 151 | 0 | declaration | function | `detectPackageManager` |
| 190 | 0 | declaration | export async function | `checkVoiceDependencies` |
| 231 | 0 | type/type-alias | export type | `RecordingAvailability` |
| 241 | 0 | declaration | export async function | `requestMicrophonePermission` |
| 259 | 0 | declaration | export async function | `checkRecordingAvailability` |
| 332 | 0 | constant/internal value | constant | `activeRecorder` |
| 333 | 0 | constant/internal value | constant | `nativeRecordingActive` |
| 335 | 0 | declaration | export async function | `startRecording` |
| 398 | 0 | declaration | function | `startSoxRecording` |
| 468 | 0 | declaration | function | `startArecordRecording` |
| 515 | 0 | declaration | export function | `stopRecording` |

### `services/voiceKeyterms.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/internal value | constant | `GLOBAL_KEYTERMS` |
| 40 | 0 | declaration | export function | `splitIdentifier` |
| 48 | 0 | declaration | function | `fileNameWords` |
| 55 | 0 | constant/internal value | constant | `MAX_KEYTERMS` |
| 63 | 0 | declaration | export async function | `getVoiceKeyterms` |

### `services/voiceStreamSTT.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | constant/internal value | constant | `KEEPALIVE_MSG` |
| 30 | 0 | constant/internal value | constant | `CLOSE_STREAM_MSG` |
| 36 | 0 | constant/internal value | constant | `VOICE_STREAM_PATH` |
| 38 | 0 | constant/internal value | constant | `KEEPALIVE_INTERVAL_MS` |
| 44 | 0 | constant/exported value | export constant | `FINALIZE_TIMEOUTS_MS` |
| 51 | 0 | type/type-alias | export type | `VoiceStreamCallbacks` |
| 52 | 1 | nested feature | object function property | `onTranscript` |
| 53 | 1 | nested feature | object function property | `onError` |
| 54 | 1 | nested feature | object function property | `onClose` |
| 55 | 1 | nested feature | object function property | `onReady` |
| 60 | 0 | type/type-alias | export type | `FinalizeSource` |
| 67 | 0 | type/type-alias | export type | `VoiceStreamConnection` |
| 68 | 1 | nested feature | object function property | `send` |
| 69 | 1 | nested feature | object function property | `finalize` |
| 70 | 1 | nested feature | object function property | `close` |
| 71 | 1 | nested feature | object function property | `isConnected` |
| 75 | 0 | type/type-alias | type | `VoiceStreamTranscriptText` |
| 80 | 0 | type/type-alias | type | `VoiceStreamTranscriptEndpoint` |
| 84 | 0 | type/type-alias | type | `VoiceStreamTranscriptError` |
| 90 | 0 | type/type-alias | type | `VoiceStreamMessage` |
| 98 | 0 | declaration | export function | `isVoiceStreamAvailable` |
| 111 | 0 | declaration | export async function | `connectVoiceStream` |
| 216 | 2 | nested feature | method/function body | `send` |
| 239 | 2 | nested feature | method/function body | `finalize` |
| 297 | 4 | nested feature | method/function body | `setTimeout` |
| 306 | 2 | nested feature | method/function body | `close` |
| 317 | 2 | nested feature | method/function body | `isConnected` |


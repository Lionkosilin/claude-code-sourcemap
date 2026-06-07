# Source File Inventory: services

## Purpose
List file roles, important anchors, and dependency groups for files in the `services` group.

## Source Facts
- Files in this group: 130.
- Files with detected feature anchors: 130.
- Files with detected public surface: 130.
- Source lines in this group: 53680.

## Files

### `services/AgentSummary/agentSummary.ts`

- Source: `restored-src/src/services/AgentSummary/agentSummary.ts`
- Lines: 179
- Role: Inference: tool implementation, tool UI, or tool registry support for services/AgentSummary.
- Public surface: line 46 `startAgentSummarization`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 1 | type | `CacheSafeParams` |
| 26 | 0 | constant | `SUMMARY_INTERVAL_MS` |
| 28 | 0 | function | `buildSummaryPrompt` |
| 40 | 1 | interface/type method signature | `Bad` |
| 41 | 1 | interface/type method signature | `Bad` |
| 42 | 1 | interface/type method signature | `Bad` |
| 43 | 1 | interface/type method signature | `Bad` |
| 46 | 0 | export function | `startAgentSummarization` |
| 61 | 1 | async function | `runSummary` |
| 94 | 3 | async function constant | `canUseTool` |
| 157 | 1 | function | `scheduleNext` |
| 162 | 1 | function | `stop` |

### `services/analytics/config.ts`

- Source: `restored-src/src/services/analytics/config.ts`
- Lines: 38
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 19 `isAnalyticsDisabled`; line 36 `isFeedbackSurveyDisabled`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `isAnalyticsDisabled` |
| 36 | 0 | export function | `isFeedbackSurveyDisabled` |

### `services/analytics/datadog.ts`

- Source: `restored-src/src/services/analytics/datadog.ts`
- Lines: 307
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 130 `initializeDatadog`; line 151 `shutdownDatadog`; line 160 `trackDatadogEvent`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `DATADOG_LOGS_ENDPOINT` |
| 14 | 0 | constant | `DATADOG_CLIENT_TOKEN` |
| 15 | 0 | constant | `DEFAULT_FLUSH_INTERVAL_MS` |
| 16 | 0 | constant | `MAX_BATCH_SIZE` |
| 17 | 0 | constant | `NETWORK_TIMEOUT_MS` |
| 19 | 0 | constant | `DATADOG_ALLOWED_EVENTS` |
| 66 | 0 | constant | `TAG_FIELDS` |
| 85 | 0 | function | `camelToSnakeCase` |
| 89 | 0 | type | `DatadogLog` |
| 130 | 0 | export async function constant | `initializeDatadog` |
| 151 | 0 | export async function | `shutdownDatadog` |
| 160 | 0 | export async function | `trackDatadogEvent` |

### `services/analytics/firstPartyEventLogger.ts`

- Source: `restored-src/src/services/analytics/firstPartyEventLogger.ts`
- Lines: 449
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 32 `EventSamplingConfig`; line 43 `getEventSamplingConfig`; line 57 `shouldSampleEvent`; line 116 `shutdown1PEventLogging`; line 141 `is1PEventLoggingEnabled`; line 216 `logEventTo1P`; line 235 `GrowthBookExperimentData`; line 255 `logGrowthBookExperimentTo1P`; line 312 `initialize1PEventLogging`; line 407 `reinitialize1PEventLoggingIfConfigChanged`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export type | `EventSamplingConfig` |
| 38 | 0 | constant | `EVENT_SAMPLING_CONFIG_NAME` |
| 43 | 0 | export function | `getEventSamplingConfig` |
| 57 | 0 | export function | `shouldSampleEvent` |
| 88 | 0 | type | `BatchConfig` |
| 116 | 0 | export async function | `shutdown1PEventLogging` |
| 141 | 0 | export function | `is1PEventLoggingEnabled` |
| 216 | 0 | export function | `logEventTo1P` |
| 235 | 0 | export type | `GrowthBookExperimentData` |
| 255 | 0 | export function | `logGrowthBookExperimentTo1P` |
| 312 | 0 | export function | `initialize1PEventLogging` |
| 407 | 0 | export async function | `reinitialize1PEventLoggingIfConfigChanged` |

### `services/analytics/firstPartyEventLoggingExporter.ts`

- Source: `restored-src/src/services/analytics/firstPartyEventLoggingExporter.ts`
- Lines: 806
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 73 `FirstPartyEventLoggingExporter`
- Internal dependencies: `relative` (17), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | constant | `BATCH_UUID` |
| 41 | 0 | constant | `FILE_PREFIX` |
| 44 | 0 | function | `getStorageDir` |
| 49 | 0 | type | `FirstPartyEventLoggingEvent` |
| 54 | 0 | type | `FirstPartyEventLoggingPayload` |
| 73 | 0 | export class | `FirstPartyEventLoggingExporter` |
| 86 | 1 | object function property | `fn` |
| 142 | 1 | method/function body | `getQueuedEventCount` |
| 148 | 1 | method/function body | `getCurrentBatchFilePath` |
| 210 | 1 | method/function body | `deleteFile` |
| 220 | 1 | method/function body | `retryPreviousBatches` |
| 781 | 0 | function | `getAxiosErrorContext` |

### `services/analytics/growthbook.ts`

- Source: `restored-src/src/services/analytics/growthbook.ts`
- Lines: 1155
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 32 `GrowthBookUserAttributes`; line 139 `onGrowthBookRefresh`; line 199 `hasGrowthBookEnvOverride`; line 227 `getAllGrowthBookFeatures`; line 234 `getGrowthBookConfigOverrides`; line 245 `setGrowthBookConfigOverride`; line 273 `clearGrowthBookConfigOverrides`; line 439 `getApiBaseUrlHost`; line 622 `initializeGrowthBook`; line 719 `getFeatureValue_DEPRECATED`; line 734 `getFeatureValue_CACHED_MAY_BE_STALE`; line 783 `getFeatureValue_CACHED_WITH_REFRESH`; plus 10 more
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export type | `GrowthBookUserAttributes` |
| 139 | 0 | export function | `onGrowthBookRefresh` |
| 199 | 0 | export function | `hasGrowthBookEnvOverride` |
| 227 | 0 | export function | `getAllGrowthBookFeatures` |
| 234 | 0 | export function | `getGrowthBookConfigOverrides` |
| 245 | 0 | export function | `setGrowthBookConfigOverride` |
| 273 | 0 | export function | `clearGrowthBookConfigOverrides` |
| 439 | 0 | export function | `getApiBaseUrlHost` |
| 622 | 0 | export function constant | `initializeGrowthBook` |
| 719 | 0 | export async function | `getFeatureValue_DEPRECATED` |
| 734 | 0 | export function | `getFeatureValue_CACHED_MAY_BE_STALE` |
| 783 | 0 | export function | `getFeatureValue_CACHED_WITH_REFRESH` |

### `services/analytics/index.ts`

- Source: `restored-src/src/services/analytics/index.ts`
- Lines: 173
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 19 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 33 `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED`; line 45 `stripProtoFields`; line 72 `AnalyticsSink`; line 95 `attachAnalyticsSink`; line 133 `logEvent`; line 154 `logEventAsync`; line 170 `_resetForTesting`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 33 | 0 | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 45 | 0 | export function | `stripProtoFields` |
| 61 | 0 | type | `LogEventMetadata` |
| 63 | 0 | type | `QueuedEvent` |
| 72 | 0 | export type | `AnalyticsSink` |
| 81 | 0 | constant | `eventQueue` |
| 84 | 0 | constant | `sink` |
| 95 | 0 | export function | `attachAnalyticsSink` |
| 133 | 0 | export function | `logEvent` |
| 154 | 0 | export async function | `logEventAsync` |
| 170 | 0 | export function | `_resetForTesting` |

### `services/analytics/metadata.ts`

- Source: `restored-src/src/services/analytics/metadata.ts`
- Lines: 973
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 57 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 70 `sanitizeToolNameForAnalytics`; line 86 `isToolDetailsLoggingEnabled`; line 102 `isAnalyticsToolDetailsLoggingEnabled`; line 145 `mcpToolDetailsForAnalytics`; line 176 `extractMcpToolDetails`; line 215 `extractSkillName`; line 291 `extractToolInputForTelemetry`; line 323 `getFileExtensionForAnalytics`; line 372 `getFileExtensionsFromBashCommand`; line 417 `EnvContext`; line 457 `ProcessMetrics`; plus 6 more
- Internal dependencies: `relative` (16), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 57 | 0 | export type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 70 | 0 | export function | `sanitizeToolNameForAnalytics` |
| 86 | 0 | export function | `isToolDetailsLoggingEnabled` |
| 102 | 0 | export function | `isAnalyticsToolDetailsLoggingEnabled` |
| 145 | 0 | export function | `mcpToolDetailsForAnalytics` |
| 176 | 0 | export function | `extractMcpToolDetails` |
| 417 | 0 | export type | `EnvContext` |
| 457 | 0 | export type | `ProcessMetrics` |
| 472 | 0 | export type | `EventMetadata` |
| 501 | 0 | export type | `EnrichMetadataOptions` |
| 749 | 0 | export type | `FirstPartyEventLoggingCoreMetadata` |
| 771 | 0 | export type | `FirstPartyEventLoggingMetadata` |

### `services/analytics/sink.ts`

- Source: `restored-src/src/services/analytics/sink.ts`
- Lines: 114
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 96 `initializeAnalyticsGates`; line 109 `initializeAnalyticsSink`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `LogEventMetadata` |
| 20 | 0 | constant | `DATADOG_GATE_NAME` |
| 23 | 0 | constant | `isDatadogGateEnabled` |
| 29 | 0 | function | `shouldTrackDatadog` |
| 48 | 0 | function | `logEventImpl` |
| 80 | 0 | function | `logEventAsyncImpl` |
| 96 | 0 | export function | `initializeAnalyticsGates` |
| 109 | 0 | export function | `initializeAnalyticsSink` |

### `services/analytics/sinkKillswitch.ts`

- Source: `restored-src/src/services/analytics/sinkKillswitch.ts`
- Lines: 25
- Role: Inference: service-layer implementation for services/analytics.
- Public surface: line 6 `SinkName`; line 18 `isSinkKilled`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `SINK_KILLSWITCH_CONFIG_NAME` |
| 6 | 0 | export type | `SinkName` |
| 18 | 0 | export function | `isSinkKilled` |

### `services/api/adminRequests.ts`

- Source: `restored-src/src/services/api/adminRequests.ts`
- Lines: 119
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 5 `AdminRequestType`; line 7 `AdminRequestStatus`; line 9 `AdminRequestSeatUpgradeDetails`; line 14 `AdminRequestCreateParams`; line 24 `AdminRequest`; line 49 `createAdminRequest`; line 71 `getMyAdminRequests`; line 102 `checkAdminRequestEligibility`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `AdminRequestType` |
| 7 | 0 | export type | `AdminRequestStatus` |
| 9 | 0 | export type | `AdminRequestSeatUpgradeDetails` |
| 14 | 0 | export type | `AdminRequestCreateParams` |
| 24 | 0 | export type | `AdminRequest` |
| 49 | 0 | export async function | `createAdminRequest` |
| 71 | 0 | export async function | `getMyAdminRequests` |
| 94 | 0 | type | `AdminRequestEligibilityResponse` |
| 102 | 0 | export async function | `checkAdminRequestEligibility` |

### `services/api/bootstrap.ts`

- Source: `restored-src/src/services/api/bootstrap.ts`
- Lines: 141
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 114 `fetchBootstrapData`
- Internal dependencies: `relative` (9), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | constant | `bootstrapResponseSchema` |
| 40 | 0 | type | `BootstrapResponse` |
| 42 | 0 | async function | `fetchBootstrapAPI` |
| 114 | 0 | export async function | `fetchBootstrapData` |

### `services/api/claude.ts`

- Source: `restored-src/src/services/api/claude.ts`
- Lines: 3419
- Role: Inference: tool implementation, tool UI, or tool registry support for services/api.
- Public surface: line 272 `getExtraBodyParams`; line 333 `getPromptCachingEnabled`; line 358 `getCacheControl`; line 479 `configureTaskBudgetParams`; line 503 `getAPIMetadata`; line 530 `verifyApiKey`; line 588 `userMessageToMessageParam`; line 633 `assistantMessageToMessageParam`; line 676 `Options`; line 709 `queryModelWithoutStreaming`; line 956 `stripExcessMediaItems`; line 2898 `cleanupStream`; plus 9 more
- Internal dependencies: `relative` (45), `utils` (19), `constants` (2), `bootstrap` (1), `context` (1), `cost-tracker.js` (1), `services` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 272 | 0 | export function | `getExtraBodyParams` |
| 333 | 0 | export function | `getPromptCachingEnabled` |
| 358 | 0 | export function | `getCacheControl` |
| 479 | 0 | export function | `configureTaskBudgetParams` |
| 503 | 0 | export function | `getAPIMetadata` |
| 530 | 0 | export async function | `verifyApiKey` |
| 588 | 0 | export function | `userMessageToMessageParam` |
| 633 | 0 | export function | `assistantMessageToMessageParam` |
| 676 | 0 | export type | `Options` |
| 709 | 0 | export async function | `queryModelWithoutStreaming` |
| 956 | 0 | export function | `stripExcessMediaItems` |
| 2898 | 0 | export function | `cleanupStream` |

### `services/api/client.ts`

- Source: `restored-src/src/services/api/client.ts`
- Lines: 389
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 88 `getAnthropicClient`; line 356 `CLIENT_REQUEST_ID_HEADER`
- Internal dependencies: `utils` (5), `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 73 | 0 | function | `createStderrLogger` |
| 75 | 2 | object function property | `error` |
| 79 | 2 | object function property | `warn` |
| 81 | 2 | object function property | `info` |
| 82 | 2 | object function property | `debug` |
| 88 | 0 | export async function | `getAnthropicClient` |
| 269 | 3 | object function property | `getClient` |
| 270 | 4 | object function property | `getRequestHeaders` |
| 318 | 0 | async function | `configureApiKeyHeaders` |
| 330 | 0 | function | `getCustomHeaders` |
| 356 | 0 | export constant | `CLIENT_REQUEST_ID_HEADER` |
| 358 | 0 | function | `buildFetch` |

### `services/api/dumpPrompts.ts`

- Source: `restored-src/src/services/api/dumpPrompts.ts`
- Lines: 226
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 29 `getLastApiRequests`; line 36 `clearApiRequestCache`; line 40 `clearDumpState`; line 44 `clearAllDumpState`; line 48 `addApiRequestToCache`; line 59 `getDumpPromptsPath`; line 146 `createDumpPromptsFetch`
- Internal dependencies: `relative` (2), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | function | `hashString` |
| 14 | 0 | constant | `MAX_CACHED_REQUESTS` |
| 15 | 0 | constant | `cachedApiRequests` |
| 17 | 0 | type | `DumpState` |
| 27 | 0 | constant | `dumpState` |
| 29 | 0 | export function | `getLastApiRequests` |
| 36 | 0 | export function | `clearApiRequestCache` |
| 40 | 0 | export function | `clearDumpState` |
| 44 | 0 | export function | `clearAllDumpState` |
| 48 | 0 | export function | `addApiRequestToCache` |
| 59 | 0 | export function | `getDumpPromptsPath` |
| 146 | 0 | export function | `createDumpPromptsFetch` |

### `services/api/emptyUsage.ts`

- Source: `restored-src/src/services/api/emptyUsage.ts`
- Lines: 22
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 8 `EMPTY_USAGE`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `EMPTY_USAGE` |

### `services/api/errors.ts`

- Source: `restored-src/src/services/api/errors.ts`
- Lines: 1207
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 54 `API_ERROR_MESSAGE_PREFIX`; line 56 `startsWithApiErrorPrefix`; line 62 `PROMPT_TOO_LONG_ERROR_MESSAGE`; line 64 `isPromptTooLongMessage`; line 85 `parsePromptTooLongTokenCounts`; line 104 `getPromptTooLongTokenGap`; line 133 `isMediaSizeError`; line 147 `isMediaSizeErrorMessage`; line 154 `CREDIT_BALANCE_TOO_LOW_ERROR_MESSAGE`; line 155 `INVALID_API_KEY_ERROR_MESSAGE`; line 156 `INVALID_API_KEY_ERROR_MESSAGE_EXTERNAL`; line 158 `ORG_DISABLED_ERROR_MESSAGE_ENV_KEY_WITH_OAUTH`; plus 20 more
- Internal dependencies: `relative` (10), `utils` (5), `constants` (1), `entrypoints` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 54 | 0 | export constant | `API_ERROR_MESSAGE_PREFIX` |
| 56 | 0 | export function | `startsWithApiErrorPrefix` |
| 62 | 0 | export constant | `PROMPT_TOO_LONG_ERROR_MESSAGE` |
| 64 | 0 | export function | `isPromptTooLongMessage` |
| 85 | 0 | export function | `parsePromptTooLongTokenCounts` |
| 104 | 0 | export function | `getPromptTooLongTokenGap` |
| 133 | 0 | export function | `isMediaSizeError` |
| 147 | 0 | export function | `isMediaSizeErrorMessage` |
| 154 | 0 | export constant | `CREDIT_BALANCE_TOO_LOW_ERROR_MESSAGE` |
| 155 | 0 | export constant | `INVALID_API_KEY_ERROR_MESSAGE` |
| 156 | 0 | export constant | `INVALID_API_KEY_ERROR_MESSAGE_EXTERNAL` |
| 158 | 0 | export constant | `ORG_DISABLED_ERROR_MESSAGE_ENV_KEY_WITH_OAUTH` |

### `services/api/errorUtils.ts`

- Source: `restored-src/src/services/api/errorUtils.ts`
- Lines: 260
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 31 `ConnectionErrorDetails`; line 42 `extractConnectionErrorDetails`; line 94 `getSSLErrorHint`; line 122 `sanitizeAPIError`; line 200 `formatAPIError`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `SSL_ERROR_CODES` |
| 31 | 0 | export type | `ConnectionErrorDetails` |
| 42 | 0 | export function | `extractConnectionErrorDetails` |
| 94 | 0 | export function | `getSSLErrorHint` |
| 107 | 0 | function | `sanitizeMessageHTML` |
| 122 | 0 | export function | `sanitizeAPIError` |
| 144 | 0 | type | `NestedAPIError` |
| 151 | 0 | function | `hasNestedError` |
| 169 | 0 | function | `extractNestedErrorMessage` |
| 200 | 0 | export function | `formatAPIError` |

### `services/api/filesApi.ts`

- Source: `restored-src/src/services/api/filesApi.ts`
- Lines: 748
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 52 `File`; line 60 `FilesApiConfig`; line 72 `DownloadResult`; line 132 `downloadFile`; line 187 `buildDownloadPath`; line 219 `downloadAndSaveFile`; line 317 `downloadSessionFiles`; line 354 `UploadResult`; line 378 `uploadFile`; line 570 `uploadSessionFiles`; line 602 `FileMetadata`; line 617 `listFilesCreatedAfter`; plus 1 more
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 52 | 0 | export type | `File` |
| 60 | 0 | export type | `FilesApiConfig` |
| 72 | 0 | export type | `DownloadResult` |
| 132 | 0 | export async function | `downloadFile` |
| 187 | 0 | export function | `buildDownloadPath` |
| 219 | 0 | export async function | `downloadAndSaveFile` |
| 317 | 0 | export async function | `downloadSessionFiles` |
| 354 | 0 | export type | `UploadResult` |
| 378 | 0 | export async function | `uploadFile` |
| 570 | 0 | export async function | `uploadSessionFiles` |
| 602 | 0 | export type | `FileMetadata` |
| 617 | 0 | export async function | `listFilesCreatedAfter` |

### `services/api/firstTokenDate.ts`

- Source: `restored-src/src/services/api/firstTokenDate.ts`
- Lines: 60
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 12 `fetchAndStoreClaudeCodeFirstTokenDate`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export async function | `fetchAndStoreClaudeCodeFirstTokenDate` |

### `services/api/grove.ts`

- Source: `restored-src/src/services/api/grove.ts`
- Lines: 357
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 25 `AccountSettings`; line 30 `GroveConfig`; line 42 `ApiResult`; line 52 `getGroveSettings`; line 90 `markGroveNoticeViewed`; line 120 `updateGroveSettings`; line 157 `isQualifiedForGrove`; line 232 `getGroveNoticeConfig`; line 284 `calculateShouldShowGrove`; line 323 `checkGroveForNonInteractive`
- Internal dependencies: `relative` (5), `utils` (5), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `GROVE_CACHE_EXPIRATION_MS` |
| 25 | 0 | export type | `AccountSettings` |
| 30 | 0 | export type | `GroveConfig` |
| 42 | 0 | export type | `ApiResult` |
| 52 | 0 | export function constant | `getGroveSettings` |
| 90 | 0 | export async function | `markGroveNoticeViewed` |
| 120 | 0 | export async function | `updateGroveSettings` |
| 157 | 0 | export async function | `isQualifiedForGrove` |
| 198 | 0 | async function | `fetchAndStoreGroveConfig` |
| 232 | 0 | export function constant | `getGroveNoticeConfig` |
| 284 | 0 | export function | `calculateShouldShowGrove` |
| 323 | 0 | export async function | `checkGroveForNonInteractive` |

### `services/api/logging.ts`

- Source: `restored-src/src/services/api/logging.ts`
- Lines: 788
- Role: Inference: tool implementation, tool UI, or tool registry support for services/api.
- Public surface: line 42 `NonNullableUsage`; line 43 `EMPTY_USAGE`; line 46 `GlobalCacheStrategy`; line 171 `logAPIQuery`; line 235 `logAPIError`; line 581 `logAPISuccessAndDuration`
- Internal dependencies: `utils` (8), `relative` (7), `types` (2), `bootstrap` (1), `Tool.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 42 | 0 | type re-export | `NonNullableUsage` |
| 43 | 0 | re-export | `EMPTY_USAGE` |
| 46 | 0 | export type | `GlobalCacheStrategy` |
| 48 | 0 | function | `getErrorMessage` |
| 56 | 0 | type | `KnownGateway` |
| 98 | 0 | constant | `GATEWAY_HOST_SUFFIXES` |
| 107 | 0 | function | `detectGateway` |
| 141 | 0 | function | `getAnthropicEnvMetadata` |
| 164 | 0 | function | `getBuildAgeMinutes` |
| 171 | 0 | export function | `logAPIQuery` |
| 235 | 0 | export function | `logAPIError` |
| 581 | 0 | export function | `logAPISuccessAndDuration` |

### `services/api/metricsOptOut.ts`

- Source: `restored-src/src/services/api/metricsOptOut.ts`
- Lines: 159
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 128 `checkMetricsEnabled`; line 157 `_clearMetricsEnabledCacheForTesting`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `MetricsEnabledResponse` |
| 16 | 0 | type | `MetricsStatus` |
| 22 | 0 | constant | `CACHE_TTL_MS` |
| 27 | 0 | constant | `DISK_CACHE_TTL_MS` |
| 33 | 0 | async function | `_fetchMetricsEnabled` |
| 53 | 0 | async function | `_checkMetricsEnabledAPI` |
| 84 | 0 | constant | `memoizedCheckMetrics` |
| 94 | 0 | async function | `refreshMetricsStatus` |
| 128 | 0 | export async function | `checkMetricsEnabled` |
| 157 | 0 | export function constant | `_clearMetricsEnabledCacheForTesting` |

### `services/api/overageCreditGrant.ts`

- Source: `restored-src/src/services/api/overageCreditGrant.ts`
- Lines: 137
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 9 `OverageCreditGrantInfo`; line 48 `getCachedOverageCreditGrant`; line 61 `invalidateOverageCreditGrantCache`; line 77 `refreshOverageCreditGrantCache`; line 127 `formatGrantAmount`; line 137 `OverageCreditGrantCacheEntry`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `OverageCreditGrantInfo` |
| 17 | 0 | type | `CachedGrantEntry` |
| 22 | 0 | constant | `CACHE_TTL_MS` |
| 29 | 0 | async function | `fetchOverageCreditGrant` |
| 48 | 0 | export function | `getCachedOverageCreditGrant` |
| 61 | 0 | export function | `invalidateOverageCreditGrantCache` |
| 77 | 0 | export async function | `refreshOverageCreditGrantCache` |
| 127 | 0 | export function | `formatGrantAmount` |
| 137 | 0 | type re-export | `OverageCreditGrantCacheEntry` |

### `services/api/promptCacheBreakDetection.ts`

- Source: `restored-src/src/services/api/promptCacheBreakDetection.ts`
- Lines: 727
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 126 `CACHE_TTL_1HOUR_MS`; line 227 `PromptStateSnapshot`; line 247 `recordPromptState`; line 437 `checkResponseForCacheBreak`; line 673 `notifyCacheDeletion`; line 689 `notifyCompaction`; line 700 `cleanupAgentTracking`; line 704 `resetPromptCacheBreakDetection`
- Internal dependencies: `utils` (5), `relative` (2), `types` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | function | `getCacheBreakDiffPath` |
| 28 | 0 | type | `PreviousState` |
| 71 | 0 | type | `PendingChanges` |
| 101 | 0 | constant | `previousStateBySource` |
| 126 | 0 | export constant | `CACHE_TTL_1HOUR_MS` |
| 227 | 0 | export type | `PromptStateSnapshot` |
| 247 | 0 | export function | `recordPromptState` |
| 437 | 0 | export async function | `checkResponseForCacheBreak` |
| 673 | 0 | export function | `notifyCacheDeletion` |
| 689 | 0 | export function | `notifyCompaction` |
| 700 | 0 | export function | `cleanupAgentTracking` |
| 704 | 0 | export function | `resetPromptCacheBreakDetection` |

### `services/api/referral.ts`

- Source: `restored-src/src/services/api/referral.ts`
- Lines: 281
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 26 `fetchReferralEligibility`; line 47 `fetchReferralRedemptions`; line 83 `checkCachedPassesEligibility`; line 139 `formatCreditAmount`; line 150 `getCachedReferrerReward`; line 162 `getCachedRemainingPasses`; line 174 `fetchAndStorePassesEligibility`; line 231 `getCachedOrFetchPassesEligibility`; line 274 `prefetchPassesEligibility`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `CACHE_EXPIRATION_MS` |
| 24 | 0 | constant | `fetchInProgress` |
| 26 | 0 | export async function | `fetchReferralEligibility` |
| 47 | 0 | export async function | `fetchReferralRedemptions` |
| 71 | 0 | function | `shouldCheckForPasses` |
| 83 | 0 | export function | `checkCachedPassesEligibility` |
| 139 | 0 | export function | `formatCreditAmount` |
| 150 | 0 | export function | `getCachedReferrerReward` |
| 162 | 0 | export function | `getCachedRemainingPasses` |
| 174 | 0 | export async function | `fetchAndStorePassesEligibility` |
| 231 | 0 | export async function | `getCachedOrFetchPassesEligibility` |
| 274 | 0 | export async function | `prefetchPassesEligibility` |

### `services/api/sessionIngress.ts`

- Source: `restored-src/src/services/api/sessionIngress.ts`
- Lines: 514
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 193 `appendSessionLog`; line 217 `getSessionLogs`; line 246 `getSessionLogsViaOAuth`; line 291 `getTeleportEvents`; line 502 `clearSession`; line 511 `clearAllSessions`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | interface | `SessionIngressError` |
| 23 | 0 | constant | `lastUuidMap` |
| 25 | 0 | constant | `MAX_RETRIES` |
| 26 | 0 | constant | `BASE_DELAY_MS` |
| 42 | 0 | function | `getOrCreateSequentialAppend` |
| 193 | 0 | export async function | `appendSessionLog` |
| 217 | 0 | export async function | `getSessionLogs` |
| 246 | 0 | export async function | `getSessionLogsViaOAuth` |
| 267 | 0 | type | `TeleportEventsResponse` |
| 291 | 0 | export async function | `getTeleportEvents` |
| 502 | 0 | export function | `clearSession` |
| 511 | 0 | export function | `clearAllSessions` |

### `services/api/ultrareviewQuota.ts`

- Source: `restored-src/src/services/api/ultrareviewQuota.ts`
- Lines: 38
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 7 `UltrareviewQuotaResponse`; line 19 `fetchUltrareviewQuota`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `UltrareviewQuotaResponse` |
| 19 | 0 | export async function | `fetchUltrareviewQuota` |

### `services/api/usage.ts`

- Source: `restored-src/src/services/api/usage.ts`
- Lines: 63
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 12 `RateLimit`; line 17 `ExtraUsage`; line 24 `Utilization`; line 33 `fetchUtilization`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `RateLimit` |
| 17 | 0 | export type | `ExtraUsage` |
| 24 | 0 | export type | `Utilization` |
| 33 | 0 | export async function | `fetchUtilization` |

### `services/api/withRetry.ts`

- Source: `restored-src/src/services/api/withRetry.ts`
- Lines: 822
- Role: Inference: API client or API data helper for services/api.
- Public surface: line 55 `BASE_DELAY_MS`; line 120 `RetryContext`; line 144 `CannotRetryError`; line 160 `FallbackTriggeredError`; line 530 `getRetryDelay`; line 550 `parseMaxTokensContextOverflowError`; line 610 `is529Error`; line 789 `getDefaultMaxRetries`
- Internal dependencies: `relative` (13), `utils` (5), `constants` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 50 | 0 | function constant | `abortError` |
| 52 | 0 | constant | `DEFAULT_MAX_RETRIES` |
| 53 | 0 | constant | `FLOOR_OUTPUT_TOKENS` |
| 55 | 0 | export constant | `BASE_DELAY_MS` |
| 120 | 0 | export interface | `RetryContext` |
| 127 | 0 | interface | `RetryOptions` |
| 144 | 0 | export class | `CannotRetryError` |
| 160 | 0 | export class | `FallbackTriggeredError` |
| 530 | 0 | export function | `getRetryDelay` |
| 550 | 0 | export function | `parseMaxTokensContextOverflowError` |
| 610 | 0 | export function | `is529Error` |
| 789 | 0 | export function | `getDefaultMaxRetries` |

### `services/autoDream/autoDream.ts`

- Source: `restored-src/src/services/autoDream/autoDream.ts`
- Lines: 324
- Role: Inference: tool implementation, tool UI, or tool registry support for services/autoDream.
- Public surface: line 122 `initAutoDream`; line 319 `executeAutoDream`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 56 | 0 | constant | `SESSION_SCAN_INTERVAL_MS` |
| 58 | 0 | type | `AutoDreamConfig` |
| 63 | 0 | constant | `DEFAULTS` |
| 73 | 0 | function | `getConfig` |
| 95 | 0 | function | `isGateOpen` |
| 105 | 0 | function | `isForced` |
| 109 | 0 | type | `AppendSystemMessageFn` |
| 122 | 0 | export function | `initAutoDream` |
| 140 | 2 | function constant | `hoursSince` |
| 281 | 0 | function | `makeDreamProgressWatcher` |
| 319 | 0 | export async function | `executeAutoDream` |

### `services/autoDream/config.ts`

- Source: `restored-src/src/services/autoDream/config.ts`
- Lines: 21
- Role: Inference: service-layer implementation for services/autoDream.
- Public surface: line 13 `isAutoDreamEnabled`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `isAutoDreamEnabled` |

### `services/autoDream/consolidationLock.ts`

- Source: `restored-src/src/services/autoDream/consolidationLock.ts`
- Lines: 140
- Role: Inference: service-layer implementation for services/autoDream.
- Public surface: line 29 `readLastConsolidatedAt`; line 46 `tryAcquireConsolidationLock`; line 91 `rollbackConsolidationLock`; line 118 `listSessionsTouchedSince`; line 130 `recordConsolidation`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `LOCK_FILE` |
| 19 | 0 | constant | `HOLDER_STALE_MS` |
| 21 | 0 | function | `lockPath` |
| 29 | 0 | export async function | `readLastConsolidatedAt` |
| 46 | 0 | export async function | `tryAcquireConsolidationLock` |
| 91 | 0 | export async function | `rollbackConsolidationLock` |
| 118 | 0 | export async function | `listSessionsTouchedSince` |
| 130 | 0 | export async function | `recordConsolidation` |

### `services/autoDream/consolidationPrompt.ts`

- Source: `restored-src/src/services/autoDream/consolidationPrompt.ts`
- Lines: 65
- Role: Inference: service-layer implementation for services/autoDream.
- Public surface: line 10 `buildConsolidationPrompt`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `buildConsolidationPrompt` |

### `services/awaySummary.ts`

- Source: `restored-src/src/services/awaySummary.ts`
- Lines: 74
- Role: Inference: tool implementation, tool UI, or tool registry support for services.
- Public surface: line 29 `generateAwaySummary`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `RECENT_MESSAGE_WINDOW` |
| 18 | 0 | function | `buildAwaySummaryPrompt` |
| 29 | 0 | export async function | `generateAwaySummary` |
| 48 | 4 | object function property | `getToolPermissionContext` |

### `services/claudeAiLimits.ts`

- Source: `restored-src/src/services/claudeAiLimits.ts`
- Lines: 515
- Role: Inference: service-layer implementation for services.
- Public surface: line 21 `getRateLimitErrorMessage`; line 21 `getRateLimitWarning`; line 21 `getUsingOverageText`; line 36 `RateLimitType`; line 87 `getRateLimitDisplayName`; line 107 `OverageDisabledReason`; line 122 `ClaudeAILimits`; line 139 `currentLimits`; line 160 `getRawUtilization`; line 182 `statusListeners`; line 184 `emitStatusChange`; line 220 `checkQuotaStatus`; plus 2 more
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | type | `QuotaStatus` |
| 29 | 0 | type | `RateLimitType` |
| 87 | 0 | export function | `getRateLimitDisplayName` |
| 107 | 0 | export type | `OverageDisabledReason` |
| 122 | 0 | export type | `ClaudeAILimits` |
| 139 | 0 | export constant | `currentLimits` |
| 160 | 0 | export function | `getRawUtilization` |
| 182 | 0 | export constant | `statusListeners` |
| 184 | 0 | export function | `emitStatusChange` |
| 220 | 0 | export async function | `checkQuotaStatus` |
| 454 | 0 | export function | `extractQuotaStatusFromHeaders` |
| 487 | 0 | export function | `extractQuotaStatusFromError` |

### `services/claudeAiLimitsHook.ts`

- Source: `restored-src/src/services/claudeAiLimitsHook.ts`
- Lines: 23
- Role: Inference: React component or UI helper for services.
- Public surface: line 8 `useClaudeAiLimits`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `ClaudeAILimits` |
| 8 | 0 | export function | `useClaudeAiLimits` |
| 11 | 1 | method/function body | `useEffect` |
| 12 | 2 | function constant | `listener` |

### `services/compact/apiMicrocompact.ts`

- Source: `restored-src/src/services/compact/apiMicrocompact.ts`
- Lines: 153
- Role: Inference: tool implementation, tool UI, or tool registry support for services/compact.
- Public surface: line 35 `ContextEditStrategy`; line 59 `ContextManagementConfig`; line 64 `getAPIContextManagement`
- Internal dependencies: `tools` (8), `relative` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `DEFAULT_MAX_INPUT_TOKENS` |
| 17 | 0 | constant | `DEFAULT_TARGET_INPUT_TOKENS` |
| 19 | 0 | constant | `TOOLS_CLEARABLE_RESULTS` |
| 28 | 0 | constant | `TOOLS_CLEARABLE_USES` |
| 35 | 0 | export type | `ContextEditStrategy` |
| 59 | 0 | export type | `ContextManagementConfig` |
| 64 | 0 | export function | `getAPIContextManagement` |

### `services/compact/autoCompact.ts`

- Source: `restored-src/src/services/compact/autoCompact.ts`
- Lines: 351
- Role: Inference: tool implementation, tool UI, or tool registry support for services/compact.
- Public surface: line 33 `getEffectiveContextWindowSize`; line 51 `AutoCompactTrackingState`; line 62 `AUTOCOMPACT_BUFFER_TOKENS`; line 63 `WARNING_THRESHOLD_BUFFER_TOKENS`; line 64 `ERROR_THRESHOLD_BUFFER_TOKENS`; line 65 `MANUAL_COMPACT_BUFFER_TOKENS`; line 72 `getAutoCompactThreshold`; line 93 `calculateTokenWarningState`; line 147 `isAutoCompactEnabled`; line 160 `shouldAutoCompact`; line 241 `autoCompactIfNeeded`
- Internal dependencies: `relative` (20), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | constant | `MAX_OUTPUT_TOKENS_FOR_SUMMARY` |
| 33 | 0 | export function | `getEffectiveContextWindowSize` |
| 51 | 0 | export type | `AutoCompactTrackingState` |
| 62 | 0 | export constant | `AUTOCOMPACT_BUFFER_TOKENS` |
| 63 | 0 | export constant | `WARNING_THRESHOLD_BUFFER_TOKENS` |
| 64 | 0 | export constant | `ERROR_THRESHOLD_BUFFER_TOKENS` |
| 65 | 0 | export constant | `MANUAL_COMPACT_BUFFER_TOKENS` |
| 72 | 0 | export function | `getAutoCompactThreshold` |
| 93 | 0 | export function | `calculateTokenWarningState` |
| 147 | 0 | export function | `isAutoCompactEnabled` |
| 160 | 0 | export async function | `shouldAutoCompact` |
| 241 | 0 | export async function | `autoCompactIfNeeded` |

### `services/compact/compact.ts`

- Source: `restored-src/src/services/compact/compact.ts`
- Lines: 1705
- Role: Inference: tool implementation, tool UI, or tool registry support for services/compact.
- Public surface: line 122 `POST_COMPACT_MAX_FILES_TO_RESTORE`; line 123 `POST_COMPACT_TOKEN_BUDGET`; line 124 `POST_COMPACT_MAX_TOKENS_PER_FILE`; line 129 `POST_COMPACT_MAX_TOKENS_PER_SKILL`; line 130 `POST_COMPACT_SKILLS_TOKEN_BUDGET`; line 145 `stripImagesFromMessages`; line 211 `stripReinjectedAttachments`; line 225 `ERROR_MESSAGE_NOT_ENOUGH_MESSAGES`; line 243 `truncateHeadForPTLRetry`; line 293 `ERROR_MESSAGE_PROMPT_TOO_LONG`; line 295 `ERROR_MESSAGE_USER_ABORT`; line 296 `ERROR_MESSAGE_INCOMPLETE_RESPONSE`; plus 13 more
- Internal dependencies: `relative` (44), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 122 | 0 | export constant | `POST_COMPACT_MAX_FILES_TO_RESTORE` |
| 123 | 0 | export constant | `POST_COMPACT_TOKEN_BUDGET` |
| 124 | 0 | export constant | `POST_COMPACT_MAX_TOKENS_PER_FILE` |
| 129 | 0 | export constant | `POST_COMPACT_MAX_TOKENS_PER_SKILL` |
| 130 | 0 | export constant | `POST_COMPACT_SKILLS_TOKEN_BUDGET` |
| 145 | 0 | export function | `stripImagesFromMessages` |
| 211 | 0 | export function | `stripReinjectedAttachments` |
| 225 | 0 | export constant | `ERROR_MESSAGE_NOT_ENOUGH_MESSAGES` |
| 243 | 0 | export function | `truncateHeadForPTLRetry` |
| 293 | 0 | export constant | `ERROR_MESSAGE_PROMPT_TOO_LONG` |
| 299 | 0 | export interface | `CompactionResult` |
| 317 | 0 | export type | `RecompactionInfo` |

### `services/compact/compactWarningHook.ts`

- Source: `restored-src/src/services/compact/compactWarningHook.ts`
- Lines: 16
- Role: Inference: React component or UI helper for services/compact.
- Public surface: line 11 `useCompactWarningSuppression`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `useCompactWarningSuppression` |

### `services/compact/compactWarningState.ts`

- Source: `restored-src/src/services/compact/compactWarningState.ts`
- Lines: 18
- Role: Inference: service-layer implementation for services/compact.
- Public surface: line 8 `compactWarningStore`; line 11 `suppressCompactWarning`; line 16 `clearCompactWarningSuppression`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `compactWarningStore` |
| 11 | 0 | export function | `suppressCompactWarning` |
| 16 | 0 | export function | `clearCompactWarningSuppression` |

### `services/compact/grouping.ts`

- Source: `restored-src/src/services/compact/grouping.ts`
- Lines: 63
- Role: Inference: service-layer implementation for services/compact.
- Public surface: line 22 `groupMessagesByApiRound`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export function | `groupMessagesByApiRound` |

### `services/compact/microCompact.ts`

- Source: `restored-src/src/services/compact/microCompact.ts`
- Lines: 530
- Role: Inference: tool implementation, tool UI, or tool registry support for services/compact.
- Public surface: line 36 `TIME_BASED_MC_CLEARED_MESSAGE`; line 88 `consumePendingCacheEdits`; line 100 `getPinnedCacheEdits`; line 111 `pinCacheEdits`; line 124 `markToolsSentToAPIState`; line 130 `resetMicrocompactState`; line 164 `estimateMessageTokens`; line 207 `PendingCacheEdits`; line 215 `MicrocompactResult`; line 253 `microcompactMessages`; line 422 `evaluateTimeBasedTrigger`
- Internal dependencies: `relative` (20)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export constant | `TIME_BASED_MC_CLEARED_MESSAGE` |
| 38 | 0 | constant | `IMAGE_MAX_TOKEN_SIZE` |
| 88 | 0 | export function | `consumePendingCacheEdits` |
| 100 | 0 | export function | `getPinnedCacheEdits` |
| 111 | 0 | export function | `pinCacheEdits` |
| 124 | 0 | export function | `markToolsSentToAPIState` |
| 130 | 0 | export function | `resetMicrocompactState` |
| 164 | 0 | export function | `estimateMessageTokens` |
| 207 | 0 | export type | `PendingCacheEdits` |
| 215 | 0 | export type | `MicrocompactResult` |
| 253 | 0 | export async function | `microcompactMessages` |
| 422 | 0 | export function | `evaluateTimeBasedTrigger` |

### `services/compact/postCompactCleanup.ts`

- Source: `restored-src/src/services/compact/postCompactCleanup.ts`
- Lines: 77
- Role: Inference: tool implementation, tool UI, or tool registry support for services/compact.
- Public surface: line 31 `runPostCompactCleanup`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | export function | `runPostCompactCleanup` |

### `services/compact/prompt.ts`

- Source: `restored-src/src/services/compact/prompt.ts`
- Lines: 374
- Role: Inference: service-layer implementation for services/compact.
- Public surface: line 274 `getPartialCompactPrompt`; line 293 `getCompactPrompt`; line 311 `formatCompactSummary`; line 337 `getCompactUserSummaryMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `proactiveModule` |
| 19 | 0 | constant | `NO_TOOLS_PREAMBLE` |
| 31 | 0 | constant | `DETAILED_ANALYSIS_INSTRUCTION_BASE` |
| 46 | 0 | constant | `DETAILED_ANALYSIS_INSTRUCTION_PARTIAL` |
| 61 | 0 | constant | `BASE_COMPACT_PROMPT` |
| 145 | 0 | constant | `PARTIAL_COMPACT_PROMPT` |
| 208 | 0 | constant | `PARTIAL_COMPACT_UP_TO_PROMPT` |
| 269 | 0 | constant | `NO_TOOLS_TRAILER` |
| 274 | 0 | export function | `getPartialCompactPrompt` |
| 293 | 0 | export function | `getCompactPrompt` |
| 311 | 0 | export function | `formatCompactSummary` |
| 337 | 0 | export function | `getCompactUserSummaryMessage` |

### `services/compact/sessionMemoryCompact.ts`

- Source: `restored-src/src/services/compact/sessionMemoryCompact.ts`
- Lines: 630
- Role: Inference: service-layer implementation for services/compact.
- Public surface: line 47 `SessionMemoryCompactConfig`; line 57 `DEFAULT_SM_COMPACT_CONFIG`; line 74 `setSessionMemoryCompactConfig`; line 86 `getSessionMemoryCompactConfig`; line 93 `resetSessionMemoryCompactConfig`; line 135 `hasTextBlocks`; line 232 `adjustIndexToPreserveAPIInvariants`; line 324 `calculateMessagesToKeepIndex`; line 403 `shouldUseSessionMemoryCompaction`; line 514 `trySessionMemoryCompaction`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 47 | 0 | export type | `SessionMemoryCompactConfig` |
| 57 | 0 | export constant | `DEFAULT_SM_COMPACT_CONFIG` |
| 64 | 0 | constant | `smCompactConfig` |
| 69 | 0 | constant | `configInitialized` |
| 74 | 0 | export function | `setSessionMemoryCompactConfig` |
| 86 | 0 | export function | `getSessionMemoryCompactConfig` |
| 93 | 0 | export function | `resetSessionMemoryCompactConfig` |
| 135 | 0 | export function | `hasTextBlocks` |
| 232 | 0 | export function | `adjustIndexToPreserveAPIInvariants` |
| 324 | 0 | export function | `calculateMessagesToKeepIndex` |
| 403 | 0 | export function | `shouldUseSessionMemoryCompaction` |
| 514 | 0 | export async function | `trySessionMemoryCompaction` |

### `services/compact/timeBasedMCConfig.ts`

- Source: `restored-src/src/services/compact/timeBasedMCConfig.ts`
- Lines: 43
- Role: Inference: service-layer implementation for services/compact.
- Public surface: line 18 `TimeBasedMCConfig`; line 36 `getTimeBasedMCConfig`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `TimeBasedMCConfig` |
| 30 | 0 | constant | `TIME_BASED_MC_CONFIG_DEFAULTS` |
| 36 | 0 | export function | `getTimeBasedMCConfig` |

### `services/diagnosticTracking.ts`

- Source: `restored-src/src/services/diagnosticTracking.ts`
- Lines: 397
- Role: Inference: service-layer implementation for services.
- Public surface: line 14 `Diagnostic`; line 25 `DiagnosticFile`; line 30 `DiagnosticTrackingService`; line 397 `diagnosticTracker`
- Internal dependencies: `relative` (6), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | class | `DiagnosticsTrackingError` |
| 12 | 0 | constant | `MAX_DIAGNOSTICS_SUMMARY_CHARS` |
| 14 | 0 | export interface | `Diagnostic` |
| 25 | 0 | export interface | `DiagnosticFile` |
| 30 | 0 | export class | `DiagnosticTrackingService` |
| 44 | 1 | method/function body | `getInstance` |
| 51 | 1 | method/function body | `initialize` |
| 61 | 1 | method/function body | `shutdown` |
| 72 | 1 | method/function body | `reset` |
| 78 | 1 | method/function body | `normalizeFileUri` |
| 103 | 1 | method/function body | `ensureFileOpened` |
| 397 | 1 | export constant | `diagnosticTracker` |

### `services/extractMemories/extractMemories.ts`

- Source: `restored-src/src/services/extractMemories/extractMemories.ts`
- Lines: 615
- Role: Inference: tool implementation, tool UI, or tool registry support for services/extractMemories.
- Public surface: line 171 `createAutoMemCanUseTool`; line 296 `initExtractMemories`; line 598 `executeExtractMemories`; line 611 `drainPendingExtraction`
- Internal dependencies: `relative` (25)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 65 | 0 | constant | `teamMemPaths` |
| 78 | 0 | function | `isModelVisibleMessage` |
| 82 | 0 | function | `countModelVisibleMessagesSince` |
| 121 | 0 | function | `hasMemoryWritesSince` |
| 154 | 0 | function | `denyAutoMemTool` |
| 171 | 0 | export function | `createAutoMemCanUseTool` |
| 232 | 0 | function | `getWrittenFilePath` |
| 251 | 0 | function | `extractWrittenPaths` |
| 275 | 0 | type | `AppendSystemMessageFn` |
| 296 | 0 | export function | `initExtractMemories` |
| 598 | 0 | export async function | `executeExtractMemories` |
| 611 | 0 | export async function | `drainPendingExtraction` |

### `services/extractMemories/prompts.ts`

- Source: `restored-src/src/services/extractMemories/prompts.ts`
- Lines: 154
- Role: Inference: tool implementation, tool UI, or tool registry support for services/extractMemories.
- Public surface: line 50 `buildExtractAutoOnlyPrompt`; line 101 `buildExtractCombinedPrompt`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | function | `opener` |
| 50 | 0 | export function | `buildExtractAutoOnlyPrompt` |
| 101 | 0 | export function | `buildExtractCombinedPrompt` |

### `services/internalLogging.ts`

- Source: `restored-src/src/services/internalLogging.ts`
- Lines: 90
- Role: Inference: tool implementation, tool UI, or tool registry support for services.
- Public surface: line 35 `getContainerId`; line 71 `logPermissionContextForAnts`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 17 | 0 | async function constant | `getKubernetesNamespace` |
| 35 | 0 | export async function constant | `getContainerId` |
| 43 | 2 | function constant | `mountinfo` |
| 71 | 0 | export async function | `logPermissionContextForAnts` |

### `services/lsp/config.ts`

- Source: `restored-src/src/services/lsp/config.ts`
- Lines: 79
- Role: Inference: service-layer implementation for services/lsp.
- Public surface: line 15 `getAllLspServers`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export async function | `getAllLspServers` |

### `services/lsp/LSPClient.ts`

- Source: `restored-src/src/services/lsp/LSPClient.ts`
- Lines: 447
- Role: Inference: service-layer implementation for services/lsp.
- Public surface: line 21 `LSPClient`; line 51 `createLSPClient`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `MessageConnection` |
| 21 | 0 | export type | `LSPClient` |
| 32 | 1 | object function property | `initialize` |
| 34 | 1 | object function property | `sendNotification` |
| 35 | 1 | object function property | `onNotification` |
| 38 | 1 | object function property | `handler` |
| 40 | 1 | object function property | `stop` |
| 51 | 0 | export function | `createLSPClient` |
| 66 | 2 | object function property | `handler` |
| 70 | 2 | object function property | `handler` |
| 73 | 1 | function | `checkStartFailed` |
| 80 | 2 | get accessor | `capabilities` |

### `services/lsp/LSPDiagnosticRegistry.ts`

- Source: `restored-src/src/services/lsp/LSPDiagnosticRegistry.ts`
- Lines: 386
- Role: Inference: service-layer implementation for services/lsp.
- Public surface: line 12 `PendingLSPDiagnostic`; line 65 `registerPendingLSPDiagnostic`; line 193 `checkForLSPDiagnostics`; line 346 `clearAllLSPDiagnostics`; line 357 `resetAllLSPDiagnosticState`; line 372 `clearDeliveredDiagnosticsForFile`; line 384 `getPendingLSPDiagnosticCount`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `PendingLSPDiagnostic` |
| 42 | 0 | constant | `MAX_DIAGNOSTICS_PER_FILE` |
| 43 | 0 | constant | `MAX_TOTAL_DIAGNOSTICS` |
| 46 | 0 | constant | `MAX_DELIVERED_FILES` |
| 49 | 0 | constant | `pendingDiagnostics` |
| 54 | 0 | constant | `deliveredDiagnostics` |
| 65 | 0 | export function | `registerPendingLSPDiagnostic` |
| 193 | 0 | export function | `checkForLSPDiagnostics` |
| 346 | 0 | export function | `clearAllLSPDiagnostics` |
| 357 | 0 | export function | `resetAllLSPDiagnosticState` |
| 372 | 0 | export function | `clearDeliveredDiagnosticsForFile` |
| 384 | 0 | export function | `getPendingLSPDiagnosticCount` |

### `services/lsp/LSPServerInstance.ts`

- Source: `restored-src/src/services/lsp/LSPServerInstance.ts`
- Lines: 511
- Role: Inference: service-layer implementation for services/lsp.
- Public surface: line 33 `LSPServerInstance`; line 90 `createLSPServerInstance`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `LSP_ERROR_CONTENT_MODIFIED` |
| 22 | 0 | constant | `MAX_RETRIES_FOR_TRANSIENT_ERRORS` |
| 28 | 0 | constant | `RETRY_BASE_DELAY_MS` |
| 33 | 0 | export type | `LSPServerInstance` |
| 47 | 1 | interface/type method signature | `start` |
| 49 | 1 | interface/type method signature | `stop` |
| 51 | 1 | interface/type method signature | `restart` |
| 53 | 1 | interface/type method signature | `isHealthy` |
| 55 | 1 | interface/type method signature | `sendRequest` |
| 57 | 1 | interface/type method signature | `sendNotification` |
| 90 | 0 | export function | `createLSPServerInstance` |
| 499 | 0 | function | `withTimeout` |

### `services/lsp/LSPServerManager.ts`

- Source: `restored-src/src/services/lsp/LSPServerManager.ts`
- Lines: 420
- Role: Inference: service-layer implementation for services/lsp.
- Public surface: line 16 `LSPServerManager`; line 59 `createLSPServerManager`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `LSPServerInstance` |
| 16 | 0 | export type | `LSPServerManager` |
| 18 | 1 | interface/type method signature | `initialize` |
| 20 | 1 | interface/type method signature | `shutdown` |
| 22 | 1 | interface/type method signature | `getServerForFile` |
| 24 | 1 | interface/type method signature | `ensureServerStarted` |
| 32 | 1 | interface/type method signature | `getAllServers` |
| 34 | 1 | interface/type method signature | `openFile` |
| 36 | 1 | interface/type method signature | `changeFile` |
| 38 | 1 | interface/type method signature | `saveFile` |
| 40 | 1 | interface/type method signature | `closeFile` |
| 59 | 0 | export function | `createLSPServerManager` |

### `services/lsp/manager.ts`

- Source: `restored-src/src/services/lsp/manager.ts`
- Lines: 289
- Role: Inference: service-layer implementation for services/lsp.
- Public surface: line 48 `_resetLspManagerForTesting`; line 63 `getLspServerManager`; line 76 `getInitializationStatus`; line 100 `isLspConnected`; line 121 `waitForInitialization`; line 145 `initializeLspServerManager`; line 226 `reinitializeLspServerManager`; line 267 `shutdownLspServerManager`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 1 | type | `LSPServerManager` |
| 14 | 0 | type | `InitializationState` |
| 25 | 0 | constant | `initializationState` |
| 35 | 0 | constant | `initializationGeneration` |
| 48 | 0 | export function | `_resetLspManagerForTesting` |
| 63 | 0 | export function | `getLspServerManager` |
| 76 | 0 | export function | `getInitializationStatus` |
| 100 | 0 | export function | `isLspConnected` |
| 121 | 0 | export async function | `waitForInitialization` |
| 145 | 0 | export function | `initializeLspServerManager` |
| 226 | 0 | export function | `reinitializeLspServerManager` |
| 267 | 0 | export async function | `shutdownLspServerManager` |

### `services/lsp/passiveFeedback.ts`

- Source: `restored-src/src/services/lsp/passiveFeedback.ts`
- Lines: 328
- Role: Inference: service-layer implementation for services/lsp.
- Public surface: line 43 `formatDiagnosticsForAttachment`; line 105 `HandlerRegistrationResult`; line 125 `registerLSPNotificationHandlers`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | function | `mapLSPSeverity` |
| 43 | 0 | export function | `formatDiagnosticsForAttachment` |
| 105 | 0 | export type | `HandlerRegistrationResult` |
| 125 | 0 | export function | `registerLSPNotificationHandlers` |

### `services/MagicDocs/magicDocs.ts`

- Source: `restored-src/src/services/MagicDocs/magicDocs.ts`
- Lines: 254
- Role: Inference: tool implementation, tool UI, or tool registry support for services/MagicDocs.
- Public surface: line 44 `clearTrackedMagicDocs`; line 52 `detectMagicDocHeader`; line 87 `registerMagicDoc`; line 242 `initMagicDocs`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 1 | type | `Output` |
| 33 | 0 | constant | `MAGIC_DOC_HEADER_PATTERN` |
| 35 | 0 | constant | `ITALICS_PATTERN` |
| 38 | 0 | type | `MagicDocInfo` |
| 42 | 0 | constant | `trackedMagicDocs` |
| 44 | 0 | export function | `clearTrackedMagicDocs` |
| 52 | 0 | export function | `detectMagicDocHeader` |
| 87 | 0 | export function | `registerMagicDoc` |
| 99 | 0 | function | `getMagicDocsAgent` |
| 114 | 0 | async function | `updateMagicDoc` |
| 217 | 0 | constant | `updateMagicDocs` |
| 242 | 0 | export async function | `initMagicDocs` |

### `services/MagicDocs/prompts.ts`

- Source: `restored-src/src/services/MagicDocs/prompts.ts`
- Lines: 127
- Role: Inference: service-layer implementation for services/MagicDocs.
- Public surface: line 98 `buildMagicDocsUpdatePrompt`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `getUpdatePromptTemplate` |
| 66 | 0 | async function | `loadMagicDocsPrompt` |
| 81 | 0 | function | `substituteVariables` |
| 98 | 0 | export async function | `buildMagicDocsUpdatePrompt` |

### `services/mcp/auth.ts`

- Source: `restored-src/src/services/mcp/auth.ts`
- Lines: 2465
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 157 `normalizeOAuthErrorBody`; line 313 `AuthenticationCancelledError`; line 325 `getServerKey`; line 349 `hasMcpDiscoveryButNoToken`; line 467 `revokeServerTokens`; line 620 `clearServerTokensFromLocalStorage`; line 847 `performMCPOAuthFlow`; line 1354 `wrapFetchWithStepUpDetection`; line 1376 `ClaudeAuthProvider`; line 2362 `readClientSecret`; line 2399 `saveMcpClientSecret`; line 2416 `clearMcpClientConfig`; plus 1 more
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 157 | 0 | export async function | `normalizeOAuthErrorBody` |
| 313 | 0 | export class | `AuthenticationCancelledError` |
| 325 | 0 | export function | `getServerKey` |
| 349 | 0 | export function | `hasMcpDiscoveryButNoToken` |
| 467 | 0 | export async function | `revokeServerTokens` |
| 620 | 0 | export function | `clearServerTokensFromLocalStorage` |
| 847 | 0 | export async function | `performMCPOAuthFlow` |
| 1354 | 0 | export function | `wrapFetchWithStepUpDetection` |
| 1376 | 0 | export class | `ClaudeAuthProvider` |
| 2362 | 0 | export async function | `readClientSecret` |
| 2399 | 0 | export function | `saveMcpClientSecret` |
| 2416 | 0 | export function | `clearMcpClientConfig` |

### `services/mcp/channelAllowlist.ts`

- Source: `restored-src/src/services/mcp/channelAllowlist.ts`
- Lines: 76
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 23 `ChannelAllowlistEntry`; line 37 `getChannelAllowlist`; line 51 `isChannelsEnabled`; line 67 `isChannelAllowlisted`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export type | `ChannelAllowlistEntry` |
| 28 | 0 | constant | `ChannelAllowlistSchema` |
| 37 | 0 | export function | `getChannelAllowlist` |
| 51 | 0 | export function | `isChannelsEnabled` |
| 67 | 0 | export function | `isChannelAllowlisted` |

### `services/mcp/channelNotification.ts`

- Source: `restored-src/src/services/mcp/channelNotification.ts`
- Lines: 316
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 37 `ChannelMessageNotificationSchema`; line 62 `CHANNEL_PERMISSION_METHOD`; line 64 `ChannelPermissionNotificationSchema`; line 85 `CHANNEL_PERMISSION_REQUEST_METHOD`; line 87 `ChannelPermissionRequestParams`; line 106 `wrapChannelMessage`; line 127 `getEffectiveChannelAllowlist`; line 140 `ChannelGateResult`; line 161 `findChannelEntry`; line 191 `gateChannelServer`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 1 | type | `ChannelAllowlistEntry` |
| 37 | 0 | export constant | `ChannelMessageNotificationSchema` |
| 62 | 0 | export constant | `CHANNEL_PERMISSION_METHOD` |
| 64 | 0 | export constant | `ChannelPermissionNotificationSchema` |
| 85 | 0 | export constant | `CHANNEL_PERMISSION_REQUEST_METHOD` |
| 87 | 0 | export type | `ChannelPermissionRequestParams` |
| 104 | 0 | constant | `SAFE_META_KEY` |
| 106 | 0 | export function | `wrapChannelMessage` |
| 127 | 0 | export function | `getEffectiveChannelAllowlist` |
| 140 | 0 | export type | `ChannelGateResult` |
| 161 | 0 | export function | `findChannelEntry` |
| 191 | 0 | export function | `gateChannelServer` |

### `services/mcp/channelPermissions.ts`

- Source: `restored-src/src/services/mcp/channelPermissions.ts`
- Lines: 240
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 36 `isChannelPermissionRelayEnabled`; line 40 `ChannelPermissionResponse`; line 46 `ChannelPermissionCallbacks`; line 75 `PERMISSION_REPLY_RE`; line 140 `shortRequestId`; line 160 `truncateForPreview`; line 177 `filterPermissionRelayClients`; line 209 `createChannelPermissionCallbacks`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export function | `isChannelPermissionRelayEnabled` |
| 40 | 0 | export type | `ChannelPermissionResponse` |
| 46 | 0 | export type | `ChannelPermissionCallbacks` |
| 50 | 1 | object function property | `handler` |
| 75 | 0 | export constant | `PERMISSION_REPLY_RE` |
| 78 | 0 | constant | `ID_ALPHABET` |
| 85 | 0 | constant | `ID_AVOID_SUBSTRINGS` |
| 112 | 0 | function | `hashToId` |
| 140 | 0 | export function | `shortRequestId` |
| 160 | 0 | export function | `truncateForPreview` |
| 177 | 0 | export function | `filterPermissionRelayClients` |
| 209 | 0 | export function | `createChannelPermissionCallbacks` |

### `services/mcp/claudeai.ts`

- Source: `restored-src/src/services/mcp/claudeai.ts`
- Lines: 164
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 39 `fetchClaudeAIMcpConfigsIfEligible`; line 140 `clearClaudeAIMcpConfigsCache`; line 154 `markClaudeAiMcpConnected`; line 162 `hasClaudeAiMcpEverConnected`
- Internal dependencies: `utils` (4), `relative` (3), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 16 | 0 | type | `ClaudeAIMcpServer` |
| 24 | 0 | type | `ClaudeAIMcpServersResponse` |
| 30 | 0 | constant | `FETCH_TIMEOUT_MS` |
| 31 | 0 | constant | `MCP_SERVERS_BETA_HEADER` |
| 39 | 0 | export function constant | `fetchClaudeAIMcpConfigsIfEligible` |
| 140 | 0 | export function | `clearClaudeAIMcpConfigsCache` |
| 154 | 0 | export function | `markClaudeAiMcpConnected` |
| 162 | 0 | export function | `hasClaudeAiMcpEverConnected` |

### `services/mcp/client.ts`

- Source: `restored-src/src/services/mcp/client.ts`
- Lines: 3348
- Role: Inference: tool implementation, tool UI, or tool registry support for services/mcp.
- Public surface: line 152 `McpAuthError`; line 177 `McpToolCallError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 193 `isMcpSessionExpiredError`; line 311 `clearMcpAuthCache`; line 372 `createClaudeAiProxyFetch`; line 492 `wrapFetchWithTimeout`; line 552 `getMcpServerConnectionBatchSize`; line 581 `getServerCacheKey`; line 595 `connectToServer`; line 1648 `clearServerCache`; line 1688 `ensureConnectedClient`; line 1710 `areMcpConfigsEqual`; plus 16 more
- Internal dependencies: `relative` (55), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 152 | 0 | export class | `McpAuthError` |
| 177 | 0 | export class | `McpToolCallError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 193 | 0 | export function | `isMcpSessionExpiredError` |
| 311 | 0 | export function | `clearMcpAuthCache` |
| 372 | 0 | export function | `createClaudeAiProxyFetch` |
| 492 | 0 | export function | `wrapFetchWithTimeout` |
| 552 | 0 | export function | `getMcpServerConnectionBatchSize` |
| 581 | 0 | export function | `getServerCacheKey` |
| 595 | 0 | export function constant | `connectToServer` |
| 1648 | 0 | export async function | `clearServerCache` |
| 2632 | 0 | export type | `MCPResultType` |
| 2634 | 0 | export type | `TransformedMCPResult` |

### `services/mcp/config.ts`

- Source: `restored-src/src/services/mcp/config.ts`
- Lines: 1578
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 62 `getEnterpriseMcpFilePath`; line 182 `unwrapCcrProxyUrl`; line 202 `getMcpServerSignature`; line 223 `dedupPluginMcpServers`; line 281 `dedupClaudeAiMcpServers`; line 536 `filterMcpServersByPolicy`; line 625 `addMcpConfig`; line 769 `removeMcpConfig`; line 843 `getProjectMcpConfigsFromCwd`; line 888 `getMcpConfigsByScope`; line 1033 `getMcpConfigByName`; line 1071 `getClaudeCodeMcpConfigs`; plus 8 more
- Internal dependencies: `relative` (24), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 62 | 0 | export function | `getEnterpriseMcpFilePath` |
| 182 | 0 | export function | `unwrapCcrProxyUrl` |
| 202 | 0 | export function | `getMcpServerSignature` |
| 223 | 0 | export function | `dedupPluginMcpServers` |
| 281 | 0 | export function | `dedupClaudeAiMcpServers` |
| 536 | 0 | export function | `filterMcpServersByPolicy` |
| 625 | 0 | export async function | `addMcpConfig` |
| 769 | 0 | export async function | `removeMcpConfig` |
| 843 | 0 | export function | `getProjectMcpConfigsFromCwd` |
| 888 | 0 | export function | `getMcpConfigsByScope` |
| 1033 | 0 | export function | `getMcpConfigByName` |
| 1071 | 0 | export async function | `getClaudeCodeMcpConfigs` |

### `services/mcp/elicitationHandler.ts`

- Source: `restored-src/src/services/mcp/elicitationHandler.ts`
- Lines: 313
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 22 `ElicitationWaitingState`; line 29 `ElicitationRequestEvent`; line 68 `registerElicitationHandler`; line 214 `runElicitationHooks`; line 264 `runElicitationResultHooks`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `ElicitRequestParams` |
| 6 | 1 | type | `ElicitResult` |
| 17 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 22 | 0 | export type | `ElicitationWaitingState` |
| 29 | 0 | export type | `ElicitationRequestEvent` |
| 40 | 1 | object function property | `respond` |
| 49 | 0 | function | `getElicitationMode` |
| 54 | 0 | function | `findElicitationInQueue` |
| 68 | 0 | export function | `registerElicitationHandler` |
| 115 | 5 | function constant | `onAbort` |
| 214 | 0 | export async function | `runElicitationHooks` |
| 264 | 0 | export async function | `runElicitationResultHooks` |

### `services/mcp/envExpansion.ts`

- Source: `restored-src/src/services/mcp/envExpansion.ts`
- Lines: 38
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 10 `expandEnvVarsInString`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `expandEnvVarsInString` |

### `services/mcp/headersHelper.ts`

- Source: `restored-src/src/services/mcp/headersHelper.ts`
- Lines: 138
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 32 `getMcpHeadersFromHelper`; line 125 `getMcpServerHeaders`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | function | `isMcpServerFromProjectOrLocalSettings` |
| 32 | 0 | export async function | `getMcpHeadersFromHelper` |
| 125 | 0 | export async function | `getMcpServerHeaders` |

### `services/mcp/InProcessTransport.ts`

- Source: `restored-src/src/services/mcp/InProcessTransport.ts`
- Lines: 63
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 57 `createLinkedTransportPair`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | class | `InProcessTransport` |
| 20 | 1 | method/function body | `_setPeer` |
| 24 | 1 | method/function body | `start` |
| 26 | 1 | method/function body | `send` |
| 32 | 2 | method/function body | `queueMicrotask` |
| 37 | 1 | method/function body | `close` |
| 57 | 0 | export function | `createLinkedTransportPair` |

### `services/mcp/MCPConnectionManager.tsx`

- Source: `restored-src/src/services/mcp/MCPConnectionManager.tsx`
- Lines: 72
- Role: Inference: React component or UI helper for services/mcp.
- Public surface: line 17 `useMcpReconnect`; line 24 `useMcpToggleEnabled`; line 38 `MCPConnectionManager`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | interface | `MCPConnectionContextValue` |
| 8 | 1 | object function property | `reconnectMcpServer` |
| 14 | 1 | object function property | `toggleMcpServer` |
| 16 | 0 | constant | `MCPConnectionContext` |
| 17 | 0 | export function | `useMcpReconnect` |
| 24 | 0 | export function | `useMcpToggleEnabled` |
| 31 | 0 | interface | `MCPConnectionManagerProps` |
| 38 | 0 | export function | `MCPConnectionManager` |

### `services/mcp/mcpStringUtils.ts`

- Source: `restored-src/src/services/mcp/mcpStringUtils.ts`
- Lines: 106
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 19 `mcpInfoFromString`; line 39 `getMcpPrefix`; line 50 `buildMcpToolName`; line 60 `getToolNameForPermissionCheck`; line 75 `getMcpDisplayName`; line 88 `extractMcpToolDisplayName`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `mcpInfoFromString` |
| 39 | 0 | export function | `getMcpPrefix` |
| 50 | 0 | export function | `buildMcpToolName` |
| 60 | 0 | export function | `getToolNameForPermissionCheck` |
| 75 | 0 | export function | `getMcpDisplayName` |
| 88 | 0 | export function | `extractMcpToolDisplayName` |

### `services/mcp/normalization.ts`

- Source: `restored-src/src/services/mcp/normalization.ts`
- Lines: 23
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 17 `normalizeNameForMCP`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `CLAUDEAI_SERVER_PREFIX` |
| 17 | 0 | export function | `normalizeNameForMCP` |

### `services/mcp/oauthPort.ts`

- Source: `restored-src/src/services/mcp/oauthPort.ts`
- Lines: 78
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 21 `buildRedirectUri`; line 36 `findAvailablePort`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `REDIRECT_PORT_RANGE` |
| 13 | 0 | constant | `REDIRECT_PORT_FALLBACK` |
| 21 | 0 | export function | `buildRedirectUri` |
| 27 | 0 | function | `getMcpOAuthCallbackPort` |
| 36 | 0 | export async function | `findAvailablePort` |

### `services/mcp/officialRegistry.ts`

- Source: `restored-src/src/services/mcp/officialRegistry.ts`
- Lines: 72
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 33 `prefetchOfficialMcpUrls`; line 66 `isOfficialMcpUrl`; line 70 `resetOfficialMcpUrlsForTesting`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `RegistryServer` |
| 11 | 0 | type | `RegistryResponse` |
| 17 | 0 | constant | `officialUrls` |
| 19 | 0 | function | `normalizeUrl` |
| 33 | 0 | export async function | `prefetchOfficialMcpUrls` |
| 66 | 0 | export function | `isOfficialMcpUrl` |
| 70 | 0 | export function | `resetOfficialMcpUrlsForTesting` |

### `services/mcp/SdkControlTransport.ts`

- Source: `restored-src/src/services/mcp/SdkControlTransport.ts`
- Lines: 136
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 45 `SendMcpMessageCallback`; line 60 `SdkControlClientTransport`; line 109 `SdkControlServerTransport`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 45 | 0 | export type | `SendMcpMessageCallback` |
| 60 | 0 | export class | `SdkControlClientTransport` |
| 72 | 1 | method/function body | `start` |
| 74 | 1 | method/function body | `send` |
| 88 | 1 | method/function body | `close` |
| 109 | 0 | export class | `SdkControlServerTransport` |
| 112 | 1 | method/function body | `constructor` |
| 118 | 1 | method/function body | `start` |
| 120 | 1 | method/function body | `send` |
| 129 | 1 | method/function body | `close` |

### `services/mcp/types.ts`

- Source: `restored-src/src/services/mcp/types.ts`
- Lines: 258
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 10 `ConfigScopeSchema`; line 21 `ConfigScope`; line 23 `TransportSchema`; line 26 `Transport`; line 28 `McpStdioServerConfigSchema`; line 58 `McpSSEServerConfigSchema`; line 69 `McpSSEIDEServerConfigSchema`; line 79 `McpWebSocketIDEServerConfigSchema`; line 89 `McpHTTPServerConfigSchema`; line 99 `McpWebSocketServerConfigSchema`; line 108 `McpSdkServerConfigSchema`; line 116 `McpClaudeAIProxyServerConfigSchema`; plus 23 more
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export type | `ConfigScope` |
| 26 | 0 | export type | `Transport` |
| 137 | 0 | export type | `McpStdioServerConfig` |
| 140 | 0 | export type | `McpSSEServerConfig` |
| 143 | 0 | export type | `McpSSEIDEServerConfig` |
| 146 | 0 | export type | `McpWebSocketIDEServerConfig` |
| 149 | 0 | export type | `McpHTTPServerConfig` |
| 152 | 0 | export type | `McpWebSocketServerConfig` |
| 155 | 0 | export type | `McpSdkServerConfig` |
| 158 | 0 | export type | `McpClaudeAIProxyServerConfig` |
| 161 | 0 | export type | `McpServerConfig` |
| 163 | 0 | export type | `ScopedMcpServerConfig` |

### `services/mcp/useManageMCPConnections.ts`

- Source: `restored-src/src/services/mcp/useManageMCPConnections.ts`
- Lines: 1141
- Role: Inference: React component or UI helper for services/mcp.
- Public surface: line 143 `useManageMCPConnections`
- Internal dependencies: `relative` (18), `services` (2), `state` (1), `types` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | constant | `fetchMcpSkillsForClient` |
| 27 | 0 | constant | `clearSkillIndexCache` |
| 41 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 75 | 1 | type | `ChannelPermissionCallbacks` |
| 88 | 0 | constant | `MAX_RECONNECT_ATTEMPTS` |
| 89 | 0 | constant | `INITIAL_BACKOFF_MS` |
| 90 | 0 | constant | `MAX_BACKOFF_MS` |
| 95 | 0 | function | `getErrorKey` |
| 103 | 0 | function | `addErrorsToAppState` |
| 143 | 0 | export function | `useManageMCPConnections` |
| 208 | 1 | type | `PendingUpdate` |
| 1131 | 0 | function | `getTransportDisplayName` |

### `services/mcp/utils.ts`

- Source: `restored-src/src/services/mcp/utils.ts`
- Lines: 575
- Role: Inference: tool implementation, tool UI, or tool registry support for services/mcp.
- Public surface: line 39 `filterToolsByServer`; line 52 `commandBelongsToServer`; line 70 `filterCommandsByServer`; line 85 `filterMcpPromptsByServer`; line 102 `filterResourcesByServer`; line 115 `excludeToolsByServer`; line 129 `excludeCommandsByServer`; line 142 `excludeResourcesByServer`; line 157 `hashMcpConfig`; line 185 `excludeStalePluginClients`; line 232 `isToolFromMcpServer`; line 245 `isMcpTool`; plus 10 more
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 39 | 0 | export function | `filterToolsByServer` |
| 52 | 0 | export function | `commandBelongsToServer` |
| 70 | 0 | export function | `filterCommandsByServer` |
| 85 | 0 | export function | `filterMcpPromptsByServer` |
| 102 | 0 | export function | `filterResourcesByServer` |
| 115 | 0 | export function | `excludeToolsByServer` |
| 129 | 0 | export function | `excludeCommandsByServer` |
| 142 | 0 | export function | `excludeResourcesByServer` |
| 157 | 0 | export function | `hashMcpConfig` |
| 185 | 0 | export function | `excludeStalePluginClients` |
| 232 | 0 | export function | `isToolFromMcpServer` |
| 245 | 0 | export function | `isMcpTool` |

### `services/mcp/vscodeSdkMcp.ts`

- Source: `restored-src/src/services/mcp/vscodeSdkMcp.ts`
- Lines: 112
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 22 `LogEventNotificationSchema`; line 39 `notifyVscodeFileUpdated`; line 64 `setupVscodeSdkMcp`
- Internal dependencies: `relative` (4), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `AutoModeEnabledState` |
| 14 | 0 | function | `readAutoModeEnabledState` |
| 22 | 0 | export constant | `LogEventNotificationSchema` |
| 33 | 0 | constant | `vscodeMcpClient` |
| 39 | 0 | export function | `notifyVscodeFileUpdated` |
| 64 | 0 | export function | `setupVscodeSdkMcp` |

### `services/mcp/xaa.ts`

- Source: `restored-src/src/services/mcp/xaa.ts`
- Lines: 511
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 77 `XaaTokenExchangeError`; line 126 `ProtectedResourceMetadata`; line 135 `discoverProtectedResource`; line 167 `AuthorizationServerMetadata`; line 178 `discoverAuthorizationServer`; line 214 `JwtAuthGrantResult`; line 233 `requestJwtAuthorizationGrant`; line 312 `XaaTokenResult`; line 320 `XaaResult`; line 337 `exchangeJwtAuthGrant`; line 402 `XaaConfig`; line 426 `performCrossAppAccess`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 77 | 0 | export class | `XaaTokenExchangeError` |
| 126 | 0 | export type | `ProtectedResourceMetadata` |
| 135 | 0 | export async function | `discoverProtectedResource` |
| 167 | 0 | export type | `AuthorizationServerMetadata` |
| 178 | 0 | export async function | `discoverAuthorizationServer` |
| 214 | 0 | export type | `JwtAuthGrantResult` |
| 233 | 0 | export async function | `requestJwtAuthorizationGrant` |
| 312 | 0 | export type | `XaaTokenResult` |
| 320 | 0 | export type | `XaaResult` |
| 337 | 0 | export async function | `exchangeJwtAuthGrant` |
| 402 | 0 | export type | `XaaConfig` |
| 426 | 0 | export async function | `performCrossAppAccess` |

### `services/mcp/xaaIdpLogin.ts`

- Source: `restored-src/src/services/mcp/xaaIdpLogin.ts`
- Lines: 487
- Role: Inference: MCP client/server integration support for services/mcp.
- Public surface: line 32 `isXaaEnabled`; line 36 `XaaIdpSettings`; line 47 `getXaaIdpSettings`; line 55 `IdpLoginOptions`; line 84 `issuerKey`; line 99 `getCachedIdpIdToken`; line 133 `saveIdpIdTokenFromJwt`; line 143 `clearIdpIdToken`; line 159 `saveIdpClientSecret`; line 177 `getIdpClientSecret`; line 187 `clearIdpClientSecret`; line 202 `discoverOidc`; plus 1 more
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export function | `isXaaEnabled` |
| 36 | 0 | export type | `XaaIdpSettings` |
| 47 | 0 | export function | `getXaaIdpSettings` |
| 55 | 0 | export type | `IdpLoginOptions` |
| 84 | 0 | export function | `issuerKey` |
| 99 | 0 | export function | `getCachedIdpIdToken` |
| 133 | 0 | export function | `saveIdpIdTokenFromJwt` |
| 143 | 0 | export function | `clearIdpIdToken` |
| 159 | 0 | export function | `saveIdpClientSecret` |
| 177 | 0 | export function | `getIdpClientSecret` |
| 187 | 0 | export function | `clearIdpClientSecret` |
| 202 | 0 | export async function | `discoverOidc` |

### `services/mcpServerApproval.tsx`

- Source: `restored-src/src/services/mcpServerApproval.tsx`
- Lines: 40
- Role: Inference: Ink/React UI surface for services.
- Public surface: line 15 `handleMcpjsonServerApprovals`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export async function | `handleMcpjsonServerApprovals` |
| 24 | 2 | function constant | `done` |

### `services/mockRateLimits.ts`

- Source: `restored-src/src/services/mockRateLimits.ts`
- Lines: 882
- Role: Inference: service-layer implementation for services.
- Public surface: line 43 `MockHeaderKey`; line 60 `MockScenario`; line 100 `setMockHeader`; line 249 `addExceededLimit`; line 276 `setMockEarlyWarning`; line 312 `clearMockEarlyWarning`; line 321 `setMockRateLimitScenario`; line 602 `getMockHeaderless429Message`; line 616 `getMockHeaders`; line 627 `getMockStatus`; line 678 `clearMockHeaders`; line 689 `applyMockHeaders`; plus 9 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 43 | 0 | export type | `MockHeaderKey` |
| 60 | 0 | export type | `MockScenario` |
| 100 | 0 | export function | `setMockHeader` |
| 249 | 0 | export function | `addExceededLimit` |
| 276 | 0 | export function | `setMockEarlyWarning` |
| 312 | 0 | export function | `clearMockEarlyWarning` |
| 321 | 0 | export function | `setMockRateLimitScenario` |
| 602 | 0 | export function | `getMockHeaderless429Message` |
| 616 | 0 | export function | `getMockHeaders` |
| 627 | 0 | export function | `getMockStatus` |
| 678 | 0 | export function | `clearMockHeaders` |
| 689 | 0 | export function | `applyMockHeaders` |

### `services/notifier.ts`

- Source: `restored-src/src/services/notifier.ts`
- Lines: 156
- Role: Inference: service-layer implementation for services.
- Public surface: line 12 `NotificationOptions`; line 18 `sendNotification`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 12 | 0 | export type | `NotificationOptions` |
| 18 | 0 | export async function | `sendNotification` |
| 38 | 0 | constant | `DEFAULT_TITLE` |
| 40 | 0 | async function | `sendToChannel` |
| 77 | 0 | async function | `sendAuto` |
| 106 | 0 | function | `generateKittyId` |
| 110 | 0 | async function | `isAppleTerminalBellDisabled` |

### `services/oauth/auth-code-listener.ts`

- Source: `restored-src/src/services/oauth/auth-code-listener.ts`
- Lines: 211
- Role: Inference: service-layer implementation for services/oauth.
- Public surface: line 18 `AuthCodeListener`
- Internal dependencies: `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export class | `AuthCodeListener` |
| 27 | 1 | method/function body | `constructor` |
| 37 | 1 | method/function body | `start` |
| 54 | 1 | method/function body | `getPort` |
| 58 | 1 | method/function body | `hasPendingResponse` |
| 64 | 1 | object function property | `onReady` |
| 111 | 1 | method/function body | `handleErrorRedirect` |
| 125 | 1 | method/function body | `startLocalListener` |
| 134 | 1 | method/function body | `handleRedirect` |
| 177 | 1 | method/function body | `handleError` |
| 183 | 1 | method/function body | `resolve` |
| 191 | 1 | method/function body | `reject` |

### `services/oauth/client.ts`

- Source: `restored-src/src/services/oauth/client.ts`
- Lines: 566
- Role: Inference: service-layer implementation for services/oauth.
- Public surface: line 38 `shouldUseClaudeAIAuth`; line 42 `parseScopes`; line 46 `buildAuthUrl`; line 107 `exchangeCodeForTokens`; line 146 `refreshOAuthToken`; line 276 `fetchAndStoreUserRoles`; line 311 `createAndStoreApiKey`; line 344 `isOAuthTokenExpired`; line 355 `fetchProfileInfo`; line 426 `getOrganizationUUID`; line 451 `populateOAuthAccountInfoIfNeeded`; line 517 `storeOAuthAccountInfo`
- Internal dependencies: `relative` (6), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | export function | `shouldUseClaudeAIAuth` |
| 42 | 0 | export function | `parseScopes` |
| 46 | 0 | export function | `buildAuthUrl` |
| 107 | 0 | export async function | `exchangeCodeForTokens` |
| 146 | 0 | export async function | `refreshOAuthToken` |
| 276 | 0 | export async function | `fetchAndStoreUserRoles` |
| 311 | 0 | export async function | `createAndStoreApiKey` |
| 344 | 0 | export function | `isOAuthTokenExpired` |
| 355 | 0 | export async function | `fetchProfileInfo` |
| 426 | 0 | export async function | `getOrganizationUUID` |
| 451 | 0 | export async function | `populateOAuthAccountInfoIfNeeded` |
| 517 | 0 | export function | `storeOAuthAccountInfo` |

### `services/oauth/crypto.ts`

- Source: `restored-src/src/services/oauth/crypto.ts`
- Lines: 23
- Role: Inference: service-layer implementation for services/oauth.
- Public surface: line 11 `generateCodeVerifier`; line 15 `generateCodeChallenge`; line 21 `generateState`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | function | `base64URLEncode` |
| 11 | 0 | export function | `generateCodeVerifier` |
| 15 | 0 | export function | `generateCodeChallenge` |
| 21 | 0 | export function | `generateState` |

### `services/oauth/getOauthProfile.ts`

- Source: `restored-src/src/services/oauth/getOauthProfile.ts`
- Lines: 53
- Role: Inference: service-layer implementation for services/oauth.
- Public surface: line 7 `getOauthProfileFromApiKey`; line 37 `getOauthProfileFromOauthToken`
- Internal dependencies: `utils` (3), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export async function | `getOauthProfileFromApiKey` |
| 37 | 0 | export async function | `getOauthProfileFromOauthToken` |

### `services/oauth/index.ts`

- Source: `restored-src/src/services/oauth/index.ts`
- Lines: 198
- Role: Inference: service-layer implementation for services/oauth.
- Public surface: line 21 `OAuthService`
- Internal dependencies: `relative` (5), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export class | `OAuthService` |
| 28 | 1 | method/function body | `constructor` |
| 33 | 1 | object function property | `authURLHandler` |
| 136 | 1 | object function property | `onReady` |
| 194 | 1 | method/function body | `cleanup` |

### `services/plugins/pluginCliCommands.ts`

- Source: `restored-src/src/services/plugins/pluginCliCommands.ts`
- Lines: 344
- Role: Inference: service-layer implementation for services/plugins.
- Public surface: line 38 `VALID_INSTALLABLE_SCOPES`; line 38 `VALID_UPDATE_SCOPES`; line 103 `installPlugin`; line 153 `uninstallPlugin`; line 195 `enablePlugin`; line 236 `disablePlugin`; line 275 `disableAllPlugins`; line 300 `updatePluginCli`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 23 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 30 | 1 | type | `InstallableScope` |
| 38 | 0 | re-export | `VALID_INSTALLABLE_SCOPES` |
| 40 | 0 | type | `PluginCliCommand` |
| 53 | 0 | function | `handlePluginCommandError` |
| 103 | 0 | export async function | `installPlugin` |
| 153 | 0 | export async function | `uninstallPlugin` |
| 195 | 0 | export async function | `enablePlugin` |
| 236 | 0 | export async function | `disablePlugin` |
| 275 | 0 | export async function | `disableAllPlugins` |
| 300 | 0 | export async function | `updatePluginCli` |

### `services/plugins/PluginInstallationManager.ts`

- Source: `restored-src/src/services/plugins/PluginInstallationManager.ts`
- Lines: 184
- Role: Inference: service-layer implementation for services/plugins.
- Public surface: line 60 `performBackgroundPluginInstallations`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | type | `SetAppState` |
| 30 | 0 | function | `updateMarketplaceStatus` |
| 60 | 0 | export async function | `performBackgroundPluginInstallations` |
| 102 | 3 | object function property | `onProgress` |

### `services/plugins/pluginOperations.ts`

- Source: `restored-src/src/services/plugins/pluginOperations.ts`
- Lines: 1088
- Role: Inference: service-layer implementation for services/plugins.
- Public surface: line 72 `VALID_INSTALLABLE_SCOPES`; line 75 `InstallableScope`; line 78 `VALID_UPDATE_SCOPES`; line 90 `assertInstallableScope`; line 104 `isInstallableScope`; line 114 `getProjectPathForScope`; line 128 `isPluginEnabledAtProjectScope`; line 141 `PluginOperationResult`; line 154 `PluginUpdateResult`; line 258 `getPluginInstallationFromV2`; line 321 `installPluginOp`; line 427 `uninstallPluginOp`; plus 5 more
- Internal dependencies: `relative` (21)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 72 | 0 | export constant | `VALID_INSTALLABLE_SCOPES` |
| 75 | 0 | export type | `InstallableScope` |
| 78 | 0 | export constant | `VALID_UPDATE_SCOPES` |
| 90 | 0 | export function | `assertInstallableScope` |
| 104 | 0 | export function | `isInstallableScope` |
| 114 | 0 | export function | `getProjectPathForScope` |
| 128 | 0 | export function | `isPluginEnabledAtProjectScope` |
| 141 | 0 | export type | `PluginOperationResult` |
| 154 | 0 | export type | `PluginUpdateResult` |
| 258 | 0 | export function | `getPluginInstallationFromV2` |
| 321 | 0 | export async function | `installPluginOp` |
| 427 | 0 | export async function | `uninstallPluginOp` |

### `services/policyLimits/index.ts`

- Source: `restored-src/src/services/policyLimits/index.ts`
- Lines: 663
- Role: Inference: service-layer implementation for services/policyLimits.
- Public surface: line 79 `_resetPolicyLimitsForTesting`; line 94 `initializePolicyLimitsLoadingPromise`; line 167 `isPolicyLimitsEligible`; line 217 `waitForPolicyLimitsToLoad`; line 510 `isPolicyAllowed`; line 556 `loadPolicyLimits`; line 581 `refreshPolicyLimits`; line 595 `clearPolicyLimitsCache`; line 635 `startBackgroundPolling`; line 658 `stopBackgroundPolling`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 50 | 0 | function | `isNodeError` |
| 55 | 0 | constant | `CACHE_FILENAME` |
| 79 | 0 | export function | `_resetPolicyLimitsForTesting` |
| 94 | 0 | export function | `initializePolicyLimitsLoadingPromise` |
| 167 | 0 | export function | `isPolicyLimitsEligible` |
| 217 | 0 | export async function | `waitForPolicyLimitsToLoad` |
| 510 | 0 | export function | `isPolicyAllowed` |
| 556 | 0 | export async function | `loadPolicyLimits` |
| 581 | 0 | export async function | `refreshPolicyLimits` |
| 595 | 0 | export async function | `clearPolicyLimitsCache` |
| 635 | 0 | export function | `startBackgroundPolling` |
| 658 | 0 | export function | `stopBackgroundPolling` |

### `services/policyLimits/types.ts`

- Source: `restored-src/src/services/policyLimits/types.ts`
- Lines: 27
- Role: Inference: service-layer implementation for services/policyLimits.
- Public surface: line 8 `PolicyLimitsResponseSchema`; line 14 `PolicyLimitsResponse`; line 21 `PolicyLimitsFetchResult`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `PolicyLimitsResponseSchema` |
| 14 | 0 | export type | `PolicyLimitsResponse` |
| 21 | 0 | export type | `PolicyLimitsFetchResult` |

### `services/preventSleep.ts`

- Source: `restored-src/src/services/preventSleep.ts`
- Lines: 165
- Role: Inference: service-layer implementation for services.
- Public surface: line 36 `startPreventSleep`; line 49 `stopPreventSleep`; line 64 `forceStopPreventSleep`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `CAFFEINATE_TIMEOUT_SECONDS` |
| 25 | 0 | constant | `RESTART_INTERVAL_MS` |
| 27 | 0 | constant | `caffeinateProcess` |
| 28 | 0 | constant | `restartInterval` |
| 29 | 0 | constant | `refCount` |
| 30 | 0 | constant | `cleanupRegistered` |
| 36 | 0 | export function | `startPreventSleep` |
| 49 | 0 | export function | `stopPreventSleep` |
| 64 | 0 | export function | `forceStopPreventSleep` |
| 70 | 0 | function | `startRestartInterval` |
| 94 | 0 | function | `stopRestartInterval` |
| 101 | 0 | function | `spawnCaffeinate` |

### `services/PromptSuggestion/promptSuggestion.ts`

- Source: `restored-src/src/services/PromptSuggestion/promptSuggestion.ts`
- Lines: 523
- Role: Inference: service-layer implementation for services/PromptSuggestion.
- Public surface: line 31 `PromptVariant`; line 33 `getPromptVariant`; line 37 `shouldEnablePromptSuggestion`; line 96 `abortPromptSuggestion`; line 107 `getSuggestionSuppressReason`; line 125 `tryGenerateSuggestion`; line 184 `executePromptSuggestion`; line 241 `getParentCacheSuppressReason`; line 294 `generateSuggestion`; line 354 `shouldFilterSuggestion`; line 462 `logSuggestionOutcome`; line 499 `logSuggestionSuppressed`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | export type | `PromptVariant` |
| 33 | 0 | export function | `getPromptVariant` |
| 37 | 0 | export function | `shouldEnablePromptSuggestion` |
| 96 | 0 | export function | `abortPromptSuggestion` |
| 107 | 0 | export function | `getSuggestionSuppressReason` |
| 125 | 0 | export async function | `tryGenerateSuggestion` |
| 184 | 0 | export async function | `executePromptSuggestion` |
| 241 | 0 | export function | `getParentCacheSuppressReason` |
| 294 | 0 | export async function | `generateSuggestion` |
| 354 | 0 | export function | `shouldFilterSuggestion` |
| 462 | 0 | export function | `logSuggestionOutcome` |
| 499 | 0 | export function | `logSuggestionSuppressed` |

### `services/PromptSuggestion/speculation.ts`

- Source: `restored-src/src/services/PromptSuggestion/speculation.ts`
- Lines: 991
- Role: Inference: tool implementation, tool UI, or tool registry support for services/PromptSuggestion.
- Public surface: line 119 `ActiveSpeculationState`; line 203 `prepareMessagesForInjection`; line 337 `isSpeculationEnabled`; line 402 `startSpeculation`; line 717 `acceptSpeculation`; line 802 `abortSpeculation`; line 835 `handleSpeculationAccept`
- Internal dependencies: `relative` (24)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 58 | 0 | constant | `MAX_SPECULATION_TURNS` |
| 59 | 0 | constant | `MAX_SPECULATION_MESSAGES` |
| 61 | 0 | constant | `WRITE_TOOLS` |
| 62 | 0 | constant | `SAFE_READ_ONLY_TOOLS` |
| 72 | 0 | function | `safeRemoveOverlay` |
| 119 | 0 | export type | `ActiveSpeculationState` |
| 203 | 0 | export function | `prepareMessagesForInjection` |
| 337 | 0 | export function | `isSpeculationEnabled` |
| 402 | 0 | export async function | `startSpeculation` |
| 717 | 0 | export async function | `acceptSpeculation` |
| 802 | 0 | export function | `abortSpeculation` |
| 835 | 0 | export async function | `handleSpeculationAccept` |

### `services/rateLimitMessages.ts`

- Source: `restored-src/src/services/rateLimitMessages.ts`
- Lines: 344
- Role: Inference: service-layer implementation for services.
- Public surface: line 21 `RATE_LIMIT_ERROR_PREFIXES`; line 32 `isRateLimitErrorMessage`; line 36 `RateLimitMessage`; line 45 `getRateLimitMessage`; line 110 `getRateLimitErrorMessage`; line 128 `getRateLimitWarning`; line 303 `getUsingOverageText`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `FEEDBACK_CHANNEL_ANT` |
| 21 | 0 | export constant | `RATE_LIMIT_ERROR_PREFIXES` |
| 32 | 0 | export function | `isRateLimitErrorMessage` |
| 36 | 0 | export type | `RateLimitMessage` |
| 45 | 0 | export function | `getRateLimitMessage` |
| 110 | 0 | export function | `getRateLimitErrorMessage` |
| 128 | 0 | export function | `getRateLimitWarning` |
| 143 | 0 | function | `getLimitReachedText` |
| 199 | 0 | function | `getEarlyWarningText` |
| 261 | 0 | function | `getWarningUpsellText` |
| 303 | 0 | export function | `getUsingOverageText` |
| 333 | 0 | function | `formatLimitReachedText` |

### `services/rateLimitMocking.ts`

- Source: `restored-src/src/services/rateLimitMocking.ts`
- Lines: 144
- Role: Inference: service-layer implementation for services.
- Public surface: line 19 `processRateLimitHeaders`; line 32 `shouldProcessRateLimits`; line 42 `checkMockRateLimitError`; line 137 `isMockRateLimitError`; line 144 `shouldProcessMockLimits`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `processRateLimitHeaders` |
| 32 | 0 | export function | `shouldProcessRateLimits` |
| 42 | 0 | export function | `checkMockRateLimitError` |
| 137 | 0 | export function | `isMockRateLimitError` |
| 144 | 0 | re-export | `shouldProcessMockLimits` |

### `services/remoteManagedSettings/index.ts`

- Source: `restored-src/src/services/remoteManagedSettings/index.ts`
- Lines: 638
- Role: Inference: service-layer implementation for services/remoteManagedSettings.
- Public surface: line 77 `initializeRemoteManagedSettingsLoadingPromise`; line 131 `computeChecksumFromSettings`; line 144 `isEligibleForRemoteManagedSettings`; line 155 `waitForRemoteManagedSettingsToLoad`; line 391 `clearRemoteManagedSettingsCache`; line 514 `loadRemoteManagedSettings`; line 562 `refreshRemoteManagedSettings`; line 612 `startBackgroundPolling`; line 633 `stopBackgroundPolling`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 52 | 0 | constant | `SETTINGS_TIMEOUT_MS` |
| 53 | 0 | constant | `DEFAULT_MAX_RETRIES` |
| 54 | 0 | constant | `POLLING_INTERVAL_MS` |
| 77 | 0 | export function | `initializeRemoteManagedSettingsLoadingPromise` |
| 131 | 0 | export function | `computeChecksumFromSettings` |
| 144 | 0 | export function | `isEligibleForRemoteManagedSettings` |
| 155 | 0 | export async function | `waitForRemoteManagedSettingsToLoad` |
| 391 | 0 | export async function | `clearRemoteManagedSettingsCache` |
| 514 | 0 | export async function | `loadRemoteManagedSettings` |
| 562 | 0 | export async function | `refreshRemoteManagedSettings` |
| 612 | 0 | export function | `startBackgroundPolling` |
| 633 | 0 | export function | `stopBackgroundPolling` |

### `services/remoteManagedSettings/securityCheck.tsx`

- Source: `restored-src/src/services/remoteManagedSettings/securityCheck.tsx`
- Lines: 73
- Role: Inference: Ink/React UI surface for services/remoteManagedSettings.
- Public surface: line 12 `SecurityCheckResult`; line 22 `checkManagedSettingsSecurity`; line 67 `handleSecurityCheckResult`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `SecurityCheckResult` |
| 22 | 0 | export async function | `checkManagedSettingsSecurity` |
| 43 | 2 | method/function body | `void` |
| 67 | 0 | export function | `handleSecurityCheckResult` |

### `services/remoteManagedSettings/syncCache.ts`

- Source: `restored-src/src/services/remoteManagedSettings/syncCache.ts`
- Lines: 112
- Role: Inference: service-layer implementation for services/remoteManagedSettings.
- Public surface: line 27 `resetSyncCache`; line 49 `isRemoteManagedSettingsEligible`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export function | `resetSyncCache` |
| 49 | 0 | export function | `isRemoteManagedSettingsEligible` |

### `services/remoteManagedSettings/syncCacheState.ts`

- Source: `restored-src/src/services/remoteManagedSettings/syncCacheState.ts`
- Lines: 96
- Role: Inference: service-layer implementation for services/remoteManagedSettings.
- Public surface: line 37 `setSessionCache`; line 41 `resetSyncCache`; line 46 `setEligibility`; line 51 `getSettingsPath`; line 70 `getRemoteManagedSettingsSyncFromCache`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | constant | `SETTINGS_FILENAME` |
| 34 | 0 | constant | `sessionCache` |
| 37 | 0 | export function | `setSessionCache` |
| 41 | 0 | export function | `resetSyncCache` |
| 46 | 0 | export function | `setEligibility` |
| 51 | 0 | export function | `getSettingsPath` |
| 57 | 0 | function | `loadSettings` |
| 70 | 0 | export function | `getRemoteManagedSettingsSyncFromCache` |

### `services/remoteManagedSettings/types.ts`

- Source: `restored-src/src/services/remoteManagedSettings/types.ts`
- Lines: 31
- Role: Inference: service-layer implementation for services/remoteManagedSettings.
- Public surface: line 10 `RemoteManagedSettingsResponseSchema`; line 18 `RemoteManagedSettingsResponse`; line 25 `RemoteManagedSettingsFetchResult`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export constant | `RemoteManagedSettingsResponseSchema` |
| 18 | 0 | export type | `RemoteManagedSettingsResponse` |
| 25 | 0 | export type | `RemoteManagedSettingsFetchResult` |

### `services/SessionMemory/prompts.ts`

- Source: `restored-src/src/services/SessionMemory/prompts.ts`
- Lines: 324
- Role: Inference: service-layer implementation for services/SessionMemory.
- Public surface: line 11 `DEFAULT_SESSION_MEMORY_TEMPLATE`; line 86 `loadSessionMemoryTemplate`; line 111 `loadSessionMemoryPrompt`; line 220 `isSessionMemoryEmpty`; line 226 `buildSessionMemoryUpdatePrompt`; line 256 `truncateSessionMemoryForCompact`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `MAX_SECTION_LENGTH` |
| 9 | 0 | constant | `MAX_TOTAL_SESSION_MEMORY_TOKENS` |
| 11 | 0 | export constant | `DEFAULT_SESSION_MEMORY_TEMPLATE` |
| 43 | 0 | function | `getDefaultUpdatePrompt` |
| 86 | 0 | export async function | `loadSessionMemoryTemplate` |
| 111 | 0 | export async function | `loadSessionMemoryPrompt` |
| 134 | 0 | function | `analyzeSectionSizes` |
| 164 | 0 | function | `generateSectionReminders` |
| 201 | 0 | function | `substituteVariables` |
| 220 | 0 | export async function | `isSessionMemoryEmpty` |
| 226 | 0 | export async function | `buildSessionMemoryUpdatePrompt` |
| 256 | 0 | export function | `truncateSessionMemoryForCompact` |

### `services/SessionMemory/sessionMemory.ts`

- Source: `restored-src/src/services/SessionMemory/sessionMemory.ts`
- Lines: 495
- Role: Inference: tool implementation, tool UI, or tool registry support for services/SessionMemory.
- Public surface: line 104 `resetLastMemoryMessageUuid`; line 134 `shouldExtractMemory`; line 357 `initSessionMemory`; line 377 `ManualExtractionResult`; line 387 `manuallyExtractSessionMemory`; line 460 `createMemoryFileCanUseTool`
- Internal dependencies: `relative` (23)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 80 | 0 | function | `isSessionMemoryGateEnabled` |
| 88 | 0 | function | `getSessionMemoryRemoteConfig` |
| 104 | 0 | export function | `resetLastMemoryMessageUuid` |
| 108 | 0 | function | `countToolCallsSince` |
| 134 | 0 | export function | `shouldExtractMemory` |
| 183 | 0 | async function | `setupSessionMemoryFile` |
| 240 | 0 | function constant | `initSessionMemoryConfigIfNeeded` |
| 270 | 0 | constant | `hasLoggedGateFailure` |
| 357 | 0 | export function | `initSessionMemory` |
| 377 | 0 | export type | `ManualExtractionResult` |
| 387 | 0 | export async function | `manuallyExtractSessionMemory` |
| 460 | 0 | export function | `createMemoryFileCanUseTool` |

### `services/SessionMemory/sessionMemoryUtils.ts`

- Source: `restored-src/src/services/SessionMemory/sessionMemoryUtils.ts`
- Lines: 207
- Role: Inference: service-layer implementation for services/SessionMemory.
- Public surface: line 18 `SessionMemoryConfig`; line 32 `DEFAULT_SESSION_MEMORY_CONFIG`; line 58 `getLastSummarizedMessageId`; line 65 `setLastSummarizedMessageId`; line 74 `markExtractionStarted`; line 81 `markExtractionCompleted`; line 89 `waitForSessionMemoryExtraction`; line 110 `getSessionMemoryContent`; line 131 `setSessionMemoryConfig`; line 143 `getSessionMemoryConfig`; line 151 `recordExtractionTokenCount`; line 158 `isSessionMemoryInitialized`; plus 5 more
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `SessionMemoryConfig` |
| 32 | 0 | export constant | `DEFAULT_SESSION_MEMORY_CONFIG` |
| 58 | 0 | export function | `getLastSummarizedMessageId` |
| 65 | 0 | export function | `setLastSummarizedMessageId` |
| 74 | 0 | export function | `markExtractionStarted` |
| 81 | 0 | export function | `markExtractionCompleted` |
| 89 | 0 | export async function | `waitForSessionMemoryExtraction` |
| 110 | 0 | export async function | `getSessionMemoryContent` |
| 131 | 0 | export function | `setSessionMemoryConfig` |
| 143 | 0 | export function | `getSessionMemoryConfig` |
| 151 | 0 | export function | `recordExtractionTokenCount` |
| 158 | 0 | export function | `isSessionMemoryInitialized` |

### `services/settingsSync/index.ts`

- Source: `restored-src/src/services/settingsSync/index.ts`
- Lines: 581
- Role: Inference: service-layer implementation for services/settingsSync.
- Public surface: line 60 `uploadUserSettingsInBackground`; line 118 `_resetDownloadPromiseForTesting`; line 129 `downloadUserSettings`; line 152 `redownloadUserSettings`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 51 | 0 | constant | `SETTINGS_SYNC_TIMEOUT_MS` |
| 52 | 0 | constant | `DEFAULT_MAX_RETRIES` |
| 53 | 0 | constant | `MAX_FILE_SIZE_BYTES` |
| 60 | 0 | export async function | `uploadUserSettingsInBackground` |
| 115 | 0 | constant | `downloadPromise` |
| 118 | 0 | export function | `_resetDownloadPromiseForTesting` |
| 129 | 0 | export function | `downloadUserSettings` |
| 152 | 0 | export function | `redownloadUserSettings` |
| 157 | 0 | async function | `doDownloadUserSettings` |
| 212 | 0 | function | `isUsingOAuth` |
| 223 | 0 | function | `getSettingsSyncEndpoint` |
| 227 | 0 | function | `getSettingsSyncAuthHeaders` |

### `services/settingsSync/types.ts`

- Source: `restored-src/src/services/settingsSync/types.ts`
- Lines: 67
- Role: Inference: service-layer implementation for services/settingsSync.
- Public surface: line 16 `UserSyncContentSchema`; line 25 `UserSyncDataSchema`; line 35 `UserSyncData`; line 40 `SettingsSyncFetchResult`; line 51 `SettingsSyncUploadResult`; line 61 `SYNC_KEYS`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export constant | `UserSyncContentSchema` |
| 25 | 0 | export constant | `UserSyncDataSchema` |
| 35 | 0 | export type | `UserSyncData` |
| 40 | 0 | export type | `SettingsSyncFetchResult` |
| 51 | 0 | export type | `SettingsSyncUploadResult` |
| 61 | 0 | export constant | `SYNC_KEYS` |
| 64 | 1 | object function property | `projectSettings` |
| 66 | 1 | object function property | `projectMemory` |

### `services/teamMemorySync/index.ts`

- Source: `restored-src/src/services/teamMemorySync/index.ts`
- Lines: 1256
- Role: Inference: service-layer implementation for services/teamMemorySync.
- Public surface: line 100 `SyncState`; line 121 `createSyncState`; line 134 `hashContent`; line 426 `batchDeltaByBytes`; line 762 `isTeamMemorySyncAvailable`; line 770 `pullTeamMemory`; line 889 `pushTeamMemory`; line 1153 `syncTeamMemory`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 71 | 0 | constant | `TEAM_MEMORY_SYNC_TIMEOUT_MS` |
| 75 | 0 | constant | `MAX_FILE_SIZE_BYTES` |
| 89 | 0 | constant | `MAX_PUT_BODY_BYTES` |
| 90 | 0 | constant | `MAX_RETRIES` |
| 100 | 0 | export type | `SyncState` |
| 121 | 0 | export function | `createSyncState` |
| 134 | 0 | export function | `hashContent` |
| 426 | 0 | export function | `batchDeltaByBytes` |
| 762 | 0 | export function | `isTeamMemorySyncAvailable` |
| 770 | 0 | export async function | `pullTeamMemory` |
| 889 | 0 | export async function | `pushTeamMemory` |
| 1153 | 0 | export async function | `syncTeamMemory` |

### `services/teamMemorySync/secretScanner.ts`

- Source: `restored-src/src/services/teamMemorySync/secretScanner.ts`
- Lines: 324
- Role: Inference: service-layer implementation for services/teamMemorySync.
- Public surface: line 32 `SecretMatch`; line 277 `scanForSecrets`; line 301 `getSecretLabel`; line 312 `redactSecrets`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | type | `SecretRule` |
| 32 | 0 | export type | `SecretMatch` |
| 46 | 0 | constant | `ANT_KEY_PFX` |
| 48 | 0 | constant | `SECRET_RULES` |
| 227 | 0 | constant | `compiledRules` |
| 229 | 0 | function | `getCompiledRules` |
| 243 | 0 | function | `ruleIdToLabel` |
| 277 | 0 | export function | `scanForSecrets` |
| 301 | 0 | export function | `getSecretLabel` |
| 310 | 0 | constant | `redactRules` |
| 312 | 0 | export function | `redactSecrets` |

### `services/teamMemorySync/teamMemSecretGuard.ts`

- Source: `restored-src/src/services/teamMemorySync/teamMemSecretGuard.ts`
- Lines: 44
- Role: Inference: service-layer implementation for services/teamMemorySync.
- Public surface: line 15 `checkTeamMemSecrets`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `checkTeamMemSecrets` |

### `services/teamMemorySync/types.ts`

- Source: `restored-src/src/services/teamMemorySync/types.ts`
- Lines: 156
- Role: Inference: service-layer implementation for services/teamMemorySync.
- Public surface: line 16 `TeamMemoryContentSchema`; line 29 `TeamMemoryDataSchema`; line 47 `TeamMemoryTooManyEntriesSchema`; line 59 `TeamMemoryData`; line 66 `SkippedSecretFile`; line 77 `TeamMemorySyncFetchResult`; line 94 `TeamMemoryHashesResult`; line 107 `TeamMemorySyncPushResult`; line 129 `TeamMemorySyncUploadResult`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export constant | `TeamMemoryContentSchema` |
| 29 | 0 | export constant | `TeamMemoryDataSchema` |
| 47 | 0 | export constant | `TeamMemoryTooManyEntriesSchema` |
| 59 | 0 | export type | `TeamMemoryData` |
| 66 | 0 | export type | `SkippedSecretFile` |
| 77 | 0 | export type | `TeamMemorySyncFetchResult` |
| 94 | 0 | export type | `TeamMemoryHashesResult` |
| 107 | 0 | export type | `TeamMemorySyncPushResult` |
| 129 | 0 | export type | `TeamMemorySyncUploadResult` |

### `services/teamMemorySync/watcher.ts`

- Source: `restored-src/src/services/teamMemorySync/watcher.ts`
- Lines: 387
- Role: Inference: service-layer implementation for services/teamMemorySync.
- Public surface: line 61 `isPermanentFailure`; line 252 `startTeamMemoryWatcher`; line 314 `notifyTeamMemoryWrite`; line 327 `stopTeamMemoryWatcher`; line 365 `_resetWatcherStateForTesting`; line 385 `_startFileWatcherForTesting`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 0 | constant | `DEBOUNCE_MS` |
| 38 | 0 | constant | `watcher` |
| 39 | 0 | constant | `debounceTimer` |
| 40 | 0 | constant | `pushInProgress` |
| 41 | 0 | constant | `hasPendingChanges` |
| 42 | 0 | constant | `currentPushPromise` |
| 61 | 0 | export function | `isPermanentFailure` |
| 252 | 0 | export async function | `startTeamMemoryWatcher` |
| 314 | 0 | export async function | `notifyTeamMemoryWrite` |
| 327 | 0 | export async function | `stopTeamMemoryWatcher` |
| 365 | 0 | export function | `_resetWatcherStateForTesting` |
| 385 | 0 | export function | `_startFileWatcherForTesting` |

### `services/tips/tipHistory.ts`

- Source: `restored-src/src/services/tips/tipHistory.ts`
- Lines: 17
- Role: Inference: service-layer implementation for services/tips.
- Public surface: line 3 `recordTipShown`; line 12 `getSessionsSinceLastShown`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `recordTipShown` |
| 12 | 0 | export function | `getSessionsSinceLastShown` |

### `services/tips/tipRegistry.ts`

- Source: `restored-src/src/services/tips/tipRegistry.ts`
- Lines: 686
- Role: Inference: tool implementation, tool UI, or tool registry support for services/tips.
- Public surface: line 668 `getRelevantTips`
- Internal dependencies: `relative` (25), `utils` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 60 | 0 | async function | `isOfficialMarketplaceInstalled` |
| 69 | 0 | async function | `isMarketplacePluginRelevant` |
| 95 | 0 | constant | `externalTips` |
| 98 | 1 | object function property | `content` |
| 101 | 1 | method/function body | `isRelevant` |
| 108 | 1 | object function property | `content` |
| 111 | 1 | object function property | `isRelevant` |
| 123 | 1 | object function property | `content` |
| 126 | 1 | object function property | `isRelevant` |
| 635 | 0 | constant | `internalOnlyTips` |
| 655 | 0 | function | `getCustomTips` |
| 668 | 0 | export async function | `getRelevantTips` |

### `services/tips/tipScheduler.ts`

- Source: `restored-src/src/services/tips/tipScheduler.ts`
- Lines: 58
- Role: Inference: service-layer implementation for services/tips.
- Public surface: line 10 `selectTipWithLongestTimeSinceShown`; line 32 `getTipToShowOnSpinner`; line 48 `recordShownTip`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 10 | 0 | export function | `selectTipWithLongestTimeSinceShown` |
| 32 | 0 | export async function | `getTipToShowOnSpinner` |
| 48 | 0 | export function | `recordShownTip` |

### `services/tokenEstimation.ts`

- Source: `restored-src/src/services/tokenEstimation.ts`
- Lines: 495
- Role: Inference: service-layer implementation for services.
- Public surface: line 124 `countTokensWithAPI`; line 140 `countMessagesTokensWithAPI`; line 203 `roughTokenCountEstimation`; line 215 `bytesPerTokenForFileType`; line 234 `roughTokenCountEstimationForFileType`; line 251 `countTokensViaHaikuFallback`; line 327 `roughTokenCountEstimationForMessages`; line 341 `roughTokenCountEstimationForMessage`
- Internal dependencies: `relative` (13), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | constant | `TOKEN_COUNT_THINKING_BUDGET` |
| 33 | 0 | constant | `TOKEN_COUNT_MAX_TOKENS` |
| 38 | 0 | function | `hasThinkingBlocks` |
| 66 | 0 | function | `stripToolSearchFieldsFromMessages` |
| 124 | 0 | export async function | `countTokensWithAPI` |
| 140 | 0 | export async function | `countMessagesTokensWithAPI` |
| 203 | 0 | export function | `roughTokenCountEstimation` |
| 215 | 0 | export function | `bytesPerTokenForFileType` |
| 234 | 0 | export function | `roughTokenCountEstimationForFileType` |
| 251 | 0 | export async function | `countTokensViaHaikuFallback` |
| 327 | 0 | export function | `roughTokenCountEstimationForMessages` |
| 341 | 0 | export function | `roughTokenCountEstimationForMessage` |

### `services/tools/StreamingToolExecutor.ts`

- Source: `restored-src/src/services/tools/StreamingToolExecutor.ts`
- Lines: 530
- Role: Inference: tool implementation, tool UI, or tool registry support for services/tools.
- Public surface: line 40 `StreamingToolExecutor`
- Internal dependencies: `relative` (6), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `MessageUpdate` |
| 19 | 0 | type | `ToolStatus` |
| 21 | 0 | type | `TrackedTool` |
| 40 | 0 | export class | `StreamingToolExecutor` |
| 69 | 1 | method/function body | `discard` |
| 76 | 1 | method/function body | `addTool` |
| 129 | 1 | method/function body | `canExecuteTool` |
| 140 | 1 | method/function body | `processQueue` |
| 233 | 1 | method/function body | `getToolInterruptBehavior` |
| 243 | 1 | method/function body | `getToolDescription` |
| 254 | 1 | method/function body | `updateInterruptibleState` |
| 521 | 0 | function | `markToolUseAsComplete` |

### `services/tools/toolExecution.ts`

- Source: `restored-src/src/services/tools/toolExecution.ts`
- Lines: 1745
- Role: Inference: tool implementation, tool UI, or tool registry support for services/tools.
- Public surface: line 134 `HOOK_TIMING_DISPLAY_THRESHOLD_MS`; line 150 `classifyToolError`; line 264 `MessageUpdateLazy`; line 272 `McpServerType`; line 578 `buildSchemaNotSentHint`
- Internal dependencies: `relative` (39), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 134 | 0 | export constant | `HOOK_TIMING_DISPLAY_THRESHOLD_MS` |
| 137 | 0 | constant | `SLOW_PHASE_LOG_THRESHOLD_MS` |
| 150 | 0 | export function | `classifyToolError` |
| 181 | 0 | function | `ruleSourceToOTelSource` |
| 207 | 0 | function | `decisionReasonToOTelSource` |
| 252 | 0 | function | `getNextImagePasteId` |
| 264 | 0 | export type | `MessageUpdateLazy` |
| 272 | 0 | export type | `McpServerType` |
| 283 | 0 | function | `findMcpServerConnection` |
| 308 | 0 | function | `getMcpServerType` |
| 326 | 0 | function | `getMcpServerBaseUrlFromToolName` |
| 578 | 0 | export function | `buildSchemaNotSentHint` |

### `services/tools/toolHooks.ts`

- Source: `restored-src/src/services/tools/toolHooks.ts`
- Lines: 650
- Role: Inference: tool implementation, tool UI, or tool registry support for services/tools.
- Public surface: line 35 `PostToolUseHooksResult`; line 332 `resolveHookPermissionDecision`
- Internal dependencies: `relative` (14), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 27 | 1 | type | `PermissionDecisionReason` |
| 28 | 1 | type | `PermissionResult` |
| 35 | 0 | export type | `PostToolUseHooksResult` |
| 332 | 0 | export async function | `resolveHookPermissionDecision` |

### `services/tools/toolOrchestration.ts`

- Source: `restored-src/src/services/tools/toolOrchestration.ts`
- Lines: 188
- Role: Inference: tool implementation, tool UI, or tool registry support for services/tools.
- Public surface: line 14 `MessageUpdate`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `getMaxToolUseConcurrency` |
| 14 | 0 | export type | `MessageUpdate` |
| 84 | 0 | type | `Batch` |
| 91 | 0 | function | `partitionToolCalls` |
| 179 | 0 | function | `markToolUseAsComplete` |

### `services/toolUseSummary/toolUseSummaryGenerator.ts`

- Source: `restored-src/src/services/toolUseSummary/toolUseSummaryGenerator.ts`
- Lines: 112
- Role: Inference: service-layer implementation for services/toolUseSummary.
- Public surface: line 32 `GenerateToolUseSummaryParams`; line 45 `generateToolUseSummary`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `TOOL_USE_SUMMARY_SYSTEM_PROMPT` |
| 26 | 0 | type | `ToolInfo` |
| 32 | 0 | export type | `GenerateToolUseSummaryParams` |
| 45 | 0 | export async function | `generateToolUseSummary` |
| 102 | 0 | function | `truncateJson` |

### `services/vcr.ts`

- Source: `restored-src/src/services/vcr.ts`
- Lines: 406
- Role: Inference: service-layer implementation for services.
- Public surface: line 88 `withVCR`; line 382 `withTokenCountVCR`
- Internal dependencies: `relative` (7), `cost-tracker.js` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | function | `shouldUseVCR` |
| 39 | 0 | async function | `withFixture` |
| 88 | 0 | export async function | `withVCR` |
| 163 | 0 | function | `addCachedCostToTotalSessionCost` |
| 175 | 0 | function | `mapMessages` |
| 221 | 0 | function | `mapValuesDeep` |
| 238 | 0 | function | `mapAssistantMessage` |
| 278 | 0 | function | `mapMessage` |
| 291 | 0 | function | `dehydrateValue` |
| 338 | 0 | function | `hydrateValue` |
| 382 | 0 | export async function | `withTokenCountVCR` |
| 393 | 1 | function constant | `dehydrated` |

### `services/voice.ts`

- Source: `restored-src/src/services/voice.ts`
- Lines: 525
- Role: Inference: service-layer implementation for services.
- Public surface: line 120 `_resetArecordProbeForTesting`; line 141 `_resetAlsaCardsForTesting`; line 190 `checkVoiceDependencies`; line 231 `RecordingAvailability`; line 241 `requestMicrophonePermission`; line 259 `checkRecordingAvailability`; line 335 `startRecording`; line 515 `stopRecording`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `AudioNapi` |
| 21 | 0 | constant | `audioNapi` |
| 72 | 0 | type | `ArecordProbeResult` |
| 120 | 0 | export function | `_resetArecordProbeForTesting` |
| 141 | 0 | export function | `_resetAlsaCardsForTesting` |
| 145 | 0 | type | `PackageManagerInfo` |
| 190 | 0 | export async function | `checkVoiceDependencies` |
| 231 | 0 | export type | `RecordingAvailability` |
| 241 | 0 | export async function | `requestMicrophonePermission` |
| 259 | 0 | export async function | `checkRecordingAvailability` |
| 335 | 0 | export async function | `startRecording` |
| 515 | 0 | export function | `stopRecording` |

### `services/voiceKeyterms.ts`

- Source: `restored-src/src/services/voiceKeyterms.ts`
- Lines: 106
- Role: Inference: service-layer implementation for services.
- Public surface: line 40 `splitIdentifier`; line 63 `getVoiceKeyterms`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `GLOBAL_KEYTERMS` |
| 40 | 0 | export function | `splitIdentifier` |
| 48 | 0 | function | `fileNameWords` |
| 55 | 0 | constant | `MAX_KEYTERMS` |
| 63 | 0 | export async function | `getVoiceKeyterms` |

### `services/voiceStreamSTT.ts`

- Source: `restored-src/src/services/voiceStreamSTT.ts`
- Lines: 544
- Role: Inference: service-layer implementation for services.
- Public surface: line 44 `FINALIZE_TIMEOUTS_MS`; line 51 `VoiceStreamCallbacks`; line 60 `FinalizeSource`; line 67 `VoiceStreamConnection`; line 98 `isVoiceStreamAvailable`; line 111 `connectVoiceStream`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | constant | `KEEPALIVE_MSG` |
| 30 | 0 | constant | `CLOSE_STREAM_MSG` |
| 44 | 0 | export constant | `FINALIZE_TIMEOUTS_MS` |
| 51 | 0 | export type | `VoiceStreamCallbacks` |
| 60 | 0 | export type | `FinalizeSource` |
| 67 | 0 | export type | `VoiceStreamConnection` |
| 75 | 0 | type | `VoiceStreamTranscriptText` |
| 80 | 0 | type | `VoiceStreamTranscriptEndpoint` |
| 84 | 0 | type | `VoiceStreamTranscriptError` |
| 90 | 0 | type | `VoiceStreamMessage` |
| 98 | 0 | export function | `isVoiceStreamAvailable` |
| 111 | 0 | export async function | `connectVoiceStream` |


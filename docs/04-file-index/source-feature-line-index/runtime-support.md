# Source Feature Line Index: runtime-support

## Purpose
List feature anchors and line numbers for files in the `runtime-support` group.

## Source Facts
- Files in this group: 92.
- Files with detected feature anchors: 92.
- Detected feature anchors: 1529.

## Files

### `bridge/bridgeApi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `BridgeApiClient` |
| 7 | 1 | type/type-alias | type | `BridgeConfig` |
| 8 | 1 | type/type-alias | type | `PermissionResponseEvent` |
| 9 | 1 | type/type-alias | type | `WorkResponse` |
| 12 | 0 | type/type-alias | type | `BridgeApiDeps` |
| 14 | 1 | nested feature | object function property | `getAccessToken` |
| 38 | 0 | constant/internal value | constant | `BETA_HEADER` |
| 41 | 0 | constant/internal value | constant | `SAFE_ID_PATTERN` |
| 48 | 0 | declaration | export function | `validateBridgeId` |
| 56 | 0 | type/class | export class | `BridgeFatalError` |
| 60 | 1 | nested feature | method/function body | `constructor` |
| 68 | 0 | declaration | export function | `createBridgeApiClient` |
| 69 | 1 | declaration | function | `debug` |
| 76 | 1 | declaration | function | `getHeaders` |
| 91 | 1 | declaration | function | `resolveAuth` |
| 106 | 1 | declaration | async function | `withOAuthRetry` |
| 107 | 1 | nested feature | object function property | `fn` |
| 182 | 4 | nested feature | object function property | `validateStatus` |
| 222 | 4 | nested feature | object function property | `validateStatus` |
| 265 | 4 | nested feature | object function property | `validateStatus` |
| 291 | 4 | nested feature | object function property | `validateStatus` |
| 301 | 2 | nested feature | method/function body | `deregisterEnvironment` |
| 313 | 4 | nested feature | object function property | `validateStatus` |
| 325 | 2 | nested feature | method/function body | `archiveSession` |
| 338 | 4 | nested feature | object function property | `validateStatus` |
| 377 | 4 | nested feature | object function property | `validateStatus` |
| 408 | 4 | nested feature | object function property | `validateStatus` |
| 436 | 4 | nested feature | object function property | `validateStatus` |
| 454 | 0 | declaration | function | `handleErrorStatus` |
| 503 | 0 | declaration | export function | `isExpiredErrorType` |
| 516 | 0 | declaration | export function | `isSuppressible403` |
| 526 | 0 | declaration | function | `extractErrorTypeFromData` |

### `bridge/bridgeConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export function | `getBridgeTokenOverride` |
| 27 | 0 | declaration | export function | `getBridgeBaseUrlOverride` |
| 38 | 0 | declaration | export function | `getBridgeAccessToken` |
| 46 | 0 | declaration | export function | `getBridgeBaseUrl` |

### `bridge/bridgeDebug.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | type/type-alias | type | `BridgeFault` |
| 38 | 0 | type/type-alias | export type | `BridgeDebugHandle` |
| 41 | 1 | nested feature | object function property | `fireClose` |
| 44 | 1 | nested feature | object function property | `forceReconnect` |
| 46 | 1 | nested feature | object function property | `injectFault` |
| 49 | 1 | nested feature | object function property | `wakePollLoop` |
| 51 | 1 | nested feature | object function property | `describe` |
| 54 | 0 | constant/internal value | constant | `debugHandle` |
| 55 | 0 | constant/internal value | constant | `faultQueue` |
| 57 | 0 | declaration | export function | `registerBridgeDebugHandle` |
| 61 | 0 | declaration | export function | `clearBridgeDebugHandle` |
| 66 | 0 | declaration | export function | `getBridgeDebugHandle` |
| 70 | 0 | declaration | export function | `injectBridgeFault` |
| 84 | 0 | declaration | export function | `wrapApiForFaultInjection` |
| 87 | 1 | declaration | function | `consume` |
| 96 | 1 | declaration | function | `throwFault` |
| 114 | 2 | nested feature | method/function body | `pollForWork` |
| 119 | 2 | nested feature | method/function body | `registerBridgeEnvironment` |
| 124 | 2 | nested feature | method/function body | `reconnectSession` |
| 129 | 2 | nested feature | method/function body | `heartbeatWork` |

### `bridge/bridgeEnabled.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 0 | declaration | export function | `isBridgeEnabled` |
| 50 | 0 | declaration | export async function | `isBridgeEnabledBlocking` |
| 70 | 0 | declaration | export async function | `getBridgeDisabledReason` |
| 94 | 0 | declaration | function | `isClaudeAISubscriber` |
| 101 | 0 | declaration | function | `hasProfileScope` |
| 108 | 0 | declaration | function | `getOauthAccountInfo` |
| 126 | 0 | declaration | export function | `isEnvLessBridgeEnabled` |
| 141 | 0 | declaration | export function | `isCseShimEnabled` |
| 160 | 0 | declaration | export function | `checkBridgeMinVersion` |
| 185 | 0 | declaration | export function | `getCcrAutoConnectDefault` |
| 197 | 0 | declaration | export function | `isCcrMirrorEnabled` |

### `bridge/bridgeMain.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 41 | 1 | type/type-alias | type | `BridgeApiClient` |
| 42 | 1 | type/type-alias | type | `BridgeConfig` |
| 43 | 1 | type/type-alias | type | `BridgeLogger` |
| 45 | 1 | type/type-alias | type | `SessionDoneStatus` |
| 46 | 1 | type/type-alias | type | `SessionHandle` |
| 47 | 1 | type/type-alias | type | `SessionSpawner` |
| 48 | 1 | type/type-alias | type | `SessionSpawnOpts` |
| 49 | 1 | type/type-alias | type | `SpawnMode` |
| 59 | 0 | type/type-alias | export type | `BackoffConfig` |
| 72 | 0 | constant/internal value | constant | `DEFAULT_BACKOFF` |
| 82 | 0 | constant/internal value | constant | `STATUS_UPDATE_INTERVAL_MS` |
| 83 | 0 | constant/internal value | constant | `SPAWN_SESSIONS_DEFAULT` |
| 96 | 0 | declaration | async function | `isMultiSessionSpawnEnabled` |
| 107 | 0 | declaration | function | `pollSleepDetectionThresholdMs` |
| 119 | 0 | declaration | function | `spawnScriptArgs` |
| 127 | 0 | declaration | function | `safeSpawn` |
| 141 | 0 | declaration | export async function | `runBridgeLoop` |
| 202 | 1 | declaration | async function | `heartbeatActiveWorkItems` |
| 287 | 2 | nested feature | object function property | `onRefresh` |
| 318 | 1 | declaration | function | `trackCleanup` |
| 372 | 1 | declaration | function | `updateStatusDisplay` |
| 423 | 1 | declaration | function | `startStatusUpdates` |
| 435 | 1 | declaration | function | `stopStatusUpdates` |
| 442 | 1 | declaration | function | `onSessionDone` |
| 837 | 3 | function-valued constant | async function constant | `ackWork` |
| 1034 | 6 | nested feature | object function property | `onFirstUserMessage` |
| 1582 | 0 | constant/internal value | constant | `CONNECTION_ERROR_CODES` |
| 1590 | 0 | declaration | export function | `isConnectionError` |
| 1604 | 0 | declaration | export function | `isServerError` |
| 1615 | 0 | declaration | function | `addJitter` |
| 1619 | 0 | declaration | function | `formatDelay` |
| 1627 | 0 | declaration | async function | `stopWorkWithRetry` |
| 1678 | 0 | declaration | function | `onSessionTimeout` |
| 1699 | 0 | type/type-alias | export type | `ParsedArgs` |
| 1720 | 0 | constant/internal value | constant | `SPAWN_FLAG_VALUES` |
| 1722 | 0 | declaration | function | `parseSpawnValue` |
| 1729 | 0 | declaration | function | `parseCapacityValue` |
| 1737 | 0 | declaration | export function | `parseArgs` |
| 1870 | 1 | declaration | function | `makeError` |
| 1889 | 0 | declaration | async function | `printHelp` |
| 1953 | 0 | constant/internal value | constant | `TITLE_MAX_LEN` |
| 1956 | 0 | declaration | function | `deriveSessionTitle` |
| 1971 | 0 | declaration | async function | `fetchSessionTitle` |
| 1980 | 0 | declaration | export async function | `bridgeMain` |
| 2287 | 1 | type/type-alias | type | `SpawnModeSource` |
| 2581 | 2 | nested feature | object function property | `onActivity` |
| 2586 | 2 | nested feature | object function property | `onPermissionRequest` |
| 2611 | 1 | function-valued constant | function constant | `onStdinData` |
| 2651 | 1 | function-valued constant | function constant | `onSigint` |
| 2655 | 1 | function-valued constant | function constant | `onSigterm` |
| 2778 | 0 | type/class | export class | `BridgeHeadlessPermanentError` |
| 2779 | 1 | nested feature | method/function body | `constructor` |
| 2785 | 0 | type/type-alias | export type | `HeadlessBridgeOpts` |
| 2794 | 1 | nested feature | object function property | `getAccessToken` |
| 2795 | 1 | nested feature | object function property | `onAuth401` |
| 2796 | 1 | nested feature | object function property | `log` |
| 2810 | 0 | declaration | export async function | `runBridgeHeadless` |
| 2949 | 3 | nested feature | method/function body | `log` |
| 2968 | 0 | declaration | function | `createHeadlessBridgeLogger` |
| 2969 | 1 | function-valued constant | function constant | `noop` |
| 2971 | 2 | nested feature | object function property | `printBanner` |
| 2975 | 2 | nested feature | object function property | `logSessionStart` |
| 2976 | 2 | nested feature | object function property | `logSessionComplete` |
| 2977 | 2 | nested feature | object function property | `logSessionFailed` |
| 2980 | 2 | nested feature | object function property | `logError` |
| 2981 | 2 | nested feature | object function property | `logReconnected` |
| 2982 | 2 | nested feature | object function property | `addSession` |
| 2983 | 2 | nested feature | object function property | `removeSession` |

### `bridge/bridgeMessaging.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | declaration | export function | `isSDKMessage` |
| 46 | 0 | declaration | export function | `isSDKControlResponse` |
| 59 | 0 | declaration | export function | `isSDKControlRequest` |
| 77 | 0 | declaration | export function | `isEligibleBridgeMessage` |
| 103 | 0 | declaration | export function | `extractTitleText` |
| 132 | 0 | declaration | export function | `handleIngressMessage` |
| 212 | 0 | type/type-alias | export type | `ServerControlRequestHandlers` |
| 231 | 0 | constant/internal value | constant | `OUTBOUND_ONLY_ERROR` |
| 243 | 0 | declaration | export function | `handleServerControlRequest` |
| 399 | 0 | declaration | export function | `makeResultMessage` |
| 429 | 0 | type/class | export class | `BoundedUUIDSet` |
| 435 | 1 | nested feature | method/function body | `constructor` |
| 440 | 1 | nested feature | method/function body | `add` |
| 452 | 1 | nested feature | method/function body | `has` |
| 456 | 1 | nested feature | method/function body | `clear` |

### `bridge/bridgePermissionCallbacks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `BridgePermissionResponse` |
| 10 | 0 | type/type-alias | type | `BridgePermissionCallbacks` |
| 20 | 1 | type member | interface/type method signature | `sendResponse` |
| 22 | 1 | type member | interface/type method signature | `cancelRequest` |
| 25 | 1 | nested feature | object function property | `handler` |
| 32 | 0 | declaration | function | `isBridgePermissionResponse` |
| 42 | 0 | re-export | re-export | `isBridgePermissionResponse` |
| 43 | 0 | re-export | type re-export | `BridgePermissionCallbacks` |

### `bridge/bridgePointer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | constant/internal value | constant | `MAX_WORKTREE_FANOUT` |
| 40 | 0 | constant/exported value | export constant | `BRIDGE_POINTER_TTL_MS` |
| 42 | 0 | constant/internal value | constant | `BridgePointerSchema` |
| 50 | 0 | type/type-alias | export type | `BridgePointer` |
| 52 | 0 | declaration | export function | `getBridgePointerPath` |
| 62 | 0 | declaration | export async function | `writeBridgePointer` |
| 83 | 0 | declaration | export async function | `readBridgePointer` |
| 129 | 0 | declaration | export async function | `readBridgePointerAcrossWorktrees` |
| 190 | 0 | declaration | export async function | `clearBridgePointer` |
| 204 | 0 | declaration | function | `safeJsonParse` |

### `bridge/bridgeStatusUtil.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `StatusState` |
| 18 | 0 | constant/exported value | export constant | `TOOL_DISPLAY_EXPIRY_MS` |
| 21 | 0 | constant/exported value | export constant | `SHIMMER_INTERVAL_MS` |
| 23 | 0 | declaration | export function | `timestamp` |
| 31 | 0 | re-export | re-export | `formatDuration` |
| 34 | 0 | declaration | export function | `abbreviateActivity` |
| 39 | 0 | declaration | export function | `buildBridgeConnectUrl` |
| 52 | 0 | declaration | export function | `buildBridgeSessionUrl` |
| 61 | 0 | declaration | export function | `computeGlimmerIndex` |
| 79 | 0 | declaration | export function | `computeShimmerSegments` |
| 114 | 0 | type/type-alias | export type | `BridgeStatusInfo` |
| 124 | 0 | declaration | export function | `getBridgeStatus` |
| 144 | 0 | declaration | export function | `buildIdleFooterText` |
| 149 | 0 | declaration | export function | `buildActiveFooterText` |
| 154 | 0 | constant/exported value | export constant | `FAILED_FOOTER_TEXT` |
| 161 | 0 | declaration | export function | `wrapWithOsc8Link` |

### `bridge/bridgeUI.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `StatusState` |
| 30 | 0 | constant/internal value | constant | `QR_OPTIONS` |
| 37 | 0 | declaration | async function | `generateQr` |
| 42 | 0 | declaration | export function | `createBridgeLogger` |
| 95 | 1 | declaration | function | `countVisualLines` |
| 118 | 1 | declaration | function | `writeStatus` |
| 124 | 1 | declaration | function | `clearStatusLines` |
| 134 | 1 | declaration | function | `printLog` |
| 140 | 1 | declaration | function | `regenerateQr` |
| 152 | 1 | declaration | function | `renderConnectingLine` |
| 170 | 1 | declaration | function | `startConnecting` |
| 180 | 1 | declaration | function | `stopConnecting` |
| 188 | 1 | declaration | function | `renderStatusLine` |
| 295 | 2 | nested feature | method/function body | `printBanner` |
| 322 | 2 | nested feature | method/function body | `logSessionStart` |
| 332 | 2 | nested feature | method/function body | `logSessionComplete` |
| 339 | 2 | nested feature | method/function body | `logSessionFailed` |
| 346 | 2 | nested feature | method/function body | `logStatus` |
| 350 | 2 | nested feature | method/function body | `logVerbose` |
| 356 | 2 | nested feature | method/function body | `logError` |
| 360 | 2 | nested feature | method/function body | `logReconnected` |
| 367 | 2 | nested feature | method/function body | `setRepoInfo` |
| 372 | 2 | nested feature | method/function body | `setDebugLogPath` |
| 376 | 2 | nested feature | method/function body | `updateIdleStatus` |
| 388 | 2 | nested feature | method/function body | `setAttached` |
| 407 | 2 | nested feature | method/function body | `updateReconnectingStatus` |
| 427 | 2 | nested feature | method/function body | `updateFailedStatus` |
| 464 | 2 | nested feature | method/function body | `clearStatus` |
| 469 | 2 | nested feature | method/function body | `toggleQr` |
| 474 | 2 | nested feature | method/function body | `updateSessionCount` |
| 484 | 2 | nested feature | method/function body | `setSpawnModeDisplay` |
| 494 | 2 | nested feature | method/function body | `addSession` |
| 498 | 2 | nested feature | method/function body | `updateSessionActivity` |
| 504 | 2 | nested feature | method/function body | `setSessionTitle` |
| 519 | 2 | nested feature | method/function body | `removeSession` |
| 523 | 2 | nested feature | method/function body | `refreshDisplay` |

### `bridge/capacityWake.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `CapacitySignal` |
| 13 | 0 | type/type-alias | export type | `CapacityWake` |
| 20 | 1 | type member | interface/type method signature | `signal` |
| 25 | 1 | type member | interface/type method signature | `wake` |
| 28 | 0 | declaration | export function | `createCapacityWake` |
| 31 | 1 | declaration | function | `wake` |
| 36 | 1 | declaration | function | `signal` |
| 38 | 2 | function-valued constant | function constant | `abort` |
| 48 | 3 | nested feature | object function property | `cleanup` |

### `bridge/codeSessionApi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `ANTHROPIC_VERSION` |
| 18 | 0 | declaration | function | `oauthHeaders` |
| 26 | 0 | declaration | export async function | `createCodeSession` |
| 45 | 3 | nested feature | object function property | `validateStatus` |
| 86 | 0 | type/type-alias | export type | `RemoteCredentials` |
| 93 | 0 | declaration | export async function | `fetchRemoteCredentials` |
| 113 | 3 | nested feature | object function property | `validateStatus` |

### `bridge/createSession.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `GitSource` |
| 13 | 0 | type/type-alias | type | `GitOutcome` |
| 20 | 0 | type/type-alias | type | `SessionEvent` |
| 34 | 0 | declaration | export async function | `createBridgeSession` |
| 150 | 3 | nested feature | object function property | `validateStatus` |
| 190 | 0 | declaration | export async function | `getBridgeSession` |
| 263 | 0 | declaration | export async function | `archiveBridgeSession` |
| 305 | 2 | nested feature | object function property | `validateStatus` |
| 327 | 0 | declaration | export async function | `updateBridgeSessionTitle` |

### `bridge/debugUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 9 | 0 | constant/internal value | constant | `DEBUG_MSG_LIMIT` |
| 11 | 0 | constant/internal value | constant | `SECRET_FIELD_NAMES` |
| 19 | 0 | constant/internal value | constant | `SECRET_PATTERN` |
| 24 | 0 | constant/internal value | constant | `REDACT_MIN_LENGTH` |
| 26 | 0 | declaration | export function | `redactSecrets` |
| 37 | 0 | declaration | export function | `debugTruncate` |
| 46 | 0 | declaration | export function | `debugBody` |
| 60 | 0 | declaration | export function | `describeAxiosError` |
| 63 | 2 | function-valued constant | function constant | `response` |
| 88 | 0 | declaration | export function | `extractHttpStatus` |
| 106 | 0 | declaration | export function | `extractErrorDetail` |
| 128 | 0 | declaration | export function | `logBridgeSkip` |

### `bridge/envLessBridgeConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `EnvLessBridgeConfig` |
| 44 | 0 | constant/exported value | export constant | `DEFAULT_ENV_LESS_BRIDGE_CONFIG` |
| 62 | 0 | constant/internal value | constant | `envLessBridgeConfigSchema` |
| 130 | 0 | declaration | export async function | `getEnvLessBridgeConfig` |
| 147 | 0 | declaration | export async function | `checkEnvLessBridgeMinVersion` |
| 161 | 0 | declaration | export async function | `shouldShowAppUpgradeMessage` |

### `bridge/flushGate.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/class | export class | `FlushGate` |
| 20 | 1 | method/accessor | get accessor | `active` |
| 24 | 1 | method/accessor | get accessor | `pendingCount` |
| 29 | 1 | nested feature | method/function body | `start` |
| 37 | 1 | nested feature | method/function body | `end` |
| 46 | 1 | nested feature | method/function body | `enqueue` |
| 56 | 1 | nested feature | method/function body | `drop` |
| 68 | 1 | nested feature | method/function body | `deactivate` |

### `bridge/inboundAttachments.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/internal value | constant | `DOWNLOAD_TIMEOUT_MS` |
| 27 | 0 | declaration | function | `debug` |
| 31 | 0 | constant/internal value | constant | `attachmentSchema` |
| 37 | 0 | constant/internal value | constant | `attachmentsArraySchema` |
| 39 | 0 | type/type-alias | export type | `InboundAttachment` |
| 42 | 0 | declaration | export function | `extractInboundAttachments` |
| 55 | 0 | declaration | function | `sanitizeFileName` |
| 60 | 0 | declaration | function | `uploadsDir` |
| 68 | 0 | declaration | async function | `resolveOne` |
| 86 | 3 | nested feature | object function property | `validateStatus` |
| 101 | 1 | function-valued constant | function constant | `prefix` |
| 123 | 0 | declaration | export async function | `resolveInboundAttachments` |
| 142 | 0 | declaration | export function | `prependPathRefs` |
| 167 | 0 | declaration | export async function | `resolveAndPrepend` |

### `bridge/inboundMessages.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | declaration | export function | `extractInboundMessageFields` |
| 52 | 0 | declaration | export function | `normalizeImageBlocks` |
| 75 | 0 | declaration | function | `isMalformedBase64Image` |

### `bridge/initReplBridge.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 75 | 0 | type/type-alias | export type | `InitBridgeOptions` |
| 110 | 0 | declaration | export async function | `initReplBridge` |
| 314 | 1 | function-valued constant | function constant | `patch` |
| 333 | 1 | function-valued constant | function constant | `generateAndPatch` |
| 349 | 1 | function-valued constant | function constant | `onUserMessage` |
| 500 | 2 | nested feature | object function property | `createSession` |
| 507 | 2 | nested feature | object function property | `archiveSession` |
| 528 | 2 | nested feature | object function property | `getCurrentTitle` |
| 547 | 0 | constant/internal value | constant | `TITLE_MAX_LEN` |
| 555 | 0 | declaration | function | `deriveTitle` |

### `bridge/jwtUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | function | `formatDuration` |
| 21 | 0 | declaration | export function | `decodeJwtPayload` |
| 38 | 0 | declaration | export function | `decodeJwtExpiry` |
| 52 | 0 | constant/internal value | constant | `TOKEN_REFRESH_BUFFER_MS` |
| 55 | 0 | constant/internal value | constant | `FALLBACK_REFRESH_INTERVAL_MS` |
| 58 | 0 | constant/internal value | constant | `MAX_REFRESH_FAILURES` |
| 61 | 0 | constant/internal value | constant | `REFRESH_RETRY_DELAY_MS` |
| 72 | 0 | declaration | export function | `createTokenRefreshScheduler` |
| 78 | 1 | nested feature | object function property | `getAccessToken` |
| 79 | 1 | nested feature | object function property | `onRefresh` |
| 84 | 1 | nested feature | object function property | `schedule` |
| 85 | 1 | nested feature | object function property | `scheduleFromExpiresIn` |
| 86 | 1 | nested feature | object function property | `cancel` |
| 87 | 1 | nested feature | object function property | `cancelAll` |
| 96 | 1 | declaration | function | `nextGeneration` |
| 97 | 2 | function-valued constant | function constant | `gen` |
| 102 | 1 | declaration | function | `schedule` |
| 147 | 1 | declaration | function | `scheduleFromExpiresIn` |
| 165 | 1 | declaration | async function | `doRefresh` |
| 186 | 3 | function-valued constant | function constant | `failures` |
| 232 | 1 | declaration | function | `cancel` |
| 243 | 1 | declaration | function | `cancelAll` |

### `bridge/pollConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `PollIntervalConfig` |
| 25 | 0 | constant/internal value | constant | `zeroOrAtLeast100` |
| 28 | 0 | constant/internal value | constant | `pollIntervalConfigSchema` |
| 102 | 0 | declaration | export function | `getPollIntervalConfig` |

### `bridge/pollConfigDefaults.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/internal value | constant | `POLL_INTERVAL_MS_NOT_AT_CAPACITY` |
| 30 | 0 | constant/internal value | constant | `POLL_INTERVAL_MS_AT_CAPACITY` |
| 38 | 0 | constant/internal value | constant | `MULTISESSION_POLL_INTERVAL_MS_NOT_AT_CAPACITY` |
| 40 | 0 | constant/internal value | constant | `MULTISESSION_POLL_INTERVAL_MS_PARTIAL_CAPACITY` |
| 42 | 0 | constant/internal value | constant | `MULTISESSION_POLL_INTERVAL_MS_AT_CAPACITY` |
| 44 | 0 | type/type-alias | export type | `PollIntervalConfig` |
| 55 | 0 | constant/exported value | export constant | `DEFAULT_POLL_CONFIG` |

### `bridge/remoteBridgeCore.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 1 | type/type-alias | type | `ReplBridgeTransport` |
| 44 | 1 | type/type-alias | type | `EnvLessBridgeConfig` |
| 62 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 74 | 0 | constant/internal value | constant | `ANTHROPIC_VERSION` |
| 79 | 0 | type/type-alias | type | `ConnectCause` |
| 81 | 0 | declaration | function | `oauthHeaders` |
| 89 | 0 | type/type-alias | export type | `EnvLessBridgeParams` |
| 93 | 1 | nested feature | object function property | `getAccessToken` |
| 101 | 1 | nested feature | object function property | `toSDKMessages` |
| 140 | 0 | declaration | export async function | `initEnvLessBridgeCore` |
| 234 | 3 | nested feature | object function property | `getAuthToken` |
| 301 | 1 | declaration | function | `onConnectTimeout` |
| 319 | 2 | nested feature | object function property | `getAccessToken` |
| 328 | 2 | nested feature | object function property | `onRefresh` |
| 329 | 3 | nested feature | method/function body | `void` |
| 380 | 1 | declaration | function | `wireTransportCallbacks` |
| 477 | 1 | declaration | async function | `rebuildTransport` |
| 498 | 4 | nested feature | object function property | `getAuthToken` |
| 530 | 1 | declaration | async function | `recoverFromAuthFailure` |
| 607 | 1 | declaration | function | `drainFlushGate` |
| 624 | 1 | declaration | async function | `flushHistory` |
| 664 | 1 | declaration | async function | `teardown` |
| 767 | 2 | nested feature | method/function body | `writeMessages` |
| 813 | 2 | nested feature | method/function body | `writeSdkMessages` |
| 824 | 2 | nested feature | method/function body | `sendControlRequest` |
| 840 | 2 | nested feature | method/function body | `sendControlResponse` |
| 852 | 2 | nested feature | method/function body | `sendControlCancelRequest` |
| 873 | 2 | nested feature | method/function body | `sendResult` |
| 882 | 2 | nested feature | method/function body | `teardown` |
| 892 | 0 | declaration | async function | `withRetry` |
| 919 | 1 | type/type-alias | type | `RemoteCredentials` |
| 924 | 1 | type/type-alias | type | `RemoteCredentials` |
| 931 | 0 | declaration | export async function | `fetchRemoteCredentials` |
| 950 | 0 | type/type-alias | type | `ArchiveStatus` |
| 956 | 0 | type/type-alias | type | `ArchiveTelemetryStatus` |
| 963 | 0 | declaration | async function | `archiveSession` |
| 994 | 3 | nested feature | object function property | `validateStatus` |

### `bridge/replBridge.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 36 | 1 | type/type-alias | type | `ReplBridgeTransport` |
| 59 | 1 | type/type-alias | type | `PollIntervalConfig` |
| 70 | 0 | type/type-alias | export type | `ReplBridgeHandle` |
| 74 | 1 | type member | interface/type method signature | `writeMessages` |
| 75 | 1 | type member | interface/type method signature | `writeSdkMessages` |
| 76 | 1 | type member | interface/type method signature | `sendControlRequest` |
| 77 | 1 | type member | interface/type method signature | `sendControlResponse` |
| 78 | 1 | type member | interface/type method signature | `sendControlCancelRequest` |
| 79 | 1 | type member | interface/type method signature | `sendResult` |
| 80 | 1 | type member | interface/type method signature | `teardown` |
| 83 | 0 | type/type-alias | export type | `BridgeState` |
| 91 | 0 | type/type-alias | export type | `BridgeCoreParams` |
| 105 | 1 | nested feature | object function property | `getAccessToken` |
| 130 | 1 | nested feature | object function property | `archiveSession` |
| 228 | 0 | type/type-alias | export type | `BridgeCoreHandle` |
| 234 | 1 | type member | interface/type method signature | `getSSESequenceNum` |
| 244 | 0 | constant/internal value | constant | `POLL_ERROR_INITIAL_DELAY_MS` |
| 245 | 0 | constant/internal value | constant | `POLL_ERROR_MAX_DELAY_MS` |
| 246 | 0 | constant/internal value | constant | `POLL_ERROR_GIVE_UP_MS` |
| 249 | 0 | constant/internal value | constant | `initSequence` |
| 260 | 0 | declaration | export async function | `initBridgeCore` |
| 381 | 1 | declaration | async function | `tryReconnectInPlace` |
| 605 | 1 | declaration | async function | `reconnectEnvironmentWithSession` |
| 617 | 1 | declaration | async function | `doReconnect` |
| 841 | 1 | declaration | function | `getOAuthToken` |
| 848 | 1 | declaration | function | `drainFlushGate` |
| 874 | 1 | declaration | function | `triggerTeardown` |
| 887 | 1 | declaration | function | `handleTransportPermanentClose` |
| 989 | 3 | nested feature | object function property | `fireClose` |
| 997 | 3 | nested feature | object function property | `forceReconnect` |
| 1003 | 3 | nested feature | object function property | `describe` |
| 1010 | 2 | nested feature | object function property | `getCredentials` |
| 1014 | 2 | nested feature | object function property | `getWsState` |
| 1018 | 2 | nested feature | object function property | `isAtCapacity` |
| 1021 | 2 | nested feature | object function property | `getHeartbeatInfo` |
| 1038 | 2 | nested feature | object function property | `onHeartbeatFatal` |
| 1070 | 2 | nested feature | method/function body | `onEnvironmentLost` |
| 1193 | 3 | function-valued constant | function constant | `onServerControlRequest` |
| 1208 | 3 | function-valued constant | function constant | `wireTransport` |
| 1481 | 5 | nested feature | object function property | `onBatchDropped` |
| 1679 | 2 | method/accessor | get accessor | `bridgeSessionId` |
| 1682 | 2 | method/accessor | get accessor | `environmentId` |
| 1685 | 2 | nested feature | method/function body | `getSSESequenceNum` |
| 1694 | 2 | nested feature | method/function body | `writeMessages` |
| 1757 | 2 | nested feature | method/function body | `writeSdkMessages` |
| 1779 | 2 | nested feature | method/function body | `sendControlRequest` |
| 1792 | 2 | nested feature | method/function body | `sendControlResponse` |
| 1803 | 2 | nested feature | method/function body | `sendControlCancelRequest` |
| 1820 | 2 | nested feature | method/function body | `sendResult` |
| 1832 | 2 | nested feature | method/function body | `teardown` |
| 1851 | 0 | declaration | async function | `startWorkPollLoop` |
| 1867 | 1 | nested feature | object function property | `getCredentials` |

### `bridge/replBridgeHandle.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `handle` |
| 18 | 0 | declaration | export function | `setReplBridgeHandle` |
| 25 | 0 | declaration | export function | `getReplBridgeHandle` |
| 33 | 0 | declaration | export function | `getSelfBridgeCompatId` |

### `bridge/replBridgeTransport.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | type/type-alias | export type | `ReplBridgeTransport` |
| 24 | 1 | type member | interface/type method signature | `write` |
| 25 | 1 | type member | interface/type method signature | `writeBatch` |
| 26 | 1 | type member | interface/type method signature | `close` |
| 27 | 1 | type member | interface/type method signature | `isConnectedStatus` |
| 28 | 1 | type member | interface/type method signature | `getStateLabel` |
| 29 | 1 | type member | interface/type method signature | `setOnData` |
| 30 | 1 | type member | interface/type method signature | `setOnClose` |
| 31 | 1 | type member | interface/type method signature | `setOnConnect` |
| 32 | 1 | type member | interface/type method signature | `connect` |
| 42 | 1 | type member | interface/type method signature | `getLastSequenceNum` |
| 56 | 1 | type member | interface/type method signature | `reportState` |
| 58 | 1 | type member | interface/type method signature | `reportMetadata` |
| 64 | 1 | type member | interface/type method signature | `reportDelivery` |
| 69 | 1 | type member | interface/type method signature | `flush` |
| 78 | 0 | declaration | export function | `createV1ReplTransport` |
| 82 | 2 | nested feature | object function property | `write` |
| 83 | 2 | nested feature | object function property | `writeBatch` |
| 84 | 2 | nested feature | object function property | `close` |
| 85 | 2 | nested feature | object function property | `isConnectedStatus` |
| 86 | 2 | nested feature | object function property | `getStateLabel` |
| 87 | 2 | nested feature | object function property | `setOnData` |
| 88 | 2 | nested feature | object function property | `setOnClose` |
| 89 | 2 | nested feature | object function property | `setOnConnect` |
| 90 | 2 | nested feature | object function property | `connect` |
| 94 | 2 | nested feature | object function property | `getLastSequenceNum` |
| 95 | 2 | method/accessor | get accessor | `droppedBatchCount` |
| 98 | 2 | nested feature | object function property | `reportState` |
| 99 | 2 | nested feature | object function property | `reportMetadata` |
| 100 | 2 | nested feature | object function property | `reportDelivery` |
| 101 | 2 | nested feature | object function property | `flush` |
| 119 | 0 | declaration | export async function | `createV2ReplTransport` |
| 209 | 2 | nested feature | object function property | `onEpochMismatch` |
| 271 | 2 | nested feature | method/function body | `write` |
| 274 | 2 | nested feature | method/function body | `writeBatch` |
| 284 | 2 | nested feature | method/function body | `close` |
| 289 | 2 | nested feature | method/function body | `isConnectedStatus` |
| 294 | 2 | nested feature | method/function body | `getStateLabel` |
| 301 | 2 | nested feature | method/function body | `setOnData` |
| 304 | 2 | nested feature | method/function body | `setOnClose` |
| 316 | 2 | nested feature | method/function body | `setOnConnect` |
| 319 | 2 | nested feature | method/function body | `getLastSequenceNum` |
| 324 | 2 | nested feature | method/function body | `reportState` |
| 327 | 2 | nested feature | method/function body | `reportMetadata` |
| 330 | 2 | nested feature | method/function body | `reportDelivery` |
| 333 | 2 | nested feature | method/function body | `flush` |
| 336 | 2 | nested feature | method/function body | `connect` |

### `bridge/sessionIdCompat.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `_isCseShimEnabled` |
| 21 | 0 | declaration | export function | `setCseShimGate` |
| 38 | 0 | declaration | export function | `toCompatSessionId` |
| 54 | 0 | declaration | export function | `toInfraSessionId` |

### `bridge/sessionRunner.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `MAX_ACTIVITIES` |
| 17 | 0 | constant/internal value | constant | `MAX_STDERR_LINES` |
| 24 | 0 | declaration | export function | `safeFilenameId` |
| 33 | 0 | type/type-alias | export type | `PermissionRequest` |
| 45 | 0 | type/type-alias | type | `SessionSpawnerDeps` |
| 60 | 1 | nested feature | object function property | `onDebug` |
| 70 | 0 | constant/internal value | constant | `TOOL_VERBS` |
| 91 | 0 | declaration | function | `toolSummary` |
| 107 | 0 | declaration | function | `extractActivities` |
| 139 | 5 | function-valued constant | function constant | `name` |
| 140 | 5 | function-valued constant | function constant | `input` |
| 151 | 5 | function-valued constant | function constant | `text` |
| 207 | 0 | declaration | function | `extractUserMessageText` |
| 237 | 0 | declaration | function | `inputPreview` |
| 248 | 0 | declaration | export function | `createSessionSpawner` |
| 250 | 2 | nested feature | method/function body | `spawn` |
| 488 | 4 | method/accessor | get accessor | `currentActivity` |
| 491 | 4 | nested feature | method/function body | `kill` |
| 504 | 4 | nested feature | method/function body | `forceKill` |
| 519 | 4 | nested feature | method/function body | `writeStdin` |
| 527 | 4 | nested feature | method/function body | `updateAccessToken` |
| 550 | 0 | re-export | re-export | `_extractActivitiesForTesting` |

### `bridge/trustedDevice.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | constant/internal value | constant | `TRUSTED_DEVICE_GATE` |
| 35 | 0 | declaration | function | `isGateEnabled` |
| 45 | 0 | function-valued constant | function constant | `readStoredToken` |
| 54 | 0 | declaration | export function | `getTrustedDeviceToken` |
| 61 | 0 | declaration | export function | `clearTrustedDeviceTokenCache` |
| 72 | 0 | declaration | export function | `clearTrustedDeviceToken` |
| 98 | 0 | declaration | export async function | `enrollTrustedDevice` |
| 157 | 4 | nested feature | object function property | `validateStatus` |

### `bridge/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/exported value | export constant | `DEFAULT_SESSION_TIMEOUT_MS` |
| 5 | 0 | constant/exported value | export constant | `BRIDGE_LOGIN_INSTRUCTION` |
| 9 | 0 | constant/exported value | export constant | `BRIDGE_LOGIN_ERROR` |
| 14 | 0 | constant/exported value | export constant | `REMOTE_CONTROL_DISCONNECTED_MSG` |
| 18 | 0 | type/type-alias | export type | `WorkData` |
| 23 | 0 | type/type-alias | export type | `WorkResponse` |
| 33 | 0 | type/type-alias | export type | `WorkSecret` |
| 53 | 0 | type/type-alias | export type | `SessionDoneStatus` |
| 55 | 0 | type/type-alias | export type | `SessionActivityType` |
| 57 | 0 | type/type-alias | export type | `SessionActivity` |
| 69 | 0 | type/type-alias | export type | `SpawnMode` |
| 79 | 0 | type/type-alias | export type | `BridgeWorkerType` |
| 81 | 0 | type/type-alias | export type | `BridgeConfig` |
| 124 | 0 | type/type-alias | export type | `PermissionResponseEvent` |
| 133 | 0 | type/type-alias | export type | `BridgeApiClient` |
| 134 | 1 | nested feature | method/function body | `registerBridgeEnvironment` |
| 150 | 1 | type member | interface/type method signature | `stopWork` |
| 152 | 1 | type member | interface/type method signature | `deregisterEnvironment` |
| 160 | 1 | type member | interface/type method signature | `archiveSession` |
| 165 | 1 | type member | interface/type method signature | `reconnectSession` |
| 178 | 0 | type/type-alias | export type | `SessionHandle` |
| 181 | 1 | type member | interface/type method signature | `kill` |
| 182 | 1 | type member | interface/type method signature | `forceKill` |
| 187 | 1 | type member | interface/type method signature | `writeStdin` |
| 189 | 1 | type member | interface/type method signature | `updateAccessToken` |
| 192 | 0 | type/type-alias | export type | `SessionSpawnOpts` |
| 209 | 0 | type/type-alias | export type | `SessionSpawner` |
| 210 | 1 | type member | interface/type method signature | `spawn` |
| 213 | 0 | type/type-alias | export type | `BridgeLogger` |
| 214 | 1 | type member | interface/type method signature | `printBanner` |
| 215 | 1 | type member | interface/type method signature | `logSessionStart` |
| 216 | 1 | type member | interface/type method signature | `logSessionComplete` |
| 217 | 1 | type member | interface/type method signature | `logSessionFailed` |
| 218 | 1 | type member | interface/type method signature | `logStatus` |
| 219 | 1 | type member | interface/type method signature | `logVerbose` |
| 220 | 1 | type member | interface/type method signature | `logError` |
| 222 | 1 | type member | interface/type method signature | `logReconnected` |
| 224 | 1 | type member | interface/type method signature | `updateIdleStatus` |
| 226 | 1 | type member | interface/type method signature | `updateReconnectingStatus` |
| 233 | 1 | type member | interface/type method signature | `clearStatus` |
| 235 | 1 | type member | interface/type method signature | `setRepoInfo` |
| 237 | 1 | type member | interface/type method signature | `setDebugLogPath` |
| 239 | 1 | type member | interface/type method signature | `setAttached` |
| 241 | 1 | type member | interface/type method signature | `updateFailedStatus` |
| 243 | 1 | type member | interface/type method signature | `toggleQr` |
| 245 | 1 | type member | interface/type method signature | `updateSessionCount` |
| 247 | 1 | type member | interface/type method signature | `setSpawnModeDisplay` |
| 249 | 1 | type member | interface/type method signature | `addSession` |
| 251 | 1 | type member | interface/type method signature | `updateSessionActivity` |
| 257 | 1 | type member | interface/type method signature | `setSessionTitle` |
| 259 | 1 | type member | interface/type method signature | `removeSession` |
| 261 | 1 | type member | interface/type method signature | `refreshDisplay` |

### `bridge/workSecret.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `decodeWorkSecret` |
| 41 | 0 | declaration | export function | `buildSdkUrl` |
| 62 | 0 | declaration | export function | `sameSessionId` |
| 81 | 0 | declaration | export function | `buildCCRv2SdkUrl` |
| 97 | 0 | declaration | export async function | `registerWorker` |

### `cli/exit.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `cliError` |
| 27 | 0 | declaration | export function | `cliOk` |

### `cli/handlers/agents.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `ResolvedAgent` |
| 20 | 0 | declaration | function | `formatAgent` |
| 32 | 0 | declaration | export async function | `agentsHandler` |

### `cli/handlers/auth.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 50 | 0 | declaration | export async function | `installOAuthTokens` |
| 112 | 0 | declaration | export async function | `authLogin` |
| 232 | 0 | declaration | export async function | `authStatus` |
| 321 | 0 | declaration | export async function | `authLogout` |

### `cli/handlers/autoMode.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 1 | type/type-alias | type | `AutoModeRules` |
| 20 | 0 | declaration | function | `writeRules` |
| 24 | 0 | declaration | export function | `autoModeDefaultsHandler` |
| 35 | 0 | declaration | export function | `autoModeConfigHandler` |
| 49 | 0 | constant/internal value | constant | `CRITIQUE_SYSTEM_PROMPT` |
| 73 | 0 | declaration | export async function | `autoModeCritiqueHandler` |
| 151 | 0 | declaration | function | `formatRulesForCritique` |

### `cli/handlers/mcp.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | declaration | async function | `checkMcpServerHealth` |
| 42 | 0 | declaration | export async function | `mcpServeHandler` |
| 74 | 0 | declaration | export async function | `mcpRemoveHandler` |
| 79 | 1 | function-valued constant | function constant | `cleanupSecureStorage` |
| 144 | 0 | declaration | export async function | `mcpListHandler` |
| 193 | 0 | declaration | export async function | `mcpGetHandler` |
| 286 | 0 | declaration | export async function | `mcpAddJsonHandler` |
| 317 | 0 | declaration | export async function | `mcpAddFromDesktopHandler` |
| 352 | 0 | declaration | export async function | `mcpResetChoicesHandler` |

### `cli/handlers/plugins.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 11 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 54 | 1 | type/type-alias | type | `ValidationResult` |
| 63 | 0 | re-export | re-export | `VALID_INSTALLABLE_SCOPES` |
| 68 | 0 | declaration | export function | `handleMarketplaceError` |
| 73 | 0 | declaration | function | `printValidationResult` |
| 101 | 0 | declaration | export async function | `pluginValidateHandler` |
| 157 | 0 | declaration | export async function | `pluginListHandler` |
| 447 | 0 | declaration | export async function | `marketplaceAddHandler` |
| 527 | 0 | declaration | export async function | `marketplaceListHandler` |
| 595 | 0 | declaration | export async function | `marketplaceRemoveHandler` |
| 616 | 0 | declaration | export async function | `marketplaceUpdateHandler` |
| 668 | 0 | declaration | export async function | `pluginInstallHandler` |
| 704 | 0 | declaration | export async function | `pluginUninstallHandler` |
| 740 | 0 | declaration | export async function | `pluginEnableHandler` |
| 782 | 0 | declaration | export async function | `pluginDisableHandler` |
| 846 | 0 | declaration | export async function | `pluginUpdateHandler` |

### `cli/handlers/util.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | declaration | export async function | `setupTokenHandler` |
| 53 | 0 | constant/internal value | constant | `DoctorLazy` |
| 56 | 0 | declaration | function | `DoctorWithPlugins` |
| 72 | 0 | declaration | export async function | `doctorHandler` |
| 90 | 0 | declaration | export async function | `installHandler` |

### `cli/ndjsonSafeStringify.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `JS_LINE_TERMINATORS` |
| 18 | 0 | declaration | function | `escapeJsLineTerminators` |
| 30 | 0 | declaration | export function | `ndjsonSafeStringify` |

### `cli/print.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `Command` |
| 27 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 37 | 1 | type/type-alias | type | `AgentDefinition` |
| 58 | 1 | type/type-alias | type | `RequiresActionDetails` |
| 59 | 1 | type/type-alias | type | `SessionExternalMetadata` |
| 71 | 1 | type/type-alias | type | `TurnInterruptionState` |
| 187 | 1 | type/type-alias | type | `PromptVariant` |
| 265 | 1 | type/type-alias | type | `ClaudeAILimits` |
| 295 | 1 | type/type-alias | type | `ChannelEntry` |
| 358 | 0 | constant/internal value | constant | `coordinatorModeModule` |
| 361 | 0 | constant/internal value | constant | `proactiveModule` |
| 365 | 0 | constant/internal value | constant | `cronSchedulerModule` |
| 368 | 0 | constant/internal value | constant | `cronJitterConfigModule` |
| 371 | 0 | constant/internal value | constant | `cronGate` |
| 374 | 0 | constant/internal value | constant | `extractMemoriesModule` |
| 379 | 0 | constant/internal value | constant | `SHUTDOWN_TEAM_PROMPT` |
| 394 | 0 | constant/internal value | constant | `MAX_RECEIVED_UUIDS` |
| 395 | 0 | constant/internal value | constant | `receivedMessageUuids` |
| 396 | 0 | constant/internal value | constant | `receivedMessageUuidsOrder` |
| 398 | 0 | declaration | function | `trackReceivedMessageUuid` |
| 417 | 0 | type/type-alias | type | `PromptValue` |
| 419 | 0 | declaration | function | `toBlocks` |
| 428 | 0 | declaration | export function | `joinPromptValues` |
| 443 | 0 | declaration | export function | `canBatchWith` |
| 455 | 0 | declaration | export async function | `runHeadless` |
| 630 | 3 | function-valued constant | function constant | `message` |
| 808 | 1 | function-valued constant | function constant | `onPermissionPrompt` |
| 976 | 0 | declaration | function | `runHeadlessStreaming` |
| 1027 | 1 | function-valued constant | function constant | `sigintHandler` |
| 1038 | 1 | nested feature | method/function body | `registerCleanup` |
| 1129 | 1 | function-valued constant | function constant | `rateLimitListener` |
| 1222 | 1 | declaration | function | `injectModelSwitchBreadcrumbs` |
| 1263 | 1 | declaration | function | `registerElicitationHandlers` |
| 1389 | 1 | declaration | async function | `updateSdkMcp` |
| 1474 | 1 | function-valued constant | function constant | `buildAllTools` |
| 1517 | 1 | declaration | function | `forwardMessagesToBridge` |
| 1548 | 1 | declaration | function | `applyMcpServerChanges` |
| 1556 | 2 | function-valued constant | async function constant | `doWork` |
| 1612 | 1 | declaration | function | `buildMcpServerStatuses` |
| 1704 | 1 | declaration | async function | `installPluginsAndApplyMcpInBackground` |
| 1760 | 1 | declaration | async function | `refreshPluginState` |
| 1792 | 1 | declaration | async function | `applyPluginMcpDiff` |
| 1837 | 2 | nested feature | method/function body | `setTimeout` |
| 1859 | 1 | nested feature | method/function body | `subscribeToCommandQueue` |
| 1865 | 1 | function-valued constant | async function constant | `run` |
| 1924 | 2 | function-valued constant | function constant | `isMainThread` |
| 1934 | 3 | function-valued constant | async function constant | `drainCommandQueue` |
| 2035 | 6 | function-valued constant | function constant | `isValidStatus` |
| 2168 | 7 | nested feature | object function property | `getReadFileCache` |
| 2172 | 7 | nested feature | object function property | `setReadFileCache` |
| 2189 | 7 | nested feature | object function property | `handleElicitation` |
| 2201 | 7 | nested feature | object function property | `setSDKStatus` |
| 2689 | 2 | nested feature | method/function body | `setOnEnqueue` |
| 2710 | 3 | nested feature | object function property | `onFire` |
| 2729 | 3 | nested feature | object function property | `isLoading` |
| 2731 | 3 | nested feature | object function property | `isKilled` |
| 2736 | 1 | function-valued constant | function constant | `sendControlResponseSuccess` |
| 2750 | 1 | function-valued constant | function constant | `sendControlResponseError` |
| 2772 | 3 | nested feature | object function property | `onEnqueued` |
| 2813 | 1 | nested feature | method/function body | `void` |
| 3041 | 7 | function-valued constant | function constant | `content` |
| 3347 | 8 | nested feature | object function property | `onWaitingForCallback` |
| 3791 | 5 | function-valued constant | function constant | `titleSignal` |
| 3796 | 5 | nested feature | method/function body | `void` |
| 3832 | 5 | nested feature | method/function body | `void` |
| 3919 | 9 | nested feature | method/function body | `onInboundMessage` |
| 3931 | 9 | nested feature | method/function body | `onPermissionResponse` |
| 3937 | 9 | nested feature | method/function body | `onInterrupt` |
| 3940 | 9 | nested feature | method/function body | `onSetModel` |
| 3946 | 9 | nested feature | method/function body | `onSetMaxThinkingTokens` |
| 3958 | 9 | nested feature | method/function body | `onStateChange` |
| 4149 | 0 | declaration | export function | `createCanUseToolWithPermissionPrompt` |
| 4152 | 1 | function-valued constant | async function constant | `canUseTool` |
| 4267 | 0 | declaration | export function | `getCanUseToolFn` |
| 4336 | 0 | declaration | async function | `handleInitializeRequest` |
| 4520 | 0 | declaration | async function | `handleRewindFiles` |
| 4568 | 0 | declaration | function | `handleSetPermissionMode` |
| 4662 | 0 | declaration | function | `handleChannelEnable` |
| 4668 | 1 | function-valued constant | function constant | `respondError` |
| 4786 | 0 | declaration | function | `reregisterChannelHandlerAfterReconnect` |
| 4841 | 0 | declaration | function | `emitLoadError` |
| 4875 | 0 | declaration | export function | `removeInterruptedMessage` |
| 4887 | 0 | type/type-alias | type | `LoadInitialMessagesResult` |
| 4893 | 0 | declaration | async function | `loadInitialMessages` |
| 5199 | 0 | declaration | function | `getStructuredIO` |
| 5241 | 0 | declaration | export async function | `handleOrphanedPermissionResponse` |
| 5248 | 1 | nested feature | object function property | `setAppState` |
| 5306 | 0 | type/type-alias | export type | `DynamicMcpState` |
| 5316 | 0 | declaration | function | `toScopedConfig` |
| 5328 | 0 | type/type-alias | export type | `SdkMcpState` |
| 5337 | 0 | type/type-alias | export type | `McpSetServersResult` |
| 5353 | 0 | declaration | export async function | `handleMcpSetServers` |
| 5450 | 0 | declaration | export async function | `reconcileMcpServers` |

### `cli/remoteIO.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 0 | type/class | export class | `RemoteIO` |
| 74 | 2 | function-valued constant | function constant | `refreshHeaders` |
| 159 | 3 | nested feature | method/function body | `setCommandLifecycleListener` |
| 162 | 3 | nested feature | method/function body | `setSessionStateChangedListener` |
| 209 | 3 | nested feature | method/function body | `void` |
| 217 | 1 | nested feature | method/function body | `flushInternalEvents` |
| 221 | 1 | method/accessor | get accessor | `internalEventsPending` |
| 231 | 1 | nested feature | method/function body | `write` |
| 247 | 1 | nested feature | method/function body | `close` |

### `cli/structuredIO.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 1 | type/type-alias | type | `Output` |
| 50 | 1 | type/type-alias | type | `RequiresActionDetails` |
| 51 | 1 | type/type-alias | type | `SessionExternalMetadata` |
| 62 | 0 | constant/exported value | export constant | `SANDBOX_NETWORK_ACCESS_TOOL_NAME` |
| 64 | 0 | declaration | function | `serializeDecisionReason` |
| 93 | 0 | declaration | function | `buildRequiresActionDetails` |
| 119 | 0 | type/type-alias | type | `PendingRequest` |
| 120 | 1 | nested feature | object function property | `resolve` |
| 121 | 1 | nested feature | object function property | `reject` |
| 133 | 0 | constant/internal value | constant | `MAX_RESOLVED_TOOL_USE_IDS` |
| 135 | 0 | type/class | export class | `StructuredIO` |
| 176 | 1 | nested feature | method/function body | `trackResolvedToolUseId` |
| 190 | 1 | nested feature | method/function body | `flushInternalEvents` |
| 195 | 1 | method/accessor | get accessor | `internalEventsPending` |
| 204 | 1 | nested feature | method/function body | `prependUserMessage` |
| 222 | 2 | function-valued constant | async function constant | `splitAndProcess` |
| 263 | 1 | nested feature | method/function body | `getPendingPermissionRequests` |
| 270 | 1 | nested feature | object function property | `callback` |
| 283 | 1 | nested feature | method/function body | `injectControlResponse` |
| 317 | 1 | nested feature | object function property | `callback` |
| 328 | 1 | nested feature | object function property | `callback` |
| 465 | 1 | nested feature | method/function body | `write` |
| 490 | 2 | function-valued constant | function constant | `aborted` |
| 518 | 5 | nested feature | object function property | `resolve` |
| 572 | 3 | function-valued constant | function constant | `onParentAbort` |
| 661 | 1 | nested feature | method/function body | `createHookCallback` |
| 731 | 1 | nested feature | method/function body | `createSandboxAskCallback` |
| 776 | 0 | declaration | function | `exitWithMessage` |
| 787 | 0 | declaration | async function | `executePermissionRequestHooksForSDK` |

### `cli/transports/ccrClient.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | constant/internal value | constant | `DEFAULT_HEARTBEAT_INTERVAL_MS` |
| 42 | 0 | constant/internal value | constant | `STREAM_EVENT_FLUSH_INTERVAL_MS` |
| 45 | 0 | declaration | function | `alwaysValidStatus` |
| 49 | 0 | type/type-alias | export type | `CCRInitFailReason` |
| 55 | 0 | type/class | export class | `CCRInitError` |
| 56 | 1 | nested feature | method/function body | `constructor` |
| 68 | 0 | constant/internal value | constant | `MAX_CONSECUTIVE_AUTH_FAILURES` |
| 70 | 0 | type/type-alias | type | `EventPayload` |
| 76 | 0 | type/type-alias | type | `ClientEvent` |
| 86 | 0 | type/type-alias | type | `CoalescedStreamEvent` |
| 104 | 0 | type/type-alias | export type | `StreamAccumulatorState` |
| 116 | 0 | declaration | export function | `createStreamAccumulator` |
| 120 | 0 | declaration | function | `scopeKey` |
| 141 | 0 | declaration | export function | `accumulateStreamEvents` |
| 176 | 4 | function-valued constant | function constant | `chunks` |
| 210 | 0 | declaration | export function | `clearStreamAccumulatorForMessage` |
| 225 | 0 | type/type-alias | type | `RequestResult` |
| 227 | 0 | type/type-alias | type | `WorkerEvent` |
| 233 | 0 | type/type-alias | export type | `InternalEvent` |
| 243 | 0 | type/type-alias | type | `ListInternalEventsResponse` |
| 248 | 0 | type/type-alias | type | `WorkerStateResponse` |
| 262 | 0 | type/class | export class | `CCRClient` |
| 347 | 3 | nested feature | object function property | `send` |
| 368 | 3 | nested feature | object function property | `send` |
| 391 | 3 | nested feature | object function property | `send` |
| 416 | 3 | nested feature | object function property | `send` |
| 459 | 1 | nested feature | method/function body | `initialize` |
| 504 | 2 | nested feature | method/function body | `registerSessionActivityCallback` |
| 530 | 1 | nested feature | method/function body | `getWorkerState` |
| 645 | 1 | nested feature | method/function body | `reportState` |
| 661 | 1 | nested feature | method/function body | `reportMetadata` |
| 669 | 1 | nested feature | method/function body | `handleEpochMismatch` |
| 678 | 1 | nested feature | method/function body | `startHeartbeat` |
| 680 | 2 | function-valued constant | function constant | `schedule` |
| 687 | 2 | function-valued constant | function constant | `tick` |
| 698 | 1 | nested feature | method/function body | `stopHeartbeat` |
| 706 | 1 | nested feature | method/function body | `sendHeartbeat` |
| 735 | 1 | nested feature | method/function body | `writeEvent` |
| 754 | 1 | nested feature | method/function body | `toClientEvent` |
| 771 | 1 | nested feature | method/function body | `flushStreamEventBuffer` |
| 820 | 1 | nested feature | method/function body | `flushInternalEvents` |
| 831 | 1 | nested feature | method/function body | `flush` |
| 842 | 1 | nested feature | method/function body | `readInternalEvents` |
| 852 | 1 | nested feature | method/function body | `readSubagentInternalEvents` |
| 972 | 1 | nested feature | method/function body | `getWorkerEpoch` |
| 977 | 1 | method/accessor | get accessor | `internalEventsPending` |
| 982 | 1 | nested feature | method/function body | `close` |

### `cli/transports/HybridTransport.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `WebSocketTransportOptions` |
| 12 | 0 | constant/internal value | constant | `BATCH_FLUSH_INTERVAL_MS` |
| 15 | 0 | constant/internal value | constant | `POST_TIMEOUT_MS` |
| 22 | 0 | constant/internal value | constant | `CLOSE_GRACE_MS` |
| 54 | 0 | type/class | export class | `HybridTransport` |
| 93 | 3 | nested feature | object function property | `onBatchDropped` |
| 104 | 3 | nested feature | object function property | `send` |
| 117 | 1 | nested feature | method/function body | `write` |
| 135 | 1 | nested feature | method/function body | `writeBatch` |
| 141 | 1 | method/accessor | get accessor | `droppedBatchCount` |
| 149 | 1 | nested feature | method/function body | `flush` |
| 155 | 1 | nested feature | method/function body | `takeStreamEvents` |
| 166 | 1 | nested feature | method/function body | `flushStreamEvents` |
| 171 | 1 | nested feature | method/function body | `close` |
| 202 | 1 | nested feature | method/function body | `postOnce` |
| 222 | 4 | nested feature | object function property | `validateStatus` |
| 269 | 0 | declaration | function | `convertWsUrlToPostUrl` |

### `cli/transports/SerialBatchEventUploader.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | type/class | export class | `RetryableError` |
| 35 | 0 | type/type-alias | type | `SerialBatchEventUploaderConfig` |
| 47 | 1 | nested feature | object function property | `send` |
| 64 | 0 | type/class | export class | `SerialBatchEventUploader` |
| 75 | 1 | nested feature | method/function body | `constructor` |
| 84 | 1 | method/accessor | get accessor | `droppedBatchCount` |
| 92 | 1 | method/accessor | get accessor | `pendingCount` |
| 101 | 1 | nested feature | method/function body | `enqueue` |
| 125 | 1 | nested feature | method/function body | `flush` |
| 139 | 1 | nested feature | method/function body | `close` |
| 156 | 1 | nested feature | method/function body | `drain` |
| 213 | 1 | nested feature | method/function body | `takeBatch` |
| 235 | 1 | nested feature | method/function body | `retryDelay` |
| 255 | 1 | nested feature | method/function body | `releaseBackpressure` |
| 261 | 1 | nested feature | method/function body | `sleep` |

### `cli/transports/SSETransport.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `RECONNECT_BASE_DELAY_MS` |
| 17 | 0 | constant/internal value | constant | `RECONNECT_MAX_DELAY_MS` |
| 19 | 0 | constant/internal value | constant | `RECONNECT_GIVE_UP_MS` |
| 21 | 0 | constant/internal value | constant | `LIVENESS_TIMEOUT_MS` |
| 27 | 0 | constant/internal value | constant | `PERMANENT_HTTP_CODES` |
| 30 | 0 | constant/internal value | constant | `POST_MAX_RETRIES` |
| 31 | 0 | constant/internal value | constant | `POST_BASE_DELAY_MS` |
| 32 | 0 | constant/internal value | constant | `POST_MAX_DELAY_MS` |
| 35 | 0 | constant/internal value | constant | `STREAM_DECODE_OPTS` |
| 38 | 0 | declaration | function | `alwaysValidStatus` |
| 46 | 0 | type/type-alias | type | `SSEFrame` |
| 58 | 0 | declaration | export function | `parseSSEFrames` |
| 122 | 0 | type/type-alias | type | `SSETransportState` |
| 136 | 0 | type/type-alias | export type | `StreamClientEvent` |
| 162 | 0 | type/class | export class | `SSETransport` |
| 227 | 1 | nested feature | method/function body | `getLastSequenceNum` |
| 231 | 1 | nested feature | method/function body | `connect` |
| 339 | 1 | nested feature | method/function body | `readStream` |
| 425 | 1 | nested feature | method/function body | `handleSSEFrame` |
| 470 | 1 | nested feature | method/function body | `handleConnectionError` |
| 556 | 1 | nested feature | method/function body | `resetLivenessTimer` |
| 561 | 1 | nested feature | method/function body | `clearLivenessTimer` |
| 572 | 1 | nested feature | method/function body | `write` |
| 659 | 1 | nested feature | method/function body | `isConnectedStatus` |
| 663 | 1 | nested feature | method/function body | `isClosedStatus` |
| 667 | 1 | nested feature | method/function body | `setOnData` |
| 671 | 1 | nested feature | method/function body | `setOnClose` |
| 675 | 1 | nested feature | method/function body | `setOnEvent` |
| 679 | 1 | nested feature | method/function body | `close` |
| 704 | 0 | declaration | function | `convertSSEUrlToPostUrl` |

### `cli/transports/transportUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export function | `getTransportForUrl` |

### `cli/transports/WebSocketTransport.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | constant/internal value | constant | `KEEP_ALIVE_FRAME` |
| 22 | 0 | constant/internal value | constant | `DEFAULT_MAX_BUFFER_SIZE` |
| 23 | 0 | constant/internal value | constant | `DEFAULT_BASE_RECONNECT_DELAY` |
| 24 | 0 | constant/internal value | constant | `DEFAULT_MAX_RECONNECT_DELAY` |
| 26 | 0 | constant/internal value | constant | `DEFAULT_RECONNECT_GIVE_UP_MS` |
| 27 | 0 | constant/internal value | constant | `DEFAULT_PING_INTERVAL` |
| 28 | 0 | constant/internal value | constant | `DEFAULT_KEEPALIVE_INTERVAL` |
| 36 | 0 | constant/internal value | constant | `SLEEP_DETECTION_THRESHOLD_MS` |
| 42 | 0 | constant/internal value | constant | `PERMANENT_CLOSE_CODES` |
| 48 | 0 | type/type-alias | export type | `WebSocketTransportOptions` |
| 60 | 0 | type/type-alias | type | `WebSocketTransportState` |
| 68 | 0 | type/type-alias | type | `WebSocketLike` |
| 69 | 1 | type member | interface/type method signature | `close` |
| 70 | 1 | type member | interface/type method signature | `send` |
| 74 | 0 | type/class | export class | `WebSocketTransport` |
| 135 | 1 | nested feature | method/function body | `connect` |
| 296 | 1 | nested feature | method/function body | `handleOpenEvent` |
| 326 | 2 | nested feature | method/function body | `registerSessionActivityCallback` |
| 331 | 1 | nested feature | method/function body | `sendLine` |
| 360 | 1 | nested feature | method/function body | `removeWsListeners` |
| 380 | 1 | nested feature | method/function body | `doDisconnect` |
| 397 | 1 | nested feature | method/function body | `handleConnectionError` |
| 556 | 1 | nested feature | method/function body | `close` |
| 574 | 1 | nested feature | method/function body | `replayBufferedMessages` |
| 636 | 1 | nested feature | method/function body | `isConnectedStatus` |
| 640 | 1 | nested feature | method/function body | `isClosedStatus` |
| 644 | 1 | nested feature | method/function body | `setOnData` |
| 648 | 1 | nested feature | method/function body | `setOnConnect` |
| 652 | 1 | nested feature | method/function body | `setOnClose` |
| 656 | 1 | nested feature | method/function body | `getStateLabel` |
| 660 | 1 | nested feature | method/function body | `write` |
| 683 | 1 | nested feature | method/function body | `getControlMessageDetailLabel` |
| 697 | 1 | nested feature | method/function body | `startPingInterval` |
| 760 | 1 | nested feature | method/function body | `stopPingInterval` |
| 767 | 1 | nested feature | method/function body | `startKeepaliveInterval` |
| 794 | 1 | nested feature | method/function body | `stopKeepaliveInterval` |

### `cli/transports/WorkerStateUploader.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | type/type-alias | type | `WorkerStateUploaderConfig` |
| 20 | 1 | nested feature | object function property | `send` |
| 29 | 0 | type/class | export class | `WorkerStateUploader` |
| 35 | 1 | nested feature | method/function body | `constructor` |
| 43 | 1 | nested feature | method/function body | `enqueue` |
| 49 | 1 | nested feature | method/function body | `close` |
| 54 | 1 | nested feature | method/function body | `drain` |
| 70 | 1 | nested feature | method/function body | `sendWithRetry` |
| 88 | 1 | nested feature | method/function body | `retryDelay` |
| 106 | 0 | declaration | function | `coalescePatches` |

### `cli/update.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `InstallStatus` |
| 11 | 1 | type/type-alias | type | `InstallMethod` |
| 30 | 0 | declaration | export async function | `update` |

### `context/fpsMetrics.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | type | `FpsMetricsGetter` |
| 5 | 0 | constant/internal value | constant | `FpsMetricsContext` |
| 6 | 0 | type/type-alias | type | `Props` |
| 10 | 0 | declaration | export function | `FpsMetricsProvider` |
| 27 | 0 | declaration | export function | `useFpsMetrics` |

### `context/mailbox.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `MailboxContext` |
| 5 | 0 | type/type-alias | type | `Props` |
| 8 | 0 | declaration | export function | `MailboxProvider` |
| 31 | 0 | declaration | export function | `useMailbox` |

### `context/modalContext.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | type/type-alias | type | `ModalCtx` |
| 27 | 0 | constant/exported value | export constant | `ModalContext` |
| 28 | 0 | declaration | export function | `useIsInsideModal` |
| 38 | 0 | declaration | export function | `useModalOrTerminalSize` |
| 55 | 0 | declaration | export function | `useModalScrollRef` |

### `context/notifications.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | type | `Priority` |
| 6 | 0 | type/type-alias | type | `BaseNotification` |
| 24 | 0 | type/type-alias | type | `TextNotification` |
| 28 | 0 | type/type-alias | type | `JSXNotification` |
| 31 | 0 | type/type-alias | type | `AddNotificationFn` |
| 32 | 0 | type/type-alias | type | `RemoveNotificationFn` |
| 33 | 0 | type/type-alias | export type | `Notification` |
| 34 | 0 | constant/internal value | constant | `DEFAULT_TIMEOUT_MS` |
| 37 | 0 | constant/internal value | constant | `currentTimeoutId` |
| 38 | 0 | declaration | export function | `useNotifications` |
| 220 | 1 | nested feature | method/function body | `useEffect` |
| 230 | 0 | constant/internal value | constant | `PRIORITIES` |
| 236 | 0 | declaration | export function | `getNext` |

### `context/overlayContext.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/internal value | constant | `NON_MODAL_OVERLAYS` |
| 38 | 0 | declaration | export function | `useRegisterOverlay` |
| 119 | 0 | declaration | function | `_temp` |
| 122 | 0 | declaration | export function | `useIsOverlayActive` |
| 137 | 0 | declaration | function | `_temp2` |
| 140 | 0 | declaration | export function | `useIsModalOverlayActive` |
| 143 | 0 | declaration | function | `_temp3` |

### `context/promptOverlayContext.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | type/type-alias | export type | `PromptOverlayData` |
| 29 | 0 | type/type-alias | type | `Setter` |
| 30 | 0 | constant/internal value | constant | `DataContext` |
| 31 | 0 | constant/internal value | constant | `SetContext` |
| 32 | 0 | constant/internal value | constant | `DialogContext` |
| 33 | 0 | constant/internal value | constant | `SetDialogContext` |
| 34 | 0 | declaration | export function | `PromptOverlayProvider` |
| 61 | 0 | declaration | export function | `usePromptOverlay` |
| 64 | 0 | declaration | export function | `usePromptOverlayDialog` |
| 72 | 0 | declaration | export function | `useSetPromptOverlay` |
| 101 | 0 | declaration | export function | `useSetPromptOverlayDialog` |

### `context/QueuedMessageContext.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | type | `QueuedMessageContextValue` |
| 10 | 0 | constant/internal value | constant | `QueuedMessageContext` |
| 11 | 0 | declaration | export function | `useQueuedMessage` |
| 14 | 0 | constant/internal value | constant | `PADDING_X` |
| 15 | 0 | type/type-alias | type | `Props` |
| 20 | 0 | declaration | export function | `QueuedMessageProvider` |

### `context/stats.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `StatsStore` |
| 5 | 1 | type member | interface/type method signature | `increment` |
| 6 | 1 | type member | interface/type method signature | `set` |
| 7 | 1 | type member | interface/type method signature | `observe` |
| 8 | 1 | type member | interface/type method signature | `add` |
| 9 | 1 | type member | interface/type method signature | `getAll` |
| 11 | 0 | declaration | function | `percentile` |
| 20 | 0 | constant/internal value | constant | `RESERVOIR_SIZE` |
| 21 | 0 | type/type-alias | type | `Histogram` |
| 28 | 0 | declaration | export function | `createStatsStore` |
| 33 | 2 | nested feature | method/function body | `increment` |
| 36 | 2 | nested feature | method/function body | `set` |
| 39 | 2 | nested feature | method/function body | `observe` |
| 69 | 2 | nested feature | method/function body | `add` |
| 77 | 2 | nested feature | method/function body | `getAll` |
| 99 | 0 | constant/exported value | export constant | `StatsContext` |
| 100 | 0 | type/type-alias | type | `Props` |
| 104 | 0 | declaration | export function | `StatsProvider` |
| 123 | 3 | function-valued constant | function constant | `flush` |
| 157 | 0 | declaration | export function | `useStats` |
| 164 | 0 | declaration | export function | `useCounter` |
| 178 | 0 | declaration | export function | `useGauge` |
| 192 | 0 | declaration | export function | `useTimer` |
| 206 | 0 | declaration | export function | `useSet` |

### `context/voice.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `VoiceState` |
| 11 | 0 | constant/internal value | constant | `DEFAULT_STATE` |
| 18 | 0 | type/type-alias | type | `VoiceStore` |
| 19 | 0 | constant/internal value | constant | `VoiceContext` |
| 20 | 0 | type/type-alias | type | `Props` |
| 23 | 0 | declaration | export function | `VoiceProvider` |
| 40 | 0 | declaration | function | `_temp` |
| 43 | 0 | declaration | function | `useVoiceStore` |
| 55 | 0 | declaration | export function | `useVoiceState` |
| 76 | 0 | declaration | export function | `useSetVoiceState` |
| 85 | 0 | declaration | export function | `useGetVoiceState` |

### `entrypoints/agentSdkTypes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | re-export | type re-export | `Settings` |
| 73 | 0 | declaration | export function | `tool` |
| 90 | 0 | type/type-alias | type | `CreateSdkMcpServerOptions` |
| 103 | 0 | declaration | export function | `createSdkMcpServer` |
| 109 | 0 | type/class | export class | `AbortError` |
| 112 | 0 | declaration | export function | `query` |
| 116 | 0 | declaration | export function | `query` |
| 120 | 0 | declaration | export function | `query` |
| 129 | 0 | declaration | export function | `unstable_v2_createSession` |
| 140 | 0 | declaration | export function | `unstable_v2_resumeSession` |
| 160 | 0 | declaration | export async function | `unstable_v2_prompt` |
| 178 | 0 | declaration | export async function | `getSessionMessages` |
| 204 | 0 | declaration | export async function | `listSessions` |
| 219 | 0 | declaration | export async function | `getSessionInfo` |
| 232 | 0 | declaration | export async function | `renameSession` |
| 246 | 0 | declaration | export async function | `tagSession` |
| 268 | 0 | declaration | export async function | `forkSession` |
| 283 | 0 | type/type-alias | export type | `CronTask` |
| 298 | 0 | type/type-alias | export type | `CronJitterConfig` |
| 311 | 0 | type/type-alias | export type | `ScheduledTaskEvent` |
| 319 | 0 | type/type-alias | export type | `ScheduledTasksHandle` |
| 321 | 1 | type member | interface/type method signature | `events` |
| 327 | 1 | type member | interface/type method signature | `getNextFireTime` |
| 350 | 0 | declaration | export function | `watchScheduledTasks` |
| 363 | 0 | declaration | export function | `buildMissedTaskNotification` |
| 371 | 0 | type/type-alias | export type | `InboundPrompt` |
| 380 | 0 | type/type-alias | export type | `ConnectRemoteControlOptions` |
| 386 | 1 | nested feature | object function property | `getAccessToken` |
| 398 | 0 | type/type-alias | export type | `RemoteControlHandle` |
| 402 | 1 | type member | interface/type method signature | `write` |
| 403 | 1 | type member | interface/type method signature | `sendResult` |
| 404 | 1 | type member | interface/type method signature | `sendControlRequest` |
| 405 | 1 | type member | interface/type method signature | `sendControlResponse` |
| 406 | 1 | type member | interface/type method signature | `sendControlCancelRequest` |
| 407 | 1 | type member | interface/type method signature | `inboundPrompts` |
| 408 | 1 | type member | interface/type method signature | `controlRequests` |
| 409 | 1 | type member | interface/type method signature | `permissionResponses` |
| 416 | 1 | type member | interface/type method signature | `teardown` |
| 439 | 0 | declaration | export async function | `connectRemoteControl` |

### `entrypoints/cli.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | declaration | async function | `main` |

### `entrypoints/init.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 55 | 0 | constant/internal value | constant | `telemetryInitialized` |
| 57 | 0 | function-valued constant | export async function constant | `init` |
| 195 | 2 | nested feature | method/function body | `registerCleanup` |
| 247 | 0 | declaration | export function | `initializeTelemetryAfterTrust` |
| 288 | 0 | declaration | async function | `doInitializeTelemetry` |
| 305 | 0 | declaration | async function | `setMeterState` |
| 314 | 2 | function-valued constant | function constant | `createAttributedCounter` |

### `entrypoints/mcp.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `CallToolResult` |
| 7 | 1 | type/type-alias | type | `ListToolsResult` |
| 8 | 1 | type/type-alias | type | `Tool` |
| 16 | 1 | type/type-alias | type | `ToolUseContext` |
| 30 | 0 | type/type-alias | type | `ToolInput` |
| 31 | 0 | type/type-alias | type | `ToolOutput` |
| 33 | 0 | constant/internal value | constant | `MCP_COMMANDS` |
| 35 | 0 | declaration | export async function | `startMCPServer` |
| 86 | 6 | nested feature | object function property | `getToolPermissionContext` |
| 126 | 3 | nested feature | object function property | `getAppState` |
| 127 | 3 | nested feature | object function property | `setAppState` |
| 130 | 3 | nested feature | object function property | `setInProgressToolUseIDs` |
| 131 | 3 | nested feature | object function property | `setResponseLength` |
| 132 | 3 | nested feature | object function property | `updateFileHistoryState` |
| 133 | 3 | nested feature | object function property | `updateAttributionState` |
| 190 | 1 | declaration | async function | `runServer` |

### `entrypoints/sandboxTypes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/exported value | export constant | `SandboxNetworkConfigSchema` |
| 47 | 0 | constant/exported value | export constant | `SandboxFilesystemConfigSchema` |
| 91 | 0 | constant/exported value | export constant | `SandboxSettingsSchema` |
| 147 | 0 | type/type-alias | export type | `SandboxSettings` |
| 148 | 0 | type/type-alias | export type | `SandboxNetworkConfig` |
| 151 | 0 | type/type-alias | export type | `SandboxFilesystemConfig` |
| 154 | 0 | type/type-alias | export type | `SandboxIgnoreViolations` |

### `entrypoints/sdk/controlSchemas.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 37 | 0 | constant/exported value | export constant | `JSONRPCMessagePlaceholder` |
| 43 | 0 | constant/exported value | export constant | `SDKHookCallbackMatcherSchema` |
| 57 | 0 | constant/exported value | export constant | `SDKControlInitializeRequestSchema` |
| 77 | 0 | constant/exported value | export constant | `SDKControlInitializeResponseSchema` |
| 97 | 0 | constant/exported value | export constant | `SDKControlInterruptRequestSchema` |
| 106 | 0 | constant/exported value | export constant | `SDKControlPermissionRequestSchema` |
| 124 | 0 | constant/exported value | export constant | `SDKControlSetPermissionModeRequestSchema` |
| 137 | 0 | constant/exported value | export constant | `SDKControlSetModelRequestSchema` |
| 146 | 0 | constant/exported value | export constant | `SDKControlSetMaxThinkingTokensRequestSchema` |
| 157 | 0 | constant/exported value | export constant | `SDKControlMcpStatusRequestSchema` |
| 165 | 0 | constant/exported value | export constant | `SDKControlMcpStatusResponseSchema` |
| 175 | 0 | constant/exported value | export constant | `SDKControlGetContextUsageRequestSchema` |
| 185 | 0 | constant/internal value | constant | `ContextCategorySchema` |
| 194 | 0 | constant/internal value | constant | `ContextGridSquareSchema` |
| 205 | 0 | constant/exported value | export constant | `SDKControlGetContextUsageResponseSchema` |
| 308 | 0 | constant/exported value | export constant | `SDKControlRewindFilesRequestSchema` |
| 318 | 0 | constant/exported value | export constant | `SDKControlRewindFilesResponseSchema` |
| 330 | 0 | constant/exported value | export constant | `SDKControlCancelAsyncMessageRequestSchema` |
| 341 | 0 | constant/exported value | export constant | `SDKControlCancelAsyncMessageResponseSchema` |
| 351 | 0 | constant/exported value | export constant | `SDKControlSeedReadStateRequestSchema` |
| 363 | 0 | constant/exported value | export constant | `SDKHookCallbackRequestSchema` |
| 374 | 0 | constant/exported value | export constant | `SDKControlMcpMessageRequestSchema` |
| 384 | 0 | constant/exported value | export constant | `SDKControlMcpSetServersRequestSchema` |
| 393 | 0 | constant/exported value | export constant | `SDKControlMcpSetServersResponseSchema` |
| 405 | 0 | constant/exported value | export constant | `SDKControlReloadPluginsRequestSchema` |
| 415 | 0 | constant/exported value | export constant | `SDKControlReloadPluginsResponseSchema` |
| 435 | 0 | constant/exported value | export constant | `SDKControlMcpReconnectRequestSchema` |
| 444 | 0 | constant/exported value | export constant | `SDKControlMcpToggleRequestSchema` |
| 455 | 0 | constant/exported value | export constant | `SDKControlStopTaskRequestSchema` |
| 464 | 0 | constant/exported value | export constant | `SDKControlApplyFlagSettingsRequestSchema` |
| 475 | 0 | constant/exported value | export constant | `SDKControlGetSettingsRequestSchema` |
| 485 | 0 | constant/exported value | export constant | `SDKControlGetSettingsResponseSchema` |
| 522 | 0 | constant/exported value | export constant | `SDKControlElicitationRequestSchema` |
| 538 | 0 | constant/exported value | export constant | `SDKControlElicitationResponseSchema` |
| 552 | 0 | constant/exported value | export constant | `SDKControlRequestInnerSchema` |
| 578 | 0 | constant/exported value | export constant | `SDKControlRequestSchema` |
| 586 | 0 | constant/exported value | export constant | `ControlResponseSchema` |
| 594 | 0 | constant/exported value | export constant | `ControlErrorResponseSchema` |
| 605 | 0 | constant/exported value | export constant | `SDKControlResponseSchema` |
| 612 | 0 | constant/exported value | export constant | `SDKControlCancelRequestSchema` |
| 621 | 0 | constant/exported value | export constant | `SDKKeepAliveMessageSchema` |
| 629 | 0 | constant/exported value | export constant | `SDKUpdateEnvironmentVariablesMessageSchema` |
| 642 | 0 | constant/exported value | export constant | `StdoutMessageSchema` |
| 655 | 0 | constant/exported value | export constant | `StdinMessageSchema` |

### `entrypoints/sdk/coreSchemas.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/exported value | export constant | `ModelUsageSchema` |
| 34 | 0 | constant/exported value | export constant | `OutputFormatTypeSchema` |
| 36 | 0 | constant/exported value | export constant | `BaseOutputFormatSchema` |
| 42 | 0 | constant/exported value | export constant | `JsonSchemaOutputFormatSchema` |
| 49 | 0 | constant/exported value | export constant | `OutputFormatSchema` |
| 57 | 0 | constant/exported value | export constant | `ApiKeySourceSchema` |
| 61 | 0 | constant/exported value | export constant | `ConfigScopeSchema` |
| 65 | 0 | constant/exported value | export constant | `SdkBetaSchema` |
| 69 | 0 | constant/exported value | export constant | `ThinkingAdaptiveSchema` |
| 77 | 0 | constant/exported value | export constant | `ThinkingEnabledSchema` |
| 86 | 0 | constant/exported value | export constant | `ThinkingDisabledSchema` |
| 94 | 0 | constant/exported value | export constant | `ThinkingConfigSchema` |
| 110 | 0 | constant/exported value | export constant | `McpStdioServerConfigSchema` |
| 119 | 0 | constant/exported value | export constant | `McpSSEServerConfigSchema` |
| 127 | 0 | constant/exported value | export constant | `McpHttpServerConfigSchema` |
| 135 | 0 | constant/exported value | export constant | `McpSdkServerConfigSchema` |
| 142 | 0 | constant/exported value | export constant | `McpServerConfigForProcessTransportSchema` |
| 151 | 0 | constant/exported value | export constant | `McpClaudeAIProxyServerConfigSchema` |
| 160 | 0 | constant/exported value | export constant | `McpServerStatusConfigSchema` |
| 167 | 0 | constant/exported value | export constant | `McpServerStatusSchema` |
| 222 | 0 | constant/exported value | export constant | `McpSetServersResultSchema` |
| 242 | 0 | constant/exported value | export constant | `PermissionUpdateDestinationSchema` |
| 252 | 0 | constant/exported value | export constant | `PermissionBehaviorSchema` |
| 256 | 0 | constant/exported value | export constant | `PermissionRuleValueSchema` |
| 263 | 0 | constant/exported value | export constant | `PermissionUpdateSchema` |
| 301 | 0 | constant/exported value | export constant | `PermissionDecisionClassificationSchema` |
| 315 | 0 | constant/exported value | export constant | `PermissionResultSchema` |
| 337 | 0 | constant/exported value | export constant | `PermissionModeSchema` |
| 355 | 0 | constant/exported value | export constant | `HOOK_EVENTS` |
| 385 | 0 | constant/exported value | export constant | `HookEventSchema` |
| 387 | 0 | constant/exported value | export constant | `BaseHookInputSchema` |
| 414 | 0 | constant/exported value | export constant | `PreToolUseHookInputSchema` |
| 425 | 0 | constant/exported value | export constant | `PermissionRequestHookInputSchema` |
| 436 | 0 | constant/exported value | export constant | `PostToolUseHookInputSchema` |
| 448 | 0 | constant/exported value | export constant | `PostToolUseFailureHookInputSchema` |
| 461 | 0 | constant/exported value | export constant | `PermissionDeniedHookInputSchema` |
| 473 | 0 | constant/exported value | export constant | `NotificationHookInputSchema` |
| 484 | 0 | constant/exported value | export constant | `UserPromptSubmitHookInputSchema` |
| 493 | 0 | constant/exported value | export constant | `SessionStartHookInputSchema` |
| 504 | 0 | constant/exported value | export constant | `SetupHookInputSchema` |
| 513 | 0 | constant/exported value | export constant | `StopHookInputSchema` |
| 529 | 0 | constant/exported value | export constant | `StopFailureHookInputSchema` |
| 540 | 0 | constant/exported value | export constant | `SubagentStartHookInputSchema` |
| 550 | 0 | constant/exported value | export constant | `SubagentStopHookInputSchema` |
| 569 | 0 | constant/exported value | export constant | `PreCompactHookInputSchema` |
| 579 | 0 | constant/exported value | export constant | `PostCompactHookInputSchema` |
| 591 | 0 | constant/exported value | export constant | `TeammateIdleHookInputSchema` |
| 601 | 0 | constant/exported value | export constant | `TaskCreatedHookInputSchema` |
| 614 | 0 | constant/exported value | export constant | `TaskCompletedHookInputSchema` |
| 627 | 0 | constant/exported value | export constant | `ElicitationHookInputSchema` |
| 645 | 0 | constant/exported value | export constant | `ElicitationResultHookInputSchema` |
| 662 | 0 | constant/exported value | export constant | `CONFIG_CHANGE_SOURCES` |
| 670 | 0 | constant/exported value | export constant | `ConfigChangeHookInputSchema` |
| 680 | 0 | constant/exported value | export constant | `INSTRUCTIONS_LOAD_REASONS` |
| 688 | 0 | constant/exported value | export constant | `INSTRUCTIONS_MEMORY_TYPES` |
| 695 | 0 | constant/exported value | export constant | `InstructionsLoadedHookInputSchema` |
| 709 | 0 | constant/exported value | export constant | `WorktreeCreateHookInputSchema` |
| 718 | 0 | constant/exported value | export constant | `WorktreeRemoveHookInputSchema` |
| 727 | 0 | constant/exported value | export constant | `CwdChangedHookInputSchema` |
| 737 | 0 | constant/exported value | export constant | `FileChangedHookInputSchema` |
| 747 | 0 | constant/exported value | export constant | `EXIT_REASONS` |
| 756 | 0 | constant/exported value | export constant | `ExitReasonSchema` |
| 758 | 0 | constant/exported value | export constant | `SessionEndHookInputSchema` |
| 767 | 0 | constant/exported value | export constant | `HookInputSchema` |
| 799 | 0 | constant/exported value | export constant | `AsyncHookJSONOutputSchema` |
| 806 | 0 | constant/exported value | export constant | `PreToolUseHookSpecificOutputSchema` |
| 816 | 0 | constant/exported value | export constant | `UserPromptSubmitHookSpecificOutputSchema` |
| 823 | 0 | constant/exported value | export constant | `SessionStartHookSpecificOutputSchema` |
| 832 | 0 | constant/exported value | export constant | `SetupHookSpecificOutputSchema` |
| 839 | 0 | constant/exported value | export constant | `SubagentStartHookSpecificOutputSchema` |
| 846 | 0 | constant/exported value | export constant | `PostToolUseHookSpecificOutputSchema` |
| 854 | 0 | constant/exported value | export constant | `PostToolUseFailureHookSpecificOutputSchema` |
| 861 | 0 | constant/exported value | export constant | `PermissionDeniedHookSpecificOutputSchema` |
| 868 | 0 | constant/exported value | export constant | `NotificationHookSpecificOutputSchema` |
| 875 | 0 | constant/exported value | export constant | `PermissionRequestHookSpecificOutputSchema` |
| 893 | 0 | constant/exported value | export constant | `CwdChangedHookSpecificOutputSchema` |
| 900 | 0 | constant/exported value | export constant | `FileChangedHookSpecificOutputSchema` |
| 907 | 0 | constant/exported value | export constant | `SyncHookJSONOutputSchema` |
| 937 | 0 | constant/exported value | export constant | `ElicitationHookSpecificOutputSchema` |
| 949 | 0 | constant/exported value | export constant | `ElicitationResultHookSpecificOutputSchema` |
| 961 | 0 | constant/exported value | export constant | `WorktreeCreateHookSpecificOutputSchema` |
| 972 | 0 | constant/exported value | export constant | `HookJSONOutputSchema` |
| 976 | 0 | constant/exported value | export constant | `PromptRequestOptionSchema` |
| 989 | 0 | constant/exported value | export constant | `PromptRequestSchema` |
| 1003 | 0 | constant/exported value | export constant | `PromptResponseSchema` |
| 1016 | 0 | constant/exported value | export constant | `SlashCommandSchema` |
| 1030 | 0 | constant/exported value | export constant | `AgentInfoSchema` |
| 1047 | 0 | constant/exported value | export constant | `ModelInfoSchema` |
| 1081 | 0 | constant/exported value | export constant | `AccountInfoSchema` |
| 1103 | 0 | constant/exported value | export constant | `AgentMcpServerSpecSchema` |
| 1110 | 0 | constant/exported value | export constant | `AgentDefinitionSchema` |
| 1189 | 0 | constant/exported value | export constant | `SettingSourceSchema` |
| 1200 | 0 | constant/exported value | export constant | `SdkPluginConfigSchema` |
| 1217 | 0 | constant/exported value | export constant | `RewindFilesResultSchema` |
| 1238 | 0 | constant/exported value | export constant | `APIUserMessagePlaceholder` |
| 1241 | 0 | constant/exported value | export constant | `APIAssistantMessagePlaceholder` |
| 1244 | 0 | constant/exported value | export constant | `RawMessageStreamEventPlaceholder` |
| 1247 | 0 | constant/exported value | export constant | `UUIDPlaceholder` |
| 1250 | 0 | constant/exported value | export constant | `NonNullableUsagePlaceholder` |
| 1256 | 0 | constant/exported value | export constant | `SDKAssistantMessageErrorSchema` |
| 1268 | 0 | constant/exported value | export constant | `SDKStatusSchema` |
| 1273 | 0 | constant/internal value | constant | `SDKUserMessageContentSchema` |
| 1290 | 0 | constant/exported value | export constant | `SDKUserMessageSchema` |
| 1297 | 0 | constant/exported value | export constant | `SDKUserMessageReplaySchema` |
| 1305 | 0 | constant/exported value | export constant | `SDKRateLimitInfoSchema` |
| 1347 | 0 | constant/exported value | export constant | `SDKAssistantMessageSchema` |
| 1358 | 0 | constant/exported value | export constant | `SDKRateLimitEventSchema` |
| 1369 | 0 | constant/exported value | export constant | `SDKStreamlinedTextMessageSchema` |
| 1384 | 0 | constant/exported value | export constant | `SDKStreamlinedToolUseSummaryMessageSchema` |
| 1399 | 0 | constant/exported value | export constant | `SDKPermissionDenialSchema` |
| 1407 | 0 | constant/exported value | export constant | `SDKResultSuccessSchema` |
| 1428 | 0 | constant/exported value | export constant | `SDKResultErrorSchema` |
| 1453 | 0 | constant/exported value | export constant | `SDKResultMessageSchema` |
| 1457 | 0 | constant/exported value | export constant | `SDKSystemMessageSchema` |
| 1496 | 0 | constant/exported value | export constant | `SDKPartialAssistantMessageSchema` |
| 1506 | 0 | constant/exported value | export constant | `SDKCompactBoundaryMessageSchema` |
| 1533 | 0 | constant/exported value | export constant | `SDKStatusMessageSchema` |
| 1544 | 0 | constant/exported value | export constant | `SDKPostTurnSummaryMessageSchema` |
| 1572 | 0 | constant/exported value | export constant | `SDKAPIRetryMessageSchema` |
| 1590 | 0 | constant/exported value | export constant | `SDKLocalCommandOutputMessageSchema` |
| 1604 | 0 | constant/exported value | export constant | `SDKHookStartedMessageSchema` |
| 1616 | 0 | constant/exported value | export constant | `SDKHookProgressMessageSchema` |
| 1631 | 0 | constant/exported value | export constant | `SDKHookResponseMessageSchema` |
| 1648 | 0 | constant/exported value | export constant | `SDKToolProgressMessageSchema` |
| 1661 | 0 | constant/exported value | export constant | `SDKAuthStatusMessageSchema` |
| 1672 | 0 | constant/exported value | export constant | `SDKFilesPersistedEventSchema` |
| 1694 | 0 | constant/exported value | export constant | `SDKTaskNotificationMessageSchema` |
| 1715 | 0 | constant/exported value | export constant | `SDKTaskStartedMessageSchema` |
| 1735 | 0 | constant/exported value | export constant | `SDKSessionStateChangedMessageSchema` |
| 1750 | 0 | constant/exported value | export constant | `SDKTaskProgressMessageSchema` |
| 1769 | 0 | constant/exported value | export constant | `SDKToolUseSummaryMessageSchema` |
| 1779 | 0 | constant/exported value | export constant | `SDKElicitationCompleteMessageSchema` |
| 1795 | 0 | constant/exported value | export constant | `SDKPromptSuggestionMessageSchema` |
| 1812 | 0 | constant/exported value | export constant | `SDKSessionInfoSchema` |
| 1854 | 0 | constant/exported value | export constant | `SDKMessageSchema` |
| 1883 | 0 | constant/exported value | export constant | `FastModeStateSchema` |

### `entrypoints/sdk/coreTypes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | re-export | type re-export | `NonNullableUsage` |
| 25 | 0 | constant/exported value | export constant | `HOOK_EVENTS` |
| 55 | 0 | constant/exported value | export constant | `EXIT_REASONS` |

### `remote/remotePermissionBridge.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | declaration | export function | `createSyntheticAssistantMessage` |
| 53 | 0 | declaration | export function | `createToolStub` |
| 57 | 2 | nested feature | object function property | `isEnabled` |
| 58 | 2 | nested feature | object function property | `userFacingName` |
| 59 | 2 | nested feature | object function property | `renderToolUseMessage` |
| 71 | 2 | nested feature | object function property | `call` |
| 72 | 2 | nested feature | object function property | `description` |
| 73 | 2 | nested feature | object function property | `prompt` |
| 74 | 2 | nested feature | object function property | `isReadOnly` |
| 76 | 2 | nested feature | object function property | `needsPermissions` |

### `remote/RemoteSessionManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 1 | type/type-alias | type | `RemoteMessageContent` |
| 16 | 1 | type/type-alias | type | `SessionsWebSocketCallbacks` |
| 22 | 0 | declaration | function | `isSDKMessage` |
| 40 | 0 | type/type-alias | export type | `RemotePermissionResponse` |
| 50 | 0 | type/type-alias | export type | `RemoteSessionConfig` |
| 52 | 1 | nested feature | object function property | `getAccessToken` |
| 64 | 0 | type/type-alias | export type | `RemoteSessionCallbacks` |
| 66 | 1 | nested feature | object function property | `onMessage` |
| 95 | 0 | type/class | export class | `RemoteSessionManager` |
| 108 | 1 | nested feature | method/function body | `connect` |
| 114 | 3 | nested feature | object function property | `onMessage` |
| 115 | 3 | nested feature | object function property | `onConnected` |
| 119 | 3 | nested feature | object function property | `onClose` |
| 123 | 3 | nested feature | object function property | `onReconnecting` |
| 127 | 3 | nested feature | object function property | `onError` |
| 189 | 1 | nested feature | method/function body | `handleControlRequest` |
| 287 | 1 | nested feature | method/function body | `isConnected` |
| 294 | 1 | nested feature | method/function body | `cancelSession` |
| 302 | 1 | nested feature | method/function body | `getSessionId` |
| 309 | 1 | nested feature | method/function body | `disconnect` |
| 320 | 1 | nested feature | method/function body | `reconnect` |
| 329 | 0 | declaration | export function | `createRemoteSessionConfig` |

### `remote/sdkMessageAdapter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 31 | 0 | declaration | function | `convertAssistantMessage` |
| 45 | 0 | declaration | function | `convertStreamEvent` |
| 55 | 0 | declaration | function | `convertResultMessage` |
| 74 | 0 | declaration | function | `convertInitMessage` |
| 88 | 0 | declaration | function | `convertStatusMessage` |
| 111 | 0 | declaration | function | `convertToolProgressMessage` |
| 128 | 0 | declaration | function | `convertCompactBoundaryMessage` |
| 145 | 0 | type/type-alias | export type | `ConvertedMessage` |
| 150 | 0 | type/type-alias | type | `ConvertOptions` |
| 168 | 0 | declaration | export function | `convertSDKMessage` |
| 283 | 0 | declaration | export function | `isSessionEndMessage` |
| 290 | 0 | declaration | export function | `isSuccessResult` |
| 297 | 0 | declaration | export function | `getResultText` |

### `remote/SessionsWebSocket.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `RECONNECT_DELAY_MS` |
| 18 | 0 | constant/internal value | constant | `MAX_RECONNECT_ATTEMPTS` |
| 19 | 0 | constant/internal value | constant | `PING_INTERVAL_MS` |
| 26 | 0 | constant/internal value | constant | `MAX_SESSION_NOT_FOUND_RETRIES` |
| 34 | 0 | constant/internal value | constant | `PERMANENT_CLOSE_CODES` |
| 38 | 0 | type/type-alias | type | `WebSocketState` |
| 40 | 0 | type/type-alias | type | `SessionsMessage` |
| 46 | 0 | declaration | function | `isSessionsMessage` |
| 57 | 0 | type/type-alias | export type | `SessionsWebSocketCallbacks` |
| 58 | 1 | nested feature | object function property | `onMessage` |
| 68 | 0 | type/type-alias | type | `WebSocketLike` |
| 69 | 1 | type member | interface/type method signature | `close` |
| 70 | 1 | type member | interface/type method signature | `send` |
| 82 | 0 | type/class | export class | `SessionsWebSocket` |
| 100 | 1 | nested feature | method/function body | `connect` |
| 210 | 1 | nested feature | method/function body | `handleMessage` |
| 234 | 1 | nested feature | method/function body | `handleClose` |
| 290 | 1 | nested feature | method/function body | `scheduleReconnect` |
| 301 | 1 | nested feature | method/function body | `startPingInterval` |
| 318 | 1 | nested feature | method/function body | `stopPingInterval` |
| 328 | 1 | nested feature | method/function body | `sendControlResponse` |
| 341 | 1 | nested feature | method/function body | `sendControlRequest` |
| 362 | 1 | nested feature | method/function body | `isConnected` |
| 369 | 1 | nested feature | method/function body | `close` |
| 393 | 1 | nested feature | method/function body | `reconnect` |

### `server/createDirectConnectSession.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/class | export class | `DirectConnectError` |
| 12 | 1 | nested feature | method/function body | `constructor` |
| 26 | 0 | declaration | export async function | `createDirectConnectSession` |

### `server/directConnectManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | export type | `DirectConnectConfig` |
| 20 | 0 | type/type-alias | export type | `DirectConnectCallbacks` |
| 21 | 1 | nested feature | object function property | `onMessage` |
| 31 | 0 | declaration | function | `isStdoutMessage` |
| 40 | 0 | type/class | export class | `DirectConnectSessionManager` |
| 45 | 1 | nested feature | method/function body | `constructor` |
| 50 | 1 | nested feature | method/function body | `connect` |
| 125 | 1 | nested feature | method/function body | `sendMessage` |
| 172 | 1 | nested feature | method/function body | `sendInterrupt` |
| 188 | 1 | nested feature | method/function body | `sendErrorResponse` |
| 203 | 1 | nested feature | method/function body | `disconnect` |
| 210 | 1 | nested feature | method/function body | `isConnected` |

### `server/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/exported value | export constant | `connectResponseSchema` |
| 13 | 0 | type/type-alias | export type | `ServerConfig` |
| 26 | 0 | type/type-alias | export type | `SessionState` |
| 33 | 0 | type/type-alias | export type | `SessionInfo` |
| 46 | 0 | type/type-alias | export type | `SessionIndexEntry` |
| 57 | 0 | type/type-alias | export type | `SessionIndex` |

### `state/AppState.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | re-export | re-export | `AppState` |
| 27 | 0 | constant/exported value | export constant | `AppStoreContext` |
| 28 | 0 | type/type-alias | type | `Props` |
| 36 | 0 | constant/internal value | constant | `HasAppStateContext` |
| 37 | 0 | declaration | export function | `AppStateProvider` |
| 111 | 0 | declaration | function | `_temp` |
| 117 | 0 | declaration | function | `useAppStore` |
| 142 | 0 | declaration | export function | `useAppState` |
| 170 | 0 | declaration | export function | `useSetAppState` |
| 177 | 0 | declaration | export function | `useAppStateStore` |
| 180 | 0 | function-valued constant | function constant | `NOOP_SUBSCRIBE` |
| 186 | 0 | declaration | export function | `useAppStateMaybeOutsideOfProvider` |

### `state/AppStateStore.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `Tool` |
| 15 | 1 | type/type-alias | type | `ToolPermissionContext` |
| 26 | 1 | type/type-alias | type | `AttributionState` |
| 41 | 0 | type/type-alias | export type | `CompletionBoundary` |
| 52 | 0 | type/type-alias | export type | `SpeculationResult` |
| 58 | 0 | type/type-alias | export type | `SpeculationState` |
| 63 | 1 | nested feature | object function property | `abort` |
| 79 | 0 | constant/exported value | export constant | `IDLE_SPECULATION_STATE` |
| 81 | 0 | type/type-alias | export type | `FooterItem` |
| 89 | 0 | type/type-alias | export type | `AppState` |
| 309 | 3 | nested feature | object function property | `handler` |
| 313 | 3 | nested feature | object function property | `log` |
| 314 | 3 | nested feature | object function property | `error` |
| 315 | 3 | nested feature | object function property | `warn` |
| 316 | 3 | nested feature | object function property | `info` |
| 317 | 3 | nested feature | object function property | `debug` |
| 318 | 3 | nested feature | object function property | `getStdout` |
| 319 | 3 | nested feature | object function property | `getStderr` |
| 320 | 3 | nested feature | object function property | `clear` |
| 454 | 0 | type/type-alias | export type | `AppStateStore` |
| 456 | 0 | declaration | export function | `getDefaultAppState` |

### `state/onChangeAppState.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `SessionExternalMetadata` |
| 24 | 0 | declaration | export function | `externalMetadataToAppState` |
| 43 | 0 | declaration | export function | `onChangeAppState` |

### `state/selectors.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export function | `getViewedTeammateTask` |
| 46 | 0 | type/type-alias | export type | `ActiveAgentForInput` |
| 59 | 0 | declaration | export function | `getActiveAgentForInput` |

### `state/store.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | type | `Listener` |
| 2 | 0 | type/type-alias | type | `OnChange` |
| 4 | 0 | type/type-alias | export type | `Store` |
| 5 | 1 | nested feature | object function property | `getState` |
| 6 | 1 | nested feature | object function property | `setState` |
| 7 | 1 | nested feature | object function property | `subscribe` |
| 10 | 0 | declaration | export function | `createStore` |
| 18 | 2 | nested feature | object function property | `getState` |
| 20 | 2 | nested feature | object function property | `setState` |
| 29 | 2 | nested feature | object function property | `subscribe` |

### `state/teammateViewHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `PANEL_GRACE_MS` |
| 14 | 0 | declaration | function | `isLocalAgent` |
| 28 | 0 | declaration | function | `release` |
| 46 | 0 | declaration | export function | `enterTeammateView` |
| 88 | 0 | declaration | export function | `exitTeammateView` |
| 116 | 0 | declaration | export function | `stopOrDismissAgent` |

### `tasks/DreamTask/DreamTask.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `MAX_TURNS` |
| 15 | 0 | type/type-alias | export type | `DreamTurn` |
| 23 | 0 | type/type-alias | export type | `DreamPhase` |
| 25 | 0 | type/type-alias | export type | `DreamTaskState` |
| 43 | 0 | declaration | export function | `isDreamTask` |
| 52 | 0 | declaration | export function | `registerDreamTask` |
| 76 | 0 | declaration | export function | `addDreamTurn` |
| 106 | 0 | declaration | export function | `completeDreamTask` |
| 122 | 0 | declaration | export function | `failDreamTask` |
| 132 | 0 | constant/exported value | export constant | `DreamTask` |
| 136 | 1 | nested feature | method/function body | `kill` |

### `tasks/InProcessTeammateTask/InProcessTeammateTask.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | constant/exported value | export constant | `InProcessTeammateTask` |
| 27 | 1 | nested feature | method/function body | `kill` |
| 35 | 0 | declaration | export function | `requestTeammateShutdown` |
| 51 | 0 | declaration | export function | `appendTeammateMessage` |
| 68 | 0 | declaration | export function | `injectUserMessageToTeammate` |
| 92 | 0 | declaration | export function | `findTeammateTaskByAgentId` |
| 113 | 0 | declaration | export function | `getAllInProcessTeammateTasks` |
| 123 | 0 | declaration | export function | `getRunningTeammatesSorted` |

### `tasks/InProcessTeammateTask/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | export type | `TeammateIdentity` |
| 22 | 0 | type/type-alias | export type | `InProcessTeammateTaskState` |
| 78 | 0 | declaration | export function | `isInProcessTeammateTask` |
| 101 | 0 | constant/exported value | export constant | `TEAMMATE_MESSAGES_UI_CAP` |
| 108 | 0 | declaration | export function | `appendCappedMessage` |

### `tasks/LocalAgentTask/LocalAgentTask.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | type/type-alias | export type | `ToolActivity` |
| 33 | 0 | type/type-alias | export type | `AgentProgress` |
| 40 | 0 | constant/internal value | constant | `MAX_RECENT_ACTIVITIES` |
| 41 | 0 | type/type-alias | export type | `ProgressTracker` |
| 50 | 0 | declaration | export function | `createProgressTracker` |
| 58 | 0 | declaration | export function | `getTokenCountFromTracker` |
| 67 | 0 | type/type-alias | export type | `ActivityDescriptionResolver` |
| 68 | 0 | declaration | export function | `updateProgressFromMessage` |
| 97 | 0 | declaration | export function | `getProgressUpdate` |
| 110 | 0 | declaration | export function | `createActivityDescriptionResolver` |
| 116 | 0 | type/type-alias | export type | `LocalAgentTaskState` |
| 149 | 0 | declaration | export function | `isLocalAgentTask` |
| 159 | 0 | declaration | export function | `isPanelAgentTask` |
| 162 | 0 | declaration | export function | `queuePendingMessage` |
| 175 | 0 | declaration | export function | `appendMessageToLocalAgent` |
| 181 | 0 | declaration | export function | `drainPendingMessages` |
| 197 | 0 | declaration | export function | `enqueueAgentNotification` |
| 270 | 0 | constant/exported value | export constant | `LocalAgentTask` |
| 273 | 1 | nested feature | method/function body | `kill` |
| 281 | 0 | declaration | export function | `killAsyncAgent` |
| 309 | 0 | declaration | export function | `killAllRunningAgentTasks` |
| 322 | 0 | declaration | export function | `markAgentsNotified` |
| 339 | 0 | declaration | export function | `updateAgentProgress` |
| 359 | 0 | declaration | export function | `updateAgentSummary` |
| 412 | 0 | declaration | export function | `completeAgentTask` |
| 437 | 0 | declaration | export function | `failAgentTask` |
| 466 | 0 | declaration | export function | `registerAsyncAgent` |
| 519 | 0 | constant/internal value | constant | `backgroundSignalResolvers` |
| 526 | 0 | declaration | export function | `registerAgentForeground` |
| 620 | 0 | declaration | export function | `backgroundAgentTask` |
| 657 | 0 | declaration | export function | `unregisterAgentForeground` |

### `tasks/LocalMainSessionTask.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 1 | type/type-alias | type | `SubagentContext` |
| 55 | 0 | type/type-alias | export type | `LocalMainSessionTaskState` |
| 62 | 0 | constant/internal value | constant | `DEFAULT_MAIN_SESSION_AGENT` |
| 66 | 1 | nested feature | object function property | `getSystemPrompt` |
| 73 | 0 | constant/internal value | constant | `TASK_ID_ALPHABET` |
| 75 | 0 | declaration | function | `generateMainSessionTaskId` |
| 94 | 0 | declaration | export function | `registerMainSessionTask` |
| 168 | 0 | declaration | export function | `completeMainSessionTask` |
| 224 | 0 | declaration | function | `enqueueMainSessionNotification` |
| 270 | 0 | declaration | export function | `foregroundMainSessionTask` |
| 307 | 0 | declaration | export function | `isMainSessionTask` |
| 325 | 0 | constant/internal value | constant | `MAX_RECENT_ACTIVITIES` |
| 327 | 0 | type/type-alias | type | `ToolActivity` |
| 338 | 0 | declaration | export function | `startBackgroundSession` |

### `tasks/LocalShellTask/guards.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `BashTaskKind` |
| 11 | 0 | type/type-alias | export type | `LocalShellTaskState` |
| 34 | 0 | declaration | export function | `isLocalShellTask` |

### `tasks/LocalShellTask/killShellTasks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | type | `SetAppStateFn` |
| 16 | 0 | declaration | export function | `killTask` |
| 53 | 0 | declaration | export function | `killShellTasksForAgent` |

### `tasks/LocalShellTask/LocalShellTask.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/exported value | export constant | `BACKGROUND_BASH_SUMMARY_PREFIX` |
| 24 | 0 | constant/internal value | constant | `STALL_CHECK_INTERVAL_MS` |
| 25 | 0 | constant/internal value | constant | `STALL_THRESHOLD_MS` |
| 26 | 0 | constant/internal value | constant | `STALL_TAIL_BYTES` |
| 32 | 0 | constant/internal value | constant | `PROMPT_PATTERNS` |
| 39 | 0 | declaration | export function | `looksLikePrompt` |
| 46 | 0 | declaration | function | `startStallWatchdog` |
| 105 | 0 | declaration | function | `enqueueShellNotification` |
| 173 | 0 | constant/exported value | export constant | `LocalShellTask` |
| 176 | 1 | nested feature | method/function body | `kill` |
| 180 | 0 | declaration | export async function | `spawnShellTask` |
| 248 | 2 | nested feature | object function property | `cleanup` |
| 259 | 0 | declaration | export function | `registerForeground` |
| 293 | 0 | declaration | function | `backgroundTask` |
| 378 | 0 | declaration | export function | `hasForegroundTasks` |
| 390 | 0 | declaration | export function | `backgroundAll` |
| 420 | 0 | declaration | export function | `backgroundExistingForegroundTask` |
| 481 | 0 | declaration | export function | `markTaskNotified` |
| 491 | 0 | declaration | export function | `unregisterForeground` |
| 515 | 0 | declaration | async function | `flushAndCleanup` |

### `tasks/pillLabel.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `getPillLabel` |
| 74 | 0 | declaration | export function | `pillNeedsCta` |

### `tasks/RemoteAgentTask/RemoteAgentTask.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | type/type-alias | export type | `RemoteAgentTaskState` |
| 60 | 0 | constant/internal value | constant | `REMOTE_TASK_TYPES` |
| 61 | 0 | type/type-alias | export type | `RemoteTaskType` |
| 62 | 0 | declaration | function | `isRemoteTaskType` |
| 65 | 0 | type/type-alias | export type | `AutofixPrRemoteTaskMetadata` |
| 70 | 0 | type/type-alias | export type | `RemoteTaskMetadata` |
| 77 | 0 | type/type-alias | export type | `RemoteTaskCompletionChecker` |
| 78 | 0 | constant/internal value | constant | `completionCheckers` |
| 84 | 0 | declaration | export function | `registerCompletionChecker` |
| 92 | 0 | declaration | async function | `persistRemoteAgentMetadata` |
| 105 | 0 | declaration | async function | `removeRemoteAgentMetadata` |
| 114 | 0 | type/type-alias | export type | `RemoteAgentPreconditionResult` |
| 124 | 0 | declaration | export async function | `checkRemoteAgentEligibility` |
| 146 | 0 | declaration | export function | `formatPreconditionError` |
| 166 | 0 | declaration | function | `enqueueRemoteNotification` |
| 189 | 0 | declaration | function | `markTaskNotified` |
| 208 | 0 | declaration | export function | `extractPlanFromLog` |
| 225 | 0 | declaration | export function | `enqueueUltraplanFailureNotification` |
| 254 | 0 | declaration | function | `extractReviewFromLog` |
| 295 | 0 | declaration | function | `extractReviewTagFromLog` |
| 327 | 0 | declaration | function | `enqueueRemoteReviewNotification` |
| 347 | 0 | declaration | function | `enqueueRemoteReviewFailureNotification` |
| 365 | 0 | declaration | function | `extractTodoListFromLog` |
| 386 | 0 | declaration | export function | `registerRemoteAgentTask` |
| 402 | 1 | nested feature | object function property | `cleanup` |
| 477 | 0 | declaration | export async function | `restoreRemoteAgentTasks` |
| 484 | 0 | declaration | async function | `restoreRemoteAgentTasksImpl` |
| 538 | 0 | declaration | function | `startRemoteSessionPolling` |
| 552 | 1 | function-valued constant | async function constant | `poll` |
| 808 | 0 | constant/exported value | export constant | `RemoteAgentTask` |
| 811 | 1 | nested feature | method/function body | `kill` |
| 853 | 0 | declaration | export function | `getRemoteTaskSessionUrl` |

### `tasks/stopTask.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/class | export class | `StopTaskError` |
| 20 | 0 | type/type-alias | type | `StopTaskContext` |
| 21 | 1 | nested feature | object function property | `getAppState` |
| 22 | 1 | nested feature | object function property | `setAppState` |
| 25 | 0 | type/type-alias | type | `StopTaskResult` |
| 38 | 0 | declaration | export async function | `stopTask` |

### `tasks/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `TaskState` |
| 22 | 0 | type/type-alias | export type | `BackgroundTaskState` |
| 37 | 0 | declaration | export function | `isBackgroundTask` |


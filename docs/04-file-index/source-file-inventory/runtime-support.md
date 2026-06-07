# Source File Inventory: runtime-support

## Purpose
List file roles, important anchors, and dependency groups for files in the `runtime-support` group.

## Source Facts
- Files in this group: 92.
- Files with detected feature anchors: 92.
- Files with detected public surface: 91.
- Source lines in this group: 35982.

## Files

### `bridge/bridgeApi.ts`

- Source: `restored-src/src/bridge/bridgeApi.ts`
- Lines: 539
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 48 `validateBridgeId`; line 56 `BridgeFatalError`; line 68 `createBridgeApiClient`; line 503 `isExpiredErrorType`; line 516 `isSuppressible403`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `BridgeApiClient` |
| 7 | 1 | type | `BridgeConfig` |
| 12 | 0 | type | `BridgeApiDeps` |
| 38 | 0 | constant | `BETA_HEADER` |
| 41 | 0 | constant | `SAFE_ID_PATTERN` |
| 48 | 0 | export function | `validateBridgeId` |
| 56 | 0 | export class | `BridgeFatalError` |
| 68 | 0 | export function | `createBridgeApiClient` |
| 454 | 0 | function | `handleErrorStatus` |
| 503 | 0 | export function | `isExpiredErrorType` |
| 516 | 0 | export function | `isSuppressible403` |
| 526 | 0 | function | `extractErrorTypeFromData` |

### `bridge/bridgeConfig.ts`

- Source: `restored-src/src/bridge/bridgeConfig.ts`
- Lines: 48
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 18 `getBridgeTokenOverride`; line 27 `getBridgeBaseUrlOverride`; line 38 `getBridgeAccessToken`; line 46 `getBridgeBaseUrl`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `getBridgeTokenOverride` |
| 27 | 0 | export function | `getBridgeBaseUrlOverride` |
| 38 | 0 | export function | `getBridgeAccessToken` |
| 46 | 0 | export function | `getBridgeBaseUrl` |

### `bridge/bridgeDebug.ts`

- Source: `restored-src/src/bridge/bridgeDebug.ts`
- Lines: 135
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 38 `BridgeDebugHandle`; line 57 `registerBridgeDebugHandle`; line 61 `clearBridgeDebugHandle`; line 66 `getBridgeDebugHandle`; line 70 `injectBridgeFault`; line 84 `wrapApiForFaultInjection`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | type | `BridgeFault` |
| 38 | 0 | export type | `BridgeDebugHandle` |
| 41 | 1 | object function property | `fireClose` |
| 44 | 1 | object function property | `forceReconnect` |
| 46 | 1 | object function property | `injectFault` |
| 54 | 0 | constant | `debugHandle` |
| 55 | 0 | constant | `faultQueue` |
| 57 | 0 | export function | `registerBridgeDebugHandle` |
| 61 | 0 | export function | `clearBridgeDebugHandle` |
| 66 | 0 | export function | `getBridgeDebugHandle` |
| 70 | 0 | export function | `injectBridgeFault` |
| 84 | 0 | export function | `wrapApiForFaultInjection` |

### `bridge/bridgeEnabled.ts`

- Source: `restored-src/src/bridge/bridgeEnabled.ts`
- Lines: 202
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 28 `isBridgeEnabled`; line 50 `isBridgeEnabledBlocking`; line 70 `getBridgeDisabledReason`; line 126 `isEnvLessBridgeEnabled`; line 141 `isCseShimEnabled`; line 160 `checkBridgeMinVersion`; line 185 `getCcrAutoConnectDefault`; line 197 `isCcrMirrorEnabled`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | export function | `isBridgeEnabled` |
| 50 | 0 | export async function | `isBridgeEnabledBlocking` |
| 70 | 0 | export async function | `getBridgeDisabledReason` |
| 94 | 0 | function | `isClaudeAISubscriber` |
| 101 | 0 | function | `hasProfileScope` |
| 108 | 0 | function | `getOauthAccountInfo` |
| 126 | 0 | export function | `isEnvLessBridgeEnabled` |
| 141 | 0 | export function | `isCseShimEnabled` |
| 160 | 0 | export function | `checkBridgeMinVersion` |
| 185 | 0 | export function | `getCcrAutoConnectDefault` |
| 197 | 0 | export function | `isCcrMirrorEnabled` |

### `bridge/bridgeMain.ts`

- Source: `restored-src/src/bridge/bridgeMain.ts`
- Lines: 2999
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 59 `BackoffConfig`; line 141 `runBridgeLoop`; line 1590 `isConnectionError`; line 1604 `isServerError`; line 1699 `ParsedArgs`; line 1737 `parseArgs`; line 1980 `bridgeMain`; line 2778 `BridgeHeadlessPermanentError`; line 2785 `HeadlessBridgeOpts`; line 2810 `runBridgeHeadless`
- Internal dependencies: `relative` (37)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 59 | 0 | export type | `BackoffConfig` |
| 72 | 0 | constant | `DEFAULT_BACKOFF` |
| 82 | 0 | constant | `STATUS_UPDATE_INTERVAL_MS` |
| 141 | 0 | export async function | `runBridgeLoop` |
| 1590 | 0 | export function | `isConnectionError` |
| 1604 | 0 | export function | `isServerError` |
| 1699 | 0 | export type | `ParsedArgs` |
| 1737 | 0 | export function | `parseArgs` |
| 1980 | 0 | export async function | `bridgeMain` |
| 2778 | 0 | export class | `BridgeHeadlessPermanentError` |
| 2785 | 0 | export type | `HeadlessBridgeOpts` |
| 2810 | 0 | export async function | `runBridgeHeadless` |

### `bridge/bridgeMessaging.ts`

- Source: `restored-src/src/bridge/bridgeMessaging.ts`
- Lines: 461
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 36 `isSDKMessage`; line 46 `isSDKControlResponse`; line 59 `isSDKControlRequest`; line 77 `isEligibleBridgeMessage`; line 103 `extractTitleText`; line 132 `handleIngressMessage`; line 212 `ServerControlRequestHandlers`; line 243 `handleServerControlRequest`; line 399 `makeResultMessage`; line 429 `BoundedUUIDSet`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export function | `isSDKMessage` |
| 46 | 0 | export function | `isSDKControlResponse` |
| 59 | 0 | export function | `isSDKControlRequest` |
| 77 | 0 | export function | `isEligibleBridgeMessage` |
| 103 | 0 | export function | `extractTitleText` |
| 132 | 0 | export function | `handleIngressMessage` |
| 212 | 0 | export type | `ServerControlRequestHandlers` |
| 231 | 0 | constant | `OUTBOUND_ONLY_ERROR` |
| 243 | 0 | export function | `handleServerControlRequest` |
| 399 | 0 | export function | `makeResultMessage` |
| 429 | 0 | export class | `BoundedUUIDSet` |
| 435 | 1 | method/function body | `constructor` |

### `bridge/bridgePermissionCallbacks.ts`

- Source: `restored-src/src/bridge/bridgePermissionCallbacks.ts`
- Lines: 43
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 42 `isBridgePermissionResponse`; line 43 `BridgePermissionCallbacks`; line 43 `BridgePermissionResponse`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `BridgePermissionResponse` |
| 10 | 0 | type | `BridgePermissionCallbacks` |
| 20 | 1 | interface/type method signature | `sendResponse` |
| 22 | 1 | interface/type method signature | `cancelRequest` |
| 25 | 1 | object function property | `handler` |
| 32 | 0 | function | `isBridgePermissionResponse` |
| 42 | 0 | re-export | `isBridgePermissionResponse` |
| 43 | 0 | type re-export | `BridgePermissionCallbacks` |

### `bridge/bridgePointer.ts`

- Source: `restored-src/src/bridge/bridgePointer.ts`
- Lines: 210
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 40 `BRIDGE_POINTER_TTL_MS`; line 50 `BridgePointer`; line 52 `getBridgePointerPath`; line 62 `writeBridgePointer`; line 83 `readBridgePointer`; line 129 `readBridgePointerAcrossWorktrees`; line 190 `clearBridgePointer`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | constant | `MAX_WORKTREE_FANOUT` |
| 40 | 0 | export constant | `BRIDGE_POINTER_TTL_MS` |
| 42 | 0 | constant | `BridgePointerSchema` |
| 50 | 0 | export type | `BridgePointer` |
| 52 | 0 | export function | `getBridgePointerPath` |
| 62 | 0 | export async function | `writeBridgePointer` |
| 83 | 0 | export async function | `readBridgePointer` |
| 129 | 0 | export async function | `readBridgePointerAcrossWorktrees` |
| 190 | 0 | export async function | `clearBridgePointer` |
| 204 | 0 | function | `safeJsonParse` |

### `bridge/bridgeStatusUtil.ts`

- Source: `restored-src/src/bridge/bridgeStatusUtil.ts`
- Lines: 163
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 10 `StatusState`; line 18 `TOOL_DISPLAY_EXPIRY_MS`; line 21 `SHIMMER_INTERVAL_MS`; line 23 `timestamp`; line 31 `formatDuration`; line 31 `truncatePrompt`; line 34 `abbreviateActivity`; line 39 `buildBridgeConnectUrl`; line 52 `buildBridgeSessionUrl`; line 61 `computeGlimmerIndex`; line 79 `computeShimmerSegments`; line 114 `BridgeStatusInfo`; plus 5 more
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `StatusState` |
| 18 | 0 | export constant | `TOOL_DISPLAY_EXPIRY_MS` |
| 21 | 0 | export constant | `SHIMMER_INTERVAL_MS` |
| 23 | 0 | export function | `timestamp` |
| 34 | 0 | export function | `abbreviateActivity` |
| 39 | 0 | export function | `buildBridgeConnectUrl` |
| 52 | 0 | export function | `buildBridgeSessionUrl` |
| 61 | 0 | export function | `computeGlimmerIndex` |
| 79 | 0 | export function | `computeShimmerSegments` |
| 114 | 0 | export type | `BridgeStatusInfo` |
| 124 | 0 | export function | `getBridgeStatus` |
| 144 | 0 | export function | `buildIdleFooterText` |

### `bridge/bridgeUI.ts`

- Source: `restored-src/src/bridge/bridgeUI.ts`
- Lines: 530
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 42 `createBridgeLogger`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 1 | type | `StatusState` |
| 30 | 0 | constant | `QR_OPTIONS` |
| 37 | 0 | async function | `generateQr` |
| 42 | 0 | export function | `createBridgeLogger` |
| 95 | 1 | function | `countVisualLines` |
| 118 | 1 | function | `writeStatus` |
| 124 | 1 | function | `clearStatusLines` |
| 134 | 1 | function | `printLog` |
| 140 | 1 | function | `regenerateQr` |
| 152 | 1 | function | `renderConnectingLine` |
| 170 | 1 | function | `startConnecting` |
| 180 | 1 | function | `stopConnecting` |

### `bridge/capacityWake.ts`

- Source: `restored-src/src/bridge/capacityWake.ts`
- Lines: 56
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 11 `CapacitySignal`; line 13 `CapacityWake`; line 28 `createCapacityWake`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `CapacitySignal` |
| 13 | 0 | export type | `CapacityWake` |
| 20 | 1 | interface/type method signature | `signal` |
| 25 | 1 | interface/type method signature | `wake` |
| 28 | 0 | export function | `createCapacityWake` |
| 31 | 1 | function | `wake` |
| 36 | 1 | function | `signal` |
| 38 | 2 | function constant | `abort` |
| 48 | 3 | object function property | `cleanup` |

### `bridge/codeSessionApi.ts`

- Source: `restored-src/src/bridge/codeSessionApi.ts`
- Lines: 168
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 26 `createCodeSession`; line 86 `RemoteCredentials`; line 93 `fetchRemoteCredentials`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `ANTHROPIC_VERSION` |
| 18 | 0 | function | `oauthHeaders` |
| 26 | 0 | export async function | `createCodeSession` |
| 45 | 3 | object function property | `validateStatus` |
| 86 | 0 | export type | `RemoteCredentials` |
| 93 | 0 | export async function | `fetchRemoteCredentials` |
| 113 | 3 | object function property | `validateStatus` |

### `bridge/createSession.ts`

- Source: `restored-src/src/bridge/createSession.ts`
- Lines: 384
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 34 `createBridgeSession`; line 190 `getBridgeSession`; line 263 `archiveBridgeSession`; line 327 `updateBridgeSessionTitle`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `GitSource` |
| 13 | 0 | type | `GitOutcome` |
| 20 | 0 | type | `SessionEvent` |
| 34 | 0 | export async function | `createBridgeSession` |
| 150 | 3 | object function property | `validateStatus` |
| 190 | 0 | export async function | `getBridgeSession` |
| 263 | 0 | export async function | `archiveBridgeSession` |
| 305 | 2 | object function property | `validateStatus` |
| 327 | 0 | export async function | `updateBridgeSessionTitle` |

### `bridge/debugUtils.ts`

- Source: `restored-src/src/bridge/debugUtils.ts`
- Lines: 141
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 26 `redactSecrets`; line 37 `debugTruncate`; line 46 `debugBody`; line 60 `describeAxiosError`; line 88 `extractHttpStatus`; line 106 `extractErrorDetail`; line 128 `logBridgeSkip`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 9 | 0 | constant | `DEBUG_MSG_LIMIT` |
| 11 | 0 | constant | `SECRET_FIELD_NAMES` |
| 19 | 0 | constant | `SECRET_PATTERN` |
| 24 | 0 | constant | `REDACT_MIN_LENGTH` |
| 26 | 0 | export function | `redactSecrets` |
| 37 | 0 | export function | `debugTruncate` |
| 46 | 0 | export function | `debugBody` |
| 60 | 0 | export function | `describeAxiosError` |
| 88 | 0 | export function | `extractHttpStatus` |
| 106 | 0 | export function | `extractErrorDetail` |
| 128 | 0 | export function | `logBridgeSkip` |

### `bridge/envLessBridgeConfig.ts`

- Source: `restored-src/src/bridge/envLessBridgeConfig.ts`
- Lines: 165
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 7 `EnvLessBridgeConfig`; line 44 `DEFAULT_ENV_LESS_BRIDGE_CONFIG`; line 130 `getEnvLessBridgeConfig`; line 147 `checkEnvLessBridgeMinVersion`; line 161 `shouldShowAppUpgradeMessage`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `EnvLessBridgeConfig` |
| 44 | 0 | export constant | `DEFAULT_ENV_LESS_BRIDGE_CONFIG` |
| 62 | 0 | constant | `envLessBridgeConfigSchema` |
| 130 | 0 | export async function | `getEnvLessBridgeConfig` |
| 147 | 0 | export async function | `checkEnvLessBridgeMinVersion` |
| 161 | 0 | export async function | `shouldShowAppUpgradeMessage` |

### `bridge/flushGate.ts`

- Source: `restored-src/src/bridge/flushGate.ts`
- Lines: 71
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 16 `FlushGate`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export class | `FlushGate` |
| 20 | 1 | get accessor | `active` |
| 24 | 1 | get accessor | `pendingCount` |
| 29 | 1 | method/function body | `start` |
| 37 | 1 | method/function body | `end` |
| 46 | 1 | method/function body | `enqueue` |
| 56 | 1 | method/function body | `drop` |
| 68 | 1 | method/function body | `deactivate` |

### `bridge/inboundAttachments.ts`

- Source: `restored-src/src/bridge/inboundAttachments.ts`
- Lines: 175
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 39 `InboundAttachment`; line 42 `extractInboundAttachments`; line 123 `resolveInboundAttachments`; line 142 `prependPathRefs`; line 167 `resolveAndPrepend`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | constant | `DOWNLOAD_TIMEOUT_MS` |
| 27 | 0 | function | `debug` |
| 31 | 0 | constant | `attachmentSchema` |
| 37 | 0 | constant | `attachmentsArraySchema` |
| 39 | 0 | export type | `InboundAttachment` |
| 42 | 0 | export function | `extractInboundAttachments` |
| 55 | 0 | function | `sanitizeFileName` |
| 60 | 0 | function | `uploadsDir` |
| 68 | 0 | async function | `resolveOne` |
| 123 | 0 | export async function | `resolveInboundAttachments` |
| 142 | 0 | export function | `prependPathRefs` |
| 167 | 0 | export async function | `resolveAndPrepend` |

### `bridge/inboundMessages.ts`

- Source: `restored-src/src/bridge/inboundMessages.ts`
- Lines: 80
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 21 `extractInboundMessageFields`; line 52 `normalizeImageBlocks`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export function | `extractInboundMessageFields` |
| 52 | 0 | export function | `normalizeImageBlocks` |
| 75 | 0 | function | `isMalformedBase64Image` |

### `bridge/initReplBridge.ts`

- Source: `restored-src/src/bridge/initReplBridge.ts`
- Lines: 569
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 75 `InitBridgeOptions`; line 110 `initReplBridge`
- Internal dependencies: `relative` (30)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 75 | 0 | export type | `InitBridgeOptions` |
| 110 | 0 | export async function | `initReplBridge` |
| 314 | 1 | function constant | `patch` |
| 333 | 1 | function constant | `generateAndPatch` |
| 349 | 1 | function constant | `onUserMessage` |
| 500 | 2 | object function property | `createSession` |
| 507 | 2 | object function property | `archiveSession` |
| 528 | 2 | object function property | `getCurrentTitle` |
| 547 | 0 | constant | `TITLE_MAX_LEN` |
| 555 | 0 | function | `deriveTitle` |

### `bridge/jwtUtils.ts`

- Source: `restored-src/src/bridge/jwtUtils.ts`
- Lines: 256
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 21 `decodeJwtPayload`; line 38 `decodeJwtExpiry`; line 72 `createTokenRefreshScheduler`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `formatDuration` |
| 21 | 0 | export function | `decodeJwtPayload` |
| 38 | 0 | export function | `decodeJwtExpiry` |
| 52 | 0 | constant | `TOKEN_REFRESH_BUFFER_MS` |
| 55 | 0 | constant | `FALLBACK_REFRESH_INTERVAL_MS` |
| 58 | 0 | constant | `MAX_REFRESH_FAILURES` |
| 61 | 0 | constant | `REFRESH_RETRY_DELAY_MS` |
| 72 | 0 | export function | `createTokenRefreshScheduler` |
| 78 | 1 | object function property | `getAccessToken` |
| 79 | 1 | object function property | `onRefresh` |
| 84 | 1 | object function property | `schedule` |
| 85 | 1 | object function property | `scheduleFromExpiresIn` |

### `bridge/pollConfig.ts`

- Source: `restored-src/src/bridge/pollConfig.ts`
- Lines: 110
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 102 `getPollIntervalConfig`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `PollIntervalConfig` |
| 25 | 0 | constant | `zeroOrAtLeast100` |
| 28 | 0 | constant | `pollIntervalConfigSchema` |
| 102 | 0 | export function | `getPollIntervalConfig` |

### `bridge/pollConfigDefaults.ts`

- Source: `restored-src/src/bridge/pollConfigDefaults.ts`
- Lines: 82
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 44 `PollIntervalConfig`; line 55 `DEFAULT_POLL_CONFIG`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `POLL_INTERVAL_MS_NOT_AT_CAPACITY` |
| 30 | 0 | constant | `POLL_INTERVAL_MS_AT_CAPACITY` |
| 38 | 0 | constant | `MULTISESSION_POLL_INTERVAL_MS_NOT_AT_CAPACITY` |
| 40 | 0 | constant | `MULTISESSION_POLL_INTERVAL_MS_PARTIAL_CAPACITY` |
| 42 | 0 | constant | `MULTISESSION_POLL_INTERVAL_MS_AT_CAPACITY` |
| 44 | 0 | export type | `PollIntervalConfig` |
| 55 | 0 | export constant | `DEFAULT_POLL_CONFIG` |

### `bridge/remoteBridgeCore.ts`

- Source: `restored-src/src/bridge/remoteBridgeCore.ts`
- Lines: 1008
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 89 `EnvLessBridgeParams`; line 140 `initEnvLessBridgeCore`; line 917 `createCodeSession`; line 917 `RemoteCredentials`; line 931 `fetchRemoteCredentials`
- Internal dependencies: `relative` (23)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 1 | type | `ReplBridgeTransport` |
| 44 | 1 | type | `EnvLessBridgeConfig` |
| 74 | 0 | constant | `ANTHROPIC_VERSION` |
| 79 | 0 | type | `ConnectCause` |
| 81 | 0 | function | `oauthHeaders` |
| 89 | 0 | export type | `EnvLessBridgeParams` |
| 140 | 0 | export async function | `initEnvLessBridgeCore` |
| 892 | 0 | async function | `withRetry` |
| 931 | 0 | export async function | `fetchRemoteCredentials` |
| 950 | 0 | type | `ArchiveStatus` |
| 956 | 0 | type | `ArchiveTelemetryStatus` |
| 963 | 0 | async function | `archiveSession` |

### `bridge/replBridge.ts`

- Source: `restored-src/src/bridge/replBridge.ts`
- Lines: 2406
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 70 `ReplBridgeHandle`; line 83 `BridgeState`; line 91 `BridgeCoreParams`; line 228 `BridgeCoreHandle`; line 260 `initBridgeCore`; line 2401 `_POLL_ERROR_GIVE_UP_MS_ForTesting`; line 2401 `_POLL_ERROR_INITIAL_DELAY_MS_ForTesting`; line 2401 `_POLL_ERROR_MAX_DELAY_MS_ForTesting`; line 2401 `_startWorkPollLoopForTesting`
- Internal dependencies: `relative` (27)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 36 | 1 | type | `ReplBridgeTransport` |
| 70 | 0 | export type | `ReplBridgeHandle` |
| 83 | 0 | export type | `BridgeState` |
| 91 | 0 | export type | `BridgeCoreParams` |
| 228 | 0 | export type | `BridgeCoreHandle` |
| 244 | 0 | constant | `POLL_ERROR_INITIAL_DELAY_MS` |
| 245 | 0 | constant | `POLL_ERROR_MAX_DELAY_MS` |
| 246 | 0 | constant | `POLL_ERROR_GIVE_UP_MS` |
| 249 | 0 | constant | `initSequence` |
| 260 | 0 | export async function | `initBridgeCore` |
| 1851 | 0 | async function | `startWorkPollLoop` |

### `bridge/replBridgeHandle.ts`

- Source: `restored-src/src/bridge/replBridgeHandle.ts`
- Lines: 36
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 18 `setReplBridgeHandle`; line 25 `getReplBridgeHandle`; line 33 `getSelfBridgeCompatId`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `handle` |
| 18 | 0 | export function | `setReplBridgeHandle` |
| 25 | 0 | export function | `getReplBridgeHandle` |
| 33 | 0 | export function | `getSelfBridgeCompatId` |

### `bridge/replBridgeTransport.ts`

- Source: `restored-src/src/bridge/replBridgeTransport.ts`
- Lines: 370
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 23 `ReplBridgeTransport`; line 78 `createV1ReplTransport`; line 119 `createV2ReplTransport`
- Internal dependencies: `relative` (8), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export type | `ReplBridgeTransport` |
| 24 | 1 | interface/type method signature | `write` |
| 25 | 1 | interface/type method signature | `writeBatch` |
| 26 | 1 | interface/type method signature | `close` |
| 27 | 1 | interface/type method signature | `isConnectedStatus` |
| 28 | 1 | interface/type method signature | `getStateLabel` |
| 29 | 1 | interface/type method signature | `setOnData` |
| 30 | 1 | interface/type method signature | `setOnClose` |
| 31 | 1 | interface/type method signature | `setOnConnect` |
| 32 | 1 | interface/type method signature | `connect` |
| 78 | 0 | export function | `createV1ReplTransport` |
| 119 | 0 | export async function | `createV2ReplTransport` |

### `bridge/sessionIdCompat.ts`

- Source: `restored-src/src/bridge/sessionIdCompat.ts`
- Lines: 57
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 21 `setCseShimGate`; line 38 `toCompatSessionId`; line 54 `toInfraSessionId`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `_isCseShimEnabled` |
| 21 | 0 | export function | `setCseShimGate` |
| 38 | 0 | export function | `toCompatSessionId` |
| 54 | 0 | export function | `toInfraSessionId` |

### `bridge/sessionRunner.ts`

- Source: `restored-src/src/bridge/sessionRunner.ts`
- Lines: 550
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 24 `safeFilenameId`; line 33 `PermissionRequest`; line 248 `createSessionSpawner`; line 550 `_extractActivitiesForTesting`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `MAX_ACTIVITIES` |
| 17 | 0 | constant | `MAX_STDERR_LINES` |
| 24 | 0 | export function | `safeFilenameId` |
| 33 | 0 | export type | `PermissionRequest` |
| 45 | 0 | type | `SessionSpawnerDeps` |
| 70 | 0 | constant | `TOOL_VERBS` |
| 91 | 0 | function | `toolSummary` |
| 107 | 0 | function | `extractActivities` |
| 207 | 0 | function | `extractUserMessageText` |
| 237 | 0 | function | `inputPreview` |
| 248 | 0 | export function | `createSessionSpawner` |
| 550 | 0 | re-export | `_extractActivitiesForTesting` |

### `bridge/trustedDevice.ts`

- Source: `restored-src/src/bridge/trustedDevice.ts`
- Lines: 210
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 54 `getTrustedDeviceToken`; line 61 `clearTrustedDeviceTokenCache`; line 72 `clearTrustedDeviceToken`; line 98 `enrollTrustedDevice`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | constant | `TRUSTED_DEVICE_GATE` |
| 35 | 0 | function | `isGateEnabled` |
| 45 | 0 | function constant | `readStoredToken` |
| 54 | 0 | export function | `getTrustedDeviceToken` |
| 61 | 0 | export function | `clearTrustedDeviceTokenCache` |
| 72 | 0 | export function | `clearTrustedDeviceToken` |
| 98 | 0 | export async function | `enrollTrustedDevice` |
| 157 | 4 | object function property | `validateStatus` |

### `bridge/types.ts`

- Source: `restored-src/src/bridge/types.ts`
- Lines: 262
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 2 `DEFAULT_SESSION_TIMEOUT_MS`; line 5 `BRIDGE_LOGIN_INSTRUCTION`; line 9 `BRIDGE_LOGIN_ERROR`; line 14 `REMOTE_CONTROL_DISCONNECTED_MSG`; line 18 `WorkData`; line 23 `WorkResponse`; line 33 `WorkSecret`; line 53 `SessionDoneStatus`; line 55 `SessionActivityType`; line 57 `SessionActivity`; line 69 `SpawnMode`; line 79 `BridgeWorkerType`; plus 7 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `WorkData` |
| 23 | 0 | export type | `WorkResponse` |
| 33 | 0 | export type | `WorkSecret` |
| 53 | 0 | export type | `SessionDoneStatus` |
| 55 | 0 | export type | `SessionActivityType` |
| 57 | 0 | export type | `SessionActivity` |
| 69 | 0 | export type | `SpawnMode` |
| 79 | 0 | export type | `BridgeWorkerType` |
| 81 | 0 | export type | `BridgeConfig` |
| 124 | 0 | export type | `PermissionResponseEvent` |
| 133 | 0 | export type | `BridgeApiClient` |
| 178 | 0 | export type | `SessionHandle` |

### `bridge/workSecret.ts`

- Source: `restored-src/src/bridge/workSecret.ts`
- Lines: 127
- Role: Inference: remote bridge or remote session support for bridge.
- Public surface: line 6 `decodeWorkSecret`; line 41 `buildSdkUrl`; line 62 `sameSessionId`; line 81 `buildCCRv2SdkUrl`; line 97 `registerWorker`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `decodeWorkSecret` |
| 41 | 0 | export function | `buildSdkUrl` |
| 62 | 0 | export function | `sameSessionId` |
| 81 | 0 | export function | `buildCCRv2SdkUrl` |
| 97 | 0 | export async function | `registerWorker` |

### `cli/exit.ts`

- Source: `restored-src/src/cli/exit.ts`
- Lines: 31
- Role: Inference: exports `cliError`, `cliOk` for cli.
- Public surface: line 19 `cliError`; line 27 `cliOk`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `cliError` |
| 27 | 0 | export function | `cliOk` |

### `cli/handlers/agents.ts`

- Source: `restored-src/src/cli/handlers/agents.ts`
- Lines: 70
- Role: Inference: tool implementation, tool UI, or tool registry support for cli/handlers.
- Public surface: line 32 `agentsHandler`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 1 | type | `ResolvedAgent` |
| 20 | 0 | function | `formatAgent` |
| 32 | 0 | export async function | `agentsHandler` |

### `cli/handlers/auth.ts`

- Source: `restored-src/src/cli/handlers/auth.ts`
- Lines: 330
- Role: Inference: exports `installOAuthTokens`, `authLogin`, `authStatus`, `authLogout` for cli/handlers.
- Public surface: line 50 `installOAuthTokens`; line 112 `authLogin`; line 232 `authStatus`; line 321 `authLogout`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 50 | 0 | export async function | `installOAuthTokens` |
| 112 | 0 | export async function | `authLogin` |
| 232 | 0 | export async function | `authStatus` |
| 321 | 0 | export async function | `authLogout` |

### `cli/handlers/autoMode.ts`

- Source: `restored-src/src/cli/handlers/autoMode.ts`
- Lines: 170
- Role: Inference: exports `autoModeDefaultsHandler`, `autoModeConfigHandler`, `autoModeCritiqueHandler` for cli/handlers.
- Public surface: line 24 `autoModeDefaultsHandler`; line 35 `autoModeConfigHandler`; line 73 `autoModeCritiqueHandler`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 1 | type | `AutoModeRules` |
| 20 | 0 | function | `writeRules` |
| 24 | 0 | export function | `autoModeDefaultsHandler` |
| 35 | 0 | export function | `autoModeConfigHandler` |
| 49 | 0 | constant | `CRITIQUE_SYSTEM_PROMPT` |
| 73 | 0 | export async function | `autoModeCritiqueHandler` |
| 151 | 0 | function | `formatRulesForCritique` |

### `cli/handlers/mcp.tsx`

- Source: `restored-src/src/cli/handlers/mcp.tsx`
- Lines: 361
- Role: Inference: Ink/React UI surface for cli/handlers.
- Public surface: line 42 `mcpServeHandler`; line 74 `mcpRemoveHandler`; line 144 `mcpListHandler`; line 193 `mcpGetHandler`; line 286 `mcpAddJsonHandler`; line 317 `mcpAddFromDesktopHandler`; line 352 `mcpResetChoicesHandler`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | async function | `checkMcpServerHealth` |
| 42 | 0 | export async function | `mcpServeHandler` |
| 74 | 0 | export async function | `mcpRemoveHandler` |
| 79 | 1 | function constant | `cleanupSecureStorage` |
| 144 | 0 | export async function | `mcpListHandler` |
| 193 | 0 | export async function | `mcpGetHandler` |
| 286 | 0 | export async function | `mcpAddJsonHandler` |
| 317 | 0 | export async function | `mcpAddFromDesktopHandler` |
| 352 | 0 | export async function | `mcpResetChoicesHandler` |

### `cli/handlers/plugins.ts`

- Source: `restored-src/src/cli/handlers/plugins.ts`
- Lines: 878
- Role: Inference: exports `VALID_INSTALLABLE_SCOPES`, `VALID_UPDATE_SCOPES`, `handleMarketplaceError`, `pluginValidateHandler` for cli/handlers.
- Public surface: line 63 `VALID_INSTALLABLE_SCOPES`; line 63 `VALID_UPDATE_SCOPES`; line 68 `handleMarketplaceError`; line 101 `pluginValidateHandler`; line 157 `pluginListHandler`; line 447 `marketplaceAddHandler`; line 527 `marketplaceListHandler`; line 595 `marketplaceRemoveHandler`; line 616 `marketplaceUpdateHandler`; line 668 `pluginInstallHandler`; line 704 `pluginUninstallHandler`; line 740 `pluginEnableHandler`; plus 2 more
- Internal dependencies: `relative` (21)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 68 | 0 | export function | `handleMarketplaceError` |
| 101 | 0 | export async function | `pluginValidateHandler` |
| 157 | 0 | export async function | `pluginListHandler` |
| 447 | 0 | export async function | `marketplaceAddHandler` |
| 527 | 0 | export async function | `marketplaceListHandler` |
| 595 | 0 | export async function | `marketplaceRemoveHandler` |
| 616 | 0 | export async function | `marketplaceUpdateHandler` |
| 668 | 0 | export async function | `pluginInstallHandler` |
| 704 | 0 | export async function | `pluginUninstallHandler` |
| 740 | 0 | export async function | `pluginEnableHandler` |
| 782 | 0 | export async function | `pluginDisableHandler` |
| 846 | 0 | export async function | `pluginUpdateHandler` |

### `cli/handlers/util.tsx`

- Source: `restored-src/src/cli/handlers/util.tsx`
- Lines: 109
- Role: Inference: Ink/React UI surface for cli/handlers.
- Public surface: line 20 `setupTokenHandler`; line 72 `doctorHandler`; line 90 `installHandler`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | export async function | `setupTokenHandler` |
| 53 | 0 | constant | `DoctorLazy` |
| 56 | 0 | function | `DoctorWithPlugins` |
| 72 | 0 | export async function | `doctorHandler` |
| 90 | 0 | export async function | `installHandler` |

### `cli/ndjsonSafeStringify.ts`

- Source: `restored-src/src/cli/ndjsonSafeStringify.ts`
- Lines: 32
- Role: Inference: exports `ndjsonSafeStringify` for cli.
- Public surface: line 30 `ndjsonSafeStringify`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `JS_LINE_TERMINATORS` |
| 18 | 0 | function | `escapeJsLineTerminators` |
| 30 | 0 | export function | `ndjsonSafeStringify` |

### `cli/print.ts`

- Source: `restored-src/src/cli/print.ts`
- Lines: 5594
- Role: Inference: tool implementation, tool UI, or tool registry support for cli.
- Public surface: line 428 `joinPromptValues`; line 443 `canBatchWith`; line 455 `runHeadless`; line 4149 `createCanUseToolWithPermissionPrompt`; line 4267 `getCanUseToolFn`; line 4875 `removeInterruptedMessage`; line 5241 `handleOrphanedPermissionResponse`; line 5306 `DynamicMcpState`; line 5328 `SdkMcpState`; line 5337 `McpSetServersResult`; line 5353 `handleMcpSetServers`; line 5450 `reconcileMcpServers`
- Internal dependencies: `utils` (63), `relative` (28), `services` (20), `bridge` (5), `types` (5), `cli` (3), `constants` (3), `entrypoints` (2), plus 9 more groups

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 428 | 0 | export function | `joinPromptValues` |
| 443 | 0 | export function | `canBatchWith` |
| 455 | 0 | export async function | `runHeadless` |
| 4149 | 0 | export function | `createCanUseToolWithPermissionPrompt` |
| 4267 | 0 | export function | `getCanUseToolFn` |
| 4875 | 0 | export function | `removeInterruptedMessage` |
| 5241 | 0 | export async function | `handleOrphanedPermissionResponse` |
| 5306 | 0 | export type | `DynamicMcpState` |
| 5328 | 0 | export type | `SdkMcpState` |
| 5337 | 0 | export type | `McpSetServersResult` |
| 5353 | 0 | export async function | `handleMcpSetServers` |
| 5450 | 0 | export async function | `reconcileMcpServers` |

### `cli/remoteIO.ts`

- Source: `restored-src/src/cli/remoteIO.ts`
- Lines: 255
- Role: Inference: exports `RemoteIO` for cli.
- Public surface: line 35 `RemoteIO`
- Internal dependencies: `relative` (20), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 0 | export class | `RemoteIO` |
| 74 | 2 | function constant | `refreshHeaders` |
| 159 | 3 | method/function body | `setCommandLifecycleListener` |
| 162 | 3 | method/function body | `setSessionStateChangedListener` |
| 209 | 3 | method/function body | `void` |
| 217 | 1 | method/function body | `flushInternalEvents` |
| 221 | 1 | get accessor | `internalEventsPending` |
| 231 | 1 | method/function body | `write` |
| 247 | 1 | method/function body | `close` |

### `cli/structuredIO.ts`

- Source: `restored-src/src/cli/structuredIO.ts`
- Lines: 859
- Role: Inference: tool implementation, tool UI, or tool registry support for cli.
- Public surface: line 62 `SANDBOX_NETWORK_ACCESS_TOOL_NAME`; line 135 `StructuredIO`
- Internal dependencies: `relative` (8), `utils` (8), `entrypoints` (3), `(root)` (1), `hooks` (1), `Tool.js` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 1 | type | `Output` |
| 50 | 1 | type | `RequiresActionDetails` |
| 51 | 1 | type | `SessionExternalMetadata` |
| 62 | 0 | export constant | `SANDBOX_NETWORK_ACCESS_TOOL_NAME` |
| 64 | 0 | function | `serializeDecisionReason` |
| 93 | 0 | function | `buildRequiresActionDetails` |
| 119 | 0 | type | `PendingRequest` |
| 120 | 1 | object function property | `resolve` |
| 133 | 0 | constant | `MAX_RESOLVED_TOOL_USE_IDS` |
| 135 | 0 | export class | `StructuredIO` |
| 776 | 0 | function | `exitWithMessage` |
| 787 | 0 | async function | `executePermissionRequestHooksForSDK` |

### `cli/transports/ccrClient.ts`

- Source: `restored-src/src/cli/transports/ccrClient.ts`
- Lines: 998
- Role: Inference: exports `CCRInitFailReason`, `CCRInitError`, `StreamAccumulatorState`, `createStreamAccumulator` for cli/transports.
- Public surface: line 49 `CCRInitFailReason`; line 55 `CCRInitError`; line 104 `StreamAccumulatorState`; line 116 `createStreamAccumulator`; line 141 `accumulateStreamEvents`; line 210 `clearStreamAccumulatorForMessage`; line 233 `InternalEvent`; line 262 `CCRClient`
- Internal dependencies: `relative` (13), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 49 | 0 | export type | `CCRInitFailReason` |
| 55 | 0 | export class | `CCRInitError` |
| 70 | 0 | type | `EventPayload` |
| 76 | 0 | type | `ClientEvent` |
| 86 | 0 | type | `CoalescedStreamEvent` |
| 104 | 0 | export type | `StreamAccumulatorState` |
| 116 | 0 | export function | `createStreamAccumulator` |
| 141 | 0 | export function | `accumulateStreamEvents` |
| 210 | 0 | export function | `clearStreamAccumulatorForMessage` |
| 225 | 0 | type | `RequestResult` |
| 233 | 0 | export type | `InternalEvent` |
| 262 | 0 | export class | `CCRClient` |

### `cli/transports/HybridTransport.ts`

- Source: `restored-src/src/cli/transports/HybridTransport.ts`
- Lines: 282
- Role: Inference: exports `HybridTransport` for cli/transports.
- Public surface: line 54 `HybridTransport`
- Internal dependencies: `relative` (5), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `WebSocketTransportOptions` |
| 12 | 0 | constant | `BATCH_FLUSH_INTERVAL_MS` |
| 15 | 0 | constant | `POST_TIMEOUT_MS` |
| 22 | 0 | constant | `CLOSE_GRACE_MS` |
| 54 | 0 | export class | `HybridTransport` |
| 117 | 1 | method/function body | `write` |
| 135 | 1 | method/function body | `writeBatch` |
| 141 | 1 | get accessor | `droppedBatchCount` |
| 149 | 1 | method/function body | `flush` |
| 155 | 1 | method/function body | `takeStreamEvents` |
| 166 | 1 | method/function body | `flushStreamEvents` |
| 269 | 0 | function | `convertWsUrlToPostUrl` |

### `cli/transports/SerialBatchEventUploader.ts`

- Source: `restored-src/src/cli/transports/SerialBatchEventUploader.ts`
- Lines: 275
- Role: Inference: exports `RetryableError`, `SerialBatchEventUploader` for cli/transports.
- Public surface: line 26 `RetryableError`; line 64 `SerialBatchEventUploader`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | export class | `RetryableError` |
| 35 | 0 | type | `SerialBatchEventUploaderConfig` |
| 47 | 1 | object function property | `send` |
| 64 | 0 | export class | `SerialBatchEventUploader` |
| 75 | 1 | method/function body | `constructor` |
| 84 | 1 | get accessor | `droppedBatchCount` |
| 92 | 1 | get accessor | `pendingCount` |
| 101 | 1 | method/function body | `enqueue` |
| 125 | 1 | method/function body | `flush` |
| 139 | 1 | method/function body | `close` |
| 156 | 1 | method/function body | `drain` |
| 213 | 1 | method/function body | `takeBatch` |

### `cli/transports/SSETransport.ts`

- Source: `restored-src/src/cli/transports/SSETransport.ts`
- Lines: 711
- Role: Inference: exports `parseSSEFrames`, `StreamClientEvent`, `SSETransport` for cli/transports.
- Public surface: line 58 `parseSSEFrames`; line 136 `StreamClientEvent`; line 162 `SSETransport`
- Internal dependencies: `relative` (8), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `RECONNECT_BASE_DELAY_MS` |
| 17 | 0 | constant | `RECONNECT_MAX_DELAY_MS` |
| 19 | 0 | constant | `RECONNECT_GIVE_UP_MS` |
| 21 | 0 | constant | `LIVENESS_TIMEOUT_MS` |
| 27 | 0 | constant | `PERMANENT_HTTP_CODES` |
| 30 | 0 | constant | `POST_MAX_RETRIES` |
| 31 | 0 | constant | `POST_BASE_DELAY_MS` |
| 46 | 0 | type | `SSEFrame` |
| 58 | 0 | export function | `parseSSEFrames` |
| 122 | 0 | type | `SSETransportState` |
| 136 | 0 | export type | `StreamClientEvent` |
| 162 | 0 | export class | `SSETransport` |

### `cli/transports/transportUtils.ts`

- Source: `restored-src/src/cli/transports/transportUtils.ts`
- Lines: 45
- Role: Inference: exports `getTransportForUrl` for cli/transports.
- Public surface: line 16 `getTransportForUrl`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `getTransportForUrl` |

### `cli/transports/WebSocketTransport.ts`

- Source: `restored-src/src/cli/transports/WebSocketTransport.ts`
- Lines: 800
- Role: Inference: exports `WebSocketTransportOptions`, `WebSocketTransport` for cli/transports.
- Public surface: line 48 `WebSocketTransportOptions`; line 74 `WebSocketTransport`
- Internal dependencies: `relative` (10), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `KEEP_ALIVE_FRAME` |
| 22 | 0 | constant | `DEFAULT_MAX_BUFFER_SIZE` |
| 23 | 0 | constant | `DEFAULT_BASE_RECONNECT_DELAY` |
| 24 | 0 | constant | `DEFAULT_MAX_RECONNECT_DELAY` |
| 26 | 0 | constant | `DEFAULT_RECONNECT_GIVE_UP_MS` |
| 27 | 0 | constant | `DEFAULT_PING_INTERVAL` |
| 28 | 0 | constant | `DEFAULT_KEEPALIVE_INTERVAL` |
| 36 | 0 | constant | `SLEEP_DETECTION_THRESHOLD_MS` |
| 48 | 0 | export type | `WebSocketTransportOptions` |
| 60 | 0 | type | `WebSocketTransportState` |
| 68 | 0 | type | `WebSocketLike` |
| 74 | 0 | export class | `WebSocketTransport` |

### `cli/transports/WorkerStateUploader.ts`

- Source: `restored-src/src/cli/transports/WorkerStateUploader.ts`
- Lines: 131
- Role: Inference: exports `WorkerStateUploader` for cli/transports.
- Public surface: line 29 `WorkerStateUploader`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | type | `WorkerStateUploaderConfig` |
| 20 | 1 | object function property | `send` |
| 29 | 0 | export class | `WorkerStateUploader` |
| 35 | 1 | method/function body | `constructor` |
| 43 | 1 | method/function body | `enqueue` |
| 49 | 1 | method/function body | `close` |
| 54 | 1 | method/function body | `drain` |
| 70 | 1 | method/function body | `sendWithRetry` |
| 88 | 1 | method/function body | `retryDelay` |
| 106 | 0 | function | `coalescePatches` |

### `cli/update.ts`

- Source: `restored-src/src/cli/update.ts`
- Lines: 422
- Role: Inference: exports `update` for cli.
- Public surface: line 30 `update`
- Internal dependencies: `utils` (12), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `InstallStatus` |
| 11 | 1 | type | `InstallMethod` |
| 30 | 0 | export async function | `update` |

### `context/fpsMetrics.tsx`

- Source: `restored-src/src/context/fpsMetrics.tsx`
- Lines: 29
- Role: Inference: React component or UI helper for context.
- Public surface: line 10 `FpsMetricsProvider`; line 27 `useFpsMetrics`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `FpsMetricsGetter` |
| 5 | 0 | constant | `FpsMetricsContext` |
| 6 | 0 | type | `Props` |
| 10 | 0 | export function | `FpsMetricsProvider` |
| 27 | 0 | export function | `useFpsMetrics` |

### `context/mailbox.tsx`

- Source: `restored-src/src/context/mailbox.tsx`
- Lines: 37
- Role: Inference: React component or UI helper for context.
- Public surface: line 8 `MailboxProvider`; line 31 `useMailbox`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `MailboxContext` |
| 5 | 0 | type | `Props` |
| 8 | 0 | export function | `MailboxProvider` |
| 31 | 0 | export function | `useMailbox` |

### `context/modalContext.tsx`

- Source: `restored-src/src/context/modalContext.tsx`
- Lines: 57
- Role: Inference: Ink/React UI surface for context.
- Public surface: line 27 `ModalContext`; line 28 `useIsInsideModal`; line 38 `useModalOrTerminalSize`; line 55 `useModalScrollRef`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | type | `ModalCtx` |
| 27 | 0 | export constant | `ModalContext` |
| 28 | 0 | export function | `useIsInsideModal` |
| 38 | 0 | export function | `useModalOrTerminalSize` |
| 55 | 0 | export function | `useModalScrollRef` |

### `context/notifications.tsx`

- Source: `restored-src/src/context/notifications.tsx`
- Lines: 239
- Role: Inference: React component or UI helper for context.
- Public surface: line 33 `Notification`; line 38 `useNotifications`; line 236 `getNext`
- Internal dependencies: `relative` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Priority` |
| 6 | 0 | type | `BaseNotification` |
| 24 | 0 | type | `TextNotification` |
| 28 | 0 | type | `JSXNotification` |
| 31 | 0 | type | `AddNotificationFn` |
| 32 | 0 | type | `RemoveNotificationFn` |
| 33 | 0 | export type | `Notification` |
| 34 | 0 | constant | `DEFAULT_TIMEOUT_MS` |
| 37 | 0 | constant | `currentTimeoutId` |
| 38 | 0 | export function | `useNotifications` |
| 230 | 0 | constant | `PRIORITIES` |
| 236 | 0 | export function | `getNext` |

### `context/overlayContext.tsx`

- Source: `restored-src/src/context/overlayContext.tsx`
- Lines: 150
- Role: Inference: Ink/React UI surface for context.
- Public surface: line 38 `useRegisterOverlay`; line 122 `useIsOverlayActive`; line 140 `useIsModalOverlayActive`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `NON_MODAL_OVERLAYS` |
| 38 | 0 | export function | `useRegisterOverlay` |
| 119 | 0 | function | `_temp` |
| 122 | 0 | export function | `useIsOverlayActive` |
| 137 | 0 | function | `_temp2` |
| 140 | 0 | export function | `useIsModalOverlayActive` |
| 143 | 0 | function | `_temp3` |

### `context/promptOverlayContext.tsx`

- Source: `restored-src/src/context/promptOverlayContext.tsx`
- Lines: 124
- Role: Inference: Ink/React UI surface for context.
- Public surface: line 24 `PromptOverlayData`; line 34 `PromptOverlayProvider`; line 61 `usePromptOverlay`; line 64 `usePromptOverlayDialog`; line 72 `useSetPromptOverlay`; line 101 `useSetPromptOverlayDialog`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export type | `PromptOverlayData` |
| 29 | 0 | type | `Setter` |
| 30 | 0 | constant | `DataContext` |
| 31 | 0 | constant | `SetContext` |
| 32 | 0 | constant | `DialogContext` |
| 33 | 0 | constant | `SetDialogContext` |
| 34 | 0 | export function | `PromptOverlayProvider` |
| 61 | 0 | export function | `usePromptOverlay` |
| 64 | 0 | export function | `usePromptOverlayDialog` |
| 72 | 0 | export function | `useSetPromptOverlay` |
| 101 | 0 | export function | `useSetPromptOverlayDialog` |

### `context/QueuedMessageContext.tsx`

- Source: `restored-src/src/context/QueuedMessageContext.tsx`
- Lines: 62
- Role: Inference: Ink/React UI surface for context.
- Public surface: line 11 `useQueuedMessage`; line 20 `QueuedMessageProvider`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `QueuedMessageContextValue` |
| 10 | 0 | constant | `QueuedMessageContext` |
| 11 | 0 | export function | `useQueuedMessage` |
| 14 | 0 | constant | `PADDING_X` |
| 15 | 0 | type | `Props` |
| 20 | 0 | export function | `QueuedMessageProvider` |

### `context/stats.tsx`

- Source: `restored-src/src/context/stats.tsx`
- Lines: 219
- Role: Inference: React component or UI helper for context.
- Public surface: line 4 `StatsStore`; line 28 `createStatsStore`; line 99 `StatsContext`; line 104 `StatsProvider`; line 157 `useStats`; line 164 `useCounter`; line 178 `useGauge`; line 192 `useTimer`; line 206 `useSet`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `StatsStore` |
| 11 | 0 | function | `percentile` |
| 21 | 0 | type | `Histogram` |
| 28 | 0 | export function | `createStatsStore` |
| 99 | 0 | export constant | `StatsContext` |
| 100 | 0 | type | `Props` |
| 104 | 0 | export function | `StatsProvider` |
| 157 | 0 | export function | `useStats` |
| 164 | 0 | export function | `useCounter` |
| 178 | 0 | export function | `useGauge` |
| 192 | 0 | export function | `useTimer` |
| 206 | 0 | export function | `useSet` |

### `context/voice.tsx`

- Source: `restored-src/src/context/voice.tsx`
- Lines: 87
- Role: Inference: React component or UI helper for context.
- Public surface: line 4 `VoiceState`; line 23 `VoiceProvider`; line 55 `useVoiceState`; line 76 `useSetVoiceState`; line 85 `useGetVoiceState`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `VoiceState` |
| 11 | 0 | constant | `DEFAULT_STATE` |
| 18 | 0 | type | `VoiceStore` |
| 19 | 0 | constant | `VoiceContext` |
| 20 | 0 | type | `Props` |
| 23 | 0 | export function | `VoiceProvider` |
| 40 | 0 | function | `_temp` |
| 43 | 0 | function | `useVoiceStore` |
| 55 | 0 | export function | `useVoiceState` |
| 76 | 0 | export function | `useSetVoiceState` |
| 85 | 0 | export function | `useGetVoiceState` |

### `entrypoints/agentSdkTypes.ts`

- Source: `restored-src/src/entrypoints/agentSdkTypes.ts`
- Lines: 443
- Role: Inference: CLI or SDK entrypoint support for agentSdkTypes.ts.
- Public surface: line 19 `SDKControlRequest`; line 19 `SDKControlResponse`; line 29 `Settings`; line 64 `ForkSessionOptions`; line 64 `ForkSessionResult`; line 64 `GetSessionInfoOptions`; line 64 `ListSessionsOptions`; line 64 `SDKSessionInfo`; line 64 `SessionMutationOptions`; line 73 `tool`; line 103 `createSdkMcpServer`; line 109 `AbortError`; plus 22 more
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 73 | 0 | export function | `tool` |
| 103 | 0 | export function | `createSdkMcpServer` |
| 109 | 0 | export class | `AbortError` |
| 112 | 0 | export function | `query` |
| 116 | 0 | export function | `query` |
| 283 | 0 | export type | `CronTask` |
| 298 | 0 | export type | `CronJitterConfig` |
| 311 | 0 | export type | `ScheduledTaskEvent` |
| 319 | 0 | export type | `ScheduledTasksHandle` |
| 371 | 0 | export type | `InboundPrompt` |
| 380 | 0 | export type | `ConnectRemoteControlOptions` |
| 398 | 0 | export type | `RemoteControlHandle` |

### `entrypoints/cli.tsx`

- Source: `restored-src/src/entrypoints/cli.tsx`
- Lines: 302
- Role: Inference: CLI or SDK entrypoint support for cli.tsx.
- Public surface: No direct exported surface detected.
- Internal dependencies: `relative` (24)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | async function | `main` |

### `entrypoints/init.ts`

- Source: `restored-src/src/entrypoints/init.ts`
- Lines: 340
- Role: Inference: CLI or SDK entrypoint support for init.ts.
- Public surface: line 57 `init`; line 247 `initializeTelemetryAfterTrust`
- Internal dependencies: `relative` (31), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 55 | 0 | constant | `telemetryInitialized` |
| 57 | 0 | export async function constant | `init` |
| 195 | 2 | method/function body | `registerCleanup` |
| 247 | 0 | export function | `initializeTelemetryAfterTrust` |
| 288 | 0 | async function | `doInitializeTelemetry` |
| 305 | 0 | async function | `setMeterState` |
| 314 | 2 | function constant | `createAttributedCounter` |

### `entrypoints/mcp.ts`

- Source: `restored-src/src/entrypoints/mcp.ts`
- Lines: 196
- Role: Inference: CLI or SDK entrypoint support for mcp.ts.
- Public surface: line 35 `startMCPServer`
- Internal dependencies: `relative` (14), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `CallToolResult` |
| 7 | 1 | type | `ListToolsResult` |
| 8 | 1 | type | `Tool` |
| 16 | 1 | type | `ToolUseContext` |
| 30 | 0 | type | `ToolInput` |
| 31 | 0 | type | `ToolOutput` |
| 33 | 0 | constant | `MCP_COMMANDS` |
| 35 | 0 | export async function | `startMCPServer` |
| 126 | 3 | object function property | `getAppState` |
| 127 | 3 | object function property | `setAppState` |
| 130 | 3 | object function property | `setInProgressToolUseIDs` |
| 190 | 1 | async function | `runServer` |

### `entrypoints/sandboxTypes.ts`

- Source: `restored-src/src/entrypoints/sandboxTypes.ts`
- Lines: 156
- Role: Inference: CLI or SDK entrypoint support for sandboxTypes.ts.
- Public surface: line 14 `SandboxNetworkConfigSchema`; line 47 `SandboxFilesystemConfigSchema`; line 91 `SandboxSettingsSchema`; line 147 `SandboxSettings`; line 148 `SandboxNetworkConfig`; line 151 `SandboxFilesystemConfig`; line 154 `SandboxIgnoreViolations`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export constant | `SandboxNetworkConfigSchema` |
| 47 | 0 | export constant | `SandboxFilesystemConfigSchema` |
| 91 | 0 | export constant | `SandboxSettingsSchema` |
| 147 | 0 | export type | `SandboxSettings` |
| 148 | 0 | export type | `SandboxNetworkConfig` |
| 151 | 0 | export type | `SandboxFilesystemConfig` |
| 154 | 0 | export type | `SandboxIgnoreViolations` |

### `entrypoints/sdk/controlSchemas.ts`

- Source: `restored-src/src/entrypoints/sdk/controlSchemas.ts`
- Lines: 663
- Role: Inference: CLI or SDK entrypoint support for controlSchemas.ts.
- Public surface: line 37 `JSONRPCMessagePlaceholder`; line 43 `SDKHookCallbackMatcherSchema`; line 57 `SDKControlInitializeRequestSchema`; line 77 `SDKControlInitializeResponseSchema`; line 97 `SDKControlInterruptRequestSchema`; line 106 `SDKControlPermissionRequestSchema`; line 124 `SDKControlSetPermissionModeRequestSchema`; line 137 `SDKControlSetModelRequestSchema`; line 146 `SDKControlSetMaxThinkingTokensRequestSchema`; line 157 `SDKControlMcpStatusRequestSchema`; line 165 `SDKControlMcpStatusResponseSchema`; line 175 `SDKControlGetContextUsageRequestSchema`; plus 30 more
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 37 | 0 | export constant | `JSONRPCMessagePlaceholder` |
| 43 | 0 | export constant | `SDKHookCallbackMatcherSchema` |
| 57 | 0 | export constant | `SDKControlInitializeRequestSchema` |
| 77 | 0 | export constant | `SDKControlInitializeResponseSchema` |
| 97 | 0 | export constant | `SDKControlInterruptRequestSchema` |
| 106 | 0 | export constant | `SDKControlPermissionRequestSchema` |
| 124 | 0 | export constant | `SDKControlSetPermissionModeRequestSchema` |
| 137 | 0 | export constant | `SDKControlSetModelRequestSchema` |
| 146 | 0 | export constant | `SDKControlSetMaxThinkingTokensRequestSchema` |
| 157 | 0 | export constant | `SDKControlMcpStatusRequestSchema` |
| 165 | 0 | export constant | `SDKControlMcpStatusResponseSchema` |
| 175 | 0 | export constant | `SDKControlGetContextUsageRequestSchema` |

### `entrypoints/sdk/coreSchemas.ts`

- Source: `restored-src/src/entrypoints/sdk/coreSchemas.ts`
- Lines: 1889
- Role: Inference: CLI or SDK entrypoint support for coreSchemas.ts.
- Public surface: line 17 `ModelUsageSchema`; line 34 `OutputFormatTypeSchema`; line 36 `BaseOutputFormatSchema`; line 42 `JsonSchemaOutputFormatSchema`; line 49 `OutputFormatSchema`; line 57 `ApiKeySourceSchema`; line 61 `ConfigScopeSchema`; line 65 `SdkBetaSchema`; line 69 `ThinkingAdaptiveSchema`; line 77 `ThinkingEnabledSchema`; line 86 `ThinkingDisabledSchema`; line 94 `ThinkingConfigSchema`; plus 123 more
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export constant | `ModelUsageSchema` |
| 34 | 0 | export constant | `OutputFormatTypeSchema` |
| 36 | 0 | export constant | `BaseOutputFormatSchema` |
| 42 | 0 | export constant | `JsonSchemaOutputFormatSchema` |
| 49 | 0 | export constant | `OutputFormatSchema` |
| 57 | 0 | export constant | `ApiKeySourceSchema` |
| 61 | 0 | export constant | `ConfigScopeSchema` |
| 65 | 0 | export constant | `SdkBetaSchema` |
| 69 | 0 | export constant | `ThinkingAdaptiveSchema` |
| 77 | 0 | export constant | `ThinkingEnabledSchema` |
| 86 | 0 | export constant | `ThinkingDisabledSchema` |
| 94 | 0 | export constant | `ThinkingConfigSchema` |

### `entrypoints/sdk/coreTypes.ts`

- Source: `restored-src/src/entrypoints/sdk/coreTypes.ts`
- Lines: 62
- Role: Inference: CLI or SDK entrypoint support for coreTypes.ts.
- Public surface: line 12 `SandboxFilesystemConfig`; line 12 `SandboxIgnoreViolations`; line 12 `SandboxNetworkConfig`; line 12 `SandboxSettings`; line 22 `NonNullableUsage`; line 25 `HOOK_EVENTS`; line 55 `EXIT_REASONS`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | type re-export | `NonNullableUsage` |
| 25 | 0 | export constant | `HOOK_EVENTS` |
| 55 | 0 | export constant | `EXIT_REASONS` |

### `remote/remotePermissionBridge.ts`

- Source: `restored-src/src/remote/remotePermissionBridge.ts`
- Lines: 78
- Role: Inference: tool implementation, tool UI, or tool registry support for remote.
- Public surface: line 12 `createSyntheticAssistantMessage`; line 53 `createToolStub`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `createSyntheticAssistantMessage` |
| 53 | 0 | export function | `createToolStub` |
| 57 | 2 | object function property | `isEnabled` |
| 58 | 2 | object function property | `userFacingName` |
| 59 | 2 | object function property | `renderToolUseMessage` |
| 71 | 2 | object function property | `call` |
| 72 | 2 | object function property | `description` |
| 73 | 2 | object function property | `prompt` |
| 74 | 2 | object function property | `isReadOnly` |
| 76 | 2 | object function property | `needsPermissions` |

### `remote/RemoteSessionManager.ts`

- Source: `restored-src/src/remote/RemoteSessionManager.ts`
- Lines: 343
- Role: Inference: remote bridge or remote session support for remote.
- Public surface: line 40 `RemotePermissionResponse`; line 50 `RemoteSessionConfig`; line 64 `RemoteSessionCallbacks`; line 95 `RemoteSessionManager`; line 329 `createRemoteSessionConfig`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 1 | type | `RemoteMessageContent` |
| 16 | 1 | type | `SessionsWebSocketCallbacks` |
| 22 | 0 | function | `isSDKMessage` |
| 40 | 0 | export type | `RemotePermissionResponse` |
| 50 | 0 | export type | `RemoteSessionConfig` |
| 52 | 1 | object function property | `getAccessToken` |
| 64 | 0 | export type | `RemoteSessionCallbacks` |
| 66 | 1 | object function property | `onMessage` |
| 95 | 0 | export class | `RemoteSessionManager` |
| 108 | 1 | method/function body | `connect` |
| 189 | 1 | method/function body | `handleControlRequest` |
| 329 | 0 | export function | `createRemoteSessionConfig` |

### `remote/sdkMessageAdapter.ts`

- Source: `restored-src/src/remote/sdkMessageAdapter.ts`
- Lines: 302
- Role: Inference: remote bridge or remote session support for remote.
- Public surface: line 145 `ConvertedMessage`; line 168 `convertSDKMessage`; line 283 `isSessionEndMessage`; line 290 `isSuccessResult`; line 297 `getResultText`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | function | `convertAssistantMessage` |
| 45 | 0 | function | `convertStreamEvent` |
| 55 | 0 | function | `convertResultMessage` |
| 74 | 0 | function | `convertInitMessage` |
| 88 | 0 | function | `convertStatusMessage` |
| 111 | 0 | function | `convertToolProgressMessage` |
| 145 | 0 | export type | `ConvertedMessage` |
| 150 | 0 | type | `ConvertOptions` |
| 168 | 0 | export function | `convertSDKMessage` |
| 283 | 0 | export function | `isSessionEndMessage` |
| 290 | 0 | export function | `isSuccessResult` |
| 297 | 0 | export function | `getResultText` |

### `remote/SessionsWebSocket.ts`

- Source: `restored-src/src/remote/SessionsWebSocket.ts`
- Lines: 404
- Role: Inference: remote bridge or remote session support for remote.
- Public surface: line 57 `SessionsWebSocketCallbacks`; line 82 `SessionsWebSocket`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `RECONNECT_DELAY_MS` |
| 18 | 0 | constant | `MAX_RECONNECT_ATTEMPTS` |
| 19 | 0 | constant | `PING_INTERVAL_MS` |
| 26 | 0 | constant | `MAX_SESSION_NOT_FOUND_RETRIES` |
| 34 | 0 | constant | `PERMANENT_CLOSE_CODES` |
| 38 | 0 | type | `WebSocketState` |
| 40 | 0 | type | `SessionsMessage` |
| 46 | 0 | function | `isSessionsMessage` |
| 57 | 0 | export type | `SessionsWebSocketCallbacks` |
| 68 | 0 | type | `WebSocketLike` |
| 69 | 1 | interface/type method signature | `close` |
| 82 | 0 | export class | `SessionsWebSocket` |

### `server/createDirectConnectSession.ts`

- Source: `restored-src/src/server/createDirectConnectSession.ts`
- Lines: 88
- Role: Inference: exports `DirectConnectError`, `createDirectConnectSession` for server.
- Public surface: line 11 `DirectConnectError`; line 26 `createDirectConnectSession`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export class | `DirectConnectError` |
| 12 | 1 | method/function body | `constructor` |
| 26 | 0 | export async function | `createDirectConnectSession` |

### `server/directConnectManager.ts`

- Source: `restored-src/src/server/directConnectManager.ts`
- Lines: 213
- Role: Inference: exports `DirectConnectConfig`, `DirectConnectCallbacks`, `DirectConnectSessionManager` for server.
- Public surface: line 13 `DirectConnectConfig`; line 20 `DirectConnectCallbacks`; line 40 `DirectConnectSessionManager`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `DirectConnectConfig` |
| 20 | 0 | export type | `DirectConnectCallbacks` |
| 21 | 1 | object function property | `onMessage` |
| 31 | 0 | function | `isStdoutMessage` |
| 40 | 0 | export class | `DirectConnectSessionManager` |
| 45 | 1 | method/function body | `constructor` |
| 50 | 1 | method/function body | `connect` |
| 125 | 1 | method/function body | `sendMessage` |
| 172 | 1 | method/function body | `sendInterrupt` |
| 188 | 1 | method/function body | `sendErrorResponse` |
| 203 | 1 | method/function body | `disconnect` |
| 210 | 1 | method/function body | `isConnected` |

### `server/types.ts`

- Source: `restored-src/src/server/types.ts`
- Lines: 57
- Role: Inference: exports `connectResponseSchema`, `ServerConfig`, `SessionState`, `SessionInfo` for server.
- Public surface: line 5 `connectResponseSchema`; line 13 `ServerConfig`; line 26 `SessionState`; line 33 `SessionInfo`; line 46 `SessionIndexEntry`; line 57 `SessionIndex`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export constant | `connectResponseSchema` |
| 13 | 0 | export type | `ServerConfig` |
| 26 | 0 | export type | `SessionState` |
| 33 | 0 | export type | `SessionInfo` |
| 46 | 0 | export type | `SessionIndexEntry` |
| 57 | 0 | export type | `SessionIndex` |

### `state/AppState.tsx`

- Source: `restored-src/src/state/AppState.tsx`
- Lines: 199
- Role: Inference: React component or UI helper for state.
- Public surface: line 26 `AppState`; line 26 `AppStateStore`; line 26 `CompletionBoundary`; line 26 `getDefaultAppState`; line 26 `IDLE_SPECULATION_STATE`; line 26 `SpeculationResult`; line 26 `SpeculationState`; line 27 `AppStoreContext`; line 37 `AppStateProvider`; line 142 `useAppState`; line 170 `useSetAppState`; line 177 `useAppStateStore`; plus 1 more
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | re-export | `AppState` |
| 27 | 0 | export constant | `AppStoreContext` |
| 28 | 0 | type | `Props` |
| 36 | 0 | constant | `HasAppStateContext` |
| 37 | 0 | export function | `AppStateProvider` |
| 111 | 0 | function | `_temp` |
| 117 | 0 | function | `useAppStore` |
| 142 | 0 | export function | `useAppState` |
| 170 | 0 | export function | `useSetAppState` |
| 177 | 0 | export function | `useAppStateStore` |
| 180 | 0 | function constant | `NOOP_SUBSCRIBE` |
| 186 | 0 | export function | `useAppStateMaybeOutsideOfProvider` |

### `state/AppStateStore.ts`

- Source: `restored-src/src/state/AppStateStore.ts`
- Lines: 569
- Role: Inference: tool implementation, tool UI, or tool registry support for state.
- Public surface: line 41 `CompletionBoundary`; line 52 `SpeculationResult`; line 58 `SpeculationState`; line 79 `IDLE_SPECULATION_STATE`; line 81 `FooterItem`; line 89 `AppState`; line 454 `AppStateStore`; line 456 `getDefaultAppState`
- Internal dependencies: `relative` (28), `context` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `Tool` |
| 15 | 1 | type | `ToolPermissionContext` |
| 26 | 1 | type | `AttributionState` |
| 41 | 0 | export type | `CompletionBoundary` |
| 52 | 0 | export type | `SpeculationResult` |
| 58 | 0 | export type | `SpeculationState` |
| 63 | 1 | object function property | `abort` |
| 79 | 0 | export constant | `IDLE_SPECULATION_STATE` |
| 81 | 0 | export type | `FooterItem` |
| 89 | 0 | export type | `AppState` |
| 454 | 0 | export type | `AppStateStore` |
| 456 | 0 | export function | `getDefaultAppState` |

### `state/onChangeAppState.ts`

- Source: `restored-src/src/state/onChangeAppState.ts`
- Lines: 171
- Role: Inference: exports `externalMetadataToAppState`, `onChangeAppState` for state.
- Public surface: line 24 `externalMetadataToAppState`; line 43 `onChangeAppState`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 1 | type | `SessionExternalMetadata` |
| 24 | 0 | export function | `externalMetadataToAppState` |
| 43 | 0 | export function | `onChangeAppState` |

### `state/selectors.ts`

- Source: `restored-src/src/state/selectors.ts`
- Lines: 76
- Role: Inference: exports `getViewedTeammateTask`, `ActiveAgentForInput`, `getActiveAgentForInput` for state.
- Public surface: line 18 `getViewedTeammateTask`; line 46 `ActiveAgentForInput`; line 59 `getActiveAgentForInput`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `getViewedTeammateTask` |
| 46 | 0 | export type | `ActiveAgentForInput` |
| 59 | 0 | export function | `getActiveAgentForInput` |

### `state/store.ts`

- Source: `restored-src/src/state/store.ts`
- Lines: 34
- Role: Inference: exports `Store`, `createStore` for state.
- Public surface: line 4 `Store`; line 10 `createStore`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | type | `Listener` |
| 2 | 0 | type | `OnChange` |
| 4 | 0 | export type | `Store` |
| 5 | 1 | object function property | `getState` |
| 6 | 1 | object function property | `setState` |
| 7 | 1 | object function property | `subscribe` |
| 10 | 0 | export function | `createStore` |
| 18 | 2 | object function property | `getState` |
| 20 | 2 | object function property | `setState` |
| 29 | 2 | object function property | `subscribe` |

### `state/teammateViewHelpers.ts`

- Source: `restored-src/src/state/teammateViewHelpers.ts`
- Lines: 141
- Role: Inference: exports `enterTeammateView`, `exitTeammateView`, `stopOrDismissAgent` for state.
- Public surface: line 46 `enterTeammateView`; line 88 `exitTeammateView`; line 116 `stopOrDismissAgent`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `PANEL_GRACE_MS` |
| 14 | 0 | function | `isLocalAgent` |
| 28 | 0 | function | `release` |
| 46 | 0 | export function | `enterTeammateView` |
| 88 | 0 | export function | `exitTeammateView` |
| 116 | 0 | export function | `stopOrDismissAgent` |

### `tasks/DreamTask/DreamTask.ts`

- Source: `restored-src/src/tasks/DreamTask/DreamTask.ts`
- Lines: 157
- Role: Inference: exports `DreamTurn`, `DreamPhase`, `DreamTaskState`, `isDreamTask` for tasks/DreamTask.
- Public surface: line 15 `DreamTurn`; line 23 `DreamPhase`; line 25 `DreamTaskState`; line 43 `isDreamTask`; line 52 `registerDreamTask`; line 76 `addDreamTurn`; line 106 `completeDreamTask`; line 122 `failDreamTask`; line 132 `DreamTask`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `MAX_TURNS` |
| 15 | 0 | export type | `DreamTurn` |
| 23 | 0 | export type | `DreamPhase` |
| 25 | 0 | export type | `DreamTaskState` |
| 43 | 0 | export function | `isDreamTask` |
| 52 | 0 | export function | `registerDreamTask` |
| 76 | 0 | export function | `addDreamTurn` |
| 106 | 0 | export function | `completeDreamTask` |
| 122 | 0 | export function | `failDreamTask` |
| 132 | 0 | export constant | `DreamTask` |
| 136 | 1 | method/function body | `kill` |

### `tasks/InProcessTeammateTask/InProcessTeammateTask.tsx`

- Source: `restored-src/src/tasks/InProcessTeammateTask/InProcessTeammateTask.tsx`
- Lines: 125
- Role: Inference: exports `InProcessTeammateTask`, `requestTeammateShutdown`, `appendTeammateMessage`, `injectUserMessageToTeammate` for tasks/InProcessTeammateTask.
- Public surface: line 24 `InProcessTeammateTask`; line 35 `requestTeammateShutdown`; line 51 `appendTeammateMessage`; line 68 `injectUserMessageToTeammate`; line 92 `findTeammateTaskByAgentId`; line 113 `getAllInProcessTeammateTasks`; line 123 `getRunningTeammatesSorted`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export constant | `InProcessTeammateTask` |
| 27 | 1 | method/function body | `kill` |
| 35 | 0 | export function | `requestTeammateShutdown` |
| 51 | 0 | export function | `appendTeammateMessage` |
| 68 | 0 | export function | `injectUserMessageToTeammate` |
| 92 | 0 | export function | `findTeammateTaskByAgentId` |
| 113 | 0 | export function | `getAllInProcessTeammateTasks` |
| 123 | 0 | export function | `getRunningTeammatesSorted` |

### `tasks/InProcessTeammateTask/types.ts`

- Source: `restored-src/src/tasks/InProcessTeammateTask/types.ts`
- Lines: 121
- Role: Inference: tool implementation, tool UI, or tool registry support for tasks/InProcessTeammateTask.
- Public surface: line 13 `TeammateIdentity`; line 22 `InProcessTeammateTaskState`; line 78 `isInProcessTeammateTask`; line 101 `TEAMMATE_MESSAGES_UI_CAP`; line 108 `appendCappedMessage`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `TeammateIdentity` |
| 22 | 0 | export type | `InProcessTeammateTaskState` |
| 78 | 0 | export function | `isInProcessTeammateTask` |
| 101 | 0 | export constant | `TEAMMATE_MESSAGES_UI_CAP` |
| 108 | 0 | export function | `appendCappedMessage` |

### `tasks/LocalAgentTask/LocalAgentTask.tsx`

- Source: `restored-src/src/tasks/LocalAgentTask/LocalAgentTask.tsx`
- Lines: 682
- Role: Inference: tool implementation, tool UI, or tool registry support for tasks/LocalAgentTask.
- Public surface: line 23 `ToolActivity`; line 33 `AgentProgress`; line 41 `ProgressTracker`; line 50 `createProgressTracker`; line 58 `getTokenCountFromTracker`; line 67 `ActivityDescriptionResolver`; line 68 `updateProgressFromMessage`; line 97 `getProgressUpdate`; line 110 `createActivityDescriptionResolver`; line 116 `LocalAgentTaskState`; line 149 `isLocalAgentTask`; line 159 `isPanelAgentTask`; plus 16 more
- Internal dependencies: `relative` (20)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export type | `ToolActivity` |
| 33 | 0 | export type | `AgentProgress` |
| 41 | 0 | export type | `ProgressTracker` |
| 50 | 0 | export function | `createProgressTracker` |
| 58 | 0 | export function | `getTokenCountFromTracker` |
| 67 | 0 | export type | `ActivityDescriptionResolver` |
| 68 | 0 | export function | `updateProgressFromMessage` |
| 97 | 0 | export function | `getProgressUpdate` |
| 110 | 0 | export function | `createActivityDescriptionResolver` |
| 116 | 0 | export type | `LocalAgentTaskState` |
| 149 | 0 | export function | `isLocalAgentTask` |
| 159 | 0 | export function | `isPanelAgentTask` |

### `tasks/LocalMainSessionTask.ts`

- Source: `restored-src/src/tasks/LocalMainSessionTask.ts`
- Lines: 479
- Role: Inference: tool implementation, tool UI, or tool registry support for tasks.
- Public surface: line 55 `LocalMainSessionTaskState`; line 94 `registerMainSessionTask`; line 168 `completeMainSessionTask`; line 270 `foregroundMainSessionTask`; line 307 `isMainSessionTask`; line 338 `startBackgroundSession`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 55 | 0 | export type | `LocalMainSessionTaskState` |
| 62 | 0 | constant | `DEFAULT_MAIN_SESSION_AGENT` |
| 73 | 0 | constant | `TASK_ID_ALPHABET` |
| 75 | 0 | function | `generateMainSessionTaskId` |
| 94 | 0 | export function | `registerMainSessionTask` |
| 168 | 0 | export function | `completeMainSessionTask` |
| 224 | 0 | function | `enqueueMainSessionNotification` |
| 270 | 0 | export function | `foregroundMainSessionTask` |
| 307 | 0 | export function | `isMainSessionTask` |
| 325 | 0 | constant | `MAX_RECENT_ACTIVITIES` |
| 327 | 0 | type | `ToolActivity` |
| 338 | 0 | export function | `startBackgroundSession` |

### `tasks/LocalShellTask/guards.ts`

- Source: `restored-src/src/tasks/LocalShellTask/guards.ts`
- Lines: 41
- Role: Inference: exports `BashTaskKind`, `LocalShellTaskState`, `isLocalShellTask` for tasks/LocalShellTask.
- Public surface: line 9 `BashTaskKind`; line 11 `LocalShellTaskState`; line 34 `isLocalShellTask`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `BashTaskKind` |
| 11 | 0 | export type | `LocalShellTaskState` |
| 34 | 0 | export function | `isLocalShellTask` |

### `tasks/LocalShellTask/killShellTasks.ts`

- Source: `restored-src/src/tasks/LocalShellTask/killShellTasks.ts`
- Lines: 76
- Role: Inference: exports `killTask`, `killShellTasksForAgent` for tasks/LocalShellTask.
- Public surface: line 16 `killTask`; line 53 `killShellTasksForAgent`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `SetAppStateFn` |
| 16 | 0 | export function | `killTask` |
| 53 | 0 | export function | `killShellTasksForAgent` |

### `tasks/LocalShellTask/LocalShellTask.tsx`

- Source: `restored-src/src/tasks/LocalShellTask/LocalShellTask.tsx`
- Lines: 522
- Role: Inference: exports `BACKGROUND_BASH_SUMMARY_PREFIX`, `looksLikePrompt`, `LocalShellTask`, `spawnShellTask` for tasks/LocalShellTask.
- Public surface: line 23 `BACKGROUND_BASH_SUMMARY_PREFIX`; line 39 `looksLikePrompt`; line 173 `LocalShellTask`; line 180 `spawnShellTask`; line 259 `registerForeground`; line 378 `hasForegroundTasks`; line 390 `backgroundAll`; line 420 `backgroundExistingForegroundTask`; line 481 `markTaskNotified`; line 491 `unregisterForeground`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export constant | `BACKGROUND_BASH_SUMMARY_PREFIX` |
| 24 | 0 | constant | `STALL_CHECK_INTERVAL_MS` |
| 25 | 0 | constant | `STALL_THRESHOLD_MS` |
| 39 | 0 | export function | `looksLikePrompt` |
| 173 | 0 | export constant | `LocalShellTask` |
| 180 | 0 | export async function | `spawnShellTask` |
| 259 | 0 | export function | `registerForeground` |
| 378 | 0 | export function | `hasForegroundTasks` |
| 390 | 0 | export function | `backgroundAll` |
| 420 | 0 | export function | `backgroundExistingForegroundTask` |
| 481 | 0 | export function | `markTaskNotified` |
| 491 | 0 | export function | `unregisterForeground` |

### `tasks/pillLabel.ts`

- Source: `restored-src/src/tasks/pillLabel.ts`
- Lines: 82
- Role: Inference: exports `getPillLabel`, `pillNeedsCta` for tasks.
- Public surface: line 10 `getPillLabel`; line 74 `pillNeedsCta`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `getPillLabel` |
| 74 | 0 | export function | `pillNeedsCta` |

### `tasks/RemoteAgentTask/RemoteAgentTask.tsx`

- Source: `restored-src/src/tasks/RemoteAgentTask/RemoteAgentTask.tsx`
- Lines: 855
- Role: Inference: tool implementation, tool UI, or tool registry support for tasks/RemoteAgentTask.
- Public surface: line 22 `RemoteAgentTaskState`; line 61 `RemoteTaskType`; line 65 `AutofixPrRemoteTaskMetadata`; line 70 `RemoteTaskMetadata`; line 77 `RemoteTaskCompletionChecker`; line 84 `registerCompletionChecker`; line 114 `RemoteAgentPreconditionResult`; line 124 `checkRemoteAgentEligibility`; line 146 `formatPreconditionError`; line 208 `extractPlanFromLog`; line 225 `enqueueUltraplanFailureNotification`; line 386 `registerRemoteAgentTask`; plus 3 more
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export type | `RemoteAgentTaskState` |
| 61 | 0 | export type | `RemoteTaskType` |
| 65 | 0 | export type | `AutofixPrRemoteTaskMetadata` |
| 70 | 0 | export type | `RemoteTaskMetadata` |
| 77 | 0 | export type | `RemoteTaskCompletionChecker` |
| 84 | 0 | export function | `registerCompletionChecker` |
| 114 | 0 | export type | `RemoteAgentPreconditionResult` |
| 124 | 0 | export async function | `checkRemoteAgentEligibility` |
| 146 | 0 | export function | `formatPreconditionError` |
| 208 | 0 | export function | `extractPlanFromLog` |
| 225 | 0 | export function | `enqueueUltraplanFailureNotification` |
| 386 | 0 | export function | `registerRemoteAgentTask` |

### `tasks/stopTask.ts`

- Source: `restored-src/src/tasks/stopTask.ts`
- Lines: 100
- Role: Inference: exports `StopTaskError`, `stopTask` for tasks.
- Public surface: line 10 `StopTaskError`; line 38 `stopTask`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export class | `StopTaskError` |
| 20 | 0 | type | `StopTaskContext` |
| 21 | 1 | object function property | `getAppState` |
| 22 | 1 | object function property | `setAppState` |
| 25 | 0 | type | `StopTaskResult` |
| 38 | 0 | export async function | `stopTask` |

### `tasks/types.ts`

- Source: `restored-src/src/tasks/types.ts`
- Lines: 46
- Role: Inference: exports `TaskState`, `BackgroundTaskState`, `isBackgroundTask` for tasks.
- Public surface: line 12 `TaskState`; line 22 `BackgroundTaskState`; line 37 `isBackgroundTask`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `TaskState` |
| 22 | 0 | export type | `BackgroundTaskState` |
| 37 | 0 | export function | `isBackgroundTask` |


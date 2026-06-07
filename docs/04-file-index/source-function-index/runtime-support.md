# Source Function Index: runtime-support

## Purpose
List top-level declarations and line numbers for files in the `runtime-support` group.

## Source Facts
- Files in this group: 92.
- Files with detected declarations: 92.
- Detected declarations: 780.

## Files

### `bridge/bridgeApi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | type | `BridgeApiDeps` |
| 48 | export function | `validateBridgeId` |
| 56 | export class | `BridgeFatalError` |
| 68 | export function | `createBridgeApiClient` |
| 454 | function | `handleErrorStatus` |
| 503 | export function | `isExpiredErrorType` |
| 516 | export function | `isSuppressible403` |
| 526 | function | `extractErrorTypeFromData` |

### `bridge/bridgeConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `getBridgeTokenOverride` |
| 27 | export function | `getBridgeBaseUrlOverride` |
| 38 | export function | `getBridgeAccessToken` |
| 46 | export function | `getBridgeBaseUrl` |

### `bridge/bridgeDebug.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | type | `BridgeFault` |
| 38 | export type | `BridgeDebugHandle` |
| 57 | export function | `registerBridgeDebugHandle` |
| 61 | export function | `clearBridgeDebugHandle` |
| 66 | export function | `getBridgeDebugHandle` |
| 70 | export function | `injectBridgeFault` |
| 84 | export function | `wrapApiForFaultInjection` |

### `bridge/bridgeEnabled.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | export function | `isBridgeEnabled` |
| 50 | export async function | `isBridgeEnabledBlocking` |
| 70 | export async function | `getBridgeDisabledReason` |
| 94 | function | `isClaudeAISubscriber` |
| 101 | function | `hasProfileScope` |
| 108 | function | `getOauthAccountInfo` |
| 126 | export function | `isEnvLessBridgeEnabled` |
| 141 | export function | `isCseShimEnabled` |
| 160 | export function | `checkBridgeMinVersion` |
| 185 | export function | `getCcrAutoConnectDefault` |
| 197 | export function | `isCcrMirrorEnabled` |

### `bridge/bridgeMain.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 59 | export type | `BackoffConfig` |
| 96 | async function | `isMultiSessionSpawnEnabled` |
| 107 | function | `pollSleepDetectionThresholdMs` |
| 119 | function | `spawnScriptArgs` |
| 127 | function | `safeSpawn` |
| 141 | export async function | `runBridgeLoop` |
| 1590 | export function | `isConnectionError` |
| 1604 | export function | `isServerError` |
| 1615 | function | `addJitter` |
| 1619 | function | `formatDelay` |
| 1627 | async function | `stopWorkWithRetry` |
| 1678 | function | `onSessionTimeout` |
| 1699 | export type | `ParsedArgs` |
| 1722 | function | `parseSpawnValue` |
| 1729 | function | `parseCapacityValue` |
| 1737 | export function | `parseArgs` |
| 1889 | async function | `printHelp` |
| 1956 | function | `deriveSessionTitle` |
| 1971 | async function | `fetchSessionTitle` |
| 1980 | export async function | `bridgeMain` |
| 2651 | function constant | `onSigint` |
| 2655 | function constant | `onSigterm` |
| 2778 | export class | `BridgeHeadlessPermanentError` |
| 2785 | export type | `HeadlessBridgeOpts` |
| 2810 | export async function | `runBridgeHeadless` |
| 2968 | function | `createHeadlessBridgeLogger` |

### `bridge/bridgeMessaging.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export function | `isSDKMessage` |
| 46 | export function | `isSDKControlResponse` |
| 59 | export function | `isSDKControlRequest` |
| 77 | export function | `isEligibleBridgeMessage` |
| 103 | export function | `extractTitleText` |
| 132 | export function | `handleIngressMessage` |
| 212 | export type | `ServerControlRequestHandlers` |
| 243 | export function | `handleServerControlRequest` |
| 399 | export function | `makeResultMessage` |
| 429 | export class | `BoundedUUIDSet` |

### `bridge/bridgePermissionCallbacks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 3 | type | `BridgePermissionResponse` |
| 10 | type | `BridgePermissionCallbacks` |
| 32 | function | `isBridgePermissionResponse` |

### `bridge/bridgePointer.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 40 | export constant | `BRIDGE_POINTER_TTL_MS` |
| 50 | export type | `BridgePointer` |
| 52 | export function | `getBridgePointerPath` |
| 62 | export async function | `writeBridgePointer` |
| 83 | export async function | `readBridgePointer` |
| 129 | export async function | `readBridgePointerAcrossWorktrees` |
| 190 | export async function | `clearBridgePointer` |
| 204 | function | `safeJsonParse` |

### `bridge/bridgeStatusUtil.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export type | `StatusState` |
| 18 | export constant | `TOOL_DISPLAY_EXPIRY_MS` |
| 21 | export constant | `SHIMMER_INTERVAL_MS` |
| 23 | export function | `timestamp` |
| 34 | export function | `abbreviateActivity` |
| 39 | export function | `buildBridgeConnectUrl` |
| 52 | export function | `buildBridgeSessionUrl` |
| 61 | export function | `computeGlimmerIndex` |
| 79 | export function | `computeShimmerSegments` |
| 114 | export type | `BridgeStatusInfo` |
| 124 | export function | `getBridgeStatus` |
| 144 | export function | `buildIdleFooterText` |
| 149 | export function | `buildActiveFooterText` |
| 154 | export constant | `FAILED_FOOTER_TEXT` |
| 161 | export function | `wrapWithOsc8Link` |

### `bridge/bridgeUI.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 37 | async function | `generateQr` |
| 42 | export function | `createBridgeLogger` |

### `bridge/capacityWake.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export type | `CapacitySignal` |
| 13 | export type | `CapacityWake` |
| 28 | export function | `createCapacityWake` |

### `bridge/codeSessionApi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `oauthHeaders` |
| 26 | export async function | `createCodeSession` |
| 86 | export type | `RemoteCredentials` |
| 93 | export async function | `fetchRemoteCredentials` |

### `bridge/createSession.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `GitSource` |
| 13 | type | `GitOutcome` |
| 20 | type | `SessionEvent` |
| 34 | export async function | `createBridgeSession` |
| 190 | export async function | `getBridgeSession` |
| 263 | export async function | `archiveBridgeSession` |
| 327 | export async function | `updateBridgeSessionTitle` |

### `bridge/debugUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export function | `redactSecrets` |
| 37 | export function | `debugTruncate` |
| 46 | export function | `debugBody` |
| 60 | export function | `describeAxiosError` |
| 88 | export function | `extractHttpStatus` |
| 106 | export function | `extractErrorDetail` |
| 128 | export function | `logBridgeSkip` |

### `bridge/envLessBridgeConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export type | `EnvLessBridgeConfig` |
| 44 | export constant | `DEFAULT_ENV_LESS_BRIDGE_CONFIG` |
| 130 | export async function | `getEnvLessBridgeConfig` |
| 147 | export async function | `checkEnvLessBridgeMinVersion` |
| 161 | export async function | `shouldShowAppUpgradeMessage` |

### `bridge/flushGate.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export class | `FlushGate` |

### `bridge/inboundAttachments.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | function | `debug` |
| 39 | export type | `InboundAttachment` |
| 42 | export function | `extractInboundAttachments` |
| 55 | function | `sanitizeFileName` |
| 60 | function | `uploadsDir` |
| 68 | async function | `resolveOne` |
| 123 | export async function | `resolveInboundAttachments` |
| 142 | export function | `prependPathRefs` |
| 167 | export async function | `resolveAndPrepend` |

### `bridge/inboundMessages.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export function | `extractInboundMessageFields` |
| 52 | export function | `normalizeImageBlocks` |
| 75 | function | `isMalformedBase64Image` |

### `bridge/initReplBridge.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 75 | export type | `InitBridgeOptions` |
| 110 | export async function | `initReplBridge` |
| 555 | function | `deriveTitle` |

### `bridge/jwtUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | function | `formatDuration` |
| 21 | export function | `decodeJwtPayload` |
| 38 | export function | `decodeJwtExpiry` |
| 72 | export function | `createTokenRefreshScheduler` |

### `bridge/pollConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 102 | export function | `getPollIntervalConfig` |

### `bridge/pollConfigDefaults.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 44 | export type | `PollIntervalConfig` |
| 55 | export constant | `DEFAULT_POLL_CONFIG` |

### `bridge/remoteBridgeCore.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 79 | type | `ConnectCause` |
| 81 | function | `oauthHeaders` |
| 89 | export type | `EnvLessBridgeParams` |
| 140 | export async function | `initEnvLessBridgeCore` |
| 892 | async function | `withRetry` |
| 931 | export async function | `fetchRemoteCredentials` |
| 950 | type | `ArchiveStatus` |
| 956 | type | `ArchiveTelemetryStatus` |
| 963 | async function | `archiveSession` |

### `bridge/replBridge.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 70 | export type | `ReplBridgeHandle` |
| 83 | export type | `BridgeState` |
| 91 | export type | `BridgeCoreParams` |
| 228 | export type | `BridgeCoreHandle` |
| 260 | export async function | `initBridgeCore` |

### `bridge/replBridgeHandle.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `setReplBridgeHandle` |
| 25 | export function | `getReplBridgeHandle` |
| 33 | export function | `getSelfBridgeCompatId` |

### `bridge/replBridgeTransport.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export type | `ReplBridgeTransport` |
| 78 | export function | `createV1ReplTransport` |
| 119 | export async function | `createV2ReplTransport` |

### `bridge/sessionIdCompat.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 21 | export function | `setCseShimGate` |
| 38 | export function | `toCompatSessionId` |
| 54 | export function | `toInfraSessionId` |

### `bridge/sessionRunner.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `safeFilenameId` |
| 33 | export type | `PermissionRequest` |
| 45 | type | `SessionSpawnerDeps` |
| 91 | function | `toolSummary` |
| 107 | function | `extractActivities` |
| 207 | function | `extractUserMessageText` |
| 237 | function | `inputPreview` |
| 248 | export function | `createSessionSpawner` |

### `bridge/trustedDevice.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | function | `isGateEnabled` |
| 45 | function constant | `readStoredToken` |
| 54 | export function | `getTrustedDeviceToken` |
| 61 | export function | `clearTrustedDeviceTokenCache` |
| 72 | export function | `clearTrustedDeviceToken` |
| 98 | export async function | `enrollTrustedDevice` |

### `bridge/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 2 | export constant | `DEFAULT_SESSION_TIMEOUT_MS` |
| 5 | export constant | `BRIDGE_LOGIN_INSTRUCTION` |
| 9 | export constant | `BRIDGE_LOGIN_ERROR` |
| 14 | export constant | `REMOTE_CONTROL_DISCONNECTED_MSG` |
| 18 | export type | `WorkData` |
| 23 | export type | `WorkResponse` |
| 33 | export type | `WorkSecret` |
| 53 | export type | `SessionDoneStatus` |
| 55 | export type | `SessionActivityType` |
| 57 | export type | `SessionActivity` |
| 69 | export type | `SpawnMode` |
| 79 | export type | `BridgeWorkerType` |
| 81 | export type | `BridgeConfig` |
| 124 | export type | `PermissionResponseEvent` |
| 133 | export type | `BridgeApiClient` |
| 178 | export type | `SessionHandle` |
| 192 | export type | `SessionSpawnOpts` |
| 209 | export type | `SessionSpawner` |
| 213 | export type | `BridgeLogger` |

### `bridge/workSecret.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `decodeWorkSecret` |
| 41 | export function | `buildSdkUrl` |
| 62 | export function | `sameSessionId` |
| 81 | export function | `buildCCRv2SdkUrl` |
| 97 | export async function | `registerWorker` |

### `cli/exit.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | export function | `cliError` |
| 27 | export function | `cliOk` |

### `cli/handlers/agents.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | function | `formatAgent` |
| 32 | export async function | `agentsHandler` |

### `cli/handlers/auth.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 50 | export async function | `installOAuthTokens` |
| 112 | export async function | `authLogin` |
| 232 | export async function | `authStatus` |
| 321 | export async function | `authLogout` |

### `cli/handlers/autoMode.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | function | `writeRules` |
| 24 | export function | `autoModeDefaultsHandler` |
| 35 | export function | `autoModeConfigHandler` |
| 73 | export async function | `autoModeCritiqueHandler` |
| 151 | function | `formatRulesForCritique` |

### `cli/handlers/mcp.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | async function | `checkMcpServerHealth` |
| 42 | export async function | `mcpServeHandler` |
| 74 | export async function | `mcpRemoveHandler` |
| 144 | export async function | `mcpListHandler` |
| 193 | export async function | `mcpGetHandler` |
| 286 | export async function | `mcpAddJsonHandler` |
| 317 | export async function | `mcpAddFromDesktopHandler` |
| 352 | export async function | `mcpResetChoicesHandler` |

### `cli/handlers/plugins.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 68 | export function | `handleMarketplaceError` |
| 73 | function | `printValidationResult` |
| 101 | export async function | `pluginValidateHandler` |
| 157 | export async function | `pluginListHandler` |
| 447 | export async function | `marketplaceAddHandler` |
| 527 | export async function | `marketplaceListHandler` |
| 595 | export async function | `marketplaceRemoveHandler` |
| 616 | export async function | `marketplaceUpdateHandler` |
| 668 | export async function | `pluginInstallHandler` |
| 704 | export async function | `pluginUninstallHandler` |
| 740 | export async function | `pluginEnableHandler` |
| 782 | export async function | `pluginDisableHandler` |
| 846 | export async function | `pluginUpdateHandler` |

### `cli/handlers/util.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export async function | `setupTokenHandler` |
| 56 | function | `DoctorWithPlugins` |
| 72 | export async function | `doctorHandler` |
| 90 | export async function | `installHandler` |

### `cli/ndjsonSafeStringify.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | function | `escapeJsLineTerminators` |
| 30 | export function | `ndjsonSafeStringify` |

### `cli/print.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 398 | function | `trackReceivedMessageUuid` |
| 417 | type | `PromptValue` |
| 419 | function | `toBlocks` |
| 428 | export function | `joinPromptValues` |
| 443 | export function | `canBatchWith` |
| 455 | export async function | `runHeadless` |
| 976 | function | `runHeadlessStreaming` |
| 4149 | export function | `createCanUseToolWithPermissionPrompt` |
| 4267 | export function | `getCanUseToolFn` |
| 4336 | async function | `handleInitializeRequest` |
| 4520 | async function | `handleRewindFiles` |
| 4568 | function | `handleSetPermissionMode` |
| 4662 | function | `handleChannelEnable` |
| 4786 | function | `reregisterChannelHandlerAfterReconnect` |
| 4841 | function | `emitLoadError` |
| 4875 | export function | `removeInterruptedMessage` |
| 4887 | type | `LoadInitialMessagesResult` |
| 4893 | async function | `loadInitialMessages` |
| 5199 | function | `getStructuredIO` |
| 5241 | export async function | `handleOrphanedPermissionResponse` |
| 5306 | export type | `DynamicMcpState` |
| 5316 | function | `toScopedConfig` |
| 5328 | export type | `SdkMcpState` |
| 5337 | export type | `McpSetServersResult` |
| 5353 | export async function | `handleMcpSetServers` |
| 5450 | export async function | `reconcileMcpServers` |

### `cli/remoteIO.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | export class | `RemoteIO` |

### `cli/structuredIO.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 62 | export constant | `SANDBOX_NETWORK_ACCESS_TOOL_NAME` |
| 64 | function | `serializeDecisionReason` |
| 93 | function | `buildRequiresActionDetails` |
| 119 | type | `PendingRequest` |
| 135 | export class | `StructuredIO` |
| 776 | function | `exitWithMessage` |
| 787 | async function | `executePermissionRequestHooksForSDK` |

### `cli/transports/ccrClient.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 45 | function | `alwaysValidStatus` |
| 49 | export type | `CCRInitFailReason` |
| 55 | export class | `CCRInitError` |
| 70 | type | `EventPayload` |
| 76 | type | `ClientEvent` |
| 86 | type | `CoalescedStreamEvent` |
| 104 | export type | `StreamAccumulatorState` |
| 116 | export function | `createStreamAccumulator` |
| 120 | function | `scopeKey` |
| 141 | export function | `accumulateStreamEvents` |
| 210 | export function | `clearStreamAccumulatorForMessage` |
| 225 | type | `RequestResult` |
| 227 | type | `WorkerEvent` |
| 233 | export type | `InternalEvent` |
| 243 | type | `ListInternalEventsResponse` |
| 248 | type | `WorkerStateResponse` |
| 262 | export class | `CCRClient` |

### `cli/transports/HybridTransport.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 54 | export class | `HybridTransport` |
| 269 | function | `convertWsUrlToPostUrl` |

### `cli/transports/SerialBatchEventUploader.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export class | `RetryableError` |
| 35 | type | `SerialBatchEventUploaderConfig` |
| 64 | export class | `SerialBatchEventUploader` |

### `cli/transports/SSETransport.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | function | `alwaysValidStatus` |
| 46 | type | `SSEFrame` |
| 58 | export function | `parseSSEFrames` |
| 122 | type | `SSETransportState` |
| 136 | export type | `StreamClientEvent` |
| 162 | export class | `SSETransport` |
| 704 | function | `convertSSEUrlToPostUrl` |

### `cli/transports/transportUtils.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `getTransportForUrl` |

### `cli/transports/WebSocketTransport.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 48 | export type | `WebSocketTransportOptions` |
| 60 | type | `WebSocketTransportState` |
| 68 | type | `WebSocketLike` |
| 74 | export class | `WebSocketTransport` |

### `cli/transports/WorkerStateUploader.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | type | `WorkerStateUploaderConfig` |
| 29 | export class | `WorkerStateUploader` |
| 106 | function | `coalescePatches` |

### `cli/update.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export async function | `update` |

### `context/fpsMetrics.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | type | `FpsMetricsGetter` |
| 6 | type | `Props` |
| 10 | export function | `FpsMetricsProvider` |
| 27 | export function | `useFpsMetrics` |

### `context/mailbox.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `Props` |
| 8 | export function | `MailboxProvider` |
| 31 | export function | `useMailbox` |

### `context/modalContext.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | type | `ModalCtx` |
| 27 | export constant | `ModalContext` |
| 28 | export function | `useIsInsideModal` |
| 38 | export function | `useModalOrTerminalSize` |
| 55 | export function | `useModalScrollRef` |

### `context/notifications.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | type | `Priority` |
| 6 | type | `BaseNotification` |
| 24 | type | `TextNotification` |
| 28 | type | `JSXNotification` |
| 31 | type | `AddNotificationFn` |
| 32 | type | `RemoveNotificationFn` |
| 33 | export type | `Notification` |
| 38 | export function | `useNotifications` |
| 236 | export function | `getNext` |

### `context/overlayContext.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | export function | `useRegisterOverlay` |
| 119 | function | `_temp` |
| 122 | export function | `useIsOverlayActive` |
| 137 | function | `_temp2` |
| 140 | export function | `useIsModalOverlayActive` |
| 143 | function | `_temp3` |

### `context/promptOverlayContext.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export type | `PromptOverlayData` |
| 29 | type | `Setter` |
| 34 | export function | `PromptOverlayProvider` |
| 61 | export function | `usePromptOverlay` |
| 64 | export function | `usePromptOverlayDialog` |
| 72 | export function | `useSetPromptOverlay` |
| 101 | export function | `useSetPromptOverlayDialog` |

### `context/QueuedMessageContext.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | type | `QueuedMessageContextValue` |
| 11 | export function | `useQueuedMessage` |
| 15 | type | `Props` |
| 20 | export function | `QueuedMessageProvider` |

### `context/stats.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `StatsStore` |
| 11 | function | `percentile` |
| 21 | type | `Histogram` |
| 28 | export function | `createStatsStore` |
| 99 | export constant | `StatsContext` |
| 100 | type | `Props` |
| 104 | export function | `StatsProvider` |
| 157 | export function | `useStats` |
| 164 | export function | `useCounter` |
| 178 | export function | `useGauge` |
| 192 | export function | `useTimer` |
| 206 | export function | `useSet` |

### `context/voice.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export type | `VoiceState` |
| 18 | type | `VoiceStore` |
| 20 | type | `Props` |
| 23 | export function | `VoiceProvider` |
| 40 | function | `_temp` |
| 43 | function | `useVoiceStore` |
| 55 | export function | `useVoiceState` |
| 76 | export function | `useSetVoiceState` |
| 85 | export function | `useGetVoiceState` |

### `entrypoints/agentSdkTypes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 73 | export function | `tool` |
| 90 | type | `CreateSdkMcpServerOptions` |
| 103 | export function | `createSdkMcpServer` |
| 109 | export class | `AbortError` |
| 112 | export function | `query` |
| 116 | export function | `query` |
| 120 | export function | `query` |
| 129 | export function | `unstable_v2_createSession` |
| 140 | export function | `unstable_v2_resumeSession` |
| 160 | export async function | `unstable_v2_prompt` |
| 178 | export async function | `getSessionMessages` |
| 204 | export async function | `listSessions` |
| 219 | export async function | `getSessionInfo` |
| 232 | export async function | `renameSession` |
| 246 | export async function | `tagSession` |
| 268 | export async function | `forkSession` |
| 283 | export type | `CronTask` |
| 298 | export type | `CronJitterConfig` |
| 311 | export type | `ScheduledTaskEvent` |
| 319 | export type | `ScheduledTasksHandle` |
| 350 | export function | `watchScheduledTasks` |
| 363 | export function | `buildMissedTaskNotification` |
| 371 | export type | `InboundPrompt` |
| 380 | export type | `ConnectRemoteControlOptions` |
| 398 | export type | `RemoteControlHandle` |
| 439 | export async function | `connectRemoteControl` |

### `entrypoints/cli.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 33 | async function | `main` |

### `entrypoints/init.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 57 | export async function constant | `init` |
| 247 | export function | `initializeTelemetryAfterTrust` |
| 288 | async function | `doInitializeTelemetry` |
| 305 | async function | `setMeterState` |

### `entrypoints/mcp.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | type | `ToolInput` |
| 31 | type | `ToolOutput` |
| 35 | export async function | `startMCPServer` |

### `entrypoints/sandboxTypes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export constant | `SandboxNetworkConfigSchema` |
| 47 | export constant | `SandboxFilesystemConfigSchema` |
| 91 | export constant | `SandboxSettingsSchema` |
| 147 | export type | `SandboxSettings` |
| 148 | export type | `SandboxNetworkConfig` |
| 151 | export type | `SandboxFilesystemConfig` |
| 154 | export type | `SandboxIgnoreViolations` |

### `entrypoints/sdk/controlSchemas.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 37 | export constant | `JSONRPCMessagePlaceholder` |
| 43 | export constant | `SDKHookCallbackMatcherSchema` |
| 57 | export constant | `SDKControlInitializeRequestSchema` |
| 77 | export constant | `SDKControlInitializeResponseSchema` |
| 97 | export constant | `SDKControlInterruptRequestSchema` |
| 106 | export constant | `SDKControlPermissionRequestSchema` |
| 124 | export constant | `SDKControlSetPermissionModeRequestSchema` |
| 137 | export constant | `SDKControlSetModelRequestSchema` |
| 146 | export constant | `SDKControlSetMaxThinkingTokensRequestSchema` |
| 157 | export constant | `SDKControlMcpStatusRequestSchema` |
| 165 | export constant | `SDKControlMcpStatusResponseSchema` |
| 175 | export constant | `SDKControlGetContextUsageRequestSchema` |
| 205 | export constant | `SDKControlGetContextUsageResponseSchema` |
| 308 | export constant | `SDKControlRewindFilesRequestSchema` |
| 318 | export constant | `SDKControlRewindFilesResponseSchema` |
| 330 | export constant | `SDKControlCancelAsyncMessageRequestSchema` |
| 341 | export constant | `SDKControlCancelAsyncMessageResponseSchema` |
| 351 | export constant | `SDKControlSeedReadStateRequestSchema` |
| 363 | export constant | `SDKHookCallbackRequestSchema` |
| 374 | export constant | `SDKControlMcpMessageRequestSchema` |
| 384 | export constant | `SDKControlMcpSetServersRequestSchema` |
| 393 | export constant | `SDKControlMcpSetServersResponseSchema` |
| 405 | export constant | `SDKControlReloadPluginsRequestSchema` |
| 415 | export constant | `SDKControlReloadPluginsResponseSchema` |
| 435 | export constant | `SDKControlMcpReconnectRequestSchema` |
| 444 | export constant | `SDKControlMcpToggleRequestSchema` |
| 455 | export constant | `SDKControlStopTaskRequestSchema` |
| 464 | export constant | `SDKControlApplyFlagSettingsRequestSchema` |
| 475 | export constant | `SDKControlGetSettingsRequestSchema` |
| 485 | export constant | `SDKControlGetSettingsResponseSchema` |
| 522 | export constant | `SDKControlElicitationRequestSchema` |
| 538 | export constant | `SDKControlElicitationResponseSchema` |
| 552 | export constant | `SDKControlRequestInnerSchema` |
| 578 | export constant | `SDKControlRequestSchema` |
| 586 | export constant | `ControlResponseSchema` |
| 594 | export constant | `ControlErrorResponseSchema` |
| 605 | export constant | `SDKControlResponseSchema` |
| 612 | export constant | `SDKControlCancelRequestSchema` |
| 621 | export constant | `SDKKeepAliveMessageSchema` |
| 629 | export constant | `SDKUpdateEnvironmentVariablesMessageSchema` |
| 642 | export constant | `StdoutMessageSchema` |
| 655 | export constant | `StdinMessageSchema` |

### `entrypoints/sdk/coreSchemas.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 17 | export constant | `ModelUsageSchema` |
| 34 | export constant | `OutputFormatTypeSchema` |
| 36 | export constant | `BaseOutputFormatSchema` |
| 42 | export constant | `JsonSchemaOutputFormatSchema` |
| 49 | export constant | `OutputFormatSchema` |
| 57 | export constant | `ApiKeySourceSchema` |
| 61 | export constant | `ConfigScopeSchema` |
| 65 | export constant | `SdkBetaSchema` |
| 69 | export constant | `ThinkingAdaptiveSchema` |
| 77 | export constant | `ThinkingEnabledSchema` |
| 86 | export constant | `ThinkingDisabledSchema` |
| 94 | export constant | `ThinkingConfigSchema` |
| 110 | export constant | `McpStdioServerConfigSchema` |
| 119 | export constant | `McpSSEServerConfigSchema` |
| 127 | export constant | `McpHttpServerConfigSchema` |
| 135 | export constant | `McpSdkServerConfigSchema` |
| 142 | export constant | `McpServerConfigForProcessTransportSchema` |
| 151 | export constant | `McpClaudeAIProxyServerConfigSchema` |
| 160 | export constant | `McpServerStatusConfigSchema` |
| 167 | export constant | `McpServerStatusSchema` |
| 222 | export constant | `McpSetServersResultSchema` |
| 242 | export constant | `PermissionUpdateDestinationSchema` |
| 252 | export constant | `PermissionBehaviorSchema` |
| 256 | export constant | `PermissionRuleValueSchema` |
| 263 | export constant | `PermissionUpdateSchema` |
| 301 | export constant | `PermissionDecisionClassificationSchema` |
| 315 | export constant | `PermissionResultSchema` |
| 337 | export constant | `PermissionModeSchema` |
| 355 | export constant | `HOOK_EVENTS` |
| 385 | export constant | `HookEventSchema` |
| 387 | export constant | `BaseHookInputSchema` |
| 414 | export constant | `PreToolUseHookInputSchema` |
| 425 | export constant | `PermissionRequestHookInputSchema` |
| 436 | export constant | `PostToolUseHookInputSchema` |
| 448 | export constant | `PostToolUseFailureHookInputSchema` |
| 461 | export constant | `PermissionDeniedHookInputSchema` |
| 473 | export constant | `NotificationHookInputSchema` |
| 484 | export constant | `UserPromptSubmitHookInputSchema` |
| 493 | export constant | `SessionStartHookInputSchema` |
| 504 | export constant | `SetupHookInputSchema` |
| 513 | export constant | `StopHookInputSchema` |
| 529 | export constant | `StopFailureHookInputSchema` |
| 540 | export constant | `SubagentStartHookInputSchema` |
| 550 | export constant | `SubagentStopHookInputSchema` |
| 569 | export constant | `PreCompactHookInputSchema` |
| 579 | export constant | `PostCompactHookInputSchema` |
| 591 | export constant | `TeammateIdleHookInputSchema` |
| 601 | export constant | `TaskCreatedHookInputSchema` |
| 614 | export constant | `TaskCompletedHookInputSchema` |
| 627 | export constant | `ElicitationHookInputSchema` |
| 645 | export constant | `ElicitationResultHookInputSchema` |
| 662 | export constant | `CONFIG_CHANGE_SOURCES` |
| 670 | export constant | `ConfigChangeHookInputSchema` |
| 680 | export constant | `INSTRUCTIONS_LOAD_REASONS` |
| 688 | export constant | `INSTRUCTIONS_MEMORY_TYPES` |
| 695 | export constant | `InstructionsLoadedHookInputSchema` |
| 709 | export constant | `WorktreeCreateHookInputSchema` |
| 718 | export constant | `WorktreeRemoveHookInputSchema` |
| 727 | export constant | `CwdChangedHookInputSchema` |
| 737 | export constant | `FileChangedHookInputSchema` |
| 747 | export constant | `EXIT_REASONS` |
| 756 | export constant | `ExitReasonSchema` |
| 758 | export constant | `SessionEndHookInputSchema` |
| 767 | export constant | `HookInputSchema` |
| 799 | export constant | `AsyncHookJSONOutputSchema` |
| 806 | export constant | `PreToolUseHookSpecificOutputSchema` |
| 816 | export constant | `UserPromptSubmitHookSpecificOutputSchema` |
| 823 | export constant | `SessionStartHookSpecificOutputSchema` |
| 832 | export constant | `SetupHookSpecificOutputSchema` |
| 839 | export constant | `SubagentStartHookSpecificOutputSchema` |
| 846 | export constant | `PostToolUseHookSpecificOutputSchema` |
| 854 | export constant | `PostToolUseFailureHookSpecificOutputSchema` |
| 861 | export constant | `PermissionDeniedHookSpecificOutputSchema` |
| 868 | export constant | `NotificationHookSpecificOutputSchema` |
| 875 | export constant | `PermissionRequestHookSpecificOutputSchema` |
| 893 | export constant | `CwdChangedHookSpecificOutputSchema` |
| 900 | export constant | `FileChangedHookSpecificOutputSchema` |
| 907 | export constant | `SyncHookJSONOutputSchema` |
| 937 | export constant | `ElicitationHookSpecificOutputSchema` |
| 949 | export constant | `ElicitationResultHookSpecificOutputSchema` |
| 961 | export constant | `WorktreeCreateHookSpecificOutputSchema` |
| 972 | export constant | `HookJSONOutputSchema` |
| 976 | export constant | `PromptRequestOptionSchema` |
| 989 | export constant | `PromptRequestSchema` |
| 1003 | export constant | `PromptResponseSchema` |
| 1016 | export constant | `SlashCommandSchema` |
| 1030 | export constant | `AgentInfoSchema` |
| 1047 | export constant | `ModelInfoSchema` |
| 1081 | export constant | `AccountInfoSchema` |
| 1103 | export constant | `AgentMcpServerSpecSchema` |
| 1110 | export constant | `AgentDefinitionSchema` |
| 1189 | export constant | `SettingSourceSchema` |
| 1200 | export constant | `SdkPluginConfigSchema` |
| 1217 | export constant | `RewindFilesResultSchema` |
| 1238 | export constant | `APIUserMessagePlaceholder` |
| 1241 | export constant | `APIAssistantMessagePlaceholder` |
| 1244 | export constant | `RawMessageStreamEventPlaceholder` |
| 1247 | export constant | `UUIDPlaceholder` |
| 1250 | export constant | `NonNullableUsagePlaceholder` |
| 1256 | export constant | `SDKAssistantMessageErrorSchema` |
| 1268 | export constant | `SDKStatusSchema` |
| 1290 | export constant | `SDKUserMessageSchema` |
| 1297 | export constant | `SDKUserMessageReplaySchema` |
| 1305 | export constant | `SDKRateLimitInfoSchema` |
| 1347 | export constant | `SDKAssistantMessageSchema` |
| 1358 | export constant | `SDKRateLimitEventSchema` |
| 1369 | export constant | `SDKStreamlinedTextMessageSchema` |
| 1384 | export constant | `SDKStreamlinedToolUseSummaryMessageSchema` |
| 1399 | export constant | `SDKPermissionDenialSchema` |
| 1407 | export constant | `SDKResultSuccessSchema` |
| 1428 | export constant | `SDKResultErrorSchema` |
| 1453 | export constant | `SDKResultMessageSchema` |
| 1457 | export constant | `SDKSystemMessageSchema` |
| 1496 | export constant | `SDKPartialAssistantMessageSchema` |
| 1506 | export constant | `SDKCompactBoundaryMessageSchema` |
| 1533 | export constant | `SDKStatusMessageSchema` |
| 1544 | export constant | `SDKPostTurnSummaryMessageSchema` |
| 1572 | export constant | `SDKAPIRetryMessageSchema` |
| 1590 | export constant | `SDKLocalCommandOutputMessageSchema` |
| 1604 | export constant | `SDKHookStartedMessageSchema` |
| 1616 | export constant | `SDKHookProgressMessageSchema` |
| 1631 | export constant | `SDKHookResponseMessageSchema` |
| 1648 | export constant | `SDKToolProgressMessageSchema` |
| 1661 | export constant | `SDKAuthStatusMessageSchema` |
| 1672 | export constant | `SDKFilesPersistedEventSchema` |
| 1694 | export constant | `SDKTaskNotificationMessageSchema` |
| 1715 | export constant | `SDKTaskStartedMessageSchema` |
| 1735 | export constant | `SDKSessionStateChangedMessageSchema` |
| 1750 | export constant | `SDKTaskProgressMessageSchema` |
| 1769 | export constant | `SDKToolUseSummaryMessageSchema` |
| 1779 | export constant | `SDKElicitationCompleteMessageSchema` |
| 1795 | export constant | `SDKPromptSuggestionMessageSchema` |
| 1812 | export constant | `SDKSessionInfoSchema` |
| 1854 | export constant | `SDKMessageSchema` |
| 1883 | export constant | `FastModeStateSchema` |

### `entrypoints/sdk/coreTypes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | export constant | `HOOK_EVENTS` |
| 55 | export constant | `EXIT_REASONS` |

### `remote/remotePermissionBridge.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `createSyntheticAssistantMessage` |
| 53 | export function | `createToolStub` |

### `remote/RemoteSessionManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | function | `isSDKMessage` |
| 40 | export type | `RemotePermissionResponse` |
| 50 | export type | `RemoteSessionConfig` |
| 64 | export type | `RemoteSessionCallbacks` |
| 95 | export class | `RemoteSessionManager` |
| 329 | export function | `createRemoteSessionConfig` |

### `remote/sdkMessageAdapter.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 31 | function | `convertAssistantMessage` |
| 45 | function | `convertStreamEvent` |
| 55 | function | `convertResultMessage` |
| 74 | function | `convertInitMessage` |
| 88 | function | `convertStatusMessage` |
| 111 | function | `convertToolProgressMessage` |
| 128 | function | `convertCompactBoundaryMessage` |
| 145 | export type | `ConvertedMessage` |
| 150 | type | `ConvertOptions` |
| 168 | export function | `convertSDKMessage` |
| 283 | export function | `isSessionEndMessage` |
| 290 | export function | `isSuccessResult` |
| 297 | export function | `getResultText` |

### `remote/SessionsWebSocket.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 38 | type | `WebSocketState` |
| 40 | type | `SessionsMessage` |
| 46 | function | `isSessionsMessage` |
| 57 | export type | `SessionsWebSocketCallbacks` |
| 68 | type | `WebSocketLike` |
| 82 | export class | `SessionsWebSocket` |

### `server/createDirectConnectSession.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 11 | export class | `DirectConnectError` |
| 26 | export async function | `createDirectConnectSession` |

### `server/directConnectManager.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `DirectConnectConfig` |
| 20 | export type | `DirectConnectCallbacks` |
| 31 | function | `isStdoutMessage` |
| 40 | export class | `DirectConnectSessionManager` |

### `server/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 5 | export constant | `connectResponseSchema` |
| 13 | export type | `ServerConfig` |
| 26 | export type | `SessionState` |
| 33 | export type | `SessionInfo` |
| 46 | export type | `SessionIndexEntry` |
| 57 | export type | `SessionIndex` |

### `state/AppState.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 27 | export constant | `AppStoreContext` |
| 28 | type | `Props` |
| 37 | export function | `AppStateProvider` |
| 111 | function | `_temp` |
| 117 | function | `useAppStore` |
| 142 | export function | `useAppState` |
| 170 | export function | `useSetAppState` |
| 177 | export function | `useAppStateStore` |
| 180 | function constant | `NOOP_SUBSCRIBE` |
| 186 | export function | `useAppStateMaybeOutsideOfProvider` |

### `state/AppStateStore.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 41 | export type | `CompletionBoundary` |
| 52 | export type | `SpeculationResult` |
| 58 | export type | `SpeculationState` |
| 79 | export constant | `IDLE_SPECULATION_STATE` |
| 81 | export type | `FooterItem` |
| 89 | export type | `AppState` |
| 454 | export type | `AppStateStore` |
| 456 | export function | `getDefaultAppState` |

### `state/onChangeAppState.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `externalMetadataToAppState` |
| 43 | export function | `onChangeAppState` |

### `state/selectors.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 18 | export function | `getViewedTeammateTask` |
| 46 | export type | `ActiveAgentForInput` |
| 59 | export function | `getActiveAgentForInput` |

### `state/store.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | type | `Listener` |
| 2 | type | `OnChange` |
| 4 | export type | `Store` |
| 10 | export function | `createStore` |

### `state/teammateViewHelpers.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | function | `isLocalAgent` |
| 28 | function | `release` |
| 46 | export function | `enterTeammateView` |
| 88 | export function | `exitTeammateView` |
| 116 | export function | `stopOrDismissAgent` |

### `tasks/DreamTask/DreamTask.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `DreamTurn` |
| 23 | export type | `DreamPhase` |
| 25 | export type | `DreamTaskState` |
| 43 | export function | `isDreamTask` |
| 52 | export function | `registerDreamTask` |
| 76 | export function | `addDreamTurn` |
| 106 | export function | `completeDreamTask` |
| 122 | export function | `failDreamTask` |
| 132 | export constant | `DreamTask` |

### `tasks/InProcessTeammateTask/InProcessTeammateTask.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export constant | `InProcessTeammateTask` |
| 35 | export function | `requestTeammateShutdown` |
| 51 | export function | `appendTeammateMessage` |
| 68 | export function | `injectUserMessageToTeammate` |
| 92 | export function | `findTeammateTaskByAgentId` |
| 113 | export function | `getAllInProcessTeammateTasks` |
| 123 | export function | `getRunningTeammatesSorted` |

### `tasks/InProcessTeammateTask/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `TeammateIdentity` |
| 22 | export type | `InProcessTeammateTaskState` |
| 78 | export function | `isInProcessTeammateTask` |
| 101 | export constant | `TEAMMATE_MESSAGES_UI_CAP` |
| 108 | export function | `appendCappedMessage` |

### `tasks/LocalAgentTask/LocalAgentTask.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export type | `ToolActivity` |
| 33 | export type | `AgentProgress` |
| 41 | export type | `ProgressTracker` |
| 50 | export function | `createProgressTracker` |
| 58 | export function | `getTokenCountFromTracker` |
| 67 | export type | `ActivityDescriptionResolver` |
| 68 | export function | `updateProgressFromMessage` |
| 97 | export function | `getProgressUpdate` |
| 110 | export function | `createActivityDescriptionResolver` |
| 116 | export type | `LocalAgentTaskState` |
| 149 | export function | `isLocalAgentTask` |
| 159 | export function | `isPanelAgentTask` |
| 162 | export function | `queuePendingMessage` |
| 175 | export function | `appendMessageToLocalAgent` |
| 181 | export function | `drainPendingMessages` |
| 197 | export function | `enqueueAgentNotification` |
| 270 | export constant | `LocalAgentTask` |
| 281 | export function | `killAsyncAgent` |
| 309 | export function | `killAllRunningAgentTasks` |
| 322 | export function | `markAgentsNotified` |
| 339 | export function | `updateAgentProgress` |
| 359 | export function | `updateAgentSummary` |
| 412 | export function | `completeAgentTask` |
| 437 | export function | `failAgentTask` |
| 466 | export function | `registerAsyncAgent` |
| 526 | export function | `registerAgentForeground` |
| 620 | export function | `backgroundAgentTask` |
| 657 | export function | `unregisterAgentForeground` |

### `tasks/LocalMainSessionTask.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 55 | export type | `LocalMainSessionTaskState` |
| 75 | function | `generateMainSessionTaskId` |
| 94 | export function | `registerMainSessionTask` |
| 168 | export function | `completeMainSessionTask` |
| 224 | function | `enqueueMainSessionNotification` |
| 270 | export function | `foregroundMainSessionTask` |
| 307 | export function | `isMainSessionTask` |
| 327 | type | `ToolActivity` |
| 338 | export function | `startBackgroundSession` |

### `tasks/LocalShellTask/guards.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 9 | export type | `BashTaskKind` |
| 11 | export type | `LocalShellTaskState` |
| 34 | export function | `isLocalShellTask` |

### `tasks/LocalShellTask/killShellTasks.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | type | `SetAppStateFn` |
| 16 | export function | `killTask` |
| 53 | export function | `killShellTasksForAgent` |

### `tasks/LocalShellTask/LocalShellTask.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export constant | `BACKGROUND_BASH_SUMMARY_PREFIX` |
| 39 | export function | `looksLikePrompt` |
| 46 | function | `startStallWatchdog` |
| 105 | function | `enqueueShellNotification` |
| 173 | export constant | `LocalShellTask` |
| 180 | export async function | `spawnShellTask` |
| 259 | export function | `registerForeground` |
| 293 | function | `backgroundTask` |
| 378 | export function | `hasForegroundTasks` |
| 390 | export function | `backgroundAll` |
| 420 | export function | `backgroundExistingForegroundTask` |
| 481 | export function | `markTaskNotified` |
| 491 | export function | `unregisterForeground` |
| 515 | async function | `flushAndCleanup` |

### `tasks/pillLabel.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export function | `getPillLabel` |
| 74 | export function | `pillNeedsCta` |

### `tasks/RemoteAgentTask/RemoteAgentTask.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export type | `RemoteAgentTaskState` |
| 61 | export type | `RemoteTaskType` |
| 62 | function | `isRemoteTaskType` |
| 65 | export type | `AutofixPrRemoteTaskMetadata` |
| 70 | export type | `RemoteTaskMetadata` |
| 77 | export type | `RemoteTaskCompletionChecker` |
| 84 | export function | `registerCompletionChecker` |
| 92 | async function | `persistRemoteAgentMetadata` |
| 105 | async function | `removeRemoteAgentMetadata` |
| 114 | export type | `RemoteAgentPreconditionResult` |
| 124 | export async function | `checkRemoteAgentEligibility` |
| 146 | export function | `formatPreconditionError` |
| 166 | function | `enqueueRemoteNotification` |
| 189 | function | `markTaskNotified` |
| 208 | export function | `extractPlanFromLog` |
| 225 | export function | `enqueueUltraplanFailureNotification` |
| 254 | function | `extractReviewFromLog` |
| 295 | function | `extractReviewTagFromLog` |
| 327 | function | `enqueueRemoteReviewNotification` |
| 347 | function | `enqueueRemoteReviewFailureNotification` |
| 365 | function | `extractTodoListFromLog` |
| 386 | export function | `registerRemoteAgentTask` |
| 477 | export async function | `restoreRemoteAgentTasks` |
| 484 | async function | `restoreRemoteAgentTasksImpl` |
| 538 | function | `startRemoteSessionPolling` |
| 808 | export constant | `RemoteAgentTask` |
| 853 | export function | `getRemoteTaskSessionUrl` |

### `tasks/stopTask.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export class | `StopTaskError` |
| 20 | type | `StopTaskContext` |
| 25 | type | `StopTaskResult` |
| 38 | export async function | `stopTask` |

### `tasks/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export type | `TaskState` |
| 22 | export type | `BackgroundTaskState` |
| 37 | export function | `isBackgroundTask` |


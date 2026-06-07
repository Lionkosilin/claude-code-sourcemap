# Source File Inventory: utils

## Purpose
List file roles, important anchors, and dependency groups for files in the `utils` group.

## Source Facts
- Files in this group: 564.
- Files with detected feature anchors: 564.
- Files with detected public surface: 564.
- Source lines in this group: 180472.

## Files

### `utils/abortController.ts`

- Source: `restored-src/src/utils/abortController.ts`
- Lines: 99
- Role: Inference: shared utility module for utils.
- Public surface: line 16 `createAbortController`; line 68 `createChildAbortController`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `DEFAULT_MAX_LISTENERS` |
| 16 | 0 | export function | `createAbortController` |
| 30 | 0 | function | `propagateAbort` |
| 44 | 0 | function | `removeAbortHandler` |
| 68 | 0 | export function | `createChildAbortController` |

### `utils/activityManager.ts`

- Source: `restored-src/src/utils/activityManager.ts`
- Lines: 164
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `ActivityManager`; line 164 `activityManager`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `ActivityManagerOptions` |
| 13 | 0 | export class | `ActivityManager` |
| 28 | 1 | method/function body | `constructor` |
| 35 | 1 | method/function body | `getInstance` |
| 45 | 1 | method/function body | `resetInstance` |
| 52 | 1 | method/function body | `createInstance` |
| 60 | 1 | method/function body | `recordUserActivity` |
| 86 | 1 | method/function body | `startCLIActivity` |
| 106 | 1 | method/function body | `endCLIActivity` |
| 132 | 1 | object function property | `fn` |
| 145 | 1 | method/function body | `getActivityStates` |
| 164 | 0 | export constant | `activityManager` |

### `utils/advisor.ts`

- Source: `restored-src/src/utils/advisor.ts`
- Lines: 145
- Role: Inference: shared utility module for utils.
- Public surface: line 9 `AdvisorServerToolUseBlock`; line 16 `AdvisorToolResultBlock`; line 34 `AdvisorBlock`; line 36 `isAdvisorBlock`; line 60 `isAdvisorEnabled`; line 71 `canUserConfigureAdvisor`; line 75 `getExperimentAdvisorModels`; line 89 `modelSupportsAdvisor`; line 99 `isValidAdvisorModel`; line 108 `getInitialAdvisorSetting`; line 115 `getAdvisorUsage`; line 130 `ADVISOR_TOOL_INSTRUCTIONS`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `AdvisorServerToolUseBlock` |
| 16 | 0 | export type | `AdvisorToolResultBlock` |
| 34 | 0 | export type | `AdvisorBlock` |
| 36 | 0 | export function | `isAdvisorBlock` |
| 60 | 0 | export function | `isAdvisorEnabled` |
| 71 | 0 | export function | `canUserConfigureAdvisor` |
| 75 | 0 | export function | `getExperimentAdvisorModels` |
| 89 | 0 | export function | `modelSupportsAdvisor` |
| 99 | 0 | export function | `isValidAdvisorModel` |
| 108 | 0 | export function | `getInitialAdvisorSetting` |
| 115 | 0 | export function | `getAdvisorUsage` |
| 130 | 0 | export constant | `ADVISOR_TOOL_INSTRUCTIONS` |

### `utils/agentContext.ts`

- Source: `restored-src/src/utils/agentContext.ts`
- Lines: 178
- Role: Inference: shared utility module for utils.
- Public surface: line 32 `SubagentContext`; line 60 `TeammateAgentContext`; line 91 `AgentContext`; line 100 `getAgentContext`; line 108 `runWithAgentContext`; line 115 `isSubagentContext`; line 124 `isTeammateAgentContext`; line 141 `getSubagentLogName`; line 163 `consumeInvokingRequestId`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export type | `SubagentContext` |
| 60 | 0 | export type | `TeammateAgentContext` |
| 91 | 0 | export type | `AgentContext` |
| 93 | 0 | constant | `agentContextStorage` |
| 100 | 0 | export function | `getAgentContext` |
| 108 | 0 | export function | `runWithAgentContext` |
| 115 | 0 | export function | `isSubagentContext` |
| 124 | 0 | export function | `isTeammateAgentContext` |
| 141 | 0 | export function | `getSubagentLogName` |
| 163 | 0 | export function | `consumeInvokingRequestId` |

### `utils/agenticSessionSearch.ts`

- Source: `restored-src/src/utils/agenticSessionSearch.ts`
- Lines: 307
- Role: Inference: shared utility module for utils.
- Public surface: line 146 `agenticSessionSearch`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `MAX_TRANSCRIPT_CHARS` |
| 12 | 0 | constant | `MAX_MESSAGES_TO_SCAN` |
| 13 | 0 | constant | `MAX_SESSIONS_TO_SEARCH` |
| 15 | 0 | constant | `SESSION_SEARCH_SYSTEM_PROMPT` |
| 50 | 0 | type | `AgenticSearchResult` |
| 57 | 0 | function | `extractMessageText` |
| 86 | 0 | function | `extractTranscript` |
| 113 | 0 | function | `logContainsQuery` |
| 146 | 0 | export async function | `agenticSessionSearch` |

### `utils/agentId.ts`

- Source: `restored-src/src/utils/agentId.ts`
- Lines: 99
- Role: Inference: shared utility module for utils.
- Public surface: line 38 `formatAgentId`; line 46 `parseAgentId`; line 62 `generateRequestId`; line 74 `parseRequestId`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | export function | `formatAgentId` |
| 46 | 0 | export function | `parseAgentId` |
| 62 | 0 | export function | `generateRequestId` |
| 74 | 0 | export function | `parseRequestId` |

### `utils/agentSwarmsEnabled.ts`

- Source: `restored-src/src/utils/agentSwarmsEnabled.ts`
- Lines: 44
- Role: Inference: shared utility module for utils.
- Public surface: line 24 `isAgentSwarmsEnabled`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | function | `isAgentTeamsFlagSet` |
| 24 | 0 | export function | `isAgentSwarmsEnabled` |

### `utils/analyzeContext.ts`

- Source: `restored-src/src/utils/analyzeContext.ts`
- Lines: 1382
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 75 `TOOL_TOKEN_COUNT_OVERHEAD`; line 141 `DeferredBuiltinTool`; line 147 `SystemToolDetail`; line 152 `SystemPromptSectionDetail`; line 190 `ContextData`; line 234 `countToolDefinitionTokens`; line 616 `countMcpToolTokens`; line 918 `analyzeContextUsage`
- Internal dependencies: `relative` (30), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 75 | 0 | export constant | `TOOL_TOKEN_COUNT_OVERHEAD` |
| 111 | 0 | interface | `ContextCategory` |
| 119 | 0 | interface | `GridSquare` |
| 128 | 0 | interface | `MemoryFile` |
| 134 | 0 | interface | `McpTool` |
| 141 | 0 | export interface | `DeferredBuiltinTool` |
| 147 | 0 | export interface | `SystemToolDetail` |
| 152 | 0 | export interface | `SystemPromptSectionDetail` |
| 190 | 0 | export interface | `ContextData` |
| 234 | 0 | export async function | `countToolDefinitionTokens` |
| 616 | 0 | export async function | `countMcpToolTokens` |
| 918 | 0 | export async function | `analyzeContextUsage` |

### `utils/ansiToPng.ts`

- Source: `restored-src/src/utils/ansiToPng.ts`
- Lines: 334
- Role: Inference: shared utility module for utils.
- Public surface: line 74 `AnsiToPngOptions`; line 91 `ansiToPng`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | constant | `GLYPH_W` |
| 33 | 0 | constant | `GLYPH_H` |
| 34 | 0 | constant | `GLYPH_BYTES` |
| 40 | 0 | constant | `FONT_B64` |
| 44 | 0 | constant | `FALLBACK_GLYPH` |
| 46 | 0 | function | `makeFallbackGlyph` |
| 58 | 0 | constant | `FONT` |
| 60 | 0 | function | `decodeFont` |
| 74 | 0 | export type | `AnsiToPngOptions` |
| 91 | 0 | export function | `ansiToPng` |
| 156 | 0 | function | `lineWidthCells` |
| 162 | 0 | function | `fillBackground` |

### `utils/ansiToSvg.ts`

- Source: `restored-src/src/utils/ansiToSvg.ts`
- Lines: 272
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `AnsiColor`; line 35 `DEFAULT_FG`; line 36 `DEFAULT_BG`; line 38 `TextSpan`; line 44 `ParsedLine`; line 53 `parseAnsi`; line 192 `AnsiToSvgOptions`; line 207 `ansiToSvg`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `AnsiColor` |
| 15 | 0 | constant | `ANSI_COLORS` |
| 35 | 0 | export constant | `DEFAULT_FG` |
| 36 | 0 | export constant | `DEFAULT_BG` |
| 38 | 0 | export type | `TextSpan` |
| 44 | 0 | export type | `ParsedLine` |
| 53 | 0 | export function | `parseAnsi` |
| 150 | 0 | function | `get256Color` |
| 188 | 1 | function constant | `gray` |
| 192 | 0 | export type | `AnsiToSvgOptions` |
| 207 | 0 | export function | `ansiToSvg` |

### `utils/api.ts`

- Source: `restored-src/src/utils/api.ts`
- Lines: 718
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 80 `CacheScope`; line 81 `SystemPromptBlock`; line 119 `toolToAPISchema`; line 281 `logAPIPrefix`; line 321 `splitSysPromptPrefix`; line 437 `appendSystemContext`; line 449 `prependUserContext`; line 479 `logContextMetrics`; line 566 `normalizeToolInput`; line 685 `normalizeToolInputForAPI`
- Internal dependencies: `relative` (24), `services` (5), `tools` (4), `constants` (1), `context.js` (1), `tools.js` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 69 | 0 | type | `BetaToolWithExtras` |
| 80 | 0 | export type | `CacheScope` |
| 81 | 0 | export type | `SystemPromptBlock` |
| 87 | 0 | constant | `SWARM_FIELDS_BY_TOOL` |
| 119 | 0 | export async function | `toolToAPISchema` |
| 281 | 0 | export function | `logAPIPrefix` |
| 321 | 0 | export function | `splitSysPromptPrefix` |
| 437 | 0 | export function | `appendSystemContext` |
| 449 | 0 | export function | `prependUserContext` |
| 479 | 0 | export async function | `logContextMetrics` |
| 566 | 0 | export function | `normalizeToolInput` |
| 685 | 0 | export function | `normalizeToolInputForAPI` |

### `utils/apiPreconnect.ts`

- Source: `restored-src/src/utils/apiPreconnect.ts`
- Lines: 71
- Role: Inference: shared utility module for utils.
- Public surface: line 31 `preconnectAnthropicApi`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | constant | `fired` |
| 31 | 0 | export function | `preconnectAnthropicApi` |

### `utils/appleTerminalBackup.ts`

- Source: `restored-src/src/utils/appleTerminalBackup.ts`
- Lines: 124
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `markTerminalSetupInProgress`; line 15 `markTerminalSetupComplete`; line 33 `getTerminalPlistPath`; line 37 `backupTerminalPreferences`; line 82 `checkAndRestoreTerminalBackup`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `markTerminalSetupInProgress` |
| 15 | 0 | export function | `markTerminalSetupComplete` |
| 22 | 0 | function | `getTerminalRecoveryInfo` |
| 33 | 0 | export function | `getTerminalPlistPath` |
| 37 | 0 | export async function | `backupTerminalPreferences` |
| 73 | 0 | type | `RestoreResult` |
| 82 | 0 | export async function | `checkAndRestoreTerminalBackup` |

### `utils/argumentSubstitution.ts`

- Source: `restored-src/src/utils/argumentSubstitution.ts`
- Lines: 145
- Role: Inference: shared utility module for utils.
- Public surface: line 24 `parseArguments`; line 50 `parseArgumentNames`; line 76 `generateProgressiveArgumentHint`; line 94 `substituteArguments`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function | `parseArguments` |
| 50 | 0 | export function | `parseArgumentNames` |
| 58 | 1 | function constant | `isValidName` |
| 76 | 0 | export function | `generateProgressiveArgumentHint` |
| 94 | 0 | export function | `substituteArguments` |

### `utils/array.ts`

- Source: `restored-src/src/utils/array.ts`
- Lines: 13
- Role: Inference: shared utility module for utils.
- Public surface: line 1 `intersperse`; line 5 `count`; line 11 `uniq`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export function | `intersperse` |
| 5 | 0 | export function | `count` |
| 11 | 0 | export function | `uniq` |

### `utils/asciicast.ts`

- Source: `restored-src/src/utils/asciicast.ts`
- Lines: 239
- Role: Inference: shared utility module for utils.
- Public surface: line 24 `getRecordFilePath`; line 46 `_resetRecordingStateForTesting`; line 55 `getSessionRecordingPaths`; line 82 `renameRecordingForSession`; line 131 `flushAsciicastRecorder`; line 140 `installAsciicastRecorder`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `recordingState` |
| 24 | 0 | export function | `getRecordFilePath` |
| 46 | 0 | export function | `_resetRecordingStateForTesting` |
| 55 | 0 | export function | `getSessionRecordingPaths` |
| 82 | 0 | export async function | `renameRecordingForSession` |
| 111 | 0 | type | `AsciicastRecorder` |
| 112 | 1 | interface/type method signature | `flush` |
| 113 | 1 | interface/type method signature | `dispose` |
| 116 | 0 | constant | `recorder` |
| 118 | 0 | function | `getTerminalSize` |
| 131 | 0 | export async function | `flushAsciicastRecorder` |
| 140 | 0 | export function | `installAsciicastRecorder` |

### `utils/attachments.ts`

- Source: `restored-src/src/utils/attachments.ts`
- Lines: 3997
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 254 `TODO_REMINDER_CONFIG`; line 259 `PLAN_MODE_ATTACHMENT_CONFIG`; line 264 `AUTO_MODE_ATTACHMENT_CONFIG`; line 279 `RELEVANT_MEMORIES_CONFIG`; line 291 `VERIFY_PLAN_REMINDER_CONFIG`; line 295 `FileAttachment`; line 307 `CompactFileReferenceAttachment`; line 314 `PDFReferenceAttachment`; line 323 `AlreadyReadFileAttachment`; line 335 `AgentMentionAttachment`; line 340 `AsyncHookResponseAttachment`; line 352 `HookAttachment`; plus 39 more
- Internal dependencies: `relative` (84), `tools` (3), `types` (2), `entrypoints` (1), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 295 | 0 | export type | `FileAttachment` |
| 307 | 0 | export type | `CompactFileReferenceAttachment` |
| 314 | 0 | export type | `PDFReferenceAttachment` |
| 323 | 0 | export type | `AlreadyReadFileAttachment` |
| 335 | 0 | export type | `AgentMentionAttachment` |
| 340 | 0 | export type | `AsyncHookResponseAttachment` |
| 352 | 0 | export type | `HookAttachment` |
| 381 | 0 | export type | `HookPermissionDecisionAttachment` |
| 388 | 0 | export type | `HookSystemMessageAttachment` |
| 396 | 0 | export type | `HookCancelledAttachment` |
| 405 | 0 | export type | `HookErrorDuringExecutionAttachment` |
| 415 | 0 | export type | `HookSuccessAttachment` |

### `utils/attribution.ts`

- Source: `restored-src/src/utils/attribution.ts`
- Lines: 393
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 39 `AttributionTexts`; line 52 `getAttributionTexts`; line 119 `countUserPromptsInMessages`; line 297 `getEnhancedPRAttribution`
- Internal dependencies: `relative` (21)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 1 | type | `AttributionData` |
| 39 | 0 | export type | `AttributionTexts` |
| 52 | 0 | export function | `getAttributionTexts` |
| 104 | 0 | function | `isTerminalOutput` |
| 119 | 0 | export function | `countUserPromptsInMessages` |
| 171 | 0 | function | `countUserPromptsFromEntries` |
| 185 | 0 | async function | `getPRAttributionData` |
| 213 | 0 | constant | `MEMORY_ACCESS_TOOL_NAMES` |
| 225 | 0 | function | `countMemoryFileAccessFromEntries` |
| 251 | 0 | async function | `getTranscriptStats` |
| 257 | 2 | function constant | `fileSize` |
| 297 | 0 | export async function | `getEnhancedPRAttribution` |

### `utils/auth.ts`

- Source: `restored-src/src/utils/auth.ts`
- Lines: 2002
- Role: Inference: shared utility module for utils.
- Public surface: line 100 `isAnthropicAuthEnabled`; line 153 `getAuthTokenSource`; line 208 `ApiKeySource`; line 214 `getAnthropicApiKey`; line 219 `hasAnthropicApiKeyAuth`; line 226 `getAnthropicApiKeyWithSource`; line 355 `getConfiguredApiKeyHelper`; line 391 `isAwsAuthRefreshFromProjectSettings`; line 416 `isAwsCredentialExportFromProjectSettings`; line 435 `calculateApiKeyHelperTTL`; line 464 `getApiKeyHelperElapsedMs`; line 469 `getApiKeyFromApiKeyHelper`; plus 45 more
- Internal dependencies: `relative` (25), `utils` (2), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 100 | 0 | export function | `isAnthropicAuthEnabled` |
| 153 | 0 | export function | `getAuthTokenSource` |
| 208 | 0 | export type | `ApiKeySource` |
| 214 | 0 | export function | `getAnthropicApiKey` |
| 219 | 0 | export function | `hasAnthropicApiKeyAuth` |
| 226 | 0 | export function | `getAnthropicApiKeyWithSource` |
| 355 | 0 | export function | `getConfiguredApiKeyHelper` |
| 391 | 0 | export function | `isAwsAuthRefreshFromProjectSettings` |
| 416 | 0 | export function | `isAwsCredentialExportFromProjectSettings` |
| 435 | 0 | export function | `calculateApiKeyHelperTTL` |
| 1855 | 0 | export type | `UserAccountInfo` |
| 1911 | 0 | export type | `OrgValidationResult` |

### `utils/authFileDescriptor.ts`

- Source: `restored-src/src/utils/authFileDescriptor.ts`
- Lines: 196
- Role: Inference: shared utility module for utils.
- Public surface: line 21 `CCR_OAUTH_TOKEN_PATH`; line 22 `CCR_API_KEY_PATH`; line 23 `CCR_SESSION_INGRESS_TOKEN_PATH`; line 30 `maybePersistTokenForSubprocesses`; line 57 `readTokenFromWellKnownFile`; line 173 `getOAuthTokenFromFileDescriptor`; line 188 `getApiKeyFromFileDescriptor`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `CCR_TOKEN_DIR` |
| 21 | 0 | export constant | `CCR_OAUTH_TOKEN_PATH` |
| 22 | 0 | export constant | `CCR_API_KEY_PATH` |
| 23 | 0 | export constant | `CCR_SESSION_INGRESS_TOKEN_PATH` |
| 30 | 0 | export function | `maybePersistTokenForSubprocesses` |
| 57 | 0 | export function | `readTokenFromWellKnownFile` |
| 97 | 0 | function | `getCredentialFromFd` |
| 107 | 1 | object function property | `getCached` |
| 108 | 1 | object function property | `setCached` |
| 173 | 0 | export function | `getOAuthTokenFromFileDescriptor` |
| 188 | 0 | export function | `getApiKeyFromFileDescriptor` |

### `utils/authPortable.ts`

- Source: `restored-src/src/utils/authPortable.ts`
- Lines: 19
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `maybeRemoveApiKeyFromMacOSKeychainThrows`; line 17 `normalizeApiKeyForConfig`
- Internal dependencies: `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function | `maybeRemoveApiKeyFromMacOSKeychainThrows` |
| 17 | 0 | export function | `normalizeApiKeyForConfig` |

### `utils/autoModeDenials.ts`

- Source: `restored-src/src/utils/autoModeDenials.ts`
- Lines: 26
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `AutoModeDenial`; line 19 `recordAutoModeDenial`; line 24 `getAutoModeDenials`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `AutoModeDenial` |
| 16 | 0 | constant | `DENIALS` |
| 17 | 0 | constant | `MAX_DENIALS` |
| 19 | 0 | export function | `recordAutoModeDenial` |
| 24 | 0 | export function | `getAutoModeDenials` |

### `utils/autoRunIssue.tsx`

- Source: `restored-src/src/utils/autoRunIssue.tsx`
- Lines: 121
- Role: Inference: Ink/React UI surface for utils.
- Public surface: line 17 `AutoRunIssueNotification`; line 77 `AutoRunIssueReason`; line 82 `shouldAutoRunIssue`; line 101 `getAutoRunCommand`; line 112 `getAutoRunIssueReasonText`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 8 | 1 | object function property | `onRun` |
| 9 | 1 | object function property | `onCancel` |
| 17 | 0 | export function | `AutoRunIssueNotification` |
| 77 | 0 | export type | `AutoRunIssueReason` |
| 82 | 0 | export function | `shouldAutoRunIssue` |
| 101 | 0 | export function | `getAutoRunCommand` |
| 112 | 0 | export function | `getAutoRunIssueReasonText` |

### `utils/autoUpdater.ts`

- Source: `restored-src/src/utils/autoUpdater.ts`
- Lines: 561
- Role: Inference: shared utility module for utils.
- Public surface: line 35 `InstallStatus`; line 41 `AutoUpdaterResult`; line 47 `MaxVersionConfig`; line 70 `assertMinVersion`; line 108 `getMaxVersion`; line 120 `getMaxVersionMessage`; line 145 `shouldSkipVersion`; line 168 `getLockFilePath`; line 292 `checkGlobalInstallPermissions`; line 319 `getLatestVersion`; line 346 `NpmDistTags`; line 355 `getNpmDistTags`; plus 4 more
- Internal dependencies: `relative` (13), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 0 | export type | `InstallStatus` |
| 41 | 0 | export type | `AutoUpdaterResult` |
| 47 | 0 | export type | `MaxVersionConfig` |
| 70 | 0 | export async function | `assertMinVersion` |
| 108 | 0 | export async function | `getMaxVersion` |
| 120 | 0 | export async function | `getMaxVersionMessage` |
| 145 | 0 | export function | `shouldSkipVersion` |
| 168 | 0 | export function | `getLockFilePath` |
| 292 | 0 | export async function | `checkGlobalInstallPermissions` |
| 319 | 0 | export async function | `getLatestVersion` |
| 346 | 0 | export type | `NpmDistTags` |
| 355 | 0 | export async function | `getNpmDistTags` |

### `utils/aws.ts`

- Source: `restored-src/src/utils/aws.ts`
- Lines: 74
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `AwsCredentials`; line 12 `AwsStsOutput`; line 20 `isAwsCredentialsProviderError`; line 25 `isValidAwsStsOutput`; line 50 `checkStsCallerIdentity`; line 61 `clearAwsIniCache`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `AwsCredentials` |
| 12 | 0 | export type | `AwsStsOutput` |
| 16 | 0 | type | `AwsError` |
| 20 | 0 | export function | `isAwsCredentialsProviderError` |
| 25 | 0 | export function | `isValidAwsStsOutput` |
| 50 | 0 | export async function | `checkStsCallerIdentity` |
| 61 | 0 | export async function | `clearAwsIniCache` |

### `utils/awsAuthStatusManager.ts`

- Source: `restored-src/src/utils/awsAuthStatusManager.ts`
- Lines: 81
- Role: Inference: shared utility module for utils.
- Public surface: line 12 `AwsAuthStatus`; line 18 `AwsAuthStatusManager`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `AwsAuthStatus` |
| 18 | 0 | export class | `AwsAuthStatusManager` |
| 26 | 1 | method/function body | `getInstance` |
| 33 | 1 | method/function body | `getStatus` |
| 40 | 1 | method/function body | `startAuthentication` |
| 48 | 1 | method/function body | `addOutput` |
| 53 | 1 | method/function body | `setError` |
| 58 | 1 | method/function body | `endAuthentication` |
| 75 | 1 | method/function body | `reset` |

### `utils/background/remote/preconditions.ts`

- Source: `restored-src/src/utils/background/remote/preconditions.ts`
- Lines: 235
- Role: Inference: shared utility module for utils/background/remote.
- Public surface: line 23 `checkNeedsClaudeAiLogin`; line 36 `checkIsGitClean`; line 45 `checkHasRemoteEnvironment`; line 59 `checkIsInGitRepo`; line 67 `checkHasGitRemote`; line 78 `checkGithubAppInstalled`; line 164 `checkGithubTokenSynced`; line 221 `checkRepoForRemoteAccess`
- Internal dependencies: `relative` (9), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export async function | `checkNeedsClaudeAiLogin` |
| 36 | 0 | export async function | `checkIsGitClean` |
| 45 | 0 | export async function | `checkHasRemoteEnvironment` |
| 59 | 0 | export function | `checkIsInGitRepo` |
| 67 | 0 | export async function | `checkHasGitRemote` |
| 78 | 0 | export async function | `checkGithubAppInstalled` |
| 164 | 0 | export async function | `checkGithubTokenSynced` |
| 213 | 0 | type | `RepoAccessMethod` |
| 221 | 0 | export async function | `checkRepoForRemoteAccess` |

### `utils/background/remote/remoteSession.ts`

- Source: `restored-src/src/utils/background/remote/remoteSession.ts`
- Lines: 98
- Role: Inference: shared utility module for utils/background/remote.
- Public surface: line 17 `BackgroundRemoteSession`; line 31 `BackgroundRemoteSessionPrecondition`; line 45 `checkBackgroundRemoteSessionEligibility`
- Internal dependencies: `relative` (6), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export type | `BackgroundRemoteSession` |
| 31 | 0 | export type | `BackgroundRemoteSessionPrecondition` |
| 45 | 0 | export async function | `checkBackgroundRemoteSessionEligibility` |

### `utils/backgroundHousekeeping.ts`

- Source: `restored-src/src/utils/backgroundHousekeeping.ts`
- Lines: 94
- Role: Inference: shared utility module for utils.
- Public surface: line 31 `startBackgroundHousekeeping`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `extractMemoriesModule` |
| 10 | 0 | constant | `registerProtocolModule` |
| 26 | 0 | constant | `RECURRING_CLEANUP_INTERVAL_MS` |
| 29 | 0 | constant | `DELAY_VERY_SLOW_OPERATIONS_THAT_HAPPEN_EVERY_SESSION` |
| 31 | 0 | export function | `startBackgroundHousekeeping` |
| 44 | 1 | async function | `runVerySlowOps` |

### `utils/bash/ast.ts`

- Source: `restored-src/src/utils/bash/ast.ts`
- Lines: 2679
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 25 `Redirect`; line 31 `SimpleCommand`; line 42 `ParseForSecurityResult`; line 213 `nodeTypeId`; line 381 `parseForSecurity`; line 400 `parseForSecurityFromAst`; line 2206 `SemanticCheckResult`; line 2213 `checkSemantics`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | export type | `Redirect` |
| 31 | 0 | export type | `SimpleCommand` |
| 42 | 0 | export type | `ParseForSecurityResult` |
| 54 | 0 | constant | `STRUCTURAL_TYPES` |
| 65 | 0 | constant | `SEPARATOR_TYPES` |
| 74 | 0 | constant | `CMDSUB_PLACEHOLDER` |
| 82 | 0 | constant | `VAR_PLACEHOLDER` |
| 213 | 0 | export function | `nodeTypeId` |
| 381 | 0 | export async function | `parseForSecurity` |
| 400 | 0 | export function | `parseForSecurityFromAst` |
| 2206 | 0 | export type | `SemanticCheckResult` |
| 2213 | 0 | export function | `checkSemantics` |

### `utils/bash/bashParser.ts`

- Source: `restored-src/src/utils/bash/bashParser.ts`
- Lines: 4436
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 12 `TsNode`; line 39 `ensureParserInitialized`; line 44 `getParserModule`; line 87 `SHELL_KEYWORDS`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `TsNode` |
| 20 | 0 | type | `ParserModule` |
| 39 | 0 | export function | `ensureParserInitialized` |
| 44 | 0 | export function | `getParserModule` |
| 50 | 0 | type | `TokenType` |
| 68 | 0 | type | `Token` |
| 87 | 0 | export constant | `SHELL_KEYWORDS` |
| 110 | 0 | type | `Lexer` |
| 123 | 0 | type | `HeredocPending` |
| 595 | 0 | type | `ParseState` |
| 755 | 0 | type | `LexSave` |
| 4077 | 0 | type | `ArithMode` |

### `utils/bash/bashPipeCommand.ts`

- Source: `restored-src/src/utils/bash/bashPipeCommand.ts`
- Lines: 294
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 14 `rearrangePipeCommand`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `ParseEntry` |
| 14 | 0 | export function | `rearrangePipeCommand` |
| 105 | 1 | function | `findFirstPipeOperator` |
| 119 | 1 | function | `buildCommandParts` |
| 219 | 1 | function | `isEnvironmentVariableAssignment` |
| 227 | 1 | function | `isCommandSeparator` |
| 234 | 1 | function | `isOperator` |
| 247 | 1 | function | `containsControlStructure` |
| 262 | 1 | function | `quoteWithEvalStdinRedirect` |
| 273 | 1 | function | `singleQuoteForEval` |
| 283 | 1 | function | `joinContinuationLines` |

### `utils/bash/commands.ts`

- Source: `restored-src/src/utils/bash/commands.ts`
- Lines: 1339
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 83 `CommandPrefixResult`; line 83 `CommandSubcommandPrefixResult`; line 85 `splitCommandWithOperators`; line 251 `filterControlOperators`; line 265 `splitCommand_DEPRECATED`; line 388 `isHelpCommand`; line 510 `getCommandSubcommandPrefix`; line 518 `clearCommandPrefixCaches`; line 609 `isUnsafeCompoundCommand_DEPRECATED`; line 634 `extractOutputRedirections`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | function | `generatePlaceholders` |
| 40 | 0 | constant | `ALLOWED_FILE_DESCRIPTORS` |
| 47 | 0 | function | `isStaticRedirectTarget` |
| 83 | 0 | type re-export | `CommandPrefixResult` |
| 85 | 0 | export function | `splitCommandWithOperators` |
| 251 | 0 | export function | `filterControlOperators` |
| 265 | 0 | export function | `splitCommand_DEPRECATED` |
| 388 | 0 | export function | `isHelpCommand` |
| 510 | 0 | export constant | `getCommandSubcommandPrefix` |
| 518 | 0 | export function | `clearCommandPrefixCaches` |
| 609 | 0 | export function | `isUnsafeCompoundCommand_DEPRECATED` |
| 634 | 0 | export function | `extractOutputRedirections` |

### `utils/bash/heredoc.ts`

- Source: `restored-src/src/utils/bash/heredoc.ts`
- Lines: 733
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 73 `HeredocInfo`; line 88 `HeredocExtractionResult`; line 113 `extractHeredocs`; line 711 `restoreHeredocs`; line 731 `containsHeredoc`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | constant | `HEREDOC_PLACEHOLDER_PREFIX` |
| 30 | 0 | constant | `HEREDOC_PLACEHOLDER_SUFFIX` |
| 36 | 0 | function | `generatePlaceholderSalt` |
| 69 | 0 | constant | `HEREDOC_START_PATTERN` |
| 73 | 0 | export type | `HeredocInfo` |
| 88 | 0 | export type | `HeredocExtractionResult` |
| 113 | 0 | export function | `extractHeredocs` |
| 147 | 0 | constant | `firstHeredocPos` |
| 171 | 0 | constant | `heredocStartPattern` |
| 173 | 0 | constant | `heredocMatches` |
| 711 | 0 | export function | `restoreHeredocs` |
| 731 | 0 | export function | `containsHeredoc` |

### `utils/bash/ParsedCommand.ts`

- Source: `restored-src/src/utils/bash/ParsedCommand.ts`
- Lines: 318
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 12 `OutputRedirection`; line 21 `IParsedCommand`; line 42 `RegexParsedCommand_DEPRECATED`; line 255 `buildParsedCommandFromRoot`; line 305 `ParsedCommand`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `OutputRedirection` |
| 21 | 0 | export interface | `IParsedCommand` |
| 42 | 0 | export class | `RegexParsedCommand_DEPRECATED` |
| 101 | 0 | type | `RedirectionNode` |
| 106 | 0 | function | `visitNodes` |
| 113 | 0 | function | `extractPipePositions` |
| 131 | 0 | function | `extractRedirectionNodes` |
| 151 | 0 | class | `TreeSitterParsedCommand` |
| 240 | 0 | async function constant | `getTreeSitterAvailable` |
| 255 | 0 | export function | `buildParsedCommandFromRoot` |
| 270 | 0 | async function | `doParse` |
| 305 | 0 | export constant | `ParsedCommand` |

### `utils/bash/parser.ts`

- Source: `restored-src/src/utils/bash/parser.ts`
- Lines: 230
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 10 `Node`; line 12 `ParsedCommandData`; line 50 `ensureInitialized`; line 56 `parseCommand`; line 93 `PARSE_ABORTED`; line 104 `parseCommandRaw`; line 189 `extractCommandArguments`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `Node` |
| 12 | 0 | export interface | `ParsedCommandData` |
| 19 | 0 | constant | `MAX_COMMAND_LENGTH` |
| 20 | 0 | constant | `DECLARATION_COMMANDS` |
| 29 | 0 | constant | `ARGUMENT_TYPES` |
| 30 | 0 | constant | `SUBSTITUTION_TYPES` |
| 34 | 0 | constant | `COMMAND_TYPES` |
| 50 | 0 | export async function | `ensureInitialized` |
| 56 | 0 | export async function | `parseCommand` |
| 93 | 0 | export constant | `PARSE_ABORTED` |
| 104 | 0 | export async function | `parseCommandRaw` |
| 189 | 0 | export function | `extractCommandArguments` |

### `utils/bash/prefix.ts`

- Source: `restored-src/src/utils/bash/prefix.ts`
- Lines: 204
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 28 `getCommandPrefixStatic`; line 135 `getCompoundCommandPrefixesStatic`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `NUMERIC` |
| 7 | 0 | constant | `ENV_VAR` |
| 10 | 0 | constant | `WRAPPER_COMMANDS` |
| 14 | 0 | constant | `toArray` |
| 18 | 0 | function | `isKnownSubcommand` |
| 28 | 0 | export async function | `getCommandPrefixStatic` |
| 72 | 0 | async function | `handleWrapper` |
| 135 | 0 | export async function | `getCompoundCommandPrefixesStatic` |
| 182 | 0 | function | `longestCommonPrefix` |

### `utils/bash/registry.ts`

- Source: `restored-src/src/utils/bash/registry.ts`
- Lines: 53
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 4 `CommandSpec`; line 12 `Argument`; line 23 `Option`; line 30 `loadFigSpec`; line 44 `getCommandSpec`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `CommandSpec` |
| 12 | 0 | export type | `Argument` |
| 23 | 0 | export type | `Option` |
| 30 | 0 | export async function | `loadFigSpec` |
| 44 | 0 | export constant | `getCommandSpec` |

### `utils/bash/shellCompletion.ts`

- Source: `restored-src/src/utils/bash/shellCompletion.ts`
- Lines: 259
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 16 `ShellCompletionType`; line 221 `getShellCompletions`
- Internal dependencies: `relative` (4), `components` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `MAX_SHELL_COMPLETIONS` |
| 13 | 0 | constant | `SHELL_COMPLETION_TIMEOUT_MS` |
| 14 | 0 | constant | `COMMAND_OPERATORS` |
| 16 | 0 | export type | `ShellCompletionType` |
| 18 | 0 | type | `InputContext` |
| 26 | 0 | function | `isCommandOperator` |
| 38 | 0 | function | `getCompletionTypeFromPrefix` |
| 55 | 0 | function | `findLastStringToken` |
| 66 | 0 | function | `isNewCommandContext` |
| 80 | 0 | function | `parseInputContext` |
| 142 | 0 | function | `getBashCompletionCommand` |
| 221 | 0 | export async function | `getShellCompletions` |

### `utils/bash/shellPrefix.ts`

- Source: `restored-src/src/utils/bash/shellPrefix.ts`
- Lines: 28
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 15 `formatShellPrefixCommand`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `formatShellPrefixCommand` |

### `utils/bash/shellQuote.ts`

- Source: `restored-src/src/utils/bash/shellQuote.ts`
- Lines: 304
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 14 `ParseEntry`; line 16 `ShellParseResult`; line 20 `ShellQuoteResult`; line 24 `tryParseShellCommand`; line 47 `tryQuoteShellArgs`; line 117 `hasMalformedTokens`; line 190 `hasShellQuoteSingleQuoteBug`; line 267 `quote`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 1 | type | `ParseEntry` |
| 14 | 0 | type re-export | `ParseEntry` |
| 16 | 0 | export type | `ShellParseResult` |
| 20 | 0 | export type | `ShellQuoteResult` |
| 24 | 0 | export function | `tryParseShellCommand` |
| 47 | 0 | export function | `tryQuoteShellArgs` |
| 117 | 0 | export function | `hasMalformedTokens` |
| 149 | 2 | function constant | `openBraces` |
| 154 | 2 | function constant | `openParens` |
| 155 | 2 | function constant | `closeParens` |
| 190 | 0 | export function | `hasShellQuoteSingleQuoteBug` |
| 267 | 0 | export function | `quote` |

### `utils/bash/shellQuoting.ts`

- Source: `restored-src/src/utils/bash/shellQuoting.ts`
- Lines: 128
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 46 `quoteShellCommand`; line 81 `hasStdinRedirect`; line 93 `shouldAddStdinRedirect`; line 126 `rewriteWindowsNullRedirect`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | function | `containsHeredoc` |
| 27 | 0 | function | `containsMultilineString` |
| 46 | 0 | export function | `quoteShellCommand` |
| 81 | 0 | export function | `hasStdinRedirect` |
| 93 | 0 | export function | `shouldAddStdinRedirect` |
| 124 | 0 | constant | `NUL_REDIRECT_REGEX` |
| 126 | 0 | export function | `rewriteWindowsNullRedirect` |

### `utils/bash/ShellSnapshot.ts`

- Source: `restored-src/src/utils/bash/ShellSnapshot.ts`
- Lines: 582
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/bash.
- Public surface: line 65 `createRipgrepShellIntegration`; line 153 `createFindGrepShellIntegration`; line 413 `createAndSaveSnapshot`
- Internal dependencies: `relative` (12), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `LITERAL_BACKSLASH` |
| 24 | 0 | constant | `SNAPSHOT_CREATION_TIMEOUT` |
| 35 | 0 | function | `createArgv0ShellFunction` |
| 65 | 0 | export function | `createRipgrepShellIntegration` |
| 98 | 0 | constant | `VCS_DIRECTORIES_TO_EXCLUDE` |
| 153 | 0 | export function | `createFindGrepShellIntegration` |
| 181 | 0 | function | `getConfigFile` |
| 197 | 0 | function | `getUserSnapshotContent` |
| 269 | 0 | async function | `getClaudeCodeSnapshotContent` |
| 345 | 0 | async function | `getSnapshotScript` |
| 413 | 0 | export async function constant | `createAndSaveSnapshot` |
| 534 | 6 | method/function body | `registerCleanup` |

### `utils/bash/specs/alias.ts`

- Source: `restored-src/src/utils/bash/specs/alias.ts`
- Lines: 14
- Role: Inference: shared utility module for utils/bash/specs.
- Public surface: line 14 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `alias` |
| 14 | 0 | export default | `default` |

### `utils/bash/specs/index.ts`

- Source: `restored-src/src/utils/bash/specs/index.ts`
- Lines: 18
- Role: Inference: shared utility module for utils/bash/specs.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export default | `default` |

### `utils/bash/specs/nohup.ts`

- Source: `restored-src/src/utils/bash/specs/nohup.ts`
- Lines: 13
- Role: Inference: shared utility module for utils/bash/specs.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `nohup` |
| 13 | 0 | export default | `default` |

### `utils/bash/specs/pyright.ts`

- Source: `restored-src/src/utils/bash/specs/pyright.ts`
- Lines: 91
- Role: Inference: shared utility module for utils/bash/specs.
- Public surface: line 3 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export default | `default` |

### `utils/bash/specs/sleep.ts`

- Source: `restored-src/src/utils/bash/specs/sleep.ts`
- Lines: 13
- Role: Inference: shared utility module for utils/bash/specs.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `sleep` |
| 13 | 0 | export default | `default` |

### `utils/bash/specs/srun.ts`

- Source: `restored-src/src/utils/bash/specs/srun.ts`
- Lines: 31
- Role: Inference: shared utility module for utils/bash/specs.
- Public surface: line 31 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `srun` |
| 31 | 0 | export default | `default` |

### `utils/bash/specs/time.ts`

- Source: `restored-src/src/utils/bash/specs/time.ts`
- Lines: 13
- Role: Inference: shared utility module for utils/bash/specs.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `time` |
| 13 | 0 | export default | `default` |

### `utils/bash/specs/timeout.ts`

- Source: `restored-src/src/utils/bash/specs/timeout.ts`
- Lines: 20
- Role: Inference: shared utility module for utils/bash/specs.
- Public surface: line 20 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `timeout` |
| 20 | 0 | export default | `default` |

### `utils/bash/treeSitterAnalysis.ts`

- Source: `restored-src/src/utils/bash/treeSitterAnalysis.ts`
- Lines: 506
- Role: Inference: shared utility module for utils/bash.
- Public surface: line 21 `QuoteContext`; line 30 `CompoundStructure`; line 45 `DangerousPatterns`; line 58 `TreeSitterAnalysis`; line 224 `extractQuoteContext`; line 296 `extractCompoundStructure`; line 421 `hasActualOperatorNodes`; line 448 `extractDangerousPatterns`; line 496 `analyzeCommand`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `TreeSitterNode` |
| 21 | 0 | export type | `QuoteContext` |
| 30 | 0 | export type | `CompoundStructure` |
| 45 | 0 | export type | `DangerousPatterns` |
| 58 | 0 | export type | `TreeSitterAnalysis` |
| 66 | 0 | type | `QuoteSpans` |
| 88 | 0 | function | `collectQuoteSpans` |
| 224 | 0 | export function | `extractQuoteContext` |
| 296 | 0 | export function | `extractCompoundStructure` |
| 421 | 0 | export function | `hasActualOperatorNodes` |
| 448 | 0 | export function | `extractDangerousPatterns` |
| 496 | 0 | export function | `analyzeCommand` |

### `utils/betas.ts`

- Source: `restored-src/src/utils/betas.ts`
- Lines: 434
- Role: Inference: shared utility module for utils.
- Public surface: line 64 `filterAllowedSdkBetas`; line 92 `modelSupportsISP`; line 125 `modelSupportsContextManagement`; line 142 `modelSupportsStructuredOutputs`; line 160 `modelSupportsAutoMode`; line 202 `getToolSearchBetaHeader`; line 215 `shouldIncludeFirstPartyOnlyBetas`; line 227 `shouldUseGlobalCacheScope`; line 234 `getAllModelBetas`; line 371 `getModelBetas`; line 379 `getBedrockExtraBodyParamsBetas`; line 397 `getMergedBetas`; plus 1 more
- Internal dependencies: `relative` (10), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 64 | 0 | export function | `filterAllowedSdkBetas` |
| 92 | 0 | export function | `modelSupportsISP` |
| 125 | 0 | export function | `modelSupportsContextManagement` |
| 142 | 0 | export function | `modelSupportsStructuredOutputs` |
| 160 | 0 | export function | `modelSupportsAutoMode` |
| 202 | 0 | export function | `getToolSearchBetaHeader` |
| 215 | 0 | export function | `shouldIncludeFirstPartyOnlyBetas` |
| 227 | 0 | export function | `shouldUseGlobalCacheScope` |
| 234 | 0 | export function constant | `getAllModelBetas` |
| 371 | 0 | export function constant | `getModelBetas` |
| 379 | 0 | export function constant | `getBedrockExtraBodyParamsBetas` |
| 397 | 0 | export function | `getMergedBetas` |

### `utils/billing.ts`

- Source: `restored-src/src/utils/billing.ts`
- Lines: 78
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `hasConsoleBillingAccess`; line 49 `setMockBillingAccessOverride`; line 53 `hasClaudeAiBillingAccess`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `hasConsoleBillingAccess` |
| 47 | 0 | constant | `mockBillingAccessOverride` |
| 49 | 0 | export function | `setMockBillingAccessOverride` |
| 53 | 0 | export function | `hasClaudeAiBillingAccess` |

### `utils/binaryCheck.ts`

- Source: `restored-src/src/utils/binaryCheck.ts`
- Lines: 53
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `isBinaryInstalled`; line 51 `clearBinaryCache`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `binaryCache` |
| 14 | 0 | export async function | `isBinaryInstalled` |
| 51 | 0 | export function | `clearBinaryCache` |

### `utils/browser.ts`

- Source: `restored-src/src/utils/browser.ts`
- Lines: 68
- Role: Inference: shared utility module for utils.
- Public surface: line 24 `openPath`; line 39 `openBrowser`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | function | `validateUrl` |
| 24 | 0 | export async function | `openPath` |
| 39 | 0 | export async function | `openBrowser` |

### `utils/bufferedWriter.ts`

- Source: `restored-src/src/utils/bufferedWriter.ts`
- Lines: 100
- Role: Inference: shared utility module for utils.
- Public surface: line 3 `BufferedWriter`; line 9 `createBufferedWriter`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | type | `WriteFn` |
| 3 | 0 | export type | `BufferedWriter` |
| 4 | 1 | object function property | `write` |
| 5 | 1 | object function property | `flush` |
| 6 | 1 | object function property | `dispose` |
| 9 | 0 | export function | `createBufferedWriter` |
| 30 | 1 | function | `clearTimer` |
| 37 | 1 | function | `flush` |
| 49 | 1 | function | `scheduleFlush` |
| 60 | 1 | function | `flushDeferred` |
| 75 | 2 | method/function body | `setImmediate` |
| 83 | 2 | method/function body | `write` |

### `utils/bundledMode.ts`

- Source: `restored-src/src/utils/bundledMode.ts`
- Lines: 22
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `isRunningWithBun`; line 16 `isInBundledMode`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `isRunningWithBun` |
| 16 | 0 | export function | `isInBundledMode` |

### `utils/caCerts.ts`

- Source: `restored-src/src/utils/caCerts.ts`
- Lines: 115
- Role: Inference: shared utility module for utils.
- Public surface: line 28 `getCACertificates`; line 112 `clearCACertsCache`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | export function constant | `getCACertificates` |
| 55 | 2 | function constant | `getCACerts` |
| 112 | 0 | export function | `clearCACertsCache` |

### `utils/caCertsConfig.ts`

- Source: `restored-src/src/utils/caCertsConfig.ts`
- Lines: 88
- Role: Inference: shared utility module for utils.
- Public surface: line 34 `applyExtraCACertsFromConfig`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | export function | `applyExtraCACertsFromConfig` |
| 59 | 0 | function | `getExtraCertsPathFromConfig` |

### `utils/cachePaths.ts`

- Source: `restored-src/src/utils/cachePaths.ts`
- Lines: 38
- Role: Inference: shared utility module for utils.
- Public surface: line 25 `CACHE_PATHS`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `paths` |
| 12 | 0 | constant | `MAX_SANITIZED_LENGTH` |
| 13 | 0 | function | `sanitizePath` |
| 21 | 0 | function | `getProjectDir` |
| 25 | 0 | export constant | `CACHE_PATHS` |
| 26 | 1 | object function property | `baseLogs` |
| 27 | 1 | object function property | `errors` |
| 29 | 1 | object function property | `messages` |
| 31 | 1 | object function property | `mcpLogs` |

### `utils/CircularBuffer.ts`

- Source: `restored-src/src/utils/CircularBuffer.ts`
- Lines: 84
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `CircularBuffer`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export class | `CircularBuffer` |
| 10 | 1 | method/function body | `constructor` |
| 18 | 1 | method/function body | `add` |
| 29 | 1 | method/function body | `addAll` |
| 39 | 1 | method/function body | `getRecent` |
| 45 | 3 | function constant | `index` |
| 55 | 1 | method/function body | `toArray` |
| 62 | 3 | function constant | `index` |
| 72 | 1 | method/function body | `clear` |
| 81 | 1 | method/function body | `length` |

### `utils/classifierApprovals.ts`

- Source: `restored-src/src/utils/classifierApprovals.ts`
- Lines: 88
- Role: Inference: shared utility module for utils.
- Public surface: line 19 `setClassifierApproval`; line 32 `getClassifierApproval`; line 41 `setYoloClassifierApproval`; line 51 `getYoloClassifierApproval`; line 62 `setClassifierChecking`; line 68 `clearClassifierChecking`; line 74 `subscribeClassifierChecking`; line 76 `isClassifierChecking`; line 80 `deleteClassifierApproval`; line 84 `clearClassifierApprovals`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `ClassifierApproval` |
| 15 | 0 | constant | `CLASSIFIER_APPROVALS` |
| 19 | 0 | export function | `setClassifierApproval` |
| 32 | 0 | export function | `getClassifierApproval` |
| 41 | 0 | export function | `setYoloClassifierApproval` |
| 51 | 0 | export function | `getYoloClassifierApproval` |
| 62 | 0 | export function | `setClassifierChecking` |
| 68 | 0 | export function | `clearClassifierChecking` |
| 74 | 0 | export constant | `subscribeClassifierChecking` |
| 76 | 0 | export function | `isClassifierChecking` |
| 80 | 0 | export function | `deleteClassifierApproval` |
| 84 | 0 | export function | `clearClassifierApprovals` |

### `utils/classifierApprovalsHook.ts`

- Source: `restored-src/src/utils/classifierApprovalsHook.ts`
- Lines: 17
- Role: Inference: React component or UI helper for utils.
- Public surface: line 13 `useIsClassifierChecking`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `useIsClassifierChecking` |

### `utils/claudeCodeHints.ts`

- Source: `restored-src/src/utils/claudeCodeHints.ts`
- Lines: 193
- Role: Inference: shared utility module for utils.
- Public surface: line 21 `ClaudeCodeHintType`; line 23 `ClaudeCodeHint`; line 72 `extractClaudeCodeHints`; line 155 `setPendingHint`; line 162 `clearPendingHint`; line 170 `markShownThisSession`; line 174 `subscribeToPendingHint`; line 176 `getPendingHintSnapshot`; line 180 `hasShownHintThisSession`; line 185 `_resetClaudeCodeHintStore`; line 190 `_test`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export type | `ClaudeCodeHintType` |
| 23 | 0 | export type | `ClaudeCodeHint` |
| 42 | 0 | constant | `SUPPORTED_VERSIONS` |
| 72 | 0 | export function | `extractClaudeCodeHints` |
| 155 | 0 | export function | `setPendingHint` |
| 162 | 0 | export function | `clearPendingHint` |
| 170 | 0 | export function | `markShownThisSession` |
| 174 | 0 | export constant | `subscribeToPendingHint` |
| 176 | 0 | export function | `getPendingHintSnapshot` |
| 180 | 0 | export function | `hasShownHintThisSession` |
| 185 | 0 | export function | `_resetClaudeCodeHintStore` |
| 190 | 0 | export constant | `_test` |

### `utils/claudeDesktop.ts`

- Source: `restored-src/src/utils/claudeDesktop.ts`
- Lines: 152
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `getClaudeDesktopConfigPath`; line 98 `readClaudeDesktopMcpServers`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `McpServerConfig` |
| 13 | 0 | export async function | `getClaudeDesktopConfigPath` |
| 98 | 0 | export async function | `readClaudeDesktopMcpServers` |
| 126 | 2 | function constant | `mcpServers` |

### `utils/claudeInChrome/chromeNativeHost.ts`

- Source: `restored-src/src/utils/claudeInChrome/chromeNativeHost.ts`
- Lines: 527
- Role: Inference: shared utility module for utils/claudeInChrome.
- Public surface: line 50 `sendChromeMessage`; line 59 `runChromeNativeHost`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | constant | `VERSION` |
| 27 | 0 | constant | `MAX_MESSAGE_SIZE` |
| 29 | 0 | constant | `LOG_FILE` |
| 34 | 0 | function | `log` |
| 50 | 0 | export function | `sendChromeMessage` |
| 59 | 0 | export async function | `runChromeNativeHost` |
| 84 | 0 | constant | `messageSchema` |
| 92 | 0 | type | `ToolRequest` |
| 97 | 0 | type | `McpClient` |
| 103 | 0 | class | `ChromeNativeHost` |
| 110 | 1 | method/function body | `start` |
| 440 | 0 | class | `ChromeMessageReader` |

### `utils/claudeInChrome/common.ts`

- Source: `restored-src/src/utils/claudeInChrome/common.ts`
- Lines: 540
- Role: Inference: shared utility module for utils/claudeInChrome.
- Public surface: line 12 `CLAUDE_IN_CHROME_MCP_SERVER_NAME`; line 15 `ChromiumBrowser`; line 39 `CHROMIUM_BROWSERS`; line 219 `BROWSER_DETECTION_ORDER`; line 232 `getAllBrowserDataPaths`; line 280 `getAllNativeMessagingHostsDirs`; line 322 `getAllWindowsRegistryKeys`; line 345 `detectAvailableBrowser`; line 411 `isClaudeInChromeMCPServer`; line 418 `trackClaudeInChromeTabId`; line 425 `isTrackedClaudeInChromeTabId`; line 429 `openInChrome`; plus 3 more
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export constant | `CLAUDE_IN_CHROME_MCP_SERVER_NAME` |
| 39 | 0 | export constant | `CHROMIUM_BROWSERS` |
| 219 | 0 | export constant | `BROWSER_DETECTION_ORDER` |
| 232 | 0 | export function | `getAllBrowserDataPaths` |
| 280 | 0 | export function | `getAllNativeMessagingHostsDirs` |
| 322 | 0 | export function | `getAllWindowsRegistryKeys` |
| 345 | 0 | export async function | `detectAvailableBrowser` |
| 411 | 0 | export function | `isClaudeInChromeMCPServer` |
| 418 | 0 | export function | `trackClaudeInChromeTabId` |
| 425 | 0 | export function | `isTrackedClaudeInChromeTabId` |
| 429 | 0 | export async function | `openInChrome` |
| 474 | 0 | export function | `getSocketDir` |

### `utils/claudeInChrome/mcpServer.ts`

- Source: `restored-src/src/utils/claudeInChrome/mcpServer.ts`
- Lines: 293
- Role: Inference: shared utility module for utils/claudeInChrome.
- Public surface: line 85 `createChromeContext`; line 248 `runClaudeInChromeMcpServer`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `ClaudeForChromeContext` |
| 4 | 1 | type | `Logger` |
| 24 | 0 | constant | `EXTENSION_DOWNLOAD_URL` |
| 25 | 0 | constant | `BUG_REPORT_URL` |
| 30 | 0 | constant | `SAFE_BRIDGE_STRING_KEYS` |
| 36 | 0 | constant | `PERMISSION_MODES` |
| 42 | 0 | function | `isPermissionMode` |
| 51 | 0 | function | `getChromeBridgeUrl` |
| 74 | 0 | function | `isLocalBridge` |
| 85 | 0 | export function | `createChromeContext` |
| 248 | 0 | export async function | `runClaudeInChromeMcpServer` |
| 277 | 0 | class | `DebugLogger` |

### `utils/claudeInChrome/prompt.ts`

- Source: `restored-src/src/utils/claudeInChrome/prompt.ts`
- Lines: 83
- Role: Inference: shared utility module for utils/claudeInChrome.
- Public surface: line 1 `BASE_CHROME_PROMPT`; line 53 `CHROME_TOOL_SEARCH_INSTRUCTIONS`; line 68 `getChromeSystemPrompt`; line 76 `CLAUDE_IN_CHROME_SKILL_HINT`; line 83 `CLAUDE_IN_CHROME_SKILL_HINT_WITH_WEBBROWSER`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `BASE_CHROME_PROMPT` |
| 53 | 0 | export constant | `CHROME_TOOL_SEARCH_INSTRUCTIONS` |
| 68 | 0 | export function | `getChromeSystemPrompt` |
| 76 | 0 | export constant | `CLAUDE_IN_CHROME_SKILL_HINT` |
| 83 | 0 | export constant | `CLAUDE_IN_CHROME_SKILL_HINT_WITH_WEBBROWSER` |

### `utils/claudeInChrome/setup.ts`

- Source: `restored-src/src/utils/claudeInChrome/setup.ts`
- Lines: 400
- Role: Inference: shared utility module for utils/claudeInChrome.
- Public surface: line 39 `shouldEnableClaudeInChrome`; line 72 `shouldAutoEnableClaudeInChrome`; line 91 `setupClaudeInChrome`; line 191 `installChromeNativeHostManifest`; line 391 `isChromeExtensionInstalled`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | constant | `CHROME_EXTENSION_RECONNECT_URL` |
| 36 | 0 | constant | `NATIVE_HOST_IDENTIFIER` |
| 37 | 0 | constant | `NATIVE_HOST_MANIFEST_NAME` |
| 39 | 0 | export function | `shouldEnableClaudeInChrome` |
| 70 | 0 | constant | `shouldAutoEnable` |
| 72 | 0 | export function | `shouldAutoEnableClaudeInChrome` |
| 91 | 0 | export function | `setupClaudeInChrome` |
| 177 | 0 | function | `getNativeMessagingHostsDirs` |
| 191 | 0 | export async function | `installChromeNativeHostManifest` |
| 271 | 0 | function | `registerWindowsNativeHosts` |
| 308 | 0 | async function | `createWrapperScript` |
| 391 | 0 | export async function | `isChromeExtensionInstalled` |

### `utils/claudeInChrome/setupPortable.ts`

- Source: `restored-src/src/utils/claudeInChrome/setupPortable.ts`
- Lines: 233
- Role: Inference: shared utility module for utils/claudeInChrome.
- Public surface: line 6 `CHROME_EXTENSION_URL`; line 21 `ChromiumBrowser`; line 30 `BrowserPath`; line 97 `getAllBrowserDataPathsPortable`; line 147 `detectExtensionInstallationPortable`; line 218 `isChromeExtensionInstalledPortable`; line 230 `isChromeExtensionInstalled`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export constant | `CHROME_EXTENSION_URL` |
| 9 | 0 | constant | `PROD_EXTENSION_ID` |
| 11 | 0 | constant | `DEV_EXTENSION_ID` |
| 12 | 0 | constant | `ANT_EXTENSION_ID` |
| 21 | 0 | export type | `ChromiumBrowser` |
| 30 | 0 | export type | `BrowserPath` |
| 35 | 0 | type | `Logger` |
| 48 | 0 | type | `BrowserDataConfig` |
| 97 | 0 | export function | `getAllBrowserDataPathsPortable` |
| 147 | 0 | export async function | `detectExtensionInstallationPortable` |
| 218 | 0 | export async function | `isChromeExtensionInstalledPortable` |
| 230 | 0 | export function | `isChromeExtensionInstalled` |

### `utils/claudeInChrome/toolRendering.tsx`

- Source: `restored-src/src/utils/claudeInChrome/toolRendering.tsx`
- Lines: 261
- Role: Inference: Ink/React UI surface for utils/claudeInChrome.
- Public surface: line 9 `Tool`; line 15 `ChromeToolName`; line 149 `renderChromeToolResultMessage`; line 221 `getClaudeInChromeMCPToolOverrides`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type re-export | `Tool` |
| 15 | 0 | export type | `ChromeToolName` |
| 16 | 0 | constant | `CHROME_EXTENSION_FOCUS_TAB_URL_BASE` |
| 17 | 0 | function | `renderChromeToolUseMessage` |
| 124 | 0 | function | `renderChromeViewTabLink` |
| 149 | 0 | export function | `renderChromeToolResultMessage` |
| 221 | 0 | export function | `getClaudeInChromeMCPToolOverrides` |
| 222 | 1 | object function property | `userFacingName` |
| 226 | 1 | object function property | `renderToolUseTag` |
| 232 | 2 | method/function body | `userFacingName` |
| 244 | 2 | method/function body | `renderToolUseTag` |
| 259 | 0 | function | `isMCPToolResult` |

### `utils/claudemd.ts`

- Source: `restored-src/src/utils/claudemd.ts`
- Lines: 1479
- Role: Inference: shared utility module for utils.
- Public surface: line 92 `MAX_MEMORY_CHARACTER_COUNT`; line 229 `MemoryFileInfo`; line 292 `stripHtmlComments`; line 618 `processMemoryFile`; line 697 `processMdRules`; line 790 `getMemoryFiles`; line 1119 `clearMemoryFileCaches`; line 1124 `resetGetMemoryFilesCache`; line 1132 `getLargeMemoryFiles`; line 1142 `filterInjectedMemoryFiles`; line 1153 `getClaudeMds`; line 1205 `getManagedAndUserConditionalRules`; plus 9 more
- Internal dependencies: `relative` (21), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 82 | 0 | constant | `teamMemPaths` |
| 87 | 0 | constant | `hasLoggedInitialLoad` |
| 89 | 0 | constant | `MEMORY_INSTRUCTION_PROMPT` |
| 92 | 0 | export constant | `MAX_MEMORY_CHARACTER_COUNT` |
| 96 | 0 | constant | `TEXT_FILE_EXTENSIONS` |
| 229 | 0 | export type | `MemoryFileInfo` |
| 245 | 0 | function | `pathInOriginalCwd` |
| 254 | 0 | function | `parseFrontmatterPaths` |
| 292 | 2 | export function | `stripHtmlComments` |
| 618 | 3 | export async function | `processMemoryFile` |
| 697 | 3 | export async function | `processMdRules` |
| 1399 | 3 | export type | `ExternalClaudeMdInclude` |

### `utils/cleanup.ts`

- Source: `restored-src/src/utils/cleanup.ts`
- Lines: 602
- Role: Inference: shared utility module for utils.
- Public surface: line 33 `CleanupResult`; line 38 `addCleanupResults`; line 48 `convertFileNameToDate`; line 93 `cleanupOldMessageFiles`; line 155 `cleanupOldSessionFiles`; line 300 `cleanupOldPlanFiles`; line 305 `cleanupOldFileHistoryBackups`; line 350 `cleanupOldSessionEnvDirs`; line 396 `cleanupOldDebugLogs`; line 438 `cleanupNpmCacheForAnthropicPackages`; line 543 `cleanupOldVersionsThrottled`; line 575 `cleanupOldMessageFilesInBackground`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | export type | `CleanupResult` |
| 38 | 0 | export function | `addCleanupResults` |
| 48 | 0 | export function | `convertFileNameToDate` |
| 93 | 0 | export async function | `cleanupOldMessageFiles` |
| 155 | 0 | export async function | `cleanupOldSessionFiles` |
| 300 | 0 | export function | `cleanupOldPlanFiles` |
| 305 | 0 | export async function | `cleanupOldFileHistoryBackups` |
| 350 | 0 | export async function | `cleanupOldSessionEnvDirs` |
| 396 | 0 | export async function | `cleanupOldDebugLogs` |
| 438 | 0 | export async function | `cleanupNpmCacheForAnthropicPackages` |
| 543 | 0 | export async function | `cleanupOldVersionsThrottled` |
| 575 | 0 | export async function | `cleanupOldMessageFilesInBackground` |

### `utils/cleanupRegistry.ts`

- Source: `restored-src/src/utils/cleanupRegistry.ts`
- Lines: 25
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `registerCleanup`; line 23 `runCleanupFunctions`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `cleanupFunctions` |
| 14 | 0 | export function | `registerCleanup` |
| 23 | 0 | export async function | `runCleanupFunctions` |

### `utils/cliArgs.ts`

- Source: `restored-src/src/utils/cliArgs.ts`
- Lines: 60
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `eagerParseCliFlag`; line 49 `extractArgsAfterDoubleDash`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `eagerParseCliFlag` |
| 49 | 0 | export function | `extractArgsAfterDoubleDash` |

### `utils/cliHighlight.ts`

- Source: `restored-src/src/utils/cliHighlight.ts`
- Lines: 54
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `CliHighlight`; line 38 `getCliHighlightPromise`; line 49 `getLanguageName`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `CliHighlight` |
| 23 | 0 | async function | `loadCliHighlight` |
| 38 | 0 | export function | `getCliHighlightPromise` |
| 49 | 0 | export async function | `getLanguageName` |

### `utils/codeIndexing.ts`

- Source: `restored-src/src/utils/codeIndexing.ts`
- Lines: 206
- Role: Inference: shared utility module for utils.
- Public surface: line 12 `CodeIndexingTool`; line 126 `detectCodeIndexingFromCommand`; line 159 `detectCodeIndexingFromMcpTool`; line 196 `detectCodeIndexingFromMcpServerName`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `CodeIndexingTool` |
| 47 | 0 | constant | `CLI_COMMAND_MAPPING` |
| 126 | 0 | export function | `detectCodeIndexingFromCommand` |
| 159 | 0 | export function | `detectCodeIndexingFromMcpTool` |
| 196 | 0 | export function | `detectCodeIndexingFromMcpServerName` |

### `utils/collapseBackgroundBashNotifications.ts`

- Source: `restored-src/src/utils/collapseBackgroundBashNotifications.ts`
- Lines: 84
- Role: Inference: shared utility module for utils.
- Public surface: line 41 `collapseBackgroundBashNotifications`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | function | `isCompletedBackgroundBash` |
| 41 | 0 | export function | `collapseBackgroundBashNotifications` |

### `utils/collapseHookSummaries.ts`

- Source: `restored-src/src/utils/collapseHookSummaries.ts`
- Lines: 59
- Role: Inference: shared utility module for utils.
- Public surface: line 21 `collapseHookSummaries`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | function | `isLabeledHookSummary` |
| 21 | 0 | export function | `collapseHookSummaries` |

### `utils/collapseReadSearch.ts`

- Source: `restored-src/src/utils/collapseReadSearch.ts`
- Lines: 1109
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 47 `SearchOrReadResult`; line 143 `getToolSearchOrReadInfo`; line 244 `getSearchOrReadFromContent`; line 473 `getToolUseIdsFromCollapsedGroup`; line 486 `hasAnyToolInProgress`; line 500 `getDisplayMessageFromCollapsed`; line 762 `collapseReadSearchGroups`; line 961 `getSearchReadSummaryText`; line 1074 `summarizeRecentActivities`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | constant | `teamMemOps` |
| 37 | 0 | constant | `SNIP_TOOL_NAME` |
| 47 | 0 | export type | `SearchOrReadResult` |
| 143 | 0 | export function | `getToolSearchOrReadInfo` |
| 244 | 0 | export function | `getSearchOrReadFromContent` |
| 473 | 0 | export function | `getToolUseIdsFromCollapsedGroup` |
| 486 | 0 | export function | `hasAnyToolInProgress` |
| 500 | 0 | export function | `getDisplayMessageFromCollapsed` |
| 581 | 0 | type | `GroupAccumulator` |
| 762 | 0 | export function | `collapseReadSearchGroups` |
| 961 | 0 | export function | `getSearchReadSummaryText` |
| 1074 | 0 | export function | `summarizeRecentActivities` |

### `utils/collapseTeammateShutdowns.ts`

- Source: `restored-src/src/utils/collapseTeammateShutdowns.ts`
- Lines: 55
- Role: Inference: shared utility module for utils.
- Public surface: line 18 `collapseTeammateShutdowns`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | function | `isTeammateShutdownAttachment` |
| 18 | 0 | export function | `collapseTeammateShutdowns` |

### `utils/combinedAbortSignal.ts`

- Source: `restored-src/src/utils/combinedAbortSignal.ts`
- Lines: 47
- Role: Inference: shared utility module for utils.
- Public surface: line 15 `createCombinedAbortSignal`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `createCombinedAbortSignal` |
| 28 | 1 | function constant | `abortCombined` |
| 40 | 1 | function constant | `cleanup` |

### `utils/commandLifecycle.ts`

- Source: `restored-src/src/utils/commandLifecycle.ts`
- Lines: 21
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `setCommandLifecycleListener`; line 16 `notifyCommandLifecycle`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | type | `CommandLifecycleState` |
| 3 | 0 | type | `CommandLifecycleListener` |
| 8 | 0 | constant | `listener` |
| 10 | 0 | export function | `setCommandLifecycleListener` |
| 16 | 0 | export function | `notifyCommandLifecycle` |

### `utils/commitAttribution.ts`

- Source: `restored-src/src/utils/commitAttribution.ts`
- Lines: 961
- Role: Inference: shared utility module for utils.
- Public surface: line 83 `getAttributionRepoRoot`; line 98 `getRepoClassCached`; line 106 `isInternalModelRepoCached`; line 114 `isInternalModelRepo`; line 135 `sanitizeSurfaceKey`; line 154 `sanitizeModelName`; line 173 `AttributionState`; line 197 `AttributionSummary`; line 207 `FileAttribution`; line 217 `AttributionData`; line 229 `getClientSurface`; line 237 `buildSurfaceKey`; plus 18 more
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 83 | 0 | export function | `getAttributionRepoRoot` |
| 98 | 0 | export function | `getRepoClassCached` |
| 106 | 0 | export function | `isInternalModelRepoCached` |
| 114 | 0 | export constant | `isInternalModelRepo` |
| 135 | 0 | export function | `sanitizeSurfaceKey` |
| 154 | 0 | export function | `sanitizeModelName` |
| 173 | 0 | export type | `AttributionState` |
| 197 | 0 | export type | `AttributionSummary` |
| 207 | 0 | export type | `FileAttribution` |
| 217 | 0 | export type | `AttributionData` |
| 229 | 0 | export function | `getClientSurface` |
| 237 | 0 | export function | `buildSurfaceKey` |

### `utils/completionCache.ts`

- Source: `restored-src/src/utils/completionCache.ts`
- Lines: 166
- Role: Inference: shared utility module for utils.
- Public surface: line 75 `setupShellCompletion`; line 140 `regenerateCompletionCache`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `EOL` |
| 16 | 0 | type | `ShellInfo` |
| 24 | 0 | function | `detectShell` |
| 63 | 0 | function | `formatPathLink` |
| 75 | 0 | export async function | `setupShellCompletion` |
| 140 | 0 | export async function | `regenerateCompletionCache` |

### `utils/computerUse/appNames.ts`

- Source: `restored-src/src/utils/computerUse/appNames.ts`
- Lines: 196
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 168 `filterAppsForDescription`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `InstalledAppLike` |
| 33 | 0 | constant | `PATH_ALLOWLIST` |
| 44 | 0 | constant | `NAME_PATTERN_BLOCKLIST` |
| 59 | 0 | constant | `ALWAYS_KEEP_BUNDLE_IDS` |
| 108 | 0 | constant | `APP_NAME_ALLOWED` |
| 109 | 0 | constant | `APP_NAME_MAX_LEN` |
| 110 | 0 | constant | `APP_NAME_MAX_COUNT` |
| 112 | 0 | function | `isUserFacingPath` |
| 123 | 0 | function | `isNoisyName` |
| 132 | 0 | function | `sanitizeCore` |
| 150 | 0 | function | `sanitizeAppNames` |
| 168 | 0 | export function | `filterAppsForDescription` |

### `utils/computerUse/cleanup.ts`

- Source: `restored-src/src/utils/computerUse/cleanup.ts`
- Lines: 86
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/computerUse.
- Public surface: line 30 `cleanupComputerUseAfterTurn`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `UNHIDE_TIMEOUT_MS` |
| 30 | 0 | export async function | `cleanupComputerUseAfterTurn` |

### `utils/computerUse/common.ts`

- Source: `restored-src/src/utils/computerUse/common.ts`
- Lines: 61
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 4 `COMPUTER_USE_MCP_SERVER_NAME`; line 13 `CLI_HOST_BUNDLE_ID`; line 43 `getTerminalBundleId`; line 54 `CLI_CU_CAPABILITIES`; line 59 `isComputerUseMCPServer`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `COMPUTER_USE_MCP_SERVER_NAME` |
| 13 | 0 | export constant | `CLI_HOST_BUNDLE_ID` |
| 21 | 0 | constant | `TERMINAL_BUNDLE_ID_FALLBACK` |
| 43 | 0 | export function | `getTerminalBundleId` |
| 54 | 0 | export constant | `CLI_CU_CAPABILITIES` |
| 59 | 0 | export function | `isComputerUseMCPServer` |

### `utils/computerUse/computerUseLock.ts`

- Source: `restored-src/src/utils/computerUse/computerUseLock.ts`
- Lines: 215
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 22 `AcquireResult`; line 26 `CheckResult`; line 110 `checkComputerUseLock`; line 130 `isLockHeldLocally`; line 148 `tryAcquireComputerUseLock`; line 202 `releaseComputerUseLock`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `LOCK_FILENAME` |
| 14 | 0 | constant | `unregisterCleanup` |
| 16 | 0 | type | `ComputerUseLock` |
| 22 | 0 | export type | `AcquireResult` |
| 26 | 0 | export type | `CheckResult` |
| 31 | 0 | constant | `FRESH` |
| 32 | 0 | constant | `REENTRANT` |
| 34 | 0 | function | `isComputerUseLock` |
| 110 | 0 | export async function | `checkComputerUseLock` |
| 130 | 0 | export function | `isLockHeldLocally` |
| 148 | 0 | export async function | `tryAcquireComputerUseLock` |
| 202 | 0 | export async function | `releaseComputerUseLock` |

### `utils/computerUse/drainRunLoop.ts`

- Source: `restored-src/src/utils/computerUse/drainRunLoop.ts`
- Lines: 79
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 54 `retainPump`; line 55 `releasePump`; line 61 `drainRunLoop`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | constant | `pending` |
| 20 | 0 | function | `drainTick` |
| 24 | 0 | function | `retain` |
| 32 | 0 | function | `release` |
| 42 | 0 | constant | `TIMEOUT_MS` |
| 44 | 0 | function | `timeoutReject` |
| 54 | 0 | export constant | `retainPump` |
| 55 | 0 | export constant | `releasePump` |
| 61 | 0 | export async function | `drainRunLoop` |

### `utils/computerUse/escHotkey.ts`

- Source: `restored-src/src/utils/computerUse/escHotkey.ts`
- Lines: 54
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 25 `registerEscHotkey`; line 40 `unregisterEscHotkey`; line 51 `notifyExpectedEscape`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `registered` |
| 25 | 0 | export function | `registerEscHotkey` |
| 40 | 0 | export function | `unregisterEscHotkey` |
| 51 | 0 | export function | `notifyExpectedEscape` |

### `utils/computerUse/executor.ts`

- Source: `restored-src/src/utils/computerUse/executor.ts`
- Lines: 658
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 259 `createCliExecutor`; line 652 `unhideComputerUseApps`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 57 | 0 | constant | `SCREENSHOT_JPEG_QUALITY` |
| 60 | 0 | function | `computeTargetDims` |
| 70 | 0 | async function | `readClipboardViaPbpaste` |
| 80 | 0 | async function | `writeClipboardViaPbcopy` |
| 90 | 0 | type | `Input` |
| 97 | 0 | function | `isBareEscape` |
| 111 | 0 | constant | `MOVE_SETTLE_MS` |
| 113 | 0 | async function | `moveAndSettle` |
| 131 | 0 | async function | `releasePressed` |
| 150 | 0 | async function | `withModifiers` |
| 259 | 0 | export function | `createCliExecutor` |
| 652 | 0 | export async function | `unhideComputerUseApps` |

### `utils/computerUse/gates.ts`

- Source: `restored-src/src/utils/computerUse/gates.ts`
- Lines: 72
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 45 `getChicagoEnabled`; line 60 `getChicagoSubGates`; line 69 `getChicagoCoordinateMode`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `ChicagoConfig` |
| 12 | 0 | constant | `DEFAULTS` |
| 26 | 0 | function | `readConfig` |
| 39 | 0 | function | `hasRequiredSubscription` |
| 45 | 0 | export function | `getChicagoEnabled` |
| 60 | 0 | export function | `getChicagoSubGates` |
| 69 | 0 | export function | `getChicagoCoordinateMode` |

### `utils/computerUse/hostAdapter.ts`

- Source: `restored-src/src/utils/computerUse/hostAdapter.ts`
- Lines: 69
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 38 `getComputerUseHostAdapter`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | class | `DebugLogger` |
| 13 | 1 | method/function body | `silly` |
| 16 | 1 | method/function body | `debug` |
| 19 | 1 | method/function body | `info` |
| 22 | 1 | method/function body | `warn` |
| 25 | 1 | method/function body | `error` |
| 38 | 0 | export function | `getComputerUseHostAdapter` |
| 44 | 3 | object function property | `getMouseAnimationEnabled` |
| 47 | 2 | object function property | `ensureOsPermissions` |
| 55 | 2 | object function property | `isDisabled` |
| 58 | 2 | object function property | `getAutoUnhideEnabled` |
| 66 | 2 | object function property | `cropRawPatch` |

### `utils/computerUse/inputLoader.ts`

- Source: `restored-src/src/utils/computerUse/inputLoader.ts`
- Lines: 30
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 22 `requireComputerUseInput`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export function | `requireComputerUseInput` |

### `utils/computerUse/mcpServer.ts`

- Source: `restored-src/src/utils/computerUse/mcpServer.ts`
- Lines: 106
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 60 `createComputerUseMcpServerForCli`; line 85 `runComputerUseMcpServer`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | constant | `APP_ENUM_TIMEOUT_MS` |
| 25 | 0 | async function | `tryGetInstalledAppNames` |
| 60 | 0 | export async function | `createComputerUseMcpServerForCli` |
| 85 | 0 | export async function | `runComputerUseMcpServer` |
| 93 | 1 | async function constant | `shutdownAndExit` |

### `utils/computerUse/setup.ts`

- Source: `restored-src/src/utils/computerUse/setup.ts`
- Lines: 53
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 23 `setupComputerUseMCP`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export function | `setupComputerUseMCP` |

### `utils/computerUse/swiftLoader.ts`

- Source: `restored-src/src/utils/computerUse/swiftLoader.ts`
- Lines: 23
- Role: Inference: shared utility module for utils/computerUse.
- Public surface: line 15 `requireComputerUseSwift`; line 23 `ComputerUseAPI`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `requireComputerUseSwift` |
| 23 | 0 | type re-export | `ComputerUseAPI` |

### `utils/computerUse/toolRendering.tsx`

- Source: `restored-src/src/utils/computerUse/toolRendering.tsx`
- Lines: 124
- Role: Inference: Ink/React UI surface for utils/computerUse.
- Public surface: line 43 `getComputerUseMCPRenderingOverrides`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `CuToolInput` |
| 18 | 0 | function | `fmtCoord` |
| 21 | 0 | constant | `RESULT_SUMMARY` |
| 43 | 0 | export function | `getComputerUseMCPRenderingOverrides` |
| 44 | 1 | object function property | `userFacingName` |
| 53 | 2 | method/function body | `userFacingName` |
| 59 | 2 | method/function body | `renderToolUseMessage` |

### `utils/computerUse/wrapper.tsx`

- Source: `restored-src/src/utils/computerUse/wrapper.tsx`
- Lines: 335
- Role: Inference: Ink/React UI surface for utils/computerUse.
- Public surface: line 59 `buildSessionContext`; line 248 `getComputerUseMCPToolOverrides`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | type | `CallOverride` |
| 31 | 0 | type | `Binding` |
| 33 | 1 | object function property | `dispatch` |
| 51 | 0 | function | `tuc` |
| 56 | 0 | function | `formatLockHeld` |
| 59 | 0 | export function | `buildSessionContext` |
| 62 | 2 | object function property | `getAllowedApps` |
| 230 | 0 | function | `getOrBind` |
| 245 | 0 | type | `ComputerUseMCPToolOverrides` |
| 248 | 0 | export function | `getComputerUseMCPToolOverrides` |
| 249 | 1 | async function constant | `call` |
| 296 | 0 | async function | `runPermissionDialog` |

### `utils/concurrentSessions.ts`

- Source: `restored-src/src/utils/concurrentSessions.ts`
- Lines: 204
- Role: Inference: shared utility module for utils.
- Public surface: line 18 `SessionKind`; line 19 `SessionStatus`; line 44 `isBgSession`; line 59 `registerSession`; line 131 `updateSessionName`; line 144 `updateSessionBridgeId`; line 155 `updateSessionActivity`; line 168 `countConcurrentSessions`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `SessionKind` |
| 19 | 0 | export type | `SessionStatus` |
| 21 | 0 | function | `getSessionsDir` |
| 31 | 0 | function | `envSessionKind` |
| 44 | 0 | export function | `isBgSession` |
| 59 | 0 | export async function | `registerSession` |
| 66 | 1 | method/function body | `registerCleanup` |
| 116 | 0 | async function | `updatePidFile` |
| 131 | 0 | export async function | `updateSessionName` |
| 144 | 0 | export async function | `updateSessionBridgeId` |
| 155 | 0 | export async function | `updateSessionActivity` |
| 168 | 0 | export async function | `countConcurrentSessions` |

### `utils/config.ts`

- Source: `restored-src/src/utils/config.ts`
- Lines: 1817
- Role: Inference: shared utility module for utils.
- Public surface: line 54 `PastedContent`; line 64 `SerializedStructuredHistoryEntry`; line 69 `HistoryEntry`; line 74 `ReleaseChannel`; line 76 `ProjectConfig`; line 150 `InstallMethod`; line 152 `EDITOR_MODES`; line 152 `NOTIFICATION_CHANNELS`; line 159 `NotificationChannel`; line 161 `AccountInfo`; line 177 `EditorMode`; line 179 `DiffTool`; plus 35 more
- Internal dependencies: `relative` (31)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 54 | 0 | export type | `PastedContent` |
| 64 | 0 | export interface | `SerializedStructuredHistoryEntry` |
| 69 | 0 | export interface | `HistoryEntry` |
| 74 | 0 | export type | `ReleaseChannel` |
| 76 | 0 | export type | `ProjectConfig` |
| 150 | 0 | export type | `InstallMethod` |
| 159 | 0 | export type | `NotificationChannel` |
| 161 | 0 | export type | `AccountInfo` |
| 177 | 0 | export type | `EditorMode` |
| 179 | 0 | export type | `DiffTool` |
| 181 | 0 | export type | `OutputStyle` |
| 183 | 0 | export type | `GlobalConfig` |

### `utils/configConstants.ts`

- Source: `restored-src/src/utils/configConstants.ts`
- Lines: 21
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `NOTIFICATION_CHANNELS`; line 15 `EDITOR_MODES`; line 21 `TEAMMATE_MODES`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `NOTIFICATION_CHANNELS` |
| 15 | 0 | export constant | `EDITOR_MODES` |
| 21 | 0 | export constant | `TEAMMATE_MODES` |

### `utils/contentArray.ts`

- Source: `restored-src/src/utils/contentArray.ts`
- Lines: 51
- Role: Inference: shared utility module for utils.
- Public surface: line 21 `insertBlockAfterToolResults`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export function | `insertBlockAfterToolResults` |

### `utils/context.ts`

- Source: `restored-src/src/utils/context.ts`
- Lines: 221
- Role: Inference: shared utility module for utils.
- Public surface: line 9 `MODEL_CONTEXT_WINDOW_DEFAULT`; line 12 `COMPACT_MAX_OUTPUT_TOKENS`; line 24 `CAPPED_DEFAULT_MAX_TOKENS`; line 25 `ESCALATED_MAX_TOKENS`; line 31 `is1mContextDisabled`; line 35 `has1mContext`; line 43 `modelSupports1M`; line 51 `getContextWindowForModel`; line 100 `getSonnet1mExpTreatmentEnabled`; line 118 `calculateContextPercentages`; line 149 `getModelMaxOutputTokens`; line 219 `getMaxThinkingTokensForModel`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export constant | `MODEL_CONTEXT_WINDOW_DEFAULT` |
| 12 | 0 | export constant | `COMPACT_MAX_OUTPUT_TOKENS` |
| 24 | 0 | export constant | `CAPPED_DEFAULT_MAX_TOKENS` |
| 25 | 0 | export constant | `ESCALATED_MAX_TOKENS` |
| 31 | 0 | export function | `is1mContextDisabled` |
| 35 | 0 | export function | `has1mContext` |
| 43 | 0 | export function | `modelSupports1M` |
| 51 | 0 | export function | `getContextWindowForModel` |
| 100 | 0 | export function | `getSonnet1mExpTreatmentEnabled` |
| 118 | 0 | export function | `calculateContextPercentages` |
| 149 | 0 | export function | `getModelMaxOutputTokens` |
| 219 | 0 | export function | `getMaxThinkingTokensForModel` |

### `utils/contextAnalysis.ts`

- Source: `restored-src/src/utils/contextAnalysis.ts`
- Lines: 272
- Role: Inference: shared utility module for utils.
- Public surface: line 27 `analyzeContext`; line 195 `tokenStatsToStatsigMetrics`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `TokenStats` |
| 27 | 0 | export function | `analyzeContext` |
| 99 | 0 | function | `processBlock` |
| 191 | 0 | function | `increment` |
| 195 | 0 | export function | `tokenStatsToStatsigMetrics` |

### `utils/contextSuggestions.ts`

- Source: `restored-src/src/utils/contextSuggestions.ts`
- Lines: 235
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 11 `SuggestionSeverity`; line 13 `ContextSuggestion`; line 31 `generateContextSuggestions`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `SuggestionSeverity` |
| 13 | 0 | export type | `ContextSuggestion` |
| 22 | 0 | constant | `LARGE_TOOL_RESULT_PERCENT` |
| 23 | 0 | constant | `LARGE_TOOL_RESULT_TOKENS` |
| 24 | 0 | constant | `READ_BLOAT_PERCENT` |
| 25 | 0 | constant | `NEAR_CAPACITY_PERCENT` |
| 26 | 0 | constant | `MEMORY_HIGH_PERCENT` |
| 27 | 0 | constant | `MEMORY_HIGH_TOKENS` |
| 31 | 0 | export function | `generateContextSuggestions` |
| 55 | 0 | function | `checkNearCapacity` |
| 70 | 0 | function | `checkLargeToolResults` |
| 98 | 0 | function | `getLargeToolSuggestion` |

### `utils/controlMessageCompat.ts`

- Source: `restored-src/src/utils/controlMessageCompat.ts`
- Lines: 32
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `normalizeControlMessageKeys`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `normalizeControlMessageKeys` |

### `utils/conversationRecovery.ts`

- Source: `restored-src/src/utils/conversationRecovery.ts`
- Lines: 597
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 134 `TeleportRemoteResponse`; line 139 `TurnInterruptionState`; line 143 `DeserializeResult`; line 154 `deserializeMessages`; line 164 `deserializeMessagesWithInterruptDetection`; line 382 `restoreSkillStateFromMessages`; line 416 `loadMessagesFromJsonlPath`; line 456 `loadConversationForResume`
- Internal dependencies: `relative` (16), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 55 | 0 | constant | `BRIEF_TOOL_NAME` |
| 61 | 0 | constant | `LEGACY_BRIEF_TOOL_NAME` |
| 67 | 0 | constant | `SEND_USER_FILE_TOOL_NAME` |
| 134 | 0 | export type | `TeleportRemoteResponse` |
| 139 | 0 | export type | `TurnInterruptionState` |
| 143 | 0 | export type | `DeserializeResult` |
| 154 | 0 | export function | `deserializeMessages` |
| 164 | 0 | export function | `deserializeMessagesWithInterruptDetection` |
| 258 | 0 | type | `InternalInterruptionState` |
| 382 | 0 | export function | `restoreSkillStateFromMessages` |
| 416 | 0 | export async function | `loadMessagesFromJsonlPath` |
| 456 | 0 | export async function | `loadConversationForResume` |

### `utils/cron.ts`

- Source: `restored-src/src/utils/cron.ts`
- Lines: 308
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `CronFields`; line 83 `parseCronExpression`; line 119 `computeNextCronRun`; line 218 `cronToHuman`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `CronFields` |
| 18 | 0 | type | `FieldRange` |
| 20 | 0 | constant | `FIELD_RANGES` |
| 31 | 0 | function | `expandField` |
| 83 | 0 | export function | `parseCronExpression` |
| 119 | 0 | export function | `computeNextCronRun` |
| 190 | 0 | constant | `DAY_NAMES` |
| 200 | 0 | function | `formatLocalTime` |
| 207 | 0 | function | `formatUtcTimeAsLocal` |
| 218 | 0 | export function | `cronToHuman` |
| 292 | 3 | function constant | `daysToAdd` |

### `utils/cronJitterConfig.ts`

- Source: `restored-src/src/utils/cronJitterConfig.ts`
- Lines: 75
- Role: Inference: shared utility module for utils.
- Public surface: line 67 `getCronJitterConfig`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `CronJitterConfig` |
| 24 | 0 | constant | `JITTER_CONFIG_REFRESH_MS` |
| 35 | 0 | constant | `HALF_HOUR_MS` |
| 36 | 0 | constant | `THIRTY_DAYS_MS` |
| 37 | 0 | constant | `cronJitterConfigSchema` |
| 67 | 0 | export function | `getCronJitterConfig` |

### `utils/cronScheduler.ts`

- Source: `restored-src/src/utils/cronScheduler.ts`
- Lines: 565
- Role: Inference: shared utility module for utils.
- Public surface: line 53 `isRecurringTaskAged`; line 130 `CronScheduler`; line 142 `createCronScheduler`; line 542 `buildMissedTaskNotification`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 22 | 1 | type | `CronJitterConfig` |
| 23 | 1 | type | `CronTask` |
| 40 | 0 | constant | `CHECK_INTERVAL_MS` |
| 41 | 0 | constant | `FILE_STABILITY_MS` |
| 44 | 0 | constant | `LOCK_PROBE_INTERVAL_MS` |
| 53 | 0 | export function | `isRecurringTaskAged` |
| 62 | 0 | type | `CronSchedulerOptions` |
| 64 | 1 | object function property | `onFire` |
| 130 | 0 | export type | `CronScheduler` |
| 142 | 0 | export function | `createCronScheduler` |
| 542 | 0 | export function | `buildMissedTaskNotification` |

### `utils/cronTasks.ts`

- Source: `restored-src/src/utils/cronTasks.ts`
- Lines: 458
- Role: Inference: shared utility module for utils.
- Public surface: line 30 `CronTask`; line 81 `getCronFilePath`; line 91 `readCronTasks`; line 146 `hasCronTasksSync`; line 165 `writeCronTasks`; line 194 `addCronTask`; line 231 `removeCronTasks`; line 261 `markCronTasksFired`; line 288 `listAllCronTasks`; line 302 `nextCronRunMs`; line 315 `CronJitterConfig`; line 348 `DEFAULT_CRON_JITTER_CONFIG`; plus 3 more
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export type | `CronTask` |
| 81 | 0 | export function | `getCronFilePath` |
| 91 | 0 | export async function | `readCronTasks` |
| 146 | 0 | export function | `hasCronTasksSync` |
| 165 | 0 | export async function | `writeCronTasks` |
| 194 | 0 | export async function | `addCronTask` |
| 231 | 0 | export async function | `removeCronTasks` |
| 261 | 0 | export async function | `markCronTasksFired` |
| 288 | 0 | export async function | `listAllCronTasks` |
| 302 | 0 | export function | `nextCronRunMs` |
| 315 | 0 | export type | `CronJitterConfig` |
| 348 | 0 | export constant | `DEFAULT_CRON_JITTER_CONFIG` |

### `utils/cronTasksLock.ts`

- Source: `restored-src/src/utils/cronTasksLock.ts`
- Lines: 195
- Role: Inference: shared utility module for utils.
- Public surface: line 40 `SchedulerLockOptions`; line 111 `tryAcquireSchedulerLock`; line 178 `releaseSchedulerLock`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `LOCK_FILE_REL` |
| 25 | 0 | constant | `schedulerLockSchema` |
| 32 | 0 | type | `SchedulerLock` |
| 40 | 0 | export type | `SchedulerLockOptions` |
| 45 | 0 | constant | `unregisterCleanup` |
| 49 | 0 | function | `getLockPath` |
| 53 | 0 | async function | `readLock` |
| 64 | 0 | async function | `tryCreateExclusive` |
| 93 | 0 | function | `registerLockCleanup` |
| 111 | 0 | export async function | `tryAcquireSchedulerLock` |
| 178 | 0 | export async function | `releaseSchedulerLock` |

### `utils/crossProjectResume.ts`

- Source: `restored-src/src/utils/crossProjectResume.ts`
- Lines: 75
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `CrossProjectResumeResult`; line 30 `checkCrossProjectResume`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `CrossProjectResumeResult` |
| 30 | 0 | export function | `checkCrossProjectResume` |

### `utils/crypto.ts`

- Source: `restored-src/src/utils/crypto.ts`
- Lines: 13
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `randomUUID`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | re-export | `randomUUID` |

### `utils/Cursor.ts`

- Source: `restored-src/src/utils/Cursor.ts`
- Lines: 1530
- Role: Inference: shared utility module for utils.
- Public surface: line 26 `pushToKillRing`; line 51 `getLastKill`; line 55 `getKillRingItem`; line 62 `getKillRingSize`; line 66 `clearKillRing`; line 75 `resetKillAccumulation`; line 80 `recordYank`; line 87 `canYankPop`; line 91 `yankPop`; line 105 `updateYankLength`; line 109 `resetYankState`; line 134 `VIM_WORD_CHAR_REGEX`; plus 6 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | export function | `pushToKillRing` |
| 51 | 0 | export function | `getLastKill` |
| 55 | 0 | export function | `getKillRingItem` |
| 62 | 0 | export function | `getKillRingSize` |
| 66 | 0 | export function | `clearKillRing` |
| 75 | 0 | export function | `resetKillAccumulation` |
| 80 | 0 | export function | `recordYank` |
| 87 | 0 | export function | `canYankPop` |
| 91 | 0 | export function | `yankPop` |
| 105 | 0 | export function | `updateYankLength` |
| 151 | 0 | export class | `Cursor` |
| 1125 | 0 | export class | `MeasuredText` |

### `utils/cwd.ts`

- Source: `restored-src/src/utils/cwd.ts`
- Lines: 32
- Role: Inference: shared utility module for utils.
- Public surface: line 12 `runWithCwdOverride`; line 19 `pwd`; line 26 `getCwd`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `cwdOverrideStorage` |
| 12 | 0 | export function | `runWithCwdOverride` |
| 19 | 0 | export function | `pwd` |
| 26 | 0 | export function | `getCwd` |

### `utils/debug.ts`

- Source: `restored-src/src/utils/debug.ts`
- Lines: 268
- Role: Inference: shared utility module for utils.
- Public surface: line 18 `DebugLogLevel`; line 34 `getMinDebugLogLevel`; line 44 `isDebugMode`; line 64 `enableDebugLogging`; line 73 `getDebugFilter`; line 85 `isDebugToStdErr`; line 91 `getDebugFilePath`; line 128 `setHasFormattedOutput`; line 131 `getHasFormattedOutput`; line 198 `flushDebugLogs`; line 203 `logForDebugging`; line 230 `getDebugLogPath`; plus 1 more
- Internal dependencies: `relative` (7), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `DebugLogLevel` |
| 34 | 0 | export function constant | `getMinDebugLogLevel` |
| 44 | 0 | export function constant | `isDebugMode` |
| 64 | 0 | export function | `enableDebugLogging` |
| 73 | 0 | export function constant | `getDebugFilter` |
| 85 | 0 | export function constant | `isDebugToStdErr` |
| 91 | 0 | export function constant | `getDebugFilePath` |
| 128 | 0 | export function | `setHasFormattedOutput` |
| 131 | 0 | export function | `getHasFormattedOutput` |
| 198 | 0 | export async function | `flushDebugLogs` |
| 203 | 0 | export function | `logForDebugging` |
| 230 | 0 | export function | `getDebugLogPath` |

### `utils/debugFilter.ts`

- Source: `restored-src/src/utils/debugFilter.ts`
- Lines: 157
- Role: Inference: shared utility module for utils.
- Public surface: line 3 `DebugFilter`; line 16 `parseDebugFilter`; line 65 `extractDebugCategories`; line 116 `shouldShowDebugCategories`; line 145 `shouldShowDebugMessage`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `DebugFilter` |
| 16 | 0 | export function constant | `parseDebugFilter` |
| 65 | 0 | export function | `extractDebugCategories` |
| 116 | 0 | export function | `shouldShowDebugCategories` |
| 145 | 0 | export function | `shouldShowDebugMessage` |

### `utils/deepLink/banner.ts`

- Source: `restored-src/src/utils/deepLink/banner.ts`
- Lines: 123
- Role: Inference: shared utility module for utils/deepLink.
- Public surface: line 32 `DeepLinkBannerInfo`; line 54 `buildDeepLinkBanner`; line 88 `readLastFetchTime`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | constant | `STALE_FETCH_WARN_MS` |
| 30 | 0 | constant | `LONG_PREFILL_THRESHOLD` |
| 32 | 0 | export type | `DeepLinkBannerInfo` |
| 54 | 0 | export function | `buildDeepLinkBanner` |
| 88 | 0 | export async function | `readLastFetchTime` |
| 104 | 0 | async function | `mtimeOrUndefined` |
| 118 | 0 | function | `tildify` |

### `utils/deepLink/parseDeepLink.ts`

- Source: `restored-src/src/utils/deepLink/parseDeepLink.ts`
- Lines: 170
- Role: Inference: shared utility module for utils/deepLink.
- Public surface: line 23 `DEEP_LINK_PROTOCOL`; line 25 `DeepLinkAction`; line 84 `parseDeepLink`; line 158 `buildDeepLink`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export constant | `DEEP_LINK_PROTOCOL` |
| 25 | 0 | export type | `DeepLinkAction` |
| 36 | 0 | function | `containsControlChars` |
| 50 | 0 | constant | `REPO_SLUG_PATTERN` |
| 70 | 0 | constant | `MAX_QUERY_LENGTH` |
| 77 | 0 | constant | `MAX_CWD_LENGTH` |
| 84 | 0 | export function | `parseDeepLink` |
| 158 | 0 | export function | `buildDeepLink` |

### `utils/deepLink/protocolHandler.ts`

- Source: `restored-src/src/utils/deepLink/protocolHandler.ts`
- Lines: 136
- Role: Inference: shared utility module for utils/deepLink.
- Public surface: line 36 `handleDeepLinkUri`; line 84 `handleUrlSchemeLaunch`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export async function | `handleDeepLinkUri` |
| 84 | 0 | export async function | `handleUrlSchemeLaunch` |
| 117 | 0 | async function | `resolveCwd` |

### `utils/deepLink/registerProtocol.ts`

- Source: `restored-src/src/utils/deepLink/registerProtocol.ts`
- Lines: 348
- Role: Inference: shared utility module for utils/deepLink.
- Public surface: line 33 `MACOS_BUNDLE_ID`; line 215 `registerProtocolHandler`; line 263 `isProtocolHandlerCurrent`; line 298 `ensureDeepLinkProtocolRegistered`
- Internal dependencies: `relative` (8), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | export constant | `MACOS_BUNDLE_ID` |
| 34 | 0 | constant | `APP_NAME` |
| 35 | 0 | constant | `DESKTOP_FILE_NAME` |
| 36 | 0 | constant | `MACOS_APP_NAME` |
| 41 | 0 | constant | `MACOS_APP_DIR` |
| 42 | 0 | constant | `MACOS_SYMLINK_PATH` |
| 48 | 0 | function | `linuxDesktopPath` |
| 51 | 0 | constant | `WINDOWS_REG_KEY` |
| 52 | 0 | constant | `WINDOWS_COMMAND_KEY` |
| 215 | 0 | export async function | `registerProtocolHandler` |
| 263 | 0 | export async function | `isProtocolHandlerCurrent` |
| 298 | 0 | export async function | `ensureDeepLinkProtocolRegistered` |

### `utils/deepLink/terminalLauncher.ts`

- Source: `restored-src/src/utils/deepLink/terminalLauncher.ts`
- Lines: 557
- Role: Inference: shared utility module for utils/deepLink.
- Public surface: line 21 `TerminalInfo`; line 183 `detectTerminal`; line 214 `launchInTerminal`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export type | `TerminalInfo` |
| 46 | 0 | constant | `LINUX_TERMINALS` |
| 64 | 0 | async function | `detectMacosTerminal` |
| 127 | 0 | async function | `detectLinuxTerminal` |
| 157 | 0 | async function | `detectWindowsTerminal` |
| 183 | 0 | export async function | `detectTerminal` |
| 214 | 0 | export async function | `launchInTerminal` |
| 255 | 0 | async function | `launchMacosTerminal` |
| 359 | 0 | async function | `launchLinuxTerminal` |
| 419 | 0 | async function | `launchWindowsTerminal` |
| 476 | 0 | function | `spawnDetached` |
| 505 | 0 | function | `buildShellCommand` |

### `utils/deepLink/terminalPreference.ts`

- Source: `restored-src/src/utils/deepLink/terminalPreference.ts`
- Lines: 54
- Role: Inference: shared utility module for utils/deepLink.
- Public surface: line 38 `updateDeepLinkTerminalPreference`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | constant | `TERM_PROGRAM_TO_APP` |
| 38 | 0 | export function | `updateDeepLinkTerminalPreference` |

### `utils/desktopDeepLink.ts`

- Source: `restored-src/src/utils/desktopDeepLink.ts`
- Lines: 236
- Role: Inference: shared utility module for utils.
- Public surface: line 129 `DesktopInstallStatus`; line 137 `getDesktopInstallStatus`; line 206 `openCurrentSessionInDesktop`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `MIN_DESKTOP_VERSION` |
| 13 | 0 | function | `isDevMode` |
| 35 | 0 | function | `buildDesktopDeepLink` |
| 50 | 0 | async function | `isDesktopInstalled` |
| 89 | 0 | async function | `getDesktopVersion` |
| 129 | 0 | export type | `DesktopInstallStatus` |
| 137 | 0 | export async function | `getDesktopInstallStatus` |
| 168 | 0 | async function | `openDeepLink` |
| 206 | 0 | export async function | `openCurrentSessionInDesktop` |

### `utils/detectRepository.ts`

- Source: `restored-src/src/utils/detectRepository.ts`
- Lines: 178
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `ParsedRepository`; line 13 `clearRepositoryCaches`; line 17 `detectCurrentRepository`; line 32 `detectCurrentRepositoryWithHost`; line 68 `getCachedRepository`; line 87 `parseGitRemote`; line 132 `parseGitHubRepository`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `ParsedRepository` |
| 11 | 0 | constant | `repositoryWithHostCache` |
| 13 | 0 | export function | `clearRepositoryCaches` |
| 17 | 0 | export async function | `detectCurrentRepository` |
| 32 | 0 | export async function | `detectCurrentRepositoryWithHost` |
| 68 | 0 | export function | `getCachedRepository` |
| 87 | 0 | export function | `parseGitRemote` |
| 132 | 0 | export function | `parseGitHubRepository` |
| 170 | 0 | function | `looksLikeRealHostname` |

### `utils/diagLogs.ts`

- Source: `restored-src/src/utils/diagLogs.ts`
- Lines: 94
- Role: Inference: shared utility module for utils.
- Public surface: line 27 `logForDiagnosticsNoPII`; line 72 `withDiagnosticsTiming`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `DiagnosticLogLevel` |
| 7 | 0 | type | `DiagnosticLogEntry` |
| 27 | 0 | export function | `logForDiagnosticsNoPII` |
| 59 | 0 | function | `getDiagnosticLogFile` |
| 72 | 0 | export async function | `withDiagnosticsTiming` |

### `utils/diff.ts`

- Source: `restored-src/src/utils/diff.ts`
- Lines: 177
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 9 `CONTEXT_LINES`; line 10 `DIFF_TIMEOUT_MS`; line 17 `adjustHunkLineNumbers`; line 49 `countLinesChanged`; line 81 `getPatchFromContents`; line 128 `getPatchForDisplay`
- Internal dependencies: `relative` (5), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export constant | `CONTEXT_LINES` |
| 10 | 0 | export constant | `DIFF_TIMEOUT_MS` |
| 17 | 0 | export function | `adjustHunkLineNumbers` |
| 31 | 0 | constant | `AMPERSAND_TOKEN` |
| 33 | 0 | constant | `DOLLAR_TOKEN` |
| 35 | 0 | function | `escapeForDiff` |
| 39 | 0 | function | `unescapeFromDiff` |
| 49 | 0 | export function | `countLinesChanged` |
| 81 | 0 | export function | `getPatchFromContents` |
| 128 | 0 | export function | `getPatchForDisplay` |

### `utils/directMemberMessage.ts`

- Source: `restored-src/src/utils/directMemberMessage.ts`
- Lines: 69
- Role: Inference: shared utility module for utils.
- Public surface: line 6 `parseDirectMemberMessage`; line 22 `DirectMessageResult`; line 39 `sendDirectMemberMessage`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `parseDirectMemberMessage` |
| 22 | 0 | export type | `DirectMessageResult` |
| 30 | 0 | type | `WriteToMailboxFn` |
| 39 | 0 | export async function | `sendDirectMemberMessage` |

### `utils/displayTags.ts`

- Source: `restored-src/src/utils/displayTags.ts`
- Lines: 51
- Role: Inference: shared utility module for utils.
- Public surface: line 26 `stripDisplayTags`; line 37 `stripDisplayTagsAllowEmpty`; line 49 `stripIdeContextTags`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `XML_TAG_BLOCK_PATTERN` |
| 26 | 0 | export function | `stripDisplayTags` |
| 37 | 0 | export function | `stripDisplayTagsAllowEmpty` |
| 41 | 0 | constant | `IDE_CONTEXT_TAGS_PATTERN` |
| 49 | 0 | export function | `stripIdeContextTags` |

### `utils/doctorContextWarnings.ts`

- Source: `restored-src/src/utils/doctorContextWarnings.ts`
- Lines: 265
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 23 `ContextWarning`; line 36 `ContextWarnings`; line 246 `checkContextWarnings`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `MCP_TOOLS_THRESHOLD` |
| 23 | 0 | export type | `ContextWarning` |
| 36 | 0 | export type | `ContextWarnings` |
| 43 | 0 | async function | `checkClaudeMdFiles` |
| 73 | 0 | async function | `checkAgentDescriptions` |
| 119 | 0 | async function | `checkMcpTools` |
| 188 | 3 | function constant | `chars` |
| 212 | 0 | async function | `checkUnreachableRules` |
| 246 | 0 | export async function | `checkContextWarnings` |

### `utils/doctorDiagnostic.ts`

- Source: `restored-src/src/utils/doctorDiagnostic.ts`
- Lines: 625
- Role: Inference: shared utility module for utils.
- Public surface: line 46 `InstallationType`; line 54 `DiagnosticInfo`; line 86 `getCurrentInstallationType`; line 191 `getInvokedBinary`; line 487 `detectLinuxGlobPatternWarnings`; line 514 `getDoctorDiagnostic`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 1 | type | `InstallMethod` |
| 46 | 0 | export type | `InstallationType` |
| 54 | 0 | export type | `DiagnosticInfo` |
| 73 | 0 | function | `getNormalizedPaths` |
| 86 | 0 | export async function | `getCurrentInstallationType` |
| 150 | 0 | async function | `getInstallationPath` |
| 191 | 0 | export function | `getInvokedBinary` |
| 205 | 0 | async function | `detectMultipleInstallations` |
| 317 | 0 | async function | `detectConfigurationIssues` |
| 487 | 0 | export function | `detectLinuxGlobPatternWarnings` |
| 514 | 0 | export async function | `getDoctorDiagnostic` |
| 611 | 2 | object function property | `autoUpdates` |

### `utils/dxt/helpers.ts`

- Source: `restored-src/src/utils/dxt/helpers.ts`
- Lines: 88
- Role: Inference: shared utility module for utils/dxt.
- Public surface: line 13 `validateManifest`; line 39 `parseAndValidateManifestFromText`; line 56 `parseAndValidateManifestFromBytes`; line 67 `generateExtensionId`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export async function | `validateManifest` |
| 39 | 0 | export async function | `parseAndValidateManifestFromText` |
| 56 | 0 | export async function | `parseAndValidateManifestFromBytes` |
| 67 | 0 | export function | `generateExtensionId` |
| 71 | 1 | function constant | `sanitize` |

### `utils/dxt/zip.ts`

- Source: `restored-src/src/utils/dxt/zip.ts`
- Lines: 226
- Role: Inference: shared utility module for utils/dxt.
- Public surface: line 44 `isPathSafe`; line 63 `validateZipFile`; line 113 `unzipFile`; line 160 `parseZipModes`; line 209 `readAndUnzipFile`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `LIMITS` |
| 18 | 0 | type | `ZipValidationState` |
| 28 | 0 | type | `ZipFileMetadata` |
| 36 | 0 | type | `FileValidationResult` |
| 44 | 0 | export function | `isPathSafe` |
| 63 | 0 | export function | `validateZipFile` |
| 113 | 0 | export async function | `unzipFile` |
| 127 | 2 | object function property | `filter` |
| 160 | 0 | export function | `parseZipModes` |
| 195 | 3 | function constant | `mode` |
| 209 | 0 | export async function | `readAndUnzipFile` |

### `utils/earlyInput.ts`

- Source: `restored-src/src/utils/earlyInput.ts`
- Lines: 191
- Role: Inference: shared utility module for utils.
- Public surface: line 29 `startCapturingEarlyInput`; line 142 `stopCapturingEarlyInput`; line 164 `consumeEarlyInput`; line 174 `hasEarlyInput`; line 182 `seedEarlyInput`; line 189 `isCapturingEarlyInput`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `earlyInputBuffer` |
| 19 | 0 | constant | `isCapturing` |
| 21 | 0 | constant | `readableHandler` |
| 29 | 0 | export function | `startCapturingEarlyInput` |
| 72 | 0 | function | `processChunk` |
| 142 | 0 | export function | `stopCapturingEarlyInput` |
| 164 | 0 | export function | `consumeEarlyInput` |
| 174 | 0 | export function | `hasEarlyInput` |
| 182 | 0 | export function | `seedEarlyInput` |
| 189 | 0 | export function | `isCapturingEarlyInput` |

### `utils/editor.ts`

- Source: `restored-src/src/utils/editor.ts`
- Lines: 183
- Role: Inference: shared utility module for utils.
- Public surface: line 49 `classifyGuiEditor`; line 81 `openFileInExternalEditor`; line 164 `getExternalEditor`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `SpawnOptions` |
| 3 | 1 | type | `SpawnSyncOptions` |
| 13 | 0 | function | `isCommandAvailable` |
| 20 | 0 | constant | `GUI_EDITORS` |
| 34 | 0 | constant | `PLUS_N_EDITORS` |
| 37 | 0 | constant | `VSCODE_FAMILY` |
| 49 | 0 | export function | `classifyGuiEditor` |
| 58 | 0 | function | `guiGotoArgv` |
| 81 | 0 | export function | `openFileInExternalEditor` |
| 164 | 0 | export function constant | `getExternalEditor` |

### `utils/effort.ts`

- Source: `restored-src/src/utils/effort.ts`
- Lines: 329
- Role: Inference: shared utility module for utils.
- Public surface: line 11 `EffortLevel`; line 13 `EFFORT_LEVELS`; line 20 `EffortValue`; line 23 `modelSupportsEffort`; line 53 `modelSupportsMaxEffort`; line 67 `isEffortLevel`; line 71 `parseEffortValue`; line 95 `toPersistableEffort`; line 107 `getInitialEffortSetting`; line 126 `resolvePickerEffortPersistence`; line 136 `getEffortEnvOverride`; line 152 `resolveAppliedEffort`; plus 9 more
- Internal dependencies: `relative` (6), `entrypoints` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export constant | `EFFORT_LEVELS` |
| 20 | 0 | export type | `EffortValue` |
| 23 | 0 | export function | `modelSupportsEffort` |
| 53 | 0 | export function | `modelSupportsMaxEffort` |
| 67 | 0 | export function | `isEffortLevel` |
| 71 | 0 | export function | `parseEffortValue` |
| 95 | 0 | export function | `toPersistableEffort` |
| 107 | 0 | export function | `getInitialEffortSetting` |
| 126 | 0 | export function | `resolvePickerEffortPersistence` |
| 136 | 0 | export function | `getEffortEnvOverride` |
| 152 | 0 | export function | `resolveAppliedEffort` |
| 254 | 0 | export type | `OpusDefaultEffortConfig` |

### `utils/embeddedTools.ts`

- Source: `restored-src/src/utils/embeddedTools.ts`
- Lines: 29
- Role: Inference: shared utility module for utils.
- Public surface: line 15 `hasEmbeddedSearchTools`; line 27 `embeddedSearchToolsBinaryPath`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `hasEmbeddedSearchTools` |
| 27 | 0 | export function | `embeddedSearchToolsBinaryPath` |

### `utils/env.ts`

- Source: `restored-src/src/utils/env.ts`
- Lines: 347
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `getGlobalClaudeFile`; line 115 `JETBRAINS_IDES`; line 240 `detectDeploymentEnvironment`; line 316 `env`; line 341 `getHostPlatformForAnalytics`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Platform` |
| 14 | 0 | export function constant | `getGlobalClaudeFile` |
| 28 | 0 | async function constant | `hasInternetAccess` |
| 40 | 0 | async function | `isCommandAvailable` |
| 49 | 0 | async function constant | `detectPackageManagers` |
| 59 | 0 | async function constant | `detectRuntimes` |
| 73 | 0 | function constant | `isWslEnvironment` |
| 89 | 0 | function constant | `isNpmFromWindowsPath` |
| 115 | 0 | export constant | `JETBRAINS_IDES` |
| 240 | 0 | export function constant | `detectDeploymentEnvironment` |
| 316 | 0 | export constant | `env` |
| 341 | 0 | export function | `getHostPlatformForAnalytics` |

### `utils/envDynamic.ts`

- Source: `restored-src/src/utils/envDynamic.ts`
- Lines: 151
- Role: Inference: shared utility module for utils.
- Public surface: line 98 `getTerminalWithJetBrainsDetectionAsync`; line 114 `getTerminalWithJetBrainsDetection`; line 136 `initJetBrainsDetection`; line 143 `envDynamic`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | async function constant | `getIsDocker` |
| 18 | 0 | function | `getIsBubblewrapSandbox` |
| 28 | 0 | constant | `muslRuntimeCache` |
| 52 | 0 | function | `isMuslEnvironment` |
| 64 | 0 | async function | `detectJetBrainsIDEFromParentProcessAsync` |
| 98 | 0 | export async function | `getTerminalWithJetBrainsDetectionAsync` |
| 114 | 0 | export function | `getTerminalWithJetBrainsDetection` |
| 136 | 0 | export async function | `initJetBrainsDetection` |
| 143 | 0 | export constant | `envDynamic` |

### `utils/envUtils.ts`

- Source: `restored-src/src/utils/envUtils.ts`
- Lines: 183
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `getClaudeConfigHomeDir`; line 16 `getTeamsDir`; line 24 `hasNodeOption`; line 32 `isEnvTruthy`; line 39 `isEnvDefinedFalsy`; line 60 `isBareMode`; line 72 `parseEnvVars`; line 96 `getAWSRegion`; line 103 `getDefaultVertexRegion`; line 111 `shouldMaintainProjectWorkingDir`; line 118 `isRunningOnHomespace`; line 136 `isInProtectedNamespace`; plus 1 more
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function constant | `getClaudeConfigHomeDir` |
| 16 | 0 | export function | `getTeamsDir` |
| 24 | 0 | export function | `hasNodeOption` |
| 32 | 0 | export function | `isEnvTruthy` |
| 39 | 0 | export function | `isEnvDefinedFalsy` |
| 60 | 0 | export function | `isBareMode` |
| 72 | 0 | export function | `parseEnvVars` |
| 96 | 0 | export function | `getAWSRegion` |
| 103 | 0 | export function | `getDefaultVertexRegion` |
| 111 | 0 | export function | `shouldMaintainProjectWorkingDir` |
| 118 | 0 | export function | `isRunningOnHomespace` |
| 136 | 0 | export function | `isInProtectedNamespace` |

### `utils/envValidation.ts`

- Source: `restored-src/src/utils/envValidation.ts`
- Lines: 38
- Role: Inference: shared utility module for utils.
- Public surface: line 3 `EnvVarValidationResult`; line 9 `validateBoundedIntEnvVar`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `EnvVarValidationResult` |
| 9 | 0 | export function | `validateBoundedIntEnvVar` |

### `utils/errorLogSink.ts`

- Source: `restored-src/src/utils/errorLogSink.ts`
- Lines: 235
- Role: Inference: shared utility module for utils.
- Public surface: line 29 `getErrorsPath`; line 36 `getMCPLogsPath`; line 68 `_flushLogWritersForTesting`; line 78 `_clearLogWritersForTesting`; line 225 `initializeErrorLogSink`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | constant | `DATE` |
| 29 | 0 | export function | `getErrorsPath` |
| 36 | 0 | export function | `getMCPLogsPath` |
| 40 | 0 | type | `JsonlWriter` |
| 46 | 0 | function | `createJsonlWriter` |
| 62 | 0 | constant | `logWriters` |
| 68 | 0 | export function | `_flushLogWritersForTesting` |
| 78 | 0 | export function | `_clearLogWritersForTesting` |
| 85 | 0 | function | `getLogWriter` |
| 111 | 0 | function | `appendToLog` |
| 128 | 0 | function | `extractServerMessage` |
| 225 | 0 | export function | `initializeErrorLogSink` |

### `utils/errors.ts`

- Source: `restored-src/src/utils/errors.ts`
- Lines: 238
- Role: Inference: shared utility module for utils.
- Public surface: line 3 `ClaudeError`; line 10 `MalformedCommandError`; line 12 `AbortError`; line 27 `isAbortError`; line 39 `ConfigParseError`; line 51 `ShellError`; line 63 `TeleportOperationError`; line 93 `TelemetrySafeError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 103 `hasExactErrorMessage`; line 111 `toError`; line 119 `errorMessage`; line 128 `getErrnoCode`; plus 6 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export class | `ClaudeError` |
| 10 | 0 | export class | `MalformedCommandError` |
| 12 | 0 | export class | `AbortError` |
| 27 | 0 | export function | `isAbortError` |
| 39 | 0 | export class | `ConfigParseError` |
| 51 | 0 | export class | `ShellError` |
| 63 | 0 | export class | `TeleportOperationError` |
| 93 | 0 | export class | `TelemetrySafeError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 103 | 0 | export function | `hasExactErrorMessage` |
| 111 | 0 | export function | `toError` |
| 119 | 0 | export function | `errorMessage` |
| 197 | 0 | export type | `AxiosErrorKind` |

### `utils/exampleCommands.ts`

- Source: `restored-src/src/utils/exampleCommands.ts`
- Lines: 184
- Role: Inference: shared utility module for utils.
- Public surface: line 39 `countAndSortItems`; line 56 `pickDiverseCoreFiles`; line 142 `getExampleCommandFromCache`; line 162 `refreshExampleCommands`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `NON_CORE_PATTERNS` |
| 31 | 0 | function | `isCoreFile` |
| 39 | 0 | export function | `countAndSortItems` |
| 56 | 0 | export function | `pickDiverseCoreFiles` |
| 86 | 0 | async function | `getFrequentlyModifiedFiles` |
| 105 | 2 | function constant | `tallyInto` |
| 140 | 0 | constant | `ONE_WEEK_IN_MS` |
| 142 | 0 | export function constant | `getExampleCommandFromCache` |
| 162 | 0 | export async function constant | `refreshExampleCommands` |

### `utils/execFileNoThrow.ts`

- Source: `restored-src/src/utils/execFileNoThrow.ts`
- Lines: 150
- Role: Inference: shared utility module for utils.
- Public surface: line 9 `execSyncWithDefaults_DEPRECATED`; line 26 `execFileNoThrow`; line 89 `execFileNoThrowWithCwd`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | re-export | `execSyncWithDefaults_DEPRECATED` |
| 11 | 0 | constant | `MS_IN_SECOND` |
| 12 | 0 | constant | `SECONDS_IN_MINUTE` |
| 14 | 0 | type | `ExecFileOptions` |
| 26 | 0 | export function | `execFileNoThrow` |
| 46 | 0 | type | `ExecFileWithCwdOptions` |
| 58 | 0 | type | `ExecaResultWithError` |
| 73 | 0 | function | `getErrorMessage` |
| 89 | 0 | export function | `execFileNoThrowWithCwd` |

### `utils/execFileNoThrowPortable.ts`

- Source: `restored-src/src/utils/execFileNoThrowPortable.ts`
- Lines: 89
- Role: Inference: shared utility module for utils.
- Public surface: line 19 `execSyncWithDefaults_DEPRECATED`; line 24 `execSyncWithDefaults_DEPRECATED`; line 32 `execSyncWithDefaults_DEPRECATED`; line 41 `execSyncWithDefaults_DEPRECATED`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `MS_IN_SECOND` |
| 6 | 0 | constant | `SECONDS_IN_MINUTE` |
| 8 | 0 | type | `ExecSyncOptions` |
| 19 | 0 | export function | `execSyncWithDefaults_DEPRECATED` |
| 24 | 0 | export function | `execSyncWithDefaults_DEPRECATED` |
| 32 | 0 | export function | `execSyncWithDefaults_DEPRECATED` |
| 41 | 0 | export function | `execSyncWithDefaults_DEPRECATED` |

### `utils/execSyncWrapper.ts`

- Source: `restored-src/src/utils/execSyncWrapper.ts`
- Lines: 38
- Role: Inference: shared utility module for utils.
- Public surface: line 19 `execSync_DEPRECATED`; line 20 `execSync_DEPRECATED`; line 24 `execSync_DEPRECATED`; line 28 `execSync_DEPRECATED`; line 32 `execSync_DEPRECATED`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `ExecSyncOptions` |
| 3 | 1 | type | `ExecSyncOptionsWithBufferEncoding` |
| 4 | 1 | type | `ExecSyncOptionsWithStringEncoding` |
| 19 | 0 | export function | `execSync_DEPRECATED` |
| 20 | 0 | export function | `execSync_DEPRECATED` |
| 24 | 0 | export function | `execSync_DEPRECATED` |
| 28 | 0 | export function | `execSync_DEPRECATED` |
| 32 | 0 | export function | `execSync_DEPRECATED` |

### `utils/exportRenderer.tsx`

- Source: `restored-src/src/utils/exportRenderer.tsx`
- Lines: 97
- Role: Inference: Ink/React UI surface for utils.
- Public surface: line 55 `streamRenderedMessages`; line 91 `renderMessagesToPlainText`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | function | `StaticKeybindingProvider` |
| 37 | 0 | function | `normalizedUpperBound` |
| 55 | 0 | export async function | `streamRenderedMessages` |
| 66 | 1 | function constant | `renderChunk` |
| 91 | 0 | export async function | `renderMessagesToPlainText` |

### `utils/extraUsage.ts`

- Source: `restored-src/src/utils/extraUsage.ts`
- Lines: 23
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `isBilledAsExtraUsage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `isBilledAsExtraUsage` |

### `utils/fastMode.ts`

- Source: `restored-src/src/utils/fastMode.ts`
- Lines: 532
- Role: Inference: shared utility module for utils.
- Public surface: line 38 `isFastModeEnabled`; line 42 `isFastModeAvailable`; line 72 `getFastModeUnavailableReason`; line 143 `FAST_MODE_MODEL_DISPLAY`; line 145 `getFastModeModel`; line 149 `getInitialFastModeSetting`; line 167 `isFastModeSupportedByModel`; line 183 `FastModeRuntimeState`; line 191 `CooldownReason`; line 196 `onCooldownTriggered`; line 197 `onCooldownExpired`; line 199 `getFastModeRuntimeState`; plus 11 more
- Internal dependencies: `relative` (12), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | export function | `isFastModeEnabled` |
| 42 | 0 | export function | `isFastModeAvailable` |
| 72 | 0 | export function | `getFastModeUnavailableReason` |
| 143 | 0 | export constant | `FAST_MODE_MODEL_DISPLAY` |
| 145 | 0 | export function | `getFastModeModel` |
| 149 | 0 | export function | `getInitialFastModeSetting` |
| 167 | 0 | export function | `isFastModeSupportedByModel` |
| 183 | 0 | export type | `FastModeRuntimeState` |
| 191 | 0 | export type | `CooldownReason` |
| 196 | 0 | export constant | `onCooldownTriggered` |
| 197 | 0 | export constant | `onCooldownExpired` |
| 339 | 0 | export type | `FastModeDisabledReason` |

### `utils/file.ts`

- Source: `restored-src/src/utils/file.ts`
- Lines: 584
- Role: Inference: shared utility module for utils.
- Public surface: line 31 `File`; line 39 `pathExists`; line 48 `MAX_OUTPUT_SIZE`; line 50 `readFileSafe`; line 66 `getFileModificationTime`; line 77 `getFileModificationTimeAsync`; line 84 `writeTextContent`; line 100 `detectFileEncoding`; line 120 `detectLineEndings`; line 137 `convertLeadingTabsToSpaces`; line 144 `getAbsoluteAndRelativePaths`; line 155 `getDisplayPath`; plus 13 more
- Internal dependencies: `relative` (10), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | export type | `File` |
| 39 | 0 | export async function | `pathExists` |
| 48 | 0 | export constant | `MAX_OUTPUT_SIZE` |
| 50 | 0 | export function | `readFileSafe` |
| 66 | 0 | export function | `getFileModificationTime` |
| 77 | 0 | export async function | `getFileModificationTimeAsync` |
| 84 | 0 | export function | `writeTextContent` |
| 100 | 0 | export function | `detectFileEncoding` |
| 120 | 0 | export function | `detectLineEndings` |
| 137 | 0 | export function | `convertLeadingTabsToSpaces` |
| 144 | 0 | export function | `getAbsoluteAndRelativePaths` |
| 155 | 0 | export function | `getDisplayPath` |

### `utils/fileHistory.ts`

- Source: `restored-src/src/utils/fileHistory.ts`
- Lines: 1115
- Role: Inference: shared utility module for utils.
- Public surface: line 33 `FileHistoryBackup`; line 39 `FileHistorySnapshot`; line 45 `FileHistoryState`; line 55 `DiffStats`; line 63 `fileHistoryEnabled`; line 86 `fileHistoryTrackEdit`; line 198 `fileHistoryMakeSnapshot`; line 347 `fileHistoryRewind`; line 399 `fileHistoryCanRestore`; line 414 `fileHistoryGetDiffStats`; line 494 `fileHistoryHasAnyChanges`; line 600 `checkOriginFileChanged`; plus 2 more
- Internal dependencies: `relative` (7), `services` (2), `bootstrap` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | export type | `FileHistoryBackup` |
| 39 | 0 | export type | `FileHistorySnapshot` |
| 45 | 0 | export type | `FileHistoryState` |
| 55 | 0 | export type | `DiffStats` |
| 63 | 0 | export function | `fileHistoryEnabled` |
| 86 | 0 | export async function | `fileHistoryTrackEdit` |
| 198 | 0 | export async function | `fileHistoryMakeSnapshot` |
| 347 | 0 | export async function | `fileHistoryRewind` |
| 399 | 0 | export function | `fileHistoryCanRestore` |
| 414 | 0 | export async function | `fileHistoryGetDiffStats` |
| 494 | 0 | export async function | `fileHistoryHasAnyChanges` |
| 600 | 0 | export async function | `checkOriginFileChanged` |

### `utils/fileOperationAnalytics.ts`

- Source: `restored-src/src/utils/fileOperationAnalytics.ts`
- Lines: 71
- Role: Inference: shared utility module for utils.
- Public surface: line 37 `logFileOperation`
- Internal dependencies: `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | function | `hashFilePath` |
| 22 | 0 | function | `hashFileContent` |
| 32 | 0 | constant | `MAX_CONTENT_HASH_SIZE` |
| 37 | 0 | export function | `logFileOperation` |

### `utils/filePersistence/filePersistence.ts`

- Source: `restored-src/src/utils/filePersistence/filePersistence.ts`
- Lines: 287
- Role: Inference: shared utility module for utils/filePersistence.
- Public surface: line 51 `runFilePersistence`; line 256 `executeFilePersistence`; line 278 `isFilePersistenceEnabled`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 17 | 1 | type | `FilesApiConfig` |
| 31 | 1 | type | `FailedPersistence` |
| 33 | 1 | type | `FilesPersistedEventData` |
| 35 | 1 | type | `PersistedFile` |
| 36 | 1 | type | `TurnStartTime` |
| 51 | 0 | export async function | `runFilePersistence` |
| 150 | 0 | async function | `executeBYOCPersistence` |
| 247 | 0 | function | `executeCloudPersistence` |
| 256 | 0 | export async function | `executeFilePersistence` |
| 278 | 0 | export function | `isFilePersistenceEnabled` |

### `utils/filePersistence/outputsScanner.ts`

- Source: `restored-src/src/utils/filePersistence/outputsScanner.ts`
- Lines: 126
- Role: Inference: shared utility module for utils/filePersistence.
- Public surface: line 17 `logDebug`; line 25 `getEnvironmentKind`; line 62 `findModifiedFiles`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export function | `logDebug` |
| 25 | 0 | export function | `getEnvironmentKind` |
| 33 | 0 | function | `hasParentPath` |
| 39 | 0 | function | `hasPath` |
| 43 | 0 | function | `getEntryParentPath` |
| 62 | 0 | export async function | `findModifiedFiles` |

### `utils/fileRead.ts`

- Source: `restored-src/src/utils/fileRead.ts`
- Lines: 102
- Role: Inference: shared utility module for utils.
- Public surface: line 18 `LineEndingType`; line 20 `detectEncodingForResolvedPath`; line 51 `detectLineEndingsForString`; line 75 `readFileSyncWithMetadata`; line 100 `readFileSync`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `LineEndingType` |
| 20 | 0 | export function | `detectEncodingForResolvedPath` |
| 51 | 0 | export function | `detectLineEndingsForString` |
| 75 | 0 | export function | `readFileSyncWithMetadata` |
| 100 | 0 | export function | `readFileSync` |

### `utils/fileReadCache.ts`

- Source: `restored-src/src/utils/fileReadCache.ts`
- Lines: 96
- Role: Inference: shared utility module for utils.
- Public surface: line 96 `fileReadCache`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `CachedFileData` |
| 14 | 0 | class | `FileReadCache` |
| 22 | 1 | method/function body | `readFile` |
| 73 | 1 | method/function body | `clear` |
| 80 | 1 | method/function body | `invalidate` |
| 87 | 1 | method/function body | `getStats` |
| 96 | 0 | export constant | `fileReadCache` |

### `utils/fileStateCache.ts`

- Source: `restored-src/src/utils/fileStateCache.ts`
- Lines: 142
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `FileState`; line 18 `READ_FILE_STATE_CACHE_SIZE`; line 30 `FileStateCache`; line 101 `createFileStateCacheWithSizeLimit`; line 109 `cacheToObject`; line 116 `cacheKeys`; line 122 `cloneFileStateCache`; line 129 `mergeFileStateCaches`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `FileState` |
| 18 | 0 | export constant | `READ_FILE_STATE_CACHE_SIZE` |
| 22 | 0 | constant | `DEFAULT_MAX_CACHE_SIZE_BYTES` |
| 30 | 0 | export class | `FileStateCache` |
| 33 | 1 | method/function body | `constructor` |
| 41 | 1 | method/function body | `get` |
| 45 | 1 | method/function body | `set` |
| 101 | 0 | export function | `createFileStateCacheWithSizeLimit` |
| 109 | 0 | export function | `cacheToObject` |
| 116 | 0 | export function | `cacheKeys` |
| 122 | 0 | export function | `cloneFileStateCache` |
| 129 | 0 | export function | `mergeFileStateCaches` |

### `utils/findExecutable.ts`

- Source: `restored-src/src/utils/findExecutable.ts`
- Lines: 17
- Role: Inference: shared utility module for utils.
- Public surface: line 11 `findExecutable`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `findExecutable` |

### `utils/fingerprint.ts`

- Source: `restored-src/src/utils/fingerprint.ts`
- Lines: 76
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `FINGERPRINT_SALT`; line 16 `extractFirstMessageText`; line 50 `computeFingerprint`; line 71 `computeFingerprintFromMessages`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `FINGERPRINT_SALT` |
| 16 | 0 | export function | `extractFirstMessageText` |
| 50 | 0 | export function | `computeFingerprint` |
| 71 | 0 | export function | `computeFingerprintFromMessages` |

### `utils/forkedAgent.ts`

- Source: `restored-src/src/utils/forkedAgent.ts`
- Lines: 689
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 57 `CacheSafeParams`; line 75 `saveCacheSafeParams`; line 79 `getLastCacheSafeParams`; line 83 `ForkedAgentParams`; line 115 `ForkedAgentResult`; line 131 `createCacheSafeParams`; line 147 `createGetAppStateWithAllowedTools`; line 176 `PreparedForkedContext`; line 191 `prepareForkedCommandContext`; line 237 `extractResultText`; line 260 `SubagentContextOverrides`; line 345 `createSubagentContext`; plus 1 more
- Internal dependencies: `relative` (22)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 57 | 0 | export type | `CacheSafeParams` |
| 75 | 0 | export function | `saveCacheSafeParams` |
| 79 | 0 | export function | `getLastCacheSafeParams` |
| 83 | 0 | export type | `ForkedAgentParams` |
| 115 | 0 | export type | `ForkedAgentResult` |
| 131 | 0 | export function | `createCacheSafeParams` |
| 147 | 0 | export function | `createGetAppStateWithAllowedTools` |
| 176 | 0 | export type | `PreparedForkedContext` |
| 191 | 0 | export async function | `prepareForkedCommandContext` |
| 237 | 0 | export function | `extractResultText` |
| 260 | 0 | export type | `SubagentContextOverrides` |
| 345 | 0 | export function | `createSubagentContext` |

### `utils/format.ts`

- Source: `restored-src/src/utils/format.ts`
- Lines: 308
- Role: Inference: shared utility module for utils.
- Public surface: line 9 `formatFileSize`; line 30 `formatSecondsShort`; line 34 `formatDuration`; line 124 `formatNumber`; line 133 `formatTokens`; line 144 `formatRelativeTime`; line 186 `formatRelativeTimeAgo`; line 203 `formatLogMetadata`; line 238 `formatResetTime`; line 291 `formatResetText`; line 301 `truncate`; line 301 `truncatePathMiddle`; plus 4 more
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `formatFileSize` |
| 30 | 0 | export function | `formatSecondsShort` |
| 34 | 0 | export function | `formatDuration` |
| 124 | 0 | export function | `formatNumber` |
| 133 | 0 | export function | `formatTokens` |
| 137 | 0 | type | `RelativeTimeStyle` |
| 139 | 0 | type | `RelativeTimeOptions` |
| 144 | 0 | export function | `formatRelativeTime` |
| 186 | 0 | export function | `formatRelativeTimeAgo` |
| 203 | 0 | export function | `formatLogMetadata` |
| 238 | 0 | export function | `formatResetTime` |
| 291 | 0 | export function | `formatResetText` |

### `utils/formatBriefTimestamp.ts`

- Source: `restored-src/src/utils/formatBriefTimestamp.ts`
- Lines: 81
- Role: Inference: shared utility module for utils.
- Public surface: line 16 `formatBriefTimestamp`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `formatBriefTimestamp` |
| 58 | 0 | function | `getLocale` |
| 79 | 0 | function | `startOfDay` |

### `utils/fpsTracker.ts`

- Source: `restored-src/src/utils/fpsTracker.ts`
- Lines: 47
- Role: Inference: shared utility module for utils.
- Public surface: line 1 `FpsMetrics`; line 6 `FpsTracker`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export type | `FpsMetrics` |
| 6 | 0 | export class | `FpsTracker` |
| 11 | 1 | method/function body | `record` |
| 20 | 1 | method/function body | `getMetrics` |

### `utils/frontmatterParser.ts`

- Source: `restored-src/src/utils/frontmatterParser.ts`
- Lines: 370
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `FrontmatterData`; line 61 `ParsedMarkdown`; line 123 `FRONTMATTER_REGEX`; line 130 `parseFrontmatter`; line 189 `splitPathInFrontmatter`; line 275 `parsePositiveIntFromFrontmatter`; line 304 `coerceDescriptionToString`; line 332 `parseBooleanFrontmatter`; line 339 `FrontmatterShell`; line 351 `parseShellFrontmatter`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `FrontmatterData` |
| 61 | 0 | export type | `ParsedMarkdown` |
| 79 | 0 | constant | `YAML_SPECIAL_CHARS` |
| 85 | 0 | function | `quoteProblematicValues` |
| 123 | 0 | export constant | `FRONTMATTER_REGEX` |
| 130 | 0 | export function | `parseFrontmatter` |
| 189 | 0 | export function | `splitPathInFrontmatter` |
| 275 | 0 | export function | `parsePositiveIntFromFrontmatter` |
| 304 | 0 | export function | `coerceDescriptionToString` |
| 332 | 0 | export function | `parseBooleanFrontmatter` |
| 339 | 0 | export type | `FrontmatterShell` |
| 351 | 0 | export function | `parseShellFrontmatter` |

### `utils/fsOperations.ts`

- Source: `restored-src/src/utils/fsOperations.ts`
- Lines: 770
- Role: Inference: shared utility module for utils.
- Public surface: line 23 `FsOperations`; line 138 `safeResolvePath`; line 187 `isDuplicatePath`; line 215 `resolveDeepestExistingAncestorSync`; line 288 `getPathsForPermissionCheck`; line 384 `NodeFsOperations`; line 613 `setFsImplementation`; line 621 `getFsImplementation`; line 629 `setOriginalFsImplementation`; line 633 `ReadFileRangeResult`; line 644 `readFileRange`; line 682 `tailFile`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export type | `FsOperations` |
| 138 | 0 | export function | `safeResolvePath` |
| 187 | 0 | export function | `isDuplicatePath` |
| 215 | 0 | export function | `resolveDeepestExistingAncestorSync` |
| 288 | 0 | export function | `getPathsForPermissionCheck` |
| 384 | 0 | export constant | `NodeFsOperations` |
| 613 | 0 | export function | `setFsImplementation` |
| 621 | 0 | export function | `getFsImplementation` |
| 629 | 0 | export function | `setOriginalFsImplementation` |
| 633 | 0 | export type | `ReadFileRangeResult` |
| 644 | 0 | export async function | `readFileRange` |
| 682 | 0 | export async function | `tailFile` |

### `utils/fullscreen.ts`

- Source: `restored-src/src/utils/fullscreen.ts`
- Lines: 202
- Role: Inference: shared utility module for utils.
- Public surface: line 97 `isTmuxControlMode`; line 102 `_resetTmuxControlModeProbeForTesting`; line 112 `isFullscreenEnvEnabled`; line 140 `isMouseTrackingEnabled`; line 151 `isMouseClicksDisabled`; line 162 `isFullscreenActive`; line 180 `maybeGetTmuxMouseHint`; line 199 `_resetForTesting`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `loggedTmuxCcDisable` |
| 8 | 0 | constant | `checkedTmuxMouseHint` |
| 29 | 0 | function | `isTmuxControlModeEnvHeuristic` |
| 56 | 0 | function | `probeTmuxControlModeSync` |
| 97 | 0 | export function | `isTmuxControlMode` |
| 102 | 0 | export function | `_resetTmuxControlModeProbeForTesting` |
| 112 | 0 | export function | `isFullscreenEnvEnabled` |
| 140 | 0 | export function | `isMouseTrackingEnabled` |
| 151 | 0 | export function | `isMouseClicksDisabled` |
| 162 | 0 | export function | `isFullscreenActive` |
| 180 | 0 | export async function | `maybeGetTmuxMouseHint` |
| 199 | 0 | export function | `_resetForTesting` |

### `utils/generatedFiles.ts`

- Source: `restored-src/src/utils/generatedFiles.ts`
- Lines: 136
- Role: Inference: shared utility module for utils.
- Public surface: line 85 `isGeneratedFile`; line 134 `filterGeneratedFiles`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `EXCLUDED_FILENAMES` |
| 25 | 0 | constant | `EXCLUDED_EXTENSIONS` |
| 38 | 0 | constant | `EXCLUDED_DIRECTORIES` |
| 62 | 0 | constant | `EXCLUDED_FILENAME_PATTERNS` |
| 85 | 0 | export function | `isGeneratedFile` |
| 134 | 0 | export function | `filterGeneratedFiles` |

### `utils/generators.ts`

- Source: `restored-src/src/utils/generators.ts`
- Lines: 88
- Role: Inference: shared utility module for utils.
- Public surface: line 3 `lastX`; line 14 `returnValue`; line 74 `toArray`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | constant | `NO_VALUE` |
| 3 | 0 | export async function | `lastX` |
| 14 | 0 | export async function | `returnValue` |
| 24 | 0 | type | `QueuedGenerator` |
| 36 | 1 | function constant | `next` |
| 74 | 0 | export async function | `toArray` |

### `utils/genericProcessUtils.ts`

- Source: `restored-src/src/utils/genericProcessUtils.ts`
- Lines: 184
- Role: Inference: shared utility module for utils.
- Public surface: line 20 `isProcessRunning`; line 36 `getAncestorPidsAsync`; line 94 `getProcessCommand`; line 115 `getAncestorCommandsAsync`; line 163 `getChildPids`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | export function | `isProcessRunning` |
| 36 | 0 | export async function | `getAncestorPidsAsync` |
| 94 | 0 | export function | `getProcessCommand` |
| 115 | 0 | export async function | `getAncestorCommandsAsync` |
| 163 | 0 | export function | `getChildPids` |

### `utils/getWorktreePaths.ts`

- Source: `restored-src/src/utils/getWorktreePaths.ts`
- Lines: 70
- Role: Inference: shared utility module for utils.
- Public surface: line 18 `getWorktreePaths`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export async function | `getWorktreePaths` |

### `utils/getWorktreePathsPortable.ts`

- Source: `restored-src/src/utils/getWorktreePathsPortable.ts`
- Lines: 27
- Role: Inference: shared utility module for utils.
- Public surface: line 12 `getWorktreePathsPortable`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `execFileAsync` |
| 12 | 0 | export async function | `getWorktreePathsPortable` |

### `utils/ghPrStatus.ts`

- Source: `restored-src/src/utils/ghPrStatus.ts`
- Lines: 106
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `PrReviewState`; line 13 `PrStatus`; line 26 `deriveReviewState`; line 46 `fetchPrStatus`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `PrReviewState` |
| 13 | 0 | export type | `PrStatus` |
| 19 | 0 | constant | `GH_TIMEOUT_MS` |
| 26 | 0 | export function | `deriveReviewState` |
| 46 | 0 | export async function | `fetchPrStatus` |

### `utils/git.ts`

- Source: `restored-src/src/utils/git.ts`
- Lines: 926
- Role: Inference: shared utility module for utils.
- Public surface: line 97 `findGitRoot`; line 195 `findCanonicalGitRoot`; line 212 `gitExe`; line 218 `getIsGit`; line 231 `getGitDir`; line 235 `isAtGitRoot`; line 253 `dirIsInGitRepo`; line 257 `getHead`; line 261 `getBranch`; line 265 `getDefaultBranch`; line 269 `getRemoteUrl`; line 283 `normalizeGitRemoteUrl`; plus 16 more
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 97 | 0 | export constant | `findGitRoot` |
| 195 | 0 | export constant | `findCanonicalGitRoot` |
| 212 | 0 | export function constant | `gitExe` |
| 218 | 0 | export async function constant | `getIsGit` |
| 231 | 0 | export function | `getGitDir` |
| 235 | 0 | export async function | `isAtGitRoot` |
| 253 | 0 | export async function constant | `dirIsInGitRepo` |
| 257 | 0 | export async function constant | `getHead` |
| 261 | 0 | export async function constant | `getBranch` |
| 384 | 0 | export type | `GitFileStatus` |
| 463 | 0 | export type | `GitRepoState` |
| 528 | 0 | export type | `PreservedGitState` |

### `utils/git/gitConfigParser.ts`

- Source: `restored-src/src/utils/git/gitConfigParser.ts`
- Lines: 277
- Role: Inference: shared utility module for utils/git.
- Public surface: line 18 `parseGitConfigValue`; line 36 `parseConfigString`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export async function | `parseGitConfigValue` |
| 36 | 0 | export function | `parseConfigString` |
| 78 | 0 | function | `parseKeyValue` |
| 114 | 0 | function | `parseValue` |
| 186 | 0 | function | `trimTrailingWhitespace` |
| 198 | 0 | function | `matchesSectionHeader` |
| 270 | 0 | function | `isKeyChar` |

### `utils/git/gitFilesystem.ts`

- Source: `restored-src/src/utils/git/gitFilesystem.ts`
- Lines: 699
- Role: Inference: shared utility module for utils/git.
- Public surface: line 31 `clearResolveGitDirCache`; line 40 `resolveGitDir`; line 98 `isSafeRefName`; line 129 `isValidGitSha`; line 149 `readGitHead`; line 203 `resolveRef`; line 273 `getCommonDir`; line 287 `readRawSymref`; line 568 `getCachedBranch`; line 572 `getCachedHead`; line 576 `getCachedRemoteUrl`; line 580 `getCachedDefaultBranch`; plus 6 more
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | export function | `clearResolveGitDirCache` |
| 40 | 0 | export async function | `resolveGitDir` |
| 98 | 0 | export function | `isSafeRefName` |
| 129 | 0 | export function | `isValidGitSha` |
| 149 | 0 | export async function | `readGitHead` |
| 203 | 0 | export async function | `resolveRef` |
| 273 | 0 | export async function | `getCommonDir` |
| 287 | 0 | export async function | `readRawSymref` |
| 568 | 0 | export function | `getCachedBranch` |
| 572 | 0 | export function | `getCachedHead` |
| 576 | 0 | export function | `getCachedRemoteUrl` |
| 580 | 0 | export function | `getCachedDefaultBranch` |

### `utils/git/gitignore.ts`

- Source: `restored-src/src/utils/git/gitignore.ts`
- Lines: 99
- Role: Inference: shared utility module for utils/git.
- Public surface: line 23 `isPathGitignored`; line 43 `getGlobalGitignorePath`; line 53 `addFileGlobRuleToGitignore`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export async function | `isPathGitignored` |
| 43 | 0 | export function | `getGlobalGitignorePath` |
| 53 | 0 | export async function | `addFileGlobRuleToGitignore` |

### `utils/gitDiff.ts`

- Source: `restored-src/src/utils/gitDiff.ts`
- Lines: 532
- Role: Inference: shared utility module for utils.
- Public surface: line 16 `GitDiffStats`; line 22 `PerFileStats`; line 29 `GitDiffResult`; line 49 `fetchGitDiff`; line 114 `fetchGitDiffHunks`; line 137 `NumstatResult`; line 148 `parseGitNumstat`; line 200 `parseGitDiff`; line 371 `parseShortstat`; line 386 `ToolUseDiff`; line 405 `fetchSingleFileGitDiff`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export type | `GitDiffStats` |
| 22 | 0 | export type | `PerFileStats` |
| 29 | 0 | export type | `GitDiffResult` |
| 35 | 0 | constant | `GIT_TIMEOUT_MS` |
| 49 | 0 | export async function | `fetchGitDiff` |
| 114 | 0 | export async function | `fetchGitDiffHunks` |
| 137 | 0 | export type | `NumstatResult` |
| 148 | 0 | export function | `parseGitNumstat` |
| 200 | 0 | export function | `parseGitDiff` |
| 371 | 0 | export function | `parseShortstat` |
| 386 | 0 | export type | `ToolUseDiff` |
| 405 | 0 | export async function | `fetchSingleFileGitDiff` |

### `utils/github/ghAuthStatus.ts`

- Source: `restored-src/src/utils/github/ghAuthStatus.ts`
- Lines: 29
- Role: Inference: shared utility module for utils/github.
- Public surface: line 4 `GhAuthStatus`; line 17 `getGhAuthStatus`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `GhAuthStatus` |
| 17 | 0 | export async function | `getGhAuthStatus` |

### `utils/githubRepoPathMapping.ts`

- Source: `restored-src/src/utils/githubRepoPathMapping.ts`
- Lines: 162
- Role: Inference: shared utility module for utils.
- Public surface: line 23 `updateGithubRepoPathMapping`; line 83 `getKnownPathsForRepo`; line 94 `filterExistingPaths`; line 105 `validateRepoAtPath`; line 133 `removePathFromRepo`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export async function | `updateGithubRepoPathMapping` |
| 83 | 0 | export function | `getKnownPathsForRepo` |
| 94 | 0 | export async function | `filterExistingPaths` |
| 105 | 0 | export async function | `validateRepoAtPath` |
| 133 | 0 | export function | `removePathFromRepo` |

### `utils/gitSettings.ts`

- Source: `restored-src/src/utils/gitSettings.ts`
- Lines: 18
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `shouldIncludeGitInstructions`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `shouldIncludeGitInstructions` |

### `utils/glob.ts`

- Source: `restored-src/src/utils/glob.ts`
- Lines: 130
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 17 `extractGlobBaseDirectory`; line 66 `glob`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export function | `extractGlobBaseDirectory` |
| 66 | 1 | export async function | `glob` |

### `utils/gracefulShutdown.ts`

- Source: `restored-src/src/utils/gracefulShutdown.ts`
- Lines: 529
- Role: Inference: shared utility module for utils.
- Public surface: line 237 `setupGracefulShutdown`; line 336 `gracefulShutdownSync`; line 367 `isShuttingDown`; line 372 `resetShutdownState`; line 386 `getPendingShutdownForTesting`; line 391 `gracefulShutdown`
- Internal dependencies: `relative` (17), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 59 | 0 | function | `cleanupTerminalModes` |
| 138 | 0 | constant | `resumeHintPrinted` |
| 144 | 0 | function | `printResumeHint` |
| 193 | 0 | function | `forceExit` |
| 237 | 0 | export function constant | `setupGracefulShutdown` |
| 336 | 0 | export function | `gracefulShutdownSync` |
| 361 | 0 | constant | `shutdownInProgress` |
| 367 | 0 | export function | `isShuttingDown` |
| 372 | 0 | export function | `resetShutdownState` |
| 386 | 0 | export function | `getPendingShutdownForTesting` |
| 391 | 0 | export async function | `gracefulShutdown` |
| 525 | 0 | class | `CleanupTimeoutError` |

### `utils/groupToolUses.ts`

- Source: `restored-src/src/utils/groupToolUses.ts`
- Lines: 182
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 13 `MessageWithoutProgress`; line 15 `GroupingResult`; line 54 `applyGrouping`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `MessageWithoutProgress` |
| 15 | 0 | export type | `GroupingResult` |
| 23 | 0 | constant | `GROUPING_CACHE` |
| 25 | 0 | function | `getToolsWithGrouping` |
| 34 | 0 | function | `getToolUseInfo` |
| 54 | 0 | export function | `applyGrouping` |
| 138 | 6 | function constant | `toolUseId` |

### `utils/handlePromptSubmit.ts`

- Source: `restored-src/src/utils/handlePromptSubmit.ts`
- Lines: 610
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 86 `PromptInputHelpers`; line 92 `HandlePromptSubmitParams`; line 120 `handlePromptSubmit`
- Internal dependencies: `relative` (24), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 1 | type | `PromptInputMode` |
| 18 | 1 | type | `QueuedCommand` |
| 35 | 0 | function | `exit` |
| 39 | 0 | type | `BaseExecutionParams` |
| 61 | 1 | object function property | `setUserInputOnProcessing` |
| 62 | 1 | object function property | `setAbortController` |
| 73 | 1 | object function property | `setAppState` |
| 81 | 0 | type | `ExecuteUserInputParams` |
| 86 | 0 | export type | `PromptInputHelpers` |
| 92 | 0 | export type | `HandlePromptSubmitParams` |
| 120 | 0 | export async function | `handlePromptSubmit` |
| 396 | 0 | async function | `executeUserInput` |

### `utils/hash.ts`

- Source: `restored-src/src/utils/hash.ts`
- Lines: 46
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `djb2Hash`; line 19 `hashContent`; line 34 `hashPair`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `djb2Hash` |
| 19 | 0 | export function | `hashContent` |
| 34 | 0 | export function | `hashPair` |

### `utils/headlessProfiler.ts`

- Source: `restored-src/src/utils/headlessProfiler.ts`
- Lines: 178
- Role: Inference: shared utility module for utils.
- Public surface: line 62 `headlessProfilerStartTurn`; line 83 `headlessProfilerCheckpoint`; line 103 `logHeadlessProfilerTurn`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 27 | 0 | constant | `DETAILED_PROFILING` |
| 31 | 0 | constant | `STATSIG_SAMPLE_RATE` |
| 33 | 0 | constant | `STATSIG_LOGGING_SAMPLED` |
| 37 | 0 | constant | `SHOULD_PROFILE` |
| 40 | 0 | constant | `MARK_PREFIX` |
| 43 | 0 | constant | `currentTurnNumber` |
| 48 | 0 | function | `clearHeadlessMarks` |
| 62 | 0 | export function | `headlessProfilerStartTurn` |
| 83 | 0 | export function | `headlessProfilerCheckpoint` |
| 103 | 0 | export function | `logHeadlessProfilerTurn` |

### `utils/heapDumpService.ts`

- Source: `restored-src/src/utils/heapDumpService.ts`
- Lines: 303
- Role: Inference: shared utility module for utils.
- Public surface: line 25 `HeapDumpResult`; line 36 `MemoryDiagnostics`; line 88 `captureMemoryDiagnostics`; line 221 `performHeapDump`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `HeapSpaceInfo` |
| 25 | 0 | export type | `HeapDumpResult` |
| 36 | 0 | export type | `MemoryDiagnostics` |
| 88 | 0 | export async function | `captureMemoryDiagnostics` |
| 106 | 1 | function constant | `activeHandles` |
| 109 | 1 | function constant | `activeRequests` |
| 132 | 1 | function constant | `mbPerHour` |
| 221 | 0 | export async function | `performHeapDump` |
| 232 | 2 | function constant | `toGB` |
| 284 | 0 | async function | `writeHeapSnapshot` |

### `utils/heatmap.ts`

- Source: `restored-src/src/utils/heatmap.ts`
- Lines: 198
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `HeatmapOptions`; line 39 `generateHeatmap`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `HeatmapOptions` |
| 10 | 0 | type | `Percentiles` |
| 19 | 0 | function | `calculatePercentiles` |
| 39 | 0 | export function | `generateHeatmap` |
| 168 | 0 | function | `getIntensity` |
| 181 | 0 | constant | `claudeOrange` |
| 183 | 0 | function | `getHeatmapChar` |

### `utils/highlightMatch.tsx`

- Source: `restored-src/src/utils/highlightMatch.tsx`
- Lines: 27
- Role: Inference: Ink/React UI surface for utils.
- Public surface: line 9 `highlightMatch`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `highlightMatch` |

### `utils/hooks.ts`

- Source: `restored-src/src/utils/hooks.ts`
- Lines: 5022
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 176 `getSessionEndHookTimeoutMs`; line 286 `shouldSkipHookDueToTrust`; line 301 `createBaseHookInput`; line 330 `HookBlockingError`; line 336 `ElicitationResponse`; line 338 `HookResult`; line 359 `AggregatedHookResult`; line 1603 `getMatchingHooks`; line 1882 `getPreToolHookBlockingMessage`; line 1894 `getStopHookMessage`; line 1903 `getTeammateIdleHookMessage`; line 1914 `getTaskCreatedHookMessage`; plus 26 more
- Internal dependencies: `relative` (51), `entrypoints` (1), `services` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 176 | 0 | export function | `getSessionEndHookTimeoutMs` |
| 286 | 0 | export function | `shouldSkipHookDueToTrust` |
| 330 | 0 | export interface | `HookBlockingError` |
| 336 | 0 | export type | `ElicitationResponse` |
| 338 | 0 | export interface | `HookResult` |
| 359 | 0 | export type | `AggregatedHookResult` |
| 2974 | 0 | export type | `HookOutsideReplResult` |
| 4194 | 0 | export type | `ConfigChangeSource` |
| 4296 | 0 | export type | `InstructionsLoadReason` |
| 4303 | 0 | export type | `InstructionsMemoryType` |
| 4372 | 0 | export type | `ElicitationHookResult` |
| 4378 | 0 | export type | `ElicitationResultHookResult` |

### `utils/hooks/apiQueryHookHelper.ts`

- Source: `restored-src/src/utils/hooks/apiQueryHookHelper.ts`
- Lines: 141
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 12 `ApiQueryHookContext`; line 16 `ApiQueryHookConfig`; line 40 `ApiQueryResult`; line 56 `createApiQueryHook`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `ApiQueryHookContext` |
| 16 | 0 | export type | `ApiQueryHookConfig` |
| 18 | 1 | object function property | `shouldRun` |
| 21 | 1 | object function property | `buildMessages` |
| 30 | 1 | object function property | `parseResponse` |
| 37 | 1 | object function property | `getModel` |
| 40 | 0 | export type | `ApiQueryResult` |
| 56 | 0 | export function | `createApiQueryHook` |
| 92 | 5 | object function property | `getToolPermissionContext` |

### `utils/hooks/AsyncHookRegistry.ts`

- Source: `restored-src/src/utils/hooks/AsyncHookRegistry.ts`
- Lines: 309
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 12 `PendingAsyncHook`; line 30 `registerPendingAsyncHook`; line 85 `getPendingAsyncHooks`; line 113 `checkForAsyncHookResponses`; line 270 `removeDeliveredAsyncHooks`; line 281 `finalizePendingAsyncHooks`; line 304 `clearAllAsyncHooks`
- Internal dependencies: `relative` (5), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `PendingAsyncHook` |
| 24 | 1 | object function property | `stopProgressInterval` |
| 28 | 0 | constant | `pendingHooks` |
| 30 | 0 | export function | `registerPendingAsyncHook` |
| 59 | 2 | object function property | `getOutput` |
| 85 | 0 | export function | `getPendingAsyncHooks` |
| 91 | 0 | async function | `finalizeHook` |
| 113 | 0 | export async function | `checkForAsyncHookResponses` |
| 146 | 2 | function constant | `stdout` |
| 270 | 0 | export function | `removeDeliveredAsyncHooks` |
| 281 | 0 | export async function | `finalizePendingAsyncHooks` |
| 304 | 0 | export function | `clearAllAsyncHooks` |

### `utils/hooks/execAgentHook.ts`

- Source: `restored-src/src/utils/hooks/execAgentHook.ts`
- Lines: 339
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/hooks.
- Public surface: line 36 `execAgentHook`
- Internal dependencies: `relative` (23), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export async function | `execAgentHook` |
| 81 | 2 | function constant | `onParentTimeout` |
| 136 | 4 | object function property | `setInProgressToolUseIDs` |
| 137 | 4 | method/function body | `getAppState` |

### `utils/hooks/execHttpHook.ts`

- Source: `restored-src/src/utils/hooks/execHttpHook.ts`
- Lines: 242
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 123 `execHttpHook`
- Internal dependencies: `relative` (8), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `DEFAULT_HTTP_HOOK_TIMEOUT_MS` |
| 21 | 0 | async function | `getSandboxProxyConfig` |
| 49 | 0 | function | `getHttpHookPolicy` |
| 64 | 0 | function | `urlMatchesPattern` |
| 76 | 0 | function | `sanitizeHeaderValue` |
| 89 | 0 | function | `interpolateEnvVars` |
| 123 | 0 | export async function | `execHttpHook` |
| 205 | 3 | object function property | `validateStatus` |

### `utils/hooks/execPromptHook.ts`

- Source: `restored-src/src/utils/hooks/execPromptHook.ts`
- Lines: 211
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/hooks.
- Public surface: line 21 `execPromptHook`
- Internal dependencies: `relative` (14), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export async function | `execPromptHook` |
| 75 | 5 | method/function body | `getToolPermissionContext` |

### `utils/hooks/fileChangedWatcher.ts`

- Source: `restored-src/src/utils/hooks/fileChangedWatcher.ts`
- Lines: 191
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 22 `setEnvHookNotifier`; line 28 `initializeFileChangedWatcher`; line 108 `updateWatchPaths`; line 133 `onCwdChangedForHooks`; line 189 `resetFileChangedWatcherForTesting`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `watcher` |
| 16 | 0 | constant | `dynamicWatchPaths` |
| 17 | 0 | constant | `dynamicWatchPathsSorted` |
| 18 | 0 | constant | `initialized` |
| 19 | 0 | constant | `hasEnvHooks` |
| 20 | 0 | constant | `notifyCallback` |
| 22 | 0 | export function | `setEnvHookNotifier` |
| 28 | 0 | export function | `initializeFileChangedWatcher` |
| 48 | 0 | function | `resolveWatchPaths` |
| 108 | 0 | export function | `updateWatchPaths` |
| 133 | 0 | export async function | `onCwdChangedForHooks` |
| 189 | 0 | export function | `resetFileChangedWatcherForTesting` |

### `utils/hooks/hookEvents.ts`

- Source: `restored-src/src/utils/hooks/hookEvents.ts`
- Lines: 192
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 22 `HookStartedEvent`; line 29 `HookProgressEvent`; line 39 `HookResponseEvent`; line 51 `HookExecutionEvent`; line 55 `HookEventHandler`; line 61 `registerHookEventHandler`; line 93 `emitHookStarted`; line 108 `emitHookProgress`; line 124 `startHookProgressInterval`; line 153 `emitHookResponse`; line 184 `setAllHookEventsEnabled`; line 188 `clearHookEventState`
- Internal dependencies: `entrypoints` (1), `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export type | `HookStartedEvent` |
| 29 | 0 | export type | `HookProgressEvent` |
| 39 | 0 | export type | `HookResponseEvent` |
| 51 | 0 | export type | `HookExecutionEvent` |
| 55 | 0 | export type | `HookEventHandler` |
| 61 | 0 | export function | `registerHookEventHandler` |
| 93 | 0 | export function | `emitHookStarted` |
| 108 | 0 | export function | `emitHookProgress` |
| 124 | 0 | export function | `startHookProgressInterval` |
| 153 | 0 | export function | `emitHookResponse` |
| 184 | 0 | export function | `setAllHookEventsEnabled` |
| 188 | 0 | export function | `clearHookEventState` |

### `utils/hooks/hookHelpers.ts`

- Source: `restored-src/src/utils/hooks/hookHelpers.ts`
- Lines: 83
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/hooks.
- Public surface: line 16 `hookResponseSchema`; line 30 `addArgumentsToPrompt`; line 41 `createStructuredOutputTool`; line 70 `registerStructuredOutputEnforcement`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export constant | `hookResponseSchema` |
| 30 | 0 | export function | `addArgumentsToPrompt` |
| 41 | 0 | export function | `createStructuredOutputTool` |
| 60 | 2 | method/function body | `prompt` |
| 70 | 0 | export function | `registerStructuredOutputEnforcement` |

### `utils/hooks/hooksConfigManager.ts`

- Source: `restored-src/src/utils/hooks/hooksConfigManager.ts`
- Lines: 400
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 11 `MatcherMetadata`; line 16 `HookEventMetadata`; line 26 `getHookEventMetadata`; line 270 `groupHooksByEventAndMatcher`; line 368 `getSortedMatchersForEvent`; line 380 `getHooksForMatcher`; line 395 `getMatcherMetadata`
- Internal dependencies: `relative` (3), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 1 | type | `IndividualHookConfig` |
| 11 | 0 | export type | `MatcherMetadata` |
| 16 | 0 | export type | `HookEventMetadata` |
| 26 | 0 | export function constant | `getHookEventMetadata` |
| 270 | 0 | export function | `groupHooksByEventAndMatcher` |
| 368 | 0 | export function | `getSortedMatchersForEvent` |
| 380 | 0 | export function | `getHooksForMatcher` |
| 395 | 0 | export function | `getMatcherMetadata` |

### `utils/hooks/hooksConfigSnapshot.ts`

- Source: `restored-src/src/utils/hooks/hooksConfigSnapshot.ts`
- Lines: 133
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 62 `shouldAllowManagedHooksOnly`; line 83 `shouldDisableAllHooksIncludingManaged`; line 95 `captureHooksConfigSnapshot`; line 104 `updateHooksConfigSnapshot`; line 119 `getHooksConfigFromSnapshot`; line 130 `resetHooksConfigSnapshot`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `initialHooksConfig` |
| 18 | 0 | function | `getHooksFromAllowedSources` |
| 62 | 0 | export function | `shouldAllowManagedHooksOnly` |
| 83 | 0 | export function | `shouldDisableAllHooksIncludingManaged` |
| 95 | 0 | export function | `captureHooksConfigSnapshot` |
| 104 | 0 | export function | `updateHooksConfigSnapshot` |
| 119 | 0 | export function | `getHooksConfigFromSnapshot` |
| 130 | 0 | export function | `resetHooksConfigSnapshot` |

### `utils/hooks/hooksSettings.ts`

- Source: `restored-src/src/utils/hooks/hooksSettings.ts`
- Lines: 271
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 15 `HookSource`; line 22 `IndividualHookConfig`; line 33 `isHookEqual`; line 68 `getHookDisplayText`; line 92 `getAllHooks`; line 163 `getHooksForEvent`; line 170 `hookSourceDescriptionDisplayString`
- Internal dependencies: `relative` (7), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `HookSource` |
| 22 | 0 | export interface | `IndividualHookConfig` |
| 33 | 0 | export function | `isHookEqual` |
| 43 | 1 | function constant | `sameIf` |
| 68 | 0 | export function | `getHookDisplayText` |
| 92 | 0 | export function | `getAllHooks` |
| 163 | 0 | export function | `getHooksForEvent` |
| 170 | 0 | export function | `hookSourceDescriptionDisplayString` |

### `utils/hooks/postSamplingHooks.ts`

- Source: `restored-src/src/utils/hooks/postSamplingHooks.ts`
- Lines: 70
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/hooks.
- Public surface: line 11 `REPLHookContext`; line 20 `PostSamplingHook`; line 31 `registerPostSamplingHook`; line 38 `clearPostSamplingHooks`; line 45 `executePostSamplingHooks`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `REPLHookContext` |
| 20 | 0 | export type | `PostSamplingHook` |
| 25 | 0 | constant | `postSamplingHooks` |
| 31 | 0 | export function | `registerPostSamplingHook` |
| 38 | 0 | export function | `clearPostSamplingHooks` |
| 45 | 0 | export async function | `executePostSamplingHooks` |

### `utils/hooks/registerFrontmatterHooks.ts`

- Source: `restored-src/src/utils/hooks/registerFrontmatterHooks.ts`
- Lines: 67
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 18 `registerFrontmatterHooks`
- Internal dependencies: `relative` (3), `entrypoints` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `registerFrontmatterHooks` |

### `utils/hooks/registerSkillHooks.ts`

- Source: `restored-src/src/utils/hooks/registerSkillHooks.ts`
- Lines: 64
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 20 `registerSkillHooks`
- Internal dependencies: `relative` (3), `entrypoints` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | export function | `registerSkillHooks` |

### `utils/hooks/sessionHooks.ts`

- Source: `restored-src/src/utils/hooks/sessionHooks.ts`
- Lines: 447
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 15 `FunctionHookCallback`; line 24 `FunctionHook`; line 42 `SessionStore`; line 62 `SessionHooksState`; line 68 `addSessionHook`; line 93 `addFunctionHook`; line 120 `removeFunctionHook`; line 225 `removeSessionHook`; line 271 `SessionDerivedHookMatcher`; line 302 `getSessionHooks`; line 345 `getSessionFunctionHooks`; line 397 `getSessionHookCallback`; plus 1 more
- Internal dependencies: `relative` (4), `entrypoints` (1), `state` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `FunctionHookCallback` |
| 24 | 0 | export type | `FunctionHook` |
| 42 | 0 | export type | `SessionStore` |
| 62 | 0 | export type | `SessionHooksState` |
| 68 | 0 | export function | `addSessionHook` |
| 93 | 0 | export function | `addFunctionHook` |
| 120 | 0 | export function | `removeFunctionHook` |
| 225 | 0 | export function | `removeSessionHook` |
| 271 | 0 | export type | `SessionDerivedHookMatcher` |
| 302 | 0 | export function | `getSessionHooks` |
| 345 | 0 | export function | `getSessionFunctionHooks` |
| 397 | 0 | export function | `getSessionHookCallback` |

### `utils/hooks/skillImprovement.ts`

- Source: `restored-src/src/utils/hooks/skillImprovement.ts`
- Lines: 267
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/hooks.
- Public surface: line 33 `SkillUpdate`; line 175 `initSkillImprovement`; line 188 `applySkillImprovement`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 6 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 26 | 1 | type | `ApiQueryHookConfig` |
| 31 | 0 | constant | `TURN_BATCH_SIZE` |
| 33 | 0 | export type | `SkillUpdate` |
| 39 | 0 | function | `formatRecentMessages` |
| 58 | 0 | function | `findProjectSkill` |
| 68 | 0 | function | `createSkillImprovementHook` |
| 75 | 2 | method/function body | `shouldRun` |
| 94 | 2 | method/function body | `buildMessages` |
| 175 | 0 | export function | `initSkillImprovement` |
| 188 | 0 | export async function | `applySkillImprovement` |

### `utils/hooks/ssrfGuard.ts`

- Source: `restored-src/src/utils/hooks/ssrfGuard.ts`
- Lines: 294
- Role: Inference: shared utility module for utils/hooks.
- Public surface: line 42 `isBlockedAddress`; line 216 `ssrfGuardedLookup`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 42 | 0 | export function | `isBlockedAddress` |
| 55 | 0 | function | `isBlockedV4` |
| 88 | 0 | function | `isBlockedV6` |
| 133 | 0 | function | `expandIPv6Groups` |
| 187 | 0 | function | `extractMappedIPv4` |
| 216 | 0 | export function | `ssrfGuardedLookup` |
| 285 | 0 | function | `ssrfError` |

### `utils/horizontalScroll.ts`

- Source: `restored-src/src/utils/horizontalScroll.ts`
- Lines: 137
- Role: Inference: shared utility module for utils.
- Public surface: line 1 `HorizontalScrollWindow`; line 21 `calculateHorizontalScrollWindow`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export type | `HorizontalScrollWindow` |
| 21 | 0 | export function | `calculateHorizontalScrollWindow` |
| 60 | 1 | function | `rangeWidth` |
| 71 | 1 | function | `getEffectiveWidth` |

### `utils/http.ts`

- Source: `restored-src/src/utils/http.ts`
- Lines: 136
- Role: Inference: shared utility module for utils.
- Public surface: line 18 `getUserAgent`; line 37 `getMCPUserAgent`; line 56 `getWebFetchUserAgent`; line 60 `AuthHeaders`; line 69 `getAuthHeaders`; line 115 `withOAuth401Retry`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `getUserAgent` |
| 37 | 0 | export function | `getMCPUserAgent` |
| 56 | 0 | export function | `getWebFetchUserAgent` |
| 60 | 0 | export type | `AuthHeaders` |
| 69 | 0 | export function | `getAuthHeaders` |
| 115 | 0 | export async function | `withOAuth401Retry` |

### `utils/hyperlink.ts`

- Source: `restored-src/src/utils/hyperlink.ts`
- Lines: 39
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `OSC8_START`; line 8 `OSC8_END`; line 24 `createHyperlink`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export constant | `OSC8_START` |
| 8 | 0 | export constant | `OSC8_END` |
| 10 | 0 | type | `HyperlinkOptions` |
| 24 | 0 | export function | `createHyperlink` |

### `utils/ide.ts`

- Source: `restored-src/src/utils/ide.ts`
- Lines: 1494
- Role: Inference: shared utility module for utils.
- Public surface: line 92 `DetectedIDEInfo`; line 102 `IdeType`; line 259 `isVSCodeIde`; line 265 `isJetBrainsIde`; line 271 `isSupportedVSCodeTerminal`; line 275 `isSupportedJetBrainsTerminal`; line 279 `isSupportedTerminal`; line 287 `getTerminalIdeType`; line 298 `getSortedIdeLockfiles`; line 462 `getIdeLockfilesPaths`; line 522 `cleanupStaleIdeLockfiles`; line 583 `IDEExtensionInstallationStatus`; plus 19 more
- Internal dependencies: `relative` (20), `components` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 92 | 0 | export type | `DetectedIDEInfo` |
| 102 | 0 | export type | `IdeType` |
| 259 | 0 | export function | `isVSCodeIde` |
| 265 | 0 | export function | `isJetBrainsIde` |
| 271 | 0 | export function constant | `isSupportedVSCodeTerminal` |
| 275 | 0 | export function constant | `isSupportedJetBrainsTerminal` |
| 279 | 0 | export function constant | `isSupportedTerminal` |
| 287 | 0 | export function | `getTerminalIdeType` |
| 298 | 0 | export async function | `getSortedIdeLockfiles` |
| 462 | 0 | export async function | `getIdeLockfilesPaths` |
| 522 | 0 | export async function | `cleanupStaleIdeLockfiles` |
| 583 | 0 | export interface | `IDEExtensionInstallationStatus` |

### `utils/idePathConversion.ts`

- Source: `restored-src/src/utils/idePathConversion.ts`
- Lines: 90
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `IDEPathConverter`; line 25 `WindowsToWSLConverter`; line 79 `checkWSLDistroMatch`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export interface | `IDEPathConverter` |
| 13 | 1 | interface/type method signature | `toLocalPath` |
| 19 | 1 | interface/type method signature | `toIDEPath` |
| 25 | 0 | export class | `WindowsToWSLConverter` |
| 26 | 1 | method/function body | `constructor` |
| 28 | 1 | method/function body | `toLocalPath` |
| 58 | 1 | method/function body | `toIDEPath` |
| 79 | 0 | export function | `checkWSLDistroMatch` |

### `utils/idleTimeout.ts`

- Source: `restored-src/src/utils/idleTimeout.ts`
- Lines: 53
- Role: Inference: shared utility module for utils.
- Public surface: line 11 `createIdleTimeoutManager`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `createIdleTimeoutManager` |
| 12 | 1 | object function property | `start` |
| 13 | 1 | object function property | `stop` |
| 24 | 2 | method/function body | `start` |
| 46 | 2 | method/function body | `stop` |

### `utils/imagePaste.ts`

- Source: `restored-src/src/utils/imagePaste.ts`
- Lines: 416
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 30 `PASTE_THRESHOLD`; line 87 `ImageWithDimensions`; line 96 `hasImageInClipboard`; line 124 `getImageFromClipboard`; line 244 `getImagePathFromClipboard`; line 270 `IMAGE_EXTENSION_REGEX`; line 324 `isImageFilePath`; line 335 `asImageFilePath`; line 351 `tryReadImageFromPath`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | type | `SupportedPlatform` |
| 30 | 0 | export constant | `PASTE_THRESHOLD` |
| 31 | 0 | function | `getClipboardCommands` |
| 87 | 0 | export type | `ImageWithDimensions` |
| 96 | 0 | export async function | `hasImageInClipboard` |
| 124 | 0 | export async function | `getImageFromClipboard` |
| 244 | 0 | export async function | `getImagePathFromClipboard` |
| 270 | 0 | export constant | `IMAGE_EXTENSION_REGEX` |
| 277 | 0 | function | `removeOuterQuotes` |
| 324 | 0 | export function | `isImageFilePath` |
| 335 | 0 | export function | `asImageFilePath` |
| 351 | 0 | export async function | `tryReadImageFromPath` |

### `utils/imageResizer.ts`

- Source: `restored-src/src/utils/imageResizer.ts`
- Lines: 880
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 37 `ImageResizeError`; line 138 `ImageDimensions`; line 145 `ResizeResult`; line 169 `maybeResizeAndDownsampleImageBuffer`; line 435 `ImageBlockWithDimensions`; line 445 `maybeResizeAndDownsampleImageBlock`; line 498 `compressImageBuffer`; line 583 `compressImageBufferWithTokenLimit`; line 600 `compressImageBlock`; line 769 `detectImageFormatFromBuffer`; line 819 `detectImageFormatFromBase64`; line 835 `createImageMetadataText`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 37 | 0 | export class | `ImageResizeError` |
| 138 | 0 | export type | `ImageDimensions` |
| 145 | 0 | export interface | `ResizeResult` |
| 169 | 0 | export async function | `maybeResizeAndDownsampleImageBuffer` |
| 435 | 0 | export interface | `ImageBlockWithDimensions` |
| 445 | 0 | export async function | `maybeResizeAndDownsampleImageBlock` |
| 498 | 0 | export async function | `compressImageBuffer` |
| 583 | 0 | export async function | `compressImageBufferWithTokenLimit` |
| 600 | 0 | export async function | `compressImageBlock` |
| 769 | 0 | export function | `detectImageFormatFromBuffer` |
| 819 | 0 | export function | `detectImageFormatFromBase64` |
| 835 | 0 | export function | `createImageMetadataText` |

### `utils/imageStore.ts`

- Source: `restored-src/src/utils/imageStore.ts`
- Lines: 167
- Role: Inference: shared utility module for utils.
- Public surface: line 41 `cacheImagePath`; line 54 `storeImage`; line 84 `storeImages`; line 104 `getStoredImagePath`; line 111 `clearStoredImagePaths`; line 129 `cleanupOldImageCaches`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `IMAGE_STORE_DIR` |
| 10 | 0 | constant | `MAX_STORED_IMAGE_PATHS` |
| 13 | 0 | constant | `storedImagePaths` |
| 18 | 0 | function | `getImageStoreDir` |
| 25 | 0 | async function | `ensureImageStoreDir` |
| 33 | 0 | function | `getImagePath` |
| 41 | 0 | export function | `cacheImagePath` |
| 54 | 0 | export async function | `storeImage` |
| 84 | 0 | export async function | `storeImages` |
| 104 | 0 | export function | `getStoredImagePath` |
| 111 | 0 | export function | `clearStoredImagePaths` |
| 129 | 0 | export async function | `cleanupOldImageCaches` |

### `utils/imageValidation.ts`

- Source: `restored-src/src/utils/imageValidation.ts`
- Lines: 104
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `OversizedImage`; line 16 `ImageSizeError`; line 65 `validateImagesForAPI`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `OversizedImage` |
| 16 | 0 | export class | `ImageSizeError` |
| 17 | 1 | method/function body | `constructor` |
| 40 | 0 | function | `isBase64ImageBlock` |
| 65 | 0 | export function | `validateImagesForAPI` |

### `utils/immediateCommand.ts`

- Source: `restored-src/src/utils/immediateCommand.ts`
- Lines: 15
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `shouldInferenceConfigCommandBeImmediate`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `shouldInferenceConfigCommandBeImmediate` |

### `utils/ink.ts`

- Source: `restored-src/src/utils/ink.ts`
- Lines: 26
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 15 `toInkColor`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AgentColorName` |
| 7 | 0 | constant | `DEFAULT_AGENT_THEME_COLOR` |
| 15 | 0 | export function | `toInkColor` |

### `utils/inProcessTeammateHelpers.ts`

- Source: `restored-src/src/utils/inProcessTeammateHelpers.ts`
- Lines: 102
- Role: Inference: shared utility module for utils.
- Public surface: line 33 `findInProcessTeammateTaskId`; line 55 `setAwaitingPlanApproval`; line 77 `handlePlanApprovalResponse`; line 97 `isPermissionRelatedResponse`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `InProcessTeammateTaskState` |
| 21 | 1 | type | `PlanApprovalResponseMessage` |
| 24 | 0 | type | `SetAppState` |
| 33 | 0 | export function | `findInProcessTeammateTaskId` |
| 55 | 0 | export function | `setAwaitingPlanApproval` |
| 77 | 0 | export function | `handlePlanApprovalResponse` |
| 97 | 0 | export function | `isPermissionRelatedResponse` |

### `utils/intl.ts`

- Source: `restored-src/src/utils/intl.ts`
- Lines: 94
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `getGraphemeSegmenter`; line 26 `firstGrapheme`; line 37 `lastGrapheme`; line 46 `getWordSegmenter`; line 56 `getRelativeTimeFormat`; line 72 `getTimeZone`; line 84 `getSystemLocaleLanguage`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `graphemeSegmenter` |
| 11 | 0 | constant | `wordSegmenter` |
| 13 | 0 | export function | `getGraphemeSegmenter` |
| 26 | 0 | export function | `firstGrapheme` |
| 37 | 0 | export function | `lastGrapheme` |
| 46 | 0 | export function | `getWordSegmenter` |
| 54 | 0 | constant | `rtfCache` |
| 56 | 0 | export function | `getRelativeTimeFormat` |
| 70 | 0 | constant | `cachedTimeZone` |
| 72 | 0 | export function | `getTimeZone` |
| 82 | 0 | constant | `cachedSystemLocaleLanguage` |
| 84 | 0 | export function | `getSystemLocaleLanguage` |

### `utils/iTermBackup.ts`

- Source: `restored-src/src/utils/iTermBackup.ts`
- Lines: 73
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `markITerm2SetupComplete`; line 43 `checkAndRestoreITerm2Backup`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `markITerm2SetupComplete` |
| 14 | 0 | function | `getIterm2RecoveryInfo` |
| 25 | 0 | function | `getITerm2PlistPath` |
| 34 | 0 | type | `RestoreResult` |
| 43 | 0 | export async function | `checkAndRestoreITerm2Backup` |

### `utils/jetbrains.ts`

- Source: `restored-src/src/utils/jetbrains.ts`
- Lines: 191
- Role: Inference: shared utility module for utils.
- Public surface: line 134 `isJetBrainsPluginInstalled`; line 171 `isJetBrainsPluginInstalledCached`; line 187 `isJetBrainsPluginInstalledCachedSync`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `PLUGIN_PREFIX` |
| 9 | 0 | constant | `ideNameToDirMap` |
| 29 | 0 | function | `buildCommonPluginDirectoryPaths` |
| 85 | 0 | async function | `detectPluginDirectories` |
| 134 | 0 | export async function | `isJetBrainsPluginInstalled` |
| 150 | 0 | constant | `pluginInstalledCache` |
| 151 | 0 | constant | `pluginInstalledPromiseCache` |
| 153 | 0 | async function | `isJetBrainsPluginInstalledMemoized` |
| 171 | 0 | export async function | `isJetBrainsPluginInstalledCached` |
| 187 | 0 | export function | `isJetBrainsPluginInstalledCachedSync` |

### `utils/json.ts`

- Source: `restored-src/src/utils/json.ts`
- Lines: 277
- Role: Inference: shared utility module for utils.
- Public surface: line 45 `safeParseJSON`; line 65 `safeParseJSONC`; line 182 `parseJSONL`; line 201 `readJSONLFile`; line 228 `addItemToJSONCArray`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `CachedParse` |
| 29 | 0 | constant | `PARSE_CACHE_MAX_KEY_BYTES` |
| 31 | 0 | function | `parseJSONUncached` |
| 42 | 0 | constant | `parseJSONCached` |
| 45 | 0 | export constant | `safeParseJSON` |
| 46 | 0 | function | `safeParseJSON` |
| 65 | 0 | export function | `safeParseJSONC` |
| 89 | 0 | type | `BunJSONLParseChunk` |
| 94 | 0 | function constant | `bunJSONLParse` |
| 182 | 0 | export function | `parseJSONL` |
| 201 | 0 | export async function | `readJSONLFile` |
| 228 | 0 | export function | `addItemToJSONCArray` |

### `utils/jsonRead.ts`

- Source: `restored-src/src/utils/jsonRead.ts`
- Lines: 16
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `stripBOM`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `UTF8_BOM` |
| 14 | 0 | export function | `stripBOM` |

### `utils/keyboardShortcuts.ts`

- Source: `restored-src/src/utils/keyboardShortcuts.ts`
- Lines: 14
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `MACOS_OPTION_SPECIAL_CHARS`; line 10 `isMacosOptionChar`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `MACOS_OPTION_SPECIAL_CHARS` |
| 10 | 0 | export function | `isMacosOptionChar` |

### `utils/lazySchema.ts`

- Source: `restored-src/src/utils/lazySchema.ts`
- Lines: 8
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `lazySchema`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `lazySchema` |

### `utils/listSessionsImpl.ts`

- Source: `restored-src/src/utils/listSessionsImpl.ts`
- Lines: 454
- Role: Inference: shared utility module for utils.
- Public surface: line 33 `SessionInfo`; line 47 `ListSessionsOptions`; line 79 `parseSessionInfoFromLite`; line 169 `listCandidates`; line 439 `listSessionsImpl`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | export type | `SessionInfo` |
| 47 | 0 | export type | `ListSessionsOptions` |
| 79 | 0 | export function | `parseSessionInfoFromLite` |
| 156 | 0 | type | `Candidate` |
| 169 | 0 | export async function | `listCandidates` |
| 204 | 0 | async function | `readCandidate` |
| 224 | 0 | constant | `READ_BATCH_SIZE` |
| 230 | 0 | function | `compareDesc` |
| 235 | 0 | async function | `applySortAndLimit` |
| 278 | 0 | async function | `readAllAndSort` |
| 309 | 0 | async function | `gatherProjectCandidates` |
| 439 | 0 | export async function | `listSessionsImpl` |

### `utils/localInstaller.ts`

- Source: `restored-src/src/utils/localInstaller.ts`
- Lines: 162
- Role: Inference: shared utility module for utils.
- Public surface: line 22 `getLocalClaudePath`; line 29 `isRunningFromLocalInstallation`; line 56 `ensureLocalPackageEnvironment`; line 97 `installOrUpdateClaudePackage`; line 144 `localInstallationExists`; line 156 `getShellType`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | function | `getLocalInstallDir` |
| 22 | 0 | export function | `getLocalClaudePath` |
| 29 | 0 | export function | `isRunningFromLocalInstallation` |
| 38 | 0 | async function | `writeIfMissing` |
| 56 | 0 | export async function | `ensureLocalPackageEnvironment` |
| 97 | 0 | export async function | `installOrUpdateClaudePackage` |
| 144 | 0 | export async function | `localInstallationExists` |
| 156 | 0 | export function | `getShellType` |

### `utils/lockfile.ts`

- Source: `restored-src/src/utils/lockfile.ts`
- Lines: 43
- Role: Inference: shared utility module for utils.
- Public surface: line 26 `lock`; line 33 `lockSync`; line 37 `unlock`; line 41 `check`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `Lockfile` |
| 18 | 0 | function | `getLockfile` |
| 26 | 0 | export function | `lock` |
| 33 | 0 | export function | `lockSync` |
| 37 | 0 | export function | `unlock` |
| 41 | 0 | export function | `check` |

### `utils/log.ts`

- Source: `restored-src/src/utils/log.ts`
- Lines: 362
- Role: Inference: shared utility module for utils.
- Public surface: line 30 `getLogDisplayTitle`; line 60 `dateToFilename`; line 82 `ErrorLogSink`; line 109 `attachErrorLogSink`; line 158 `logError`; line 201 `getInMemoryErrors`; line 209 `loadErrorLogs`; line 218 `getErrorLogByIndex`; line 300 `logMCPError`; line 314 `logMCPDebug`; line 331 `captureAPIRequest`; line 358 `_resetErrorLogForTesting`
- Internal dependencies: `relative` (9), `constants` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export function | `getLogDisplayTitle` |
| 60 | 0 | export function | `dateToFilename` |
| 82 | 0 | export type | `ErrorLogSink` |
| 109 | 0 | export function | `attachErrorLogSink` |
| 158 | 0 | export function | `logError` |
| 201 | 0 | export function | `getInMemoryErrors` |
| 209 | 0 | export function | `loadErrorLogs` |
| 218 | 0 | export async function | `getErrorLogByIndex` |
| 300 | 0 | export function | `logMCPError` |
| 314 | 0 | export function | `logMCPDebug` |
| 331 | 0 | export function | `captureAPIRequest` |
| 358 | 0 | export function | `_resetErrorLogForTesting` |

### `utils/logoV2Utils.ts`

- Source: `restored-src/src/utils/logoV2Utils.ts`
- Lines: 350
- Role: Inference: shared utility module for utils.
- Public surface: line 24 `LayoutMode`; line 26 `LayoutDimensions`; line 35 `getLayoutMode`; line 43 `calculateLayoutDimensions`; line 80 `calculateOptimalLeftWidth`; line 97 `formatWelcomeMessage`; line 108 `truncatePath`; line 189 `getRecentActivity`; line 224 `getRecentActivitySync`; line 231 `formatReleaseNoteForDisplay`; line 242 `getLogoDisplayData`; line 272 `formatModelAndBilling`; plus 1 more
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export type | `LayoutMode` |
| 26 | 0 | export type | `LayoutDimensions` |
| 35 | 0 | export function | `getLayoutMode` |
| 43 | 0 | export function | `calculateLayoutDimensions` |
| 80 | 0 | export function | `calculateOptimalLeftWidth` |
| 97 | 0 | export function | `formatWelcomeMessage` |
| 108 | 0 | export function | `truncatePath` |
| 189 | 0 | export async function | `getRecentActivity` |
| 224 | 0 | export function | `getRecentActivitySync` |
| 231 | 0 | export function | `formatReleaseNoteForDisplay` |
| 242 | 0 | export function | `getLogoDisplayData` |
| 272 | 0 | export function | `formatModelAndBilling` |

### `utils/mailbox.ts`

- Source: `restored-src/src/utils/mailbox.ts`
- Lines: 73
- Role: Inference: shared utility module for utils.
- Public surface: line 3 `MessageSource`; line 5 `Message`; line 19 `Mailbox`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `MessageSource` |
| 5 | 0 | export type | `Message` |
| 14 | 0 | type | `Waiter` |
| 15 | 1 | object function property | `fn` |
| 16 | 1 | object function property | `resolve` |
| 19 | 0 | export class | `Mailbox` |
| 25 | 1 | get accessor | `length` |
| 29 | 1 | get accessor | `revision` |
| 33 | 1 | method/function body | `send` |
| 48 | 1 | method/function body | `poll` |
| 54 | 1 | method/function body | `receive` |
| 70 | 1 | method/function body | `notify` |

### `utils/managedEnv.ts`

- Source: `restored-src/src/utils/managedEnv.ts`
- Lines: 199
- Role: Inference: shared utility module for utils.
- Public surface: line 124 `applySafeConfigEnvironmentVariables`; line 187 `applyConfigEnvironmentVariables`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | function | `withoutSSHTunnelVars` |
| 45 | 0 | function | `withoutHostManagedProviderVars` |
| 71 | 0 | function | `withoutCcdSpawnEnvKeys` |
| 85 | 0 | function | `filterSettingsEnv` |
| 105 | 0 | constant | `TRUSTED_SETTING_SOURCES` |
| 124 | 0 | export function | `applySafeConfigEnvironmentVariables` |
| 187 | 0 | export function | `applyConfigEnvironmentVariables` |

### `utils/managedEnvConstants.ts`

- Source: `restored-src/src/utils/managedEnvConstants.ts`
- Lines: 191
- Role: Inference: shared utility module for utils.
- Public surface: line 64 `isProviderManagedEnvVar`; line 75 `DANGEROUS_SHELL_SETTINGS`; line 108 `SAFE_ENV_VARS`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `PROVIDER_MANAGED_ENV_VARS` |
| 58 | 0 | constant | `PROVIDER_MANAGED_ENV_PREFIXES` |
| 64 | 0 | export function | `isProviderManagedEnvVar` |
| 75 | 0 | export constant | `DANGEROUS_SHELL_SETTINGS` |
| 108 | 0 | export constant | `SAFE_ENV_VARS` |

### `utils/markdown.ts`

- Source: `restored-src/src/utils/markdown.ts`
- Lines: 381
- Role: Inference: shared utility module for utils.
- Public surface: line 21 `configureMarked`; line 36 `applyMarkdown`; line 49 `formatToken`; line 366 `padAligned`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `EOL` |
| 19 | 0 | constant | `markedConfigured` |
| 21 | 0 | export function | `configureMarked` |
| 36 | 0 | export function | `applyMarkdown` |
| 49 | 0 | export function | `formatToken` |
| 289 | 0 | constant | `ISSUE_REF_PATTERN` |
| 295 | 0 | function | `linkifyIssueReferences` |
| 310 | 0 | function | `numberToLetter` |
| 320 | 0 | constant | `ROMAN_VALUES` |
| 336 | 0 | function | `numberToRoman` |
| 347 | 0 | function | `getListNumber` |
| 366 | 0 | export function | `padAligned` |

### `utils/markdownConfigLoader.ts`

- Source: `restored-src/src/utils/markdownConfigLoader.ts`
- Lines: 600
- Role: Inference: shared utility module for utils.
- Public surface: line 29 `CLAUDE_CONFIG_DIRECTORIES`; line 38 `ClaudeConfigDirectory`; line 40 `MarkdownFile`; line 52 `extractDescriptionFromMarkdown`; line 113 `parseAgentToolsFromFrontmatter`; line 132 `parseSlashCommandToolsFromFrontmatter`; line 234 `getProjectDirsUpToHome`; line 297 `loadMarkdownFilesForSubdir`
- Internal dependencies: `relative` (12), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | export constant | `CLAUDE_CONFIG_DIRECTORIES` |
| 38 | 0 | export type | `ClaudeConfigDirectory` |
| 40 | 0 | export type | `MarkdownFile` |
| 52 | 0 | export function | `extractDescriptionFromMarkdown` |
| 77 | 0 | function | `parseToolListString` |
| 113 | 0 | export function | `parseAgentToolsFromFrontmatter` |
| 132 | 0 | export function | `parseSlashCommandToolsFromFrontmatter` |
| 159 | 0 | async function | `getFileIdentity` |
| 191 | 0 | function | `resolveStopBoundary` |
| 234 | 0 | export function | `getProjectDirsUpToHome` |
| 297 | 0 | export function constant | `loadMarkdownFilesForSubdir` |
| 451 | 0 | async function | `findMarkdownFilesNative` |

### `utils/mcp/dateTimeParser.ts`

- Source: `restored-src/src/utils/mcp/dateTimeParser.ts`
- Lines: 121
- Role: Inference: shared utility module for utils/mcp.
- Public surface: line 6 `DateTimeParseResult`; line 23 `parseNaturalLanguageDateTime`; line 117 `looksLikeISO8601`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `DateTimeParseResult` |
| 23 | 0 | export async function | `parseNaturalLanguageDateTime` |
| 117 | 0 | export function | `looksLikeISO8601` |

### `utils/mcp/elicitationValidation.ts`

- Source: `restored-src/src/utils/mcp/elicitationValidation.ts`
- Lines: 336
- Role: Inference: shared utility module for utils/mcp.
- Public surface: line 15 `ValidationResult`; line 43 `isEnumSchema`; line 52 `isMultiSelectEnumSchema`; line 67 `getMultiSelectValues`; line 80 `getMultiSelectLabels`; line 93 `getMultiSelectLabel`; line 104 `getEnumValues`; line 117 `getEnumLabels`; line 130 `getEnumLabel`; line 225 `validateElicitationInput`; line 258 `getFormatHint`; line 293 `isDateTimeSchema`; plus 1 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `ValidationResult` |
| 43 | 0 | export function constant | `isEnumSchema` |
| 52 | 0 | export function | `isMultiSelectEnumSchema` |
| 67 | 0 | export function | `getMultiSelectValues` |
| 80 | 0 | export function | `getMultiSelectLabels` |
| 93 | 0 | export function | `getMultiSelectLabel` |
| 104 | 0 | export function | `getEnumValues` |
| 117 | 0 | export function | `getEnumLabels` |
| 130 | 0 | export function | `getEnumLabel` |
| 225 | 0 | export function | `validateElicitationInput` |
| 258 | 0 | export function | `getFormatHint` |
| 293 | 0 | export function | `isDateTimeSchema` |

### `utils/mcpInstructionsDelta.ts`

- Source: `restored-src/src/utils/mcpInstructionsDelta.ts`
- Lines: 130
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `McpInstructionsDelta`; line 24 `ClientSideInstruction`; line 37 `isMcpInstructionsDeltaEnabled`; line 55 `getMcpInstructionsDelta`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `McpInstructionsDelta` |
| 24 | 0 | export type | `ClientSideInstruction` |
| 37 | 0 | export function | `isMcpInstructionsDeltaEnabled` |
| 55 | 0 | export function | `getMcpInstructionsDelta` |

### `utils/mcpOutputStorage.ts`

- Source: `restored-src/src/utils/mcpOutputStorage.ts`
- Lines: 189
- Role: Inference: shared utility module for utils.
- Public surface: line 16 `getFormatDescription`; line 39 `getLargeOutputInstructions`; line 66 `extensionForMimeType`; line 125 `isBinaryContentType`; line 138 `PersistBinaryResult`; line 148 `persistBinaryContent`; line 181 `getBinaryBlobSavedMessage`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 16 | 0 | export function | `getFormatDescription` |
| 39 | 0 | export function | `getLargeOutputInstructions` |
| 66 | 0 | export function | `extensionForMimeType` |
| 69 | 1 | function constant | `mt` |
| 125 | 0 | export function | `isBinaryContentType` |
| 127 | 1 | function constant | `mt` |
| 138 | 0 | export type | `PersistBinaryResult` |
| 148 | 0 | export async function | `persistBinaryContent` |
| 181 | 0 | export function | `getBinaryBlobSavedMessage` |

### `utils/mcpValidation.ts`

- Source: `restored-src/src/utils/mcpValidation.ts`
- Lines: 208
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `MCP_TOKEN_COUNT_THRESHOLD_FACTOR`; line 15 `IMAGE_TOKEN_ESTIMATE`; line 26 `getMaxMcpOutputTokens`; line 49 `MCPToolResult`; line 59 `getContentSizeEstimate`; line 151 `mcpContentNeedsTruncation`; line 180 `truncateMcpContent`; line 200 `truncateMcpContentIfNeeded`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export constant | `MCP_TOKEN_COUNT_THRESHOLD_FACTOR` |
| 15 | 0 | export constant | `IMAGE_TOKEN_ESTIMATE` |
| 16 | 0 | constant | `DEFAULT_MAX_MCP_OUTPUT_TOKENS` |
| 26 | 0 | export function | `getMaxMcpOutputTokens` |
| 49 | 0 | export type | `MCPToolResult` |
| 51 | 0 | function | `isTextBlock` |
| 55 | 0 | function | `isImageBlock` |
| 59 | 0 | export function | `getContentSizeEstimate` |
| 77 | 0 | function | `getMaxMcpOutputChars` |
| 151 | 0 | export async function | `mcpContentNeedsTruncation` |
| 180 | 0 | export async function | `truncateMcpContent` |
| 200 | 0 | export async function | `truncateMcpContentIfNeeded` |

### `utils/mcpWebSocketTransport.ts`

- Source: `restored-src/src/utils/mcpWebSocketTransport.ts`
- Lines: 200
- Role: Inference: shared utility module for utils.
- Public surface: line 22 `WebSocketTransport`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `JSONRPCMessage` |
| 12 | 0 | constant | `WS_CONNECTING` |
| 13 | 0 | constant | `WS_OPEN` |
| 16 | 0 | type | `WebSocketLike` |
| 18 | 1 | interface/type method signature | `close` |
| 19 | 1 | interface/type method signature | `send` |
| 22 | 0 | export class | `WebSocketTransport` |
| 27 | 1 | method/function body | `constructor` |
| 117 | 1 | method/function body | `handleError` |
| 123 | 1 | method/function body | `handleCloseCleanup` |
| 142 | 1 | method/function body | `start` |
| 159 | 1 | method/function body | `close` |

### `utils/memoize.ts`

- Source: `restored-src/src/utils/memoize.ts`
- Lines: 269
- Role: Inference: shared utility module for utils.
- Public surface: line 40 `memoizeWithTTL`; line 120 `memoizeWithTTLAsync`; line 234 `memoizeWithLRU`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `CacheEntry` |
| 11 | 0 | type | `MemoizedFunction` |
| 14 | 2 | object function property | `clear` |
| 18 | 0 | type | `LRUMemoizedFunction` |
| 21 | 2 | object function property | `clear` |
| 22 | 2 | object function property | `size` |
| 40 | 0 | export function | `memoizeWithTTL` |
| 46 | 1 | function constant | `memoized` |
| 120 | 0 | export function | `memoizeWithTTLAsync` |
| 134 | 1 | async function constant | `memoized` |
| 234 | 0 | export function | `memoizeWithLRU` |
| 246 | 1 | function constant | `memoized` |

### `utils/memory/types.ts`

- Source: `restored-src/src/utils/memory/types.ts`
- Lines: 12
- Role: Inference: shared utility module for utils/memory.
- Public surface: line 3 `MEMORY_TYPE_VALUES`; line 12 `MemoryType`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `MEMORY_TYPE_VALUES` |
| 12 | 0 | export type | `MemoryType` |

### `utils/memory/versions.ts`

- Source: `restored-src/src/utils/memory/versions.ts`
- Lines: 8
- Role: Inference: shared utility module for utils/memory.
- Public surface: line 6 `projectIsInGitRepo`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `projectIsInGitRepo` |

### `utils/memoryFileDetection.ts`

- Source: `restored-src/src/utils/memoryFileDetection.ts`
- Lines: 289
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 40 `detectSessionFileType`; line 65 `detectSessionPatternType`; line 87 `isAutoMemFile`; line 94 `MemoryScope`; line 106 `memoryScopeForPath`; line 133 `isAutoManagedMemoryFile`; line 152 `isMemoryDirectory`; line 215 `isShellCommandTargetingMemory`; line 277 `isAutoManagedMemoryPattern`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `teamMemPaths` |
| 22 | 0 | constant | `IS_WINDOWS` |
| 25 | 0 | function | `toPosix` |
| 40 | 0 | export function | `detectSessionFileType` |
| 65 | 0 | export function | `detectSessionPatternType` |
| 87 | 0 | export function | `isAutoMemFile` |
| 94 | 0 | export type | `MemoryScope` |
| 106 | 0 | export function | `memoryScopeForPath` |
| 133 | 0 | export function | `isAutoManagedMemoryFile` |
| 152 | 0 | export function | `isMemoryDirectory` |
| 215 | 0 | export function | `isShellCommandTargetingMemory` |
| 277 | 0 | export function | `isAutoManagedMemoryPattern` |

### `utils/messagePredicates.ts`

- Source: `restored-src/src/utils/messagePredicates.ts`
- Lines: 8
- Role: Inference: shared utility module for utils.
- Public surface: line 6 `isHumanTurn`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `isHumanTurn` |

### `utils/messageQueueManager.ts`

- Source: `restored-src/src/utils/messageQueueManager.ts`
- Lines: 547
- Role: Inference: shared utility module for utils.
- Public surface: line 22 `SetAppState`; line 71 `subscribeToCommandQueue`; line 78 `getCommandQueueSnapshot`; line 90 `getCommandQueue`; line 97 `getCommandQueueLength`; line 104 `hasCommandsInQueue`; line 113 `recheckCommandQueue`; line 128 `enqueue`; line 142 `enqueuePendingNotification`; line 167 `dequeue`; line 199 `dequeueAll`; line 219 `peek`; plus 20 more
- Internal dependencies: `relative` (9), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export type | `SetAppState` |
| 71 | 0 | export constant | `subscribeToCommandQueue` |
| 78 | 0 | export function | `getCommandQueueSnapshot` |
| 90 | 0 | export function | `getCommandQueue` |
| 97 | 0 | export function | `getCommandQueueLength` |
| 104 | 0 | export function | `hasCommandsInQueue` |
| 113 | 0 | export function | `recheckCommandQueue` |
| 128 | 0 | export function | `enqueue` |
| 142 | 0 | export function | `enqueuePendingNotification` |
| 167 | 0 | export function | `dequeue` |
| 199 | 0 | export function | `dequeueAll` |
| 415 | 0 | export type | `PopAllEditableResult` |

### `utils/messages.ts`

- Source: `restored-src/src/utils/messages.ts`
- Lines: 5512
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 185 `withMemoryCorrectionHint`; line 200 `deriveShortMessageId`; line 207 `INTERRUPT_MESSAGE`; line 208 `INTERRUPT_MESSAGE_FOR_TOOL_USE`; line 210 `CANCEL_MESSAGE`; line 212 `REJECT_MESSAGE`; line 214 `REJECT_MESSAGE_WITH_REASON_PREFIX`; line 216 `SUBAGENT_REJECT_MESSAGE`; line 218 `SUBAGENT_REJECT_MESSAGE_WITH_REASON_PREFIX`; line 220 `PLAN_REJECTION_PREFIX`; line 226 `DENIAL_WORKAROUND_GUIDANCE`; line 234 `AUTO_REJECT_MESSAGE`; plus 102 more
- Internal dependencies: `relative` (42), `tools` (12), `services` (2), `types` (2), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 185 | 0 | export function | `withMemoryCorrectionHint` |
| 200 | 0 | export function | `deriveShortMessageId` |
| 207 | 0 | export constant | `INTERRUPT_MESSAGE` |
| 208 | 0 | export constant | `INTERRUPT_MESSAGE_FOR_TOOL_USE` |
| 210 | 0 | export constant | `CANCEL_MESSAGE` |
| 212 | 0 | export constant | `REJECT_MESSAGE` |
| 214 | 0 | export constant | `REJECT_MESSAGE_WITH_REASON_PREFIX` |
| 216 | 0 | export constant | `SUBAGENT_REJECT_MESSAGE` |
| 218 | 0 | export constant | `SUBAGENT_REJECT_MESSAGE_WITH_REASON_PREFIX` |
| 1146 | 0 | export type | `MessageLookups` |
| 2915 | 0 | export type | `StreamingToolUse` |
| 2921 | 0 | export type | `StreamingThinking` |

### `utils/messages/mappers.ts`

- Source: `restored-src/src/utils/messages/mappers.ts`
- Lines: 290
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/messages.
- Public surface: line 26 `toInternalMessages`; line 78 `toSDKCompactMetadata`; line 98 `fromSDKCompactMetadata`; line 115 `toSDKMessages`; line 196 `localCommandOutputToSDKAssistantMessage`; line 221 `toSDKRateLimitInfo`
- Internal dependencies: `relative` (2), `types` (2), `bootstrap` (1), `constants` (1), `entrypoints` (1), `services` (1), `tools` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | export function | `toInternalMessages` |
| 76 | 0 | type | `SDKCompactMetadata` |
| 78 | 0 | export function | `toSDKCompactMetadata` |
| 98 | 0 | export function | `fromSDKCompactMetadata` |
| 115 | 0 | export function | `toSDKMessages` |
| 196 | 0 | export function | `localCommandOutputToSDKAssistantMessage` |
| 221 | 0 | export function | `toSDKRateLimitInfo` |
| 260 | 0 | function | `normalizeAssistantMessageForSDK` |

### `utils/messages/systemInit.ts`

- Source: `restored-src/src/utils/messages/systemInit.ts`
- Lines: 96
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/messages.
- Public surface: line 23 `sdkCompatToolName`; line 29 `SystemInitInputs`; line 53 `buildSystemInitMessage`
- Internal dependencies: `relative` (5), `bootstrap` (1), `constants` (1), `entrypoints` (1), `tools` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export function | `sdkCompatToolName` |
| 27 | 0 | type | `CommandLike` |
| 29 | 0 | export type | `SystemInitInputs` |
| 53 | 0 | export function | `buildSystemInitMessage` |

### `utils/model/agent.ts`

- Source: `restored-src/src/utils/model/agent.ts`
- Lines: 157
- Role: Inference: shared utility module for utils/model.
- Public surface: line 12 `AGENT_MODEL_OPTIONS`; line 13 `AgentModelAlias`; line 15 `AgentModelOption`; line 25 `getDefaultSubagentModel`; line 37 `getAgentModel`; line 124 `getAgentModelDisplay`; line 134 `getAgentModelOptions`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export constant | `AGENT_MODEL_OPTIONS` |
| 13 | 0 | export type | `AgentModelAlias` |
| 15 | 0 | export type | `AgentModelOption` |
| 25 | 0 | export function | `getDefaultSubagentModel` |
| 37 | 0 | export function | `getAgentModel` |
| 58 | 1 | function constant | `applyParentRegionPrefix` |
| 110 | 0 | function | `aliasMatchesParentTier` |
| 124 | 0 | export function | `getAgentModelDisplay` |
| 134 | 0 | export function | `getAgentModelOptions` |

### `utils/model/aliases.ts`

- Source: `restored-src/src/utils/model/aliases.ts`
- Lines: 25
- Role: Inference: shared utility module for utils/model.
- Public surface: line 1 `MODEL_ALIASES`; line 10 `ModelAlias`; line 12 `isModelAlias`; line 21 `MODEL_FAMILY_ALIASES`; line 23 `isModelFamilyAlias`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `MODEL_ALIASES` |
| 10 | 0 | export type | `ModelAlias` |
| 12 | 0 | export function | `isModelAlias` |
| 21 | 0 | export constant | `MODEL_FAMILY_ALIASES` |
| 23 | 0 | export function | `isModelFamilyAlias` |

### `utils/model/antModels.ts`

- Source: `restored-src/src/utils/model/antModels.ts`
- Lines: 64
- Role: Inference: shared utility module for utils/model.
- Public surface: line 4 `AntModel`; line 18 `AntModelSwitchCalloutConfig`; line 24 `AntModelOverrideConfig`; line 34 `getAntModelOverrideConfig`; line 44 `getAntModels`; line 51 `resolveAntModel`
- Internal dependencies: `relative` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `AntModel` |
| 18 | 0 | export type | `AntModelSwitchCalloutConfig` |
| 24 | 0 | export type | `AntModelOverrideConfig` |
| 34 | 0 | export function | `getAntModelOverrideConfig` |
| 44 | 0 | export function | `getAntModels` |
| 51 | 0 | export function | `resolveAntModel` |

### `utils/model/bedrock.ts`

- Source: `restored-src/src/utils/model/bedrock.ts`
- Lines: 265
- Role: Inference: shared utility module for utils/model.
- Public surface: line 7 `getBedrockInferenceProfiles`; line 43 `findFirstMatch`; line 96 `createBedrockRuntimeClient`; line 141 `getInferenceProfileBackingModel`; line 181 `isFoundationModel`; line 199 `extractModelIdFromArn`; line 210 `BedrockRegionPrefix`; line 222 `getBedrockRegionPrefix`; line 248 `applyBedrockRegionPrefix`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function constant | `getBedrockInferenceProfiles` |
| 43 | 0 | export function | `findFirstMatch` |
| 50 | 0 | async function | `createBedrockClient` |
| 77 | 3 | object function property | `httpAuthSchemeProvider` |
| 96 | 0 | export async function | `createBedrockRuntimeClient` |
| 141 | 0 | export function constant | `getInferenceProfileBackingModel` |
| 181 | 0 | export function | `isFoundationModel` |
| 189 | 0 | constant | `BEDROCK_REGION_PREFIXES` |
| 199 | 0 | export function | `extractModelIdFromArn` |
| 210 | 0 | export type | `BedrockRegionPrefix` |
| 222 | 0 | export function | `getBedrockRegionPrefix` |
| 248 | 0 | export function | `applyBedrockRegionPrefix` |

### `utils/model/check1mAccess.ts`

- Source: `restored-src/src/utils/model/check1mAccess.ts`
- Lines: 72
- Role: Inference: shared utility module for utils/model.
- Public surface: line 46 `checkOpus1mAccess`; line 60 `checkSonnet1mAccess`
- Internal dependencies: `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | function | `isExtraUsageEnabled` |
| 46 | 0 | export function | `checkOpus1mAccess` |
| 60 | 0 | export function | `checkSonnet1mAccess` |

### `utils/model/configs.ts`

- Source: `restored-src/src/utils/model/configs.ts`
- Lines: 118
- Role: Inference: shared utility module for utils/model.
- Public surface: line 4 `ModelConfig`; line 9 `CLAUDE_3_7_SONNET_CONFIG`; line 16 `CLAUDE_3_5_V2_SONNET_CONFIG`; line 23 `CLAUDE_3_5_HAIKU_CONFIG`; line 30 `CLAUDE_HAIKU_4_5_CONFIG`; line 37 `CLAUDE_SONNET_4_CONFIG`; line 44 `CLAUDE_SONNET_4_5_CONFIG`; line 51 `CLAUDE_OPUS_4_CONFIG`; line 58 `CLAUDE_OPUS_4_1_CONFIG`; line 65 `CLAUDE_OPUS_4_5_CONFIG`; line 72 `CLAUDE_OPUS_4_6_CONFIG`; line 79 `CLAUDE_SONNET_4_6_CONFIG`; plus 5 more
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `ModelConfig` |
| 9 | 0 | export constant | `CLAUDE_3_7_SONNET_CONFIG` |
| 16 | 0 | export constant | `CLAUDE_3_5_V2_SONNET_CONFIG` |
| 23 | 0 | export constant | `CLAUDE_3_5_HAIKU_CONFIG` |
| 30 | 0 | export constant | `CLAUDE_HAIKU_4_5_CONFIG` |
| 37 | 0 | export constant | `CLAUDE_SONNET_4_CONFIG` |
| 44 | 0 | export constant | `CLAUDE_SONNET_4_5_CONFIG` |
| 51 | 0 | export constant | `CLAUDE_OPUS_4_CONFIG` |
| 58 | 0 | export constant | `CLAUDE_OPUS_4_1_CONFIG` |
| 65 | 0 | export constant | `CLAUDE_OPUS_4_5_CONFIG` |
| 101 | 0 | export type | `ModelKey` |
| 104 | 0 | export type | `CanonicalModelId` |

### `utils/model/contextWindowUpgradeCheck.ts`

- Source: `restored-src/src/utils/model/contextWindowUpgradeCheck.ts`
- Lines: 47
- Role: Inference: shared utility module for utils/model.
- Public surface: line 35 `getUpgradeMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | function | `getAvailableUpgrade` |
| 35 | 0 | export function | `getUpgradeMessage` |

### `utils/model/deprecation.ts`

- Source: `restored-src/src/utils/model/deprecation.ts`
- Lines: 101
- Role: Inference: shared utility module for utils/model.
- Public surface: line 88 `getModelDeprecationWarning`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `DeprecatedModelInfo` |
| 15 | 0 | type | `NotDeprecatedInfo` |
| 19 | 0 | type | `DeprecationInfo` |
| 21 | 0 | type | `DeprecationEntry` |
| 33 | 0 | constant | `DEPRECATED_MODELS` |
| 66 | 0 | function | `getDeprecatedModelInfo` |
| 88 | 0 | export function | `getModelDeprecationWarning` |

### `utils/model/model.ts`

- Source: `restored-src/src/utils/model/model.ts`
- Lines: 618
- Role: Inference: shared utility module for utils/model.
- Public surface: line 32 `ModelShortName`; line 33 `ModelName`; line 34 `ModelSetting`; line 36 `getSmallFastModel`; line 40 `isNonCustomOpusModel`; line 61 `getUserSpecifiedModelSetting`; line 92 `getMainLoopModel`; line 100 `getBestModel`; line 105 `getDefaultOpusModel`; line 119 `getDefaultSonnetModel`; line 131 `getDefaultHaikuModel`; line 145 `getRuntimeMainLoopModel`; plus 18 more
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export type | `ModelShortName` |
| 33 | 0 | export type | `ModelName` |
| 34 | 0 | export type | `ModelSetting` |
| 36 | 0 | export function | `getSmallFastModel` |
| 40 | 0 | export function | `isNonCustomOpusModel` |
| 61 | 0 | export function | `getUserSpecifiedModelSetting` |
| 92 | 0 | export function | `getMainLoopModel` |
| 100 | 0 | export function | `getBestModel` |
| 105 | 0 | export function | `getDefaultOpusModel` |
| 119 | 0 | export function | `getDefaultSonnetModel` |
| 131 | 0 | export function | `getDefaultHaikuModel` |
| 145 | 0 | export function | `getRuntimeMainLoopModel` |

### `utils/model/modelAllowlist.ts`

- Source: `restored-src/src/utils/model/modelAllowlist.ts`
- Lines: 170
- Role: Inference: shared utility module for utils/model.
- Public surface: line 100 `isModelAllowed`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | function | `modelBelongsToFamily` |
| 27 | 0 | function | `prefixMatchesModel` |
| 39 | 0 | function | `modelMatchesVersionPrefix` |
| 65 | 0 | function | `familyHasSpecificEntries` |
| 100 | 0 | export function | `isModelAllowed` |

### `utils/model/modelCapabilities.ts`

- Source: `restored-src/src/utils/model/modelCapabilities.ts`
- Lines: 118
- Role: Inference: shared utility module for utils/model.
- Public surface: line 36 `ModelCapability`; line 75 `getModelCapability`; line 85 `refreshModelCapabilities`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | constant | `ModelCapabilitySchema` |
| 29 | 0 | constant | `CacheFileSchema` |
| 36 | 0 | export type | `ModelCapability` |
| 38 | 0 | function | `getCacheDir` |
| 42 | 0 | function | `getCachePath` |
| 46 | 0 | function | `isModelCapabilitiesEligible` |
| 54 | 0 | function | `sortForMatching` |
| 61 | 0 | function constant | `loadCache` |
| 75 | 0 | export function | `getModelCapability` |
| 85 | 0 | export async function | `refreshModelCapabilities` |

### `utils/model/modelOptions.ts`

- Source: `restored-src/src/utils/model/modelOptions.ts`
- Lines: 540
- Role: Inference: shared utility module for utils/model.
- Public surface: line 38 `ModelOption`; line 45 `getDefaultOptionForUser`; line 143 `getSonnet46_1MOption`; line 154 `getOpus46_1MOption`; line 219 `getMaxSonnet46_1MOption`; line 229 `getMaxOpus46_1MOption`; line 461 `getModelOptions`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | export type | `ModelOption` |
| 45 | 0 | export function | `getDefaultOptionForUser` |
| 76 | 0 | function | `getCustomSonnetOption` |
| 96 | 0 | function | `getSonnet46Option` |
| 107 | 0 | function | `getCustomOpusOption` |
| 124 | 0 | function | `getOpus41Option` |
| 133 | 0 | function | `getOpus46Option` |
| 143 | 0 | export function | `getSonnet46_1MOption` |
| 154 | 0 | export function | `getOpus46_1MOption` |
| 219 | 0 | export function | `getMaxSonnet46_1MOption` |
| 229 | 0 | export function | `getMaxOpus46_1MOption` |
| 461 | 0 | export function | `getModelOptions` |

### `utils/model/modelStrings.ts`

- Source: `restored-src/src/utils/model/modelStrings.ts`
- Lines: 166
- Role: Inference: shared utility module for utils/model.
- Public surface: line 21 `ModelStrings`; line 84 `resolveOverriddenModel`; line 136 `getModelStrings`; line 152 `ensureModelStringsInitialized`
- Internal dependencies: `relative` (6), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 1 | type | `CanonicalModelId` |
| 13 | 1 | type | `ModelKey` |
| 21 | 0 | export type | `ModelStrings` |
| 23 | 0 | constant | `MODEL_KEYS` |
| 25 | 0 | function | `getBuiltinModelStrings` |
| 33 | 0 | async function | `getBedrockModelStrings` |
| 63 | 0 | function | `applyModelOverrides` |
| 84 | 0 | export function | `resolveOverriddenModel` |
| 102 | 0 | constant | `updateBedrockModelStrings` |
| 118 | 0 | function | `initModelStrings` |
| 136 | 0 | export function | `getModelStrings` |
| 152 | 0 | export async function | `ensureModelStringsInitialized` |

### `utils/model/modelSupportOverrides.ts`

- Source: `restored-src/src/utils/model/modelSupportOverrides.ts`
- Lines: 50
- Role: Inference: shared utility module for utils/model.
- Public surface: line 4 `ModelCapabilityOverride`; line 30 `get3PModelCapabilityOverride`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `ModelCapabilityOverride` |
| 11 | 0 | constant | `TIERS` |
| 30 | 0 | export function constant | `get3PModelCapabilityOverride` |

### `utils/model/providers.ts`

- Source: `restored-src/src/utils/model/providers.ts`
- Lines: 40
- Role: Inference: shared utility module for utils/model.
- Public surface: line 4 `APIProvider`; line 6 `getAPIProvider`; line 16 `getAPIProviderForStatsig`; line 25 `isFirstPartyAnthropicBaseUrl`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `APIProvider` |
| 6 | 0 | export function | `getAPIProvider` |
| 16 | 0 | export function | `getAPIProviderForStatsig` |
| 25 | 0 | export function | `isFirstPartyAnthropicBaseUrl` |

### `utils/model/validateModel.ts`

- Source: `restored-src/src/utils/model/validateModel.ts`
- Lines: 159
- Role: Inference: shared utility module for utils/model.
- Public surface: line 20 `validateModel`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `validModelCache` |
| 20 | 0 | export async function | `validateModel` |
| 84 | 0 | function | `handleValidationError` |
| 144 | 0 | function | `get3PFallbackSuggestion` |

### `utils/modelCost.ts`

- Source: `restored-src/src/utils/modelCost.ts`
- Lines: 231
- Role: Inference: shared utility module for utils.
- Public surface: line 27 `ModelCosts`; line 36 `COST_TIER_3_15`; line 45 `COST_TIER_15_75`; line 54 `COST_TIER_5_25`; line 63 `COST_TIER_30_150`; line 72 `COST_HAIKU_35`; line 81 `COST_HAIKU_45`; line 94 `getOpus46CostTier`; line 104 `MODEL_COSTS`; line 144 `getModelCosts`; line 177 `calculateUSDCost`; line 186 `calculateCostFromTokens`; plus 2 more
- Internal dependencies: `relative` (4), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export type | `ModelCosts` |
| 36 | 0 | export constant | `COST_TIER_3_15` |
| 45 | 0 | export constant | `COST_TIER_15_75` |
| 54 | 0 | export constant | `COST_TIER_5_25` |
| 63 | 0 | export constant | `COST_TIER_30_150` |
| 72 | 0 | export constant | `COST_HAIKU_35` |
| 81 | 0 | export constant | `COST_HAIKU_45` |
| 94 | 0 | export function | `getOpus46CostTier` |
| 104 | 0 | export constant | `MODEL_COSTS` |
| 144 | 0 | export function | `getModelCosts` |
| 177 | 0 | export function | `calculateUSDCost` |
| 186 | 0 | export function | `calculateCostFromTokens` |

### `utils/modifiers.ts`

- Source: `restored-src/src/utils/modifiers.ts`
- Lines: 36
- Role: Inference: shared utility module for utils.
- Public surface: line 1 `ModifierKey`; line 9 `prewarmModifiers`; line 27 `isModifierPressed`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export type | `ModifierKey` |
| 3 | 0 | constant | `prewarmed` |
| 9 | 0 | export function | `prewarmModifiers` |
| 27 | 0 | export function | `isModifierPressed` |

### `utils/mtls.ts`

- Source: `restored-src/src/utils/mtls.ts`
- Lines: 179
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `MTLSConfig`; line 16 `TLSConfig`; line 23 `getMTLSConfig`; line 78 `getMTLSAgent`; line 100 `getWebSocketTLSOptions`; line 117 `getTLSFetchOptions`; line 157 `clearMTLSCache`; line 166 `configureGlobalMTLS`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `MTLSConfig` |
| 16 | 0 | export type | `TLSConfig` |
| 23 | 0 | export function constant | `getMTLSConfig` |
| 78 | 0 | export function constant | `getMTLSAgent` |
| 100 | 0 | export function | `getWebSocketTLSOptions` |
| 117 | 0 | export function | `getTLSFetchOptions` |
| 157 | 0 | export function | `clearMTLSCache` |
| 166 | 0 | export function | `configureGlobalMTLS` |

### `utils/nativeInstaller/download.ts`

- Source: `restored-src/src/utils/nativeInstaller/download.ts`
- Lines: 523
- Role: Inference: shared utility module for utils/nativeInstaller.
- Public surface: line 27 `ARTIFACTORY_REGISTRY_URL`; line 30 `getLatestVersionFromArtifactory`; line 74 `getLatestVersionFromBinaryRepo`; line 112 `getLatestVersion`; line 151 `downloadVersionFromArtifactory`; line 382 `downloadVersionFromBinaryRepo`; line 487 `downloadVersion`; line 521 `MAX_DOWNLOAD_RETRIES`; line 521 `StallTimeoutError`; line 522 `STALL_TIMEOUT_MS`; line 523 `_downloadAndVerifyBinaryForTesting`
- Internal dependencies: `relative` (9), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | constant | `GCS_BUCKET_URL` |
| 27 | 0 | export constant | `ARTIFACTORY_REGISTRY_URL` |
| 30 | 0 | export async function | `getLatestVersionFromArtifactory` |
| 74 | 0 | export async function | `getLatestVersionFromBinaryRepo` |
| 112 | 0 | export async function | `getLatestVersion` |
| 151 | 0 | export async function | `downloadVersionFromArtifactory` |
| 272 | 0 | constant | `DEFAULT_STALL_TIMEOUT_MS` |
| 282 | 0 | class | `StallTimeoutError` |
| 382 | 0 | export async function | `downloadVersionFromBinaryRepo` |
| 487 | 0 | export async function | `downloadVersion` |
| 522 | 0 | export constant | `STALL_TIMEOUT_MS` |
| 523 | 0 | export constant | `_downloadAndVerifyBinaryForTesting` |

### `utils/nativeInstaller/index.ts`

- Source: `restored-src/src/utils/nativeInstaller/index.ts`
- Lines: 18
- Role: Inference: shared utility module for utils/nativeInstaller.
- Public surface: line 9 `checkInstall`; line 9 `cleanupNpmInstallations`; line 9 `cleanupOldVersions`; line 9 `cleanupShellAliases`; line 9 `installLatest`; line 9 `lockCurrentVersion`; line 9 `removeInstalledSymlink`; line 9 `SetupMessage`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 1 | type | `SetupMessage` |

### `utils/nativeInstaller/installer.ts`

- Source: `restored-src/src/utils/nativeInstaller/installer.ts`
- Lines: 1708
- Role: Inference: shared utility module for utils/nativeInstaller.
- Public surface: line 74 `VERSION_RETENTION_COUNT`; line 81 `SetupMessage`; line 87 `getPlatform`; line 111 `getBinaryName`; line 623 `removeDirectoryIfEmpty`; line 800 `checkInstall`; line 956 `installLatest`; line 1048 `lockCurrentVersion`; line 1184 `cleanupOldVersions`; line 1465 `removeInstalledSymlink`; line 1492 `cleanupShellAliases`; line 1656 `cleanupNpmInstallations`
- Internal dependencies: `relative` (19), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 74 | 0 | export constant | `VERSION_RETENTION_COUNT` |
| 81 | 0 | export type | `SetupMessage` |
| 87 | 0 | export function | `getPlatform` |
| 111 | 0 | export function | `getBinaryName` |
| 623 | 0 | export async function | `removeDirectoryIfEmpty` |
| 800 | 0 | export async function | `checkInstall` |
| 956 | 0 | export function | `installLatest` |
| 1048 | 0 | export async function | `lockCurrentVersion` |
| 1184 | 0 | export async function | `cleanupOldVersions` |
| 1465 | 0 | export async function | `removeInstalledSymlink` |
| 1492 | 0 | export async function | `cleanupShellAliases` |
| 1656 | 0 | export async function | `cleanupNpmInstallations` |

### `utils/nativeInstaller/packageManagers.ts`

- Source: `restored-src/src/utils/nativeInstaller/packageManagers.ts`
- Lines: 336
- Role: Inference: shared utility module for utils/nativeInstaller.
- Public surface: line 11 `PackageManager`; line 29 `getOsRelease`; line 62 `detectMise`; line 81 `detectAsdf`; line 103 `detectHomebrew`; line 133 `detectWinget`; line 167 `detectPacman`; line 200 `detectDeb`; line 233 `detectRpm`; line 267 `detectApk`; line 302 `getPackageManager`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `PackageManager` |
| 29 | 0 | export function constant | `getOsRelease` |
| 45 | 0 | function | `isDistroFamily` |
| 62 | 0 | export function | `detectMise` |
| 81 | 0 | export function | `detectAsdf` |
| 103 | 0 | export function | `detectHomebrew` |
| 133 | 0 | export function | `detectWinget` |
| 167 | 0 | export async function constant | `detectPacman` |
| 200 | 0 | export async function constant | `detectDeb` |
| 233 | 0 | export async function constant | `detectRpm` |
| 267 | 0 | export async function constant | `detectApk` |
| 302 | 0 | export async function constant | `getPackageManager` |

### `utils/nativeInstaller/pidLock.ts`

- Source: `restored-src/src/utils/nativeInstaller/pidLock.ts`
- Lines: 433
- Role: Inference: shared utility module for utils/nativeInstaller.
- Public surface: line 35 `isPidBasedLockingEnabled`; line 54 `VersionLockContent`; line 64 `LockInfo`; line 82 `isProcessRunning`; line 137 `readLockContent`; line 164 `isLockActive`; line 238 `tryAcquireLock`; line 299 `acquireProcessLifetimeLock`; line 330 `withLock`; line 352 `getAllLockInfo`; line 394 `cleanupStaleLocks`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 0 | export function | `isPidBasedLockingEnabled` |
| 54 | 0 | export type | `VersionLockContent` |
| 64 | 0 | export type | `LockInfo` |
| 76 | 0 | constant | `FALLBACK_STALE_MS` |
| 82 | 0 | export function | `isProcessRunning` |
| 137 | 0 | export function | `readLockContent` |
| 164 | 0 | export function | `isLockActive` |
| 238 | 0 | export async function | `tryAcquireLock` |
| 299 | 0 | export async function | `acquireProcessLifetimeLock` |
| 330 | 0 | export async function | `withLock` |
| 352 | 0 | export function | `getAllLockInfo` |
| 394 | 0 | export function | `cleanupStaleLocks` |

### `utils/notebook.ts`

- Source: `restored-src/src/utils/notebook.ts`
- Lines: 224
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 164 `readNotebook`; line 188 `mapNotebookCellsToToolResult`; line 217 `parseCellId`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `LARGE_OUTPUT_THRESHOLD` |
| 22 | 0 | function | `isLargeOutputs` |
| 34 | 0 | function | `processOutputText` |
| 41 | 0 | function | `extractImage` |
| 59 | 0 | function | `processOutput` |
| 83 | 0 | function | `processCell` |
| 119 | 0 | function | `cellContentToToolResult` |
| 134 | 0 | function | `cellOutputToToolResult` |
| 155 | 0 | function | `getToolResultFromCell` |
| 164 | 0 | export async function | `readNotebook` |
| 188 | 0 | export function | `mapNotebookCellsToToolResult` |
| 217 | 0 | export function | `parseCellId` |

### `utils/objectGroupBy.ts`

- Source: `restored-src/src/utils/objectGroupBy.ts`
- Lines: 18
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `objectGroupBy`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `objectGroupBy` |

### `utils/pasteStore.ts`

- Source: `restored-src/src/utils/pasteStore.ts`
- Lines: 104
- Role: Inference: shared utility module for utils.
- Public surface: line 21 `hashPastedText`; line 37 `storePastedText`; line 59 `retrievePastedText`; line 76 `cleanupOldPastes`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `PASTE_STORE_DIR` |
| 13 | 0 | function | `getPasteStoreDir` |
| 21 | 0 | export function | `hashPastedText` |
| 28 | 0 | function | `getPastePath` |
| 37 | 0 | export async function | `storePastedText` |
| 59 | 0 | export async function | `retrievePastedText` |
| 76 | 0 | export async function | `cleanupOldPastes` |

### `utils/path.ts`

- Source: `restored-src/src/utils/path.ts`
- Lines: 155
- Role: Inference: shared utility module for utils.
- Public surface: line 32 `expandPath`; line 95 `toRelativePath`; line 109 `getDirectoryForPath`; line 133 `containsPathTraversal`; line 138 `sanitizePath`; line 149 `normalizePathForConfigKey`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export function | `expandPath` |
| 95 | 0 | export function | `toRelativePath` |
| 109 | 0 | export function | `getDirectoryForPath` |
| 133 | 0 | export function | `containsPathTraversal` |
| 138 | 0 | re-export | `sanitizePath` |
| 149 | 0 | export function | `normalizePathForConfigKey` |

### `utils/pdf.ts`

- Source: `restored-src/src/utils/pdf.ts`
- Lines: 300
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `PDFError`; line 25 `PDFResult`; line 34 `readPDF`; line 119 `getPDFPageCount`; line 137 `PDFExtractPagesResult`; line 152 `resetPdftoppmCache`; line 160 `isPdftoppmAvailable`; line 179 `extractPDFPages`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export type | `PDFError` |
| 25 | 0 | export type | `PDFResult` |
| 34 | 0 | export async function | `readPDF` |
| 119 | 0 | export async function | `getPDFPageCount` |
| 137 | 0 | export type | `PDFExtractPagesResult` |
| 152 | 0 | export function | `resetPdftoppmCache` |
| 160 | 0 | export async function | `isPdftoppmAvailable` |
| 179 | 0 | export async function | `extractPDFPages` |

### `utils/pdfUtils.ts`

- Source: `restored-src/src/utils/pdfUtils.ts`
- Lines: 70
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `DOCUMENT_EXTENSIONS`; line 16 `parsePDFPageRange`; line 59 `isPDFSupported`; line 67 `isPDFExtension`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `DOCUMENT_EXTENSIONS` |
| 16 | 0 | export function | `parsePDFPageRange` |
| 59 | 0 | export function | `isPDFSupported` |
| 67 | 0 | export function | `isPDFExtension` |

### `utils/peerAddress.ts`

- Source: `restored-src/src/utils/peerAddress.ts`
- Lines: 21
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `parseAddress`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `parseAddress` |

### `utils/permissions/autoModeState.ts`

- Source: `restored-src/src/utils/permissions/autoModeState.ts`
- Lines: 39
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 11 `setAutoModeActive`; line 15 `isAutoModeActive`; line 19 `setAutoModeFlagCli`; line 23 `getAutoModeFlagCli`; line 27 `setAutoModeCircuitBroken`; line 31 `isAutoModeCircuitBroken`; line 35 `_resetForTesting`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `autoModeActive` |
| 5 | 0 | constant | `autoModeFlagCli` |
| 9 | 0 | constant | `autoModeCircuitBroken` |
| 11 | 0 | export function | `setAutoModeActive` |
| 15 | 0 | export function | `isAutoModeActive` |
| 19 | 0 | export function | `setAutoModeFlagCli` |
| 23 | 0 | export function | `getAutoModeFlagCli` |
| 27 | 0 | export function | `setAutoModeCircuitBroken` |
| 31 | 0 | export function | `isAutoModeCircuitBroken` |
| 35 | 0 | export function | `_resetForTesting` |

### `utils/permissions/bashClassifier.ts`

- Source: `restored-src/src/utils/permissions/bashClassifier.ts`
- Lines: 61
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 3 `PROMPT_PREFIX`; line 5 `ClassifierResult`; line 12 `ClassifierBehavior`; line 14 `extractPromptDescription`; line 20 `createPromptRuleContent`; line 24 `isClassifierPermissionsEnabled`; line 28 `getBashPromptDenyDescriptions`; line 32 `getBashPromptAskDescriptions`; line 36 `getBashPromptAllowDescriptions`; line 40 `classifyBashCommand`; line 55 `generateGenericDescription`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `PROMPT_PREFIX` |
| 5 | 0 | export type | `ClassifierResult` |
| 12 | 0 | export type | `ClassifierBehavior` |
| 14 | 0 | export function | `extractPromptDescription` |
| 20 | 0 | export function | `createPromptRuleContent` |
| 24 | 0 | export function | `isClassifierPermissionsEnabled` |
| 28 | 0 | export function | `getBashPromptDenyDescriptions` |
| 32 | 0 | export function | `getBashPromptAskDescriptions` |
| 36 | 0 | export function | `getBashPromptAllowDescriptions` |
| 40 | 0 | export async function | `classifyBashCommand` |
| 55 | 0 | export async function | `generateGenericDescription` |

### `utils/permissions/bypassPermissionsKillswitch.ts`

- Source: `restored-src/src/utils/permissions/bypassPermissionsKillswitch.ts`
- Lines: 155
- Role: Inference: React component or UI helper for utils/permissions.
- Public surface: line 19 `checkAndDisableBypassPermissionsIfNeeded`; line 53 `resetBypassPermissionsCheck`; line 57 `useKickOffCheckAndDisableBypassPermissionsIfNeeded`; line 74 `checkAndDisableAutoModeIfNeeded`; line 123 `resetAutoModeGateCheck`; line 127 `useKickOffCheckAndDisableAutoModeIfNeeded`
- Internal dependencies: `relative` (2), `state` (1), `Tool.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AppState` |
| 17 | 0 | constant | `bypassPermissionsCheckRan` |
| 19 | 0 | export async function | `checkAndDisableBypassPermissionsIfNeeded` |
| 53 | 0 | export function | `resetBypassPermissionsCheck` |
| 57 | 0 | export function | `useKickOffCheckAndDisableBypassPermissionsIfNeeded` |
| 62 | 1 | method/function body | `useEffect` |
| 72 | 0 | constant | `autoModeCheckRan` |
| 74 | 0 | export async function | `checkAndDisableAutoModeIfNeeded` |
| 123 | 0 | export function | `resetAutoModeGateCheck` |
| 127 | 0 | export function | `useKickOffCheckAndDisableAutoModeIfNeeded` |
| 141 | 1 | method/function body | `useEffect` |

### `utils/permissions/classifierDecision.ts`

- Source: `restored-src/src/utils/permissions/classifierDecision.ts`
- Lines: 98
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 96 `isAutoModeAllowlistedTool`
- Internal dependencies: `relative` (25)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | constant | `TERMINAL_CAPTURE_TOOL_NAME` |
| 32 | 0 | constant | `OVERFLOW_TEST_TOOL_NAME` |
| 37 | 0 | constant | `VERIFY_PLAN_EXECUTION_TOOL_NAME` |
| 43 | 0 | constant | `WORKFLOW_TOOL_NAME` |
| 56 | 0 | constant | `SAFE_YOLO_ALLOWLISTED_TOOLS` |
| 96 | 0 | export function | `isAutoModeAllowlistedTool` |

### `utils/permissions/classifierShared.ts`

- Source: `restored-src/src/utils/permissions/classifierShared.ts`
- Lines: 39
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 15 `extractToolUseBlock`; line 30 `parseClassifierResponse`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `extractToolUseBlock` |
| 30 | 0 | export function | `parseClassifierResponse` |

### `utils/permissions/dangerousPatterns.ts`

- Source: `restored-src/src/utils/permissions/dangerousPatterns.ts`
- Lines: 80
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 18 `CROSS_PLATFORM_CODE_EXEC`; line 44 `DANGEROUS_BASH_PATTERNS`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export constant | `CROSS_PLATFORM_CODE_EXEC` |
| 44 | 0 | export constant | `DANGEROUS_BASH_PATTERNS` |

### `utils/permissions/denialTracking.ts`

- Source: `restored-src/src/utils/permissions/denialTracking.ts`
- Lines: 45
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 7 `DenialTrackingState`; line 12 `DENIAL_LIMITS`; line 17 `createDenialTrackingState`; line 24 `recordDenial`; line 32 `recordSuccess`; line 40 `shouldFallbackToPrompting`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `DenialTrackingState` |
| 12 | 0 | export constant | `DENIAL_LIMITS` |
| 17 | 0 | export function | `createDenialTrackingState` |
| 24 | 0 | export function | `recordDenial` |
| 32 | 0 | export function | `recordSuccess` |
| 40 | 0 | export function | `shouldFallbackToPrompting` |

### `utils/permissions/filesystem.ts`

- Source: `restored-src/src/utils/permissions/filesystem.ts`
- Lines: 1777
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 57 `DANGEROUS_FILES`; line 74 `DANGEROUS_DIRECTORIES`; line 90 `normalizeCaseForComparison`; line 101 `getClaudeSkillScope`; line 170 `relativePath`; line 187 `toPosixPath`; line 200 `isClaudeSettingsPath`; line 261 `getSessionMemoryDir`; line 269 `getSessionMemoryPath`; line 298 `isScratchpadEnabled`; line 307 `getClaudeTempDirName`; line 331 `getClaudeTempDir`; plus 16 more
- Internal dependencies: `relative` (21), `tools` (2), `memdir` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 57 | 0 | export constant | `DANGEROUS_FILES` |
| 74 | 0 | export constant | `DANGEROUS_DIRECTORIES` |
| 90 | 0 | export function | `normalizeCaseForComparison` |
| 101 | 0 | export function | `getClaudeSkillScope` |
| 170 | 5 | export function | `relativePath` |
| 187 | 5 | export function | `toPosixPath` |
| 200 | 5 | export function | `isClaudeSettingsPath` |
| 261 | 5 | export function | `getSessionMemoryDir` |
| 269 | 5 | export function | `getSessionMemoryPath` |
| 298 | 5 | export function | `isScratchpadEnabled` |
| 307 | 5 | export function | `getClaudeTempDirName` |
| 331 | 5 | export function constant | `getClaudeTempDir` |

### `utils/permissions/getNextPermissionMode.ts`

- Source: `restored-src/src/utils/permissions/getNextPermissionMode.ts`
- Lines: 101
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 34 `getNextPermissionMode`; line 88 `cyclePermissionMode`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | function | `canCycleToAuto` |
| 34 | 0 | export function | `getNextPermissionMode` |
| 88 | 0 | export function | `cyclePermissionMode` |

### `utils/permissions/pathValidation.ts`

- Source: `restored-src/src/utils/permissions/pathValidation.ts`
- Lines: 485
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 27 `FileOperationType`; line 29 `PathCheckResult`; line 34 `ResolvedPathCheckResult`; line 38 `formatDirectoryList`; line 57 `getGlobBaseDirectory`; line 80 `expandTilde`; line 101 `isPathInSandboxWriteAllowlist`; line 141 `isPathAllowed`; line 269 `validateGlobPattern`; line 331 `isDangerousRemovalPath`; line 373 `validatePath`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | constant | `MAX_DIRS_TO_LIST` |
| 25 | 0 | constant | `GLOB_PATTERN_REGEX` |
| 27 | 0 | export type | `FileOperationType` |
| 29 | 0 | export type | `PathCheckResult` |
| 34 | 0 | export type | `ResolvedPathCheckResult` |
| 38 | 0 | export function | `formatDirectoryList` |
| 57 | 0 | export function | `getGlobBaseDirectory` |
| 80 | 0 | export function | `expandTilde` |
| 101 | 0 | export function | `isPathInSandboxWriteAllowlist` |
| 141 | 0 | export function | `isPathAllowed` |
| 269 | 0 | export function | `validateGlobPattern` |
| 331 | 0 | export function | `isDangerousRemovalPath` |

### `utils/permissions/permissionExplainer.ts`

- Source: `restored-src/src/utils/permissions/permissionExplainer.ts`
- Lines: 250
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 14 `RiskLevel`; line 28 `PermissionExplanation`; line 139 `isPermissionExplainerEnabled`; line 147 `generatePermissionExplanation`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export type | `RiskLevel` |
| 17 | 0 | constant | `RISK_LEVEL_NUMERIC` |
| 24 | 0 | constant | `ERROR_TYPE_PARSE` |
| 25 | 0 | constant | `ERROR_TYPE_NETWORK` |
| 26 | 0 | constant | `ERROR_TYPE_UNKNOWN` |
| 28 | 0 | export type | `PermissionExplanation` |
| 35 | 0 | type | `GenerateExplanationParams` |
| 43 | 0 | constant | `SYSTEM_PROMPT` |
| 46 | 0 | constant | `EXPLAIN_COMMAND_TOOL` |
| 77 | 0 | constant | `RiskAssessmentSchema` |
| 139 | 0 | export function | `isPermissionExplainerEnabled` |
| 147 | 0 | export async function | `generatePermissionExplanation` |

### `utils/permissions/PermissionMode.ts`

- Source: `restored-src/src/utils/permissions/PermissionMode.ts`
- Lines: 141
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 14 `EXTERNAL_PERMISSION_MODES`; line 14 `ExternalPermissionMode`; line 14 `PERMISSION_MODES`; line 14 `PermissionMode`; line 21 `permissionModeSchema`; line 22 `externalPermissionModeSchema`; line 97 `isExternalPermissionMode`; line 111 `toExternalPermissionMode`; line 117 `permissionModeFromString`; line 123 `permissionModeTitle`; line 127 `isDefaultMode`; line 131 `permissionModeShortTitle`; plus 2 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export constant | `permissionModeSchema` |
| 22 | 0 | export constant | `externalPermissionModeSchema` |
| 26 | 0 | type | `ModeColorKey` |
| 34 | 0 | type | `PermissionModeConfig` |
| 97 | 0 | export function | `isExternalPermissionMode` |
| 111 | 0 | export function | `toExternalPermissionMode` |
| 117 | 0 | export function | `permissionModeFromString` |
| 123 | 0 | export function | `permissionModeTitle` |
| 127 | 0 | export function | `isDefaultMode` |
| 131 | 0 | export function | `permissionModeShortTitle` |
| 135 | 0 | export function | `permissionModeSymbol` |
| 139 | 0 | export function | `getModeColor` |

### `utils/permissions/PermissionPromptToolResultSchema.ts`

- Source: `restored-src/src/utils/permissions/PermissionPromptToolResultSchema.ts`
- Lines: 127
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 15 `inputSchema`; line 28 `Input`; line 75 `outputSchema`; line 79 `Output`; line 84 `permissionPromptToolResultToPermissionDecision`
- Internal dependencies: `relative` (5), `Tool.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export constant | `inputSchema` |
| 28 | 0 | export type | `Input` |
| 37 | 0 | constant | `decisionClassificationField` |
| 44 | 0 | constant | `PermissionAllowResultSchema` |
| 65 | 0 | constant | `PermissionDenyResultSchema` |
| 75 | 0 | export constant | `outputSchema` |
| 79 | 0 | export type | `Output` |
| 84 | 0 | export function | `permissionPromptToolResultToPermissionDecision` |

### `utils/permissions/PermissionResult.ts`

- Source: `restored-src/src/utils/permissions/PermissionResult.ts`
- Lines: 35
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 13 `PermissionAllowDecision`; line 13 `PermissionAskDecision`; line 13 `PermissionDecision`; line 13 `PermissionDecisionReason`; line 13 `PermissionDenyDecision`; line 13 `PermissionMetadata`; line 13 `PermissionResult`; line 24 `getRuleBehaviorDescription`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function | `getRuleBehaviorDescription` |

### `utils/permissions/PermissionRule.ts`

- Source: `restored-src/src/utils/permissions/PermissionRule.ts`
- Lines: 40
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 12 `PermissionBehavior`; line 12 `PermissionRule`; line 12 `PermissionRuleSource`; line 12 `PermissionRuleValue`; line 25 `permissionBehaviorSchema`; line 35 `permissionRuleValueSchema`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | export constant | `permissionBehaviorSchema` |
| 35 | 0 | export constant | `permissionRuleValueSchema` |

### `utils/permissions/permissionRuleParser.ts`

- Source: `restored-src/src/utils/permissions/permissionRuleParser.ts`
- Lines: 198
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 31 `normalizeLegacyToolName`; line 35 `getLegacyToolNames`; line 55 `escapeRuleContent`; line 74 `unescapeRuleContent`; line 93 `permissionRuleValueFromString`; line 144 `permissionRuleValueToString`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `BRIEF_TOOL_NAME` |
| 21 | 0 | constant | `LEGACY_TOOL_NAME_ALIASES` |
| 31 | 0 | export function | `normalizeLegacyToolName` |
| 35 | 0 | export function | `getLegacyToolNames` |
| 55 | 0 | export function | `escapeRuleContent` |
| 74 | 0 | export function | `unescapeRuleContent` |
| 93 | 0 | export function | `permissionRuleValueFromString` |
| 144 | 0 | export function | `permissionRuleValueToString` |
| 158 | 0 | function | `findFirstUnescapedChar` |
| 181 | 0 | function | `findLastUnescapedChar` |

### `utils/permissions/permissions.ts`

- Source: `restored-src/src/utils/permissions/permissions.ts`
- Lines: 1486
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 116 `permissionRuleSourceDisplayString`; line 122 `getAllowRules`; line 137 `createPermissionRequestMessage`; line 213 `getDenyRules`; line 223 `getAskRules`; line 275 `toolAlwaysAllowedRule`; line 287 `getDenyRuleForTool`; line 297 `getAskRuleForTool`; line 308 `getDenyRuleForAgent`; line 325 `filterDeniedAgents`; line 349 `getRuleByContentsForTool`; line 362 `getRuleByContentsForToolName`; plus 5 more
- Internal dependencies: `relative` (37)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 116 | 0 | export function | `permissionRuleSourceDisplayString` |
| 122 | 0 | export function | `getAllowRules` |
| 137 | 0 | export function | `createPermissionRequestMessage` |
| 213 | 0 | export function | `getDenyRules` |
| 223 | 0 | export function | `getAskRules` |
| 275 | 0 | export function | `toolAlwaysAllowedRule` |
| 287 | 0 | export function | `getDenyRuleForTool` |
| 297 | 0 | export function | `getAskRuleForTool` |
| 308 | 0 | export function | `getDenyRuleForAgent` |
| 325 | 0 | export function | `filterDeniedAgents` |
| 349 | 0 | export function | `getRuleByContentsForTool` |
| 362 | 0 | export function | `getRuleByContentsForToolName` |

### `utils/permissions/permissionSetup.ts`

- Source: `restored-src/src/utils/permissions/permissionSetup.ts`
- Lines: 1532
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 94 `isDangerousBashPermission`; line 157 `isDangerousPowerShellPermission`; line 240 `isDangerousTaskPermission`; line 258 `DangerousPermissionInfo`; line 295 `findDangerousClassifierPermissions`; line 351 `isOverlyBroadBashAllowRule`; line 365 `isOverlyBroadPowerShellAllowRule`; line 379 `findOverlyBroadBashPermissions`; line 417 `findOverlyBroadPowerShellPermissions`; line 472 `removeDangerousPermissions`; line 510 `stripDangerousPermissionsForAutoMode`; line 561 `restoreDangerousPermissions`; plus 23 more
- Internal dependencies: `relative` (26), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 94 | 0 | export function | `isDangerousBashPermission` |
| 157 | 0 | export function | `isDangerousPowerShellPermission` |
| 240 | 0 | export function | `isDangerousTaskPermission` |
| 258 | 0 | export type | `DangerousPermissionInfo` |
| 295 | 0 | export function | `findDangerousClassifierPermissions` |
| 351 | 0 | export function | `isOverlyBroadBashAllowRule` |
| 365 | 0 | export function | `isOverlyBroadPowerShellAllowRule` |
| 379 | 0 | export function | `findOverlyBroadBashPermissions` |
| 417 | 0 | export function | `findOverlyBroadPowerShellPermissions` |
| 1035 | 0 | export type | `AutoModeGateCheckResult` |
| 1045 | 0 | export type | `AutoModeUnavailableReason` |
| 1311 | 0 | export type | `AutoModeEnabledState` |

### `utils/permissions/permissionsLoader.ts`

- Source: `restored-src/src/utils/permissions/permissionsLoader.ts`
- Lines: 296
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 31 `shouldAllowManagedPermissionRulesOnly`; line 42 `shouldShowAlwaysAllowOptions`; line 120 `loadAllPermissionRulesFromDisk`; line 140 `getPermissionRulesForSource`; line 147 `PermissionRuleFromEditableSettings`; line 163 `deletePermissionRuleFromSettings`; line 229 `addPermissionRulesToSettings`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | export function | `shouldAllowManagedPermissionRulesOnly` |
| 42 | 0 | export function | `shouldShowAlwaysAllowOptions` |
| 46 | 0 | constant | `SUPPORTED_RULE_BEHAVIORS` |
| 61 | 0 | function | `getSettingsForSourceLenient_FOR_EDITING_ONLY_NOT_FOR_READING` |
| 91 | 0 | function | `settingsJsonToRules` |
| 120 | 0 | export function | `loadAllPermissionRulesFromDisk` |
| 140 | 0 | export function | `getPermissionRulesForSource` |
| 147 | 0 | export type | `PermissionRuleFromEditableSettings` |
| 152 | 0 | constant | `EDITABLE_SOURCES` |
| 163 | 0 | export function | `deletePermissionRuleFromSettings` |
| 218 | 0 | function | `getEmptyPermissionSettingsJson` |
| 229 | 0 | export function | `addPermissionRulesToSettings` |

### `utils/permissions/PermissionUpdate.ts`

- Source: `restored-src/src/utils/permissions/PermissionUpdate.ts`
- Lines: 389
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 28 `AdditionalWorkingDirectory`; line 28 `WorkingDirectorySource`; line 30 `extractRules`; line 45 `hasRules`; line 55 `applyPermissionUpdate`; line 196 `applyPermissionUpdates`; line 208 `supportsPersistence`; line 222 `persistPermissionUpdate`; line 349 `persistPermissionUpdates`; line 361 `createReadRuleSuggestion`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | type re-export | `AdditionalWorkingDirectory` |
| 30 | 0 | export function | `extractRules` |
| 45 | 0 | export function | `hasRules` |
| 55 | 0 | export function | `applyPermissionUpdate` |
| 196 | 0 | export function | `applyPermissionUpdates` |
| 208 | 0 | export function | `supportsPersistence` |
| 222 | 0 | export function | `persistPermissionUpdate` |
| 349 | 0 | export function | `persistPermissionUpdates` |
| 361 | 0 | export function | `createReadRuleSuggestion` |

### `utils/permissions/PermissionUpdateSchema.ts`

- Source: `restored-src/src/utils/permissions/PermissionUpdateSchema.ts`
- Lines: 78
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 22 `PermissionUpdate`; line 22 `PermissionUpdateDestination`; line 27 `permissionUpdateDestinationSchema`; line 42 `permissionUpdateSchema`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | type re-export | `PermissionUpdate` |
| 27 | 0 | export constant | `permissionUpdateDestinationSchema` |
| 42 | 0 | export constant | `permissionUpdateSchema` |

### `utils/permissions/shadowedRuleDetection.ts`

- Source: `restored-src/src/utils/permissions/shadowedRuleDetection.ts`
- Lines: 234
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 14 `ShadowType`; line 19 `UnreachableRule`; line 30 `DetectUnreachableRulesOptions`; line 61 `isSharedSettingSource`; line 193 `detectUnreachableRules`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export type | `ShadowType` |
| 19 | 0 | export type | `UnreachableRule` |
| 30 | 0 | export type | `DetectUnreachableRulesOptions` |
| 43 | 0 | type | `ShadowResult` |
| 61 | 0 | export function | `isSharedSettingSource` |
| 72 | 0 | function | `formatSource` |
| 79 | 0 | function | `generateFixSuggestion` |
| 111 | 0 | function | `isAllowRuleShadowedByAskRule` |
| 160 | 0 | function | `isAllowRuleShadowedByDenyRule` |
| 193 | 0 | export function | `detectUnreachableRules` |

### `utils/permissions/shellRuleMatching.ts`

- Source: `restored-src/src/utils/permissions/shellRuleMatching.ts`
- Lines: 228
- Role: Inference: shared utility module for utils/permissions.
- Public surface: line 25 `ShellPermissionRule`; line 43 `permissionRuleExtractPrefix`; line 54 `hasWildcards`; line 90 `matchWildcardPattern`; line 159 `parsePermissionRule`; line 189 `suggestionForExactCommand`; line 211 `suggestionForPrefix`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `ESCAPED_STAR_PLACEHOLDER` |
| 15 | 0 | constant | `ESCAPED_BACKSLASH_PLACEHOLDER` |
| 16 | 0 | constant | `ESCAPED_STAR_PLACEHOLDER_RE` |
| 17 | 0 | constant | `ESCAPED_BACKSLASH_PLACEHOLDER_RE` |
| 25 | 0 | export type | `ShellPermissionRule` |
| 43 | 0 | export function | `permissionRuleExtractPrefix` |
| 54 | 0 | export function | `hasWildcards` |
| 90 | 0 | export function | `matchWildcardPattern` |
| 142 | 1 | function constant | `unescapedStarCount` |
| 159 | 0 | export function | `parsePermissionRule` |
| 189 | 0 | export function | `suggestionForExactCommand` |
| 211 | 0 | export function | `suggestionForPrefix` |

### `utils/permissions/yoloClassifier.ts`

- Source: `restored-src/src/utils/permissions/yoloClassifier.ts`
- Lines: 1495
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/permissions.
- Public surface: line 85 `AutoModeRules`; line 100 `getDefaultExternalAutoModeRules`; line 125 `buildDefaultExternalSystemPrompt`; line 186 `getAutoModeClassifierErrorDumpPath`; line 200 `getAutoModeClassifierTranscript`; line 260 `YOLO_CLASSIFIER_TOOL_NAME`; line 291 `TranscriptEntry`; line 302 `buildTranscriptEntries`; line 434 `buildTranscriptForClassifier`; line 484 `buildYoloSystemPrompt`; line 1012 `classifyYoloAction`; line 1487 `formatActionForClassifier`
- Internal dependencies: `relative` (27)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 85 | 0 | export type | `AutoModeRules` |
| 100 | 0 | export function | `getDefaultExternalAutoModeRules` |
| 125 | 0 | export function | `buildDefaultExternalSystemPrompt` |
| 186 | 0 | export function | `getAutoModeClassifierErrorDumpPath` |
| 200 | 0 | export function | `getAutoModeClassifierTranscript` |
| 260 | 0 | export constant | `YOLO_CLASSIFIER_TOOL_NAME` |
| 291 | 0 | export type | `TranscriptEntry` |
| 302 | 0 | export function | `buildTranscriptEntries` |
| 434 | 0 | export function | `buildTranscriptForClassifier` |
| 484 | 0 | export async function | `buildYoloSystemPrompt` |
| 1012 | 0 | export async function | `classifyYoloAction` |
| 1487 | 0 | export function | `formatActionForClassifier` |

### `utils/planModeV2.ts`

- Source: `restored-src/src/utils/planModeV2.ts`
- Lines: 95
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `getPlanModeV2AgentCount`; line 31 `getPlanModeV2ExploreAgentCount`; line 50 `isPlanModeInterviewPhaseEnabled`; line 64 `PewterLedgerVariant`; line 88 `getPewterLedgerVariant`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `getPlanModeV2AgentCount` |
| 31 | 0 | export function | `getPlanModeV2ExploreAgentCount` |
| 50 | 0 | export function | `isPlanModeInterviewPhaseEnabled` |
| 64 | 0 | export type | `PewterLedgerVariant` |
| 88 | 0 | export function | `getPewterLedgerVariant` |

### `utils/plans.ts`

- Source: `restored-src/src/utils/plans.ts`
- Lines: 397
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 32 `getPlanSlug`; line 54 `setPlanSlug`; line 62 `clearPlanSlug`; line 71 `clearAllPlanSlugs`; line 79 `getPlansDirectory`; line 119 `getPlanFilePath`; line 135 `getPlan`; line 164 `copyPlanForResume`; line 239 `copyPlanForFork`; line 360 `persistFileSnapshotIfRemote`
- Internal dependencies: `relative` (12), `types` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | constant | `MAX_SLUG_RETRIES` |
| 32 | 0 | export function | `getPlanSlug` |
| 54 | 0 | export function | `setPlanSlug` |
| 62 | 0 | export function | `clearPlanSlug` |
| 71 | 0 | export function | `clearAllPlanSlugs` |
| 79 | 0 | export function constant | `getPlansDirectory` |
| 119 | 0 | export function | `getPlanFilePath` |
| 135 | 0 | export function | `getPlan` |
| 149 | 0 | function | `getSlugFromLog` |
| 164 | 0 | export async function | `copyPlanForResume` |
| 239 | 0 | export async function | `copyPlanForFork` |
| 360 | 0 | export async function | `persistFileSnapshotIfRemote` |

### `utils/platform.ts`

- Source: `restored-src/src/utils/platform.ts`
- Lines: 150
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `Platform`; line 9 `SUPPORTED_PLATFORMS`; line 11 `getPlatform`; line 51 `getWslVersion`; line 81 `LinuxDistroInfo`; line 87 `getLinuxDistroInfo`; line 129 `detectVcs`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `Platform` |
| 9 | 0 | export constant | `SUPPORTED_PLATFORMS` |
| 11 | 0 | export function constant | `getPlatform` |
| 51 | 0 | export function constant | `getWslVersion` |
| 81 | 0 | export type | `LinuxDistroInfo` |
| 87 | 0 | export function constant | `getLinuxDistroInfo` |
| 118 | 0 | constant | `VCS_MARKERS` |
| 129 | 0 | export async function | `detectVcs` |

### `utils/plugins/addDirPluginSettings.ts`

- Source: `restored-src/src/utils/plugins/addDirPluginSettings.ts`
- Lines: 71
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 34 `getAddDirEnabledPlugins`; line 56 `getAddDirExtraMarketplaces`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `ExtraKnownMarketplace` |
| 22 | 0 | constant | `SETTINGS_FILES` |
| 34 | 0 | export function | `getAddDirEnabledPlugins` |
| 56 | 0 | export function | `getAddDirExtraMarketplaces` |

### `utils/plugins/cacheUtils.ts`

- Source: `restored-src/src/utils/plugins/cacheUtils.ts`
- Lines: 196
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/plugins.
- Public surface: line 26 `clearAllPluginCaches`; line 44 `clearAllCaches`; line 56 `markPluginVersionOrphaned`; line 74 `cleanupOrphanedPluginVersionsInBackground`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `ORPHANED_AT_FILENAME` |
| 24 | 0 | constant | `CLEANUP_AGE_MS` |
| 26 | 0 | export function | `clearAllPluginCaches` |
| 44 | 0 | export function | `clearAllCaches` |
| 56 | 0 | export async function | `markPluginVersionOrphaned` |
| 74 | 0 | export async function | `cleanupOrphanedPluginVersionsInBackground` |
| 118 | 0 | function | `getOrphanedAtPath` |
| 122 | 0 | async function | `removeOrphanedAtMarker` |
| 133 | 0 | function | `getInstalledVersionPaths` |
| 149 | 0 | async function | `processOrphanedPluginVersion` |
| 179 | 0 | async function | `removeIfEmpty` |
| 189 | 0 | async function | `readSubdirs` |

### `utils/plugins/dependencyResolver.ts`

- Source: `restored-src/src/utils/plugins/dependencyResolver.ts`
- Lines: 305
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 38 `qualifyDependency`; line 53 `DependencyLookupResult`; line 58 `ResolutionResult`; line 95 `resolveDependencyClosure`; line 177 `verifyAndDemote`; line 244 `findReverseDependents`; line 275 `getEnabledPluginIdsForScope`; line 289 `formatDependencyCountSuffix`; line 300 `formatReverseDependentsSuffix`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | constant | `INLINE_MARKETPLACE` |
| 38 | 0 | export function | `qualifyDependency` |
| 53 | 0 | export type | `DependencyLookupResult` |
| 58 | 0 | export type | `ResolutionResult` |
| 95 | 0 | export async function | `resolveDependencyClosure` |
| 106 | 1 | async function | `walk` |
| 177 | 0 | export function | `verifyAndDemote` |
| 244 | 0 | export function | `findReverseDependents` |
| 275 | 0 | export function | `getEnabledPluginIdsForScope` |
| 289 | 0 | export function | `formatDependencyCountSuffix` |
| 300 | 0 | export function | `formatReverseDependentsSuffix` |

### `utils/plugins/fetchTelemetry.ts`

- Source: `restored-src/src/utils/plugins/fetchTelemetry.ts`
- Lines: 135
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 21 `PluginFetchSource`; line 29 `PluginFetchOutcome`; line 79 `logPluginFetch`; line 108 `classifyFetchError`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 21 | 0 | export type | `PluginFetchSource` |
| 29 | 0 | export type | `PluginFetchOutcome` |
| 35 | 0 | constant | `KNOWN_PUBLIC_HOSTS` |
| 54 | 0 | function | `extractHost` |
| 75 | 0 | function | `isOfficialRepo` |
| 79 | 0 | export function | `logPluginFetch` |
| 108 | 0 | export function | `classifyFetchError` |

### `utils/plugins/gitAvailability.ts`

- Source: `restored-src/src/utils/plugins/gitAvailability.ts`
- Lines: 69
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 42 `checkGitAvailable`; line 59 `markGitUnavailable`; line 67 `clearGitAvailabilityCache`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | async function | `isCommandAvailable` |
| 42 | 0 | export async function constant | `checkGitAvailable` |
| 59 | 0 | export function | `markGitUnavailable` |
| 67 | 0 | export function | `clearGitAvailabilityCache` |

### `utils/plugins/headlessPluginInstall.ts`

- Source: `restored-src/src/utils/plugins/headlessPluginInstall.ts`
- Lines: 174
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 43 `installPluginsForHeadless`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 43 | 0 | export async function | `installPluginsForHeadless` |
| 102 | 4 | object function property | `onProgress` |

### `utils/plugins/hintRecommendation.ts`

- Source: `restored-src/src/utils/plugins/hintRecommendation.ts`
- Lines: 164
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 41 `PluginHintRecommendation`; line 65 `maybeRecordPluginHint`; line 94 `_resetHintRecommendationForTesting`; line 103 `resolvePluginHint`; line 141 `markHintPluginShown`; line 156 `disableHintRecommendations`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 16 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 20 | 1 | type | `ClaudeCodeHint` |
| 39 | 0 | constant | `MAX_SHOWN_PLUGINS` |
| 41 | 0 | export type | `PluginHintRecommendation` |
| 65 | 0 | export function | `maybeRecordPluginHint` |
| 91 | 0 | constant | `triedThisSession` |
| 94 | 0 | export function | `_resetHintRecommendationForTesting` |
| 103 | 0 | export async function | `resolvePluginHint` |
| 141 | 0 | export function | `markHintPluginShown` |
| 156 | 0 | export function | `disableHintRecommendations` |

### `utils/plugins/installCounts.ts`

- Source: `restored-src/src/utils/plugins/installCounts.ts`
- Lines: 292
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 225 `getInstallCounts`; line 273 `formatInstallCount`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `INSTALL_COUNTS_CACHE_VERSION` |
| 24 | 0 | constant | `INSTALL_COUNTS_CACHE_FILENAME` |
| 25 | 0 | constant | `INSTALL_COUNTS_URL` |
| 27 | 0 | constant | `CACHE_TTL_MS` |
| 32 | 0 | type | `InstallCountsCache` |
| 44 | 0 | type | `GitHubStatsResponse` |
| 54 | 0 | function | `getInstallCountsCachePath` |
| 62 | 0 | async function | `loadInstallCountsCache` |
| 149 | 0 | async function | `saveInstallCountsCache` |
| 184 | 0 | async function | `fetchInstallCountsFromGitHub` |
| 225 | 0 | export async function | `getInstallCounts` |
| 273 | 0 | export function | `formatInstallCount` |

### `utils/plugins/installedPluginsManager.ts`

- Source: `restored-src/src/utils/plugins/installedPluginsManager.ts`
- Lines: 1268
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 41 `PersistableScope`; line 78 `getInstalledPluginsFilePath`; line 86 `getInstalledPluginsV2FilePath`; line 99 `clearInstalledPluginsCache`; line 115 `migrateToSinglePluginFile`; line 250 `resetMigrationState`; line 315 `loadInstalledPluginsV2`; line 406 `addPluginInstallation`; line 452 `removePluginInstallation`; line 488 `getInMemoryInstalledPlugins`; line 502 `loadInstalledPluginsFromDisk`; line 537 `updateInstallationPathOnDisk`; plus 14 more
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 41 | 0 | export type | `PersistableScope` |
| 78 | 0 | export function | `getInstalledPluginsFilePath` |
| 86 | 0 | export function | `getInstalledPluginsV2FilePath` |
| 99 | 0 | export function | `clearInstalledPluginsCache` |
| 115 | 0 | export function | `migrateToSinglePluginFile` |
| 250 | 0 | export function | `resetMigrationState` |
| 315 | 0 | export function | `loadInstalledPluginsV2` |
| 406 | 0 | export function | `addPluginInstallation` |
| 452 | 0 | export function | `removePluginInstallation` |
| 488 | 0 | export function | `getInMemoryInstalledPlugins` |
| 502 | 0 | export function | `loadInstalledPluginsFromDisk` |
| 537 | 0 | export function | `updateInstallationPathOnDisk` |

### `utils/plugins/loadPluginAgents.ts`

- Source: `restored-src/src/utils/plugins/loadPluginAgents.ts`
- Lines: 348
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/plugins.
- Public surface: line 231 `loadPluginAgents`; line 346 `clearPluginAgentCache`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `AgentMemoryScope` |
| 35 | 0 | constant | `VALID_MEMORY_SCOPES` |
| 37 | 0 | async function | `loadAgentsFromDirectory` |
| 65 | 0 | async function | `loadAgentFromFile` |
| 205 | 3 | object function property | `getSystemPrompt` |
| 231 | 0 | export function constant | `loadPluginAgents` |
| 346 | 0 | export function | `clearPluginAgentCache` |

### `utils/plugins/loadPluginCommands.ts`

- Source: `restored-src/src/utils/plugins/loadPluginCommands.ts`
- Lines: 946
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 414 `getPluginCommands`; line 679 `clearPluginCommandCache`; line 840 `getPluginSkills`; line 944 `clearPluginSkillsCache`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | type | `PluginMarkdownFile` |
| 46 | 0 | type | `LoadConfig` |
| 53 | 0 | function | `isSkillFile` |
| 60 | 0 | function | `getCommandNameFromFile` |
| 102 | 0 | async function | `collectMarkdownFiles` |
| 135 | 0 | function | `transformPluginSkillFiles` |
| 169 | 0 | async function | `loadCommandsFromDirectory` |
| 218 | 0 | function | `createPluginCommand` |
| 414 | 0 | export async function constant | `getPluginCommands` |
| 679 | 0 | export function | `clearPluginCommandCache` |
| 840 | 0 | export async function constant | `getPluginSkills` |
| 944 | 0 | export function | `clearPluginSkillsCache` |

### `utils/plugins/loadPluginHooks.ts`

- Source: `restored-src/src/utils/plugins/loadPluginHooks.ts`
- Lines: 287
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 91 `loadPluginHooks`; line 159 `clearPluginHookCache`; line 179 `pruneRemovedPluginHooks`; line 212 `resetHotReloadState`; line 233 `getPluginAffectingSettingsSnapshot`; line 255 `setupPluginHookHotReload`
- Internal dependencies: `relative` (8), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `hotReloadSubscribed` |
| 28 | 0 | function | `convertPluginHooksToMatchers` |
| 91 | 0 | export async function constant | `loadPluginHooks` |
| 159 | 0 | export function | `clearPluginHookCache` |
| 179 | 0 | export async function | `pruneRemovedPluginHooks` |
| 212 | 0 | export function | `resetHotReloadState` |
| 233 | 0 | export function | `getPluginAffectingSettingsSnapshot` |
| 255 | 0 | export function | `setupPluginHookHotReload` |

### `utils/plugins/loadPluginOutputStyles.ts`

- Source: `restored-src/src/utils/plugins/loadPluginOutputStyles.ts`
- Lines: 178
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 87 `loadPluginOutputStyles`; line 176 `clearPluginOutputStyleCache`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | async function | `loadOutputStylesFromDirectory` |
| 36 | 0 | async function | `loadOutputStyleFromFile` |
| 53 | 2 | function constant | `baseStyleName` |
| 87 | 0 | export function constant | `loadPluginOutputStyles` |
| 176 | 0 | export function | `clearPluginOutputStyleCache` |

### `utils/plugins/lspPluginIntegration.ts`

- Source: `restored-src/src/utils/plugins/lspPluginIntegration.ts`
- Lines: 387
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 57 `loadPluginLspServers`; line 229 `resolvePluginLspEnvironment`; line 298 `addPluginScopeToLspServers`; line 322 `getPluginLspServers`; line 363 `extractLspServersFromPlugins`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 1 | type | `PluginOptionValues` |
| 28 | 0 | function | `validatePathWithinPlugin` |
| 57 | 0 | export async function | `loadPluginLspServers` |
| 127 | 0 | async function | `loadLspServersFromManifest` |
| 229 | 0 | export function | `resolvePluginLspEnvironment` |
| 237 | 1 | function constant | `resolveValue` |
| 298 | 0 | export function | `addPluginScopeToLspServers` |
| 322 | 0 | export async function | `getPluginLspServers` |
| 363 | 0 | export async function | `extractLspServersFromPlugins` |

### `utils/plugins/lspRecommendation.ts`

- Source: `restored-src/src/utils/plugins/lspRecommendation.ts`
- Lines: 374
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 30 `LspPluginRecommendation`; line 222 `getMatchingLspPlugins`; line 316 `addToNeverSuggest`; line 334 `incrementIgnoredCount`; line 351 `isLspRecommendationsDisabled`; line 362 `resetIgnoredCount`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export type | `LspPluginRecommendation` |
| 41 | 0 | constant | `MAX_IGNORED_COUNT` |
| 46 | 0 | function | `isOfficialMarketplace` |
| 53 | 0 | type | `LspInfo` |
| 67 | 0 | function | `extractLspInfoFromManifest` |
| 108 | 0 | function | `isRecord` |
| 147 | 0 | type | `LspPluginInfo` |
| 222 | 0 | export async function | `getMatchingLspPlugins` |
| 316 | 0 | export function | `addToNeverSuggest` |
| 334 | 0 | export function | `incrementIgnoredCount` |
| 351 | 0 | export function | `isLspRecommendationsDisabled` |
| 362 | 0 | export function | `resetIgnoredCount` |

### `utils/plugins/managedPlugins.ts`

- Source: `restored-src/src/utils/plugins/managedPlugins.ts`
- Lines: 27
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 9 `getManagedPluginNames`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `getManagedPluginNames` |

### `utils/plugins/marketplaceHelpers.ts`

- Source: `restored-src/src/utils/plugins/marketplaceHelpers.ts`
- Lines: 592
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 16 `formatFailureDetails`; line 38 `getMarketplaceSourceDisplay`; line 60 `createPluginId`; line 71 `loadMarketplacesWithGracefulDegradation`; line 119 `formatMarketplaceLoadingErrors`; line 159 `getStrictKnownMarketplaces`; line 171 `getBlockedMarketplaces`; line 183 `getPluginTrustMessage`; line 235 `extractHostFromSource`; line 327 `getHostPatternsFromAllowlist`; line 461 `isSourceInBlocklist`; line 480 `isSourceAllowedByPolicy`; plus 3 more
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `formatFailureDetails` |
| 38 | 0 | export function | `getMarketplaceSourceDisplay` |
| 60 | 0 | export function | `createPluginId` |
| 71 | 0 | export async function | `loadMarketplacesWithGracefulDegradation` |
| 119 | 0 | export function | `formatMarketplaceLoadingErrors` |
| 159 | 0 | export function | `getStrictKnownMarketplaces` |
| 171 | 0 | export function | `getBlockedMarketplaces` |
| 183 | 0 | export function | `getPluginTrustMessage` |
| 235 | 0 | export function | `extractHostFromSource` |
| 327 | 0 | export function | `getHostPatternsFromAllowlist` |
| 461 | 0 | export function | `isSourceInBlocklist` |
| 538 | 0 | export type | `EmptyMarketplaceReason` |

### `utils/plugins/marketplaceManager.ts`

- Source: `restored-src/src/utils/plugins/marketplaceManager.ts`
- Lines: 2643
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 110 `getMarketplacesCacheDir`; line 122 `clearMarketplacesCache`; line 129 `KnownMarketplacesConfig`; line 138 `DeclaredMarketplace`; line 161 `getDeclaredMarketplaces`; line 200 `getMarketplaceDeclaringSource`; line 226 `saveMarketplaceToSettings`; line 264 `loadKnownMarketplacesConfig`; line 309 `loadKnownMarketplacesConfigSafe`; line 327 `saveKnownMarketplacesConfig`; line 380 `registerSeedMarketplaces`; line 528 `gitPull`; plus 13 more
- Internal dependencies: `relative` (22)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 110 | 0 | export function | `getMarketplacesCacheDir` |
| 122 | 0 | export function | `clearMarketplacesCache` |
| 129 | 0 | export type | `KnownMarketplacesConfig` |
| 138 | 0 | export type | `DeclaredMarketplace` |
| 161 | 0 | export function | `getDeclaredMarketplaces` |
| 200 | 0 | export function | `getMarketplaceDeclaringSource` |
| 226 | 0 | export function | `saveMarketplaceToSettings` |
| 264 | 0 | export async function | `loadKnownMarketplacesConfig` |
| 309 | 0 | export async function | `loadKnownMarketplacesConfigSafe` |
| 327 | 0 | export async function | `saveKnownMarketplacesConfig` |
| 380 | 0 | export async function | `registerSeedMarketplaces` |
| 998 | 0 | export type | `MarketplaceProgressCallback` |

### `utils/plugins/mcpbHandler.ts`

- Source: `restored-src/src/utils/plugins/mcpbHandler.ts`
- Lines: 968
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 27 `UserConfigValues`; line 35 `UserConfigSchema`; line 40 `McpbLoadResult`; line 50 `McpbNeedsConfigResult`; line 63 `McpbCacheMetadata`; line 74 `ProgressCallback`; line 79 `isMcpbSource`; line 141 `loadMcpServerUserConfig`; line 193 `saveMcpServerUserConfig`; line 346 `validateUserConfig`; line 622 `checkMcpbChanged`; line 698 `loadMcpbFile`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export type | `UserConfigValues` |
| 35 | 0 | export type | `UserConfigSchema` |
| 40 | 0 | export type | `McpbLoadResult` |
| 50 | 0 | export type | `McpbNeedsConfigResult` |
| 63 | 0 | export type | `McpbCacheMetadata` |
| 74 | 0 | export type | `ProgressCallback` |
| 79 | 0 | export function | `isMcpbSource` |
| 141 | 0 | export function | `loadMcpServerUserConfig` |
| 193 | 0 | export function | `saveMcpServerUserConfig` |
| 346 | 0 | export function | `validateUserConfig` |
| 622 | 0 | export async function | `checkMcpbChanged` |
| 698 | 0 | export async function | `loadMcpbFile` |

### `utils/plugins/mcpPluginIntegration.ts`

- Source: `restored-src/src/utils/plugins/mcpPluginIntegration.ts`
- Lines: 634
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 131 `loadPluginMcpServers`; line 272 `UnconfiguredChannel`; line 290 `getUnconfiguredChannels`; line 341 `addPluginScopeToServers`; line 366 `extractMcpServersFromPlugins`; line 465 `resolvePluginMcpEnvironment`; line 589 `getPluginMcpServers`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `McpServerConfig` |
| 34 | 0 | async function | `loadMcpServersFromMcpb` |
| 131 | 0 | export async function | `loadPluginMcpServers` |
| 219 | 0 | async function | `loadMcpServersFromFile` |
| 272 | 0 | export type | `UnconfiguredChannel` |
| 290 | 0 | export function | `getUnconfiguredChannels` |
| 326 | 0 | function | `loadChannelUserConfig` |
| 341 | 0 | export function | `addPluginScopeToServers` |
| 366 | 0 | export async function | `extractMcpServersFromPlugins` |
| 440 | 0 | function | `buildMcpUserConfig` |
| 465 | 0 | export function | `resolvePluginMcpEnvironment` |
| 589 | 0 | export async function | `getPluginMcpServers` |

### `utils/plugins/officialMarketplace.ts`

- Source: `restored-src/src/utils/plugins/officialMarketplace.ts`
- Lines: 25
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 15 `OFFICIAL_MARKETPLACE_SOURCE`; line 25 `OFFICIAL_MARKETPLACE_NAME`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export constant | `OFFICIAL_MARKETPLACE_SOURCE` |
| 25 | 0 | export constant | `OFFICIAL_MARKETPLACE_NAME` |

### `utils/plugins/officialMarketplaceGcs.ts`

- Source: `restored-src/src/utils/plugins/officialMarketplaceGcs.ts`
- Lines: 216
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 47 `fetchOfficialMarketplaceFromGcs`; line 196 `classifyGcsError`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | type | `SafeString` |
| 28 | 0 | constant | `GCS_BASE` |
| 34 | 0 | constant | `ARC_PREFIX` |
| 47 | 0 | export async function | `fetchOfficialMarketplaceFromGcs` |
| 174 | 0 | constant | `KNOWN_FS_CODES` |
| 196 | 0 | export function | `classifyGcsError` |

### `utils/plugins/officialMarketplaceStartupCheck.ts`

- Source: `restored-src/src/utils/plugins/officialMarketplaceStartupCheck.ts`
- Lines: 439
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 36 `OfficialMarketplaceSkipReason`; line 47 `isOfficialMarketplaceAutoInstallDisabled`; line 56 `RETRY_CONFIG`; line 122 `OfficialMarketplaceCheckResult`; line 147 `checkAndInstallOfficialMarketplace`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export type | `OfficialMarketplaceSkipReason` |
| 47 | 0 | export function | `isOfficialMarketplaceAutoInstallDisabled` |
| 56 | 0 | export constant | `RETRY_CONFIG` |
| 66 | 0 | function | `calculateNextRetryDelay` |
| 76 | 0 | function | `shouldRetryInstallation` |
| 122 | 0 | export type | `OfficialMarketplaceCheckResult` |
| 147 | 0 | export async function | `checkAndInstallOfficialMarketplace` |

### `utils/plugins/orphanedPluginFilter.ts`

- Source: `restored-src/src/utils/plugins/orphanedPluginFilter.ts`
- Lines: 114
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 38 `getGlobExclusionsForPluginCache`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `ORPHANED_AT_FILENAME` |
| 26 | 0 | constant | `cachedExclusions` |
| 38 | 0 | export async function | `getGlobExclusionsForPluginCache` |
| 99 | 3 | function | `pathsOverlap` |
| 111 | 3 | function | `normalizeForCompare` |

### `utils/plugins/parseMarketplaceInput.ts`

- Source: `restored-src/src/utils/plugins/parseMarketplaceInput.ts`
- Lines: 162
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 23 `parseMarketplaceInput`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export async function | `parseMarketplaceInput` |
| 93 | 0 | constant | `isWindows` |
| 94 | 0 | constant | `isWindowsPath` |

### `utils/plugins/performStartupChecks.tsx`

- Source: `restored-src/src/utils/plugins/performStartupChecks.tsx`
- Lines: 69
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 24 `performStartupChecks`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `SetAppState` |
| 24 | 0 | export async function | `performStartupChecks` |

### `utils/plugins/pluginAutoupdate.ts`

- Source: `restored-src/src/utils/plugins/pluginAutoupdate.ts`
- Lines: 284
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 35 `PluginAutoUpdateCallback`; line 51 `onPluginsAutoUpdated`; line 71 `getAutoUpdatedPluginNames`; line 161 `updatePluginsForMarketplaces`; line 227 `autoUpdateMarketplacesAndPluginsInBackground`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 0 | export type | `PluginAutoUpdateCallback` |
| 38 | 0 | constant | `pluginUpdateCallback` |
| 42 | 0 | constant | `pendingNotification` |
| 51 | 0 | export function | `onPluginsAutoUpdated` |
| 71 | 0 | export function | `getAutoUpdatedPluginNames` |
| 84 | 0 | async function | `getAutoUpdateEnabledMarketplaces` |
| 108 | 0 | async function | `updatePlugin` |
| 161 | 0 | export async function | `updatePluginsForMarketplaces` |
| 206 | 0 | async function | `updatePlugins` |
| 227 | 0 | export function | `autoUpdateMarketplacesAndPluginsInBackground` |
| 228 | 1 | method/function body | `void` |

### `utils/plugins/pluginBlocklist.ts`

- Source: `restored-src/src/utils/plugins/pluginBlocklist.ts`
- Lines: 127
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 34 `detectDelistedPlugins`; line 64 `detectAndUninstallDelistedPlugins`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | export function | `detectDelistedPlugins` |
| 64 | 0 | export async function | `detectAndUninstallDelistedPlugins` |

### `utils/plugins/pluginDirectories.ts`

- Source: `restored-src/src/utils/plugins/pluginDirectories.ts`
- Lines: 178
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 53 `getPluginsDirectory`; line 85 `getPluginSeedDirs`; line 98 `pluginDataDirPath`; line 119 `getPluginDataDir`; line 130 `getPluginDataDirSize`; line 168 `deletePluginDataDir`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | constant | `PLUGINS_DIR` |
| 23 | 0 | constant | `COWORK_PLUGINS_DIR` |
| 34 | 0 | function | `getPluginsDirectoryName` |
| 53 | 0 | export function | `getPluginsDirectory` |
| 85 | 0 | export function | `getPluginSeedDirs` |
| 92 | 0 | function | `sanitizePluginId` |
| 98 | 0 | export function | `pluginDataDirPath` |
| 119 | 0 | export function | `getPluginDataDir` |
| 130 | 0 | export async function | `getPluginDataDirSize` |
| 135 | 1 | async function constant | `walk` |
| 168 | 0 | export async function | `deletePluginDataDir` |

### `utils/plugins/pluginFlagging.ts`

- Source: `restored-src/src/utils/plugins/pluginFlagging.ts`
- Lines: 208
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 26 `FlaggedPlugin`; line 117 `loadFlaggedPlugins`; line 142 `getFlaggedPlugins`; line 151 `addFlaggedPlugin`; line 172 `markFlaggedPluginsSeen`; line 199 `removeFlaggedPlugin`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | constant | `FLAGGED_PLUGINS_FILENAME` |
| 26 | 0 | export type | `FlaggedPlugin` |
| 31 | 0 | constant | `SEEN_EXPIRY_MS` |
| 34 | 0 | constant | `cache` |
| 36 | 0 | function | `getFlaggedPluginsPath` |
| 40 | 0 | function | `parsePluginsData` |
| 75 | 0 | async function | `readFromDisk` |
| 117 | 0 | export async function | `loadFlaggedPlugins` |
| 142 | 0 | export function | `getFlaggedPlugins` |
| 151 | 0 | export async function | `addFlaggedPlugin` |
| 172 | 0 | export async function | `markFlaggedPluginsSeen` |
| 199 | 0 | export async function | `removeFlaggedPlugin` |

### `utils/plugins/pluginIdentifier.ts`

- Source: `restored-src/src/utils/plugins/pluginIdentifier.ts`
- Lines: 123
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 14 `ExtendedPluginScope`; line 20 `PersistablePluginScope`; line 26 `SETTING_SOURCE_TO_SCOPE`; line 37 `ParsedPluginIdentifier`; line 51 `parsePluginIdentifier`; line 65 `buildPluginId`; line 75 `isOfficialMarketplaceName`; line 104 `scopeToSettingSource`; line 119 `settingSourceToScope`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 1 | type | `PluginScope` |
| 14 | 0 | export type | `ExtendedPluginScope` |
| 20 | 0 | export type | `PersistablePluginScope` |
| 26 | 0 | export constant | `SETTING_SOURCE_TO_SCOPE` |
| 37 | 0 | export type | `ParsedPluginIdentifier` |
| 51 | 0 | export function | `parsePluginIdentifier` |
| 65 | 0 | export function | `buildPluginId` |
| 75 | 0 | export function | `isOfficialMarketplaceName` |
| 104 | 0 | export function | `scopeToSettingSource` |
| 119 | 0 | export function | `settingSourceToScope` |

### `utils/plugins/pluginInstallationHelpers.ts`

- Source: `restored-src/src/utils/plugins/pluginInstallationHelpers.ts`
- Lines: 595
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 64 `PluginInstallationInfo`; line 73 `getCurrentTimestamp`; line 87 `validatePathWithinBase`; line 128 `cacheAndRegisterPlugin`; line 239 `registerPluginInstallation`; line 264 `parsePluginId`; line 282 `InstallCoreResult`; line 304 `formatResolutionError`; line 348 `installResolvedPlugin`; line 486 `InstallPluginResult`; line 493 `InstallPluginParams`; line 506 `installPluginFromMarketplace`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 64 | 0 | export type | `PluginInstallationInfo` |
| 73 | 0 | export function | `getCurrentTimestamp` |
| 87 | 0 | export function | `validatePathWithinBase` |
| 128 | 0 | export async function | `cacheAndRegisterPlugin` |
| 239 | 0 | export function | `registerPluginInstallation` |
| 264 | 0 | export function | `parsePluginId` |
| 282 | 0 | export type | `InstallCoreResult` |
| 304 | 0 | export function | `formatResolutionError` |
| 348 | 0 | export async function | `installResolvedPlugin` |
| 486 | 0 | export type | `InstallPluginResult` |
| 493 | 0 | export type | `InstallPluginParams` |
| 506 | 0 | export async function | `installPluginFromMarketplace` |

### `utils/plugins/pluginLoader.ts`

- Source: `restored-src/src/utils/plugins/pluginLoader.ts`
- Lines: 3302
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 126 `getPluginCachePath`; line 139 `getVersionedCachePathIn`; line 172 `getVersionedCachePath`; line 183 `getVersionedZipCachePath`; line 220 `probeSeedCacheAnyVersion`; line 249 `getLegacyCachePath`; line 266 `resolvePluginPath`; line 293 `copyDir`; line 365 `copyPluginToVersionedCache`; line 492 `installFromNpm`; line 534 `gitClone`; line 718 `installFromGitSubdir`; plus 9 more
- Internal dependencies: `relative` (30)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 126 | 0 | export function | `getPluginCachePath` |
| 139 | 0 | export function | `getVersionedCachePathIn` |
| 172 | 0 | export function | `getVersionedCachePath` |
| 183 | 0 | export function | `getVersionedZipCachePath` |
| 220 | 0 | export async function | `probeSeedCacheAnyVersion` |
| 249 | 0 | export function | `getLegacyCachePath` |
| 266 | 0 | export async function | `resolvePluginPath` |
| 293 | 0 | export async function | `copyDir` |
| 365 | 0 | export async function | `copyPluginToVersionedCache` |
| 492 | 0 | export async function | `installFromNpm` |
| 534 | 0 | export async function | `gitClone` |
| 718 | 0 | export async function | `installFromGitSubdir` |

### `utils/plugins/pluginOptionsStorage.ts`

- Source: `restored-src/src/utils/plugins/pluginOptionsStorage.ts`
- Lines: 400
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 31 `PluginOptionValues`; line 32 `PluginOptionSchema`; line 44 `getPluginStorageId`; line 56 `loadPluginOptions`; line 79 `clearPluginOptionsCache`; line 90 `savePluginOptions`; line 210 `deletePluginOptions`; line 282 `getUnconfiguredOptions`; line 326 `substitutePluginVariables`; line 356 `substituteUserConfigVariables`; line 385 `substituteUserConfigInContent`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 1 | type | `UserConfigSchema` |
| 31 | 0 | export type | `PluginOptionValues` |
| 32 | 0 | export type | `PluginOptionSchema` |
| 44 | 0 | export function | `getPluginStorageId` |
| 56 | 0 | export function constant | `loadPluginOptions` |
| 79 | 0 | export function | `clearPluginOptionsCache` |
| 90 | 0 | export function | `savePluginOptions` |
| 210 | 0 | export function | `deletePluginOptions` |
| 282 | 0 | export function | `getUnconfiguredOptions` |
| 326 | 0 | export function | `substitutePluginVariables` |
| 356 | 0 | export function | `substituteUserConfigVariables` |
| 385 | 0 | export function | `substituteUserConfigInContent` |

### `utils/plugins/pluginPolicy.ts`

- Source: `restored-src/src/utils/plugins/pluginPolicy.ts`
- Lines: 20
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 17 `isPluginBlockedByPolicy`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export function | `isPluginBlockedByPolicy` |

### `utils/plugins/pluginStartupCheck.ts`

- Source: `restored-src/src/utils/plugins/pluginStartupCheck.ts`
- Lines: 341
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 39 `checkEnabledPlugins`; line 96 `getPluginEditableScopes`; line 170 `isPersistableScope`; line 181 `settingSourceToScope`; line 197 `getInstalledPlugins`; line 216 `findMissingPlugins`; line 255 `PluginInstallResult`; line 272 `installSelectedPlugins`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 1 | type | `ExtendedPluginScope` |
| 19 | 1 | type | `PersistablePluginScope` |
| 39 | 0 | export async function | `checkEnabledPlugins` |
| 96 | 0 | export function | `getPluginEditableScopes` |
| 170 | 0 | export function | `isPersistableScope` |
| 181 | 0 | export function | `settingSourceToScope` |
| 197 | 0 | export async function | `getInstalledPlugins` |
| 216 | 0 | export async function | `findMissingPlugins` |
| 255 | 0 | export type | `PluginInstallResult` |
| 263 | 0 | type | `InstallableScope` |
| 272 | 0 | export async function | `installSelectedPlugins` |

### `utils/plugins/pluginVersioning.ts`

- Source: `restored-src/src/utils/plugins/pluginVersioning.ts`
- Lines: 157
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 36 `calculatePluginVersion`; line 114 `getGitCommitSha`; line 127 `getVersionFromPath`; line 155 `isVersionedPath`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export async function | `calculatePluginVersion` |
| 114 | 0 | export function | `getGitCommitSha` |
| 127 | 0 | export function | `getVersionFromPath` |
| 155 | 0 | export function | `isVersionedPath` |

### `utils/plugins/reconciler.ts`

- Source: `restored-src/src/utils/plugins/reconciler.ts`
- Lines: 265
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 30 `MarketplaceDiff`; line 50 `diffMarketplaces`; line 85 `ReconcileOptions`; line 91 `ReconcileProgressEvent`; line 102 `ReconcileResult`; line 114 `reconcileMarketplaces`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 1 | type | `DeclaredMarketplace` |
| 26 | 1 | type | `KnownMarketplacesFile` |
| 27 | 1 | type | `MarketplaceSource` |
| 30 | 0 | export type | `MarketplaceDiff` |
| 50 | 0 | export function | `diffMarketplaces` |
| 85 | 0 | export type | `ReconcileOptions` |
| 91 | 0 | export type | `ReconcileProgressEvent` |
| 102 | 0 | export type | `ReconcileResult` |
| 114 | 0 | export async function | `reconcileMarketplaces` |
| 134 | 1 | type | `WorkItem` |
| 249 | 0 | function | `normalizeSource` |

### `utils/plugins/refresh.ts`

- Source: `restored-src/src/utils/plugins/refresh.ts`
- Lines: 215
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/plugins.
- Public surface: line 40 `RefreshActivePluginsResult`; line 72 `refreshActivePlugins`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | type | `SetAppState` |
| 40 | 0 | export type | `RefreshActivePluginsResult` |
| 72 | 0 | export async function | `refreshActivePlugins` |
| 199 | 0 | function | `mergePluginErrors` |
| 211 | 0 | function | `errorKey` |

### `utils/plugins/schemas.ts`

- Source: `restored-src/src/utils/plugins/schemas.ts`
- Lines: 1681
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 19 `ALLOWED_OFFICIAL_MARKETPLACE_NAMES`; line 48 `isMarketplaceAutoUpdate`; line 71 `BLOCKED_OFFICIAL_NAME_PATTERN`; line 87 `isBlockedOfficialName`; line 107 `OFFICIAL_GITHUB_ORG`; line 119 `validateOfficialNameSource`; line 251 `PluginAuthorSchema`; line 328 `PluginHooksSchema`; line 385 `CommandMetadataSchema`; line 708 `LspServerConfigSchema`; line 884 `PluginManifestSchema`; line 906 `MarketplaceSourceSchema`; plus 32 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export constant | `ALLOWED_OFFICIAL_MARKETPLACE_NAMES` |
| 48 | 0 | export function | `isMarketplaceAutoUpdate` |
| 71 | 0 | export constant | `BLOCKED_OFFICIAL_NAME_PATTERN` |
| 87 | 0 | export function | `isBlockedOfficialName` |
| 107 | 0 | export constant | `OFFICIAL_GITHUB_ORG` |
| 119 | 0 | export function | `validateOfficialNameSource` |
| 251 | 0 | export constant | `PluginAuthorSchema` |
| 328 | 0 | export constant | `PluginHooksSchema` |
| 385 | 0 | export constant | `CommandMetadataSchema` |
| 708 | 0 | export constant | `LspServerConfigSchema` |
| 884 | 0 | export constant | `PluginManifestSchema` |
| 906 | 0 | export constant | `MarketplaceSourceSchema` |

### `utils/plugins/validatePlugin.ts`

- Source: `restored-src/src/utils/plugins/validatePlugin.ts`
- Lines: 903
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 32 `ValidationResult`; line 40 `ValidationError`; line 46 `ValidationWarning`; line 129 `validatePluginManifest`; line 310 `validateMarketplaceManifest`; line 763 `validatePluginContents`; line 814 `validateManifest`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | constant | `MARKETPLACE_ONLY_MANIFEST_FIELDS` |
| 32 | 0 | export type | `ValidationResult` |
| 40 | 0 | export type | `ValidationError` |
| 46 | 0 | export type | `ValidationWarning` |
| 54 | 0 | function | `detectManifestType` |
| 75 | 0 | function | `formatZodErrors` |
| 92 | 0 | function | `checkPathTraversal` |
| 113 | 0 | function | `marketplaceSourceHint` |
| 129 | 0 | export async function | `validatePluginManifest` |
| 310 | 0 | export async function | `validateMarketplaceManifest` |
| 763 | 0 | export async function | `validatePluginContents` |
| 814 | 0 | export async function | `validateManifest` |

### `utils/plugins/walkPluginMarkdown.ts`

- Source: `restored-src/src/utils/plugins/walkPluginMarkdown.ts`
- Lines: 69
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 21 `walkPluginMarkdown`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `SKILL_MD_RE` |
| 21 | 0 | export async function | `walkPluginMarkdown` |
| 29 | 1 | async function | `scan` |

### `utils/plugins/zipCache.ts`

- Source: `restored-src/src/utils/plugins/zipCache.ts`
- Lines: 406
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 55 `isPluginZipCacheEnabled`; line 64 `getPluginZipCachePath`; line 75 `getZipCacheKnownMarketplacesPath`; line 86 `getZipCacheInstalledPluginsPath`; line 97 `getZipCacheMarketplacesDir`; line 108 `getZipCachePluginsDir`; line 125 `getSessionPluginCachePath`; line 146 `cleanupSessionPluginCache`; line 166 `resetSessionPluginCache`; line 175 `atomicWriteToZipCache`; line 216 `createZipFromDirectory`; line 331 `extractZipToDirectory`; plus 3 more
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 55 | 0 | export function | `isPluginZipCacheEnabled` |
| 64 | 0 | export function | `getPluginZipCachePath` |
| 75 | 0 | export function | `getZipCacheKnownMarketplacesPath` |
| 86 | 0 | export function | `getZipCacheInstalledPluginsPath` |
| 97 | 0 | export function | `getZipCacheMarketplacesDir` |
| 108 | 0 | export function | `getZipCachePluginsDir` |
| 125 | 0 | export async function | `getSessionPluginCachePath` |
| 146 | 0 | export async function | `cleanupSessionPluginCache` |
| 166 | 0 | export function | `resetSessionPluginCache` |
| 175 | 0 | export async function | `atomicWriteToZipCache` |
| 216 | 0 | export async function | `createZipFromDirectory` |
| 331 | 0 | export async function | `extractZipToDirectory` |

### `utils/plugins/zipCacheAdapters.ts`

- Source: `restored-src/src/utils/plugins/zipCacheAdapters.ts`
- Lines: 164
- Role: Inference: shared utility module for utils/plugins.
- Public surface: line 38 `readZipCacheKnownMarketplaces`; line 58 `writeZipCacheKnownMarketplaces`; line 72 `readMarketplaceJson`; line 100 `saveMarketplaceJsonToZipCache`; line 141 `syncMarketplacesToZipCache`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 1 | type | `KnownMarketplacesFile` |
| 21 | 1 | type | `PluginMarketplace` |
| 38 | 0 | export async function | `readZipCacheKnownMarketplaces` |
| 58 | 0 | export async function | `writeZipCacheKnownMarketplaces` |
| 72 | 0 | export async function | `readMarketplaceJson` |
| 100 | 0 | export async function | `saveMarketplaceJsonToZipCache` |
| 120 | 0 | async function | `readMarketplaceJsonContent` |
| 141 | 0 | export async function | `syncMarketplacesToZipCache` |

### `utils/powershell/dangerousCmdlets.ts`

- Source: `restored-src/src/utils/powershell/dangerousCmdlets.ts`
- Lines: 185
- Role: Inference: shared utility module for utils/powershell.
- Public surface: line 17 `FILEPATH_EXECUTION_CMDLETS`; line 28 `DANGEROUS_SCRIPT_BLOCK_CMDLETS`; line 45 `MODULE_LOADING_CMDLETS`; line 82 `NETWORK_CMDLETS`; line 92 `ALIAS_HIJACK_CMDLETS`; line 110 `WMI_CIM_CMDLETS`; line 129 `ARG_GATED_CMDLETS`; line 158 `NEVER_SUGGEST`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export constant | `FILEPATH_EXECUTION_CMDLETS` |
| 28 | 0 | export constant | `DANGEROUS_SCRIPT_BLOCK_CMDLETS` |
| 45 | 0 | export constant | `MODULE_LOADING_CMDLETS` |
| 59 | 0 | constant | `SHELLS_AND_SPAWNERS` |
| 72 | 0 | function | `aliasesOf` |
| 82 | 0 | export constant | `NETWORK_CMDLETS` |
| 92 | 0 | export constant | `ALIAS_HIJACK_CMDLETS` |
| 110 | 0 | export constant | `WMI_CIM_CMDLETS` |
| 129 | 0 | export constant | `ARG_GATED_CMDLETS` |
| 158 | 0 | export function constant | `NEVER_SUGGEST` |

### `utils/powershell/parser.ts`

- Source: `restored-src/src/utils/powershell/parser.ts`
- Lines: 1804
- Role: Inference: shared utility module for utils/powershell.
- Public surface: line 43 `CommandElementChild`; line 72 `ParsedCommandElement`; line 164 `ParsedPowerShellCommand`; line 226 `RawCommandElement`; line 234 `RawRedirection`; line 241 `RawPipelineElement`; line 249 `RawStatement`; line 315 `PARSE_SCRIPT_BODY`; line 627 `WINDOWS_MAX_COMMAND_LENGTH`; line 638 `MAX_COMMAND_LENGTH`; line 712 `mapStatementType`; line 749 `mapElementType`; plus 23 more
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 43 | 0 | export type | `CommandElementChild` |
| 72 | 0 | export type | `ParsedCommandElement` |
| 164 | 0 | export type | `ParsedPowerShellCommand` |
| 226 | 0 | export type | `RawCommandElement` |
| 234 | 0 | export type | `RawRedirection` |
| 241 | 0 | export type | `RawPipelineElement` |
| 249 | 0 | export type | `RawStatement` |
| 315 | 0 | export constant | `PARSE_SCRIPT_BODY` |
| 627 | 0 | export constant | `WINDOWS_MAX_COMMAND_LENGTH` |
| 638 | 0 | export constant | `MAX_COMMAND_LENGTH` |
| 712 | 0 | export function | `mapStatementType` |
| 749 | 0 | export function | `mapElementType` |

### `utils/powershell/staticPrefix.ts`

- Source: `restored-src/src/utils/powershell/staticPrefix.ts`
- Lines: 316
- Role: Inference: shared utility module for utils/powershell.
- Public surface: line 166 `getCommandPrefixStatic`; line 204 `getCompoundCommandPrefixesStatic`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 1 | type | `ParsedCommandElement` |
| 30 | 0 | async function | `extractPrefixFromElement` |
| 166 | 0 | export async function | `getCommandPrefixStatic` |
| 204 | 0 | export async function | `getCompoundCommandPrefixesStatic` |
| 294 | 0 | function | `wordAlignedLCP` |

### `utils/preflightChecks.tsx`

- Source: `restored-src/src/utils/preflightChecks.tsx`
- Lines: 150
- Role: Inference: Ink/React UI surface for utils.
- Public surface: line 12 `PreflightCheckResult`; line 78 `PreflightStep`
- Internal dependencies: `relative` (7), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export interface | `PreflightCheckResult` |
| 17 | 0 | async function | `checkEndpoints` |
| 22 | 2 | async function constant | `checkEndpoint` |
| 75 | 0 | interface | `PreflightStepProps` |
| 76 | 1 | object function property | `onSuccess` |
| 78 | 0 | export function | `PreflightStep` |
| 90 | 3 | async function constant | `run` |
| 148 | 1 | function | `_temp` |

### `utils/privacyLevel.ts`

- Source: `restored-src/src/utils/privacyLevel.ts`
- Lines: 55
- Role: Inference: shared utility module for utils.
- Public surface: line 20 `getPrivacyLevel`; line 34 `isEssentialTrafficOnly`; line 42 `isTelemetryDisabled`; line 50 `getEssentialTrafficOnlyReason`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `PrivacyLevel` |
| 20 | 0 | export function | `getPrivacyLevel` |
| 34 | 0 | export function | `isEssentialTrafficOnly` |
| 42 | 0 | export function | `isTelemetryDisabled` |
| 50 | 0 | export function | `getEssentialTrafficOnlyReason` |

### `utils/process.ts`

- Source: `restored-src/src/utils/process.ts`
- Lines: 68
- Role: Inference: shared utility module for utils.
- Public surface: line 12 `registerProcessOutputErrorHandlers`; line 28 `writeToStdout`; line 32 `writeToStderr`; line 38 `exitWithError`; line 50 `peekForStdinData`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | function | `handleEPIPE` |
| 12 | 0 | export function | `registerProcessOutputErrorHandlers` |
| 17 | 0 | function | `writeOut` |
| 28 | 0 | export function | `writeToStdout` |
| 32 | 0 | export function | `writeToStderr` |
| 38 | 0 | export function | `exitWithError` |
| 50 | 0 | export function | `peekForStdinData` |
| 55 | 2 | function constant | `done` |
| 61 | 2 | function constant | `onEnd` |
| 62 | 2 | function constant | `onFirstData` |

### `utils/processUserInput/processBashCommand.tsx`

- Source: `restored-src/src/utils/processUserInput/processBashCommand.tsx`
- Lines: 139
- Role: Inference: Ink/React UI surface for utils/processUserInput.
- Public surface: line 17 `processBashCommand`
- Internal dependencies: `relative` (8), `tools` (2), `types` (2), `components` (1), `Tool.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export async function | `processBashCommand` |
| 49 | 3 | object function property | `setToolJSX` |
| 55 | 2 | function constant | `onProgress` |
| 74 | 2 | type | `PSMod` |

### `utils/processUserInput/processSlashCommand.tsx`

- Source: `restored-src/src/utils/processUserInput/processSlashCommand.tsx`
- Lines: 921
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/processUserInput.
- Public surface: line 304 `looksLikeCommand`; line 309 `processSlashCommand`; line 786 `formatSkillLoadingMetadata`; line 817 `processPromptSlashCommand`
- Internal dependencies: `relative` (40), `bootstrap` (1), `commands.js` (1), `constants` (1), `Tool.js` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 49 | 0 | type | `SlashCommandResult` |
| 56 | 0 | constant | `MCP_SETTLE_POLL_MS` |
| 57 | 0 | constant | `MCP_SETTLE_TIMEOUT_MS` |
| 62 | 0 | async function | `executeForkedSlashCommand` |
| 304 | 0 | export function | `looksLikeCommand` |
| 309 | 0 | export async function | `processSlashCommand` |
| 525 | 0 | async function | `getMessagesForSlashCommand` |
| 778 | 0 | function | `formatCommandInput` |
| 786 | 0 | export function | `formatSkillLoadingMetadata` |
| 794 | 0 | function | `formatSlashCommandLoadingMetadata` |
| 803 | 0 | function | `formatCommandLoadingMetadata` |
| 817 | 0 | export async function | `processPromptSlashCommand` |

### `utils/processUserInput/processTextPrompt.ts`

- Source: `restored-src/src/utils/processUserInput/processTextPrompt.ts`
- Lines: 100
- Role: Inference: shared utility module for utils/processUserInput.
- Public surface: line 19 `processTextPrompt`
- Internal dependencies: `relative` (6), `bootstrap` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `processTextPrompt` |

### `utils/processUserInput/processUserInput.ts`

- Source: `restored-src/src/utils/processUserInput/processUserInput.ts`
- Lines: 605
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/processUserInput.
- Public surface: line 62 `ProcessUserInputContext`; line 64 `ProcessUserInputBaseResult`; line 85 `processUserInput`
- Internal dependencies: `relative` (21), `constants` (1), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 1 | type | `LocalJSXCommandContext` |
| 31 | 1 | type | `PromptInputMode` |
| 34 | 1 | type | `AgentMentionAttachment` |
| 62 | 0 | export type | `ProcessUserInputContext` |
| 64 | 0 | export type | `ProcessUserInputBaseResult` |
| 85 | 0 | export async function | `processUserInput` |
| 272 | 0 | constant | `MAX_HOOK_OUTPUT_LENGTH` |
| 274 | 0 | function | `applyTruncation` |
| 281 | 0 | async function | `processUserInputBase` |
| 592 | 0 | function | `addImageMetadataMessage` |

### `utils/profilerBase.ts`

- Source: `restored-src/src/utils/profilerBase.ts`
- Lines: 46
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `getPerformance`; line 22 `formatMs`; line 33 `formatTimelineLine`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `performance` |
| 14 | 0 | export function | `getPerformance` |
| 22 | 0 | export function | `formatMs` |
| 33 | 0 | export function | `formatTimelineLine` |

### `utils/promptCategory.ts`

- Source: `restored-src/src/utils/promptCategory.ts`
- Lines: 49
- Role: Inference: shared utility module for utils.
- Public surface: line 16 `getQuerySourceForAgent`; line 36 `getQuerySourceForREPL`
- Internal dependencies: `relative` (2), `constants` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `getQuerySourceForAgent` |
| 36 | 0 | export function | `getQuerySourceForREPL` |

### `utils/promptEditor.ts`

- Source: `restored-src/src/utils/promptEditor.ts`
- Lines: 188
- Role: Inference: shared utility module for utils.
- Public surface: line 25 `EditorResult`; line 31 `editFileInEditor`; line 138 `editPromptInEditor`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `EDITOR_OVERRIDES` |
| 21 | 0 | function | `isGuiEditor` |
| 25 | 0 | export type | `EditorResult` |
| 31 | 0 | export function | `editFileInEditor` |
| 83 | 3 | function constant | `status` |
| 107 | 0 | function | `recollapsePastedContent` |
| 138 | 0 | export function | `editPromptInEditor` |

### `utils/promptShellExecution.ts`

- Source: `restored-src/src/utils/promptShellExecution.ts`
- Lines: 183
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 69 `executeShellCommandsInPrompt`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | type | `ShellOut` |
| 20 | 0 | type | `PromptShellTool` |
| 35 | 0 | function constant | `getPowerShellTool` |
| 49 | 0 | constant | `BLOCK_PATTERN` |
| 56 | 0 | constant | `INLINE_PATTERN` |
| 69 | 0 | export async function | `executeShellCommandsInPrompt` |
| 145 | 0 | function | `formatBashOutput` |
| 167 | 0 | function | `formatBashError` |

### `utils/proxy.ts`

- Source: `restored-src/src/utils/proxy.ts`
- Lines: 426
- Role: Inference: shared utility module for utils.
- Public surface: line 29 `disableKeepAlive`; line 33 `_resetKeepAliveForTesting`; line 41 `getAddressFamily`; line 64 `getProxyUrl`; line 73 `getNoProxy`; line 88 `shouldBypassProxy`; line 168 `createAxiosInstance`; line 198 `getProxyAgent`; line 243 `getWebSocketProxyAgent`; line 263 `getWebSocketProxyUrl`; line 288 `getProxyFetchOptions`; line 327 `configureGlobalAgents`; plus 2 more
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | export function | `disableKeepAlive` |
| 33 | 0 | export function | `_resetKeepAliveForTesting` |
| 41 | 0 | export function | `getAddressFamily` |
| 64 | 0 | export function | `getProxyUrl` |
| 73 | 0 | export function | `getNoProxy` |
| 88 | 0 | export function | `shouldBypassProxy` |
| 168 | 0 | export function | `createAxiosInstance` |
| 198 | 0 | export function constant | `getProxyAgent` |
| 243 | 0 | export function | `getWebSocketProxyAgent` |
| 263 | 0 | export function | `getWebSocketProxyUrl` |
| 288 | 0 | export function | `getProxyFetchOptions` |
| 327 | 0 | export function | `configureGlobalAgents` |

### `utils/queryContext.ts`

- Source: `restored-src/src/utils/queryContext.ts`
- Lines: 179
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 44 `fetchSystemPromptParts`; line 88 `buildSideQuestionFallbackParams`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 1 | type | `ThinkingConfig` |
| 44 | 0 | export async function | `fetchSystemPromptParts` |
| 88 | 0 | export async function | `buildSideQuestionFallbackParams` |
| 106 | 1 | object function property | `getAppState` |
| 107 | 1 | object function property | `setAppState` |
| 166 | 2 | object function property | `setInProgressToolUseIDs` |
| 167 | 2 | object function property | `setResponseLength` |
| 168 | 2 | object function property | `updateFileHistoryState` |
| 169 | 2 | object function property | `updateAttributionState` |

### `utils/QueryGuard.ts`

- Source: `restored-src/src/utils/QueryGuard.ts`
- Lines: 121
- Role: Inference: shared utility module for utils.
- Public surface: line 29 `QueryGuard`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | export class | `QueryGuard` |
| 38 | 1 | method/function body | `reserve` |
| 49 | 1 | method/function body | `cancelReservation` |
| 61 | 1 | method/function body | `tryStart` |
| 74 | 1 | method/function body | `end` |
| 88 | 1 | method/function body | `forceEnd` |
| 99 | 1 | get accessor | `isActive` |
| 103 | 1 | get accessor | `generation` |
| 118 | 1 | method/function body | `_notify` |

### `utils/queryHelpers.ts`

- Source: `restored-src/src/utils/queryHelpers.ts`
- Lines: 552
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 39 `PermissionPromptTool`; line 56 `isResultSuccessful`; line 346 `extractReadFilesFromMessages`; line 507 `extractBashToolsFromMessages`
- Internal dependencies: `relative` (21), `bootstrap` (1), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 1 | type | `FileStateCache` |
| 39 | 0 | export type | `PermissionPromptTool` |
| 46 | 0 | constant | `ASK_READ_FILE_STATE_CACHE_SIZE` |
| 56 | 0 | export function | `isResultSuccessful` |
| 98 | 0 | constant | `MAX_TOOL_PROGRESS_TRACKING_ENTRIES` |
| 99 | 0 | constant | `TOOL_PROGRESS_THROTTLE_MS` |
| 100 | 0 | constant | `toolProgressLastSentTime` |
| 278 | 1 | async function constant | `canUseTool` |
| 346 | 0 | export function | `extractReadFilesFromMessages` |
| 507 | 0 | export function | `extractBashToolsFromMessages` |
| 536 | 0 | constant | `STRIPPED_COMMANDS` |
| 543 | 0 | function | `extractCliName` |

### `utils/queryProfiler.ts`

- Source: `restored-src/src/utils/queryProfiler.ts`
- Lines: 301
- Role: Inference: shared utility module for utils.
- Public surface: line 50 `startQueryProfile`; line 69 `queryCheckpoint`; line 89 `endQueryProfile`; line 298 `logQueryProfileReport`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | constant | `ENABLED` |
| 39 | 0 | constant | `memorySnapshots` |
| 42 | 0 | constant | `queryCount` |
| 45 | 0 | constant | `firstTokenTime` |
| 50 | 0 | export function | `startQueryProfile` |
| 69 | 0 | export function | `queryCheckpoint` |
| 89 | 0 | export function | `endQueryProfile` |
| 98 | 0 | function | `getSlowWarning` |
| 129 | 0 | function | `getQueryProfileReport` |
| 188 | 2 | function constant | `preRequestPercent` |
| 216 | 0 | function | `getPhaseSummary` |
| 298 | 0 | export function | `logQueryProfileReport` |

### `utils/queueProcessor.ts`

- Source: `restored-src/src/utils/queueProcessor.ts`
- Lines: 95
- Role: Inference: shared utility module for utils.
- Public surface: line 52 `processQueueIfReady`; line 93 `hasQueuedCommands`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `ProcessQueueParams` |
| 10 | 1 | object function property | `executeInput` |
| 13 | 0 | type | `ProcessQueueResult` |
| 20 | 0 | function | `isSlashCommand` |
| 52 | 0 | export function | `processQueueIfReady` |
| 61 | 1 | function constant | `isMainThread` |
| 93 | 0 | export function | `hasQueuedCommands` |

### `utils/readEditContext.ts`

- Source: `restored-src/src/utils/readEditContext.ts`
- Lines: 227
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `CHUNK_SIZE`; line 5 `MAX_SCAN_BYTES`; line 8 `EditContext`; line 31 `readEditContext`; line 48 `openForScan`; line 60 `scanForContext`; line 123 `readCapped`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `CHUNK_SIZE` |
| 5 | 0 | export constant | `MAX_SCAN_BYTES` |
| 6 | 0 | constant | `NL` |
| 8 | 0 | export type | `EditContext` |
| 31 | 0 | export async function | `readEditContext` |
| 48 | 0 | export async function | `openForScan` |
| 60 | 0 | export async function | `scanForContext` |
| 123 | 0 | export async function | `readCapped` |
| 148 | 0 | function | `indexOfWithin` |
| 153 | 0 | function | `countNewlines` |
| 160 | 0 | function | `normalizeCRLF` |
| 171 | 0 | async function | `sliceContext` |

### `utils/readFileInRange.ts`

- Source: `restored-src/src/utils/readFileInRange.ts`
- Lines: 383
- Role: Inference: shared utility module for utils.
- Public surface: line 46 `ReadFileRangeResult`; line 57 `FileTooLargeError`; line 73 `readFileInRange`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 44 | 0 | constant | `FAST_PATH_MAX_SIZE` |
| 46 | 0 | export type | `ReadFileRangeResult` |
| 57 | 0 | export class | `FileTooLargeError` |
| 73 | 0 | export async function | `readFileInRange` |
| 128 | 0 | function | `readFileInRangeFast` |
| 148 | 1 | function | `tryPush` |
| 200 | 0 | type | `StreamState` |
| 206 | 1 | object function property | `resolve` |
| 218 | 0 | function | `streamOnOpen` |
| 224 | 0 | function | `streamOnData` |
| 306 | 0 | function | `streamOnEnd` |
| 344 | 0 | function | `readFileInRangeStreaming` |

### `utils/releaseNotes.ts`

- Source: `restored-src/src/utils/releaseNotes.ts`
- Lines: 360
- Role: Inference: shared utility module for utils.
- Public surface: line 28 `CHANGELOG_URL`; line 46 `_resetChangelogCacheForTesting`; line 55 `migrateChangelogFromConfig`; line 82 `fetchAndStoreChangelog`; line 126 `getStoredChangelog`; line 147 `getStoredChangelogFromMemory`; line 156 `parseChangelog`; line 207 `getRecentReleaseNotes`; line 249 `getAllReleaseNotes`; line 287 `checkForReleaseNotes`; line 335 `checkForReleaseNotesSync`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `MAX_RELEASE_NOTES_SHOWN` |
| 28 | 0 | export constant | `CHANGELOG_URL` |
| 46 | 0 | export function | `_resetChangelogCacheForTesting` |
| 55 | 0 | export async function | `migrateChangelogFromConfig` |
| 82 | 0 | export async function | `fetchAndStoreChangelog` |
| 126 | 0 | export async function | `getStoredChangelog` |
| 147 | 0 | export function | `getStoredChangelogFromMemory` |
| 156 | 0 | export function | `parseChangelog` |
| 207 | 0 | export function | `getRecentReleaseNotes` |
| 249 | 0 | export function | `getAllReleaseNotes` |
| 287 | 0 | export async function | `checkForReleaseNotes` |
| 335 | 0 | export function | `checkForReleaseNotesSync` |

### `utils/renderOptions.ts`

- Source: `restored-src/src/utils/renderOptions.ts`
- Lines: 77
- Role: Inference: shared utility module for utils.
- Public surface: line 68 `getBaseRenderOptions`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `cachedStdinOverride` |
| 15 | 0 | function | `getStdinOverride` |
| 68 | 0 | export function | `getBaseRenderOptions` |

### `utils/ripgrep.ts`

- Source: `restored-src/src/utils/ripgrep.ts`
- Lines: 679
- Role: Inference: shared utility module for utils.
- Public surface: line 67 `ripgrepCommand`; line 98 `RipgrepTimeoutError`; line 295 `ripGrepStream`; line 345 `ripGrep`; line 476 `countFilesRoundedRg`; line 535 `getRipgrepStatus`
- Internal dependencies: `relative` (8), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `__filename` |
| 19 | 0 | constant | `__dirname` |
| 24 | 0 | type | `RipgrepConfig` |
| 31 | 0 | function constant | `getRipgrepConfig` |
| 67 | 0 | export function | `ripgrepCommand` |
| 80 | 0 | constant | `MAX_BUFFER_SIZE` |
| 87 | 0 | function | `isEagainError` |
| 98 | 0 | export class | `RipgrepTimeoutError` |
| 295 | 0 | export async function | `ripGrepStream` |
| 345 | 0 | export async function | `ripGrep` |
| 476 | 0 | export function constant | `countFilesRoundedRg` |
| 535 | 0 | export function | `getRipgrepStatus` |

### `utils/sandbox/sandbox-adapter.ts`

- Source: `restored-src/src/utils/sandbox/sandbox-adapter.ts`
- Lines: 985
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/sandbox.
- Public surface: line 99 `resolvePathPatternForSandbox`; line 138 `resolveSandboxFilesystemPath`; line 152 `shouldAllowManagedSandboxDomainsOnly`; line 172 `convertToSandboxRuntimeConfig`; line 828 `addToExcludedCommands`; line 880 `ISandboxManager`; line 927 `SandboxManager`; line 973 `FsReadRestrictionConfig`; line 973 `FsWriteRestrictionConfig`; line 973 `IgnoreViolationsConfig`; line 973 `NetworkHostPattern`; line 973 `NetworkRestrictionConfig`; plus 6 more
- Internal dependencies: `relative` (13), `tools` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 63 | 0 | function | `permissionRuleValueFromString` |
| 78 | 0 | function | `permissionRuleExtractPrefix` |
| 99 | 0 | export function | `resolvePathPatternForSandbox` |
| 111 | 0 | constant | `root` |
| 138 | 0 | export function | `resolveSandboxFilesystemPath` |
| 152 | 0 | export function | `shouldAllowManagedSandboxDomainsOnly` |
| 159 | 0 | function | `shouldAllowManagedReadPathsOnly` |
| 172 | 0 | export function | `convertToSandboxRuntimeConfig` |
| 388 | 0 | constant | `settingsSubscriptionCleanup` |
| 828 | 0 | export function | `addToExcludedCommands` |
| 880 | 0 | export interface | `ISandboxManager` |
| 927 | 0 | export constant | `SandboxManager` |

### `utils/sandbox/sandbox-ui-utils.ts`

- Source: `restored-src/src/utils/sandbox/sandbox-ui-utils.ts`
- Lines: 12
- Role: Inference: shared utility module for utils/sandbox.
- Public surface: line 10 `removeSandboxViolationTags`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `removeSandboxViolationTags` |

### `utils/sanitization.ts`

- Source: `restored-src/src/utils/sanitization.ts`
- Lines: 91
- Role: Inference: shared utility module for utils.
- Public surface: line 25 `partiallySanitizeUnicode`; line 67 `recursivelySanitizeUnicode`; line 68 `recursivelySanitizeUnicode`; line 69 `recursivelySanitizeUnicode`; line 70 `recursivelySanitizeUnicode`; line 71 `recursivelySanitizeUnicode`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | export function | `partiallySanitizeUnicode` |
| 67 | 0 | export function | `recursivelySanitizeUnicode` |
| 68 | 0 | export function | `recursivelySanitizeUnicode` |
| 69 | 0 | export function | `recursivelySanitizeUnicode` |
| 70 | 0 | export function | `recursivelySanitizeUnicode` |
| 71 | 0 | export function | `recursivelySanitizeUnicode` |

### `utils/screenshotClipboard.ts`

- Source: `restored-src/src/utils/screenshotClipboard.ts`
- Lines: 121
- Role: Inference: shared utility module for utils.
- Public surface: line 16 `copyAnsiToClipboard`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export async function | `copyAnsiToClipboard` |
| 46 | 0 | async function | `copyPngToClipboard` |

### `utils/sdkEventQueue.ts`

- Source: `restored-src/src/utils/sdkEventQueue.ts`
- Lines: 134
- Role: Inference: shared utility module for utils.
- Public surface: line 68 `SdkEvent`; line 77 `enqueueSdkEvent`; line 89 `drainSdkEvents`; line 114 `emitTaskTerminatedSdk`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `TaskStartedEvent` |
| 17 | 0 | type | `TaskProgressEvent` |
| 41 | 0 | type | `TaskNotificationSdkEvent` |
| 62 | 0 | type | `SessionStateChangedEvent` |
| 68 | 0 | export type | `SdkEvent` |
| 74 | 0 | constant | `MAX_QUEUE_SIZE` |
| 75 | 0 | constant | `queue` |
| 77 | 0 | export function | `enqueueSdkEvent` |
| 89 | 0 | export function | `drainSdkEvents` |
| 114 | 0 | export function | `emitTaskTerminatedSdk` |

### `utils/secureStorage/fallbackStorage.ts`

- Source: `restored-src/src/utils/secureStorage/fallbackStorage.ts`
- Lines: 70
- Role: Inference: shared utility module for utils/secureStorage.
- Public surface: line 7 `createFallbackStorage`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `createFallbackStorage` |
| 13 | 2 | method/function body | `read` |
| 20 | 2 | method/function body | `readAsync` |
| 27 | 2 | method/function body | `update` |
| 63 | 2 | method/function body | `delete` |

### `utils/secureStorage/index.ts`

- Source: `restored-src/src/utils/secureStorage/index.ts`
- Lines: 17
- Role: Inference: shared utility module for utils/secureStorage.
- Public surface: line 9 `getSecureStorage`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `getSecureStorage` |

### `utils/secureStorage/keychainPrefetch.ts`

- Source: `restored-src/src/utils/secureStorage/keychainPrefetch.ts`
- Lines: 116
- Role: Inference: shared utility module for utils/secureStorage.
- Public surface: line 69 `startKeychainPrefetch`; line 96 `ensureKeychainPrefetchCompleted`; line 104 `getLegacyApiKeyPrefetchResult`; line 114 `clearLegacyApiKeyPrefetch`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | constant | `KEYCHAIN_PREFETCH_TIMEOUT_MS` |
| 39 | 0 | constant | `legacyApiKeyPrefetch` |
| 41 | 0 | constant | `prefetchPromise` |
| 43 | 0 | type | `SpawnResult` |
| 45 | 0 | function | `spawnSecurity` |
| 69 | 0 | export function | `startKeychainPrefetch` |
| 96 | 0 | export async function | `ensureKeychainPrefetchCompleted` |
| 104 | 0 | export function | `getLegacyApiKeyPrefetchResult` |
| 114 | 0 | export function | `clearLegacyApiKeyPrefetch` |

### `utils/secureStorage/macOsKeychainHelpers.ts`

- Source: `restored-src/src/utils/secureStorage/macOsKeychainHelpers.ts`
- Lines: 111
- Role: Inference: shared utility module for utils/secureStorage.
- Public surface: line 27 `CREDENTIALS_SERVICE_SUFFIX`; line 29 `getMacOsKeychainStorageServiceName`; line 43 `getUsername`; line 69 `KEYCHAIN_CACHE_TTL_MS`; line 87 `clearKeychainCache`; line 98 `primeKeychainCacheFromPrefetch`
- Internal dependencies: `relative` (2), `constants` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export constant | `CREDENTIALS_SERVICE_SUFFIX` |
| 29 | 0 | export function | `getMacOsKeychainStorageServiceName` |
| 43 | 0 | export function | `getUsername` |
| 69 | 0 | export constant | `KEYCHAIN_CACHE_TTL_MS` |
| 87 | 0 | export function | `clearKeychainCache` |
| 98 | 0 | export function | `primeKeychainCacheFromPrefetch` |

### `utils/secureStorage/macOsKeychainStorage.ts`

- Source: `restored-src/src/utils/secureStorage/macOsKeychainStorage.ts`
- Lines: 231
- Role: Inference: shared utility module for utils/secureStorage.
- Public surface: line 26 `macOsKeychainStorage`; line 211 `isMacOsKeychainLocked`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | constant | `SECURITY_STDIN_LINE_LIMIT` |
| 26 | 0 | export constant | `macOsKeychainStorage` |
| 28 | 1 | method/function body | `read` |
| 67 | 1 | method/function body | `readAsync` |
| 97 | 1 | method/function body | `update` |
| 159 | 1 | method/function body | `delete` |
| 178 | 0 | async function | `doReadAsync` |
| 211 | 0 | export function | `isMacOsKeychainLocked` |

### `utils/secureStorage/plainTextStorage.ts`

- Source: `restored-src/src/utils/secureStorage/plainTextStorage.ts`
- Lines: 84
- Role: Inference: shared utility module for utils/secureStorage.
- Public surface: line 19 `plainTextStorage`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | function | `getStoragePath` |
| 19 | 0 | export constant | `plainTextStorage` |
| 21 | 1 | method/function body | `read` |
| 33 | 1 | method/function body | `readAsync` |
| 44 | 1 | method/function body | `update` |
| 70 | 1 | method/function body | `delete` |

### `utils/semanticBoolean.ts`

- Source: `restored-src/src/utils/semanticBoolean.ts`
- Lines: 29
- Role: Inference: shared utility module for utils.
- Public surface: line 22 `semanticBoolean`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export function | `semanticBoolean` |

### `utils/semanticNumber.ts`

- Source: `restored-src/src/utils/semanticNumber.ts`
- Lines: 36
- Role: Inference: shared utility module for utils.
- Public surface: line 26 `semanticNumber`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | export function | `semanticNumber` |

### `utils/semver.ts`

- Source: `restored-src/src/utils/semver.ts`
- Lines: 59
- Role: Inference: shared utility module for utils.
- Public surface: line 19 `gt`; line 26 `gte`; line 33 `lt`; line 40 `lte`; line 47 `satisfies`; line 54 `order`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | function | `getNpmSemver` |
| 19 | 0 | export function | `gt` |
| 26 | 0 | export function | `gte` |
| 33 | 0 | export function | `lt` |
| 40 | 0 | export function | `lte` |
| 47 | 0 | export function | `satisfies` |
| 54 | 0 | export function | `order` |

### `utils/sequential.ts`

- Source: `restored-src/src/utils/sequential.ts`
- Lines: 56
- Role: Inference: shared utility module for utils.
- Public surface: line 19 `sequential`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | type | `QueueItem` |
| 3 | 1 | object function property | `resolve` |
| 4 | 1 | object function property | `reject` |
| 19 | 0 | export function | `sequential` |
| 25 | 1 | async function | `processQueue` |

### `utils/sessionActivity.ts`

- Source: `restored-src/src/utils/sessionActivity.ts`
- Lines: 133
- Role: Inference: shared utility module for utils.
- Public surface: line 20 `SessionActivityReason`; line 60 `registerSessionActivityCallback`; line 68 `unregisterSessionActivityCallback`; line 78 `sendSessionActivitySignal`; line 84 `isSessionActivityTrackingActive`; line 92 `startSessionActivity`; line 121 `stopSessionActivity`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | constant | `SESSION_ACTIVITY_INTERVAL_MS` |
| 20 | 0 | export type | `SessionActivityReason` |
| 22 | 0 | constant | `activityCallback` |
| 23 | 0 | constant | `refcount` |
| 24 | 0 | constant | `activeReasons` |
| 25 | 0 | constant | `oldestActivityStartedAt` |
| 60 | 0 | export function | `registerSessionActivityCallback` |
| 68 | 0 | export function | `unregisterSessionActivityCallback` |
| 78 | 0 | export function | `sendSessionActivitySignal` |
| 84 | 0 | export function | `isSessionActivityTrackingActive` |
| 92 | 0 | export function | `startSessionActivity` |
| 121 | 0 | export function | `stopSessionActivity` |

### `utils/sessionEnvironment.ts`

- Source: `restored-src/src/utils/sessionEnvironment.ts`
- Lines: 166
- Role: Inference: shared utility module for utils.
- Public surface: line 15 `getSessionEnvDirPath`; line 25 `getHookEnvFilePath`; line 33 `clearCwdEnvFiles`; line 55 `invalidateSessionEnvCache`; line 60 `getSessionEnvironmentScript`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `sessionEnvScript` |
| 15 | 0 | export async function | `getSessionEnvDirPath` |
| 25 | 0 | export async function | `getHookEnvFilePath` |
| 33 | 0 | export async function | `clearCwdEnvFiles` |
| 55 | 0 | export function | `invalidateSessionEnvCache` |
| 60 | 0 | export async function | `getSessionEnvironmentScript` |
| 77 | 3 | function constant | `envScript` |
| 105 | 4 | function constant | `content` |
| 146 | 0 | constant | `HOOK_ENV_PRIORITY` |
| 152 | 0 | constant | `HOOK_ENV_REGEX` |
| 155 | 0 | function | `sortHookEnvFiles` |

### `utils/sessionEnvVars.ts`

- Source: `restored-src/src/utils/sessionEnvVars.ts`
- Lines: 22
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `getSessionEnvVars`; line 12 `setSessionEnvVar`; line 16 `deleteSessionEnvVar`; line 20 `clearSessionEnvVars`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `sessionEnvVars` |
| 8 | 0 | export function | `getSessionEnvVars` |
| 12 | 0 | export function | `setSessionEnvVar` |
| 16 | 0 | export function | `deleteSessionEnvVar` |
| 20 | 0 | export function | `clearSessionEnvVars` |

### `utils/sessionFileAccessHooks.ts`

- Source: `restored-src/src/utils/sessionFileAccessHooks.ts`
- Lines: 250
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 123 `isMemoryFileAccess`; line 233 `registerSessionFileAccessHooks`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 32 | 0 | constant | `teamMemPaths` |
| 35 | 0 | constant | `teamMemWatcher` |
| 38 | 0 | constant | `memoryShapeTelemetry` |
| 49 | 0 | function | `getFilePathFromInput` |
| 75 | 0 | function | `getSessionFileTypeFromInput` |
| 123 | 0 | export function | `isMemoryFileAccess` |
| 146 | 0 | async function | `handleSessionFileAccess` |
| 233 | 0 | export function | `registerSessionFileAccessHooks` |

### `utils/sessionIngressAuth.ts`

- Source: `restored-src/src/utils/sessionIngressAuth.ts`
- Lines: 140
- Role: Inference: shared utility module for utils.
- Public surface: line 101 `getSessionIngressAuthToken`; line 117 `getSessionIngressAuthHeaders`; line 138 `updateSessionIngressAuthToken`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | function | `getTokenFromFileDescriptor` |
| 101 | 0 | export function | `getSessionIngressAuthToken` |
| 117 | 0 | export function | `getSessionIngressAuthHeaders` |
| 138 | 0 | export function | `updateSessionIngressAuthToken` |

### `utils/sessionRestore.ts`

- Source: `restored-src/src/utils/sessionRestore.ts`
- Lines: 551
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 99 `restoreSessionStateFromLog`; line 157 `computeRestoredAttributionState`; line 175 `computeStandaloneAgentContext`; line 200 `restoreAgentFromSession`; line 251 `refreshAgentDefinitionsForModeSwitch`; line 276 `ProcessedResume`; line 332 `restoreWorktreeForResume`; line 380 `exitRestoredWorktree`; line 409 `processResumedConversation`
- Internal dependencies: `relative` (27)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 64 | 0 | type | `ResumeResult` |
| 99 | 0 | export function | `restoreSessionStateFromLog` |
| 157 | 0 | export function | `computeRestoredAttributionState` |
| 175 | 0 | export function | `computeStandaloneAgentContext` |
| 200 | 0 | export function | `restoreAgentFromSession` |
| 251 | 0 | export async function | `refreshAgentDefinitionsForModeSwitch` |
| 276 | 0 | export type | `ProcessedResume` |
| 289 | 0 | type | `CoordinatorModeApi` |
| 297 | 0 | type | `ResumeLoadResult` |
| 332 | 0 | export function | `restoreWorktreeForResume` |
| 380 | 0 | export function | `exitRestoredWorktree` |
| 409 | 0 | export async function | `processResumedConversation` |

### `utils/sessionStart.ts`

- Source: `restored-src/src/utils/sessionStart.ts`
- Lines: 232
- Role: Inference: shared utility module for utils.
- Public surface: line 28 `takeInitialUserMessage`; line 35 `processSessionStartHooks`; line 177 `processSetupHooks`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `SessionStartHooksOptions` |
| 28 | 0 | export function | `takeInitialUserMessage` |
| 35 | 0 | export async function | `processSessionStartHooks` |
| 177 | 0 | export async function | `processSetupHooks` |

### `utils/sessionState.ts`

- Source: `restored-src/src/utils/sessionState.ts`
- Lines: 150
- Role: Inference: shared utility module for utils.
- Public surface: line 1 `SessionState`; line 15 `RequiresActionDetails`; line 32 `SessionExternalMetadata`; line 60 `setSessionStateChangedListener`; line 66 `setSessionMetadataChangedListener`; line 79 `setPermissionModeChangedListener`; line 88 `getSessionState`; line 92 `notifySessionStateChanged`; line 136 `notifySessionMetadataChanged`; line 148 `notifyPermissionModeChanged`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export type | `SessionState` |
| 15 | 0 | export type | `RequiresActionDetails` |
| 32 | 0 | export type | `SessionExternalMetadata` |
| 47 | 0 | type | `SessionStateChangedListener` |
| 51 | 0 | type | `SessionMetadataChangedListener` |
| 60 | 0 | export function | `setSessionStateChangedListener` |
| 66 | 0 | export function | `setSessionMetadataChangedListener` |
| 79 | 0 | export function | `setPermissionModeChangedListener` |
| 88 | 0 | export function | `getSessionState` |
| 92 | 0 | export function | `notifySessionStateChanged` |
| 136 | 0 | export function | `notifySessionMetadataChanged` |
| 148 | 0 | export function | `notifyPermissionModeChanged` |

### `utils/sessionStorage.ts`

- Source: `restored-src/src/utils/sessionStorage.ts`
- Lines: 5105
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 139 `isTranscriptMessage`; line 154 `isChainParticipant`; line 194 `isEphemeralToolProgress`; line 198 `getProjectsDir`; line 202 `getTranscriptPath`; line 207 `getTranscriptPathForSession`; line 229 `MAX_TRANSCRIPT_READ_BYTES`; line 236 `setAgentTranscriptSubdir`; line 243 `clearAgentTranscriptSubdir`; line 247 `getAgentTranscriptPath`; line 264 `AgentMetadata`; line 283 `writeAgentMetadata`; plus 82 more
- Internal dependencies: `relative` (33), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 139 | 0 | export function | `isTranscriptMessage` |
| 154 | 0 | export function | `isChainParticipant` |
| 194 | 0 | export function | `isEphemeralToolProgress` |
| 198 | 0 | export function | `getProjectsDir` |
| 202 | 0 | export function | `getTranscriptPath` |
| 207 | 0 | export function | `getTranscriptPathForSession` |
| 229 | 0 | export constant | `MAX_TRANSCRIPT_READ_BYTES` |
| 236 | 0 | export function | `setAgentTranscriptSubdir` |
| 264 | 0 | export type | `AgentMetadata` |
| 305 | 0 | export type | `RemoteAgentMetadata` |
| 1386 | 0 | export type | `TeamInfo` |
| 4064 | 0 | export type | `SessionLogResult` |

### `utils/sessionStoragePortable.ts`

- Source: `restored-src/src/utils/sessionStoragePortable.ts`
- Lines: 793
- Role: Inference: shared utility module for utils.
- Public surface: line 17 `LITE_READ_BUF_SIZE`; line 26 `validateUuid`; line 39 `unescapeJsonString`; line 53 `extractJsonStringField`; line 82 `extractLastJsonStringField`; line 135 `extractFirstPromptFromHead`; line 215 `readHeadAndTail`; line 244 `LiteSessionFile`; line 256 `readSessionLite`; line 293 `MAX_SANITIZED_LENGTH`; line 311 `sanitizePath`; line 325 `getProjectsDir`; plus 6 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export constant | `LITE_READ_BUF_SIZE` |
| 26 | 0 | export function | `validateUuid` |
| 39 | 0 | export function | `unescapeJsonString` |
| 53 | 0 | export function | `extractJsonStringField` |
| 82 | 0 | export function | `extractLastJsonStringField` |
| 135 | 0 | export function | `extractFirstPromptFromHead` |
| 215 | 0 | export async function | `readHeadAndTail` |
| 244 | 0 | export type | `LiteSessionFile` |
| 256 | 0 | export async function | `readSessionLite` |
| 293 | 0 | export constant | `MAX_SANITIZED_LENGTH` |
| 311 | 0 | export function | `sanitizePath` |
| 325 | 0 | export function | `getProjectsDir` |

### `utils/sessionTitle.ts`

- Source: `restored-src/src/utils/sessionTitle.ts`
- Lines: 129
- Role: Inference: shared utility module for utils.
- Public surface: line 33 `extractConversationText`; line 79 `generateSessionTitle`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | constant | `MAX_CONVERSATION_TEXT` |
| 33 | 0 | export function | `extractConversationText` |
| 56 | 0 | constant | `SESSION_TITLE_PROMPT` |
| 70 | 0 | constant | `titleSchema` |
| 79 | 0 | export async function | `generateSessionTitle` |

### `utils/sessionUrl.ts`

- Source: `restored-src/src/utils/sessionUrl.ts`
- Lines: 64
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `ParsedSessionUrl`; line 20 `parseSessionIdentifier`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `ParsedSessionUrl` |
| 20 | 0 | export function | `parseSessionIdentifier` |

### `utils/set.ts`

- Source: `restored-src/src/utils/set.ts`
- Lines: 53
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `difference`; line 17 `intersects`; line 32 `every`; line 44 `union`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `difference` |
| 17 | 0 | export function | `intersects` |
| 32 | 0 | export function | `every` |
| 44 | 0 | export function | `union` |

### `utils/settings/allErrors.ts`

- Source: `restored-src/src/utils/settings/allErrors.ts`
- Lines: 32
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 23 `getSettingsWithAllErrors`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export function | `getSettingsWithAllErrors` |

### `utils/settings/applySettingsChange.ts`

- Source: `restored-src/src/utils/settings/applySettingsChange.ts`
- Lines: 92
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 33 `applySettingsChange`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | export function | `applySettingsChange` |

### `utils/settings/changeDetector.ts`

- Source: `restored-src/src/utils/settings/changeDetector.ts`
- Lines: 488
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 84 `initialize`; line 154 `dispose`; line 173 `subscribe`; line 447 `notifyChange`; line 461 `resetForTesting`; line 482 `settingsChangeDetector`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | constant | `FILE_STABILITY_THRESHOLD_MS` |
| 38 | 0 | constant | `FILE_STABILITY_POLL_INTERVAL_MS` |
| 45 | 0 | constant | `INTERNAL_WRITE_WINDOW_MS` |
| 51 | 0 | constant | `MDM_POLL_INTERVAL_MS` |
| 62 | 0 | constant | `DELETION_GRACE_MS` |
| 65 | 0 | constant | `watcher` |
| 84 | 0 | export async function | `initialize` |
| 154 | 0 | export function | `dispose` |
| 173 | 0 | export constant | `subscribe` |
| 447 | 0 | export function | `notifyChange` |
| 461 | 0 | export function | `resetForTesting` |
| 482 | 0 | export constant | `settingsChangeDetector` |

### `utils/settings/constants.ts`

- Source: `restored-src/src/utils/settings/constants.ts`
- Lines: 202
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 7 `SETTING_SOURCES`; line 24 `SettingSource`; line 26 `getSettingSourceName`; line 46 `getSourceDisplayName`; line 72 `getSettingSourceDisplayNameLowercase`; line 100 `getSettingSourceDisplayNameCapitalized`; line 128 `parseSettingSourcesFlag`; line 159 `getEnabledSettingSources`; line 174 `isSettingSourceEnabled`; line 182 `EditableSettingSource`; line 191 `SOURCES`; line 201 `CLAUDE_CODE_SETTINGS_SCHEMA_URL`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export constant | `SETTING_SOURCES` |
| 24 | 0 | export type | `SettingSource` |
| 26 | 0 | export function | `getSettingSourceName` |
| 46 | 0 | export function | `getSourceDisplayName` |
| 72 | 0 | export function | `getSettingSourceDisplayNameLowercase` |
| 100 | 0 | export function | `getSettingSourceDisplayNameCapitalized` |
| 128 | 0 | export function | `parseSettingSourcesFlag` |
| 159 | 0 | export function | `getEnabledSettingSources` |
| 174 | 0 | export function | `isSettingSourceEnabled` |
| 182 | 0 | export type | `EditableSettingSource` |
| 191 | 0 | export constant | `SOURCES` |
| 201 | 0 | export constant | `CLAUDE_CODE_SETTINGS_SCHEMA_URL` |

### `utils/settings/internalWrites.ts`

- Source: `restored-src/src/utils/settings/internalWrites.ts`
- Lines: 37
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 17 `markInternalWrite`; line 26 `consumeInternalWrite`; line 35 `clearInternalWrites`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `timestamps` |
| 17 | 0 | export function | `markInternalWrite` |
| 26 | 0 | export function | `consumeInternalWrite` |
| 35 | 0 | export function | `clearInternalWrites` |

### `utils/settings/managedPath.ts`

- Source: `restored-src/src/utils/settings/managedPath.ts`
- Lines: 34
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 8 `getManagedFilePath`; line 32 `getManagedSettingsDropInDir`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function constant | `getManagedFilePath` |
| 32 | 0 | export function constant | `getManagedSettingsDropInDir` |

### `utils/settings/mdm/constants.ts`

- Source: `restored-src/src/utils/settings/mdm/constants.ts`
- Lines: 81
- Role: Inference: shared utility module for utils/settings/mdm.
- Public surface: line 12 `MACOS_PREFERENCE_DOMAIN`; line 23 `WINDOWS_REGISTRY_KEY_PATH_HKLM`; line 25 `WINDOWS_REGISTRY_KEY_PATH_HKCU`; line 29 `WINDOWS_REGISTRY_VALUE_NAME`; line 32 `PLUTIL_PATH`; line 35 `PLUTIL_ARGS_PREFIX`; line 38 `MDM_SUBPROCESS_TIMEOUT_MS`; line 45 `getMacOSPlistPaths`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export constant | `MACOS_PREFERENCE_DOMAIN` |
| 23 | 0 | export constant | `WINDOWS_REGISTRY_KEY_PATH_HKLM` |
| 25 | 0 | export constant | `WINDOWS_REGISTRY_KEY_PATH_HKCU` |
| 29 | 0 | export constant | `WINDOWS_REGISTRY_VALUE_NAME` |
| 32 | 0 | export constant | `PLUTIL_PATH` |
| 35 | 0 | export constant | `PLUTIL_ARGS_PREFIX` |
| 38 | 0 | export constant | `MDM_SUBPROCESS_TIMEOUT_MS` |
| 45 | 0 | export function | `getMacOSPlistPaths` |

### `utils/settings/mdm/rawRead.ts`

- Source: `restored-src/src/utils/settings/mdm/rawRead.ts`
- Lines: 130
- Role: Inference: shared utility module for utils/settings/mdm.
- Public surface: line 24 `RawReadResult`; line 55 `fireRawRead`; line 120 `startMdmRawRead`; line 128 `getMdmRawReadPromise`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export type | `RawReadResult` |
| 30 | 0 | constant | `rawReadPromise` |
| 32 | 0 | function | `execFilePromise` |
| 55 | 0 | export function | `fireRawRead` |
| 120 | 0 | export function | `startMdmRawRead` |
| 128 | 0 | export function | `getMdmRawReadPromise` |

### `utils/settings/mdm/settings.ts`

- Source: `restored-src/src/utils/settings/mdm/settings.ts`
- Lines: 316
- Role: Inference: shared utility module for utils/settings/mdm.
- Public surface: line 67 `startMdmSettingsLoad`; line 104 `ensureMdmSettingsLoaded`; line 124 `getMdmSettings`; line 132 `getHkcuSettings`; line 143 `clearMdmSettingsCache`; line 152 `setMdmSettingsCache`; line 166 `refreshMdmSettings`; line 183 `parseCommandOutputAsSettings`; line 208 `parseRegQueryStdout`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 53 | 0 | type | `MdmResult` |
| 54 | 0 | constant | `EMPTY_RESULT` |
| 55 | 0 | constant | `mdmCache` |
| 67 | 0 | export function | `startMdmSettingsLoad` |
| 104 | 0 | export async function | `ensureMdmSettingsLoaded` |
| 124 | 0 | export function | `getMdmSettings` |
| 132 | 0 | export function | `getHkcuSettings` |
| 143 | 0 | export function | `clearMdmSettingsCache` |
| 152 | 0 | export function | `setMdmSettingsCache` |
| 166 | 0 | export async function | `refreshMdmSettings` |
| 183 | 0 | export function | `parseCommandOutputAsSettings` |
| 208 | 0 | export function | `parseRegQueryStdout` |

### `utils/settings/permissionValidation.ts`

- Source: `restored-src/src/utils/settings/permissionValidation.ts`
- Lines: 262
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 58 `validatePermissionRule`; line 244 `PermissionRuleSchema`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | function | `isEscaped` |
| 29 | 0 | function | `countUnescapedChar` |
| 43 | 0 | function | `hasUnescapedEmptyParens` |
| 58 | 0 | export function | `validatePermissionRule` |
| 244 | 4 | export constant | `PermissionRuleSchema` |

### `utils/settings/pluginOnlyPolicy.ts`

- Source: `restored-src/src/utils/settings/pluginOnlyPolicy.ts`
- Lines: 60
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 4 `CustomizationSurface`; line 19 `isRestrictedToPluginOnly`; line 58 `isSourceAdminTrusted`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `CustomizationSurface` |
| 19 | 0 | export function | `isRestrictedToPluginOnly` |
| 40 | 0 | constant | `ADMIN_TRUSTED_SOURCES` |
| 58 | 0 | export function | `isSourceAdminTrusted` |

### `utils/settings/schemaOutput.ts`

- Source: `restored-src/src/utils/settings/schemaOutput.ts`
- Lines: 8
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 5 `generateSettingsJSONSchema`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `generateSettingsJSONSchema` |

### `utils/settings/settings.ts`

- Source: `restored-src/src/utils/settings/settings.ts`
- Lines: 1015
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 74 `loadManagedFileSettings`; line 127 `getManagedFileSettingsPresence`; line 178 `parseSettingsFile`; line 239 `getSettingsRootPathForSource`; line 274 `getSettingsFilePathForSource`; line 298 `getRelativeSettingsFilePathForSource`; line 309 `getSettingsForSource`; line 375 `getPolicySettingsOrigin`; line 416 `updateSettingsForSource`; line 538 `settingsMergeCustomizer`; line 558 `getManagedSettingsKeysForLogging`; line 812 `getInitialSettings`; plus 9 more
- Internal dependencies: `relative` (23)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 74 | 0 | export function | `loadManagedFileSettings` |
| 127 | 0 | export function | `getManagedFileSettingsPresence` |
| 178 | 0 | export function | `parseSettingsFile` |
| 239 | 0 | export function | `getSettingsRootPathForSource` |
| 274 | 0 | export function | `getSettingsFilePathForSource` |
| 298 | 0 | export function | `getRelativeSettingsFilePathForSource` |
| 309 | 0 | export function | `getSettingsForSource` |
| 375 | 0 | export function | `getPolicySettingsOrigin` |
| 416 | 0 | export function | `updateSettingsForSource` |
| 538 | 0 | export function | `settingsMergeCustomizer` |
| 558 | 0 | export function | `getManagedSettingsKeysForLogging` |
| 822 | 0 | export type | `SettingsWithSources` |

### `utils/settings/settingsCache.ts`

- Source: `restored-src/src/utils/settings/settingsCache.ts`
- Lines: 80
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 7 `getSessionSettingsCache`; line 11 `setSessionSettingsCache`; line 22 `getCachedSettingsForSource`; line 29 `setCachedSettingsForSource`; line 47 `getCachedParsedFile`; line 51 `setCachedParsedFile`; line 55 `resetSettingsCache`; line 68 `getPluginSettingsBase`; line 72 `setPluginSettingsBase`; line 78 `clearPluginSettingsBase`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `sessionSettingsCache` |
| 7 | 0 | export function | `getSessionSettingsCache` |
| 11 | 0 | export function | `setSessionSettingsCache` |
| 22 | 0 | export function | `getCachedSettingsForSource` |
| 29 | 0 | export function | `setCachedSettingsForSource` |
| 41 | 0 | type | `ParsedSettings` |
| 47 | 0 | export function | `getCachedParsedFile` |
| 51 | 0 | export function | `setCachedParsedFile` |
| 55 | 0 | export function | `resetSettingsCache` |
| 68 | 0 | export function | `getPluginSettingsBase` |
| 72 | 0 | export function | `setPluginSettingsBase` |
| 78 | 0 | export function | `clearPluginSettingsBase` |

### `utils/settings/toolValidationConfig.ts`

- Source: `restored-src/src/utils/settings/toolValidationConfig.ts`
- Lines: 103
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 8 `ToolValidationConfig`; line 26 `TOOL_VALIDATION_CONFIG`; line 91 `isFilePatternTool`; line 96 `isBashPrefixTool`; line 101 `getCustomValidation`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `ToolValidationConfig` |
| 26 | 0 | export constant | `TOOL_VALIDATION_CONFIG` |
| 43 | 2 | object function property | `WebSearch` |
| 56 | 2 | object function property | `WebFetch` |
| 91 | 0 | export function | `isFilePatternTool` |
| 96 | 0 | export function | `isBashPrefixTool` |
| 101 | 0 | export function | `getCustomValidation` |

### `utils/settings/types.ts`

- Source: `restored-src/src/utils/settings/types.ts`
- Lines: 1148
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 15 `AgentHook`; line 15 `BashCommandHook`; line 15 `HookCommand`; line 15 `HookCommandSchema`; line 15 `HookMatcher`; line 15 `HookMatcherSchema`; line 15 `HooksSchema`; line 15 `HooksSettings`; line 15 `HttpHook`; line 15 `PromptHook`; line 35 `EnvironmentVariablesSchema`; line 42 `PermissionsSchema`; plus 15 more
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 0 | export constant | `EnvironmentVariablesSchema` |
| 42 | 0 | export constant | `PermissionsSchema` |
| 91 | 0 | export constant | `ExtraKnownMarketplaceSchema` |
| 115 | 0 | export constant | `AllowedMcpServerEntrySchema` |
| 164 | 0 | export constant | `DeniedMcpServerEntrySchema` |
| 248 | 0 | export constant | `CUSTOMIZATION_SURFACES` |
| 255 | 0 | export constant | `SettingsSchema` |
| 1079 | 1 | export type | `PluginHookMatcher` |
| 1091 | 1 | export type | `SkillHookMatcher` |
| 1098 | 1 | export type | `AllowedMcpServerEntry` |
| 1101 | 1 | export type | `DeniedMcpServerEntry` |
| 1104 | 1 | export type | `SettingsJson` |

### `utils/settings/validateEditTool.ts`

- Source: `restored-src/src/utils/settings/validateEditTool.ts`
- Lines: 45
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/settings.
- Public surface: line 14 `validateInputForSettingsFileEdit`
- Internal dependencies: `relative` (2), `Tool.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export function | `validateInputForSettingsFileEdit` |

### `utils/settings/validation.ts`

- Source: `restored-src/src/utils/settings/validation.ts`
- Lines: 265
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 46 `FieldPath`; line 48 `ValidationError`; line 74 `SettingsWithErrors`; line 97 `formatZodError`; line 179 `validateSettingsFileContent`; line 224 `filterInvalidPermissionRules`
- Internal dependencies: `relative` (6), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | function | `isInvalidTypeIssue` |
| 23 | 0 | function | `isInvalidValueIssue` |
| 31 | 0 | function | `isUnrecognizedKeysIssue` |
| 37 | 0 | function | `isTooSmallIssue` |
| 46 | 0 | export type | `FieldPath` |
| 48 | 0 | export type | `ValidationError` |
| 74 | 0 | export type | `SettingsWithErrors` |
| 85 | 0 | function | `getReceivedType` |
| 92 | 0 | function | `extractReceivedFromMessage` |
| 97 | 0 | export function | `formatZodError` |
| 179 | 0 | export function | `validateSettingsFileContent` |
| 224 | 0 | export function | `filterInvalidPermissionRules` |

### `utils/settings/validationTips.ts`

- Source: `restored-src/src/utils/settings/validationTips.ts`
- Lines: 164
- Role: Inference: shared utility module for utils/settings.
- Public surface: line 6 `ValidationTip`; line 11 `TipContext`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `ZodIssueCodeType` |
| 6 | 0 | export type | `ValidationTip` |
| 11 | 0 | export type | `TipContext` |
| 21 | 0 | type | `TipMatcher` |
| 22 | 1 | object function property | `matches` |
| 26 | 0 | constant | `DOCUMENTATION_BASE` |
| 28 | 0 | constant | `TIP_MATCHERS` |

### `utils/Shell.ts`

- Source: `restored-src/src/utils/Shell.ts`
- Lines: 474
- Role: Inference: shared utility module for utils.
- Public surface: line 29 `ExecResult`; line 46 `ShellConfig`; line 73 `findSuitableShell`; line 146 `getShellConfig`; line 148 `getPsProvider`; line 161 `ExecOptions`; line 181 `exec`; line 447 `setCwd`
- Internal dependencies: `relative` (22), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | type re-export | `ExecResult` |
| 44 | 0 | constant | `DEFAULT_TIMEOUT` |
| 46 | 0 | export type | `ShellConfig` |
| 50 | 0 | function | `isExecutable` |
| 73 | 0 | export async function | `findSuitableShell` |
| 139 | 0 | async function | `getShellConfigImpl` |
| 146 | 0 | export function constant | `getShellConfig` |
| 148 | 0 | export async function constant | `getPsProvider` |
| 156 | 0 | constant | `resolveProvider` |
| 161 | 0 | export type | `ExecOptions` |
| 181 | 0 | export async function | `exec` |
| 447 | 0 | export function | `setCwd` |

### `utils/shell/bashProvider.ts`

- Source: `restored-src/src/utils/shell/bashProvider.ts`
- Lines: 255
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 58 `createBashShellProvider`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 39 | 0 | function | `getDisableExtglobCommand` |
| 58 | 0 | export async function | `createBashShellProvider` |
| 200 | 2 | method/function body | `getSpawnArgs` |

### `utils/shell/outputLimits.ts`

- Source: `restored-src/src/utils/shell/outputLimits.ts`
- Lines: 14
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 3 `BASH_MAX_OUTPUT_UPPER_LIMIT`; line 4 `BASH_MAX_OUTPUT_DEFAULT`; line 6 `getMaxOutputLength`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `BASH_MAX_OUTPUT_UPPER_LIMIT` |
| 4 | 0 | export constant | `BASH_MAX_OUTPUT_DEFAULT` |
| 6 | 0 | export function | `getMaxOutputLength` |

### `utils/shell/powershellDetection.ts`

- Source: `restored-src/src/utils/shell/powershellDetection.ts`
- Lines: 107
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 24 `findPowerShell`; line 65 `getCachedPowerShellPath`; line 72 `PowerShellEdition`; line 87 `getPowerShellEdition`; line 105 `resetPowerShellCache`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | async function | `probePath` |
| 24 | 0 | export async function | `findPowerShell` |
| 59 | 0 | constant | `cachedPowerShellPath` |
| 65 | 0 | export function | `getCachedPowerShellPath` |
| 72 | 0 | export type | `PowerShellEdition` |
| 87 | 0 | export async function | `getPowerShellEdition` |
| 105 | 0 | export function | `resetPowerShellCache` |

### `utils/shell/powershellProvider.ts`

- Source: `restored-src/src/utils/shell/powershellProvider.ts`
- Lines: 123
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 11 `buildPowerShellArgs`; line 27 `createPowerShellProvider`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `buildPowerShellArgs` |
| 23 | 0 | function | `encodePowerShellCommand` |
| 27 | 0 | export function | `createPowerShellProvider` |
| 99 | 2 | method/function body | `getSpawnArgs` |
| 103 | 2 | method/function body | `getEnvironmentOverrides` |

### `utils/shell/prefix.ts`

- Source: `restored-src/src/utils/shell/prefix.ts`
- Lines: 367
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 49 `CommandPrefixResult`; line 57 `CommandSubcommandPrefixResult`; line 64 `PrefixExtractorConfig`; line 92 `createCommandPrefixExtractor`; line 138 `createSubcommandPrefixExtractor`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 28 | 0 | constant | `DANGEROUS_SHELL_PREFIXES` |
| 49 | 0 | export type | `CommandPrefixResult` |
| 57 | 0 | export type | `CommandSubcommandPrefixResult` |
| 64 | 0 | export type | `PrefixExtractorConfig` |
| 92 | 0 | export function | `createCommandPrefixExtractor` |
| 138 | 0 | export function | `createSubcommandPrefixExtractor` |
| 172 | 0 | async function | `getCommandPrefixImpl` |
| 332 | 0 | async function | `getCommandSubcommandPrefixImpl` |

### `utils/shell/readOnlyCommandValidation.ts`

- Source: `restored-src/src/utils/shell/readOnlyCommandValidation.ts`
- Lines: 1893
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 18 `FlagArgType`; line 26 `ExternalCommandConfig`; line 107 `GIT_READ_ONLY_COMMANDS`; line 984 `GH_READ_ONLY_COMMANDS`; line 1386 `DOCKER_READ_ONLY_COMMANDS`; line 1416 `RIPGREP_READ_ONLY_COMMANDS`; line 1504 `PYRIGHT_READ_ONLY_COMMANDS`; line 1539 `EXTERNAL_READONLY_COMMANDS`; line 1562 `containsVulnerableUncPath`; line 1645 `FLAG_PATTERN`; line 1650 `validateFlagArgument`; line 1684 `validateFlags`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `FlagArgType` |
| 26 | 0 | export type | `ExternalCommandConfig` |
| 107 | 0 | export constant | `GIT_READ_ONLY_COMMANDS` |
| 984 | 0 | export constant | `GH_READ_ONLY_COMMANDS` |
| 1386 | 0 | export constant | `DOCKER_READ_ONLY_COMMANDS` |
| 1416 | 0 | export constant | `RIPGREP_READ_ONLY_COMMANDS` |
| 1504 | 0 | export constant | `PYRIGHT_READ_ONLY_COMMANDS` |
| 1539 | 0 | export constant | `EXTERNAL_READONLY_COMMANDS` |
| 1562 | 0 | export function | `containsVulnerableUncPath` |
| 1645 | 0 | export constant | `FLAG_PATTERN` |
| 1650 | 0 | export function | `validateFlagArgument` |
| 1684 | 0 | export function | `validateFlags` |

### `utils/shell/resolveDefaultShell.ts`

- Source: `restored-src/src/utils/shell/resolveDefaultShell.ts`
- Lines: 14
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 12 `resolveDefaultShell`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `resolveDefaultShell` |

### `utils/shell/shellProvider.ts`

- Source: `restored-src/src/utils/shell/shellProvider.ts`
- Lines: 33
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 1 `SHELL_TYPES`; line 2 `ShellType`; line 3 `DEFAULT_HOOK_SHELL`; line 5 `ShellProvider`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `SHELL_TYPES` |
| 2 | 0 | export type | `ShellType` |
| 3 | 0 | export constant | `DEFAULT_HOOK_SHELL` |
| 5 | 0 | export type | `ShellProvider` |
| 26 | 1 | interface/type method signature | `getSpawnArgs` |
| 32 | 1 | interface/type method signature | `getEnvironmentOverrides` |

### `utils/shell/shellToolUtils.ts`

- Source: `restored-src/src/utils/shell/shellToolUtils.ts`
- Lines: 22
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/shell.
- Public surface: line 6 `SHELL_TOOL_NAMES`; line 17 `isPowerShellToolEnabled`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export constant | `SHELL_TOOL_NAMES` |
| 17 | 0 | export function | `isPowerShellToolEnabled` |

### `utils/shell/specPrefix.ts`

- Source: `restored-src/src/utils/shell/specPrefix.ts`
- Lines: 241
- Role: Inference: shared utility module for utils/shell.
- Public surface: line 21 `DEPTH_RULES`; line 88 `buildPrefix`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `URL_PROTOCOLS` |
| 21 | 0 | export constant | `DEPTH_RULES` |
| 36 | 0 | constant | `toArray` |
| 40 | 0 | function | `isKnownSubcommand` |
| 51 | 0 | function | `flagTakesArg` |
| 71 | 0 | function | `findFirstSubcommand` |
| 88 | 0 | export async function | `buildPrefix` |
| 139 | 0 | async function | `calculateDepth` |
| 211 | 0 | async function | `shouldStopAtArg` |

### `utils/ShellCommand.ts`

- Source: `restored-src/src/utils/ShellCommand.ts`
- Lines: 465
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `ExecResult`; line 32 `ShellCommand`; line 387 `wrapSpawn`; line 437 `createAbortedCommand`; line 447 `createFailedCommand`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `ExecResult` |
| 32 | 0 | export type | `ShellCommand` |
| 49 | 0 | constant | `SIGKILL` |
| 50 | 0 | constant | `SIGTERM` |
| 54 | 0 | constant | `SIZE_WATCHDOG_INTERVAL_MS` |
| 56 | 0 | function | `prependStderr` |
| 66 | 0 | class | `StreamWrapper` |
| 114 | 0 | class | `ShellCommandImpl` |
| 387 | 0 | export function | `wrapSpawn` |
| 408 | 0 | class | `AbortedShellCommand` |
| 437 | 0 | export function | `createAbortedCommand` |
| 447 | 0 | export function | `createFailedCommand` |

### `utils/shellConfig.ts`

- Source: `restored-src/src/utils/shellConfig.ts`
- Lines: 167
- Role: Inference: shared utility module for utils.
- Public surface: line 12 `CLAUDE_ALIAS_REGEX`; line 26 `getShellConfigPaths`; line 45 `filterClaudeAliases`; line 81 `readFileLines`; line 96 `writeFileLines`; line 114 `findClaudeAlias`; line 142 `findValidClaudeAlias`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export constant | `CLAUDE_ALIAS_REGEX` |
| 14 | 0 | type | `EnvLike` |
| 16 | 0 | type | `ShellConfigOptions` |
| 26 | 0 | export function | `getShellConfigPaths` |
| 45 | 0 | export function | `filterClaudeAliases` |
| 81 | 0 | export async function | `readFileLines` |
| 96 | 0 | export async function | `writeFileLines` |
| 114 | 0 | export async function | `findClaudeAlias` |
| 142 | 0 | export async function | `findValidClaudeAlias` |

### `utils/sideQuery.ts`

- Source: `restored-src/src/utils/sideQuery.ts`
- Lines: 222
- Role: Inference: shared utility module for utils.
- Public surface: line 29 `SideQueryOptions`; line 107 `sideQuery`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | type | `MessageParam` |
| 22 | 0 | type | `TextBlockParam` |
| 23 | 0 | type | `Tool` |
| 24 | 0 | type | `ToolChoice` |
| 25 | 0 | type | `BetaMessage` |
| 26 | 0 | type | `BetaJSONOutputFormat` |
| 27 | 0 | type | `BetaThinkingConfigParam` |
| 29 | 0 | export type | `SideQueryOptions` |
| 69 | 0 | function | `extractFirstUserMessageText` |
| 107 | 0 | export async function | `sideQuery` |

### `utils/sideQuestion.ts`

- Source: `restored-src/src/utils/sideQuestion.ts`
- Lines: 155
- Role: Inference: shared utility module for utils.
- Public surface: line 22 `findBtwTriggerPositions`; line 43 `SideQuestionResult`; line 53 `runSideQuestion`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `BTW_PATTERN` |
| 22 | 0 | export function | `findBtwTriggerPositions` |
| 43 | 0 | export type | `SideQuestionResult` |
| 53 | 0 | export async function | `runSideQuestion` |
| 86 | 2 | object function property | `canUseTool` |
| 125 | 0 | function | `extractSideQuestionResponse` |

### `utils/signal.ts`

- Source: `restored-src/src/utils/signal.ts`
- Lines: 43
- Role: Inference: shared utility module for utils.
- Public surface: line 18 `Signal`; line 27 `createSignal`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `Signal` |
| 20 | 1 | object function property | `subscribe` |
| 22 | 1 | object function property | `emit` |
| 24 | 1 | object function property | `clear` |
| 27 | 0 | export function | `createSignal` |
| 30 | 2 | method/function body | `subscribe` |
| 36 | 2 | method/function body | `emit` |
| 39 | 2 | method/function body | `clear` |

### `utils/sinks.ts`

- Source: `restored-src/src/utils/sinks.ts`
- Lines: 16
- Role: Inference: shared utility module for utils.
- Public surface: line 13 `initSinks`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `initSinks` |

### `utils/skills/skillChangeDetector.ts`

- Source: `restored-src/src/utils/skills/skillChangeDetector.ts`
- Lines: 311
- Role: Inference: shared utility module for utils/skills.
- Public surface: line 85 `initialize`; line 146 `dispose`; line 169 `subscribe`; line 284 `resetForTesting`; line 306 `skillChangeDetector`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | constant | `FILE_STABILITY_THRESHOLD_MS` |
| 32 | 0 | constant | `FILE_STABILITY_POLL_INTERVAL_MS` |
| 42 | 0 | constant | `RELOAD_DEBOUNCE_MS` |
| 49 | 0 | constant | `POLLING_INTERVAL_MS` |
| 62 | 0 | constant | `USE_POLLING` |
| 64 | 0 | constant | `watcher` |
| 65 | 0 | constant | `reloadTimer` |
| 85 | 0 | export async function | `initialize` |
| 146 | 0 | export function | `dispose` |
| 169 | 0 | export constant | `subscribe` |
| 284 | 0 | export async function | `resetForTesting` |
| 306 | 0 | export constant | `skillChangeDetector` |

### `utils/slashCommandParsing.ts`

- Source: `restored-src/src/utils/slashCommandParsing.ts`
- Lines: 60
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `ParsedSlashCommand`; line 25 `parseSlashCommand`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `ParsedSlashCommand` |
| 25 | 0 | export function | `parseSlashCommand` |

### `utils/sleep.ts`

- Source: `restored-src/src/utils/sleep.ts`
- Lines: 84
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `sleep`; line 70 `withTimeout`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export function | `sleep` |
| 41 | 2 | function | `onAbort` |
| 56 | 0 | function | `rejectWithTimeout` |
| 70 | 0 | export function | `withTimeout` |

### `utils/sliceAnsi.ts`

- Source: `restored-src/src/utils/sliceAnsi.ts`
- Lines: 91
- Role: Inference: shared utility module for utils.
- Public surface: line 26 `sliceAnsi`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnsiCode` |
| 11 | 0 | function | `isEndCode` |
| 16 | 0 | function | `filterStartCodes` |
| 26 | 0 | export default function | `sliceAnsi` |

### `utils/slowOperations.ts`

- Source: `restored-src/src/utils/slowOperations.ts`
- Lines: 286
- Role: Inference: shared utility module for utils.
- Public surface: line 47 `SLOW_OPERATION_THRESHOLD_MS`; line 59 `callerFrame`; line 170 `jsonStringify`; line 175 `jsonStringify`; line 180 `jsonStringify`; line 204 `jsonParse`; line 221 `clone`; line 234 `cloneDeep`; line 248 `writeFileSync_DEPRECATED`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `WriteFileOptionsWithFlush` |
| 29 | 0 | function constant | `SLOW_OPERATION_THRESHOLD_MS` |
| 47 | 0 | re-export | `SLOW_OPERATION_THRESHOLD_MS` |
| 59 | 0 | export function | `callerFrame` |
| 96 | 0 | class | `AntSlowLogger` |
| 170 | 0 | export function | `jsonStringify` |
| 175 | 0 | export function | `jsonStringify` |
| 180 | 0 | export function | `jsonStringify` |
| 204 | 0 | export function constant | `jsonParse` |
| 221 | 0 | export function | `clone` |
| 234 | 0 | export function | `cloneDeep` |
| 248 | 0 | export function | `writeFileSync_DEPRECATED` |

### `utils/standaloneAgent.ts`

- Source: `restored-src/src/utils/standaloneAgent.ts`
- Lines: 23
- Role: Inference: shared utility module for utils.
- Public surface: line 17 `getStandaloneAgentName`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export function | `getStandaloneAgentName` |

### `utils/startupProfiler.ts`

- Source: `restored-src/src/utils/startupProfiler.ts`
- Lines: 194
- Role: Inference: shared utility module for utils.
- Public surface: line 65 `profileCheckpoint`; line 123 `profileReport`; line 147 `isDetailedProfilingEnabled`; line 151 `getStartupPerfLogPath`; line 159 `logStartupPerf`
- Internal dependencies: `relative` (6), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | constant | `DETAILED_PROFILING` |
| 30 | 0 | constant | `STATSIG_SAMPLE_RATE` |
| 32 | 0 | constant | `STATSIG_LOGGING_SAMPLED` |
| 36 | 0 | constant | `SHOULD_PROFILE` |
| 46 | 0 | constant | `memorySnapshots` |
| 49 | 0 | constant | `PHASE_DEFINITIONS` |
| 65 | 0 | export function | `profileCheckpoint` |
| 81 | 0 | function | `getReport` |
| 123 | 0 | export function | `profileReport` |
| 147 | 0 | export function | `isDetailedProfilingEnabled` |
| 151 | 0 | export function | `getStartupPerfLogPath` |
| 159 | 0 | export function | `logStartupPerf` |

### `utils/staticRender.tsx`

- Source: `restored-src/src/utils/staticRender.tsx`
- Lines: 115
- Role: Inference: Ink/React UI surface for utils.
- Public surface: line 74 `renderToAnsiString`; line 112 `renderToString`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | function | `RenderOnceAndExit` |
| 54 | 0 | constant | `SYNC_START` |
| 55 | 0 | constant | `SYNC_END` |
| 62 | 0 | function | `extractFirstFrame` |
| 74 | 0 | export function | `renderToAnsiString` |
| 112 | 0 | export async function | `renderToString` |

### `utils/stats.ts`

- Source: `restored-src/src/utils/stats.ts`
- Lines: 1061
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 26 `DailyActivity`; line 33 `DailyModelTokens`; line 38 `StreakInfo`; line 46 `SessionStats`; line 53 `ClaudeCodeStats`; line 640 `aggregateClaudeCodeStats`; line 712 `StatsDateRange`; line 718 `aggregateClaudeCodeStatsForRange`; line 994 `readSessionStartDate`
- Internal dependencies: `relative` (10), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | export type | `DailyActivity` |
| 33 | 0 | export type | `DailyModelTokens` |
| 38 | 0 | export type | `StreakInfo` |
| 46 | 0 | export type | `SessionStats` |
| 53 | 0 | export type | `ClaudeCodeStats` |
| 92 | 0 | type | `ProcessedStats` |
| 106 | 0 | type | `ProcessOptions` |
| 117 | 0 | async function | `processSessionFiles` |
| 640 | 0 | export async function | `aggregateClaudeCodeStats` |
| 712 | 0 | export type | `StatsDateRange` |
| 718 | 0 | export async function | `aggregateClaudeCodeStatsForRange` |
| 994 | 0 | export async function | `readSessionStartDate` |

### `utils/statsCache.ts`

- Source: `restored-src/src/utils/statsCache.ts`
- Lines: 434
- Role: Inference: shared utility module for utils.
- Public surface: line 14 `STATS_CACHE_VERSION`; line 27 `withStatsCacheLock`; line 53 `PersistedStatsCache`; line 77 `getStatsCachePath`; line 147 `loadStatsCache`; line 214 `saveStatsCache`; line 260 `mergeCacheWithNewStats`; line 403 `toDateString`; line 415 `getTodayDateString`; line 422 `getYesterdayDateString`; line 432 `isDateBefore`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export constant | `STATS_CACHE_VERSION` |
| 15 | 0 | constant | `MIN_MIGRATABLE_VERSION` |
| 27 | 0 | export async function | `withStatsCacheLock` |
| 53 | 0 | export type | `PersistedStatsCache` |
| 77 | 0 | export function | `getStatsCachePath` |
| 147 | 0 | export async function | `loadStatsCache` |
| 214 | 0 | export async function | `saveStatsCache` |
| 260 | 0 | export function | `mergeCacheWithNewStats` |
| 403 | 0 | export function | `toDateString` |
| 415 | 0 | export function | `getTodayDateString` |
| 422 | 0 | export function | `getYesterdayDateString` |
| 432 | 0 | export function | `isDateBefore` |

### `utils/status.tsx`

- Source: `restored-src/src/utils/status.tsx`
- Lines: 361
- Role: Inference: Ink/React UI surface for utils.
- Public surface: line 23 `Property`; line 27 `Diagnostic`; line 28 `buildSandboxProperties`; line 38 `buildIDEProperties`; line 89 `buildMcpProperties`; line 116 `buildMemoryDiagnostics`; line 126 `buildSettingSourcesProperties`; line 175 `buildInstallationDiagnostics`; line 179 `buildInstallationHealthDiagnostics`; line 200 `buildAccountProperties`; line 240 `buildAPIProviderProperties`; line 354 `getModelDisplayLabel`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export type | `Property` |
| 27 | 0 | export type | `Diagnostic` |
| 28 | 0 | export function | `buildSandboxProperties` |
| 38 | 0 | export function | `buildIDEProperties` |
| 89 | 0 | export function | `buildMcpProperties` |
| 116 | 0 | export async function | `buildMemoryDiagnostics` |
| 126 | 0 | export function | `buildSettingSourcesProperties` |
| 175 | 0 | export async function | `buildInstallationDiagnostics` |
| 179 | 0 | export async function | `buildInstallationHealthDiagnostics` |
| 200 | 0 | export function | `buildAccountProperties` |
| 240 | 0 | export function | `buildAPIProviderProperties` |
| 354 | 0 | export function | `getModelDisplayLabel` |

### `utils/statusNoticeDefinitions.tsx`

- Source: `restored-src/src/utils/statusNoticeDefinitions.tsx`
- Lines: 197
- Role: Inference: Ink/React UI surface for utils.
- Public surface: line 17 `StatusNoticeType`; line 18 `StatusNoticeContext`; line 23 `StatusNoticeDefinition`; line 192 `statusNoticeDefinitions`; line 195 `getActiveNotices`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export type | `StatusNoticeType` |
| 18 | 0 | export type | `StatusNoticeContext` |
| 23 | 0 | export type | `StatusNoticeDefinition` |
| 26 | 1 | object function property | `isActive` |
| 31 | 0 | constant | `largeMemoryFilesNotice` |
| 53 | 0 | constant | `claudeAiSubscriberExternalTokenNotice` |
| 72 | 0 | constant | `apiKeyConflictNotice` |
| 98 | 0 | constant | `bothAuthMethodsNotice` |
| 140 | 0 | constant | `largeAgentDescriptionsNotice` |
| 160 | 0 | constant | `jetbrainsPluginNotice` |
| 192 | 0 | export constant | `statusNoticeDefinitions` |
| 195 | 0 | export function | `getActiveNotices` |

### `utils/statusNoticeHelpers.ts`

- Source: `restored-src/src/utils/statusNoticeHelpers.ts`
- Lines: 20
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 4 `AGENT_DESCRIPTIONS_THRESHOLD`; line 9 `getAgentDescriptionsTotalTokens`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `AGENT_DESCRIPTIONS_THRESHOLD` |
| 9 | 0 | export function | `getAgentDescriptionsTotalTokens` |

### `utils/stream.ts`

- Source: `restored-src/src/utils/stream.ts`
- Lines: 76
- Role: Inference: shared utility module for utils.
- Public surface: line 1 `Stream`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export class | `Stream` |
| 9 | 1 | method/function body | `constructor` |
| 19 | 1 | method/function body | `next` |
| 38 | 1 | method/function body | `enqueue` |
| 49 | 1 | method/function body | `done` |
| 59 | 1 | method/function body | `error` |

### `utils/streamJsonStdoutGuard.ts`

- Source: `restored-src/src/utils/streamJsonStdoutGuard.ts`
- Lines: 123
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `STDOUT_GUARD_MARKER`; line 49 `installStreamJsonStdoutGuard`; line 116 `_resetStreamJsonStdoutGuardForTesting`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `STDOUT_GUARD_MARKER` |
| 10 | 0 | constant | `installed` |
| 11 | 0 | constant | `buffer` |
| 12 | 0 | constant | `originalWrite` |
| 14 | 0 | function | `isJsonLine` |
| 49 | 0 | export function | `installStreamJsonStdoutGuard` |
| 93 | 1 | method/function body | `registerCleanup` |
| 116 | 0 | export function | `_resetStreamJsonStdoutGuardForTesting` |

### `utils/streamlinedTransform.ts`

- Source: `restored-src/src/utils/streamlinedTransform.ts`
- Lines: 201
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 130 `createStreamlinedTransformer`; line 199 `shouldIncludeInStreamlined`
- Internal dependencies: `tools` (10), `utils` (3), `entrypoints` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | type | `ToolCounts` |
| 38 | 0 | constant | `SEARCH_TOOLS` |
| 44 | 0 | constant | `READ_TOOLS` |
| 45 | 0 | constant | `WRITE_TOOLS` |
| 50 | 0 | constant | `COMMAND_TOOLS` |
| 52 | 0 | function | `categorizeToolName` |
| 60 | 0 | function | `createEmptyToolCounts` |
| 73 | 0 | function | `getToolSummaryText` |
| 109 | 0 | function | `accumulateToolUses` |
| 130 | 0 | export function | `createStreamlinedTransformer` |
| 199 | 0 | export function | `shouldIncludeInStreamlined` |

### `utils/stringUtils.ts`

- Source: `restored-src/src/utils/stringUtils.ts`
- Lines: 235
- Role: Inference: shared utility module for utils.
- Public surface: line 9 `escapeRegExp`; line 20 `capitalize`; line 32 `plural`; line 44 `firstLineOf`; line 54 `countCharInString`; line 72 `normalizeFullWidthDigits`; line 82 `normalizeFullWidthSpace`; line 98 `safeJoinLines`; line 140 `EndTruncatingAccumulator`; line 229 `truncateToLines`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `escapeRegExp` |
| 20 | 0 | export function | `capitalize` |
| 32 | 0 | export function | `plural` |
| 44 | 0 | export function | `firstLineOf` |
| 54 | 0 | export function | `countCharInString` |
| 72 | 0 | export function | `normalizeFullWidthDigits` |
| 82 | 0 | export function | `normalizeFullWidthSpace` |
| 88 | 0 | constant | `MAX_STRING_LENGTH` |
| 98 | 0 | export function | `safeJoinLines` |
| 140 | 0 | export class | `EndTruncatingAccumulator` |
| 149 | 1 | method/function body | `constructor` |
| 229 | 0 | export function | `truncateToLines` |

### `utils/subprocessEnv.ts`

- Source: `restored-src/src/utils/subprocessEnv.ts`
- Lines: 99
- Role: Inference: shared utility module for utils.
- Public surface: line 73 `registerUpstreamProxyEnvFn`; line 79 `subprocessEnv`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `GHA_SUBPROCESS_SCRUB` |
| 67 | 0 | constant | `_getUpstreamProxyEnv` |
| 73 | 0 | export function | `registerUpstreamProxyEnvFn` |
| 79 | 0 | export function | `subprocessEnv` |

### `utils/suggestions/commandSuggestions.ts`

- Source: `restored-src/src/utils/suggestions/commandSuggestions.ts`
- Lines: 567
- Role: Inference: shared utility module for utils/suggestions.
- Public surface: line 99 `MidInputSlashCommand`; line 114 `findMidInputSlashCommand`; line 164 `getBestCommandMatch`; line 200 `isCommandInput`; line 208 `hasCommandArgs`; line 221 `formatCommand`; line 292 `generateCommandSuggestions`; line 503 `applyCommandSuggestion`; line 552 `findSlashCommandPositions`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `SEPARATORS` |
| 14 | 0 | type | `CommandSearchItem` |
| 30 | 0 | function | `getCommandFuse` |
| 99 | 0 | export type | `MidInputSlashCommand` |
| 114 | 0 | export function | `findMidInputSlashCommand` |
| 164 | 0 | export function | `getBestCommandMatch` |
| 200 | 0 | export function | `isCommandInput` |
| 208 | 0 | export function | `hasCommandArgs` |
| 221 | 0 | export function | `formatCommand` |
| 292 | 0 | export function | `generateCommandSuggestions` |
| 503 | 0 | export function | `applyCommandSuggestion` |
| 552 | 0 | export function | `findSlashCommandPositions` |

### `utils/suggestions/directoryCompletion.ts`

- Source: `restored-src/src/utils/suggestions/directoryCompletion.ts`
- Lines: 263
- Role: Inference: shared utility module for utils/suggestions.
- Public surface: line 9 `DirectoryEntry`; line 15 `PathEntry`; line 21 `CompletionOptions`; line 26 `PathCompletionOptions`; line 55 `parsePartialPath`; line 84 `scanDirectory`; line 121 `getDirectoryCompletions`; line 145 `clearDirectoryCache`; line 152 `isPathLikeToken`; line 168 `scanDirectoryForPaths`; line 208 `getPathCompletions`; line 260 `clearPathCache`
- Internal dependencies: `utils` (4), `components` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `DirectoryEntry` |
| 15 | 0 | export type | `PathEntry` |
| 21 | 0 | export type | `CompletionOptions` |
| 26 | 0 | export type | `PathCompletionOptions` |
| 55 | 0 | export function | `parsePartialPath` |
| 84 | 0 | export async function | `scanDirectory` |
| 121 | 0 | export async function | `getDirectoryCompletions` |
| 145 | 0 | export function | `clearDirectoryCache` |
| 152 | 0 | export function | `isPathLikeToken` |
| 168 | 0 | export async function | `scanDirectoryForPaths` |
| 208 | 0 | export async function | `getPathCompletions` |
| 260 | 0 | export function | `clearPathCache` |

### `utils/suggestions/shellHistoryCompletion.ts`

- Source: `restored-src/src/utils/suggestions/shellHistoryCompletion.ts`
- Lines: 119
- Role: Inference: shared utility module for utils/suggestions.
- Public surface: line 7 `ShellHistoryMatch`; line 62 `clearShellHistoryCache`; line 74 `prependToShellHistoryCache`; line 91 `getShellHistoryCompletion`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `ShellHistoryMatch` |
| 16 | 0 | constant | `shellHistoryCache` |
| 17 | 0 | constant | `shellHistoryCacheTimestamp` |
| 18 | 0 | constant | `CACHE_TTL_MS` |
| 23 | 0 | async function | `getShellHistoryCommands` |
| 62 | 0 | export function | `clearShellHistoryCache` |
| 74 | 0 | export function | `prependToShellHistoryCache` |
| 91 | 0 | export async function | `getShellHistoryCompletion` |

### `utils/suggestions/skillUsageTracking.ts`

- Source: `restored-src/src/utils/suggestions/skillUsageTracking.ts`
- Lines: 55
- Role: Inference: shared utility module for utils/suggestions.
- Public surface: line 13 `recordSkillUsage`; line 44 `getSkillUsageScore`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `SKILL_USAGE_DEBOUNCE_MS` |
| 7 | 0 | constant | `lastWriteBySkill` |
| 13 | 0 | export function | `recordSkillUsage` |
| 44 | 0 | export function | `getSkillUsageScore` |
| 50 | 1 | function constant | `daysSinceUse` |

### `utils/suggestions/slackChannelSuggestions.ts`

- Source: `restored-src/src/utils/suggestions/slackChannelSuggestions.ts`
- Lines: 209
- Role: Inference: shared utility module for utils/suggestions.
- Public surface: line 19 `subscribeKnownChannels`; line 102 `hasSlackMcpServer`; line 106 `getKnownChannelsVersion`; line 110 `findSlackChannelPositions`; line 159 `getSlackChannelSuggestions`; line 203 `clearSlackChannelCache`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `SLACK_SEARCH_TOOL` |
| 13 | 0 | constant | `cache` |
| 16 | 0 | constant | `knownChannels` |
| 17 | 0 | constant | `knownChannelsVersion` |
| 18 | 0 | constant | `knownChannelsChanged` |
| 19 | 0 | export constant | `subscribeKnownChannels` |
| 20 | 0 | constant | `inflightQuery` |
| 102 | 0 | export function | `hasSlackMcpServer` |
| 106 | 0 | export function | `getKnownChannelsVersion` |
| 110 | 0 | export function | `findSlackChannelPositions` |
| 159 | 0 | export async function | `getSlackChannelSuggestions` |
| 203 | 0 | export function | `clearSlackChannelCache` |

### `utils/swarm/backends/detection.ts`

- Source: `restored-src/src/utils/swarm/backends/detection.ts`
- Lines: 128
- Role: Inference: shared utility module for utils/swarm/backends.
- Public surface: line 36 `isInsideTmuxSync`; line 50 `isInsideTmux`; line 66 `getLeaderPaneId`; line 73 `isTmuxAvailable`; line 90 `isInITerm2`; line 109 `IT2_COMMAND`; line 117 `isIt2CliAvailable`; line 125 `resetDetectionCache`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `ORIGINAL_USER_TMUX` |
| 19 | 0 | constant | `ORIGINAL_TMUX_PANE` |
| 22 | 0 | constant | `isInsideTmuxCached` |
| 25 | 0 | constant | `isInITerm2Cached` |
| 36 | 0 | export function | `isInsideTmuxSync` |
| 50 | 0 | export async function | `isInsideTmux` |
| 66 | 0 | export function | `getLeaderPaneId` |
| 73 | 0 | export async function | `isTmuxAvailable` |
| 90 | 0 | export function | `isInITerm2` |
| 109 | 0 | export constant | `IT2_COMMAND` |
| 117 | 0 | export async function | `isIt2CliAvailable` |
| 125 | 0 | export function | `resetDetectionCache` |

### `utils/swarm/backends/InProcessBackend.ts`

- Source: `restored-src/src/utils/swarm/backends/InProcessBackend.ts`
- Lines: 339
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends.
- Public surface: line 38 `InProcessBackend`; line 337 `createInProcessBackend`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 38 | 0 | export class | `InProcessBackend` |
| 51 | 1 | method/function body | `setContext` |
| 58 | 1 | method/function body | `isAvailable` |
| 72 | 1 | method/function body | `spawn` |
| 150 | 1 | method/function body | `sendMessage` |
| 192 | 1 | method/function body | `terminate` |
| 261 | 1 | method/function body | `kill` |
| 298 | 1 | method/function body | `isActive` |
| 337 | 0 | export function | `createInProcessBackend` |

### `utils/swarm/backends/it2Setup.ts`

- Source: `restored-src/src/utils/swarm/backends/it2Setup.ts`
- Lines: 245
- Role: Inference: shared utility module for utils/swarm/backends.
- Public surface: line 14 `PythonPackageManager`; line 19 `It2InstallResult`; line 28 `It2VerifyResult`; line 40 `detectPythonPackageManager`; line 79 `isIt2CliAvailable`; line 90 `installIt2`; line 152 `verifyIt2Setup`; line 200 `getPythonApiInstructions`; line 214 `markIt2SetupComplete`; line 229 `setPreferTmuxOverIterm2`; line 243 `getPreferTmuxOverIterm2`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export type | `PythonPackageManager` |
| 19 | 0 | export type | `It2InstallResult` |
| 28 | 0 | export type | `It2VerifyResult` |
| 40 | 0 | export async function | `detectPythonPackageManager` |
| 79 | 0 | export async function | `isIt2CliAvailable` |
| 90 | 0 | export async function | `installIt2` |
| 152 | 0 | export async function | `verifyIt2Setup` |
| 200 | 0 | export function | `getPythonApiInstructions` |
| 214 | 0 | export function | `markIt2SetupComplete` |
| 229 | 0 | export function | `setPreferTmuxOverIterm2` |
| 243 | 0 | export function | `getPreferTmuxOverIterm2` |

### `utils/swarm/backends/ITermBackend.ts`

- Source: `restored-src/src/utils/swarm/backends/ITermBackend.ts`
- Lines: 370
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends.
- Public surface: line 79 `ITermBackend`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `teammateSessionIds` |
| 12 | 0 | constant | `firstPaneUsed` |
| 15 | 0 | constant | `paneCreationLock` |
| 21 | 0 | function | `acquirePaneCreationLock` |
| 36 | 0 | function | `runIt2` |
| 50 | 0 | function | `parseSplitOutput` |
| 63 | 0 | function | `getLeaderSessionId` |
| 79 | 0 | export class | `ITermBackend` |
| 87 | 1 | method/function body | `isAvailable` |
| 104 | 1 | method/function body | `isRunningInside` |

### `utils/swarm/backends/PaneBackendExecutor.ts`

- Source: `restored-src/src/utils/swarm/backends/PaneBackendExecutor.ts`
- Lines: 354
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends.
- Public surface: line 39 `PaneBackendExecutor`; line 350 `createPaneBackendExecutor`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 39 | 0 | export class | `PaneBackendExecutor` |
| 52 | 1 | method/function body | `constructor` |
| 62 | 1 | method/function body | `setContext` |
| 69 | 1 | method/function body | `isAvailable` |
| 79 | 1 | method/function body | `spawn` |
| 166 | 4 | method/function body | `registerCleanup` |
| 216 | 1 | method/function body | `sendMessage` |
| 252 | 1 | method/function body | `terminate` |
| 295 | 1 | method/function body | `kill` |
| 329 | 1 | method/function body | `isActive` |
| 350 | 0 | export function | `createPaneBackendExecutor` |

### `utils/swarm/backends/registry.ts`

- Source: `restored-src/src/utils/swarm/backends/registry.ts`
- Lines: 464
- Role: Inference: shared utility module for utils/swarm/backends.
- Public surface: line 74 `ensureBackendsRegistered`; line 85 `registerTmuxBackend`; line 93 `registerITermBackend`; line 136 `detectAndGetBackend`; line 295 `getBackendByType`; line 308 `getCachedBackend`; line 317 `getCachedDetectionResult`; line 326 `markInProcessFallback`; line 351 `isInProcessEnabled`; line 396 `getResolvedTeammateMode`; line 404 `getInProcessBackend`; line 425 `getTeammateExecutor`; plus 1 more
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 74 | 0 | export async function | `ensureBackendsRegistered` |
| 85 | 0 | export function | `registerTmuxBackend` |
| 93 | 0 | export function | `registerITermBackend` |
| 136 | 0 | export async function | `detectAndGetBackend` |
| 295 | 0 | export function | `getBackendByType` |
| 308 | 0 | export function | `getCachedBackend` |
| 317 | 0 | export function | `getCachedDetectionResult` |
| 326 | 0 | export function | `markInProcessFallback` |
| 351 | 0 | export function | `isInProcessEnabled` |
| 396 | 0 | export function | `getResolvedTeammateMode` |
| 404 | 0 | export function | `getInProcessBackend` |
| 425 | 0 | export async function | `getTeammateExecutor` |

### `utils/swarm/backends/teammateModeSnapshot.ts`

- Source: `restored-src/src/utils/swarm/backends/teammateModeSnapshot.ts`
- Lines: 87
- Role: Inference: shared utility module for utils/swarm/backends.
- Public surface: line 13 `TeammateMode`; line 25 `setCliTeammateModeOverride`; line 33 `getCliTeammateModeOverride`; line 43 `clearCliTeammateModeOverride`; line 56 `captureTeammateModeSnapshot`; line 75 `getTeammateModeFromSnapshot`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `TeammateMode` |
| 16 | 0 | constant | `initialTeammateMode` |
| 19 | 0 | constant | `cliTeammateModeOverride` |
| 25 | 0 | export function | `setCliTeammateModeOverride` |
| 33 | 0 | export function | `getCliTeammateModeOverride` |
| 43 | 0 | export function | `clearCliTeammateModeOverride` |
| 56 | 0 | export function | `captureTeammateModeSnapshot` |
| 75 | 0 | export function | `getTeammateModeFromSnapshot` |

### `utils/swarm/backends/TmuxBackend.ts`

- Source: `restored-src/src/utils/swarm/backends/TmuxBackend.ts`
- Lines: 764
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends.
- Public surface: line 104 `TmuxBackend`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `firstPaneUsedForExternal` |
| 26 | 0 | constant | `cachedLeaderWindowTarget` |
| 29 | 0 | constant | `paneCreationLock` |
| 33 | 0 | constant | `PANE_SHELL_INIT_DELAY_MS` |
| 35 | 0 | function | `waitForPaneShellReady` |
| 43 | 0 | function | `acquirePaneCreationLock` |
| 59 | 0 | function | `getTmuxColorName` |
| 77 | 0 | function | `runTmuxInUserSession` |
| 87 | 0 | function | `runTmuxInSwarm` |
| 104 | 0 | export class | `TmuxBackend` |
| 113 | 1 | method/function body | `isAvailable` |
| 121 | 1 | method/function body | `isRunningInside` |

### `utils/swarm/backends/types.ts`

- Source: `restored-src/src/utils/swarm/backends/types.ts`
- Lines: 311
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends.
- Public surface: line 9 `BackendType`; line 15 `PaneBackendType`; line 22 `PaneId`; line 27 `CreatePaneResult`; line 39 `PaneBackend`; line 173 `BackendDetectionResult`; line 191 `TeammateIdentity`; line 205 `TeammateSpawnConfig`; line 230 `TeammateSpawnResult`; line 259 `TeammateMessage`; line 279 `TeammateExecutor`; line 309 `isPaneBackend`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `BackendType` |
| 15 | 0 | export type | `PaneBackendType` |
| 22 | 0 | export type | `PaneId` |
| 27 | 0 | export type | `CreatePaneResult` |
| 39 | 0 | export type | `PaneBackend` |
| 173 | 0 | export type | `BackendDetectionResult` |
| 191 | 0 | export type | `TeammateIdentity` |
| 205 | 0 | export type | `TeammateSpawnConfig` |
| 230 | 0 | export type | `TeammateSpawnResult` |
| 259 | 0 | export type | `TeammateMessage` |
| 279 | 0 | export type | `TeammateExecutor` |
| 309 | 0 | export function | `isPaneBackend` |

### `utils/swarm/constants.ts`

- Source: `restored-src/src/utils/swarm/constants.ts`
- Lines: 33
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 1 `TEAM_LEAD_NAME`; line 2 `SWARM_SESSION_NAME`; line 3 `SWARM_VIEW_WINDOW_NAME`; line 4 `TMUX_COMMAND`; line 5 `HIDDEN_SESSION_NAME`; line 12 `getSwarmSocketName`; line 21 `TEAMMATE_COMMAND_ENV_VAR`; line 27 `TEAMMATE_COLOR_ENV_VAR`; line 33 `PLAN_MODE_REQUIRED_ENV_VAR`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TEAM_LEAD_NAME` |
| 2 | 0 | export constant | `SWARM_SESSION_NAME` |
| 3 | 0 | export constant | `SWARM_VIEW_WINDOW_NAME` |
| 4 | 0 | export constant | `TMUX_COMMAND` |
| 5 | 0 | export constant | `HIDDEN_SESSION_NAME` |
| 12 | 0 | export function | `getSwarmSocketName` |
| 21 | 0 | export constant | `TEAMMATE_COMMAND_ENV_VAR` |
| 27 | 0 | export constant | `TEAMMATE_COLOR_ENV_VAR` |
| 33 | 0 | export constant | `PLAN_MODE_REQUIRED_ENV_VAR` |

### `utils/swarm/inProcessRunner.ts`

- Source: `restored-src/src/utils/swarm/inProcessRunner.ts`
- Lines: 1552
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/swarm.
- Public surface: line 471 `InProcessRunnerConfig`; line 507 `InProcessRunnerResult`; line 883 `runInProcessTeammate`; line 1544 `startInProcessTeammate`
- Internal dependencies: `relative` (53)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 112 | 0 | type | `SetAppStateFn` |
| 114 | 0 | constant | `PERMISSION_POLL_INTERVAL_MS` |
| 128 | 0 | function | `createInProcessCanUseTool` |
| 457 | 0 | function | `formatAsTeammateMessage` |
| 471 | 0 | export type | `InProcessRunnerConfig` |
| 507 | 0 | export type | `InProcessRunnerResult` |
| 519 | 0 | function | `updateTaskState` |
| 547 | 0 | async function | `sendMessageToLeader` |
| 569 | 0 | async function | `sendIdleNotification` |
| 662 | 0 | type | `WaitResult` |
| 883 | 0 | export async function | `runInProcessTeammate` |
| 1544 | 0 | export function | `startInProcessTeammate` |

### `utils/swarm/It2SetupPrompt.tsx`

- Source: `restored-src/src/utils/swarm/It2SetupPrompt.tsx`
- Lines: 379
- Role: Inference: Ink/React UI surface for utils/swarm.
- Public surface: line 16 `It2SetupPrompt`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `SetupStep` |
| 12 | 0 | type | `Props` |
| 13 | 1 | object function property | `onDone` |
| 16 | 0 | export function | `It2SetupPrompt` |
| 134 | 2 | function constant | `renderContent` |
| 170 | 2 | function | `renderInitialPrompt` |
| 207 | 2 | function | `renderInstalling` |
| 210 | 2 | function | `renderInstallFailed` |
| 247 | 2 | function | `renderApiInstructions` |
| 251 | 2 | function | `renderVerifying` |
| 254 | 2 | function | `renderSuccess` |
| 377 | 0 | function | `_temp` |

### `utils/swarm/leaderPermissionBridge.ts`

- Source: `restored-src/src/utils/swarm/leaderPermissionBridge.ts`
- Lines: 54
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/swarm.
- Public surface: line 16 `SetToolUseConfirmQueueFn`; line 20 `SetToolPermissionContextFn`; line 28 `registerLeaderToolUseConfirmQueue`; line 34 `getLeaderToolUseConfirmQueue`; line 38 `unregisterLeaderToolUseConfirmQueue`; line 42 `registerLeaderSetToolPermissionContext`; line 48 `getLeaderSetToolPermissionContext`; line 52 `unregisterLeaderSetToolPermissionContext`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export type | `SetToolUseConfirmQueueFn` |
| 20 | 0 | export type | `SetToolPermissionContextFn` |
| 25 | 0 | constant | `registeredSetter` |
| 26 | 0 | constant | `registeredPermissionContextSetter` |
| 28 | 0 | export function | `registerLeaderToolUseConfirmQueue` |
| 34 | 0 | export function | `getLeaderToolUseConfirmQueue` |
| 38 | 0 | export function | `unregisterLeaderToolUseConfirmQueue` |
| 42 | 0 | export function | `registerLeaderSetToolPermissionContext` |
| 48 | 0 | export function | `getLeaderSetToolPermissionContext` |
| 52 | 0 | export function | `unregisterLeaderSetToolPermissionContext` |

### `utils/swarm/permissionSync.ts`

- Source: `restored-src/src/utils/swarm/permissionSync.ts`
- Lines: 928
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 49 `SwarmPermissionRequestSchema`; line 88 `SwarmPermissionRequest`; line 95 `PermissionResolution`; line 112 `getPermissionDir`; line 160 `generateRequestId`; line 167 `createPermissionRequest`; line 215 `writePermissionRequest`; line 256 `readPendingPermissions`; line 320 `readResolvedPermission`; line 360 `resolvePermission`; line 452 `cleanupOldResolutions`; line 523 `PermissionResponse`; plus 12 more
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 49 | 0 | export constant | `SwarmPermissionRequestSchema` |
| 88 | 0 | export type | `SwarmPermissionRequest` |
| 95 | 0 | export type | `PermissionResolution` |
| 112 | 0 | export function | `getPermissionDir` |
| 160 | 0 | export function | `generateRequestId` |
| 167 | 0 | export function | `createPermissionRequest` |
| 215 | 0 | export async function | `writePermissionRequest` |
| 256 | 0 | export async function | `readPendingPermissions` |
| 320 | 0 | export async function | `readResolvedPermission` |
| 360 | 0 | export async function | `resolvePermission` |
| 452 | 0 | export async function | `cleanupOldResolutions` |
| 523 | 0 | export type | `PermissionResponse` |

### `utils/swarm/reconnection.ts`

- Source: `restored-src/src/utils/swarm/reconnection.ts`
- Lines: 119
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 23 `computeInitialTeamContext`; line 75 `initializeTeammateContextFromSession`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export function | `computeInitialTeamContext` |
| 75 | 0 | export function | `initializeTeammateContextFromSession` |

### `utils/swarm/spawnInProcess.ts`

- Source: `restored-src/src/utils/swarm/spawnInProcess.ts`
- Lines: 328
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 51 `SpawnContext`; line 59 `InProcessSpawnConfig`; line 77 `InProcessSpawnOutput`; line 104 `spawnInProcessTeammate`; line 227 `killInProcessTeammate`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 45 | 0 | type | `SetAppStateFn` |
| 51 | 0 | export type | `SpawnContext` |
| 59 | 0 | export type | `InProcessSpawnConfig` |
| 77 | 0 | export type | `InProcessSpawnOutput` |
| 104 | 0 | export async function | `spawnInProcessTeammate` |
| 227 | 0 | export function | `killInProcessTeammate` |
| 237 | 1 | method/function body | `setAppState` |

### `utils/swarm/spawnUtils.ts`

- Source: `restored-src/src/utils/swarm/spawnUtils.ts`
- Lines: 146
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 23 `getTeammateCommand`; line 38 `buildInheritedCliFlags`; line 135 `buildInheritedEnvVars`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | export function | `getTeammateCommand` |
| 38 | 0 | export function | `buildInheritedCliFlags` |
| 96 | 0 | constant | `TEAMMATE_ENV_VARS` |
| 135 | 0 | export function | `buildInheritedEnvVars` |

### `utils/swarm/teamHelpers.ts`

- Source: `restored-src/src/utils/swarm/teamHelpers.ts`
- Lines: 683
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 19 `inputSchema`; line 45 `SpawnTeamOutput`; line 51 `CleanupOutput`; line 57 `TeamAllowedPath`; line 64 `TeamFile`; line 92 `Input`; line 94 `Output`; line 100 `sanitizeName`; line 108 `sanitizeAgentName`; line 115 `getTeamDir`; line 122 `getTeamFilePath`; line 131 `readTeamFile`; plus 15 more
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export constant | `inputSchema` |
| 45 | 0 | export type | `SpawnTeamOutput` |
| 51 | 0 | export type | `CleanupOutput` |
| 57 | 0 | export type | `TeamAllowedPath` |
| 64 | 0 | export type | `TeamFile` |
| 92 | 0 | export type | `Input` |
| 94 | 0 | export type | `Output` |
| 100 | 0 | export function | `sanitizeName` |
| 108 | 0 | export function | `sanitizeAgentName` |
| 115 | 0 | export function | `getTeamDir` |
| 122 | 0 | export function | `getTeamFilePath` |
| 131 | 0 | export function | `readTeamFile` |

### `utils/swarm/teammateInit.ts`

- Source: `restored-src/src/utils/swarm/teammateInit.ts`
- Lines: 129
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 28 `initializeTeammateHooks`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | export function | `initializeTeammateHooks` |

### `utils/swarm/teammateLayoutManager.ts`

- Source: `restored-src/src/utils/swarm/teammateLayoutManager.ts`
- Lines: 107
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/swarm.
- Public surface: line 22 `assignTeammateColor`; line 38 `getTeammateColor`; line 48 `clearTeammateColors`; line 57 `isInsideTmux`; line 76 `createTeammatePaneInSwarmView`; line 88 `enablePaneBorderStatus`; line 100 `sendCommandToPane`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `teammateColorAssignments` |
| 8 | 0 | constant | `colorIndex` |
| 14 | 0 | async function | `getBackend` |
| 22 | 0 | export function | `assignTeammateColor` |
| 38 | 0 | export function | `getTeammateColor` |
| 48 | 0 | export function | `clearTeammateColors` |
| 57 | 0 | export async function | `isInsideTmux` |
| 76 | 0 | export async function | `createTeammatePaneInSwarmView` |
| 88 | 0 | export async function | `enablePaneBorderStatus` |
| 100 | 0 | export async function | `sendCommandToPane` |

### `utils/swarm/teammateModel.ts`

- Source: `restored-src/src/utils/swarm/teammateModel.ts`
- Lines: 10
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 8 `getHardcodedTeammateModelFallback`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `getHardcodedTeammateModelFallback` |

### `utils/swarm/teammatePromptAddendum.ts`

- Source: `restored-src/src/utils/swarm/teammatePromptAddendum.ts`
- Lines: 18
- Role: Inference: shared utility module for utils/swarm.
- Public surface: line 8 `TEAMMATE_SYSTEM_PROMPT_ADDENDUM`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `TEAMMATE_SYSTEM_PROMPT_ADDENDUM` |

### `utils/systemDirectories.ts`

- Source: `restored-src/src/utils/systemDirectories.ts`
- Lines: 74
- Role: Inference: shared utility module for utils.
- Public surface: line 6 `SystemDirectories`; line 27 `getSystemDirectories`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `SystemDirectories` |
| 14 | 0 | type | `EnvLike` |
| 16 | 0 | type | `SystemDirectoriesOptions` |
| 27 | 0 | export function | `getSystemDirectories` |

### `utils/systemPrompt.ts`

- Source: `restored-src/src/utils/systemPrompt.ts`
- Lines: 123
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 12 `asSystemPrompt`; line 12 `SystemPrompt`; line 41 `buildEffectiveSystemPrompt`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 12 | 0 | re-export | `asSystemPrompt` |
| 18 | 0 | constant | `proactiveModule` |
| 24 | 0 | function | `isProactiveActive_SAFE_TO_CALL_ANYWHERE` |
| 41 | 0 | export function | `buildEffectiveSystemPrompt` |

### `utils/systemPromptType.ts`

- Source: `restored-src/src/utils/systemPromptType.ts`
- Lines: 14
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `SystemPrompt`; line 12 `asSystemPrompt`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `SystemPrompt` |
| 12 | 0 | export function | `asSystemPrompt` |

### `utils/systemTheme.ts`

- Source: `restored-src/src/utils/systemTheme.ts`
- Lines: 119
- Role: Inference: shared utility module for utils.
- Public surface: line 16 `SystemTheme`; line 24 `getSystemThemeName`; line 35 `setCachedSystemTheme`; line 42 `resolveThemeSetting`; line 60 `themeFromOscColor`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export type | `SystemTheme` |
| 24 | 0 | export function | `getSystemThemeName` |
| 35 | 0 | export function | `setCachedSystemTheme` |
| 42 | 0 | export function | `resolveThemeSetting` |
| 60 | 0 | export function | `themeFromOscColor` |
| 68 | 0 | type | `Rgb` |
| 70 | 0 | function | `parseOscRgb` |
| 97 | 0 | function | `hexComponent` |
| 109 | 0 | function | `detectFromColorFgBg` |

### `utils/taggedId.ts`

- Source: `restored-src/src/utils/taggedId.ts`
- Lines: 54
- Role: Inference: shared utility module for utils.
- Public surface: line 51 `toTaggedId`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `BASE_58_CHARS` |
| 12 | 0 | constant | `VERSION` |
| 14 | 0 | constant | `ENCODED_LENGTH` |
| 19 | 0 | function | `base58Encode` |
| 36 | 0 | function | `uuidToBigInt` |
| 51 | 0 | export function | `toTaggedId` |

### `utils/task/diskOutput.ts`

- Source: `restored-src/src/utils/task/diskOutput.ts`
- Lines: 451
- Role: Inference: shared utility module for utils/task.
- Public surface: line 30 `MAX_TASK_OUTPUT_BYTES`; line 31 `MAX_TASK_OUTPUT_BYTES_DISPLAY`; line 50 `getTaskOutputDir`; line 58 `_resetTaskOutputDirForTest`; line 72 `getTaskOutputPath`; line 97 `DiskTaskOutput`; line 245 `_clearOutputsForTest`; line 268 `appendTaskOutput`; line 276 `flushTaskOutput`; line 288 `evictTaskOutput`; line 304 `getTaskOutputDelta`; line 336 `getTaskOutput`; plus 4 more
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export constant | `MAX_TASK_OUTPUT_BYTES` |
| 31 | 0 | export constant | `MAX_TASK_OUTPUT_BYTES_DISPLAY` |
| 50 | 0 | export function | `getTaskOutputDir` |
| 58 | 0 | export function | `_resetTaskOutputDirForTest` |
| 72 | 0 | export function | `getTaskOutputPath` |
| 97 | 0 | export class | `DiskTaskOutput` |
| 245 | 0 | export async function | `_clearOutputsForTest` |
| 268 | 0 | export function | `appendTaskOutput` |
| 276 | 0 | export async function | `flushTaskOutput` |
| 288 | 0 | export function | `evictTaskOutput` |
| 304 | 0 | export async function | `getTaskOutputDelta` |
| 336 | 0 | export async function | `getTaskOutput` |

### `utils/task/framework.ts`

- Source: `restored-src/src/utils/task/framework.ts`
- Lines: 308
- Role: Inference: shared utility module for utils/task.
- Public surface: line 22 `POLL_INTERVAL_MS`; line 25 `STOPPED_DISPLAY_MS`; line 28 `PANEL_GRACE_MS`; line 31 `TaskAttachment`; line 48 `updateTaskState`; line 77 `registerTask`; line 125 `evictTerminalTask`; line 149 `getRunningTasks`; line 158 `generateTaskAttachments`; line 213 `applyTaskOffsetsAndEvictions`; line 255 `pollTasks`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export constant | `POLL_INTERVAL_MS` |
| 25 | 0 | export constant | `STOPPED_DISPLAY_MS` |
| 28 | 0 | export constant | `PANEL_GRACE_MS` |
| 31 | 0 | export type | `TaskAttachment` |
| 41 | 0 | type | `SetAppState` |
| 48 | 0 | export function | `updateTaskState` |
| 77 | 0 | export function | `registerTask` |
| 125 | 0 | export function | `evictTerminalTask` |
| 149 | 0 | export function | `getRunningTasks` |
| 158 | 0 | export async function | `generateTaskAttachments` |
| 213 | 0 | export function | `applyTaskOffsetsAndEvictions` |
| 255 | 0 | export async function | `pollTasks` |

### `utils/task/outputFormatting.ts`

- Source: `restored-src/src/utils/task/outputFormatting.ts`
- Lines: 38
- Role: Inference: shared utility module for utils/task.
- Public surface: line 4 `TASK_MAX_OUTPUT_UPPER_LIMIT`; line 5 `TASK_MAX_OUTPUT_DEFAULT`; line 7 `getMaxTaskOutputLength`; line 22 `formatTaskOutput`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `TASK_MAX_OUTPUT_UPPER_LIMIT` |
| 5 | 0 | export constant | `TASK_MAX_OUTPUT_DEFAULT` |
| 7 | 0 | export function | `getMaxTaskOutputLength` |
| 22 | 0 | export function | `formatTaskOutput` |

### `utils/task/sdkProgress.ts`

- Source: `restored-src/src/utils/task/sdkProgress.ts`
- Lines: 36
- Role: Inference: shared utility module for utils/task.
- Public surface: line 10 `emitTaskProgress`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `emitTaskProgress` |

### `utils/task/TaskOutput.ts`

- Source: `restored-src/src/utils/task/TaskOutput.ts`
- Lines: 390
- Role: Inference: shared utility module for utils/task.
- Public surface: line 32 `TaskOutput`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `DEFAULT_MAX_MEMORY` |
| 10 | 0 | constant | `POLL_INTERVAL_MS` |
| 11 | 0 | constant | `PROGRESS_TAIL_BYTES` |
| 13 | 0 | type | `ProgressCallback` |
| 32 | 0 | export class | `TaskOutput` |
| 81 | 1 | method/function body | `startPolling` |
| 97 | 1 | method/function body | `stopPolling` |
| 167 | 1 | method/function body | `writeStdout` |
| 172 | 1 | method/function body | `writeStderr` |
| 282 | 1 | method/function body | `getStdout` |
| 329 | 1 | method/function body | `getStderr` |
| 336 | 1 | get accessor | `isOverflowed` |

### `utils/tasks.ts`

- Source: `restored-src/src/utils/tasks.ts`
- Lines: 862
- Role: Inference: shared utility module for utils.
- Public surface: line 31 `setLeaderTeamName`; line 43 `clearLeaderTeamName`; line 53 `onTasksUpdated`; line 61 `notifyTasksUpdated`; line 69 `TASK_STATUSES`; line 71 `TaskStatusSchema`; line 74 `TaskStatus`; line 76 `TaskSchema`; line 89 `Task`; line 133 `isTodoV2Enabled`; line 147 `resetTaskList`; line 199 `getTaskListId`; plus 19 more
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | export function | `setLeaderTeamName` |
| 43 | 0 | export function | `clearLeaderTeamName` |
| 53 | 0 | export constant | `onTasksUpdated` |
| 61 | 0 | export function | `notifyTasksUpdated` |
| 69 | 0 | export constant | `TASK_STATUSES` |
| 74 | 0 | export type | `TaskStatus` |
| 89 | 0 | export type | `Task` |
| 488 | 0 | export type | `ClaimTaskResult` |
| 525 | 0 | export type | `ClaimTaskOptions` |
| 697 | 0 | export type | `TeamMember` |
| 706 | 0 | export type | `AgentStatus` |
| 803 | 0 | export type | `UnassignTasksResult` |

### `utils/teamDiscovery.ts`

- Source: `restored-src/src/utils/teamDiscovery.ts`
- Lines: 81
- Role: Inference: shared utility module for utils.
- Public surface: line 11 `TeamSummary`; line 18 `TeammateStatus`; line 39 `getTeammateStatuses`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `TeamSummary` |
| 18 | 0 | export type | `TeammateStatus` |
| 39 | 0 | export function | `getTeammateStatuses` |

### `utils/teammate.ts`

- Source: `restored-src/src/utils/teammate.ts`
- Lines: 292
- Role: Inference: shared utility module for utils.
- Public surface: line 17 `createTeammateContext`; line 17 `getTeammateContext`; line 17 `isInProcessTeammate`; line 17 `runWithTeammateContext`; line 17 `TeammateContext`; line 34 `getParentSessionId`; line 56 `setDynamicTeamContext`; line 72 `clearDynamicTeamContext`; line 79 `getDynamicTeamContext`; line 88 `getAgentId`; line 98 `getAgentName`; line 111 `getTeamName`; plus 7 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | export function | `getParentSessionId` |
| 56 | 0 | export function | `setDynamicTeamContext` |
| 72 | 0 | export function | `clearDynamicTeamContext` |
| 79 | 0 | export function | `getDynamicTeamContext` |
| 88 | 0 | export function | `getAgentId` |
| 98 | 0 | export function | `getAgentName` |
| 111 | 0 | export function | `getTeamName` |
| 125 | 0 | export function | `isTeammate` |
| 138 | 0 | export function | `getTeammateColor` |
| 149 | 0 | export function | `isPlanModeRequired` |
| 171 | 0 | export function | `isTeamLead` |
| 205 | 0 | export function | `hasActiveInProcessTeammates` |

### `utils/teammateContext.ts`

- Source: `restored-src/src/utils/teammateContext.ts`
- Lines: 96
- Role: Inference: shared utility module for utils.
- Public surface: line 22 `TeammateContext`; line 47 `getTeammateContext`; line 59 `runWithTeammateContext`; line 70 `isInProcessTeammate`; line 83 `createTeammateContext`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export type | `TeammateContext` |
| 41 | 0 | constant | `teammateContextStorage` |
| 47 | 0 | export function | `getTeammateContext` |
| 59 | 0 | export function | `runWithTeammateContext` |
| 70 | 0 | export function | `isInProcessTeammate` |
| 83 | 0 | export function | `createTeammateContext` |

### `utils/teammateMailbox.ts`

- Source: `restored-src/src/utils/teammateMailbox.ts`
- Lines: 1183
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 43 `TeammateMessage`; line 56 `getInboxPath`; line 84 `readMailbox`; line 115 `readUnreadMessages`; line 134 `writeToMailbox`; line 201 `markMessageAsReadByIndex`; line 279 `markMessagesAsRead`; line 349 `clearMailbox`; line 373 `formatTeammateMessages`; line 394 `IdleNotificationMessage`; line 410 `createIdleNotification`; line 435 `isIdleNotification`; plus 42 more
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 43 | 0 | export type | `TeammateMessage` |
| 394 | 0 | export type | `IdleNotificationMessage` |
| 453 | 0 | export type | `PermissionRequestMessage` |
| 468 | 0 | export type | `PermissionResponseMessage` |
| 576 | 0 | export type | `SandboxPermissionRequestMessage` |
| 597 | 0 | export type | `SandboxPermissionResponseMessage` |
| 695 | 0 | export type | `PlanApprovalRequestMessage` |
| 713 | 0 | export type | `PlanApprovalResponseMessage` |
| 730 | 0 | export type | `ShutdownRequestMessage` |
| 748 | 0 | export type | `ShutdownApprovedMessage` |
| 765 | 0 | export type | `ShutdownRejectedMessage` |
| 953 | 0 | export type | `TaskAssignmentMessage` |

### `utils/teamMemoryOps.ts`

- Source: `restored-src/src/utils/teamMemoryOps.ts`
- Lines: 88
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 5 `isTeamMemFile`; line 10 `isTeamMemorySearch`; line 26 `isTeamMemoryWriteOrEdit`; line 42 `appendTeamMemorySummaryParts`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | re-export | `isTeamMemFile` |
| 10 | 0 | export function | `isTeamMemorySearch` |
| 26 | 0 | export function | `isTeamMemoryWriteOrEdit` |
| 42 | 0 | export function | `appendTeamMemorySummaryParts` |

### `utils/telemetry/betaSessionTracing.ts`

- Source: `restored-src/src/utils/telemetry/betaSessionTracing.ts`
- Lines: 491
- Role: Inference: shared utility module for utils/telemetry.
- Public surface: line 65 `clearBetaTracingState`; line 78 `isBetaTracingEnabled`; line 103 `truncateContent`; line 210 `LLMRequestNewContext`; line 223 `addBetaInteractionAttributes`; line 247 `addBetaLLMRequestAttributes`; line 406 `addBetaLLMResponseAttributes`; line 449 `addBetaToolInputAttributes`; line 474 `addBetaToolResultAttributes`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 39 | 0 | type | `APIMessage` |
| 48 | 0 | constant | `seenHashes` |
| 65 | 0 | export function | `clearBetaTracingState` |
| 78 | 0 | export function | `isBetaTracingEnabled` |
| 103 | 0 | export function | `truncateContent` |
| 157 | 0 | interface | `FormattedMessages` |
| 210 | 0 | export interface | `LLMRequestNewContext` |
| 223 | 0 | export function | `addBetaInteractionAttributes` |
| 247 | 0 | export function | `addBetaLLMRequestAttributes` |
| 406 | 0 | export function | `addBetaLLMResponseAttributes` |
| 449 | 0 | export function | `addBetaToolInputAttributes` |
| 474 | 0 | export function | `addBetaToolResultAttributes` |

### `utils/telemetry/bigqueryExporter.ts`

- Source: `restored-src/src/utils/telemetry/bigqueryExporter.ts`
- Lines: 252
- Role: Inference: shared utility module for utils/telemetry.
- Public surface: line 40 `BigQueryMetricsExporter`
- Internal dependencies: `relative` (9), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `MetricData` |
| 6 | 1 | type | `DataPoint` |
| 7 | 1 | type | `PushMetricExporter` |
| 8 | 1 | type | `ResourceMetrics` |
| 22 | 0 | type | `DataPoint` |
| 28 | 0 | type | `Metric` |
| 35 | 0 | type | `InternalMetricsPayload` |
| 40 | 0 | export class | `BigQueryMetricsExporter` |
| 65 | 1 | object function property | `resultCallback` |
| 89 | 1 | object function property | `resultCallback` |
| 198 | 1 | method/function body | `extractDataPoints` |
| 215 | 1 | method/function body | `shutdown` |

### `utils/telemetry/events.ts`

- Source: `restored-src/src/utils/telemetry/events.ts`
- Lines: 75
- Role: Inference: shared utility module for utils/telemetry.
- Public surface: line 17 `redactIfDisabled`; line 21 `logOTelEvent`
- Internal dependencies: `relative` (3), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `eventSequence` |
| 11 | 0 | constant | `hasWarnedNoEventLogger` |
| 13 | 0 | function | `isUserPromptLoggingEnabled` |
| 17 | 0 | export function | `redactIfDisabled` |
| 21 | 0 | export async function | `logOTelEvent` |

### `utils/telemetry/instrumentation.ts`

- Source: `restored-src/src/utils/telemetry/instrumentation.ts`
- Lines: 825
- Role: Inference: shared utility module for utils/telemetry.
- Public surface: line 87 `bootstrapTelemetry`; line 121 `parseExporterTypes`; line 324 `isTelemetryEnabled`; line 421 `initializeTelemetry`; line 707 `flushTelemetry`
- Internal dependencies: `relative` (15), `utils` (2), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 69 | 0 | constant | `DEFAULT_METRICS_EXPORT_INTERVAL_MS` |
| 70 | 0 | constant | `DEFAULT_LOGS_EXPORT_INTERVAL_MS` |
| 71 | 0 | constant | `DEFAULT_TRACES_EXPORT_INTERVAL_MS` |
| 73 | 0 | class | `TelemetryTimeoutError` |
| 75 | 0 | function | `telemetryTimeout` |
| 87 | 0 | export function | `bootstrapTelemetry` |
| 121 | 0 | export function | `parseExporterTypes` |
| 130 | 0 | async function | `getOtlpReaders` |
| 217 | 0 | async function | `getOtlpLogExporters` |
| 324 | 0 | export function | `isTelemetryEnabled` |
| 421 | 0 | export async function | `initializeTelemetry` |
| 707 | 0 | export async function | `flushTelemetry` |

### `utils/telemetry/logger.ts`

- Source: `restored-src/src/utils/telemetry/logger.ts`
- Lines: 26
- Role: Inference: shared utility module for utils/telemetry.
- Public surface: line 4 `ClaudeCodeDiagLogger`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export class | `ClaudeCodeDiagLogger` |
| 5 | 1 | method/function body | `error` |
| 11 | 1 | method/function body | `warn` |
| 17 | 1 | method/function body | `info` |
| 20 | 1 | method/function body | `debug` |
| 23 | 1 | method/function body | `verbose` |

### `utils/telemetry/perfettoTracing.ts`

- Source: `restored-src/src/utils/telemetry/perfettoTracing.ts`
- Lines: 1120
- Role: Inference: shared utility module for utils/telemetry.
- Public surface: line 47 `TraceEventPhase`; line 58 `TraceEvent`; line 253 `initializePerfettoTracing`; line 384 `isPerfettoTracingEnabled`; line 392 `registerAgent`; line 416 `unregisterAgent`; line 425 `startLLMRequestPerfettoSpan`; line 468 `endLLMRequestPerfettoSpan`; line 690 `startToolPerfettoSpan`; line 727 `endToolPerfettoSpan`; line 768 `startUserInputPerfettoSpan`; line 801 `endUserInputPerfettoSpan`; plus 10 more
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 47 | 0 | export type | `TraceEventPhase` |
| 58 | 0 | export type | `TraceEvent` |
| 253 | 0 | export function | `initializePerfettoTracing` |
| 384 | 0 | export function | `isPerfettoTracingEnabled` |
| 392 | 0 | export function | `registerAgent` |
| 416 | 0 | export function | `unregisterAgent` |
| 425 | 0 | export function | `startLLMRequestPerfettoSpan` |
| 468 | 0 | export function | `endLLMRequestPerfettoSpan` |
| 690 | 0 | export function | `startToolPerfettoSpan` |
| 727 | 0 | export function | `endToolPerfettoSpan` |
| 768 | 0 | export function | `startUserInputPerfettoSpan` |
| 801 | 0 | export function | `endUserInputPerfettoSpan` |

### `utils/telemetry/pluginTelemetry.ts`

- Source: `restored-src/src/utils/telemetry/pluginTelemetry.ts`
- Lines: 289
- Role: Inference: shared utility module for utils/telemetry.
- Public surface: line 48 `hashPluginId`; line 66 `TelemetryPluginScope`; line 72 `getTelemetryPluginScope`; line 88 `EnabledVia`; line 95 `InvocationTrigger`; line 101 `SkillExecutionContext`; line 104 `InstallSource`; line 110 `getEnabledVia`; line 133 `buildPluginTelemetryFields`; line 173 `buildPluginCommandTelemetryFields`; line 191 `logPluginsEnabledForSession`; line 231 `PluginCommandErrorCategory`; plus 2 more
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 48 | 0 | export function | `hashPluginId` |
| 66 | 0 | export type | `TelemetryPluginScope` |
| 72 | 0 | export function | `getTelemetryPluginScope` |
| 88 | 0 | export type | `EnabledVia` |
| 95 | 0 | export type | `InvocationTrigger` |
| 101 | 0 | export type | `SkillExecutionContext` |
| 104 | 0 | export type | `InstallSource` |
| 110 | 0 | export function | `getEnabledVia` |
| 133 | 0 | export function | `buildPluginTelemetryFields` |
| 173 | 0 | export function | `buildPluginCommandTelemetryFields` |
| 191 | 0 | export function | `logPluginsEnabledForSession` |
| 231 | 0 | export type | `PluginCommandErrorCategory` |

### `utils/telemetry/sessionTracing.ts`

- Source: `restored-src/src/utils/telemetry/sessionTracing.ts`
- Lines: 927
- Role: Inference: shared utility module for utils/telemetry.
- Public surface: line 43 `Span`; line 44 `isBetaTracingEnabled`; line 44 `LLMRequestNewContext`; line 126 `isEnhancedTelemetryEnabled`; line 176 `startInteractionSpan`; line 237 `endInteractionSpan`; line 274 `startLLMRequestSpan`; line 353 `endLLMRequestSpan`; line 466 `startToolSpan`; line 526 `startToolBlockedOnUserSpan`; line 577 `endToolBlockedOnUserSpan`; line 626 `startToolExecutionSpan`; plus 7 more
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 126 | 0 | export function | `isEnhancedTelemetryEnabled` |
| 176 | 0 | export function | `startInteractionSpan` |
| 237 | 0 | export function | `endInteractionSpan` |
| 274 | 0 | export function | `startLLMRequestSpan` |
| 353 | 0 | export function | `endLLMRequestSpan` |
| 466 | 0 | export function | `startToolSpan` |
| 526 | 0 | export function | `startToolBlockedOnUserSpan` |
| 577 | 0 | export function | `endToolBlockedOnUserSpan` |
| 626 | 0 | export function | `startToolExecutionSpan` |
| 657 | 0 | export function | `endToolExecutionSpan` |
| 691 | 0 | export function | `endToolSpan` |
| 747 | 0 | export function | `addToolContentEvent` |

### `utils/telemetry/skillLoadedEvent.ts`

- Source: `restored-src/src/utils/telemetry/skillLoadedEvent.ts`
- Lines: 39
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/telemetry.
- Public surface: line 13 `logSkillsLoaded`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 13 | 0 | export async function | `logSkillsLoaded` |

### `utils/telemetryAttributes.ts`

- Source: `restored-src/src/utils/telemetryAttributes.ts`
- Lines: 71
- Role: Inference: shared utility module for utils.
- Public surface: line 29 `getTelemetryAttributes`
- Internal dependencies: `relative` (5), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `METRICS_CARDINALITY_DEFAULTS` |
| 16 | 0 | function | `shouldIncludeAttribute` |
| 29 | 0 | export function | `getTelemetryAttributes` |

### `utils/teleport.tsx`

- Source: `restored-src/src/utils/teleport.tsx`
- Lines: 1225
- Role: Inference: Ink/React UI surface for utils.
- Public surface: line 43 `TeleportResult`; line 47 `TeleportProgressStep`; line 48 `TeleportProgressCallback`; line 172 `validateGitState`; line 301 `processMessagesForTeleportResume`; line 315 `checkOutTeleportedSessionBranch`; line 349 `RepoValidationResult`; line 367 `validateSessionRepository`; line 430 `teleportResumeCodeSession`; line 544 `teleportToRemoteWithErrorHandling`; line 565 `teleportFromSessionsAPI`; line 621 `PollRemoteSessionResponse`; plus 3 more
- Internal dependencies: `relative` (33), `services` (3), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 43 | 0 | export type | `TeleportResult` |
| 47 | 0 | export type | `TeleportProgressStep` |
| 48 | 0 | export type | `TeleportProgressCallback` |
| 172 | 0 | export async function | `validateGitState` |
| 301 | 0 | export function | `processMessagesForTeleportResume` |
| 315 | 0 | export async function | `checkOutTeleportedSessionBranch` |
| 349 | 0 | export type | `RepoValidationResult` |
| 367 | 0 | export async function | `validateSessionRepository` |
| 430 | 0 | export async function | `teleportResumeCodeSession` |
| 544 | 0 | export async function | `teleportToRemoteWithErrorHandling` |
| 565 | 0 | export async function | `teleportFromSessionsAPI` |
| 621 | 0 | export type | `PollRemoteSessionResponse` |

### `utils/teleport/api.ts`

- Source: `restored-src/src/utils/teleport/api.ts`
- Lines: 466
- Role: Inference: shared utility module for utils/teleport.
- Public surface: line 19 `CCR_BYOC_BETA`; line 24 `isTransientNetworkError`; line 47 `axiosGetWithRetry`; line 84 `SessionStatus`; line 86 `GitSource`; line 93 `KnowledgeBaseSource`; line 98 `SessionContextSource`; line 101 `OutcomeGitInfo`; line 107 `GitRepositoryOutcome`; line 112 `Outcome`; line 114 `SessionContext`; line 127 `SessionResource`; plus 11 more
- Internal dependencies: `relative` (8), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 84 | 0 | export type | `SessionStatus` |
| 86 | 0 | export type | `GitSource` |
| 93 | 0 | export type | `KnowledgeBaseSource` |
| 98 | 0 | export type | `SessionContextSource` |
| 101 | 0 | export type | `OutcomeGitInfo` |
| 107 | 0 | export type | `GitRepositoryOutcome` |
| 112 | 0 | export type | `Outcome` |
| 114 | 0 | export type | `SessionContext` |
| 127 | 0 | export type | `SessionResource` |
| 138 | 0 | export type | `ListSessionsResponse` |
| 175 | 0 | export type | `CodeSession` |
| 349 | 0 | export type | `RemoteMessageContent` |

### `utils/teleport/environments.ts`

- Source: `restored-src/src/utils/teleport/environments.ts`
- Lines: 120
- Role: Inference: shared utility module for utils/teleport.
- Public surface: line 9 `EnvironmentKind`; line 10 `EnvironmentState`; line 12 `EnvironmentResource`; line 20 `EnvironmentListResponse`; line 32 `fetchEnvironments`; line 76 `createDefaultCloudEnvironment`
- Internal dependencies: `relative` (4), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `EnvironmentKind` |
| 10 | 0 | export type | `EnvironmentState` |
| 12 | 0 | export type | `EnvironmentResource` |
| 20 | 0 | export type | `EnvironmentListResponse` |
| 32 | 0 | export async function | `fetchEnvironments` |
| 76 | 0 | export async function | `createDefaultCloudEnvironment` |

### `utils/teleport/environmentSelection.ts`

- Source: `restored-src/src/utils/teleport/environmentSelection.ts`
- Lines: 77
- Role: Inference: shared utility module for utils/teleport.
- Public surface: line 8 `EnvironmentSelectionInfo`; line 24 `getEnvironmentSelectionInfo`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `EnvironmentSelectionInfo` |
| 24 | 0 | export async function | `getEnvironmentSelectionInfo` |

### `utils/teleport/gitBundle.ts`

- Source: `restored-src/src/utils/teleport/gitBundle.ts`
- Lines: 292
- Role: Inference: shared utility module for utils/teleport.
- Public surface: line 30 `BundleUploadResult`; line 152 `createAndUploadGitBundle`
- Internal dependencies: `relative` (7), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 26 | 0 | constant | `DEFAULT_BUNDLE_MAX_BYTES` |
| 28 | 0 | type | `BundleScope` |
| 30 | 0 | export type | `BundleUploadResult` |
| 40 | 0 | type | `BundleFailReason` |
| 42 | 0 | type | `BundleCreateResult` |
| 50 | 0 | async function | `_bundleWithFallback` |
| 59 | 1 | function constant | `mkBundle` |
| 152 | 0 | export async function | `createAndUploadGitBundle` |

### `utils/tempfile.ts`

- Source: `restored-src/src/utils/tempfile.ts`
- Lines: 31
- Role: Inference: shared utility module for utils.
- Public surface: line 19 `generateTempFilePath`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `generateTempFilePath` |

### `utils/terminal.ts`

- Source: `restored-src/src/utils/terminal.ts`
- Lines: 131
- Role: Inference: shared utility module for utils.
- Public surface: line 71 `renderTruncatedContent`; line 119 `isOutputLineTruncated`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `MAX_LINES_TO_SHOW` |
| 10 | 0 | constant | `PADDING_TO_PREVENT_OVERFLOW` |
| 19 | 0 | function | `wrapText` |
| 71 | 0 | export function | `renderTruncatedContent` |
| 119 | 0 | export function | `isOutputLineTruncated` |

### `utils/terminalPanel.ts`

- Source: `restored-src/src/utils/terminalPanel.ts`
- Lines: 191
- Role: Inference: shared utility module for utils.
- Public surface: line 32 `getTerminalPanelSocket`; line 43 `getTerminalPanel`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | constant | `TMUX_SESSION` |
| 32 | 0 | export function | `getTerminalPanelSocket` |
| 43 | 0 | export function | `getTerminalPanel` |
| 50 | 0 | class | `TerminalPanel` |
| 56 | 1 | method/function body | `toggle` |
| 62 | 1 | method/function body | `checkTmux` |
| 74 | 1 | method/function body | `hasSession` |
| 83 | 1 | method/function body | `createSession` |
| 144 | 1 | method/function body | `attachSession` |
| 154 | 1 | method/function body | `showShell` |
| 176 | 1 | method/function body | `ensureSession` |
| 182 | 1 | method/function body | `runShellDirect` |

### `utils/textHighlighting.ts`

- Source: `restored-src/src/utils/textHighlighting.ts`
- Lines: 166
- Role: Inference: shared utility module for utils.
- Public surface: line 11 `TextHighlight`; line 21 `TextSegment`; line 27 `segmentTextByHighlights`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnsiCode` |
| 5 | 1 | type | `Token` |
| 11 | 0 | export type | `TextHighlight` |
| 21 | 0 | export type | `TextSegment` |
| 27 | 0 | export function | `segmentTextByHighlights` |
| 62 | 0 | class | `HighlightSegmenter` |
| 72 | 1 | method/function body | `constructor` |
| 76 | 1 | method/function body | `segment` |
| 96 | 1 | method/function body | `segmentTo` |
| 164 | 0 | function | `reduceCodes` |

### `utils/theme.ts`

- Source: `restored-src/src/utils/theme.ts`
- Lines: 639
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `Theme`; line 91 `THEME_NAMES`; line 101 `ThemeName`; line 103 `THEME_SETTINGS`; line 109 `ThemeSetting`; line 598 `getTheme`; line 626 `themeColorToAnsi`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `Theme` |
| 91 | 0 | export constant | `THEME_NAMES` |
| 101 | 0 | export type | `ThemeName` |
| 103 | 0 | export constant | `THEME_SETTINGS` |
| 109 | 0 | export type | `ThemeSetting` |
| 115 | 0 | constant | `lightTheme` |
| 197 | 0 | constant | `lightAnsiTheme` |
| 278 | 0 | constant | `darkAnsiTheme` |
| 359 | 0 | constant | `lightDaltonizedTheme` |
| 440 | 0 | constant | `darkTheme` |
| 598 | 0 | export function | `getTheme` |
| 626 | 0 | export function | `themeColorToAnsi` |

### `utils/thinking.ts`

- Source: `restored-src/src/utils/thinking.ts`
- Lines: 162
- Role: Inference: shared utility module for utils.
- Public surface: line 10 `ThinkingConfig`; line 19 `isUltrathinkEnabled`; line 29 `hasUltrathinkKeyword`; line 36 `findThinkingTriggerPositions`; line 80 `getRainbowColor`; line 90 `modelSupportsThinking`; line 113 `modelSupportsAdaptiveThinking`; line 146 `shouldEnableThinkingByDefault`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `ThinkingConfig` |
| 19 | 0 | export function | `isUltrathinkEnabled` |
| 29 | 0 | export function | `hasUltrathinkKeyword` |
| 36 | 0 | export function | `findThinkingTriggerPositions` |
| 60 | 0 | constant | `RAINBOW_COLORS` |
| 70 | 0 | constant | `RAINBOW_SHIMMER_COLORS` |
| 80 | 0 | export function | `getRainbowColor` |
| 90 | 0 | export function | `modelSupportsThinking` |
| 113 | 0 | export function | `modelSupportsAdaptiveThinking` |
| 146 | 0 | export function | `shouldEnableThinkingByDefault` |

### `utils/timeouts.ts`

- Source: `restored-src/src/utils/timeouts.ts`
- Lines: 39
- Role: Inference: shared utility module for utils.
- Public surface: line 12 `getDefaultBashTimeoutMs`; line 28 `getMaxBashTimeoutMs`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | constant | `DEFAULT_TIMEOUT_MS` |
| 3 | 0 | constant | `MAX_TIMEOUT_MS` |
| 5 | 0 | type | `EnvLike` |
| 12 | 0 | export function | `getDefaultBashTimeoutMs` |
| 28 | 0 | export function | `getMaxBashTimeoutMs` |

### `utils/tmuxSocket.ts`

- Source: `restored-src/src/utils/tmuxSocket.ts`
- Lines: 427
- Role: Inference: shared utility module for utils.
- Public surface: line 91 `getClaudeSocketName`; line 102 `getClaudeSocketPath`; line 110 `setClaudeSocketInfo`; line 118 `isSocketInitialized`; line 135 `getClaudeTmuxEnv`; line 151 `checkTmuxAvailable`; line 178 `isTmuxAvailable`; line 187 `markTmuxToolUsed`; line 195 `hasTmuxToolBeenUsed`; line 208 `ensureSocketInitialized`; line 418 `resetSocketState`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 35 | 0 | constant | `TMUX_COMMAND` |
| 91 | 0 | export function | `getClaudeSocketName` |
| 102 | 0 | export function | `getClaudeSocketPath` |
| 110 | 0 | export function | `setClaudeSocketInfo` |
| 118 | 0 | export function | `isSocketInitialized` |
| 135 | 0 | export function | `getClaudeTmuxEnv` |
| 151 | 0 | export async function | `checkTmuxAvailable` |
| 178 | 0 | export function | `isTmuxAvailable` |
| 187 | 0 | export function | `markTmuxToolUsed` |
| 195 | 0 | export function | `hasTmuxToolBeenUsed` |
| 208 | 0 | export async function | `ensureSocketInitialized` |
| 418 | 0 | export function | `resetSocketState` |

### `utils/todo/types.ts`

- Source: `restored-src/src/utils/todo/types.ts`
- Lines: 18
- Role: Inference: shared utility module for utils/todo.
- Public surface: line 8 `TodoItemSchema`; line 15 `TodoItem`; line 17 `TodoListSchema`; line 18 `TodoList`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `TodoStatusSchema` |
| 8 | 0 | export constant | `TodoItemSchema` |
| 15 | 0 | export type | `TodoItem` |
| 17 | 0 | export constant | `TodoListSchema` |
| 18 | 0 | export type | `TodoList` |

### `utils/tokenBudget.ts`

- Source: `restored-src/src/utils/tokenBudget.ts`
- Lines: 73
- Role: Inference: shared utility module for utils.
- Public surface: line 21 `parseTokenBudget`; line 31 `findTokenBudgetPositions`; line 66 `getBudgetContinuationMessage`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `SHORTHAND_START_RE` |
| 7 | 0 | constant | `SHORTHAND_END_RE` |
| 8 | 0 | constant | `VERBOSE_RE` |
| 9 | 0 | constant | `VERBOSE_RE_G` |
| 11 | 0 | constant | `MULTIPLIERS` |
| 17 | 0 | function | `parseBudgetMatch` |
| 21 | 0 | export function | `parseTokenBudget` |
| 31 | 0 | export function | `findTokenBudgetPositions` |
| 66 | 0 | export function | `getBudgetContinuationMessage` |
| 71 | 1 | function constant | `fmt` |

### `utils/tokens.ts`

- Source: `restored-src/src/utils/tokens.ts`
- Lines: 261
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `getTokenUsage`; line 46 `getTokenCountFromUsage`; line 55 `tokenCountFromLastAPIResponse`; line 79 `finalContextTokensFromLastResponse`; line 123 `messageTokenCountFromLastAPIResponse`; line 138 `getCurrentUsage`; line 159 `doesMostRecentAssistantMessageExceed200k`; line 183 `getAssistantMessageContentLength`; line 226 `tokenCountWithEstimation`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `getTokenUsage` |
| 28 | 0 | function | `getAssistantMessageId` |
| 46 | 0 | export function | `getTokenCountFromUsage` |
| 55 | 0 | export function | `tokenCountFromLastAPIResponse` |
| 79 | 0 | export function | `finalContextTokensFromLastResponse` |
| 88 | 3 | function constant | `iterations` |
| 123 | 0 | export function | `messageTokenCountFromLastAPIResponse` |
| 138 | 0 | export function | `getCurrentUsage` |
| 159 | 0 | export function | `doesMostRecentAssistantMessageExceed200k` |
| 183 | 0 | export function | `getAssistantMessageContentLength` |
| 226 | 0 | export function | `tokenCountWithEstimation` |

### `utils/toolErrors.ts`

- Source: `restored-src/src/utils/toolErrors.ts`
- Lines: 132
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `formatError`; line 24 `getErrorParts`; line 66 `formatZodValidationError`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `formatError` |
| 24 | 0 | export function | `getErrorParts` |
| 47 | 0 | function | `formatValidationPath` |
| 66 | 0 | export function | `formatZodValidationError` |

### `utils/toolPool.ts`

- Source: `restored-src/src/utils/toolPool.ts`
- Lines: 79
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 16 `isPrActivitySubscriptionTool`; line 35 `applyCoordinatorToolFilter`; line 55 `mergeAndFilterTools`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `PR_ACTIVITY_TOOL_SUFFIXES` |
| 16 | 0 | export function | `isPrActivitySubscriptionTool` |
| 22 | 0 | constant | `coordinatorModeModule` |
| 35 | 0 | export function | `applyCoordinatorToolFilter` |
| 55 | 0 | export function | `mergeAndFilterTools` |
| 69 | 1 | function constant | `byName` |

### `utils/toolResultStorage.ts`

- Source: `restored-src/src/utils/toolResultStorage.ts`
- Lines: 1040
- Role: Inference: shared utility module for utils.
- Public surface: line 27 `TOOL_RESULTS_SUBDIR`; line 30 `PERSISTED_OUTPUT_TAG`; line 31 `PERSISTED_OUTPUT_CLOSING_TAG`; line 34 `TOOL_RESULT_CLEARED_MESSAGE`; line 55 `getPersistenceThreshold`; line 81 `PersistedToolResult`; line 90 `PersistToolResultError`; line 104 `getToolResultsDir`; line 109 `PREVIEW_SIZE_BYTES`; line 114 `getToolResultPath`; line 122 `ensureToolResultsDir`; line 137 `persistToolResult`; plus 17 more
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export constant | `TOOL_RESULTS_SUBDIR` |
| 30 | 0 | export constant | `PERSISTED_OUTPUT_TAG` |
| 31 | 0 | export constant | `PERSISTED_OUTPUT_CLOSING_TAG` |
| 34 | 0 | export constant | `TOOL_RESULT_CLEARED_MESSAGE` |
| 55 | 0 | export function | `getPersistenceThreshold` |
| 81 | 0 | export type | `PersistedToolResult` |
| 90 | 0 | export type | `PersistToolResultError` |
| 104 | 0 | export function | `getToolResultsDir` |
| 109 | 0 | export constant | `PREVIEW_SIZE_BYTES` |
| 390 | 0 | export type | `ContentReplacementState` |
| 475 | 0 | export type | `ContentReplacementRecord` |
| 481 | 0 | export type | `ToolResultReplacementRecord` |

### `utils/toolSchemaCache.ts`

- Source: `restored-src/src/utils/toolSchemaCache.ts`
- Lines: 26
- Role: Inference: shared utility module for utils.
- Public surface: line 20 `getToolSchemaCache`; line 24 `clearToolSchemaCache`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `CachedSchema` |
| 18 | 0 | constant | `TOOL_SCHEMA_CACHE` |
| 20 | 0 | export function | `getToolSchemaCache` |
| 24 | 0 | export function | `clearToolSchemaCache` |

### `utils/toolSearch.ts`

- Source: `restored-src/src/utils/toolSearch.ts`
- Lines: 756
- Role: Inference: tool implementation, tool UI, or tool registry support for utils.
- Public surface: line 115 `getAutoToolSearchCharThreshold`; line 161 `ToolSearchMode`; line 172 `getToolSearchMode`; line 239 `modelSupportsToolReference`; line 270 `isToolSearchEnabledOptimistic`; line 330 `isToolSearchToolAvailable`; line 385 `isToolSearchEnabled`; line 479 `isToolReferenceBlock`; line 545 `extractDiscoveredToolNames`; line 594 `DeferredToolsDelta`; line 614 `DeferredToolsDeltaScanContext`; line 629 `isDeferredToolsDeltaEnabled`; plus 1 more
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 115 | 0 | export function | `getAutoToolSearchCharThreshold` |
| 161 | 0 | export type | `ToolSearchMode` |
| 172 | 0 | export function | `getToolSearchMode` |
| 239 | 0 | export function | `modelSupportsToolReference` |
| 270 | 0 | export function | `isToolSearchEnabledOptimistic` |
| 330 | 0 | export function | `isToolSearchToolAvailable` |
| 385 | 0 | export async function | `isToolSearchEnabled` |
| 479 | 0 | export function | `isToolReferenceBlock` |
| 545 | 0 | export function | `extractDiscoveredToolNames` |
| 594 | 0 | export type | `DeferredToolsDelta` |
| 614 | 0 | export type | `DeferredToolsDeltaScanContext` |
| 629 | 0 | export function | `isDeferredToolsDeltaEnabled` |

### `utils/transcriptSearch.ts`

- Source: `restored-src/src/utils/transcriptSearch.ts`
- Lines: 202
- Role: Inference: shared utility module for utils.
- Public surface: line 24 `renderableSearchText`; line 134 `toolUseSearchText`; line 171 `toolResultSearchText`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `SYSTEM_REMINDER_CLOSE` |
| 12 | 0 | constant | `RENDERED_AS_SENTINEL` |
| 17 | 0 | constant | `searchTextCache` |
| 24 | 0 | export function | `renderableSearchText` |
| 32 | 0 | function | `computeSearchText` |
| 134 | 0 | export function | `toolUseSearchText` |
| 171 | 0 | export function | `toolResultSearchText` |

### `utils/treeify.ts`

- Source: `restored-src/src/utils/treeify.ts`
- Lines: 170
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `TreeNode`; line 9 `TreeifyOptions`; line 39 `treeify`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `TreeNode` |
| 9 | 0 | export type | `TreeifyOptions` |
| 21 | 0 | type | `TreeCharacters` |
| 28 | 0 | constant | `DEFAULT_TREE_CHARS` |
| 39 | 0 | export function | `treeify` |
| 50 | 1 | function | `colorize` |
| 55 | 1 | function | `growBranch` |

### `utils/truncate.ts`

- Source: `restored-src/src/utils/truncate.ts`
- Lines: 179
- Role: Inference: shared utility module for utils.
- Public surface: line 16 `truncatePathMiddle`; line 63 `truncateToWidth`; line 82 `truncateStartToWidth`; line 108 `truncateToWidthNoEllipsis`; line 134 `truncate`; line 160 `wrapText`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `truncatePathMiddle` |
| 63 | 0 | export function | `truncateToWidth` |
| 82 | 0 | export function | `truncateStartToWidth` |
| 108 | 0 | export function | `truncateToWidthNoEllipsis` |
| 134 | 0 | export function | `truncate` |
| 160 | 0 | export function | `wrapText` |

### `utils/ultraplan/ccrSession.ts`

- Source: `restored-src/src/utils/ultraplan/ccrSession.ts`
- Lines: 349
- Role: Inference: tool implementation, tool UI, or tool registry support for utils/ultraplan.
- Public surface: line 26 `PollFailReason`; line 34 `UltraplanPollError`; line 48 `ULTRAPLAN_TELEPORT_SENTINEL`; line 50 `ScanResult`; line 66 `UltraplanPhase`; line 80 `ExitPlanModeScanner`; line 183 `PollResult`; line 198 `pollForApprovedExitPlanMode`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `POLL_INTERVAL_MS` |
| 24 | 0 | constant | `MAX_CONSECUTIVE_FAILURES` |
| 26 | 0 | export type | `PollFailReason` |
| 34 | 0 | export class | `UltraplanPollError` |
| 48 | 0 | export constant | `ULTRAPLAN_TELEPORT_SENTINEL` |
| 50 | 0 | export type | `ScanResult` |
| 66 | 0 | export type | `UltraplanPhase` |
| 80 | 0 | export class | `ExitPlanModeScanner` |
| 183 | 0 | export type | `PollResult` |
| 198 | 0 | export async function | `pollForApprovedExitPlanMode` |
| 310 | 0 | function | `contentToText` |
| 321 | 0 | function | `extractTeleportPlan` |

### `utils/ultraplan/keyword.ts`

- Source: `restored-src/src/utils/ultraplan/keyword.ts`
- Lines: 127
- Role: Inference: shared utility module for utils/ultraplan.
- Public surface: line 97 `findUltraplanTriggerPositions`; line 101 `findUltrareviewTriggerPositions`; line 107 `hasUltraplanKeyword`; line 111 `hasUltrareviewKeyword`; line 120 `replaceUltraplanKeyword`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | type | `TriggerPosition` |
| 3 | 0 | constant | `OPEN_TO_CLOSE` |
| 46 | 0 | function | `findKeywordTriggerPositions` |
| 56 | 1 | function constant | `isWord` |
| 97 | 0 | export function | `findUltraplanTriggerPositions` |
| 101 | 0 | export function | `findUltrareviewTriggerPositions` |
| 107 | 0 | export function | `hasUltraplanKeyword` |
| 111 | 0 | export function | `hasUltrareviewKeyword` |
| 120 | 0 | export function | `replaceUltraplanKeyword` |

### `utils/unaryLogging.ts`

- Source: `restored-src/src/utils/unaryLogging.ts`
- Lines: 39
- Role: Inference: shared utility module for utils.
- Public surface: line 6 `CompletionType`; line 23 `logUnaryEvent`
- Internal dependencies: `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 6 | 0 | export type | `CompletionType` |
| 12 | 0 | type | `LogEvent` |
| 23 | 0 | export async function | `logUnaryEvent` |

### `utils/undercover.ts`

- Source: `restored-src/src/utils/undercover.ts`
- Lines: 89
- Role: Inference: shared utility module for utils.
- Public surface: line 28 `isUndercover`; line 39 `getUndercoverInstructions`; line 80 `shouldShowUndercoverAutoNotice`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | export function | `isUndercover` |
| 39 | 0 | export function | `getUndercoverInstructions` |
| 80 | 0 | export function | `shouldShowUndercoverAutoNotice` |

### `utils/user.ts`

- Source: `restored-src/src/utils/user.ts`
- Lines: 194
- Role: Inference: shared utility module for utils.
- Public surface: line 21 `GitHubActionsMetadata`; line 34 `CoreUserData`; line 53 `initUser`; line 67 `resetUserCache`; line 78 `getCoreUserData`; line 133 `getUserForGrowthBook`; line 185 `getGitEmail`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `cachedEmail` |
| 16 | 0 | constant | `emailFetchPromise` |
| 21 | 0 | export type | `GitHubActionsMetadata` |
| 34 | 0 | export type | `CoreUserData` |
| 53 | 0 | export async function | `initUser` |
| 67 | 0 | export function | `resetUserCache` |
| 78 | 0 | export function constant | `getCoreUserData` |
| 133 | 0 | export function | `getUserForGrowthBook` |
| 137 | 0 | function | `getEmail` |
| 162 | 0 | async function | `getEmailAsync` |
| 185 | 0 | export async function constant | `getGitEmail` |

### `utils/userAgent.ts`

- Source: `restored-src/src/utils/userAgent.ts`
- Lines: 10
- Role: Inference: shared utility module for utils.
- Public surface: line 8 `getClaudeCodeUserAgent`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `getClaudeCodeUserAgent` |

### `utils/userPromptKeywords.ts`

- Source: `restored-src/src/utils/userPromptKeywords.ts`
- Lines: 27
- Role: Inference: shared utility module for utils.
- Public surface: line 4 `matchesNegativeKeyword`; line 16 `matchesKeepGoingKeyword`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `matchesNegativeKeyword` |
| 16 | 0 | export function | `matchesKeepGoingKeyword` |

### `utils/uuid.ts`

- Source: `restored-src/src/utils/uuid.ts`
- Lines: 27
- Role: Inference: shared utility module for utils.
- Public surface: line 12 `validateUuid`; line 24 `createAgentId`
- Internal dependencies: `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `uuidRegex` |
| 12 | 0 | export function | `validateUuid` |
| 24 | 0 | export function | `createAgentId` |

### `utils/warningHandler.ts`

- Source: `restored-src/src/utils/warningHandler.ts`
- Lines: 121
- Role: Inference: shared utility module for utils.
- Public surface: line 11 `MAX_WARNING_KEYS`; line 52 `resetWarningHandler`; line 60 `initializeWarningHandler`
- Internal dependencies: `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 11 | 0 | export constant | `MAX_WARNING_KEYS` |
| 12 | 0 | constant | `warningCounts` |
| 16 | 0 | function | `isRunningFromBuildDirectory` |
| 38 | 0 | constant | `INTERNAL_WARNINGS` |
| 43 | 0 | function | `isInternalWarning` |
| 49 | 0 | constant | `warningHandler` |
| 52 | 0 | export function | `resetWarningHandler` |
| 60 | 0 | export function | `initializeWarningHandler` |

### `utils/which.ts`

- Source: `restored-src/src/utils/which.ts`
- Lines: 82
- Role: Inference: shared utility module for utils.
- Public surface: line 71 `which`; line 81 `whichSync`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | async function | `whichNodeAsync` |
| 33 | 0 | function | `whichNodeSync` |
| 58 | 0 | constant | `bunWhich` |
| 71 | 0 | export constant | `which` |
| 81 | 0 | export constant | `whichSync` |

### `utils/windowsPaths.ts`

- Source: `restored-src/src/utils/windowsPaths.ts`
- Lines: 173
- Role: Inference: shared utility module for utils.
- Public surface: line 87 `setShellIfWindows`; line 98 `findGitBashPath`; line 128 `windowsPathToPosixPath`; line 148 `posixPathToWindowsPath`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | function | `checkPathExists` |
| 29 | 0 | function | `findExecutable` |
| 87 | 0 | export function | `setShellIfWindows` |
| 98 | 0 | export function constant | `findGitBashPath` |
| 128 | 0 | export constant | `windowsPathToPosixPath` |
| 148 | 0 | export constant | `posixPathToWindowsPath` |
| 155 | 0 | constant | `cygdriveMatch` |
| 162 | 0 | constant | `driveMatch` |

### `utils/withResolvers.ts`

- Source: `restored-src/src/utils/withResolvers.ts`
- Lines: 13
- Role: Inference: shared utility module for utils.
- Public surface: line 5 `withResolvers`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `withResolvers` |

### `utils/words.ts`

- Source: `restored-src/src/utils/words.ts`
- Lines: 800
- Role: Inference: shared utility module for utils.
- Public surface: line 785 `generateWordSlug`; line 796 `generateShortWordSlug`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `ADJECTIVES` |
| 235 | 0 | constant | `NOUNS` |
| 652 | 0 | constant | `VERBS` |
| 767 | 0 | function | `randomInt` |
| 777 | 0 | function | `pickRandom` |
| 785 | 0 | export function | `generateWordSlug` |
| 796 | 0 | export function | `generateShortWordSlug` |

### `utils/workloadContext.ts`

- Source: `restored-src/src/utils/workloadContext.ts`
- Lines: 57
- Role: Inference: shared utility module for utils.
- Public surface: line 25 `Workload`; line 26 `WORKLOAD_CRON`; line 32 `getWorkload`; line 52 `runWithWorkload`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | export type | `Workload` |
| 26 | 0 | export constant | `WORKLOAD_CRON` |
| 28 | 0 | constant | `workloadStorage` |
| 32 | 0 | export function | `getWorkload` |
| 52 | 0 | export function | `runWithWorkload` |

### `utils/worktree.ts`

- Source: `restored-src/src/utils/worktree.ts`
- Lines: 1519
- Role: Inference: shared utility module for utils.
- Public surface: line 66 `validateWorktreeSlug`; line 140 `WorktreeSession`; line 158 `getCurrentWorktreeSession`; line 167 `restoreWorktreeSession`; line 171 `generateTmuxSessionName`; line 221 `worktreeBranchName`; line 391 `copyWorktreeIncludeFiles`; line 633 `parsePRReference`; line 653 `isTmuxAvailable`; line 658 `getTmuxInstallInstructions`; line 673 `createTmuxSessionForWorktree`; line 693 `killTmuxSession`; plus 8 more
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 66 | 0 | export function | `validateWorktreeSlug` |
| 140 | 0 | export type | `WorktreeSession` |
| 158 | 0 | export function | `getCurrentWorktreeSession` |
| 167 | 0 | export function | `restoreWorktreeSession` |
| 171 | 0 | export function | `generateTmuxSessionName` |
| 221 | 0 | export function | `worktreeBranchName` |
| 391 | 0 | export async function | `copyWorktreeIncludeFiles` |
| 633 | 0 | export function | `parsePRReference` |
| 653 | 0 | export async function | `isTmuxAvailable` |
| 658 | 0 | export function | `getTmuxInstallInstructions` |
| 673 | 0 | export async function | `createTmuxSessionForWorktree` |
| 693 | 0 | export async function | `killTmuxSession` |

### `utils/worktreeModeEnabled.ts`

- Source: `restored-src/src/utils/worktreeModeEnabled.ts`
- Lines: 11
- Role: Inference: shared utility module for utils.
- Public surface: line 9 `isWorktreeModeEnabled`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `isWorktreeModeEnabled` |

### `utils/xdg.ts`

- Source: `restored-src/src/utils/xdg.ts`
- Lines: 65
- Role: Inference: shared utility module for utils.
- Public surface: line 32 `getXDGStateHome`; line 42 `getXDGCacheHome`; line 52 `getXDGDataHome`; line 62 `getUserBinDir`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `EnvLike` |
| 15 | 0 | type | `XDGOptions` |
| 20 | 0 | function | `resolveOptions` |
| 32 | 0 | export function | `getXDGStateHome` |
| 42 | 0 | export function | `getXDGCacheHome` |
| 52 | 0 | export function | `getXDGDataHome` |
| 62 | 0 | export function | `getUserBinDir` |

### `utils/xml.ts`

- Source: `restored-src/src/utils/xml.ts`
- Lines: 16
- Role: Inference: shared utility module for utils.
- Public surface: line 6 `escapeXml`; line 14 `escapeXmlAttr`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `escapeXml` |
| 14 | 0 | export function | `escapeXmlAttr` |

### `utils/yaml.ts`

- Source: `restored-src/src/utils/yaml.ts`
- Lines: 15
- Role: Inference: shared utility module for utils.
- Public surface: line 9 `parseYaml`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `parseYaml` |

### `utils/zodToJsonSchema.ts`

- Source: `restored-src/src/utils/zodToJsonSchema.ts`
- Lines: 23
- Role: Inference: shared utility module for utils.
- Public surface: line 7 `JsonSchema7Type`; line 17 `zodToJsonSchema`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `JsonSchema7Type` |
| 12 | 0 | constant | `cache` |
| 17 | 0 | export function | `zodToJsonSchema` |


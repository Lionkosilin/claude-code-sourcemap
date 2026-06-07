# Source Feature Line Index: utils

## Purpose
List feature anchors and line numbers for files in the `utils` group.

## Source Facts
- Files in this group: 564.
- Files with detected feature anchors: 564.
- Detected feature anchors: 7295.

## Files

### `utils/abortController.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `DEFAULT_MAX_LISTENERS` |
| 16 | 0 | declaration | export function | `createAbortController` |
| 30 | 0 | declaration | function | `propagateAbort` |
| 44 | 0 | declaration | function | `removeAbortHandler` |
| 68 | 0 | declaration | export function | `createChildAbortController` |

### `utils/activityManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | type | `ActivityManagerOptions` |
| 13 | 0 | type/class | export class | `ActivityManager` |
| 28 | 1 | nested feature | method/function body | `constructor` |
| 35 | 1 | nested feature | method/function body | `getInstance` |
| 45 | 1 | nested feature | method/function body | `resetInstance` |
| 52 | 1 | nested feature | method/function body | `createInstance` |
| 60 | 1 | nested feature | method/function body | `recordUserActivity` |
| 64 | 3 | function-valued constant | function constant | `timeSinceLastActivity` |
| 86 | 1 | nested feature | method/function body | `startCLIActivity` |
| 106 | 1 | nested feature | method/function body | `endCLIActivity` |
| 113 | 3 | function-valued constant | function constant | `timeSinceLastRecord` |
| 132 | 1 | nested feature | object function property | `fn` |
| 145 | 1 | nested feature | method/function body | `getActivityStates` |
| 151 | 2 | function-valued constant | function constant | `timeSinceUserActivity` |
| 164 | 0 | constant/exported value | export constant | `activityManager` |

### `utils/advisor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `AdvisorServerToolUseBlock` |
| 16 | 0 | type/type-alias | export type | `AdvisorToolResultBlock` |
| 34 | 0 | type/type-alias | export type | `AdvisorBlock` |
| 36 | 0 | declaration | export function | `isAdvisorBlock` |
| 46 | 0 | type/type-alias | type | `AdvisorConfig` |
| 53 | 0 | declaration | function | `getAdvisorConfig` |
| 60 | 0 | declaration | export function | `isAdvisorEnabled` |
| 71 | 0 | declaration | export function | `canUserConfigureAdvisor` |
| 75 | 0 | declaration | export function | `getExperimentAdvisorModels` |
| 89 | 0 | declaration | export function | `modelSupportsAdvisor` |
| 99 | 0 | declaration | export function | `isValidAdvisorModel` |
| 108 | 0 | declaration | export function | `getInitialAdvisorSetting` |
| 115 | 0 | declaration | export function | `getAdvisorUsage` |
| 130 | 0 | constant/exported value | export constant | `ADVISOR_TOOL_INSTRUCTIONS` |

### `utils/agentContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | type/type-alias | export type | `SubagentContext` |
| 60 | 0 | type/type-alias | export type | `TeammateAgentContext` |
| 91 | 0 | type/type-alias | export type | `AgentContext` |
| 93 | 0 | constant/internal value | constant | `agentContextStorage` |
| 100 | 0 | declaration | export function | `getAgentContext` |
| 108 | 0 | declaration | export function | `runWithAgentContext` |
| 115 | 0 | declaration | export function | `isSubagentContext` |
| 124 | 0 | declaration | export function | `isTeammateAgentContext` |
| 141 | 0 | declaration | export function | `getSubagentLogName` |
| 163 | 0 | declaration | export function | `consumeInvokingRequestId` |

### `utils/agenticSessionSearch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/internal value | constant | `MAX_TRANSCRIPT_CHARS` |
| 12 | 0 | constant/internal value | constant | `MAX_MESSAGES_TO_SCAN` |
| 13 | 0 | constant/internal value | constant | `MAX_SESSIONS_TO_SEARCH` |
| 15 | 0 | constant/internal value | constant | `SESSION_SEARCH_SYSTEM_PROMPT` |
| 50 | 0 | type/type-alias | type | `AgenticSearchResult` |
| 57 | 0 | declaration | function | `extractMessageText` |
| 86 | 0 | declaration | function | `extractTranscript` |
| 113 | 0 | declaration | function | `logContainsQuery` |
| 146 | 0 | declaration | export async function | `agenticSessionSearch` |

### `utils/agentId.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 38 | 0 | declaration | export function | `formatAgentId` |
| 46 | 0 | declaration | export function | `parseAgentId` |
| 62 | 0 | declaration | export function | `generateRequestId` |
| 74 | 0 | declaration | export function | `parseRequestId` |

### `utils/agentSwarmsEnabled.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | function | `isAgentTeamsFlagSet` |
| 24 | 0 | declaration | export function | `isAgentSwarmsEnabled` |

### `utils/analyzeContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 1 | type/type-alias | type | `Tool` |
| 27 | 1 | type/type-alias | type | `ToolPermissionContext` |
| 28 | 1 | type/type-alias | type | `Tools` |
| 29 | 1 | type/type-alias | type | `ToolUseContext` |
| 65 | 0 | constant/internal value | constant | `RESERVED_CATEGORY_NAME` |
| 66 | 0 | constant/internal value | constant | `MANUAL_COMPACT_BUFFER_NAME` |
| 75 | 0 | constant/exported value | export constant | `TOOL_TOKEN_COUNT_OVERHEAD` |
| 77 | 0 | declaration | async function | `countTokensWithFallback` |
| 111 | 0 | type/interface | interface | `ContextCategory` |
| 119 | 0 | type/interface | interface | `GridSquare` |
| 128 | 0 | type/interface | interface | `MemoryFile` |
| 134 | 0 | type/interface | interface | `McpTool` |
| 141 | 0 | type/interface | export interface | `DeferredBuiltinTool` |
| 147 | 0 | type/interface | export interface | `SystemToolDetail` |
| 152 | 0 | type/interface | export interface | `SystemPromptSectionDetail` |
| 157 | 0 | type/interface | interface | `Agent` |
| 163 | 0 | type/interface | interface | `SlashCommandInfo` |
| 170 | 0 | type/interface | interface | `SkillFrontmatter` |
| 179 | 0 | type/interface | interface | `SkillInfo` |
| 190 | 0 | type/interface | export interface | `ContextData` |
| 234 | 0 | declaration | export async function | `countToolDefinitionTokens` |
| 261 | 0 | declaration | function | `extractSectionName` |
| 272 | 0 | declaration | async function | `countSystemTokens` |
| 320 | 0 | declaration | async function | `countMemoryFileTokens` |
| 363 | 0 | declaration | async function | `countBuiltInToolTokens` |
| 517 | 0 | declaration | function | `findSkillTool` |
| 521 | 0 | declaration | async function | `countSlashCommandTokens` |
| 554 | 0 | declaration | async function | `countSkillTokens` |
| 616 | 0 | declaration | export async function | `countMcpToolTokens` |
| 732 | 0 | declaration | async function | `countCustomAgentTokens` |
| 770 | 0 | type/type-alias | type | `MessageBreakdown` |
| 782 | 0 | declaration | function | `processAssistantMessage` |
| 793 | 3 | function-valued constant | function constant | `toolName` |
| 805 | 0 | declaration | function | `processUserMessage` |
| 839 | 0 | declaration | function | `processAttachment` |
| 853 | 0 | declaration | async function | `approximateMessageTokens` |
| 918 | 0 | declaration | export async function | `analyzeContextUsage` |
| 1206 | 1 | declaration | function | `createCategorySquares` |
| 1210 | 2 | function-valued constant | function constant | `exactSquares` |

### `utils/ansiToPng.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 1 | type/type-alias | type | `AnsiColor` |
| 26 | 1 | type/type-alias | type | `ParsedLine` |
| 32 | 0 | constant/internal value | constant | `GLYPH_W` |
| 33 | 0 | constant/internal value | constant | `GLYPH_H` |
| 34 | 0 | constant/internal value | constant | `GLYPH_BYTES` |
| 40 | 0 | constant/internal value | constant | `FONT_B64` |
| 44 | 0 | constant/internal value | constant | `FALLBACK_GLYPH` |
| 46 | 0 | declaration | function | `makeFallbackGlyph` |
| 58 | 0 | constant/internal value | constant | `FONT` |
| 60 | 0 | declaration | function | `decodeFont` |
| 74 | 0 | type/type-alias | export type | `AnsiToPngOptions` |
| 91 | 0 | declaration | export function | `ansiToPng` |
| 118 | 1 | function-valued constant | function constant | `width` |
| 119 | 1 | function-valued constant | function constant | `height` |
| 156 | 0 | declaration | function | `lineWidthCells` |
| 162 | 0 | declaration | function | `fillBackground` |
| 174 | 0 | constant/internal value | constant | `SHADE_ALPHA` |
| 181 | 0 | declaration | function | `blitShade` |
| 197 | 2 | function-valued constant | function constant | `rowBase` |
| 213 | 0 | declaration | function | `blitGlyph` |
| 230 | 4 | function-valued constant | function constant | `rowBase` |
| 246 | 0 | declaration | function | `roundCorners` |
| 269 | 0 | constant/internal value | constant | `PNG_SIG` |
| 270 | 0 | constant/internal value | constant | `CRC_TABLE` |
| 272 | 0 | declaration | function | `makeCrcTable` |
| 284 | 0 | declaration | function | `crc32` |
| 292 | 0 | declaration | function | `chunk` |
| 307 | 0 | declaration | function | `encodePng` |

### `utils/ansiToSvg.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `AnsiColor` |
| 15 | 0 | constant/internal value | constant | `ANSI_COLORS` |
| 35 | 0 | constant/exported value | export constant | `DEFAULT_FG` |
| 36 | 0 | constant/exported value | export constant | `DEFAULT_BG` |
| 38 | 0 | type/type-alias | export type | `TextSpan` |
| 44 | 0 | type/type-alias | export type | `ParsedLine` |
| 53 | 0 | declaration | export function | `parseAnsi` |
| 150 | 0 | declaration | function | `get256Color` |
| 188 | 1 | function-valued constant | function constant | `gray` |
| 192 | 0 | type/type-alias | export type | `AnsiToSvgOptions` |
| 207 | 0 | declaration | export function | `ansiToSvg` |

### `utils/api.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 69 | 0 | type/type-alias | type | `BetaToolWithExtras` |
| 80 | 0 | type/type-alias | export type | `CacheScope` |
| 81 | 0 | type/type-alias | export type | `SystemPromptBlock` |
| 87 | 0 | constant/internal value | constant | `SWARM_FIELDS_BY_TOOL` |
| 96 | 0 | declaration | function | `filterSwarmFieldsFromSchema` |
| 119 | 0 | declaration | export async function | `toolToAPISchema` |
| 122 | 1 | nested feature | object function property | `getToolPermissionContext` |
| 157 | 2 | function-valued constant | function constant | `input_schema` |
| 268 | 0 | constant/internal value | constant | `loggedStrip` |
| 269 | 0 | declaration | function | `logStripOnce` |
| 281 | 0 | declaration | export function | `logAPIPrefix` |
| 321 | 0 | declaration | export function | `splitSysPromptPrefix` |
| 437 | 0 | declaration | export function | `appendSystemContext` |
| 449 | 0 | declaration | export function | `prependUserContext` |
| 479 | 0 | declaration | export async function | `logContextMetrics` |
| 566 | 0 | declaration | export function | `normalizeToolInput` |
| 685 | 0 | declaration | export function | `normalizeToolInputForAPI` |

### `utils/apiPreconnect.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | constant/internal value | constant | `fired` |
| 31 | 0 | declaration | export function | `preconnectAnthropicApi` |

### `utils/appleTerminalBackup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `markTerminalSetupInProgress` |
| 15 | 0 | declaration | export function | `markTerminalSetupComplete` |
| 22 | 0 | declaration | function | `getTerminalRecoveryInfo` |
| 33 | 0 | declaration | export function | `getTerminalPlistPath` |
| 37 | 0 | declaration | export async function | `backupTerminalPreferences` |
| 73 | 0 | type/type-alias | type | `RestoreResult` |
| 82 | 0 | declaration | export async function | `checkAndRestoreTerminalBackup` |

### `utils/argumentSubstitution.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | declaration | export function | `parseArguments` |
| 50 | 0 | declaration | export function | `parseArgumentNames` |
| 58 | 1 | function-valued constant | function constant | `isValidName` |
| 76 | 0 | declaration | export function | `generateProgressiveArgumentHint` |
| 94 | 0 | declaration | export function | `substituteArguments` |

### `utils/array.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | declaration | export function | `intersperse` |
| 5 | 0 | declaration | export function | `count` |
| 11 | 0 | declaration | export function | `uniq` |

### `utils/asciicast.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/internal value | constant | `recordingState` |
| 24 | 0 | declaration | export function | `getRecordFilePath` |
| 46 | 0 | declaration | export function | `_resetRecordingStateForTesting` |
| 55 | 0 | declaration | export function | `getSessionRecordingPaths` |
| 62 | 2 | function-valued constant | function constant | `names` |
| 82 | 0 | declaration | export async function | `renameRecordingForSession` |
| 111 | 0 | type/type-alias | type | `AsciicastRecorder` |
| 112 | 1 | type member | interface/type method signature | `flush` |
| 113 | 1 | type member | interface/type method signature | `dispose` |
| 116 | 0 | constant/internal value | constant | `recorder` |
| 118 | 0 | declaration | function | `getTerminalSize` |
| 131 | 0 | declaration | export async function | `flushAsciicastRecorder` |
| 140 | 0 | declaration | export function | `installAsciicastRecorder` |
| 173 | 2 | nested feature | method/function body | `writeFn` |
| 200 | 2 | function-valued constant | function constant | `elapsed` |
| 213 | 1 | declaration | function | `onResize` |
| 214 | 2 | function-valued constant | function constant | `elapsed` |
| 221 | 2 | nested feature | method/function body | `flush` |
| 225 | 2 | nested feature | method/function body | `dispose` |
| 233 | 1 | nested feature | method/function body | `registerCleanup` |

### `utils/attachments.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 8 | 1 | type/type-alias | type | `Tools` |
| 9 | 1 | type/type-alias | type | `ToolUseContext` |
| 10 | 1 | type/type-alias | type | `ToolPermissionContext` |
| 15 | 1 | type/type-alias | type | `Output` |
| 32 | 1 | type/type-alias | type | `Task` |
| 45 | 1 | type/type-alias | type | `MemoryFileInfo` |
| 61 | 1 | type/type-alias | type | `QueuedCommand` |
| 95 | 0 | constant/internal value | constant | `skillSearchModules` |
| 103 | 0 | constant/internal value | constant | `autoModeStateModule` |
| 168 | 1 | type/type-alias | type | `DeferredToolsDeltaScanContext` |
| 173 | 1 | type/type-alias | type | `ClientSideInstruction` |
| 200 | 0 | constant/internal value | constant | `BRIEF_TOOL_NAME` |
| 206 | 0 | constant/internal value | constant | `sessionTranscriptModule` |
| 223 | 1 | type/type-alias | type | `HookBlockingError` |
| 224 | 1 | type/type-alias | type | `InstructionsMemoryType` |
| 254 | 0 | constant/exported value | export constant | `TODO_REMINDER_CONFIG` |
| 259 | 0 | constant/exported value | export constant | `PLAN_MODE_ATTACHMENT_CONFIG` |
| 264 | 0 | constant/exported value | export constant | `AUTO_MODE_ATTACHMENT_CONFIG` |
| 269 | 0 | constant/internal value | constant | `MAX_MEMORY_LINES` |
| 277 | 0 | constant/internal value | constant | `MAX_MEMORY_BYTES` |
| 279 | 0 | constant/exported value | export constant | `RELEVANT_MEMORIES_CONFIG` |
| 291 | 0 | constant/exported value | export constant | `VERIFY_PLAN_REMINDER_CONFIG` |
| 295 | 0 | type/type-alias | export type | `FileAttachment` |
| 307 | 0 | type/type-alias | export type | `CompactFileReferenceAttachment` |
| 314 | 0 | type/type-alias | export type | `PDFReferenceAttachment` |
| 323 | 0 | type/type-alias | export type | `AlreadyReadFileAttachment` |
| 335 | 0 | type/type-alias | export type | `AgentMentionAttachment` |
| 340 | 0 | type/type-alias | export type | `AsyncHookResponseAttachment` |
| 352 | 0 | type/type-alias | export type | `HookAttachment` |
| 381 | 0 | type/type-alias | export type | `HookPermissionDecisionAttachment` |
| 388 | 0 | type/type-alias | export type | `HookSystemMessageAttachment` |
| 396 | 0 | type/type-alias | export type | `HookCancelledAttachment` |
| 405 | 0 | type/type-alias | export type | `HookErrorDuringExecutionAttachment` |
| 415 | 0 | type/type-alias | export type | `HookSuccessAttachment` |
| 428 | 0 | type/type-alias | export type | `HookNonBlockingErrorAttachment` |
| 440 | 0 | type/type-alias | export type | `Attachment` |
| 719 | 0 | type/type-alias | export type | `TeammateMailboxAttachment` |
| 730 | 0 | type/type-alias | export type | `TeamContextAttachment` |
| 743 | 0 | declaration | export async function | `getAttachments` |
| 1005 | 0 | declaration | async function | `maybe` |
| 1044 | 0 | constant/internal value | constant | `INLINE_NOTIFICATION_MODES` |
| 1046 | 0 | declaration | export async function | `getQueuedCommandAttachments` |
| 1085 | 0 | declaration | export function | `getAgentPendingMessageAttachments` |
| 1103 | 0 | declaration | async function | `buildImageContentBlocks` |
| 1131 | 0 | declaration | function | `getPlanModeAttachmentTurnCount` |
| 1169 | 0 | declaration | function | `countPlanModeAttachmentsSinceLastExit` |
| 1186 | 0 | declaration | async function | `getPlanModeAttachments` |
| 1248 | 0 | declaration | async function | `getPlanModeExitAttachment` |
| 1275 | 0 | declaration | function | `getAutoModeAttachmentTurnCount` |
| 1319 | 0 | declaration | function | `countAutoModeAttachmentsSinceLastExit` |
| 1335 | 0 | declaration | async function | `getAutoModeAttachments` |
| 1380 | 0 | declaration | async function | `getAutoModeExitAttachment` |
| 1415 | 0 | declaration | export function | `getDateChangeAttachments` |
| 1446 | 0 | declaration | function | `getUltrathinkEffortAttachment` |
| 1455 | 0 | declaration | export function | `getDeferredToolsDeltaAttachment` |
| 1490 | 0 | declaration | export function | `getAgentListingDeltaAttachment` |
| 1559 | 0 | declaration | export function | `getMcpInstructionsDeltaAttachment` |
| 1587 | 0 | declaration | function | `getCriticalSystemReminderAttachment` |
| 1597 | 0 | declaration | function | `getOutputStyleAttachment` |
| 1614 | 0 | declaration | async function | `getSelectedLinesFromIDE` |
| 1656 | 0 | declaration | export function | `getDirectoriesToProcess` |
| 1698 | 0 | declaration | function | `isInstructionsMemoryType` |
| 1710 | 0 | declaration | export function | `memoryFilesToAttachments` |
| 1792 | 0 | declaration | async function | `getNestedMemoryAttachmentsForFile` |
| 1831 | 3 | function-valued constant | function constant | `memoryFiles` |
| 1844 | 3 | function-valued constant | function constant | `conditionalRules` |
| 1864 | 0 | declaration | async function | `getOpenedFileFromIDE` |
| 1894 | 0 | declaration | async function | `processAtMentionedFiles` |
| 1966 | 0 | declaration | function | `processAgentMentions` |
| 1995 | 0 | declaration | async function | `processMcpResourceAttachments` |
| 2063 | 0 | declaration | export async function | `getChangedFiles` |
| 2167 | 0 | declaration | async function | `getNestedMemoryAttachments` |
| 2196 | 0 | declaration | async function | `getRelevantMemoryAttachments` |
| 2251 | 0 | declaration | export function | `collectSurfacedMemories` |
| 2279 | 0 | declaration | export async function | `readMemoriesForSurfacing` |
| 2327 | 0 | declaration | export function | `memoryHeader` |
| 2346 | 0 | type/type-alias | export type | `MemoryPrefetch` |
| 2361 | 0 | declaration | export function | `startRelevantMemoryPrefetch` |
| 2426 | 0 | type/type-alias | type | `ToolResultBlock` |
| 2432 | 0 | declaration | function | `isToolResultBlock` |
| 2447 | 0 | declaration | function | `hasToolResultContent` |
| 2465 | 0 | declaration | export function | `collectRecentSuccessfulTools` |
| 2520 | 0 | declaration | export function | `filterDuplicateMemoryAttachments` |
| 2547 | 0 | declaration | async function | `getDynamicSkillAttachments` |
| 2607 | 0 | constant/internal value | constant | `sentSkillNames` |
| 2612 | 0 | declaration | export function | `resetSentSkillNames` |
| 2633 | 0 | declaration | export function | `suppressNextSkillListing` |
| 2636 | 0 | constant/internal value | constant | `suppressNext` |
| 2641 | 0 | constant/internal value | constant | `FILTERED_LISTING_MAX` |
| 2651 | 0 | declaration | export function | `filterToBundledAndMcp` |
| 2661 | 0 | declaration | async function | `getSkillListingAttachments` |
| 2757 | 0 | declaration | export function | `extractAtMentionedFiles` |
| 2792 | 0 | declaration | export function | `extractMcpResourceMentions` |
| 2802 | 0 | declaration | export function | `extractAgentMentions` |
| 2830 | 0 | type/interface | interface | `AtMentionedFileLines` |
| 2836 | 0 | declaration | export function | `parseAtMentionedFileLines` |
| 2854 | 0 | declaration | async function | `getDiagnosticAttachments` |
| 2883 | 0 | declaration | async function | `getLSPDiagnosticAttachments` |
| 2986 | 0 | declaration | export async function | `tryGetPDFReference` |
| 3020 | 0 | declaration | export async function | `generateFileAttachment` |
| 3128 | 2 | declaration | async function | `readTruncatedFile` |
| 3201 | 0 | declaration | export function | `createAttachmentMessage` |
| 3212 | 0 | declaration | function | `getTodoReminderTurnCounts` |
| 3266 | 0 | declaration | async function | `getTodoReminderAttachments` |
| 3319 | 0 | declaration | function | `getTaskReminderTurnCounts` |
| 3375 | 0 | declaration | async function | `getTaskReminderAttachments` |
| 3439 | 0 | declaration | async function | `getUnifiedTaskAttachments` |
| 3464 | 0 | declaration | async function | `getAsyncHookResponseAttachments` |
| 3532 | 0 | declaration | async function | `getTeammateMailboxAttachments` |
| 3775 | 0 | declaration | function | `getTeamContextAttachment` |
| 3807 | 0 | declaration | function | `getTokenUsageAttachment` |
| 3828 | 0 | declaration | function | `getOutputTokenUsageAttachment` |
| 3846 | 0 | declaration | function | `getMaxBudgetUsdAttachment` |
| 3872 | 0 | declaration | export function | `getVerifyPlanReminderTurnCount` |
| 3894 | 0 | declaration | async function | `getVerifyPlanReminderAttachment` |
| 3931 | 0 | declaration | export function | `getCompactionReminderAttachment` |
| 3963 | 0 | declaration | export function | `getContextEfficiencyAttachment` |
| 3986 | 0 | declaration | function | `isFileReadDenied` |

### `utils/attribution.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `AttributionData` |
| 39 | 0 | type/type-alias | export type | `AttributionTexts` |
| 52 | 0 | declaration | export function | `getAttributionTexts` |
| 104 | 0 | declaration | function | `isTerminalOutput` |
| 119 | 0 | declaration | export function | `countUserPromptsInMessages` |
| 171 | 0 | declaration | function | `countUserPromptsFromEntries` |
| 185 | 0 | declaration | async function | `getPRAttributionData` |
| 213 | 0 | constant/internal value | constant | `MEMORY_ACCESS_TOOL_NAMES` |
| 225 | 0 | declaration | function | `countMemoryFileAccessFromEntries` |
| 251 | 0 | declaration | async function | `getTranscriptStats` |
| 257 | 2 | function-valued constant | function constant | `fileSize` |
| 297 | 0 | declaration | export async function | `getEnhancedPRAttribution` |

### `utils/auth.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 45 | 1 | type/type-alias | type | `AccountInfo` |
| 81 | 0 | constant/internal value | constant | `DEFAULT_API_KEY_HELPER_TTL` |
| 91 | 0 | declaration | function | `isManagedOAuthContext` |
| 100 | 0 | declaration | export function | `isAnthropicAuthEnabled` |
| 153 | 0 | declaration | export function | `getAuthTokenSource` |
| 208 | 0 | type/type-alias | export type | `ApiKeySource` |
| 214 | 0 | declaration | export function | `getAnthropicApiKey` |
| 219 | 0 | declaration | export function | `hasAnthropicApiKeyAuth` |
| 226 | 0 | declaration | export function | `getAnthropicApiKeyWithSource` |
| 355 | 0 | declaration | export function | `getConfiguredApiKeyHelper` |
| 366 | 0 | declaration | function | `isApiKeyHelperFromProjectOrLocalSettings` |
| 383 | 0 | declaration | function | `getConfiguredAwsAuthRefresh` |
| 391 | 0 | declaration | export function | `isAwsAuthRefreshFromProjectSettings` |
| 408 | 0 | declaration | function | `getConfiguredAwsCredentialExport` |
| 416 | 0 | declaration | export function | `isAwsCredentialExportFromProjectSettings` |
| 435 | 0 | declaration | export function | `calculateApiKeyHelperTTL` |
| 456 | 0 | constant/internal value | constant | `_apiKeyHelperCache` |
| 462 | 0 | constant/internal value | constant | `_apiKeyHelperEpoch` |
| 464 | 0 | declaration | export function | `getApiKeyHelperElapsedMs` |
| 469 | 0 | declaration | export async function | `getApiKeyFromApiKeyHelper` |
| 501 | 0 | declaration | async function | `_runAndCache` |
| 538 | 0 | declaration | async function | `_executeApiKeyHelper` |
| 581 | 0 | declaration | export function | `getApiKeyFromApiKeyHelperCached` |
| 585 | 0 | declaration | export function | `clearApiKeyHelperCache` |
| 591 | 0 | declaration | export function | `prefetchApiKeyFromApiKeyHelperIfSafe` |
| 606 | 0 | constant/internal value | constant | `DEFAULT_AWS_STS_TTL` |
| 612 | 0 | declaration | async function | `runAwsAuthRefresh` |
| 648 | 0 | constant/internal value | constant | `AWS_AUTH_REFRESH_TIMEOUT_MS` |
| 650 | 0 | declaration | export function | `refreshAwsAuth` |
| 705 | 0 | declaration | async function | `getAwsCredsFromCredentialExport` |
| 787 | 0 | constant/exported value | export constant | `refreshAndGetAwsCredentials` |
| 809 | 0 | declaration | export function | `clearAwsCredentialsCache` |
| 816 | 0 | declaration | function | `getConfiguredGcpAuthRefresh` |
| 824 | 0 | declaration | export function | `isGcpAuthRefreshFromProjectSettings` |
| 841 | 0 | constant/internal value | constant | `GCP_CREDENTIALS_CHECK_TIMEOUT_MS` |
| 847 | 0 | declaration | export async function | `checkGcpCredentialsValid` |
| 854 | 2 | function-valued constant | async function constant | `probe` |
| 869 | 0 | constant/internal value | constant | `DEFAULT_GCP_CREDENTIAL_TTL` |
| 875 | 0 | declaration | async function | `runGcpAuthRefresh` |
| 915 | 0 | constant/internal value | constant | `GCP_AUTH_REFRESH_TIMEOUT_MS` |
| 917 | 0 | declaration | export function | `refreshGcpAuth` |
| 974 | 0 | constant/exported value | export constant | `refreshGcpCredentialsIfNeeded` |
| 983 | 0 | declaration | export function | `clearGcpCredentialsCache` |
| 994 | 0 | declaration | export function | `prefetchGcpCredentialsIfSafe` |
| 1023 | 0 | declaration | export function | `prefetchAwsCredentialsAndBedRockInfoIfSafe` |
| 1051 | 0 | function-valued constant | export function constant | `getApiKeyFromConfigOrMacOSKeychain` |
| 1089 | 0 | declaration | function | `isValidApiKey` |
| 1094 | 0 | declaration | export async function | `saveApiKey` |
| 1162 | 0 | declaration | export function | `isCustomApiKeyApproved` |
| 1170 | 0 | declaration | export async function | `removeApiKey` |
| 1185 | 0 | declaration | async function | `maybeRemoveApiKeyFromMacOSKeychain` |
| 1194 | 0 | declaration | export function | `saveOAuthTokensIfNeeded` |
| 1255 | 0 | function-valued constant | export function constant | `getClaudeAIOAuthTokens` |
| 1308 | 0 | declaration | export function | `clearOAuthTokenCache` |
| 1313 | 0 | constant/internal value | constant | `lastCredentialsMtimeMs` |
| 1320 | 0 | declaration | async function | `invalidateOAuthCacheIfDiskChanged` |
| 1343 | 0 | constant/internal value | constant | `pending401Handlers` |
| 1360 | 0 | declaration | export function | `handleOAuth401Error` |
| 1373 | 0 | declaration | async function | `handleOAuth401ErrorImpl` |
| 1399 | 0 | declaration | export async function | `getClaudeAIOAuthTokensAsync` |
| 1425 | 0 | constant/internal value | constant | `pendingRefreshCheck` |
| 1427 | 0 | declaration | export function | `checkAndRefreshOAuthTokenIfNeeded` |
| 1447 | 0 | declaration | async function | `checkAndRefreshOAuthTokenIfNeededImpl` |
| 1564 | 0 | declaration | export function | `isClaudeAISubscriber` |
| 1580 | 0 | declaration | export function | `hasProfileScope` |
| 1586 | 0 | declaration | export function | `is1PApiCustomer` |
| 1615 | 0 | declaration | export function | `getOauthAccountInfo` |
| 1623 | 0 | declaration | export function | `isOverageProvisioningAllowed` |
| 1647 | 0 | declaration | export function | `hasOpusAccess` |
| 1662 | 0 | declaration | export function | `getSubscriptionType` |
| 1679 | 0 | declaration | export function | `isMaxSubscriber` |
| 1683 | 0 | declaration | export function | `isTeamSubscriber` |
| 1687 | 0 | declaration | export function | `isTeamPremiumSubscriber` |
| 1694 | 0 | declaration | export function | `isEnterpriseSubscriber` |
| 1698 | 0 | declaration | export function | `isProSubscriber` |
| 1702 | 0 | declaration | export function | `getRateLimitTier` |
| 1714 | 0 | declaration | export function | `getSubscriptionName` |
| 1732 | 0 | declaration | export function | `isUsing3PServices` |
| 1743 | 0 | declaration | function | `getConfiguredOtelHeadersHelper` |
| 1751 | 0 | declaration | export function | `isOtelHeadersHelperFromProjectOrLocalSettings` |
| 1766 | 0 | constant/internal value | constant | `cachedOtelHeaders` |
| 1767 | 0 | constant/internal value | constant | `cachedOtelHeadersTimestamp` |
| 1768 | 0 | constant/internal value | constant | `DEFAULT_OTEL_HEADERS_DEBOUNCE_MS` |
| 1770 | 0 | declaration | export function | `getOtelHeadersFromHelper` |
| 1842 | 0 | declaration | function | `isConsumerPlan` |
| 1846 | 0 | declaration | export function | `isConsumerSubscriber` |
| 1855 | 0 | type/type-alias | export type | `UserAccountInfo` |
| 1863 | 0 | declaration | export function | `getAccountInformation` |
| 1911 | 0 | type/type-alias | export type | `OrgValidationResult` |
| 1923 | 0 | declaration | export async function | `validateForceLoginOrg` |
| 2002 | 0 | type/class | class | `GcpCredentialsTimeoutError` |

### `utils/authFileDescriptor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | constant/internal value | constant | `CCR_TOKEN_DIR` |
| 21 | 0 | constant/exported value | export constant | `CCR_OAUTH_TOKEN_PATH` |
| 22 | 0 | constant/exported value | export constant | `CCR_API_KEY_PATH` |
| 23 | 0 | constant/exported value | export constant | `CCR_SESSION_INGRESS_TOKEN_PATH` |
| 30 | 0 | declaration | export function | `maybePersistTokenForSubprocesses` |
| 57 | 0 | declaration | export function | `readTokenFromWellKnownFile` |
| 97 | 0 | declaration | function | `getCredentialFromFd` |
| 107 | 1 | nested feature | object function property | `getCached` |
| 108 | 1 | nested feature | object function property | `setCached` |
| 173 | 0 | declaration | export function | `getOAuthTokenFromFileDescriptor` |
| 188 | 0 | declaration | export function | `getApiKeyFromFileDescriptor` |

### `utils/authPortable.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export async function | `maybeRemoveApiKeyFromMacOSKeychainThrows` |
| 17 | 0 | declaration | export function | `normalizeApiKeyForConfig` |

### `utils/autoModeDenials.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `AutoModeDenial` |
| 16 | 0 | constant/internal value | constant | `DENIALS` |
| 17 | 0 | constant/internal value | constant | `MAX_DENIALS` |
| 19 | 0 | declaration | export function | `recordAutoModeDenial` |
| 24 | 0 | declaration | export function | `getAutoModeDenials` |

### `utils/autoRunIssue.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `Props` |
| 8 | 1 | nested feature | object function property | `onRun` |
| 9 | 1 | nested feature | object function property | `onCancel` |
| 17 | 0 | declaration | export function | `AutoRunIssueNotification` |
| 77 | 0 | type/type-alias | export type | `AutoRunIssueReason` |
| 82 | 0 | declaration | export function | `shouldAutoRunIssue` |
| 101 | 0 | declaration | export function | `getAutoRunCommand` |
| 112 | 0 | declaration | export function | `getAutoRunIssueReasonText` |

### `utils/autoUpdater.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 30 | 0 | constant/internal value | constant | `GCS_BUCKET_URL` |
| 33 | 0 | type/class | class | `AutoUpdaterError` |
| 35 | 0 | type/type-alias | export type | `InstallStatus` |
| 41 | 0 | type/type-alias | export type | `AutoUpdaterResult` |
| 47 | 0 | type/type-alias | export type | `MaxVersionConfig` |
| 70 | 0 | declaration | export async function | `assertMinVersion` |
| 108 | 0 | declaration | export async function | `getMaxVersion` |
| 120 | 0 | declaration | export async function | `getMaxVersionMessage` |
| 128 | 0 | declaration | async function | `getMaxVersionConfig` |
| 145 | 0 | declaration | export function | `shouldSkipVersion` |
| 162 | 0 | constant/internal value | constant | `LOCK_TIMEOUT_MS` |
| 168 | 0 | declaration | export function | `getLockFilePath` |
| 176 | 0 | declaration | async function | `acquireLock` |
| 254 | 0 | declaration | async function | `releaseLock` |
| 270 | 0 | declaration | async function | `getInstallationPrefix` |
| 292 | 0 | declaration | export async function | `checkGlobalInstallPermissions` |
| 319 | 0 | declaration | export async function | `getLatestVersion` |
| 346 | 0 | type/type-alias | export type | `NpmDistTags` |
| 355 | 0 | declaration | export async function | `getNpmDistTags` |
| 384 | 0 | declaration | export async function | `getLatestVersionFromGcs` |
| 403 | 0 | declaration | export async function | `getGcsDistTags` |
| 421 | 0 | declaration | export async function | `getVersionHistory` |
| 456 | 0 | declaration | export async function | `installGlobalPackage` |
| 539 | 0 | declaration | async function | `removeClaudeAliasesFromShellConfigs` |

### `utils/aws.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `AwsCredentials` |
| 12 | 0 | type/type-alias | export type | `AwsStsOutput` |
| 16 | 0 | type/type-alias | type | `AwsError` |
| 20 | 0 | declaration | export function | `isAwsCredentialsProviderError` |
| 25 | 0 | declaration | export function | `isValidAwsStsOutput` |
| 50 | 0 | declaration | export async function | `checkStsCallerIdentity` |
| 61 | 0 | declaration | export async function | `clearAwsIniCache` |

### `utils/awsAuthStatusManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `AwsAuthStatus` |
| 18 | 0 | type/class | export class | `AwsAuthStatusManager` |
| 26 | 1 | nested feature | method/function body | `getInstance` |
| 33 | 1 | nested feature | method/function body | `getStatus` |
| 40 | 1 | nested feature | method/function body | `startAuthentication` |
| 48 | 1 | nested feature | method/function body | `addOutput` |
| 53 | 1 | nested feature | method/function body | `setError` |
| 58 | 1 | nested feature | method/function body | `endAuthentication` |
| 75 | 1 | nested feature | method/function body | `reset` |

### `utils/background/remote/preconditions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export async function | `checkNeedsClaudeAiLogin` |
| 36 | 0 | declaration | export async function | `checkIsGitClean` |
| 45 | 0 | declaration | export async function | `checkHasRemoteEnvironment` |
| 59 | 0 | declaration | export function | `checkIsInGitRepo` |
| 67 | 0 | declaration | export async function | `checkHasGitRemote` |
| 78 | 0 | declaration | export async function | `checkGithubAppInstalled` |
| 164 | 0 | declaration | export async function | `checkGithubTokenSynced` |
| 213 | 0 | type/type-alias | type | `RepoAccessMethod` |
| 221 | 0 | declaration | export async function | `checkRepoForRemoteAccess` |

### `utils/background/remote/remoteSession.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | type/type-alias | export type | `BackgroundRemoteSession` |
| 31 | 0 | type/type-alias | export type | `BackgroundRemoteSessionPrecondition` |
| 45 | 0 | declaration | export async function | `checkBackgroundRemoteSessionEligibility` |

### `utils/backgroundHousekeeping.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `extractMemoriesModule` |
| 10 | 0 | constant/internal value | constant | `registerProtocolModule` |
| 26 | 0 | constant/internal value | constant | `RECURRING_CLEANUP_INTERVAL_MS` |
| 29 | 0 | constant/internal value | constant | `DELAY_VERY_SLOW_OPERATIONS_THAT_HAPPEN_EVERY_SESSION` |
| 31 | 0 | declaration | export function | `startBackgroundHousekeeping` |
| 44 | 1 | declaration | async function | `runVerySlowOps` |

### `utils/bash/ast.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | type/type-alias | export type | `Redirect` |
| 31 | 0 | type/type-alias | export type | `SimpleCommand` |
| 42 | 0 | type/type-alias | export type | `ParseForSecurityResult` |
| 54 | 0 | constant/internal value | constant | `STRUCTURAL_TYPES` |
| 65 | 0 | constant/internal value | constant | `SEPARATOR_TYPES` |
| 74 | 0 | constant/internal value | constant | `CMDSUB_PLACEHOLDER` |
| 82 | 0 | constant/internal value | constant | `VAR_PLACEHOLDER` |
| 94 | 0 | declaration | function | `containsAnyPlaceholder` |
| 110 | 0 | constant/internal value | constant | `BARE_VAR_UNSAFE_RE` |
| 113 | 0 | constant/internal value | constant | `STDBUF_SHORT_SEP_RE` |
| 114 | 0 | constant/internal value | constant | `STDBUF_SHORT_FUSED_RE` |
| 115 | 0 | constant/internal value | constant | `STDBUF_LONG_RE` |
| 125 | 0 | constant/internal value | constant | `SAFE_ENV_VARS` |
| 167 | 0 | constant/internal value | constant | `SPECIAL_VAR_NAMES` |
| 186 | 0 | constant/internal value | constant | `DANGEROUS_TYPES` |
| 212 | 0 | constant/internal value | constant | `DANGEROUS_TYPE_IDS` |
| 213 | 0 | declaration | export function | `nodeTypeId` |
| 224 | 0 | constant/internal value | constant | `REDIRECT_OPS` |
| 245 | 0 | constant/internal value | constant | `BRACE_EXPANSION_RE` |
| 254 | 0 | constant/internal value | constant | `CONTROL_CHAR_RE` |
| 262 | 0 | constant/internal value | constant | `UNICODE_WHITESPACE_RE` |
| 279 | 0 | constant/internal value | constant | `BACKSLASH_WHITESPACE_RE` |
| 287 | 0 | constant/internal value | constant | `ZSH_TILDE_BRACKET_RE` |
| 297 | 0 | constant/internal value | constant | `ZSH_EQUALS_EXPANSION_RE` |
| 314 | 0 | constant/internal value | constant | `BRACE_WITH_QUOTE_RE` |
| 331 | 0 | declaration | function | `maskBracesInQuotedContexts` |
| 373 | 0 | constant/internal value | constant | `DOLLAR` |
| 381 | 0 | declaration | export async function | `parseForSecurity` |
| 400 | 0 | declaration | export function | `parseForSecurityFromAst` |
| 462 | 0 | declaration | function | `walkProgram` |
| 482 | 0 | declaration | function | `collectCommands` |
| 962 | 0 | declaration | function | `walkTestExpr` |
| 1017 | 0 | declaration | function | `walkRedirectedStatement` |
| 1071 | 0 | declaration | function | `walkFileRedirect` |
| 1143 | 0 | declaration | function | `walkHeredocRedirect` |
| 1211 | 0 | declaration | function | `walkHerestringRedirect` |
| 1237 | 0 | declaration | function | `walkCommand` |
| 1374 | 0 | declaration | function | `collectCommandSubstitution` |
| 1399 | 0 | declaration | function | `walkArgument` |
| 1508 | 0 | declaration | function | `walkString` |
| 1659 | 0 | constant/internal value | constant | `ARITH_LEAF_RE` |
| 1675 | 0 | declaration | function | `walkArithmetic` |
| 1721 | 0 | declaration | function | `extractSafeCatHeredoc` |
| 1777 | 0 | declaration | function | `walkVariableAssignment` |
| 1937 | 0 | declaration | function | `resolveSimpleExpansion` |
| 2017 | 0 | declaration | function | `applyVarToScope` |
| 2029 | 0 | declaration | function | `stripRawString` |
| 2033 | 0 | declaration | function | `tooComplex` |
| 2060 | 0 | constant/internal value | constant | `ZSH_DANGEROUS_BUILTINS` |
| 2086 | 0 | constant/internal value | constant | `EVAL_LIKE_BUILTINS` |
| 2143 | 0 | constant/internal value | constant | `SUBSCRIPT_EVAL_FLAGS` |
| 2169 | 0 | constant/internal value | constant | `TEST_ARITH_CMP_OPS` |
| 2182 | 0 | constant/internal value | constant | `BARE_SUBSCRIPT_NAME_BUILTINS` |
| 2189 | 0 | constant/internal value | constant | `READ_DATA_FLAGS` |
| 2197 | 0 | constant/internal value | constant | `PROC_ENVIRON_RE` |
| 2204 | 0 | constant/internal value | constant | `NEWLINE_HASH_RE` |
| 2206 | 0 | type/type-alias | export type | `SemanticCheckResult` |
| 2213 | 0 | declaration | export function | `checkSemantics` |

### `utils/bash/bashParser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `TsNode` |
| 20 | 0 | type/type-alias | type | `ParserModule` |
| 21 | 1 | nested feature | object function property | `parse` |
| 29 | 0 | constant/internal value | constant | `PARSE_TIMEOUT_MS` |
| 32 | 0 | constant/internal value | constant | `MAX_NODES` |
| 34 | 0 | constant/internal value | constant | `MODULE` |
| 36 | 0 | constant/internal value | constant | `READY` |
| 39 | 0 | declaration | export function | `ensureParserInitialized` |
| 44 | 0 | declaration | export function | `getParserModule` |
| 50 | 0 | type/type-alias | type | `TokenType` |
| 68 | 0 | type/type-alias | type | `Token` |
| 77 | 0 | constant/internal value | constant | `SPECIAL_VARS` |
| 79 | 0 | constant/internal value | constant | `DECL_KEYWORDS` |
| 87 | 0 | constant/exported value | export constant | `SHELL_KEYWORDS` |
| 110 | 0 | type/type-alias | type | `Lexer` |
| 123 | 0 | type/type-alias | type | `HeredocPending` |
| 134 | 0 | declaration | function | `makeLexer` |
| 146 | 0 | declaration | function | `advance` |
| 162 | 0 | declaration | function | `peek` |
| 166 | 0 | declaration | function | `byteAt` |
| 196 | 0 | declaration | function | `isWordChar` |
| 222 | 0 | declaration | function | `isWordStart` |
| 226 | 0 | declaration | function | `isIdentStart` |
| 230 | 0 | declaration | function | `isIdentChar` |
| 234 | 0 | declaration | function | `isDigit` |
| 238 | 0 | declaration | function | `isHexDigit` |
| 242 | 0 | declaration | function | `isBaseDigit` |
| 252 | 0 | declaration | function | `isHeredocDelimChar` |
| 272 | 0 | declaration | function | `skipBlanks` |
| 302 | 0 | declaration | function | `nextToken` |
| 595 | 0 | type/type-alias | type | `ParseState` |
| 610 | 0 | declaration | function | `parseSource` |
| 633 | 0 | declaration | function | `byteLengthUtf8` |
| 647 | 0 | declaration | function | `checkBudget` |
| 660 | 0 | declaration | function | `mk` |
| 677 | 0 | declaration | function | `sliceBytes` |
| 687 | 2 | function-valued constant | function constant | `m` |
| 695 | 2 | function-valued constant | function constant | `m` |
| 702 | 0 | declaration | function | `leaf` |
| 706 | 0 | declaration | function | `parseProgram` |
| 755 | 0 | type/type-alias | type | `LexSave` |
| 756 | 0 | declaration | function | `saveLex` |
| 759 | 0 | declaration | function | `restoreLex` |
| 769 | 0 | declaration | function | `parseStatements` |
| 879 | 0 | declaration | function | `parseAndOr` |
| 921 | 0 | declaration | function | `skipNewlines` |
| 938 | 0 | declaration | function | `parsePipeline` |
| 995 | 0 | declaration | function | `parseCommand` |
| 1141 | 0 | declaration | function | `parseSimpleCommand` |
| 1406 | 0 | declaration | function | `maybeRedirect` |
| 1431 | 0 | declaration | function | `tryParseAssignment` |
| 1527 | 0 | declaration | function | `parseSubscriptIndexInline` |
| 1562 | 0 | declaration | function | `parseSubscriptIndex` |
| 1588 | 0 | declaration | function | `isRedirectLiteralStart` |
| 1623 | 0 | declaration | function | `tryParseRedirect` |
| 1861 | 0 | declaration | function | `parseProcessSub` |
| 1885 | 0 | declaration | function | `scanHeredocBodies` |
| 1929 | 0 | declaration | function | `parseHeredocBodyContent` |
| 1989 | 0 | declaration | function | `restoreLexToByte` |
| 1995 | 2 | function-valued constant | function constant | `m` |
| 2008 | 0 | declaration | function | `parseWord` |
| 2163 | 0 | declaration | function | `parseBareWord` |
| 2215 | 0 | declaration | function | `tryParseBraceExpr` |
| 2268 | 0 | declaration | function | `tryParseBraceLikeCat` |
| 2339 | 0 | declaration | function | `parseDoubleQuoted` |
| 2347 | 1 | function-valued constant | function constant | `flushContent` |
| 2429 | 0 | declaration | function | `parseDollarLike` |
| 2555 | 0 | declaration | function | `parseExpansionBody` |
| 2807 | 0 | declaration | function | `parseExpansionRest` |
| 2926 | 1 | function-valued constant | function constant | `flushSeg` |
| 3036 | 0 | declaration | function | `parseExpansionRegexSegmented` |
| 3039 | 1 | function-valued constant | function constant | `flushRegex` |
| 3101 | 0 | declaration | function | `parseBacktick` |
| 3152 | 0 | declaration | function | `parseIf` |
| 3189 | 0 | declaration | function | `parseWhile` |
| 3200 | 0 | declaration | function | `parseFor` |
| 3306 | 0 | declaration | function | `parseDoGroup` |
| 3322 | 0 | declaration | function | `parseCase` |
| 3350 | 0 | declaration | function | `parseCaseItem` |
| 3441 | 0 | declaration | function | `parseCasePattern` |
| 3525 | 0 | declaration | function | `parseCasePatternSegmented` |
| 3529 | 1 | function-valued constant | function constant | `flushSeg` |
| 3565 | 0 | declaration | function | `parseFunction` |
| 3598 | 0 | declaration | function | `parseDeclaration` |
| 3650 | 0 | declaration | function | `parseUnset` |
| 3688 | 0 | declaration | function | `consumeKeyword` |
| 3701 | 0 | declaration | function | `parseTestExpr` |
| 3705 | 0 | declaration | function | `parseTestOr` |
| 3733 | 0 | declaration | function | `parseTestAnd` |
| 3757 | 0 | declaration | function | `parseTestUnary` |
| 3791 | 0 | declaration | function | `parseTestNegatablePrimary` |
| 3821 | 0 | declaration | function | `parseTestBinary` |
| 3937 | 0 | declaration | function | `parseTestRegexRhs` |
| 3982 | 0 | declaration | function | `parseTestExtglobRhs` |
| 3988 | 1 | function-valued constant | function constant | `flushSeg` |
| 4063 | 0 | declaration | function | `parseTestPrimary` |
| 4077 | 0 | type/type-alias | type | `ArithMode` |
| 4080 | 0 | constant/internal value | constant | `ARITH_PREC` |
| 4114 | 0 | constant/internal value | constant | `ARITH_RIGHT_ASSOC` |
| 4129 | 0 | declaration | function | `parseArithExpr` |
| 4138 | 0 | declaration | function | `parseArithCommaList` |
| 4157 | 0 | declaration | function | `parseArithTernary` |
| 4191 | 0 | declaration | function | `scanArithOp` |
| 4232 | 0 | declaration | function | `parseArithBinary` |
| 4264 | 0 | declaration | function | `parseArithUnary` |
| 4302 | 0 | declaration | function | `parseArithPostfix` |
| 4321 | 0 | declaration | function | `parseArithPrimary` |
| 4426 | 0 | declaration | function | `isArithStop` |

### `utils/bash/bashPipeCommand.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `ParseEntry` |
| 14 | 0 | declaration | export function | `rearrangePipeCommand` |
| 105 | 1 | declaration | function | `findFirstPipeOperator` |
| 119 | 1 | declaration | function | `buildCommandParts` |
| 219 | 1 | declaration | function | `isEnvironmentVariableAssignment` |
| 227 | 1 | declaration | function | `isCommandSeparator` |
| 234 | 1 | declaration | function | `isOperator` |
| 247 | 1 | declaration | function | `containsControlStructure` |
| 262 | 1 | declaration | function | `quoteWithEvalStdinRedirect` |
| 273 | 1 | declaration | function | `singleQuoteForEval` |
| 283 | 1 | declaration | function | `joinContinuationLines` |

### `utils/bash/commands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `CommandPrefixResult` |
| 5 | 1 | type/type-alias | type | `CommandSubcommandPrefixResult` |
| 20 | 0 | declaration | function | `generatePlaceholders` |
| 40 | 0 | constant/internal value | constant | `ALLOWED_FILE_DESCRIPTORS` |
| 47 | 0 | declaration | function | `isStaticRedirectTarget` |
| 83 | 0 | re-export | type re-export | `CommandPrefixResult` |
| 85 | 0 | declaration | export function | `splitCommandWithOperators` |
| 251 | 0 | declaration | export function | `filterControlOperators` |
| 265 | 0 | declaration | export function | `splitCommand_DEPRECATED` |
| 388 | 0 | declaration | export function | `isHelpCommand` |
| 438 | 0 | constant/internal value | constant | `BASH_POLICY_SPEC` |
| 501 | 0 | constant/internal value | constant | `getCommandPrefix` |
| 506 | 1 | nested feature | object function property | `preCheck` |
| 510 | 0 | constant/exported value | export constant | `getCommandSubcommandPrefix` |
| 518 | 0 | declaration | export function | `clearCommandPrefixCaches` |
| 523 | 0 | constant/internal value | constant | `COMMAND_LIST_SEPARATORS` |
| 531 | 0 | constant/internal value | constant | `ALL_SUPPORTED_CONTROL_OPERATORS` |
| 539 | 0 | declaration | function | `isCommandList` |
| 609 | 0 | declaration | export function | `isUnsafeCompoundCommand_DEPRECATED` |
| 634 | 0 | declaration | export function | `extractOutputRedirections` |
| 792 | 0 | declaration | function | `isOperator` |
| 798 | 0 | declaration | function | `isSimpleTarget` |
| 830 | 0 | declaration | function | `hasDangerousExpansion` |
| 860 | 0 | declaration | function | `handleRedirection` |
| 869 | 1 | function-valued constant | function constant | `isFileDescriptor` |
| 874 | 2 | function-valued constant | function constant | `operator` |
| 1093 | 0 | declaration | function | `handleFileDescriptorRedirection` |
| 1143 | 0 | declaration | function | `detectCommandSubstitution` |
| 1171 | 0 | declaration | function | `needsQuoting` |
| 1190 | 0 | declaration | function | `addToken` |
| 1195 | 0 | declaration | function | `reconstructCommand` |

### `utils/bash/heredoc.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | constant/internal value | constant | `HEREDOC_PLACEHOLDER_PREFIX` |
| 30 | 0 | constant/internal value | constant | `HEREDOC_PLACEHOLDER_SUFFIX` |
| 36 | 0 | declaration | function | `generatePlaceholderSalt` |
| 69 | 0 | constant/internal value | constant | `HEREDOC_START_PATTERN` |
| 73 | 0 | type/type-alias | export type | `HeredocInfo` |
| 88 | 0 | type/type-alias | export type | `HeredocExtractionResult` |
| 113 | 0 | declaration | export function | `extractHeredocs` |
| 147 | 0 | constant/internal value | constant | `firstHeredocPos` |
| 163 | 1 | function-valued constant | function constant | `openArith` |
| 164 | 1 | function-valued constant | function constant | `closeArith` |
| 171 | 0 | constant/internal value | constant | `heredocStartPattern` |
| 173 | 0 | constant/internal value | constant | `heredocMatches` |
| 219 | 0 | constant/internal value | constant | `scanPos` |
| 220 | 0 | constant/internal value | constant | `scanInSingleQuote` |
| 221 | 0 | constant/internal value | constant | `scanInDoubleQuote` |
| 222 | 0 | constant/internal value | constant | `scanInComment` |
| 226 | 0 | constant/internal value | constant | `scanDqEscapeNext` |
| 229 | 0 | constant/internal value | constant | `scanPendingBackslashes` |
| 231 | 0 | function-valued constant | function constant | `advanceScan` |
| 328 | 1 | function-valued constant | function constant | `delimiter` |
| 561 | 0 | constant/internal value | constant | `linesUpToClosing` |
| 562 | 0 | constant/internal value | constant | `contentLength` |
| 563 | 0 | constant/internal value | constant | `contentEndIndex` |
| 585 | 0 | constant/internal value | constant | `overlapsSkipped` |
| 602 | 0 | constant/internal value | constant | `operatorText` |
| 603 | 0 | constant/internal value | constant | `contentText` |
| 604 | 0 | constant/internal value | constant | `fullText` |
| 624 | 0 | constant/internal value | constant | `topLevelHeredocs` |
| 650 | 0 | constant/internal value | constant | `contentStartPositions` |
| 663 | 0 | constant/internal value | constant | `salt` |
| 665 | 0 | constant/internal value | constant | `processedCommand` |
| 693 | 0 | declaration | function | `restoreHeredocsInString` |
| 711 | 0 | declaration | export function | `restoreHeredocs` |
| 731 | 0 | declaration | export function | `containsHeredoc` |

### `utils/bash/ParsedCommand.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `TreeSitterAnalysis` |
| 12 | 0 | type/type-alias | export type | `OutputRedirection` |
| 21 | 0 | type/interface | export interface | `IParsedCommand` |
| 23 | 1 | type member | interface/type method signature | `toString` |
| 24 | 1 | type member | interface/type method signature | `getPipeSegments` |
| 25 | 1 | type member | interface/type method signature | `withoutOutputRedirections` |
| 26 | 1 | type member | interface/type method signature | `getOutputRedirections` |
| 31 | 1 | type member | interface/type method signature | `getTreeSitterAnalysis` |
| 42 | 0 | type/class | export class | `RegexParsedCommand_DEPRECATED` |
| 45 | 1 | nested feature | method/function body | `constructor` |
| 49 | 1 | nested feature | method/function body | `toString` |
| 53 | 1 | nested feature | method/function body | `getPipeSegments` |
| 80 | 1 | nested feature | method/function body | `withoutOutputRedirections` |
| 91 | 1 | nested feature | method/function body | `getOutputRedirections` |
| 96 | 1 | nested feature | method/function body | `getTreeSitterAnalysis` |
| 101 | 0 | type/type-alias | type | `RedirectionNode` |
| 106 | 0 | declaration | function | `visitNodes` |
| 113 | 0 | declaration | function | `extractPipePositions` |
| 131 | 0 | declaration | function | `extractRedirectionNodes` |
| 151 | 0 | type/class | class | `TreeSitterParsedCommand` |
| 177 | 1 | nested feature | method/function body | `toString` |
| 181 | 1 | nested feature | method/function body | `getPipeSegments` |
| 211 | 1 | nested feature | method/function body | `withoutOutputRedirections` |
| 228 | 1 | nested feature | method/function body | `getOutputRedirections` |
| 235 | 1 | nested feature | method/function body | `getTreeSitterAnalysis` |
| 240 | 0 | function-valued constant | async function constant | `getTreeSitterAvailable` |
| 255 | 0 | declaration | export function | `buildParsedCommandFromRoot` |
| 270 | 0 | declaration | async function | `doParse` |
| 305 | 0 | constant/exported value | export constant | `ParsedCommand` |
| 310 | 1 | nested feature | method/function body | `parse` |

### `utils/bash/parser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 1 | type/type-alias | type | `TsNode` |
| 10 | 0 | type/type-alias | export type | `Node` |
| 12 | 0 | type/interface | export interface | `ParsedCommandData` |
| 19 | 0 | constant/internal value | constant | `MAX_COMMAND_LENGTH` |
| 20 | 0 | constant/internal value | constant | `DECLARATION_COMMANDS` |
| 29 | 0 | constant/internal value | constant | `ARGUMENT_TYPES` |
| 30 | 0 | constant/internal value | constant | `SUBSTITUTION_TYPES` |
| 34 | 0 | constant/internal value | constant | `COMMAND_TYPES` |
| 36 | 0 | constant/internal value | constant | `logged` |
| 37 | 0 | declaration | function | `logLoadOnce` |
| 50 | 0 | declaration | export async function | `ensureInitialized` |
| 56 | 0 | declaration | export async function | `parseCommand` |
| 93 | 0 | constant/exported value | export constant | `PARSE_ABORTED` |
| 104 | 0 | declaration | export async function | `parseCommandRaw` |
| 138 | 0 | declaration | function | `findCommandNode` |
| 175 | 0 | declaration | function | `extractEnvVars` |
| 189 | 0 | declaration | export function | `extractCommandArguments` |
| 224 | 0 | declaration | function | `stripQuotes` |

### `utils/bash/prefix.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `NUMERIC` |
| 7 | 0 | constant/internal value | constant | `ENV_VAR` |
| 10 | 0 | constant/internal value | constant | `WRAPPER_COMMANDS` |
| 14 | 0 | constant/internal value | constant | `toArray` |
| 18 | 0 | declaration | function | `isKnownSubcommand` |
| 28 | 0 | declaration | export async function | `getCommandPrefixStatic` |
| 72 | 0 | declaration | async function | `handleWrapper` |
| 135 | 0 | declaration | export async function | `getCompoundCommandPrefixesStatic` |
| 182 | 0 | declaration | function | `longestCommonPrefix` |

### `utils/bash/registry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `CommandSpec` |
| 12 | 0 | type/type-alias | export type | `Argument` |
| 23 | 0 | type/type-alias | export type | `Option` |
| 30 | 0 | declaration | export async function | `loadFigSpec` |
| 44 | 0 | constant/exported value | export constant | `getCommandSpec` |

### `utils/bash/shellCompletion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `ParseEntry` |
| 12 | 0 | constant/internal value | constant | `MAX_SHELL_COMPLETIONS` |
| 13 | 0 | constant/internal value | constant | `SHELL_COMPLETION_TIMEOUT_MS` |
| 14 | 0 | constant/internal value | constant | `COMMAND_OPERATORS` |
| 16 | 0 | type/type-alias | export type | `ShellCompletionType` |
| 18 | 0 | type/type-alias | type | `InputContext` |
| 26 | 0 | declaration | function | `isCommandOperator` |
| 38 | 0 | declaration | function | `getCompletionTypeFromPrefix` |
| 55 | 0 | declaration | function | `findLastStringToken` |
| 66 | 0 | declaration | function | `isNewCommandContext` |
| 80 | 0 | declaration | function | `parseInputContext` |
| 142 | 0 | declaration | function | `getBashCompletionCommand` |
| 163 | 0 | declaration | function | `getZshCompletionCommand` |
| 184 | 0 | declaration | async function | `getCompletionsForShell` |
| 221 | 0 | declaration | export async function | `getShellCompletions` |

### `utils/bash/shellPrefix.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `formatShellPrefixCommand` |

### `utils/bash/shellQuote.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 1 | type/type-alias | type | `ParseEntry` |
| 14 | 0 | re-export | type re-export | `ParseEntry` |
| 16 | 0 | type/type-alias | export type | `ShellParseResult` |
| 20 | 0 | type/type-alias | export type | `ShellQuoteResult` |
| 24 | 0 | declaration | export function | `tryParseShellCommand` |
| 47 | 0 | declaration | export function | `tryQuoteShellArgs` |
| 117 | 0 | declaration | export function | `hasMalformedTokens` |
| 149 | 2 | function-valued constant | function constant | `openBraces` |
| 150 | 3 | function-valued constant | function constant | `closeBraces` |
| 154 | 2 | function-valued constant | function constant | `openParens` |
| 155 | 2 | function-valued constant | function constant | `closeParens` |
| 159 | 2 | function-valued constant | function constant | `openBrackets` |
| 160 | 2 | function-valued constant | function constant | `closeBrackets` |
| 190 | 0 | declaration | export function | `hasShellQuoteSingleQuoteBug` |
| 267 | 0 | declaration | export function | `quote` |

### `utils/bash/shellQuoting.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | function | `containsHeredoc` |
| 27 | 0 | declaration | function | `containsMultilineString` |
| 46 | 0 | declaration | export function | `quoteShellCommand` |
| 81 | 0 | declaration | export function | `hasStdinRedirect` |
| 93 | 0 | declaration | export function | `shouldAddStdinRedirect` |
| 124 | 0 | constant/internal value | constant | `NUL_REDIRECT_REGEX` |
| 126 | 0 | declaration | export function | `rewriteWindowsNullRedirect` |

### `utils/bash/ShellSnapshot.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `LITERAL_BACKSLASH` |
| 24 | 0 | constant/internal value | constant | `SNAPSHOT_CREATION_TIMEOUT` |
| 35 | 0 | declaration | function | `createArgv0ShellFunction` |
| 65 | 0 | declaration | export function | `createRipgrepShellIntegration` |
| 98 | 0 | constant/internal value | constant | `VCS_DIRECTORIES_TO_EXCLUDE` |
| 153 | 0 | declaration | export function | `createFindGrepShellIntegration` |
| 181 | 0 | declaration | function | `getConfigFile` |
| 197 | 0 | declaration | function | `getUserSnapshotContent` |
| 269 | 0 | declaration | async function | `getClaudeCodeSnapshotContent` |
| 345 | 0 | declaration | async function | `getSnapshotScript` |
| 413 | 0 | function-valued constant | export async function constant | `createAndSaveSnapshot` |
| 534 | 6 | nested feature | method/function body | `registerCleanup` |

### `utils/bash/specs/alias.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `alias` |
| 14 | 0 | default export | export default | `default` |

### `utils/bash/specs/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | default export | export default | `default` |

### `utils/bash/specs/nohup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `nohup` |
| 13 | 0 | default export | export default | `default` |

### `utils/bash/specs/pyright.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | default export | export default | `default` |

### `utils/bash/specs/sleep.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `sleep` |
| 13 | 0 | default export | export default | `default` |

### `utils/bash/specs/srun.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `srun` |
| 31 | 0 | default export | export default | `default` |

### `utils/bash/specs/time.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `time` |
| 13 | 0 | default export | export default | `default` |

### `utils/bash/specs/timeout.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `timeout` |
| 20 | 0 | default export | export default | `default` |

### `utils/bash/treeSitterAnalysis.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | type | `TreeSitterNode` |
| 21 | 0 | type/type-alias | export type | `QuoteContext` |
| 30 | 0 | type/type-alias | export type | `CompoundStructure` |
| 45 | 0 | type/type-alias | export type | `DangerousPatterns` |
| 58 | 0 | type/type-alias | export type | `TreeSitterAnalysis` |
| 66 | 0 | type/type-alias | type | `QuoteSpans` |
| 88 | 0 | declaration | function | `collectQuoteSpans` |
| 142 | 0 | declaration | function | `buildPositionSet` |
| 159 | 0 | declaration | function | `dropContainedSpans` |
| 178 | 0 | declaration | function | `removeSpans` |
| 194 | 0 | declaration | function | `replaceSpansKeepQuotes` |
| 224 | 0 | declaration | export function | `extractQuoteContext` |
| 296 | 0 | declaration | export function | `extractCompoundStructure` |
| 308 | 1 | declaration | function | `walkTopLevel` |
| 421 | 0 | declaration | export function | `hasActualOperatorNodes` |
| 424 | 1 | declaration | function | `walk` |
| 448 | 0 | declaration | export function | `extractDangerousPatterns` |
| 456 | 1 | declaration | function | `walk` |
| 496 | 0 | declaration | export function | `analyzeCommand` |

### `utils/betas.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 37 | 0 | constant/internal value | constant | `ALLOWED_SDK_BETAS` |
| 43 | 0 | declaration | function | `partitionBetasByAllowlist` |
| 64 | 0 | declaration | export function | `filterAllowedSdkBetas` |
| 92 | 0 | declaration | export function | `modelSupportsISP` |
| 114 | 0 | declaration | function | `vertexModelSupportsWebSearch` |
| 125 | 0 | declaration | export function | `modelSupportsContextManagement` |
| 142 | 0 | declaration | export function | `modelSupportsStructuredOutputs` |
| 160 | 0 | declaration | export function | `modelSupportsAutoMode` |
| 202 | 0 | declaration | export function | `getToolSearchBetaHeader` |
| 215 | 0 | declaration | export function | `shouldIncludeFirstPartyOnlyBetas` |
| 227 | 0 | declaration | export function | `shouldUseGlobalCacheScope` |
| 234 | 0 | function-valued constant | export function constant | `getAllModelBetas` |
| 371 | 0 | function-valued constant | export function constant | `getModelBetas` |
| 379 | 0 | function-valued constant | export function constant | `getBedrockExtraBodyParamsBetas` |
| 397 | 0 | declaration | export function | `getMergedBetas` |
| 430 | 0 | declaration | export function | `clearBetasCaches` |

### `utils/billing.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `hasConsoleBillingAccess` |
| 47 | 0 | constant/internal value | constant | `mockBillingAccessOverride` |
| 49 | 0 | declaration | export function | `setMockBillingAccessOverride` |
| 53 | 0 | declaration | export function | `hasClaudeAiBillingAccess` |

### `utils/binaryCheck.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/internal value | constant | `binaryCache` |
| 14 | 0 | declaration | export async function | `isBinaryInstalled` |
| 51 | 0 | declaration | export function | `clearBinaryCache` |

### `utils/browser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | function | `validateUrl` |
| 24 | 0 | declaration | export async function | `openPath` |
| 39 | 0 | declaration | export async function | `openBrowser` |

### `utils/bufferedWriter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | type | `WriteFn` |
| 3 | 0 | type/type-alias | export type | `BufferedWriter` |
| 4 | 1 | nested feature | object function property | `write` |
| 5 | 1 | nested feature | object function property | `flush` |
| 6 | 1 | nested feature | object function property | `dispose` |
| 9 | 0 | declaration | export function | `createBufferedWriter` |
| 30 | 1 | declaration | function | `clearTimer` |
| 37 | 1 | declaration | function | `flush` |
| 49 | 1 | declaration | function | `scheduleFlush` |
| 60 | 1 | declaration | function | `flushDeferred` |
| 75 | 2 | nested feature | method/function body | `setImmediate` |
| 83 | 2 | nested feature | method/function body | `write` |
| 96 | 2 | nested feature | method/function body | `dispose` |

### `utils/bundledMode.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `isRunningWithBun` |
| 16 | 0 | declaration | export function | `isInBundledMode` |

### `utils/caCerts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 0 | function-valued constant | export function constant | `getCACertificates` |
| 55 | 2 | function-valued constant | function constant | `getCACerts` |
| 112 | 0 | declaration | export function | `clearCACertsCache` |

### `utils/caCertsConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 34 | 0 | declaration | export function | `applyExtraCACertsFromConfig` |
| 59 | 0 | declaration | function | `getExtraCertsPathFromConfig` |

### `utils/cachePaths.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `paths` |
| 12 | 0 | constant/internal value | constant | `MAX_SANITIZED_LENGTH` |
| 13 | 0 | declaration | function | `sanitizePath` |
| 21 | 0 | declaration | function | `getProjectDir` |
| 25 | 0 | constant/exported value | export constant | `CACHE_PATHS` |
| 26 | 1 | nested feature | object function property | `baseLogs` |
| 27 | 1 | nested feature | object function property | `errors` |
| 29 | 1 | nested feature | object function property | `messages` |
| 31 | 1 | nested feature | object function property | `mcpLogs` |

### `utils/CircularBuffer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/class | export class | `CircularBuffer` |
| 10 | 1 | nested feature | method/function body | `constructor` |
| 18 | 1 | nested feature | method/function body | `add` |
| 29 | 1 | nested feature | method/function body | `addAll` |
| 39 | 1 | nested feature | method/function body | `getRecent` |
| 45 | 3 | function-valued constant | function constant | `index` |
| 55 | 1 | nested feature | method/function body | `toArray` |
| 62 | 3 | function-valued constant | function constant | `index` |
| 72 | 1 | nested feature | method/function body | `clear` |
| 81 | 1 | nested feature | method/function body | `length` |

### `utils/classifierApprovals.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | type | `ClassifierApproval` |
| 15 | 0 | constant/internal value | constant | `CLASSIFIER_APPROVALS` |
| 16 | 0 | constant/internal value | constant | `CLASSIFIER_CHECKING` |
| 17 | 0 | constant/internal value | constant | `classifierChecking` |
| 19 | 0 | declaration | export function | `setClassifierApproval` |
| 32 | 0 | declaration | export function | `getClassifierApproval` |
| 41 | 0 | declaration | export function | `setYoloClassifierApproval` |
| 51 | 0 | declaration | export function | `getYoloClassifierApproval` |
| 62 | 0 | declaration | export function | `setClassifierChecking` |
| 68 | 0 | declaration | export function | `clearClassifierChecking` |
| 74 | 0 | constant/exported value | export constant | `subscribeClassifierChecking` |
| 76 | 0 | declaration | export function | `isClassifierChecking` |
| 80 | 0 | declaration | export function | `deleteClassifierApproval` |
| 84 | 0 | declaration | export function | `clearClassifierApprovals` |

### `utils/classifierApprovalsHook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `useIsClassifierChecking` |

### `utils/claudeCodeHints.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | type/type-alias | export type | `ClaudeCodeHintType` |
| 23 | 0 | type/type-alias | export type | `ClaudeCodeHint` |
| 42 | 0 | constant/internal value | constant | `SUPPORTED_VERSIONS` |
| 45 | 0 | constant/internal value | constant | `SUPPORTED_TYPES` |
| 53 | 0 | constant/internal value | constant | `HINT_TAG_RE` |
| 61 | 0 | constant/internal value | constant | `ATTR_RE` |
| 72 | 0 | declaration | export function | `extractClaudeCodeHints` |
| 122 | 0 | declaration | function | `parseAttrs` |
| 130 | 0 | declaration | function | `firstCommandToken` |
| 149 | 0 | constant/internal value | constant | `pendingHint` |
| 150 | 0 | constant/internal value | constant | `shownThisSession` |
| 151 | 0 | constant/internal value | constant | `pendingHintChanged` |
| 152 | 0 | constant/internal value | constant | `notify` |
| 155 | 0 | declaration | export function | `setPendingHint` |
| 162 | 0 | declaration | export function | `clearPendingHint` |
| 170 | 0 | declaration | export function | `markShownThisSession` |
| 174 | 0 | constant/exported value | export constant | `subscribeToPendingHint` |
| 176 | 0 | declaration | export function | `getPendingHintSnapshot` |
| 180 | 0 | declaration | export function | `hasShownHintThisSession` |
| 185 | 0 | declaration | export function | `_resetClaudeCodeHintStore` |
| 190 | 0 | constant/exported value | export constant | `_test` |

### `utils/claudeDesktop.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `McpServerConfig` |
| 13 | 0 | declaration | export async function | `getClaudeDesktopConfigPath` |
| 98 | 0 | declaration | export async function | `readClaudeDesktopMcpServers` |
| 126 | 2 | function-valued constant | function constant | `mcpServers` |

### `utils/claudeInChrome/chromeNativeHost.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | constant/internal value | constant | `VERSION` |
| 27 | 0 | constant/internal value | constant | `MAX_MESSAGE_SIZE` |
| 29 | 0 | constant/internal value | constant | `LOG_FILE` |
| 34 | 0 | declaration | function | `log` |
| 50 | 0 | declaration | export function | `sendChromeMessage` |
| 59 | 0 | declaration | export async function | `runChromeNativeHost` |
| 84 | 0 | constant/internal value | constant | `messageSchema` |
| 92 | 0 | type/type-alias | type | `ToolRequest` |
| 97 | 0 | type/type-alias | type | `McpClient` |
| 103 | 0 | type/class | class | `ChromeNativeHost` |
| 110 | 1 | nested feature | method/function body | `start` |
| 193 | 1 | nested feature | method/function body | `stop` |
| 237 | 1 | nested feature | method/function body | `isRunning` |
| 241 | 1 | nested feature | method/function body | `getClientCount` |
| 245 | 1 | nested feature | method/function body | `handleMessage` |
| 354 | 1 | nested feature | method/function body | `handleMcpClient` |
| 440 | 0 | type/class | class | `ChromeMessageReader` |
| 445 | 1 | nested feature | method/function body | `constructor` |
| 468 | 1 | nested feature | method/function body | `tryProcessMessage` |
| 501 | 1 | nested feature | method/function body | `read` |

### `utils/claudeInChrome/common.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/exported value | export constant | `CLAUDE_IN_CHROME_MCP_SERVER_NAME` |
| 15 | 0 | re-export | type re-export | `ChromiumBrowser` |
| 20 | 0 | type/type-alias | type | `BrowserConfig` |
| 39 | 0 | constant/exported value | export constant | `CHROMIUM_BROWSERS` |
| 219 | 0 | constant/exported value | export constant | `BROWSER_DETECTION_ORDER` |
| 232 | 0 | declaration | export function | `getAllBrowserDataPaths` |
| 280 | 0 | declaration | export function | `getAllNativeMessagingHostsDirs` |
| 322 | 0 | declaration | export function | `getAllWindowsRegistryKeys` |
| 345 | 0 | declaration | export async function | `detectAvailableBrowser` |
| 411 | 0 | declaration | export function | `isClaudeInChromeMCPServer` |
| 415 | 0 | constant/internal value | constant | `MAX_TRACKED_TABS` |
| 416 | 0 | constant/internal value | constant | `trackedTabIds` |
| 418 | 0 | declaration | export function | `trackClaudeInChromeTabId` |
| 425 | 0 | declaration | export function | `isTrackedClaudeInChromeTabId` |
| 429 | 0 | declaration | export async function | `openInChrome` |
| 474 | 0 | declaration | export function | `getSocketDir` |
| 481 | 0 | declaration | export function | `getSecureSocketPath` |
| 492 | 0 | declaration | export function | `getAllSocketPaths` |
| 529 | 0 | declaration | function | `getSocketName` |
| 534 | 0 | declaration | function | `getUsername` |

### `utils/claudeInChrome/mcpServer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `ClaudeForChromeContext` |
| 4 | 1 | type/type-alias | type | `Logger` |
| 5 | 1 | type/type-alias | type | `PermissionMode` |
| 13 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 24 | 0 | constant/internal value | constant | `EXTENSION_DOWNLOAD_URL` |
| 25 | 0 | constant/internal value | constant | `BUG_REPORT_URL` |
| 30 | 0 | constant/internal value | constant | `SAFE_BRIDGE_STRING_KEYS` |
| 36 | 0 | constant/internal value | constant | `PERMISSION_MODES` |
| 42 | 0 | declaration | function | `isPermissionMode` |
| 51 | 0 | declaration | function | `getChromeBridgeUrl` |
| 74 | 0 | declaration | function | `isLocalBridge` |
| 85 | 0 | declaration | export function | `createChromeContext` |
| 110 | 2 | nested feature | object function property | `onAuthenticationError` |
| 115 | 2 | nested feature | object function property | `onToolCallDisconnected` |
| 118 | 2 | nested feature | object function property | `onExtensionPaired` |
| 136 | 2 | nested feature | object function property | `getPersistedDeviceId` |
| 142 | 4 | nested feature | object function property | `getUserId` |
| 145 | 4 | nested feature | object function property | `getOAuthToken` |
| 218 | 2 | nested feature | object function property | `trackEvent` |
| 248 | 0 | declaration | export async function | `runClaudeInChromeMcpServer` |
| 259 | 1 | function-valued constant | async function constant | `shutdownAndExit` |
| 277 | 0 | type/class | class | `DebugLogger` |
| 278 | 1 | nested feature | method/function body | `silly` |
| 281 | 1 | nested feature | method/function body | `debug` |
| 284 | 1 | nested feature | method/function body | `info` |
| 287 | 1 | nested feature | method/function body | `warn` |
| 290 | 1 | nested feature | method/function body | `error` |

### `utils/claudeInChrome/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `BASE_CHROME_PROMPT` |
| 53 | 0 | constant/exported value | export constant | `CHROME_TOOL_SEARCH_INSTRUCTIONS` |
| 68 | 0 | declaration | export function | `getChromeSystemPrompt` |
| 76 | 0 | constant/exported value | export constant | `CLAUDE_IN_CHROME_SKILL_HINT` |
| 83 | 0 | constant/exported value | export constant | `CLAUDE_IN_CHROME_SKILL_HINT_WITH_WEBBROWSER` |

### `utils/claudeInChrome/setup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 34 | 0 | constant/internal value | constant | `CHROME_EXTENSION_RECONNECT_URL` |
| 36 | 0 | constant/internal value | constant | `NATIVE_HOST_IDENTIFIER` |
| 37 | 0 | constant/internal value | constant | `NATIVE_HOST_MANIFEST_NAME` |
| 39 | 0 | declaration | export function | `shouldEnableClaudeInChrome` |
| 70 | 0 | constant/internal value | constant | `shouldAutoEnable` |
| 72 | 0 | declaration | export function | `shouldAutoEnableClaudeInChrome` |
| 91 | 0 | declaration | export function | `setupClaudeInChrome` |
| 177 | 0 | declaration | function | `getNativeMessagingHostsDirs` |
| 191 | 0 | declaration | export async function | `installChromeNativeHostManifest` |
| 271 | 0 | declaration | function | `registerWindowsNativeHosts` |
| 308 | 0 | declaration | async function | `createWrapperScript` |
| 362 | 0 | declaration | function | `isChromeExtensionInstalled_CACHED_MAY_BE_STALE` |
| 391 | 0 | declaration | export async function | `isChromeExtensionInstalled` |

### `utils/claudeInChrome/setupPortable.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/exported value | export constant | `CHROME_EXTENSION_URL` |
| 9 | 0 | constant/internal value | constant | `PROD_EXTENSION_ID` |
| 11 | 0 | constant/internal value | constant | `DEV_EXTENSION_ID` |
| 12 | 0 | constant/internal value | constant | `ANT_EXTENSION_ID` |
| 14 | 0 | declaration | function | `getExtensionIds` |
| 21 | 0 | type/type-alias | export type | `ChromiumBrowser` |
| 30 | 0 | type/type-alias | export type | `BrowserPath` |
| 35 | 0 | type/type-alias | type | `Logger` |
| 38 | 0 | constant/internal value | constant | `BROWSER_DETECTION_ORDER` |
| 48 | 0 | type/type-alias | type | `BrowserDataConfig` |
| 55 | 0 | constant/internal value | constant | `CHROMIUM_BROWSERS` |
| 97 | 0 | declaration | export function | `getAllBrowserDataPathsPortable` |
| 147 | 0 | declaration | export async function | `detectExtensionInstallationPortable` |
| 218 | 0 | declaration | export async function | `isChromeExtensionInstalledPortable` |
| 230 | 0 | declaration | export function | `isChromeExtensionInstalled` |

### `utils/claudeInChrome/toolRendering.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | re-export | type re-export | `Tool` |
| 15 | 0 | type/type-alias | export type | `ChromeToolName` |
| 16 | 0 | constant/internal value | constant | `CHROME_EXTENSION_FOCUS_TAB_URL_BASE` |
| 17 | 0 | declaration | function | `renderChromeToolUseMessage` |
| 124 | 0 | declaration | function | `renderChromeViewTabLink` |
| 149 | 0 | declaration | export function | `renderChromeToolResultMessage` |
| 221 | 0 | declaration | export function | `getClaudeInChromeMCPToolOverrides` |
| 222 | 1 | nested feature | object function property | `userFacingName` |
| 226 | 1 | nested feature | object function property | `renderToolUseTag` |
| 232 | 2 | nested feature | method/function body | `userFacingName` |
| 244 | 2 | nested feature | method/function body | `renderToolUseTag` |
| 259 | 0 | declaration | function | `isMCPToolResult` |

### `utils/claudemd.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 72 | 1 | type/type-alias | type | `InstructionsLoadReason` |
| 73 | 1 | type/type-alias | type | `InstructionsMemoryType` |
| 82 | 0 | constant/internal value | constant | `teamMemPaths` |
| 87 | 0 | constant/internal value | constant | `hasLoggedInitialLoad` |
| 89 | 0 | constant/internal value | constant | `MEMORY_INSTRUCTION_PROMPT` |
| 92 | 0 | constant/exported value | export constant | `MAX_MEMORY_CHARACTER_COUNT` |
| 96 | 0 | constant/internal value | constant | `TEXT_FILE_EXTENSIONS` |
| 229 | 0 | type/type-alias | export type | `MemoryFileInfo` |
| 245 | 0 | declaration | function | `pathInOriginalCwd` |
| 254 | 0 | declaration | function | `parseFrontmatterPaths` |
| 292 | 2 | declaration | export function | `stripHtmlComments` |
| 303 | 2 | declaration | function | `stripHtmlCommentsFromTokens` |
| 343 | 2 | declaration | function | `parseMemoryFileContent` |
| 402 | 2 | declaration | function | `handleMemoryFileReadError` |
| 424 | 2 | declaration | async function | `safelyReadMemoryFileAsync` |
| 439 | 2 | type/type-alias | type | `MarkdownToken` |
| 451 | 2 | declaration | function | `extractIncludePathsFromTokens` |
| 458 | 3 | declaration | function | `extractPathsFromText` |
| 494 | 3 | declaration | function | `processElements` |
| 547 | 2 | declaration | function | `isClaudeMdExcluded` |
| 581 | 2 | declaration | function | `resolveExcludePatterns` |
| 618 | 3 | declaration | export async function | `processMemoryFile` |
| 697 | 3 | declaration | export async function | `processMdRules` |
| 790 | 3 | function-valued constant | export function constant | `getMemoryFiles` |
| 1077 | 3 | declaration | function | `isInstructionsMemoryType` |
| 1102 | 3 | declaration | function | `consumeNextEagerLoadReason` |
| 1119 | 3 | declaration | export function | `clearMemoryFileCaches` |
| 1124 | 3 | declaration | export function | `resetGetMemoryFilesCache` |
| 1132 | 3 | declaration | export function | `getLargeMemoryFiles` |
| 1142 | 3 | declaration | export function | `filterInjectedMemoryFiles` |
| 1153 | 3 | function-valued constant | export function constant | `getClaudeMds` |
| 1205 | 3 | declaration | export async function | `getManagedAndUserConditionalRules` |
| 1249 | 3 | declaration | export async function | `getMemoryFilesForNestedDirectory` |
| 1329 | 3 | declaration | export async function | `getConditionalRulesForCwdLevelDirectory` |
| 1354 | 3 | declaration | export async function | `processConditionedMdRules` |
| 1399 | 3 | type/type-alias | export type | `ExternalClaudeMdInclude` |
| 1404 | 3 | declaration | export function | `getExternalClaudeMdIncludes` |
| 1416 | 3 | declaration | export function | `hasExternalClaudeMdIncludes` |
| 1420 | 3 | declaration | export async function | `shouldShowClaudeMdExternalIncludesWarning` |
| 1435 | 3 | declaration | export function | `isMemoryFilePath` |
| 1460 | 3 | declaration | export function | `getAllMemoryFilePaths` |

### `utils/cleanup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `DEFAULT_CLEANUP_PERIOD_DAYS` |
| 25 | 0 | declaration | function | `getCutoffDate` |
| 33 | 0 | type/type-alias | export type | `CleanupResult` |
| 38 | 0 | declaration | export function | `addCleanupResults` |
| 48 | 0 | declaration | export function | `convertFileNameToDate` |
| 55 | 0 | declaration | async function | `cleanupOldFilesInDirectory` |
| 93 | 0 | declaration | export async function | `cleanupOldMessageFiles` |
| 134 | 0 | declaration | async function | `unlinkIfOld` |
| 147 | 0 | declaration | async function | `tryRmdir` |
| 155 | 0 | declaration | export async function | `cleanupOldSessionFiles` |
| 266 | 0 | declaration | async function | `cleanupSingleDirectory` |
| 300 | 0 | declaration | export function | `cleanupOldPlanFiles` |
| 305 | 0 | declaration | export async function | `cleanupOldFileHistoryBackups` |
| 350 | 0 | declaration | export async function | `cleanupOldSessionEnvDirs` |
| 396 | 0 | declaration | export async function | `cleanupOldDebugLogs` |
| 431 | 0 | constant/internal value | constant | `ONE_DAY_MS` |
| 438 | 0 | declaration | export async function | `cleanupNpmCacheForAnthropicPackages` |
| 543 | 0 | declaration | export async function | `cleanupOldVersionsThrottled` |
| 575 | 0 | declaration | export async function | `cleanupOldMessageFilesInBackground` |

### `utils/cleanupRegistry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `cleanupFunctions` |
| 14 | 0 | declaration | export function | `registerCleanup` |
| 23 | 0 | declaration | export async function | `runCleanupFunctions` |

### `utils/cliArgs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `eagerParseCliFlag` |
| 49 | 0 | declaration | export function | `extractArgsAfterDoubleDash` |

### `utils/cliHighlight.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `CliHighlight` |
| 23 | 0 | declaration | async function | `loadCliHighlight` |
| 38 | 0 | declaration | export function | `getCliHighlightPromise` |
| 49 | 0 | declaration | export async function | `getLanguageName` |

### `utils/codeIndexing.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `CodeIndexingTool` |
| 47 | 0 | constant/internal value | constant | `CLI_COMMAND_MAPPING` |
| 126 | 0 | declaration | export function | `detectCodeIndexingFromCommand` |
| 159 | 0 | declaration | export function | `detectCodeIndexingFromMcpTool` |
| 196 | 0 | declaration | export function | `detectCodeIndexingFromMcpServerName` |

### `utils/collapseBackgroundBashNotifications.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | declaration | function | `isCompletedBackgroundBash` |
| 41 | 0 | declaration | export function | `collapseBackgroundBashNotifications` |

### `utils/collapseHookSummaries.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | function | `isLabeledHookSummary` |
| 21 | 0 | declaration | export function | `collapseHookSummaries` |

### `utils/collapseReadSearch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 1 | type/type-alias | type | `BranchAction` |
| 12 | 1 | type/type-alias | type | `CommitKind` |
| 14 | 1 | type/type-alias | type | `PrAction` |
| 34 | 0 | constant/internal value | constant | `teamMemOps` |
| 37 | 0 | constant/internal value | constant | `SNIP_TOOL_NAME` |
| 47 | 0 | type/type-alias | export type | `SearchOrReadResult` |
| 71 | 0 | declaration | function | `getFilePathFromToolInput` |
| 81 | 0 | declaration | function | `isMemorySearch` |
| 109 | 0 | declaration | function | `isMemoryWriteOrEdit` |
| 118 | 0 | constant/internal value | constant | `MAX_HINT_CHARS` |
| 125 | 0 | declaration | function | `commandAsHint` |
| 143 | 0 | declaration | export function | `getToolSearchOrReadInfo` |
| 244 | 0 | declaration | export function | `getSearchOrReadFromContent` |
| 278 | 0 | declaration | function | `isToolSearchOrRead` |
| 290 | 0 | declaration | function | `getCollapsibleToolInfo` |
| 331 | 0 | declaration | function | `isTextBreaker` |
| 345 | 0 | declaration | function | `isNonCollapsibleToolUse` |
| 370 | 0 | declaration | function | `isPreToolHookSummary` |
| 384 | 0 | declaration | function | `shouldSkipMessage` |
| 406 | 0 | declaration | function | `isCollapsibleToolUse` |
| 431 | 0 | declaration | function | `isCollapsibleToolResult` |
| 452 | 0 | declaration | function | `getToolUseIdsFromMessage` |
| 473 | 0 | declaration | export function | `getToolUseIdsFromCollapsedGroup` |
| 486 | 0 | declaration | export function | `hasAnyToolInProgress` |
| 500 | 0 | declaration | export function | `getDisplayMessageFromCollapsed` |
| 513 | 0 | declaration | function | `countToolUses` |
| 524 | 0 | declaration | function | `getFilePathsFromReadMessage` |
| 555 | 0 | declaration | function | `scanBashResultForGitOps` |
| 565 | 1 | function-valued constant | function constant | `combined` |
| 581 | 0 | type/type-alias | type | `GroupAccumulator` |
| 625 | 0 | declaration | function | `createEmptyGroup` |
| 661 | 0 | declaration | function | `createCollapsedGroup` |
| 762 | 0 | declaration | export function | `collapseReadSearchGroups` |
| 770 | 1 | declaration | function | `flushGroup` |
| 961 | 0 | declaration | export function | `getSearchReadSummaryText` |
| 1074 | 0 | declaration | export function | `summarizeRecentActivities` |

### `utils/collapseTeammateShutdowns.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | declaration | function | `isTeammateShutdownAttachment` |
| 18 | 0 | declaration | export function | `collapseTeammateShutdowns` |

### `utils/combinedAbortSignal.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `createCombinedAbortSignal` |
| 28 | 1 | function-valued constant | function constant | `abortCombined` |
| 40 | 1 | function-valued constant | function constant | `cleanup` |

### `utils/commandLifecycle.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | type | `CommandLifecycleState` |
| 3 | 0 | type/type-alias | type | `CommandLifecycleListener` |
| 8 | 0 | constant/internal value | constant | `listener` |
| 10 | 0 | declaration | export function | `setCommandLifecycleListener` |
| 16 | 0 | declaration | export function | `notifyCommandLifecycle` |

### `utils/commitAttribution.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | constant/internal value | constant | `INTERNAL_MODEL_REPOS` |
| 83 | 0 | declaration | export function | `getAttributionRepoRoot` |
| 92 | 0 | constant/internal value | constant | `repoClassCache` |
| 98 | 0 | declaration | export function | `getRepoClassCached` |
| 106 | 0 | declaration | export function | `isInternalModelRepoCached` |
| 114 | 0 | constant/exported value | export constant | `isInternalModelRepo` |
| 135 | 0 | declaration | export function | `sanitizeSurfaceKey` |
| 154 | 0 | declaration | export function | `sanitizeModelName` |
| 173 | 0 | type/type-alias | export type | `AttributionState` |
| 197 | 0 | type/type-alias | export type | `AttributionSummary` |
| 207 | 0 | type/type-alias | export type | `FileAttribution` |
| 217 | 0 | type/type-alias | export type | `AttributionData` |
| 229 | 0 | declaration | export function | `getClientSurface` |
| 237 | 0 | declaration | export function | `buildSurfaceKey` |
| 244 | 0 | declaration | export function | `computeContentHash` |
| 252 | 0 | declaration | export function | `normalizeFilePath` |
| 296 | 0 | declaration | export function | `expandFilePath` |
| 306 | 0 | declaration | export function | `createEmptyAttributionState` |
| 325 | 0 | declaration | function | `computeFileModificationState` |
| 387 | 0 | declaration | export async function | `getFileMtime` |
| 402 | 0 | declaration | export function | `trackFileModification` |
| 439 | 0 | declaration | export function | `trackFileCreation` |
| 453 | 0 | declaration | export function | `trackFileDeletion` |
| 489 | 0 | declaration | export function | `trackBulkFileChanges` |
| 548 | 0 | declaration | export async function | `calculateCommitAttribution` |
| 751 | 0 | declaration | export async function | `getGitDiffSize` |
| 793 | 0 | declaration | export async function | `isFileDeleted` |
| 817 | 0 | declaration | export async function | `getStagedFiles` |
| 843 | 0 | declaration | export async function | `isGitTransientState` |
| 872 | 0 | declaration | export function | `stateToSnapshotMessage` |
| 899 | 0 | declaration | export function | `restoreAttributionStateFromSnapshots` |
| 934 | 0 | declaration | export function | `attributionRestoreStateFromLog` |
| 950 | 0 | declaration | export function | `incrementPromptCount` |

### `utils/completionCache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/internal value | constant | `EOL` |
| 16 | 0 | type/type-alias | type | `ShellInfo` |
| 24 | 0 | declaration | function | `detectShell` |
| 63 | 0 | declaration | function | `formatPathLink` |
| 75 | 0 | declaration | export async function | `setupShellCompletion` |
| 140 | 0 | declaration | export async function | `regenerateCompletionCache` |

### `utils/computerUse/appNames.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/type-alias | type | `InstalledAppLike` |
| 33 | 0 | constant/internal value | constant | `PATH_ALLOWLIST` |
| 44 | 0 | constant/internal value | constant | `NAME_PATTERN_BLOCKLIST` |
| 59 | 0 | constant/internal value | constant | `ALWAYS_KEEP_BUNDLE_IDS` |
| 108 | 0 | constant/internal value | constant | `APP_NAME_ALLOWED` |
| 109 | 0 | constant/internal value | constant | `APP_NAME_MAX_LEN` |
| 110 | 0 | constant/internal value | constant | `APP_NAME_MAX_COUNT` |
| 112 | 0 | declaration | function | `isUserFacingPath` |
| 123 | 0 | declaration | function | `isNoisyName` |
| 132 | 0 | declaration | function | `sanitizeCore` |
| 150 | 0 | declaration | function | `sanitizeAppNames` |
| 159 | 0 | declaration | function | `sanitizeTrustedNames` |
| 168 | 0 | declaration | export function | `filterAppsForDescription` |

### `utils/computerUse/cleanup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `UNHIDE_TIMEOUT_MS` |
| 30 | 0 | declaration | export async function | `cleanupComputerUseAfterTurn` |

### `utils/computerUse/common.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `COMPUTER_USE_MCP_SERVER_NAME` |
| 13 | 0 | constant/exported value | export constant | `CLI_HOST_BUNDLE_ID` |
| 21 | 0 | constant/internal value | constant | `TERMINAL_BUNDLE_ID_FALLBACK` |
| 43 | 0 | declaration | export function | `getTerminalBundleId` |
| 54 | 0 | constant/exported value | export constant | `CLI_CU_CAPABILITIES` |
| 59 | 0 | declaration | export function | `isComputerUseMCPServer` |

### `utils/computerUse/computerUseLock.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `LOCK_FILENAME` |
| 14 | 0 | constant/internal value | constant | `unregisterCleanup` |
| 16 | 0 | type/type-alias | type | `ComputerUseLock` |
| 22 | 0 | type/type-alias | export type | `AcquireResult` |
| 26 | 0 | type/type-alias | export type | `CheckResult` |
| 31 | 0 | constant/internal value | constant | `FRESH` |
| 32 | 0 | constant/internal value | constant | `REENTRANT` |
| 34 | 0 | declaration | function | `isComputerUseLock` |
| 44 | 0 | declaration | function | `getLockPath` |
| 48 | 0 | declaration | async function | `readLock` |
| 65 | 0 | declaration | function | `isProcessRunning` |
| 79 | 0 | declaration | async function | `tryCreateExclusive` |
| 94 | 0 | declaration | function | `registerLockCleanup` |
| 110 | 0 | declaration | export async function | `checkComputerUseLock` |
| 130 | 0 | declaration | export function | `isLockHeldLocally` |
| 148 | 0 | declaration | export async function | `tryAcquireComputerUseLock` |
| 202 | 0 | declaration | export async function | `releaseComputerUseLock` |

### `utils/computerUse/drainRunLoop.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `pending` |
| 20 | 0 | declaration | function | `drainTick` |
| 24 | 0 | declaration | function | `retain` |
| 32 | 0 | declaration | function | `release` |
| 42 | 0 | constant/internal value | constant | `TIMEOUT_MS` |
| 44 | 0 | declaration | function | `timeoutReject` |
| 54 | 0 | constant/exported value | export constant | `retainPump` |
| 55 | 0 | constant/exported value | export constant | `releasePump` |
| 61 | 0 | declaration | export async function | `drainRunLoop` |

### `utils/computerUse/escHotkey.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `registered` |
| 25 | 0 | declaration | export function | `registerEscHotkey` |
| 40 | 0 | declaration | export function | `unregisterEscHotkey` |
| 51 | 0 | declaration | export function | `notifyExpectedEscape` |

### `utils/computerUse/executor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 57 | 0 | constant/internal value | constant | `SCREENSHOT_JPEG_QUALITY` |
| 60 | 0 | declaration | function | `computeTargetDims` |
| 70 | 0 | declaration | async function | `readClipboardViaPbpaste` |
| 80 | 0 | declaration | async function | `writeClipboardViaPbcopy` |
| 90 | 0 | type/type-alias | type | `Input` |
| 97 | 0 | declaration | function | `isBareEscape` |
| 111 | 0 | constant/internal value | constant | `MOVE_SETTLE_MS` |
| 113 | 0 | declaration | async function | `moveAndSettle` |
| 131 | 0 | declaration | async function | `releasePressed` |
| 150 | 0 | declaration | async function | `withModifiers` |
| 180 | 0 | declaration | async function | `typeViaClipboard` |
| 217 | 0 | declaration | async function | `animatedMove` |
| 259 | 0 | declaration | export function | `createCliExecutor` |
| 260 | 1 | nested feature | object function property | `getMouseAnimationEnabled` |
| 261 | 1 | nested feature | object function property | `getHideBeforeActionEnabled` |
| 283 | 1 | function-valued constant | function constant | `withoutTerminal` |
| 354 | 2 | nested feature | method/function body | `getDisplaySize` |
| 358 | 2 | nested feature | method/function body | `listDisplays` |
| 455 | 2 | nested feature | method/function body | `key` |
| 475 | 2 | nested feature | method/function body | `holdKey` |
| 527 | 2 | nested feature | method/function body | `moveMouse` |
| 558 | 2 | nested feature | method/function body | `mouseDown` |
| 562 | 2 | nested feature | method/function body | `mouseUp` |
| 566 | 2 | nested feature | method/function body | `getCursorPosition` |
| 600 | 2 | nested feature | method/function body | `scroll` |
| 613 | 2 | nested feature | method/function body | `getFrontmostApp` |
| 626 | 2 | nested feature | method/function body | `listInstalledApps` |
| 633 | 2 | nested feature | method/function body | `getAppIcon` |
| 637 | 2 | nested feature | method/function body | `listRunningApps` |
| 641 | 2 | nested feature | method/function body | `openApp` |
| 652 | 0 | declaration | export async function | `unhideComputerUseApps` |

### `utils/computerUse/gates.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `ChicagoConfig` |
| 12 | 0 | constant/internal value | constant | `DEFAULTS` |
| 26 | 0 | declaration | function | `readConfig` |
| 39 | 0 | declaration | function | `hasRequiredSubscription` |
| 45 | 0 | declaration | export function | `getChicagoEnabled` |
| 60 | 0 | declaration | export function | `getChicagoSubGates` |
| 69 | 0 | declaration | export function | `getChicagoCoordinateMode` |

### `utils/computerUse/hostAdapter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/class | class | `DebugLogger` |
| 13 | 1 | nested feature | method/function body | `silly` |
| 16 | 1 | nested feature | method/function body | `debug` |
| 19 | 1 | nested feature | method/function body | `info` |
| 22 | 1 | nested feature | method/function body | `warn` |
| 25 | 1 | nested feature | method/function body | `error` |
| 38 | 0 | declaration | export function | `getComputerUseHostAdapter` |
| 44 | 3 | nested feature | object function property | `getMouseAnimationEnabled` |
| 45 | 3 | nested feature | object function property | `getHideBeforeActionEnabled` |
| 47 | 2 | nested feature | object function property | `ensureOsPermissions` |
| 55 | 2 | nested feature | object function property | `isDisabled` |
| 58 | 2 | nested feature | object function property | `getAutoUnhideEnabled` |
| 66 | 2 | nested feature | object function property | `cropRawPatch` |

### `utils/computerUse/inputLoader.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | declaration | export function | `requireComputerUseInput` |

### `utils/computerUse/mcpServer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `APP_ENUM_TIMEOUT_MS` |
| 25 | 0 | declaration | async function | `tryGetInstalledAppNames` |
| 60 | 0 | declaration | export async function | `createComputerUseMcpServerForCli` |
| 85 | 0 | declaration | export async function | `runComputerUseMcpServer` |
| 93 | 1 | function-valued constant | async function constant | `shutdownAndExit` |

### `utils/computerUse/setup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export function | `setupComputerUseMCP` |

### `utils/computerUse/swiftLoader.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `requireComputerUseSwift` |
| 23 | 0 | re-export | type re-export | `ComputerUseAPI` |

### `utils/computerUse/toolRendering.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | type | `CuToolInput` |
| 18 | 0 | declaration | function | `fmtCoord` |
| 21 | 0 | constant/internal value | constant | `RESULT_SUMMARY` |
| 43 | 0 | declaration | export function | `getComputerUseMCPRenderingOverrides` |
| 44 | 1 | nested feature | object function property | `userFacingName` |
| 53 | 2 | nested feature | method/function body | `userFacingName` |
| 59 | 2 | nested feature | method/function body | `renderToolUseMessage` |

### `utils/computerUse/wrapper.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | type/type-alias | type | `CallOverride` |
| 31 | 0 | type/type-alias | type | `Binding` |
| 33 | 1 | nested feature | object function property | `dispatch` |
| 51 | 0 | declaration | function | `tuc` |
| 56 | 0 | declaration | function | `formatLockHeld` |
| 59 | 0 | declaration | export function | `buildSessionContext` |
| 62 | 2 | nested feature | object function property | `getAllowedApps` |
| 63 | 2 | nested feature | object function property | `getGrantFlags` |
| 65 | 2 | nested feature | object function property | `getUserDeniedBundleIds` |
| 66 | 2 | nested feature | object function property | `getSelectedDisplayId` |
| 67 | 2 | nested feature | object function property | `getDisplayPinnedByModel` |
| 68 | 2 | nested feature | object function property | `getDisplayResolvedForApps` |
| 84 | 2 | nested feature | object function property | `onPermissionRequest` |
| 86 | 2 | nested feature | object function property | `onAllowedAppsChanged` |
| 101 | 2 | nested feature | object function property | `onAppsHidden` |
| 120 | 2 | nested feature | object function property | `onResolvedDisplayUpdated` |
| 137 | 2 | nested feature | object function property | `onDisplayPinned` |
| 154 | 2 | nested feature | object function property | `onDisplayResolvedForApps` |
| 165 | 2 | nested feature | object function property | `onScreenshotCaptured` |
| 181 | 2 | nested feature | object function property | `checkCuLock` |
| 207 | 2 | nested feature | object function property | `acquireCuLock` |
| 230 | 0 | declaration | function | `getOrBind` |
| 245 | 0 | type/type-alias | type | `ComputerUseMCPToolOverrides` |
| 248 | 0 | declaration | export function | `getComputerUseMCPToolOverrides` |
| 249 | 1 | function-valued constant | async function constant | `call` |
| 296 | 0 | declaration | async function | `runPermissionDialog` |
| 316 | 3 | function-valued constant | function constant | `onAbort` |
| 324 | 5 | nested feature | object function property | `onDone` |

### `utils/concurrentSessions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | export type | `SessionKind` |
| 19 | 0 | type/type-alias | export type | `SessionStatus` |
| 21 | 0 | declaration | function | `getSessionsDir` |
| 31 | 0 | declaration | function | `envSessionKind` |
| 44 | 0 | declaration | export function | `isBgSession` |
| 59 | 0 | declaration | export async function | `registerSession` |
| 66 | 1 | nested feature | method/function body | `registerCleanup` |
| 116 | 0 | declaration | async function | `updatePidFile` |
| 131 | 0 | declaration | export async function | `updateSessionName` |
| 144 | 0 | declaration | export async function | `updateSessionBridgeId` |
| 155 | 0 | declaration | export async function | `updateSessionActivity` |
| 168 | 0 | declaration | export async function | `countConcurrentSessions` |

### `utils/config.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | constant/internal value | constant | `teamMemPaths` |
| 39 | 0 | constant/internal value | constant | `ccrAutoConnect` |
| 51 | 0 | constant/internal value | constant | `insideGetConfig` |
| 54 | 0 | type/type-alias | export type | `PastedContent` |
| 64 | 0 | type/interface | export interface | `SerializedStructuredHistoryEntry` |
| 69 | 0 | type/interface | export interface | `HistoryEntry` |
| 74 | 0 | type/type-alias | export type | `ReleaseChannel` |
| 76 | 0 | type/type-alias | export type | `ProjectConfig` |
| 138 | 0 | constant/internal value | constant | `DEFAULT_PROJECT_CONFIG` |
| 150 | 0 | type/type-alias | export type | `InstallMethod` |
| 159 | 0 | type/type-alias | export type | `NotificationChannel` |
| 161 | 0 | type/type-alias | export type | `AccountInfo` |
| 177 | 0 | type/type-alias | export type | `EditorMode` |
| 179 | 0 | type/type-alias | export type | `DiffTool` |
| 181 | 0 | type/type-alias | export type | `OutputStyle` |
| 183 | 0 | type/type-alias | export type | `GlobalConfig` |
| 585 | 0 | declaration | function | `createDefaultGlobalConfig` |
| 625 | 0 | constant/exported value | export constant | `DEFAULT_GLOBAL_CONFIG` |
| 627 | 0 | constant/exported value | export constant | `GLOBAL_CONFIG_KEYS` |
| 668 | 0 | type/type-alias | export type | `GlobalConfigKey` |
| 670 | 0 | declaration | export function | `isGlobalConfigKey` |
| 674 | 0 | constant/exported value | export constant | `PROJECT_CONFIG_KEYS` |
| 680 | 0 | type/type-alias | export type | `ProjectConfigKey` |
| 691 | 0 | constant/internal value | constant | `_trustAccepted` |
| 693 | 0 | declaration | export function | `resetTrustDialogAcceptedCacheForTesting` |
| 697 | 0 | declaration | export function | `checkHasTrustDialogAccepted` |
| 705 | 0 | declaration | function | `computeTrustDialogAccepted` |
| 752 | 0 | declaration | export function | `isPathTrusted` |
| 764 | 0 | constant/internal value | constant | `TEST_GLOBAL_CONFIG_FOR_TESTING` |
| 768 | 0 | constant/internal value | constant | `TEST_PROJECT_CONFIG_FOR_TESTING` |
| 772 | 0 | declaration | export function | `isProjectConfigKey` |
| 783 | 0 | declaration | function | `wouldLoseAuthState` |
| 797 | 0 | declaration | export function | `saveGlobalConfig` |
| 869 | 0 | constant/internal value | constant | `globalConfigCache` |
| 875 | 0 | constant/internal value | constant | `lastReadFileStats` |
| 876 | 0 | constant/internal value | constant | `configCacheHits` |
| 877 | 0 | constant/internal value | constant | `configCacheMisses` |
| 881 | 0 | constant/internal value | constant | `globalConfigWriteCount` |
| 883 | 0 | declaration | export function | `getGlobalConfigWriteCount` |
| 887 | 0 | constant/exported value | export constant | `CONFIG_WRITE_DISPLAY_THRESHOLD` |
| 889 | 0 | declaration | function | `reportConfigCacheStats` |
| 912 | 0 | declaration | function | `migrateConfigFields` |
| 966 | 0 | declaration | function | `removeProjectHistory` |
| 992 | 0 | constant/internal value | constant | `CONFIG_FRESHNESS_POLL_MS` |
| 993 | 0 | constant/internal value | constant | `freshnessWatcherStarted` |
| 997 | 0 | declaration | function | `startGlobalConfigFreshnessWatcher` |
| 1030 | 1 | nested feature | method/function body | `registerCleanup` |
| 1039 | 0 | declaration | function | `writeThroughGlobalConfigCache` |
| 1044 | 0 | declaration | export function | `getGlobalConfig` |
| 1094 | 0 | declaration | export function | `getRemoteControlAtStartup` |
| 1103 | 0 | declaration | export function | `getCustomApiKeyStatus` |
| 1116 | 0 | declaration | function | `saveConfig` |
| 1153 | 0 | declaration | function | `saveConfigWithLock` |
| 1171 | 3 | nested feature | object function property | `onCompromised` |
| 1332 | 0 | constant/internal value | constant | `configReadingAllowed` |
| 1334 | 0 | declaration | export function | `enableConfigs` |
| 1362 | 0 | declaration | function | `getConfigBackupDir` |
| 1372 | 0 | declaration | function | `findMostRecentBackup` |
| 1421 | 0 | declaration | function | `getConfig` |
| 1588 | 0 | function-valued constant | export function constant | `getProjectPathForConfig` |
| 1602 | 0 | declaration | export function | `getCurrentProjectConfig` |
| 1625 | 0 | declaration | export function | `saveCurrentProjectConfig` |
| 1700 | 0 | declaration | export function | `isAutoUpdaterDisabled` |
| 1710 | 0 | declaration | export function | `shouldSkipPluginAutoupdate` |
| 1717 | 0 | type/type-alias | export type | `AutoUpdaterDisabledReason` |
| 1722 | 0 | declaration | export function | `formatAutoUpdaterDisabledReason` |
| 1735 | 0 | declaration | export function | `getAutoUpdaterDisabledReason` |
| 1757 | 0 | declaration | export function | `getOrCreateUserID` |
| 1768 | 0 | declaration | export function | `recordFirstStartTime` |
| 1779 | 0 | declaration | export function | `getMemoryPath` |
| 1801 | 0 | declaration | export function | `getManagedClaudeRulesDir` |
| 1805 | 0 | declaration | export function | `getUserClaudeRulesDir` |
| 1810 | 0 | constant/exported value | export constant | `_getConfigForTesting` |
| 1811 | 0 | constant/exported value | export constant | `_wouldLoseAuthStateForTesting` |
| 1812 | 0 | declaration | export function | `_setGlobalConfigCacheForTesting` |

### `utils/configConstants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `NOTIFICATION_CHANNELS` |
| 15 | 0 | constant/exported value | export constant | `EDITOR_MODES` |
| 21 | 0 | constant/exported value | export constant | `TEAMMATE_MODES` |

### `utils/contentArray.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | declaration | export function | `insertBlockAfterToolResults` |

### `utils/context.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/exported value | export constant | `MODEL_CONTEXT_WINDOW_DEFAULT` |
| 12 | 0 | constant/exported value | export constant | `COMPACT_MAX_OUTPUT_TOKENS` |
| 15 | 0 | constant/internal value | constant | `MAX_OUTPUT_TOKENS_DEFAULT` |
| 16 | 0 | constant/internal value | constant | `MAX_OUTPUT_TOKENS_UPPER_LIMIT` |
| 24 | 0 | constant/exported value | export constant | `CAPPED_DEFAULT_MAX_TOKENS` |
| 25 | 0 | constant/exported value | export constant | `ESCALATED_MAX_TOKENS` |
| 31 | 0 | declaration | export function | `is1mContextDisabled` |
| 35 | 0 | declaration | export function | `has1mContext` |
| 43 | 0 | declaration | export function | `modelSupports1M` |
| 51 | 0 | declaration | export function | `getContextWindowForModel` |
| 100 | 0 | declaration | export function | `getSonnet1mExpTreatmentEnabled` |
| 118 | 0 | declaration | export function | `calculateContextPercentages` |
| 149 | 0 | declaration | export function | `getModelMaxOutputTokens` |
| 219 | 0 | declaration | export function | `getMaxThinkingTokensForModel` |

### `utils/contextAnalysis.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | type | `TokenStats` |
| 27 | 0 | declaration | export function | `analyzeContext` |
| 99 | 0 | declaration | function | `processBlock` |
| 191 | 0 | declaration | function | `increment` |
| 195 | 0 | declaration | export function | `tokenStatsToStatsigMetrics` |

### `utils/contextSuggestions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `SuggestionSeverity` |
| 13 | 0 | type/type-alias | export type | `ContextSuggestion` |
| 22 | 0 | constant/internal value | constant | `LARGE_TOOL_RESULT_PERCENT` |
| 23 | 0 | constant/internal value | constant | `LARGE_TOOL_RESULT_TOKENS` |
| 24 | 0 | constant/internal value | constant | `READ_BLOAT_PERCENT` |
| 25 | 0 | constant/internal value | constant | `NEAR_CAPACITY_PERCENT` |
| 26 | 0 | constant/internal value | constant | `MEMORY_HIGH_PERCENT` |
| 27 | 0 | constant/internal value | constant | `MEMORY_HIGH_TOKENS` |
| 31 | 0 | declaration | export function | `generateContextSuggestions` |
| 55 | 0 | declaration | function | `checkNearCapacity` |
| 70 | 0 | declaration | function | `checkLargeToolResults` |
| 78 | 2 | function-valued constant | function constant | `percent` |
| 98 | 0 | declaration | function | `getLargeToolSuggestion` |
| 151 | 0 | declaration | function | `checkReadResultBloat` |
| 162 | 1 | function-valued constant | function constant | `totalReadPercent` |
| 163 | 1 | function-valued constant | function constant | `readPercent` |
| 187 | 0 | declaration | function | `checkMemoryBloat` |
| 195 | 1 | function-valued constant | function constant | `memoryPercent` |
| 219 | 0 | declaration | function | `checkAutoCompactDisabled` |

### `utils/controlMessageCompat.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `normalizeControlMessageKeys` |

### `utils/conversationRecovery.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 1 | type/type-alias | type | `FileHistorySnapshot` |
| 55 | 0 | constant/internal value | constant | `BRIEF_TOOL_NAME` |
| 61 | 0 | constant/internal value | constant | `LEGACY_BRIEF_TOOL_NAME` |
| 67 | 0 | constant/internal value | constant | `SEND_USER_FILE_TOOL_NAME` |
| 77 | 0 | declaration | function | `migrateLegacyAttachmentTypes` |
| 134 | 0 | type/type-alias | export type | `TeleportRemoteResponse` |
| 139 | 0 | type/type-alias | export type | `TurnInterruptionState` |
| 143 | 0 | type/type-alias | export type | `DeserializeResult` |
| 154 | 0 | declaration | export function | `deserializeMessages` |
| 164 | 0 | declaration | export function | `deserializeMessagesWithInterruptDetection` |
| 258 | 0 | type/type-alias | type | `InternalInterruptionState` |
| 272 | 0 | declaration | function | `detectTurnInterruption` |
| 348 | 0 | declaration | function | `isTerminalToolResult` |
| 382 | 0 | declaration | export function | `restoreSkillStateFromMessages` |
| 416 | 0 | declaration | export async function | `loadMessagesFromJsonlPath` |
| 456 | 0 | declaration | export async function | `loadConversationForResume` |

### `utils/cron.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `CronFields` |
| 18 | 0 | type/type-alias | type | `FieldRange` |
| 20 | 0 | constant/internal value | constant | `FIELD_RANGES` |
| 31 | 0 | declaration | function | `expandField` |
| 83 | 0 | declaration | export function | `parseCronExpression` |
| 119 | 0 | declaration | export function | `computeNextCronRun` |
| 190 | 0 | constant/internal value | constant | `DAY_NAMES` |
| 200 | 0 | declaration | function | `formatLocalTime` |
| 207 | 0 | declaration | function | `formatUtcTimeAsLocal` |
| 218 | 0 | declaration | export function | `cronToHuman` |
| 292 | 3 | function-valued constant | function constant | `daysToAdd` |

### `utils/cronJitterConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `CronJitterConfig` |
| 24 | 0 | constant/internal value | constant | `JITTER_CONFIG_REFRESH_MS` |
| 35 | 0 | constant/internal value | constant | `HALF_HOUR_MS` |
| 36 | 0 | constant/internal value | constant | `THIRTY_DAYS_MS` |
| 37 | 0 | constant/internal value | constant | `cronJitterConfigSchema` |
| 67 | 0 | declaration | export function | `getCronJitterConfig` |

### `utils/cronScheduler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 22 | 1 | type/type-alias | type | `CronJitterConfig` |
| 23 | 1 | type/type-alias | type | `CronTask` |
| 40 | 0 | constant/internal value | constant | `CHECK_INTERVAL_MS` |
| 41 | 0 | constant/internal value | constant | `FILE_STABILITY_MS` |
| 44 | 0 | constant/internal value | constant | `LOCK_PROBE_INTERVAL_MS` |
| 53 | 0 | declaration | export function | `isRecurringTaskAged` |
| 62 | 0 | type/type-alias | type | `CronSchedulerOptions` |
| 64 | 1 | nested feature | object function property | `onFire` |
| 66 | 1 | nested feature | object function property | `isLoading` |
| 130 | 0 | type/type-alias | export type | `CronScheduler` |
| 131 | 1 | nested feature | object function property | `start` |
| 132 | 1 | nested feature | object function property | `stop` |
| 139 | 1 | nested feature | object function property | `getNextFireTime` |
| 142 | 0 | declaration | export function | `createCronScheduler` |
| 179 | 1 | declaration | async function | `load` |
| 230 | 1 | declaration | function | `check` |
| 248 | 2 | declaration | function | `process` |
| 396 | 1 | declaration | async function | `enable` |
| 463 | 2 | nested feature | method/function body | `start` |
| 499 | 2 | nested feature | method/function body | `stop` |
| 520 | 2 | nested feature | method/function body | `getNextFireTime` |
| 542 | 0 | declaration | export function | `buildMissedTaskNotification` |
| 556 | 2 | function-valued constant | function constant | `longestRun` |

### `utils/cronTasks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | type/type-alias | export type | `CronTask` |
| 72 | 0 | type/type-alias | type | `CronFile` |
| 74 | 0 | constant/internal value | constant | `CRON_FILE_REL` |
| 81 | 0 | declaration | export function | `getCronFilePath` |
| 91 | 0 | declaration | export async function | `readCronTasks` |
| 146 | 0 | declaration | export function | `hasCronTasksSync` |
| 156 | 1 | function-valued constant | function constant | `tasks` |
| 165 | 0 | declaration | export async function | `writeCronTasks` |
| 194 | 0 | declaration | export async function | `addCronTask` |
| 231 | 0 | declaration | export async function | `removeCronTasks` |
| 261 | 0 | declaration | export async function | `markCronTasksFired` |
| 288 | 0 | declaration | export async function | `listAllCronTasks` |
| 302 | 0 | declaration | export function | `nextCronRunMs` |
| 315 | 0 | type/type-alias | export type | `CronJitterConfig` |
| 348 | 0 | constant/exported value | export constant | `DEFAULT_CRON_JITTER_CONFIG` |
| 362 | 0 | declaration | function | `jitterFrac` |
| 381 | 0 | declaration | export function | `jitteredNextCronRunMs` |
| 421 | 0 | declaration | export function | `oneShotJitteredNextCronRunMs` |
| 453 | 0 | declaration | export function | `findMissedTasks` |

### `utils/cronTasksLock.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `LOCK_FILE_REL` |
| 25 | 0 | constant/internal value | constant | `schedulerLockSchema` |
| 32 | 0 | type/type-alias | type | `SchedulerLock` |
| 40 | 0 | type/type-alias | export type | `SchedulerLockOptions` |
| 45 | 0 | constant/internal value | constant | `unregisterCleanup` |
| 49 | 0 | declaration | function | `getLockPath` |
| 53 | 0 | declaration | async function | `readLock` |
| 64 | 0 | declaration | async function | `tryCreateExclusive` |
| 93 | 0 | declaration | function | `registerLockCleanup` |
| 111 | 0 | declaration | export async function | `tryAcquireSchedulerLock` |
| 178 | 0 | declaration | export async function | `releaseSchedulerLock` |

### `utils/crossProjectResume.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `CrossProjectResumeResult` |
| 30 | 0 | declaration | export function | `checkCrossProjectResume` |

### `utils/crypto.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | re-export | re-export | `randomUUID` |

### `utils/Cursor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `KILL_RING_MAX_SIZE` |
| 17 | 0 | constant/internal value | constant | `killRing` |
| 18 | 0 | constant/internal value | constant | `killRingIndex` |
| 19 | 0 | constant/internal value | constant | `lastActionWasKill` |
| 22 | 0 | constant/internal value | constant | `lastYankStart` |
| 23 | 0 | constant/internal value | constant | `lastYankLength` |
| 24 | 0 | constant/internal value | constant | `lastActionWasYank` |
| 26 | 0 | declaration | export function | `pushToKillRing` |
| 51 | 0 | declaration | export function | `getLastKill` |
| 55 | 0 | declaration | export function | `getKillRingItem` |
| 62 | 0 | declaration | export function | `getKillRingSize` |
| 66 | 0 | declaration | export function | `clearKillRing` |
| 75 | 0 | declaration | export function | `resetKillAccumulation` |
| 80 | 0 | declaration | export function | `recordYank` |
| 87 | 0 | declaration | export function | `canYankPop` |
| 91 | 0 | declaration | export function | `yankPop` |
| 105 | 0 | declaration | export function | `updateYankLength` |
| 109 | 0 | declaration | export function | `resetYankState` |
| 134 | 0 | constant/exported value | export constant | `VIM_WORD_CHAR_REGEX` |
| 135 | 0 | constant/exported value | export constant | `WHITESPACE_REGEX` |
| 138 | 0 | function-valued constant | export function constant | `isVimWordChar` |
| 140 | 0 | function-valued constant | export function constant | `isVimWhitespace` |
| 142 | 0 | function-valued constant | export function constant | `isVimPunctuation` |
| 145 | 0 | type/type-alias | type | `WrappedText` |
| 146 | 0 | type/type-alias | type | `Position` |
| 151 | 0 | type/class | export class | `Cursor` |
| 172 | 1 | nested feature | method/function body | `getViewportStartLine` |
| 186 | 1 | nested feature | method/function body | `getViewportCharOffset` |
| 193 | 1 | nested feature | method/function body | `getViewportCharEnd` |
| 206 | 1 | nested feature | object function property | `invert` |
| 301 | 1 | nested feature | method/function body | `left` |
| 311 | 1 | nested feature | method/function body | `right` |
| 325 | 1 | nested feature | method/function body | `imageRefEndingAt` |
| 330 | 1 | nested feature | method/function body | `imageRefStartingAt` |
| 340 | 1 | nested feature | method/function body | `snapOutOfImageRef` |
| 353 | 1 | nested feature | method/function body | `up` |
| 377 | 1 | nested feature | method/function body | `down` |
| 414 | 1 | nested feature | method/function body | `startOfCurrentLine` |
| 426 | 1 | nested feature | method/function body | `startOfLine` |
| 444 | 1 | nested feature | method/function body | `firstNonBlankInLine` |
| 455 | 1 | nested feature | method/function body | `endOfLine` |
| 463 | 1 | nested feature | method/function body | `findLogicalLineStart` |
| 468 | 1 | nested feature | method/function body | `findLogicalLineEnd` |
| 474 | 1 | nested feature | method/function body | `getLogicalLineBounds` |
| 495 | 1 | nested feature | method/function body | `endOfLogicalLine` |
| 499 | 1 | nested feature | method/function body | `startOfLogicalLine` |
| 503 | 1 | nested feature | method/function body | `firstNonBlankInLogicalLine` |
| 511 | 1 | nested feature | method/function body | `upLogicalLine` |
| 533 | 1 | nested feature | method/function body | `downLogicalLine` |
| 561 | 1 | nested feature | method/function body | `nextWord` |
| 580 | 1 | nested feature | method/function body | `endOfWord` |
| 620 | 1 | nested feature | method/function body | `prevWord` |
| 658 | 1 | nested feature | method/function body | `nextVimWord` |
| 664 | 2 | function-valued constant | function constant | `advance` |
| 691 | 1 | nested feature | method/function body | `endOfVimWord` |
| 698 | 2 | function-valued constant | function constant | `advance` |
| 737 | 1 | nested feature | method/function body | `prevVimWord` |
| 743 | 2 | function-valued constant | function constant | `retreat` |
| 774 | 1 | nested feature | method/function body | `nextWORD` |
| 788 | 1 | nested feature | method/function body | `endOfWORD` |
| 821 | 1 | nested feature | method/function body | `prevWORD` |
| 845 | 1 | nested feature | method/function body | `modifyText` |
| 861 | 1 | nested feature | method/function body | `insert` |
| 866 | 1 | nested feature | method/function body | `del` |
| 873 | 1 | nested feature | method/function body | `backspace` |
| 880 | 1 | nested feature | method/function body | `deleteToLineStart` |
| 896 | 1 | nested feature | method/function body | `deleteToLineEnd` |
| 907 | 1 | nested feature | method/function body | `deleteToLogicalLineEnd` |
| 916 | 1 | nested feature | method/function body | `deleteWordBefore` |
| 937 | 1 | nested feature | method/function body | `deleteTokenBefore` |
| 971 | 1 | nested feature | method/function body | `deleteWordAfter` |
| 980 | 1 | nested feature | method/function body | `graphemeAt` |
| 986 | 1 | nested feature | method/function body | `isOverWhitespace` |
| 991 | 1 | nested feature | method/function body | `equals` |
| 997 | 1 | nested feature | method/function body | `isAtStart` |
| 1000 | 1 | nested feature | method/function body | `isAtEnd` |
| 1004 | 1 | nested feature | method/function body | `startOfFirstLine` |
| 1009 | 1 | nested feature | method/function body | `startOfLastLine` |
| 1022 | 1 | nested feature | method/function body | `goToLine` |
| 1034 | 1 | nested feature | method/function body | `endOfFile` |
| 1038 | 1 | method/accessor | get accessor | `text` |
| 1042 | 1 | method/accessor | get accessor | `columns` |
| 1046 | 1 | nested feature | method/function body | `getPosition` |
| 1050 | 1 | nested feature | method/function body | `getOffset` |
| 1108 | 0 | type/class | class | `WrappedLine` |
| 1116 | 1 | nested feature | method/function body | `equals` |
| 1120 | 1 | method/accessor | get accessor | `length` |
| 1125 | 0 | type/class | export class | `MeasuredText` |
| 1143 | 1 | method/accessor | get accessor | `wrappedLines` |
| 1150 | 1 | nested feature | method/function body | `getGraphemeBoundaries` |
| 1173 | 1 | nested feature | method/function body | `getWordBoundaries` |
| 1233 | 1 | nested feature | method/function body | `stringIndexToDisplayWidth` |
| 1240 | 1 | nested feature | method/function body | `displayWidthToStringIndex` |
| 1270 | 1 | nested feature | method/function body | `offsetAtDisplayWidth` |
| 1293 | 1 | nested feature | method/function body | `measureWrappedText` |
| 1306 | 3 | function-valued constant | function constant | `isPrecededByNewline` |
| 1371 | 1 | nested feature | method/function body | `getWrappedText` |
| 1377 | 1 | nested feature | method/function body | `getWrappedLines` |
| 1381 | 1 | nested feature | method/function body | `getLine` |
| 1386 | 1 | nested feature | method/function body | `getOffsetFromPosition` |
| 1424 | 1 | nested feature | method/function body | `getLineLength` |
| 1429 | 1 | nested feature | method/function body | `getPositionFromOffset` |
| 1483 | 1 | method/accessor | get accessor | `lineCount` |
| 1487 | 1 | nested feature | method/function body | `withCache` |
| 1496 | 1 | nested feature | method/function body | `nextOffset` |
| 1503 | 1 | nested feature | method/function body | `prevOffset` |
| 1516 | 1 | nested feature | method/function body | `snapToGraphemeBoundary` |
| 1524 | 3 | function-valued constant | function constant | `mid` |

### `utils/cwd.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `cwdOverrideStorage` |
| 12 | 0 | declaration | export function | `runWithCwdOverride` |
| 19 | 0 | declaration | export function | `pwd` |
| 26 | 0 | declaration | export function | `getCwd` |

### `utils/debug.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `DebugFilter` |
| 18 | 0 | type/type-alias | export type | `DebugLogLevel` |
| 20 | 0 | constant/internal value | constant | `LEVEL_ORDER` |
| 34 | 0 | function-valued constant | export function constant | `getMinDebugLogLevel` |
| 42 | 0 | constant/internal value | constant | `runtimeDebugEnabled` |
| 44 | 0 | function-valued constant | export function constant | `isDebugMode` |
| 64 | 0 | declaration | export function | `enableDebugLogging` |
| 73 | 0 | function-valued constant | export function constant | `getDebugFilter` |
| 85 | 0 | function-valued constant | export function constant | `isDebugToStdErr` |
| 91 | 0 | function-valued constant | export function constant | `getDebugFilePath` |
| 104 | 0 | declaration | function | `shouldLogDebugMessage` |
| 127 | 0 | constant/internal value | constant | `hasFormattedOutput` |
| 128 | 0 | declaration | export function | `setHasFormattedOutput` |
| 131 | 0 | declaration | export function | `getHasFormattedOutput` |
| 135 | 0 | constant/internal value | constant | `debugWriter` |
| 136 | 0 | constant/internal value | constant | `pendingWrite` |
| 140 | 0 | declaration | async function | `appendAsync` |
| 153 | 0 | declaration | function | `noop` |
| 155 | 0 | declaration | function | `getDebugWriter` |
| 159 | 3 | nested feature | object function property | `writeFn` |
| 190 | 2 | nested feature | method/function body | `registerCleanup` |
| 198 | 0 | declaration | export async function | `flushDebugLogs` |
| 203 | 0 | declaration | export function | `logForDebugging` |
| 230 | 0 | declaration | export function | `getDebugLogPath` |
| 242 | 0 | function-valued constant | async function constant | `updateLatestDebugLogSymlink` |
| 258 | 0 | declaration | export function | `logAntError` |

### `utils/debugFilter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `DebugFilter` |
| 16 | 0 | function-valued constant | export function constant | `parseDebugFilter` |
| 65 | 0 | declaration | export function | `extractDebugCategories` |
| 116 | 0 | declaration | export function | `shouldShowDebugCategories` |
| 145 | 0 | declaration | export function | `shouldShowDebugMessage` |

### `utils/deepLink/banner.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | constant/internal value | constant | `STALE_FETCH_WARN_MS` |
| 30 | 0 | constant/internal value | constant | `LONG_PREFILL_THRESHOLD` |
| 32 | 0 | type/type-alias | export type | `DeepLinkBannerInfo` |
| 54 | 0 | declaration | export function | `buildDeepLinkBanner` |
| 88 | 0 | declaration | export async function | `readLastFetchTime` |
| 104 | 0 | declaration | async function | `mtimeOrUndefined` |
| 118 | 0 | declaration | function | `tildify` |

### `utils/deepLink/parseDeepLink.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/exported value | export constant | `DEEP_LINK_PROTOCOL` |
| 25 | 0 | type/type-alias | export type | `DeepLinkAction` |
| 36 | 0 | declaration | function | `containsControlChars` |
| 50 | 0 | constant/internal value | constant | `REPO_SLUG_PATTERN` |
| 70 | 0 | constant/internal value | constant | `MAX_QUERY_LENGTH` |
| 77 | 0 | constant/internal value | constant | `MAX_CWD_LENGTH` |
| 84 | 0 | declaration | export function | `parseDeepLink` |
| 158 | 0 | declaration | export function | `buildDeepLink` |

### `utils/deepLink/protocolHandler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | declaration | export async function | `handleDeepLinkUri` |
| 84 | 0 | declaration | export async function | `handleUrlSchemeLaunch` |
| 117 | 0 | declaration | async function | `resolveCwd` |

### `utils/deepLink/registerProtocol.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 33 | 0 | constant/exported value | export constant | `MACOS_BUNDLE_ID` |
| 34 | 0 | constant/internal value | constant | `APP_NAME` |
| 35 | 0 | constant/internal value | constant | `DESKTOP_FILE_NAME` |
| 36 | 0 | constant/internal value | constant | `MACOS_APP_NAME` |
| 41 | 0 | constant/internal value | constant | `MACOS_APP_DIR` |
| 42 | 0 | constant/internal value | constant | `MACOS_SYMLINK_PATH` |
| 48 | 0 | declaration | function | `linuxDesktopPath` |
| 51 | 0 | constant/internal value | constant | `WINDOWS_REG_KEY` |
| 52 | 0 | constant/internal value | constant | `WINDOWS_COMMAND_KEY` |
| 54 | 0 | constant/internal value | constant | `FAILURE_BACKOFF_MS` |
| 56 | 0 | declaration | function | `linuxExecLine` |
| 59 | 0 | declaration | function | `windowsCommandValue` |
| 75 | 0 | declaration | async function | `registerMacos` |
| 144 | 0 | declaration | async function | `registerLinux` |
| 185 | 0 | declaration | async function | `registerWindows` |
| 215 | 0 | declaration | export async function | `registerProtocolHandler` |
| 241 | 0 | declaration | async function | `resolveClaudePath` |
| 263 | 0 | declaration | export async function | `isProtocolHandlerCurrent` |
| 298 | 0 | declaration | export async function | `ensureDeepLinkProtocolRegistered` |

### `utils/deepLink/terminalLauncher.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | type/type-alias | export type | `TerminalInfo` |
| 46 | 0 | constant/internal value | constant | `LINUX_TERMINALS` |
| 64 | 0 | declaration | async function | `detectMacosTerminal` |
| 127 | 0 | declaration | async function | `detectLinuxTerminal` |
| 157 | 0 | declaration | async function | `detectWindowsTerminal` |
| 183 | 0 | declaration | export async function | `detectTerminal` |
| 214 | 0 | declaration | export async function | `launchInTerminal` |
| 255 | 0 | declaration | async function | `launchMacosTerminal` |
| 359 | 0 | declaration | async function | `launchLinuxTerminal` |
| 419 | 0 | declaration | async function | `launchWindowsTerminal` |
| 476 | 0 | declaration | function | `spawnDetached` |
| 505 | 0 | declaration | function | `buildShellCommand` |
| 519 | 0 | declaration | function | `shellQuote` |
| 526 | 0 | declaration | function | `appleScriptQuote` |
| 536 | 0 | declaration | function | `psQuote` |
| 553 | 0 | declaration | function | `cmdQuote` |

### `utils/deepLink/terminalPreference.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `TERM_PROGRAM_TO_APP` |
| 38 | 0 | declaration | export function | `updateDeepLinkTerminalPreference` |

### `utils/desktopDeepLink.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/internal value | constant | `MIN_DESKTOP_VERSION` |
| 13 | 0 | declaration | function | `isDevMode` |
| 35 | 0 | declaration | function | `buildDesktopDeepLink` |
| 50 | 0 | declaration | async function | `isDesktopInstalled` |
| 89 | 0 | declaration | async function | `getDesktopVersion` |
| 129 | 0 | type/type-alias | export type | `DesktopInstallStatus` |
| 137 | 0 | declaration | export async function | `getDesktopInstallStatus` |
| 168 | 0 | declaration | async function | `openDeepLink` |
| 206 | 0 | declaration | export async function | `openCurrentSessionInDesktop` |

### `utils/detectRepository.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | export type | `ParsedRepository` |
| 11 | 0 | constant/internal value | constant | `repositoryWithHostCache` |
| 13 | 0 | declaration | export function | `clearRepositoryCaches` |
| 17 | 0 | declaration | export async function | `detectCurrentRepository` |
| 32 | 0 | declaration | export async function | `detectCurrentRepositoryWithHost` |
| 68 | 0 | declaration | export function | `getCachedRepository` |
| 87 | 0 | declaration | export function | `parseGitRemote` |
| 132 | 0 | declaration | export function | `parseGitHubRepository` |
| 170 | 0 | declaration | function | `looksLikeRealHostname` |

### `utils/diagLogs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | type | `DiagnosticLogLevel` |
| 7 | 0 | type/type-alias | type | `DiagnosticLogEntry` |
| 27 | 0 | declaration | export function | `logForDiagnosticsNoPII` |
| 59 | 0 | declaration | function | `getDiagnosticLogFile` |
| 72 | 0 | declaration | export async function | `withDiagnosticsTiming` |

### `utils/diff.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/exported value | export constant | `CONTEXT_LINES` |
| 10 | 0 | constant/exported value | export constant | `DIFF_TIMEOUT_MS` |
| 17 | 0 | declaration | export function | `adjustHunkLineNumbers` |
| 31 | 0 | constant/internal value | constant | `AMPERSAND_TOKEN` |
| 33 | 0 | constant/internal value | constant | `DOLLAR_TOKEN` |
| 35 | 0 | declaration | function | `escapeForDiff` |
| 39 | 0 | declaration | function | `unescapeFromDiff` |
| 49 | 0 | declaration | export function | `countLinesChanged` |
| 81 | 0 | declaration | export function | `getPatchFromContents` |
| 128 | 0 | declaration | export function | `getPatchForDisplay` |

### `utils/directMemberMessage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `parseDirectMemberMessage` |
| 22 | 0 | type/type-alias | export type | `DirectMessageResult` |
| 30 | 0 | type/type-alias | type | `WriteToMailboxFn` |
| 39 | 0 | declaration | export async function | `sendDirectMemberMessage` |

### `utils/displayTags.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `XML_TAG_BLOCK_PATTERN` |
| 26 | 0 | declaration | export function | `stripDisplayTags` |
| 37 | 0 | declaration | export function | `stripDisplayTagsAllowEmpty` |
| 41 | 0 | constant/internal value | constant | `IDE_CONTEXT_TAGS_PATTERN` |
| 49 | 0 | declaration | export function | `stripIdeContextTags` |

### `utils/doctorContextWarnings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/internal value | constant | `MCP_TOOLS_THRESHOLD` |
| 23 | 0 | type/type-alias | export type | `ContextWarning` |
| 36 | 0 | type/type-alias | export type | `ContextWarnings` |
| 43 | 0 | declaration | async function | `checkClaudeMdFiles` |
| 73 | 0 | declaration | async function | `checkAgentDescriptions` |
| 119 | 0 | declaration | async function | `checkMcpTools` |
| 188 | 3 | function-valued constant | function constant | `chars` |
| 212 | 0 | declaration | async function | `checkUnreachableRules` |
| 246 | 0 | declaration | export async function | `checkContextWarnings` |

### `utils/doctorDiagnostic.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 1 | type/type-alias | type | `InstallMethod` |
| 46 | 0 | type/type-alias | export type | `InstallationType` |
| 54 | 0 | type/type-alias | export type | `DiagnosticInfo` |
| 73 | 0 | declaration | function | `getNormalizedPaths` |
| 86 | 0 | declaration | export async function | `getCurrentInstallationType` |
| 150 | 0 | declaration | async function | `getInstallationPath` |
| 191 | 0 | declaration | export function | `getInvokedBinary` |
| 205 | 0 | declaration | async function | `detectMultipleInstallations` |
| 317 | 0 | declaration | async function | `detectConfigurationIssues` |
| 487 | 0 | declaration | export function | `detectLinuxGlobPatternWarnings` |
| 514 | 0 | declaration | export async function | `getDoctorDiagnostic` |
| 611 | 2 | nested feature | object function property | `autoUpdates` |

### `utils/dxt/helpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export async function | `validateManifest` |
| 39 | 0 | declaration | export async function | `parseAndValidateManifestFromText` |
| 56 | 0 | declaration | export async function | `parseAndValidateManifestFromBytes` |
| 67 | 0 | declaration | export function | `generateExtensionId` |
| 71 | 1 | function-valued constant | function constant | `sanitize` |

### `utils/dxt/zip.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `LIMITS` |
| 18 | 0 | type/type-alias | type | `ZipValidationState` |
| 28 | 0 | type/type-alias | type | `ZipFileMetadata` |
| 36 | 0 | type/type-alias | type | `FileValidationResult` |
| 44 | 0 | declaration | export function | `isPathSafe` |
| 63 | 0 | declaration | export function | `validateZipFile` |
| 113 | 0 | declaration | export async function | `unzipFile` |
| 127 | 2 | nested feature | object function property | `filter` |
| 160 | 0 | declaration | export function | `parseZipModes` |
| 195 | 3 | function-valued constant | function constant | `mode` |
| 209 | 0 | declaration | export async function | `readAndUnzipFile` |

### `utils/earlyInput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `earlyInputBuffer` |
| 19 | 0 | constant/internal value | constant | `isCapturing` |
| 21 | 0 | constant/internal value | constant | `readableHandler` |
| 29 | 0 | declaration | export function | `startCapturingEarlyInput` |
| 72 | 0 | declaration | function | `processChunk` |
| 142 | 0 | declaration | export function | `stopCapturingEarlyInput` |
| 164 | 0 | declaration | export function | `consumeEarlyInput` |
| 174 | 0 | declaration | export function | `hasEarlyInput` |
| 182 | 0 | declaration | export function | `seedEarlyInput` |
| 189 | 0 | declaration | export function | `isCapturingEarlyInput` |

### `utils/editor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `SpawnOptions` |
| 3 | 1 | type/type-alias | type | `SpawnSyncOptions` |
| 13 | 0 | declaration | function | `isCommandAvailable` |
| 20 | 0 | constant/internal value | constant | `GUI_EDITORS` |
| 34 | 0 | constant/internal value | constant | `PLUS_N_EDITORS` |
| 37 | 0 | constant/internal value | constant | `VSCODE_FAMILY` |
| 49 | 0 | declaration | export function | `classifyGuiEditor` |
| 58 | 0 | declaration | function | `guiGotoArgv` |
| 81 | 0 | declaration | export function | `openFileInExternalEditor` |
| 164 | 0 | function-valued constant | export function constant | `getExternalEditor` |

### `utils/effort.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | re-export | type re-export | `EffortLevel` |
| 13 | 0 | constant/exported value | export constant | `EFFORT_LEVELS` |
| 20 | 0 | type/type-alias | export type | `EffortValue` |
| 23 | 0 | declaration | export function | `modelSupportsEffort` |
| 53 | 0 | declaration | export function | `modelSupportsMaxEffort` |
| 67 | 0 | declaration | export function | `isEffortLevel` |
| 71 | 0 | declaration | export function | `parseEffortValue` |
| 95 | 0 | declaration | export function | `toPersistableEffort` |
| 107 | 0 | declaration | export function | `getInitialEffortSetting` |
| 126 | 0 | declaration | export function | `resolvePickerEffortPersistence` |
| 136 | 0 | declaration | export function | `getEffortEnvOverride` |
| 152 | 0 | declaration | export function | `resolveAppliedEffort` |
| 174 | 0 | declaration | export function | `getDisplayedEffortLevel` |
| 188 | 0 | declaration | export function | `getEffortSuffix` |
| 198 | 0 | declaration | export function | `isValidNumericEffort` |
| 202 | 0 | declaration | export function | `convertEffortValueToLevel` |
| 224 | 0 | declaration | export function | `getEffortLevelDescription` |
| 243 | 0 | declaration | export function | `getEffortValueDescription` |
| 254 | 0 | type/type-alias | export type | `OpusDefaultEffortConfig` |
| 260 | 0 | constant/internal value | constant | `OPUS_DEFAULT_EFFORT_CONFIG_DEFAULT` |
| 267 | 0 | declaration | export function | `getOpusDefaultEffortConfig` |
| 279 | 0 | declaration | export function | `getDefaultEffortForModel` |

### `utils/embeddedTools.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `hasEmbeddedSearchTools` |
| 27 | 0 | declaration | export function | `embeddedSearchToolsBinaryPath` |

### `utils/env.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | type | `Platform` |
| 14 | 0 | function-valued constant | export function constant | `getGlobalClaudeFile` |
| 28 | 0 | function-valued constant | async function constant | `hasInternetAccess` |
| 40 | 0 | declaration | async function | `isCommandAvailable` |
| 49 | 0 | function-valued constant | async function constant | `detectPackageManagers` |
| 59 | 0 | function-valued constant | async function constant | `detectRuntimes` |
| 73 | 0 | function-valued constant | function constant | `isWslEnvironment` |
| 89 | 0 | function-valued constant | function constant | `isNpmFromWindowsPath` |
| 111 | 0 | declaration | function | `isConductor` |
| 115 | 0 | constant/exported value | export constant | `JETBRAINS_IDES` |
| 135 | 0 | declaration | function | `detectTerminal` |
| 240 | 0 | function-valued constant | export function constant | `detectDeploymentEnvironment` |
| 308 | 0 | declaration | function | `isSSHSession` |
| 316 | 0 | constant/exported value | export constant | `env` |
| 341 | 0 | declaration | export function | `getHostPlatformForAnalytics` |

### `utils/envDynamic.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | function-valued constant | async function constant | `getIsDocker` |
| 18 | 0 | declaration | function | `getIsBubblewrapSandbox` |
| 28 | 0 | constant/internal value | constant | `muslRuntimeCache` |
| 52 | 0 | declaration | function | `isMuslEnvironment` |
| 64 | 0 | declaration | async function | `detectJetBrainsIDEFromParentProcessAsync` |
| 98 | 0 | declaration | export async function | `getTerminalWithJetBrainsDetectionAsync` |
| 114 | 0 | declaration | export function | `getTerminalWithJetBrainsDetection` |
| 136 | 0 | declaration | export async function | `initJetBrainsDetection` |
| 143 | 0 | constant/exported value | export constant | `envDynamic` |

### `utils/envUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | function-valued constant | export function constant | `getClaudeConfigHomeDir` |
| 16 | 0 | declaration | export function | `getTeamsDir` |
| 24 | 0 | declaration | export function | `hasNodeOption` |
| 32 | 0 | declaration | export function | `isEnvTruthy` |
| 39 | 0 | declaration | export function | `isEnvDefinedFalsy` |
| 60 | 0 | declaration | export function | `isBareMode` |
| 72 | 0 | declaration | export function | `parseEnvVars` |
| 96 | 0 | declaration | export function | `getAWSRegion` |
| 103 | 0 | declaration | export function | `getDefaultVertexRegion` |
| 111 | 0 | declaration | export function | `shouldMaintainProjectWorkingDir` |
| 118 | 0 | declaration | export function | `isRunningOnHomespace` |
| 136 | 0 | declaration | export function | `isInProtectedNamespace` |
| 155 | 0 | constant/internal value | constant | `VERTEX_REGION_OVERRIDES` |
| 171 | 0 | declaration | export function | `getVertexRegionForModel` |

### `utils/envValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `EnvVarValidationResult` |
| 9 | 0 | declaration | export function | `validateBoundedIntEnvVar` |

### `utils/errorLogSink.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | constant/internal value | constant | `DATE` |
| 29 | 0 | declaration | export function | `getErrorsPath` |
| 36 | 0 | declaration | export function | `getMCPLogsPath` |
| 40 | 0 | type/type-alias | type | `JsonlWriter` |
| 41 | 1 | nested feature | object function property | `write` |
| 42 | 1 | nested feature | object function property | `flush` |
| 43 | 1 | nested feature | object function property | `dispose` |
| 46 | 0 | declaration | function | `createJsonlWriter` |
| 47 | 1 | nested feature | object function property | `writeFn` |
| 53 | 2 | nested feature | method/function body | `write` |
| 62 | 0 | constant/internal value | constant | `logWriters` |
| 68 | 0 | declaration | export function | `_flushLogWritersForTesting` |
| 78 | 0 | declaration | export function | `_clearLogWritersForTesting` |
| 85 | 0 | declaration | function | `getLogWriter` |
| 91 | 3 | nested feature | object function property | `writeFn` |
| 111 | 0 | declaration | function | `appendToLog` |
| 128 | 0 | declaration | function | `extractServerMessage` |
| 152 | 0 | declaration | function | `logErrorImpl` |
| 179 | 0 | declaration | function | `logMCPErrorImpl` |
| 200 | 0 | declaration | function | `logMCPDebugImpl` |
| 225 | 0 | declaration | export function | `initializeErrorLogSink` |

### `utils/errors.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/class | export class | `ClaudeError` |
| 4 | 1 | nested feature | method/function body | `constructor` |
| 10 | 0 | type/class | export class | `MalformedCommandError` |
| 12 | 0 | type/class | export class | `AbortError` |
| 13 | 1 | nested feature | method/function body | `constructor` |
| 27 | 0 | declaration | export function | `isAbortError` |
| 39 | 0 | type/class | export class | `ConfigParseError` |
| 43 | 1 | nested feature | method/function body | `constructor` |
| 51 | 0 | type/class | export class | `ShellError` |
| 63 | 0 | type/class | export class | `TeleportOperationError` |
| 93 | 0 | type/class | export class | `TelemetrySafeError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 96 | 1 | nested feature | method/function body | `constructor` |
| 103 | 0 | declaration | export function | `hasExactErrorMessage` |
| 111 | 0 | declaration | export function | `toError` |
| 119 | 0 | declaration | export function | `errorMessage` |
| 128 | 0 | declaration | export function | `getErrnoCode` |
| 139 | 0 | declaration | export function | `isENOENT` |
| 148 | 0 | declaration | export function | `getErrnoPath` |
| 161 | 0 | declaration | export function | `shortErrorStack` |
| 186 | 0 | declaration | export function | `isFsInaccessible` |
| 197 | 0 | type/type-alias | export type | `AxiosErrorKind` |
| 213 | 0 | declaration | export function | `classifyAxiosError` |

### `utils/exampleCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/internal value | constant | `NON_CORE_PATTERNS` |
| 31 | 0 | declaration | function | `isCoreFile` |
| 39 | 0 | declaration | export function | `countAndSortItems` |
| 56 | 0 | declaration | export function | `pickDiverseCoreFiles` |
| 86 | 0 | declaration | async function | `getFrequentlyModifiedFiles` |
| 105 | 2 | function-valued constant | function constant | `tallyInto` |
| 140 | 0 | constant/internal value | constant | `ONE_WEEK_IN_MS` |
| 142 | 0 | function-valued constant | export function constant | `getExampleCommandFromCache` |
| 162 | 0 | function-valued constant | export async function constant | `refreshExampleCommands` |

### `utils/execFileNoThrow.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | re-export | re-export | `execSyncWithDefaults_DEPRECATED` |
| 11 | 0 | constant/internal value | constant | `MS_IN_SECOND` |
| 12 | 0 | constant/internal value | constant | `SECONDS_IN_MINUTE` |
| 14 | 0 | type/type-alias | type | `ExecFileOptions` |
| 26 | 0 | declaration | export function | `execFileNoThrow` |
| 46 | 0 | type/type-alias | type | `ExecFileWithCwdOptions` |
| 58 | 0 | type/type-alias | type | `ExecaResultWithError` |
| 73 | 0 | declaration | function | `getErrorMessage` |
| 89 | 0 | declaration | export function | `execFileNoThrowWithCwd` |

### `utils/execFileNoThrowPortable.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/internal value | constant | `MS_IN_SECOND` |
| 6 | 0 | constant/internal value | constant | `SECONDS_IN_MINUTE` |
| 8 | 0 | type/type-alias | type | `ExecSyncOptions` |
| 19 | 0 | declaration | export function | `execSyncWithDefaults_DEPRECATED` |
| 24 | 0 | declaration | export function | `execSyncWithDefaults_DEPRECATED` |
| 32 | 0 | declaration | export function | `execSyncWithDefaults_DEPRECATED` |
| 41 | 0 | declaration | export function | `execSyncWithDefaults_DEPRECATED` |

### `utils/execSyncWrapper.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `ExecSyncOptions` |
| 3 | 1 | type/type-alias | type | `ExecSyncOptionsWithBufferEncoding` |
| 4 | 1 | type/type-alias | type | `ExecSyncOptionsWithStringEncoding` |
| 19 | 0 | declaration | export function | `execSync_DEPRECATED` |
| 20 | 0 | declaration | export function | `execSync_DEPRECATED` |
| 24 | 0 | declaration | export function | `execSync_DEPRECATED` |
| 28 | 0 | declaration | export function | `execSync_DEPRECATED` |
| 32 | 0 | declaration | export function | `execSync_DEPRECATED` |

### `utils/exportRenderer.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | function | `StaticKeybindingProvider` |
| 37 | 0 | declaration | function | `normalizedUpperBound` |
| 55 | 0 | declaration | export async function | `streamRenderedMessages` |
| 66 | 1 | function-valued constant | function constant | `renderChunk` |
| 91 | 0 | declaration | export async function | `renderMessagesToPlainText` |

### `utils/extraUsage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `isBilledAsExtraUsage` |

### `utils/fastMode.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 26 | 1 | type/type-alias | type | `ModelSetting` |
| 38 | 0 | declaration | export function | `isFastModeEnabled` |
| 42 | 0 | declaration | export function | `isFastModeAvailable` |
| 49 | 0 | type/type-alias | type | `AuthType` |
| 51 | 0 | declaration | function | `getDisabledReasonMessage` |
| 72 | 0 | declaration | export function | `getFastModeUnavailableReason` |
| 143 | 0 | constant/exported value | export constant | `FAST_MODE_MODEL_DISPLAY` |
| 145 | 0 | declaration | export function | `getFastModeModel` |
| 149 | 0 | declaration | export function | `getInitialFastModeSetting` |
| 167 | 0 | declaration | export function | `isFastModeSupportedByModel` |
| 183 | 0 | type/type-alias | export type | `FastModeRuntimeState` |
| 187 | 0 | constant/internal value | constant | `runtimeState` |
| 188 | 0 | constant/internal value | constant | `hasLoggedCooldownExpiry` |
| 191 | 0 | type/type-alias | export type | `CooldownReason` |
| 193 | 0 | constant/internal value | constant | `cooldownTriggered` |
| 195 | 0 | constant/internal value | constant | `cooldownExpired` |
| 196 | 0 | constant/exported value | export constant | `onCooldownTriggered` |
| 197 | 0 | constant/exported value | export constant | `onCooldownExpired` |
| 199 | 0 | declaration | export function | `getFastModeRuntimeState` |
| 214 | 0 | declaration | export function | `triggerFastModeCooldown` |
| 235 | 0 | declaration | export function | `clearFastModeCooldown` |
| 244 | 0 | declaration | export function | `handleFastModeRejectedByAPI` |
| 260 | 0 | constant/internal value | constant | `overageRejection` |
| 261 | 0 | constant/exported value | export constant | `onFastModeOverageRejection` |
| 263 | 0 | declaration | function | `getOverageDisabledMessage` |
| 286 | 0 | declaration | function | `isOutOfCreditsReason` |
| 295 | 0 | declaration | export function | `handleFastModeOverageRejection` |
| 315 | 0 | declaration | export function | `isFastModeCooldown` |
| 319 | 0 | declaration | export function | `getFastModeState` |
| 339 | 0 | type/type-alias | export type | `FastModeDisabledReason` |
| 351 | 0 | type/type-alias | type | `FastModeOrgStatus` |
| 356 | 0 | constant/internal value | constant | `orgStatus` |
| 359 | 0 | constant/internal value | constant | `orgFastModeChange` |
| 360 | 0 | constant/exported value | export constant | `onOrgFastModeChanged` |
| 362 | 0 | type/type-alias | type | `FastModeResponse` |
| 367 | 0 | declaration | async function | `fetchFastModeStatus` |
| 383 | 0 | constant/internal value | constant | `PREFETCH_MIN_INTERVAL_MS` |
| 384 | 0 | constant/internal value | constant | `lastPrefetchAt` |
| 385 | 0 | constant/internal value | constant | `inflightPrefetch` |
| 392 | 0 | declaration | export function | `resolveFastModeStatusFromCache` |
| 407 | 0 | declaration | export async function | `prefetchFastModeStatus` |
| 447 | 1 | function-valued constant | async function constant | `fetchWithCurrentAuth` |
| 461 | 1 | declaration | async function | `doFetch` |

### `utils/file.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 1 | type/type-alias | type | `LineEndingType` |
| 31 | 0 | type/type-alias | export type | `File` |
| 39 | 0 | declaration | export async function | `pathExists` |
| 48 | 0 | constant/exported value | export constant | `MAX_OUTPUT_SIZE` |
| 50 | 0 | declaration | export function | `readFileSafe` |
| 66 | 0 | declaration | export function | `getFileModificationTime` |
| 77 | 0 | declaration | export async function | `getFileModificationTimeAsync` |
| 84 | 0 | declaration | export function | `writeTextContent` |
| 100 | 0 | declaration | export function | `detectFileEncoding` |
| 120 | 0 | declaration | export function | `detectLineEndings` |
| 137 | 0 | declaration | export function | `convertLeadingTabsToSpaces` |
| 144 | 0 | declaration | export function | `getAbsoluteAndRelativePaths` |
| 155 | 0 | declaration | export function | `getDisplayPath` |
| 178 | 0 | declaration | export function | `findSimilarFile` |
| 213 | 0 | constant/exported value | export constant | `FILE_NOT_FOUND_CWD_NOTE` |
| 228 | 0 | declaration | export async function | `suggestPathUnderCwd` |
| 278 | 0 | declaration | export function | `isCompactLinePrefixEnabled` |
| 290 | 0 | declaration | export function | `addLineNumbers` |
| 325 | 0 | declaration | export function | `stripLineNumberPrefix` |
| 335 | 0 | declaration | export function | `isDirEmpty` |
| 349 | 0 | declaration | export function | `readFileSyncCached` |
| 362 | 0 | declaration | export function | `writeFileSyncAndFlush_DEPRECATED` |
| 480 | 0 | declaration | export function | `getDesktopPath` |
| 547 | 0 | declaration | export function | `isFileWithinReadSizeLimit` |
| 565 | 0 | declaration | export function | `normalizePathForComparison` |
| 582 | 0 | declaration | export function | `pathsEqual` |

### `utils/fileHistory.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 31 | 0 | type/type-alias | type | `BackupFileName` |
| 33 | 0 | type/type-alias | export type | `FileHistoryBackup` |
| 39 | 0 | type/type-alias | export type | `FileHistorySnapshot` |
| 45 | 0 | type/type-alias | export type | `FileHistoryState` |
| 54 | 0 | constant/internal value | constant | `MAX_SNAPSHOTS` |
| 55 | 0 | type/type-alias | export type | `DiffStats` |
| 63 | 0 | declaration | export function | `fileHistoryEnabled` |
| 73 | 0 | declaration | function | `fileHistoryEnabledSdk` |
| 86 | 0 | declaration | export async function | `fileHistoryTrackEdit` |
| 132 | 1 | nested feature | method/function body | `updateFileHistoryState` |
| 162 | 4 | nested feature | object function property | `snapshots` |
| 198 | 0 | declaration | export async function | `fileHistoryMakeSnapshot` |
| 288 | 1 | nested feature | method/function body | `updateFileHistoryState` |
| 347 | 0 | declaration | export async function | `fileHistoryRewind` |
| 399 | 0 | declaration | export function | `fileHistoryCanRestore` |
| 414 | 0 | declaration | export async function | `fileHistoryGetDiffStats` |
| 494 | 0 | declaration | export async function | `fileHistoryHasAnyChanges` |
| 537 | 0 | declaration | async function | `applySnapshot` |
| 600 | 0 | declaration | export async function | `checkOriginFileChanged` |
| 640 | 0 | declaration | function | `compareStatsAndContent` |
| 677 | 0 | declaration | async function | `computeDiffStatsForFile` |
| 725 | 0 | declaration | function | `getBackupFileName` |
| 733 | 0 | declaration | function | `resolveBackupPath` |
| 748 | 0 | declaration | async function | `createBackup` |
| 804 | 0 | declaration | async function | `restoreBackup` |
| 847 | 0 | declaration | function | `getBackupFileNameFirstVersion` |
| 867 | 0 | declaration | function | `maybeShortenFilePath` |
| 878 | 0 | declaration | function | `maybeExpandFilePath` |
| 888 | 0 | declaration | export function | `fileHistoryRestoreStateFromLog` |
| 922 | 0 | declaration | export async function | `copyFileHistoryForResume` |
| 1054 | 0 | declaration | async function | `notifyVscodeSnapshotFilesUpdated` |
| 1101 | 0 | declaration | async function | `readFileAsyncOrNull` |
| 1109 | 0 | constant/internal value | constant | `ENABLE_DUMP_STATE` |
| 1110 | 0 | declaration | function | `maybeDumpStateForDebug` |

### `utils/fileOperationAnalytics.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | function | `hashFilePath` |
| 22 | 0 | declaration | function | `hashFileContent` |
| 32 | 0 | constant/internal value | constant | `MAX_CONTENT_HASH_SIZE` |
| 37 | 0 | declaration | export function | `logFileOperation` |

### `utils/filePersistence/filePersistence.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 17 | 1 | type/type-alias | type | `FilesApiConfig` |
| 31 | 1 | type/type-alias | type | `FailedPersistence` |
| 33 | 1 | type/type-alias | type | `FilesPersistedEventData` |
| 35 | 1 | type/type-alias | type | `PersistedFile` |
| 36 | 1 | type/type-alias | type | `TurnStartTime` |
| 51 | 0 | declaration | export async function | `runFilePersistence` |
| 150 | 0 | declaration | async function | `executeBYOCPersistence` |
| 247 | 0 | declaration | function | `executeCloudPersistence` |
| 256 | 0 | declaration | export async function | `executeFilePersistence` |
| 278 | 0 | declaration | export function | `isFilePersistenceEnabled` |

### `utils/filePersistence/outputsScanner.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | export function | `logDebug` |
| 25 | 0 | declaration | export function | `getEnvironmentKind` |
| 33 | 0 | declaration | function | `hasParentPath` |
| 39 | 0 | declaration | function | `hasPath` |
| 43 | 0 | declaration | function | `getEntryParentPath` |
| 62 | 0 | declaration | export async function | `findModifiedFiles` |

### `utils/fileRead.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | export type | `LineEndingType` |
| 20 | 0 | declaration | export function | `detectEncodingForResolvedPath` |
| 51 | 0 | declaration | export function | `detectLineEndingsForString` |
| 75 | 0 | declaration | export function | `readFileSyncWithMetadata` |
| 100 | 0 | declaration | export function | `readFileSync` |

### `utils/fileReadCache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | type | `CachedFileData` |
| 14 | 0 | type/class | class | `FileReadCache` |
| 22 | 1 | nested feature | method/function body | `readFile` |
| 73 | 1 | nested feature | method/function body | `clear` |
| 80 | 1 | nested feature | method/function body | `invalidate` |
| 87 | 1 | nested feature | method/function body | `getStats` |
| 96 | 0 | constant/exported value | export constant | `fileReadCache` |

### `utils/fileStateCache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `FileState` |
| 18 | 0 | constant/exported value | export constant | `READ_FILE_STATE_CACHE_SIZE` |
| 22 | 0 | constant/internal value | constant | `DEFAULT_MAX_CACHE_SIZE_BYTES` |
| 30 | 0 | type/class | export class | `FileStateCache` |
| 33 | 1 | nested feature | method/function body | `constructor` |
| 37 | 3 | nested feature | object function property | `sizeCalculation` |
| 41 | 1 | nested feature | method/function body | `get` |
| 45 | 1 | nested feature | method/function body | `set` |
| 50 | 1 | nested feature | method/function body | `has` |
| 54 | 1 | nested feature | method/function body | `delete` |
| 58 | 1 | nested feature | method/function body | `clear` |
| 62 | 1 | method/accessor | get accessor | `size` |
| 66 | 1 | method/accessor | get accessor | `max` |
| 70 | 1 | method/accessor | get accessor | `maxSize` |
| 74 | 1 | method/accessor | get accessor | `calculatedSize` |
| 78 | 1 | nested feature | method/function body | `keys` |
| 82 | 1 | nested feature | method/function body | `entries` |
| 86 | 1 | nested feature | method/function body | `dump` |
| 90 | 1 | nested feature | method/function body | `load` |
| 101 | 0 | declaration | export function | `createFileStateCacheWithSizeLimit` |
| 109 | 0 | declaration | export function | `cacheToObject` |
| 116 | 0 | declaration | export function | `cacheKeys` |
| 122 | 0 | declaration | export function | `cloneFileStateCache` |
| 129 | 0 | declaration | export function | `mergeFileStateCaches` |

### `utils/findExecutable.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | export function | `findExecutable` |

### `utils/fingerprint.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/exported value | export constant | `FINGERPRINT_SALT` |
| 16 | 0 | declaration | export function | `extractFirstMessageText` |
| 50 | 0 | declaration | export function | `computeFingerprint` |
| 71 | 0 | declaration | export function | `computeFingerprintFromMessages` |

### `utils/forkedAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 41 | 1 | type/type-alias | type | `ContentReplacementState` |
| 57 | 0 | type/type-alias | export type | `CacheSafeParams` |
| 73 | 0 | constant/internal value | constant | `lastCacheSafeParams` |
| 75 | 0 | declaration | export function | `saveCacheSafeParams` |
| 79 | 0 | declaration | export function | `getLastCacheSafeParams` |
| 83 | 0 | type/type-alias | export type | `ForkedAgentParams` |
| 115 | 0 | type/type-alias | export type | `ForkedAgentResult` |
| 131 | 0 | declaration | export function | `createCacheSafeParams` |
| 147 | 0 | declaration | export function | `createGetAppStateWithAllowedTools` |
| 176 | 0 | type/type-alias | export type | `PreparedForkedContext` |
| 191 | 0 | declaration | export async function | `prepareForkedCommandContext` |
| 237 | 0 | declaration | export function | `extractResultText` |
| 260 | 0 | type/type-alias | export type | `SubagentContextOverrides` |
| 345 | 0 | declaration | export function | `createSubagentContext` |
| 425 | 2 | nested feature | object function property | `setInProgressToolUseIDs` |
| 432 | 2 | nested feature | object function property | `updateFileHistoryState` |
| 489 | 0 | declaration | export async function | `runForkedAgent` |
| 631 | 0 | declaration | function | `logForkAgentQueryEvent` |

### `utils/format.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `formatFileSize` |
| 30 | 0 | declaration | export function | `formatSecondsShort` |
| 34 | 0 | declaration | export function | `formatDuration` |
| 45 | 3 | function-valued constant | function constant | `s` |
| 98 | 0 | constant/internal value | constant | `numberFormatterForConsistentDecimals` |
| 99 | 0 | constant/internal value | constant | `numberFormatterForInconsistentDecimals` |
| 100 | 0 | function-valued constant | function constant | `getNumberFormatter` |
| 124 | 0 | declaration | export function | `formatNumber` |
| 133 | 0 | declaration | export function | `formatTokens` |
| 137 | 0 | type/type-alias | type | `RelativeTimeStyle` |
| 139 | 0 | type/type-alias | type | `RelativeTimeOptions` |
| 144 | 0 | declaration | export function | `formatRelativeTime` |
| 186 | 0 | declaration | export function | `formatRelativeTimeAgo` |
| 203 | 0 | declaration | export function | `formatLogMetadata` |
| 238 | 0 | declaration | export function | `formatResetTime` |
| 250 | 1 | function-valued constant | function constant | `hoursUntilReset` |
| 291 | 0 | declaration | export function | `formatResetText` |

### `utils/formatBriefTimestamp.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export function | `formatBriefTimestamp` |
| 58 | 0 | declaration | function | `getLocale` |
| 79 | 0 | declaration | function | `startOfDay` |

### `utils/fpsTracker.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | export type | `FpsMetrics` |
| 6 | 0 | type/class | export class | `FpsTracker` |
| 11 | 1 | nested feature | method/function body | `record` |
| 20 | 1 | nested feature | method/function body | `getMetrics` |

### `utils/frontmatterParser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `FrontmatterData` |
| 61 | 0 | type/type-alias | export type | `ParsedMarkdown` |
| 79 | 0 | constant/internal value | constant | `YAML_SPECIAL_CHARS` |
| 85 | 0 | declaration | function | `quoteProblematicValues` |
| 123 | 0 | constant/exported value | export constant | `FRONTMATTER_REGEX` |
| 130 | 0 | declaration | export function | `parseFrontmatter` |
| 189 | 0 | declaration | export function | `splitPathInFrontmatter` |
| 240 | 0 | declaration | function | `expandBraces` |
| 275 | 0 | declaration | export function | `parsePositiveIntFromFrontmatter` |
| 304 | 0 | declaration | export function | `coerceDescriptionToString` |
| 332 | 0 | declaration | export function | `parseBooleanFrontmatter` |
| 339 | 0 | type/type-alias | export type | `FrontmatterShell` |
| 341 | 0 | constant/internal value | constant | `FRONTMATTER_SHELLS` |
| 351 | 0 | declaration | export function | `parseShellFrontmatter` |

### `utils/fsOperations.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | type/type-alias | export type | `FsOperations` |
| 26 | 1 | type member | interface/type method signature | `cwd` |
| 28 | 1 | type member | interface/type method signature | `existsSync` |
| 30 | 1 | type member | interface/type method signature | `stat` |
| 32 | 1 | type member | interface/type method signature | `readdir` |
| 34 | 1 | type member | interface/type method signature | `unlink` |
| 36 | 1 | type member | interface/type method signature | `rmdir` |
| 47 | 1 | type member | interface/type method signature | `rename` |
| 49 | 1 | type member | interface/type method signature | `statSync` |
| 51 | 1 | type member | interface/type method signature | `lstatSync` |
| 62 | 1 | type member | interface/type method signature | `readFileBytesSync` |
| 76 | 1 | type member | interface/type method signature | `copyFileSync` |
| 78 | 1 | type member | interface/type method signature | `unlinkSync` |
| 80 | 1 | type member | interface/type method signature | `renameSync` |
| 82 | 1 | type member | interface/type method signature | `linkSync` |
| 90 | 1 | type member | interface/type method signature | `readlinkSync` |
| 92 | 1 | type member | interface/type method signature | `realpathSync` |
| 103 | 1 | type member | interface/type method signature | `readdirSync` |
| 105 | 1 | type member | interface/type method signature | `readdirStringSync` |
| 107 | 1 | type member | interface/type method signature | `isDirEmptySync` |
| 109 | 1 | type member | interface/type method signature | `rmdirSync` |
| 119 | 1 | type member | interface/type method signature | `createWriteStream` |
| 122 | 1 | type member | interface/type method signature | `readFileBytes` |
| 138 | 0 | declaration | export function | `safeResolvePath` |
| 187 | 0 | declaration | export function | `isDuplicatePath` |
| 215 | 0 | declaration | export function | `resolveDeepestExistingAncestorSync` |
| 288 | 0 | declaration | export function | `getPathsForPermissionCheck` |
| 384 | 0 | constant/exported value | export constant | `NodeFsOperations` |
| 385 | 1 | nested feature | method/function body | `cwd` |
| 389 | 1 | nested feature | method/function body | `existsSync` |
| 394 | 1 | nested feature | method/function body | `stat` |
| 398 | 1 | nested feature | method/function body | `readdir` |
| 402 | 1 | nested feature | method/function body | `unlink` |
| 406 | 1 | nested feature | method/function body | `rmdir` |
| 410 | 1 | nested feature | method/function body | `rm` |
| 414 | 1 | nested feature | method/function body | `mkdir` |
| 427 | 1 | nested feature | method/function body | `readFile` |
| 431 | 1 | nested feature | method/function body | `rename` |
| 435 | 1 | nested feature | method/function body | `statSync` |
| 440 | 1 | nested feature | method/function body | `lstatSync` |
| 445 | 1 | nested feature | method/function body | `readFileSync` |
| 450 | 1 | nested feature | method/function body | `readFileBytesSync` |
| 455 | 1 | nested feature | method/function body | `readSync` |
| 468 | 1 | nested feature | method/function body | `appendFileSync` |
| 489 | 1 | nested feature | method/function body | `copyFileSync` |
| 494 | 1 | nested feature | method/function body | `unlinkSync` |
| 499 | 1 | nested feature | method/function body | `renameSync` |
| 504 | 1 | nested feature | method/function body | `linkSync` |
| 518 | 1 | nested feature | method/function body | `readlinkSync` |
| 523 | 1 | nested feature | method/function body | `realpathSync` |
| 528 | 1 | nested feature | method/function body | `mkdirSync` |
| 548 | 1 | nested feature | method/function body | `readdirSync` |
| 553 | 1 | nested feature | method/function body | `readdirStringSync` |
| 558 | 1 | nested feature | method/function body | `isDirEmptySync` |
| 564 | 1 | nested feature | method/function body | `rmdirSync` |
| 569 | 1 | nested feature | method/function body | `rmSync` |
| 574 | 1 | nested feature | method/function body | `createWriteStream` |
| 578 | 1 | nested feature | method/function body | `readFileBytes` |
| 606 | 0 | constant/internal value | constant | `activeFs` |
| 613 | 0 | declaration | export function | `setFsImplementation` |
| 621 | 0 | declaration | export function | `getFsImplementation` |
| 629 | 0 | declaration | export function | `setOriginalFsImplementation` |
| 633 | 0 | type/type-alias | export type | `ReadFileRangeResult` |
| 644 | 0 | declaration | export async function | `readFileRange` |
| 650 | 1 | function-valued constant | function constant | `size` |
| 682 | 0 | declaration | export async function | `tailFile` |
| 687 | 1 | function-valued constant | function constant | `size` |

### `utils/fullscreen.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `loggedTmuxCcDisable` |
| 8 | 0 | constant/internal value | constant | `checkedTmuxMouseHint` |
| 29 | 0 | declaration | function | `isTmuxControlModeEnvHeuristic` |
| 56 | 0 | declaration | function | `probeTmuxControlModeSync` |
| 97 | 0 | declaration | export function | `isTmuxControlMode` |
| 102 | 0 | declaration | export function | `_resetTmuxControlModeProbeForTesting` |
| 112 | 0 | declaration | export function | `isFullscreenEnvEnabled` |
| 140 | 0 | declaration | export function | `isMouseTrackingEnabled` |
| 151 | 0 | declaration | export function | `isMouseClicksDisabled` |
| 162 | 0 | declaration | export function | `isFullscreenActive` |
| 180 | 0 | declaration | export async function | `maybeGetTmuxMouseHint` |
| 199 | 0 | declaration | export function | `_resetForTesting` |

### `utils/generatedFiles.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `EXCLUDED_FILENAMES` |
| 25 | 0 | constant/internal value | constant | `EXCLUDED_EXTENSIONS` |
| 38 | 0 | constant/internal value | constant | `EXCLUDED_DIRECTORIES` |
| 62 | 0 | constant/internal value | constant | `EXCLUDED_FILENAME_PATTERNS` |
| 85 | 0 | declaration | export function | `isGeneratedFile` |
| 134 | 0 | declaration | export function | `filterGeneratedFiles` |

### `utils/generators.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/internal value | constant | `NO_VALUE` |
| 3 | 0 | declaration | export async function | `lastX` |
| 14 | 0 | declaration | export async function | `returnValue` |
| 24 | 0 | type/type-alias | type | `QueuedGenerator` |
| 36 | 1 | function-valued constant | function constant | `next` |
| 74 | 0 | declaration | export async function | `toArray` |

### `utils/genericProcessUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | declaration | export function | `isProcessRunning` |
| 36 | 0 | declaration | export async function | `getAncestorPidsAsync` |
| 94 | 0 | declaration | export function | `getProcessCommand` |
| 115 | 0 | declaration | export async function | `getAncestorCommandsAsync` |
| 163 | 0 | declaration | export function | `getChildPids` |

### `utils/getWorktreePaths.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export async function | `getWorktreePaths` |

### `utils/getWorktreePathsPortable.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `execFileAsync` |
| 12 | 0 | declaration | export async function | `getWorktreePathsPortable` |

### `utils/ghPrStatus.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | export type | `PrReviewState` |
| 13 | 0 | type/type-alias | export type | `PrStatus` |
| 19 | 0 | constant/internal value | constant | `GH_TIMEOUT_MS` |
| 26 | 0 | declaration | export function | `deriveReviewState` |
| 46 | 0 | declaration | export async function | `fetchPrStatus` |

### `utils/git.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/internal value | constant | `GIT_ROOT_NOT_FOUND` |
| 27 | 0 | constant/internal value | constant | `findGitRootImpl` |
| 97 | 0 | constant/exported value | export constant | `findGitRoot` |
| 99 | 0 | declaration | function | `createFindGitRoot` |
| 103 | 1 | declaration | function | `wrapper` |
| 123 | 0 | constant/internal value | constant | `resolveCanonicalRoot` |
| 195 | 0 | constant/exported value | export constant | `findCanonicalGitRoot` |
| 197 | 0 | declaration | function | `createFindCanonicalGitRoot` |
| 201 | 1 | declaration | function | `wrapper` |
| 212 | 0 | function-valued constant | export function constant | `gitExe` |
| 218 | 0 | function-valued constant | export async function constant | `getIsGit` |
| 231 | 0 | declaration | export function | `getGitDir` |
| 235 | 0 | declaration | export async function | `isAtGitRoot` |
| 253 | 0 | function-valued constant | export async function constant | `dirIsInGitRepo` |
| 257 | 0 | function-valued constant | export async function constant | `getHead` |
| 261 | 0 | function-valued constant | export async function constant | `getBranch` |
| 265 | 0 | function-valued constant | export async function constant | `getDefaultBranch` |
| 269 | 0 | function-valued constant | export async function constant | `getRemoteUrl` |
| 283 | 0 | declaration | export function | `normalizeGitRemoteUrl` |
| 329 | 0 | declaration | export async function | `getRepoRemoteHash` |
| 340 | 0 | function-valued constant | export async function constant | `getIsHeadOnRemote` |
| 347 | 0 | function-valued constant | export async function constant | `hasUnpushedCommits` |
| 356 | 0 | function-valued constant | export async function constant | `getIsClean` |
| 369 | 0 | function-valued constant | export async function constant | `getChangedFiles` |
| 384 | 0 | type/type-alias | export type | `GitFileStatus` |
| 389 | 0 | function-valued constant | export async function constant | `getFileStatus` |
| 419 | 0 | function-valued constant | export async function constant | `getWorktreeCount` |
| 429 | 0 | function-valued constant | export async function constant | `stashToCleanState` |
| 463 | 0 | type/type-alias | export type | `GitRepoState` |
| 472 | 0 | declaration | export async function | `getGitState` |
| 504 | 0 | declaration | export async function | `getGithubRepo` |
| 528 | 0 | type/type-alias | export type | `PreservedGitState` |
| 548 | 0 | constant/internal value | constant | `MAX_FILE_SIZE_BYTES` |
| 549 | 0 | constant/internal value | constant | `MAX_TOTAL_SIZE_BYTES` |
| 550 | 0 | constant/internal value | constant | `MAX_FILE_COUNT` |
| 556 | 0 | constant/internal value | constant | `SNIFF_BUFFER_SIZE` |
| 562 | 0 | declaration | export async function | `findRemoteBase` |
| 608 | 0 | declaration | function | `isShallowClone` |
| 616 | 0 | declaration | async function | `captureUntrackedFiles` |
| 724 | 0 | declaration | export async function | `preserveGitStateForIssue` |
| 847 | 0 | declaration | function | `isLocalHost` |
| 876 | 0 | declaration | export function | `isCurrentDirectoryBareGitRepo` |

### `utils/git/gitConfigParser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export async function | `parseGitConfigValue` |
| 36 | 0 | declaration | export function | `parseConfigString` |
| 78 | 0 | declaration | function | `parseKeyValue` |
| 114 | 0 | declaration | function | `parseValue` |
| 186 | 0 | declaration | function | `trimTrailingWhitespace` |
| 198 | 0 | declaration | function | `matchesSectionHeader` |
| 270 | 0 | declaration | function | `isKeyChar` |

### `utils/git/gitFilesystem.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 0 | constant/internal value | constant | `resolveGitDirCache` |
| 31 | 0 | declaration | export function | `clearResolveGitDirCache` |
| 40 | 0 | declaration | export async function | `resolveGitDir` |
| 61 | 3 | function-valued constant | function constant | `content` |
| 98 | 0 | declaration | export function | `isSafeRefName` |
| 129 | 0 | declaration | export function | `isValidGitSha` |
| 149 | 0 | declaration | export async function | `readGitHead` |
| 155 | 2 | function-valued constant | function constant | `content` |
| 203 | 0 | declaration | export async function | `resolveRef` |
| 221 | 0 | declaration | async function | `resolveRefInDir` |
| 227 | 2 | function-valued constant | function constant | `content` |
| 273 | 0 | declaration | export async function | `getCommonDir` |
| 275 | 2 | function-valued constant | function constant | `content` |
| 287 | 0 | declaration | export async function | `readRawSymref` |
| 293 | 2 | function-valued constant | function constant | `content` |
| 325 | 0 | type/type-alias | type | `CacheEntry` |
| 328 | 1 | nested feature | object function property | `compute` |
| 331 | 0 | constant/internal value | constant | `WATCH_INTERVAL_MS` |
| 333 | 0 | type/class | class | `GitFileWatcher` |
| 342 | 1 | nested feature | method/function body | `ensureStarted` |
| 353 | 1 | nested feature | method/function body | `start` |
| 377 | 2 | nested feature | method/function body | `registerCleanup` |
| 382 | 1 | nested feature | method/function body | `watchPath` |
| 391 | 1 | nested feature | method/function body | `watchCurrentBranchRef` |
| 429 | 1 | nested feature | method/function body | `onHeadChanged` |
| 440 | 1 | nested feature | method/function body | `invalidate` |
| 446 | 1 | nested feature | method/function body | `stopWatching` |
| 463 | 1 | nested feature | method/function body | `get` |
| 488 | 1 | nested feature | method/function body | `reset` |
| 498 | 0 | constant/internal value | constant | `gitWatcher` |
| 500 | 0 | declaration | async function | `computeBranch` |
| 512 | 0 | declaration | async function | `computeHead` |
| 527 | 0 | declaration | async function | `computeRemoteUrl` |
| 544 | 0 | declaration | async function | `computeDefaultBranch` |
| 550 | 1 | function-valued constant | function constant | `commonDir` |
| 568 | 0 | declaration | export function | `getCachedBranch` |
| 572 | 0 | declaration | export function | `getCachedHead` |
| 576 | 0 | declaration | export function | `getCachedRemoteUrl` |
| 580 | 0 | declaration | export function | `getCachedDefaultBranch` |
| 585 | 0 | declaration | export function | `resetGitFileWatcher` |
| 593 | 0 | declaration | export async function | `getHeadForDir` |
| 619 | 0 | declaration | export async function | `readWorktreeHeadSha` |
| 624 | 2 | function-valued constant | function constant | `ptr` |
| 645 | 0 | declaration | export async function | `getRemoteUrlForDir` |
| 667 | 0 | declaration | export async function | `isShallowClone` |
| 672 | 1 | function-valued constant | function constant | `commonDir` |
| 686 | 0 | declaration | export async function | `getWorktreeCountFromFs` |
| 692 | 2 | function-valued constant | function constant | `commonDir` |

### `utils/git/gitignore.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export async function | `isPathGitignored` |
| 43 | 0 | declaration | export function | `getGlobalGitignorePath` |
| 53 | 0 | declaration | export async function | `addFileGlobRuleToGitignore` |

### `utils/gitDiff.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/type-alias | export type | `GitDiffStats` |
| 22 | 0 | type/type-alias | export type | `PerFileStats` |
| 29 | 0 | type/type-alias | export type | `GitDiffResult` |
| 35 | 0 | constant/internal value | constant | `GIT_TIMEOUT_MS` |
| 36 | 0 | constant/internal value | constant | `MAX_FILES` |
| 37 | 0 | constant/internal value | constant | `MAX_DIFF_SIZE_BYTES` |
| 38 | 0 | constant/internal value | constant | `MAX_LINES_PER_FILE` |
| 39 | 0 | constant/internal value | constant | `MAX_FILES_FOR_DETAILS` |
| 49 | 0 | declaration | export async function | `fetchGitDiff` |
| 114 | 0 | declaration | export async function | `fetchGitDiffHunks` |
| 137 | 0 | type/type-alias | export type | `NumstatResult` |
| 148 | 0 | declaration | export function | `parseGitNumstat` |
| 200 | 0 | declaration | export function | `parseGitDiff` |
| 307 | 0 | declaration | async function | `isInTransientGitState` |
| 334 | 0 | declaration | async function | `fetchUntrackedFiles` |
| 371 | 0 | declaration | export function | `parseShortstat` |
| 384 | 0 | constant/internal value | constant | `SINGLE_FILE_DIFF_TIMEOUT_MS` |
| 386 | 0 | type/type-alias | export type | `ToolUseDiff` |
| 405 | 0 | declaration | export async function | `fetchSingleFileGitDiff` |
| 448 | 0 | declaration | function | `parseRawDiffToToolUseDiff` |
| 490 | 0 | declaration | async function | `getDiffRef` |
| 504 | 0 | declaration | async function | `generateSyntheticDiff` |

### `utils/github/ghAuthStatus.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `GhAuthStatus` |
| 17 | 0 | declaration | export async function | `getGhAuthStatus` |

### `utils/githubRepoPathMapping.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export async function | `updateGithubRepoPathMapping` |
| 83 | 0 | declaration | export function | `getKnownPathsForRepo` |
| 94 | 0 | declaration | export async function | `filterExistingPaths` |
| 105 | 0 | declaration | export async function | `validateRepoAtPath` |
| 133 | 0 | declaration | export function | `removePathFromRepo` |

### `utils/gitSettings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `shouldIncludeGitInstructions` |

### `utils/glob.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | export function | `extractGlobBaseDirectory` |
| 66 | 1 | declaration | export async function | `glob` |

### `utils/gracefulShutdown.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 59 | 0 | declaration | function | `cleanupTerminalModes` |
| 138 | 0 | constant/internal value | constant | `resumeHintPrinted` |
| 144 | 0 | declaration | function | `printResumeHint` |
| 193 | 0 | declaration | function | `forceExit` |
| 237 | 0 | function-valued constant | export function constant | `setupGracefulShutdown` |
| 254 | 1 | nested feature | method/function body | `onExit` |
| 336 | 0 | declaration | export function | `gracefulShutdownSync` |
| 361 | 0 | constant/internal value | constant | `shutdownInProgress` |
| 367 | 0 | declaration | export function | `isShuttingDown` |
| 372 | 0 | declaration | export function | `resetShutdownState` |
| 386 | 0 | declaration | export function | `getPendingShutdownForTesting` |
| 391 | 0 | declaration | export async function | `gracefulShutdown` |
| 445 | 2 | function-valued constant | async function constant | `cleanupPromise` |
| 525 | 0 | type/class | class | `CleanupTimeoutError` |
| 526 | 1 | nested feature | method/function body | `constructor` |

### `utils/groupToolUses.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | export type | `MessageWithoutProgress` |
| 15 | 0 | type/type-alias | export type | `GroupingResult` |
| 23 | 0 | constant/internal value | constant | `GROUPING_CACHE` |
| 25 | 0 | declaration | function | `getToolsWithGrouping` |
| 34 | 0 | declaration | function | `getToolUseInfo` |
| 54 | 0 | declaration | export function | `applyGrouping` |
| 138 | 6 | function-valued constant | function constant | `toolUseId` |

### `utils/handlePromptSubmit.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `PromptInputMode` |
| 18 | 1 | type/type-alias | type | `QueuedCommand` |
| 35 | 0 | declaration | function | `exit` |
| 39 | 0 | type/type-alias | type | `BaseExecutionParams` |
| 61 | 1 | nested feature | object function property | `setUserInputOnProcessing` |
| 62 | 1 | nested feature | object function property | `setAbortController` |
| 73 | 1 | nested feature | object function property | `setAppState` |
| 81 | 0 | type/type-alias | type | `ExecuteUserInputParams` |
| 82 | 1 | nested feature | object function property | `resetHistory` |
| 83 | 1 | nested feature | object function property | `onInputChange` |
| 86 | 0 | type/type-alias | export type | `PromptInputHelpers` |
| 87 | 1 | nested feature | object function property | `setCursorOffset` |
| 88 | 1 | nested feature | object function property | `clearBuffer` |
| 89 | 1 | nested feature | object function property | `resetHistory` |
| 92 | 0 | type/type-alias | export type | `HandlePromptSubmitParams` |
| 98 | 1 | nested feature | object function property | `onInputChange` |
| 120 | 0 | declaration | export async function | `handlePromptSubmit` |
| 272 | 3 | function-valued constant | function constant | `onDone` |
| 396 | 0 | declaration | async function | `executeUserInput` |
| 422 | 1 | declaration | function | `makeContext` |

### `utils/hash.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `djb2Hash` |
| 19 | 0 | declaration | export function | `hashContent` |
| 34 | 0 | declaration | export function | `hashPair` |

### `utils/headlessProfiler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 27 | 0 | constant/internal value | constant | `DETAILED_PROFILING` |
| 31 | 0 | constant/internal value | constant | `STATSIG_SAMPLE_RATE` |
| 33 | 0 | constant/internal value | constant | `STATSIG_LOGGING_SAMPLED` |
| 37 | 0 | constant/internal value | constant | `SHOULD_PROFILE` |
| 40 | 0 | constant/internal value | constant | `MARK_PREFIX` |
| 43 | 0 | constant/internal value | constant | `currentTurnNumber` |
| 48 | 0 | declaration | function | `clearHeadlessMarks` |
| 62 | 0 | declaration | export function | `headlessProfilerStartTurn` |
| 83 | 0 | declaration | export function | `headlessProfilerCheckpoint` |
| 103 | 0 | declaration | export function | `logHeadlessProfilerTurn` |

### `utils/heapDumpService.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `HeapSpaceInfo` |
| 25 | 0 | type/type-alias | export type | `HeapDumpResult` |
| 36 | 0 | type/type-alias | export type | `MemoryDiagnostics` |
| 88 | 0 | declaration | export async function | `captureMemoryDiagnostics` |
| 106 | 1 | function-valued constant | function constant | `activeHandles` |
| 109 | 1 | function-valued constant | function constant | `activeRequests` |
| 132 | 1 | function-valued constant | function constant | `mbPerHour` |
| 221 | 0 | declaration | export async function | `performHeapDump` |
| 232 | 2 | function-valued constant | function constant | `toGB` |
| 284 | 0 | declaration | async function | `writeHeapSnapshot` |

### `utils/heatmap.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | export type | `HeatmapOptions` |
| 10 | 0 | type/type-alias | type | `Percentiles` |
| 19 | 0 | declaration | function | `calculatePercentiles` |
| 39 | 0 | declaration | export function | `generateHeatmap` |
| 168 | 0 | declaration | function | `getIntensity` |
| 181 | 0 | constant/internal value | constant | `claudeOrange` |
| 183 | 0 | declaration | function | `getHeatmapChar` |

### `utils/highlightMatch.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `highlightMatch` |

### `utils/hooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 56 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 68 | 1 | type/type-alias | type | `HookCallback` |
| 69 | 1 | type/type-alias | type | `HookCallbackMatcher` |
| 70 | 1 | type/type-alias | type | `PromptRequest` |
| 71 | 1 | type/type-alias | type | `PromptResponse` |
| 74 | 1 | type/type-alias | type | `PermissionRequestResult` |
| 158 | 1 | type/type-alias | type | `SessionDerivedHookMatcher` |
| 159 | 1 | type/type-alias | type | `FunctionHook` |
| 166 | 0 | constant/internal value | constant | `TOOL_HOOK_EXECUTION_TIMEOUT_MS` |
| 175 | 0 | constant/internal value | constant | `SESSION_END_HOOK_TIMEOUT_MS_DEFAULT` |
| 176 | 0 | declaration | export function | `getSessionEndHookTimeoutMs` |
| 184 | 0 | declaration | function | `executeInBackground` |
| 286 | 0 | declaration | export function | `shouldSkipHookDueToTrust` |
| 301 | 0 | declaration | export function | `createBaseHookInput` |
| 330 | 0 | type/interface | export interface | `HookBlockingError` |
| 336 | 0 | type/type-alias | export type | `ElicitationResponse` |
| 338 | 0 | type/interface | export interface | `HookResult` |
| 359 | 0 | type/type-alias | export type | `AggregatedHookResult` |
| 382 | 0 | declaration | function | `validateHookJson` |
| 399 | 0 | declaration | function | `parseHookOutput` |
| 453 | 0 | declaration | function | `parseHttpHookOutput` |
| 489 | 0 | declaration | function | `processHookJSONOutput` |
| 747 | 0 | declaration | async function | `execCommandHook` |
| 872 | 0 | constant/internal value | constant | `finalCommand` |
| 877 | 0 | constant/internal value | constant | `hookTimeoutMs` |
| 882 | 0 | constant/internal value | constant | `envVars` |
| 931 | 0 | constant/internal value | constant | `hookCwd` |
| 932 | 0 | function-valued constant | function constant | `safeCwd` |
| 988 | 0 | constant/internal value | constant | `hookTaskOutput` |
| 989 | 0 | constant/internal value | constant | `shellCommand` |
| 991 | 0 | constant/internal value | constant | `shellCommandTransferred` |
| 993 | 0 | constant/internal value | constant | `stdinWritten` |
| 1032 | 0 | constant/internal value | constant | `stdout` |
| 1033 | 0 | constant/internal value | constant | `stderr` |
| 1034 | 0 | constant/internal value | constant | `output` |
| 1040 | 0 | constant/internal value | constant | `initialResponseChecked` |
| 1050 | 0 | constant/internal value | constant | `childIsAsyncPromise` |
| 1062 | 0 | constant/internal value | constant | `processedPromptLines` |
| 1064 | 0 | constant/internal value | constant | `promptChain` |
| 1066 | 0 | constant/internal value | constant | `lineBuffer` |
| 1172 | 0 | constant/internal value | constant | `stopProgressInterval` |
| 1176 | 1 | nested feature | object function property | `getOutput` |
| 1181 | 0 | constant/internal value | constant | `stdoutEndPromise` |
| 1185 | 0 | constant/internal value | constant | `stderrEndPromise` |
| 1195 | 0 | constant/internal value | constant | `stdinWritePromise` |
| 1219 | 0 | constant/internal value | constant | `childErrorPromise` |
| 1225 | 0 | constant/internal value | constant | `childClosePromise` |
| 1346 | 0 | declaration | function | `matchesPattern` |
| 1383 | 0 | type/type-alias | type | `IfConditionMatcher` |
| 1390 | 0 | declaration | async function | `prepareIfConditionMatcher` |
| 1423 | 0 | type/type-alias | type | `FunctionHookMatcher` |
| 1432 | 0 | type/type-alias | type | `MatchedHook` |
| 1440 | 0 | declaration | function | `isInternalHook` |
| 1453 | 0 | declaration | function | `hookDedupKey` |
| 1461 | 0 | declaration | function | `getPluginHookCounts` |
| 1484 | 0 | declaration | function | `getHookTypeCounts` |
| 1492 | 0 | declaration | function | `getHooksConfig` |
| 1582 | 0 | declaration | function | `hasHookForEvent` |
| 1603 | 0 | declaration | export async function | `getMatchingHooks` |
| 1733 | 2 | function-valued constant | function constant | `getIfCondition` |
| 1831 | 3 | function-valued constant | function constant | `ifCondition` |
| 1882 | 0 | declaration | export function | `getPreToolHookBlockingMessage` |
| 1894 | 0 | declaration | export function | `getStopHookMessage` |
| 1903 | 0 | declaration | export function | `getTeammateIdleHookMessage` |
| 1914 | 0 | declaration | export function | `getTaskCreatedHookMessage` |
| 1925 | 0 | declaration | export function | `getTaskCompletedHookMessage` |
| 1936 | 0 | declaration | export function | `getUserPromptSubmitHookBlockingMessage` |
| 2128 | 1 | declaration | function | `getJsonInput` |
| 2974 | 0 | type/type-alias | export type | `HookOutsideReplResult` |
| 2983 | 0 | declaration | export function | `hasBlockingResult` |
| 3003 | 0 | declaration | async function | `executeHooksOutsideREPL` |
| 3570 | 0 | declaration | export async function | `executeNotificationHooks` |
| 3594 | 0 | declaration | export async function | `executeStopFailureHooks` |
| 3961 | 0 | declaration | export async function | `executePreCompactHooks` |
| 4034 | 0 | declaration | export async function | `executePostCompactHooks` |
| 4097 | 0 | declaration | export async function | `executeSessionEndHooks` |
| 4194 | 0 | type/type-alias | export type | `ConfigChangeSource` |
| 4214 | 0 | declaration | export async function | `executeConfigChangeHooks` |
| 4241 | 0 | declaration | async function | `executeEnvHooks` |
| 4260 | 0 | declaration | export function | `executeCwdChangedHooks` |
| 4278 | 0 | declaration | export function | `executeFileChangedHooks` |
| 4296 | 0 | type/type-alias | export type | `InstructionsLoadReason` |
| 4303 | 0 | type/type-alias | export type | `InstructionsMemoryType` |
| 4314 | 0 | declaration | export function | `hasInstructionsLoadedHook` |
| 4335 | 0 | declaration | export async function | `executeInstructionsLoadedHooks` |
| 4372 | 0 | type/type-alias | export type | `ElicitationHookResult` |
| 4378 | 0 | type/type-alias | export type | `ElicitationResultHookResult` |
| 4388 | 0 | declaration | function | `parseElicitationHookOutput` |
| 4470 | 0 | declaration | export async function | `executeElicitationHooks` |
| 4525 | 0 | declaration | export async function | `executeElicitationResultHooks` |
| 4584 | 0 | declaration | export async function | `executeStatusLineCommand` |
| 4675 | 0 | declaration | export async function | `executeFileSuggestionCommand` |
| 4740 | 0 | declaration | async function | `executeFunctionHook` |
| 4775 | 3 | function-valued constant | function constant | `onAbort` |
| 4840 | 0 | declaration | async function | `executeHookCallback` |
| 4910 | 0 | declaration | export function | `hasWorktreeCreateHook` |
| 4928 | 0 | declaration | export async function | `executeWorktreeCreateHook` |
| 4967 | 0 | declaration | export async function | `executeWorktreeRemoveHook` |
| 5005 | 0 | declaration | function | `getHookDefinitionsForTelemetry` |

### `utils/hooks/apiQueryHookHelper.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `ApiQueryHookContext` |
| 16 | 0 | type/type-alias | export type | `ApiQueryHookConfig` |
| 18 | 1 | nested feature | object function property | `shouldRun` |
| 21 | 1 | nested feature | object function property | `buildMessages` |
| 30 | 1 | nested feature | object function property | `parseResponse` |
| 37 | 1 | nested feature | object function property | `getModel` |
| 40 | 0 | type/type-alias | export type | `ApiQueryResult` |
| 56 | 0 | declaration | export function | `createApiQueryHook` |
| 92 | 5 | nested feature | object function property | `getToolPermissionContext` |

### `utils/hooks/AsyncHookRegistry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | export type | `PendingAsyncHook` |
| 24 | 1 | nested feature | object function property | `stopProgressInterval` |
| 28 | 0 | constant/internal value | constant | `pendingHooks` |
| 30 | 0 | declaration | export function | `registerPendingAsyncHook` |
| 59 | 2 | nested feature | object function property | `getOutput` |
| 85 | 0 | declaration | export function | `getPendingAsyncHooks` |
| 91 | 0 | declaration | async function | `finalizeHook` |
| 113 | 0 | declaration | export async function | `checkForAsyncHookResponses` |
| 146 | 2 | function-valued constant | function constant | `stdout` |
| 270 | 0 | declaration | export function | `removeDeliveredAsyncHooks` |
| 281 | 0 | declaration | export async function | `finalizePendingAsyncHooks` |
| 304 | 0 | declaration | export function | `clearAllAsyncHooks` |

### `utils/hooks/execAgentHook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | declaration | export async function | `execAgentHook` |
| 81 | 2 | function-valued constant | function constant | `onParentTimeout` |
| 136 | 4 | nested feature | object function property | `setInProgressToolUseIDs` |
| 137 | 4 | nested feature | method/function body | `getAppState` |

### `utils/hooks/execHttpHook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `DEFAULT_HTTP_HOOK_TIMEOUT_MS` |
| 21 | 0 | declaration | async function | `getSandboxProxyConfig` |
| 49 | 0 | declaration | function | `getHttpHookPolicy` |
| 64 | 0 | declaration | function | `urlMatchesPattern` |
| 76 | 0 | declaration | function | `sanitizeHeaderValue` |
| 89 | 0 | declaration | function | `interpolateEnvVars` |
| 123 | 0 | declaration | export async function | `execHttpHook` |
| 205 | 3 | nested feature | object function property | `validateStatus` |

### `utils/hooks/execPromptHook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | declaration | export async function | `execPromptHook` |
| 75 | 5 | nested feature | method/function body | `getToolPermissionContext` |

### `utils/hooks/fileChangedWatcher.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `HookOutsideReplResult` |
| 14 | 0 | constant/internal value | constant | `watcher` |
| 16 | 0 | constant/internal value | constant | `dynamicWatchPaths` |
| 17 | 0 | constant/internal value | constant | `dynamicWatchPathsSorted` |
| 18 | 0 | constant/internal value | constant | `initialized` |
| 19 | 0 | constant/internal value | constant | `hasEnvHooks` |
| 20 | 0 | constant/internal value | constant | `notifyCallback` |
| 22 | 0 | declaration | export function | `setEnvHookNotifier` |
| 28 | 0 | declaration | export function | `initializeFileChangedWatcher` |
| 48 | 0 | declaration | function | `resolveWatchPaths` |
| 51 | 1 | function-valued constant | function constant | `matchers` |
| 67 | 0 | declaration | function | `startWatching` |
| 80 | 0 | declaration | function | `handleFileEvent` |
| 108 | 0 | declaration | export function | `updateWatchPaths` |
| 122 | 0 | declaration | function | `restartWatching` |
| 133 | 0 | declaration | export async function | `onCwdChangedForHooks` |
| 177 | 0 | declaration | function | `dispose` |
| 189 | 0 | declaration | export function | `resetFileChangedWatcherForTesting` |

### `utils/hooks/hookEvents.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `ALWAYS_EMITTED_HOOK_EVENTS` |
| 20 | 0 | constant/internal value | constant | `MAX_PENDING_EVENTS` |
| 22 | 0 | type/type-alias | export type | `HookStartedEvent` |
| 29 | 0 | type/type-alias | export type | `HookProgressEvent` |
| 39 | 0 | type/type-alias | export type | `HookResponseEvent` |
| 51 | 0 | type/type-alias | export type | `HookExecutionEvent` |
| 55 | 0 | type/type-alias | export type | `HookEventHandler` |
| 57 | 0 | constant/internal value | constant | `pendingEvents` |
| 58 | 0 | constant/internal value | constant | `eventHandler` |
| 59 | 0 | constant/internal value | constant | `allHookEventsEnabled` |
| 61 | 0 | declaration | export function | `registerHookEventHandler` |
| 72 | 0 | declaration | function | `emit` |
| 83 | 0 | declaration | function | `shouldEmit` |
| 93 | 0 | declaration | export function | `emitHookStarted` |
| 108 | 0 | declaration | export function | `emitHookProgress` |
| 124 | 0 | declaration | export function | `startHookProgressInterval` |
| 128 | 1 | nested feature | object function property | `getOutput` |
| 153 | 0 | declaration | export function | `emitHookResponse` |
| 184 | 0 | declaration | export function | `setAllHookEventsEnabled` |
| 188 | 0 | declaration | export function | `clearHookEventState` |

### `utils/hooks/hookHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/exported value | export constant | `hookResponseSchema` |
| 30 | 0 | declaration | export function | `addArgumentsToPrompt` |
| 41 | 0 | declaration | export function | `createStructuredOutputTool` |
| 60 | 2 | nested feature | method/function body | `prompt` |
| 70 | 0 | declaration | export function | `registerStructuredOutputEnforcement` |

### `utils/hooks/hooksConfigManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 1 | type/type-alias | type | `IndividualHookConfig` |
| 11 | 0 | type/type-alias | export type | `MatcherMetadata` |
| 16 | 0 | type/type-alias | export type | `HookEventMetadata` |
| 26 | 0 | function-valued constant | export function constant | `getHookEventMetadata` |
| 270 | 0 | declaration | export function | `groupHooksByEventAndMatcher` |
| 368 | 0 | declaration | export function | `getSortedMatchersForEvent` |
| 380 | 0 | declaration | export function | `getHooksForMatcher` |
| 395 | 0 | declaration | export function | `getMatcherMetadata` |

### `utils/hooks/hooksConfigSnapshot.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `initialHooksConfig` |
| 18 | 0 | declaration | function | `getHooksFromAllowedSources` |
| 62 | 0 | declaration | export function | `shouldAllowManagedHooksOnly` |
| 83 | 0 | declaration | export function | `shouldDisableAllHooksIncludingManaged` |
| 95 | 0 | declaration | export function | `captureHooksConfigSnapshot` |
| 104 | 0 | declaration | export function | `updateHooksConfigSnapshot` |
| 119 | 0 | declaration | export function | `getHooksConfigFromSnapshot` |
| 130 | 0 | declaration | export function | `resetHooksConfigSnapshot` |

### `utils/hooks/hooksSettings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | export type | `HookSource` |
| 22 | 0 | type/interface | export interface | `IndividualHookConfig` |
| 33 | 0 | declaration | export function | `isHookEqual` |
| 43 | 1 | function-valued constant | function constant | `sameIf` |
| 68 | 0 | declaration | export function | `getHookDisplayText` |
| 92 | 0 | declaration | export function | `getAllHooks` |
| 163 | 0 | declaration | export function | `getHooksForEvent` |
| 170 | 0 | declaration | export function | `hookSourceDescriptionDisplayString` |

### `utils/hooks/postSamplingHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `REPLHookContext` |
| 20 | 0 | type/type-alias | export type | `PostSamplingHook` |
| 25 | 0 | constant/internal value | constant | `postSamplingHooks` |
| 31 | 0 | declaration | export function | `registerPostSamplingHook` |
| 38 | 0 | declaration | export function | `clearPostSamplingHooks` |
| 45 | 0 | declaration | export async function | `executePostSamplingHooks` |

### `utils/hooks/registerFrontmatterHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export function | `registerFrontmatterHooks` |

### `utils/hooks/registerSkillHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | declaration | export function | `registerSkillHooks` |

### `utils/hooks/sessionHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | type | `OnHookSuccess` |
| 15 | 0 | type/type-alias | export type | `FunctionHookCallback` |
| 24 | 0 | type/type-alias | export type | `FunctionHook` |
| 33 | 0 | type/type-alias | type | `SessionHookMatcher` |
| 42 | 0 | type/type-alias | export type | `SessionStore` |
| 62 | 0 | type/type-alias | export type | `SessionHooksState` |
| 68 | 0 | declaration | export function | `addSessionHook` |
| 93 | 0 | declaration | export function | `addFunctionHook` |
| 120 | 0 | declaration | export function | `removeFunctionHook` |
| 167 | 0 | declaration | function | `addHookToSession` |
| 225 | 0 | declaration | export function | `removeSessionHook` |
| 271 | 0 | type/type-alias | export type | `SessionDerivedHookMatcher` |
| 282 | 0 | declaration | function | `convertToHookMatchers` |
| 302 | 0 | declaration | export function | `getSessionHooks` |
| 332 | 0 | type/type-alias | type | `FunctionHookMatcher` |
| 345 | 0 | declaration | export function | `getSessionFunctionHooks` |
| 357 | 1 | function-valued constant | function constant | `extractFunctionHooks` |
| 397 | 0 | declaration | export function | `getSessionHookCallback` |
| 437 | 0 | declaration | export function | `clearSessionHooks` |

### `utils/hooks/skillImprovement.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 6 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 26 | 1 | type/type-alias | type | `ApiQueryHookConfig` |
| 31 | 0 | constant/internal value | constant | `TURN_BATCH_SIZE` |
| 33 | 0 | type/type-alias | export type | `SkillUpdate` |
| 39 | 0 | declaration | function | `formatRecentMessages` |
| 58 | 0 | declaration | function | `findProjectSkill` |
| 68 | 0 | declaration | function | `createSkillImprovementHook` |
| 75 | 2 | nested feature | method/function body | `shouldRun` |
| 94 | 2 | nested feature | method/function body | `buildMessages` |
| 134 | 2 | nested feature | method/function body | `parseResponse` |
| 146 | 2 | nested feature | method/function body | `logResult` |
| 175 | 0 | declaration | export function | `initSkillImprovement` |
| 188 | 0 | declaration | export async function | `applySkillImprovement` |
| 240 | 3 | nested feature | object function property | `getToolPermissionContext` |

### `utils/hooks/ssrfGuard.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 42 | 0 | declaration | export function | `isBlockedAddress` |
| 55 | 0 | declaration | function | `isBlockedV4` |
| 88 | 0 | declaration | function | `isBlockedV6` |
| 133 | 0 | declaration | function | `expandIPv6Groups` |
| 187 | 0 | declaration | function | `extractMappedIPv4` |
| 216 | 0 | declaration | export function | `ssrfGuardedLookup` |
| 285 | 0 | declaration | function | `ssrfError` |

### `utils/horizontalScroll.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | export type | `HorizontalScrollWindow` |
| 21 | 0 | declaration | export function | `calculateHorizontalScrollWindow` |
| 60 | 1 | declaration | function | `rangeWidth` |
| 71 | 1 | declaration | function | `getEffectiveWidth` |

### `utils/http.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | export function | `getUserAgent` |
| 37 | 0 | declaration | export function | `getMCPUserAgent` |
| 56 | 0 | declaration | export function | `getWebFetchUserAgent` |
| 60 | 0 | type/type-alias | export type | `AuthHeaders` |
| 69 | 0 | declaration | export function | `getAuthHeaders` |
| 115 | 0 | declaration | export async function | `withOAuth401Retry` |

### `utils/hyperlink.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/exported value | export constant | `OSC8_START` |
| 8 | 0 | constant/exported value | export constant | `OSC8_END` |
| 10 | 0 | type/type-alias | type | `HyperlinkOptions` |
| 24 | 0 | declaration | export function | `createHyperlink` |

### `utils/ide.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | constant/internal value | constant | `ideOnboardingDialog` |
| 49 | 0 | declaration | function | `isProcessRunning` |
| 61 | 0 | declaration | function | `makeAncestorPidLookup` |
| 73 | 0 | type/type-alias | type | `LockfileJsonContent` |
| 82 | 0 | type/type-alias | type | `IdeLockfileInfo` |
| 92 | 0 | type/type-alias | export type | `DetectedIDEInfo` |
| 102 | 0 | type/type-alias | export type | `IdeType` |
| 122 | 0 | type/type-alias | type | `IdeConfig` |
| 130 | 0 | constant/internal value | constant | `supportedIdeConfigs` |
| 259 | 0 | declaration | export function | `isVSCodeIde` |
| 265 | 0 | declaration | export function | `isJetBrainsIde` |
| 271 | 0 | function-valued constant | export function constant | `isSupportedVSCodeTerminal` |
| 275 | 0 | function-valued constant | export function constant | `isSupportedJetBrainsTerminal` |
| 279 | 0 | function-valued constant | export function constant | `isSupportedTerminal` |
| 287 | 0 | declaration | export function | `getTerminalIdeType` |
| 298 | 0 | declaration | export async function | `getSortedIdeLockfiles` |
| 346 | 0 | declaration | async function | `readIdeLockfile` |
| 402 | 0 | declaration | async function | `checkIdeConnection` |
| 440 | 0 | function-valued constant | async function constant | `getWindowsUserProfile` |
| 462 | 0 | declaration | export async function | `getIdeLockfilesPaths` |
| 522 | 0 | declaration | export async function | `cleanupStaleIdeLockfiles` |
| 583 | 0 | type/interface | export interface | `IDEExtensionInstallationStatus` |
| 590 | 0 | declaration | export async function | `maybeInstallIDEExtension` |
| 624 | 0 | constant/internal value | constant | `currentIDESearch` |
| 626 | 0 | declaration | export async function | `findAvailableIDE` |
| 664 | 0 | declaration | export async function | `detectIDEs` |
| 829 | 0 | declaration | export async function | `maybeNotifyIDEConnected` |
| 838 | 0 | declaration | export function | `hasAccessToIDEExtensionDiffFeature` |
| 847 | 0 | constant/internal value | constant | `EXTENSION_ID` |
| 852 | 0 | declaration | export async function | `isIDEExtensionInstalled` |
| 879 | 0 | declaration | async function | `installIDEExtension` |
| 913 | 0 | declaration | function | `getInstallationEnv` |
| 927 | 0 | declaration | function | `getClaudeCodeVersion` |
| 931 | 0 | declaration | async function | `getInstalledVSCodeExtensionVersion` |
| 951 | 0 | declaration | function | `getVSCodeIDECommandByParentProcess` |
| 1017 | 0 | declaration | async function | `getVSCodeIDECommand` |
| 1051 | 0 | declaration | export async function | `isCursorInstalled` |
| 1056 | 0 | declaration | export async function | `isWindsurfInstalled` |
| 1061 | 0 | declaration | export async function | `isVSCodeInstalled` |
| 1070 | 0 | constant/internal value | constant | `cachedRunningIDEs` |
| 1075 | 0 | declaration | async function | `detectRunningIDEsImpl` |
| 1154 | 0 | declaration | export async function | `detectRunningIDEs` |
| 1164 | 0 | declaration | export async function | `detectRunningIDEsCached` |
| 1175 | 0 | declaration | export function | `resetDetectRunningIDEs` |
| 1179 | 0 | declaration | export function | `getConnectedIdeName` |
| 1188 | 0 | declaration | export function | `getIdeClientName` |
| 1199 | 0 | constant/internal value | constant | `EDITOR_DISPLAY_NAMES` |
| 1214 | 0 | declaration | export function | `toIDEDisplayName` |
| 1244 | 0 | re-export | re-export | `callIdeRpc` |
| 1251 | 0 | declaration | export function | `getConnectedIdeClient` |
| 1270 | 0 | declaration | export async function | `closeOpenDiffs` |
| 1288 | 0 | declaration | export async function | `initializeIdeIntegration` |
| 1353 | 0 | function-valued constant | function constant | `detectHostIP` |
| 1392 | 0 | declaration | async function | `installFromArtifactory` |

### `utils/idePathConversion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/interface | export interface | `IDEPathConverter` |
| 13 | 1 | type member | interface/type method signature | `toLocalPath` |
| 19 | 1 | type member | interface/type method signature | `toIDEPath` |
| 25 | 0 | type/class | export class | `WindowsToWSLConverter` |
| 26 | 1 | nested feature | method/function body | `constructor` |
| 28 | 1 | nested feature | method/function body | `toLocalPath` |
| 58 | 1 | nested feature | method/function body | `toIDEPath` |
| 79 | 0 | declaration | export function | `checkWSLDistroMatch` |

### `utils/idleTimeout.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | export function | `createIdleTimeoutManager` |
| 12 | 1 | nested feature | object function property | `start` |
| 13 | 1 | nested feature | object function property | `stop` |
| 24 | 2 | nested feature | method/function body | `start` |
| 46 | 2 | nested feature | method/function body | `stop` |

### `utils/imagePaste.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `ImageDimensions` |
| 27 | 0 | type/type-alias | type | `SupportedPlatform` |
| 30 | 0 | constant/exported value | export constant | `PASTE_THRESHOLD` |
| 31 | 0 | declaration | function | `getClipboardCommands` |
| 87 | 0 | type/type-alias | export type | `ImageWithDimensions` |
| 96 | 0 | declaration | export async function | `hasImageInClipboard` |
| 124 | 0 | declaration | export async function | `getImageFromClipboard` |
| 244 | 0 | declaration | export async function | `getImagePathFromClipboard` |
| 270 | 0 | constant/exported value | export constant | `IMAGE_EXTENSION_REGEX` |
| 277 | 0 | declaration | function | `removeOuterQuotes` |
| 293 | 0 | declaration | function | `stripBackslashEscapes` |
| 324 | 0 | declaration | export function | `isImageFilePath` |
| 335 | 0 | declaration | export function | `asImageFilePath` |
| 351 | 0 | declaration | export async function | `tryReadImageFromPath` |

### `utils/imageResizer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `SharpFunction` |
| 15 | 1 | type/type-alias | type | `SharpInstance` |
| 22 | 0 | type/type-alias | type | `ImageMediaType` |
| 25 | 0 | constant/internal value | constant | `ERROR_TYPE_MODULE_LOAD` |
| 26 | 0 | constant/internal value | constant | `ERROR_TYPE_PROCESSING` |
| 27 | 0 | constant/internal value | constant | `ERROR_TYPE_UNKNOWN` |
| 28 | 0 | constant/internal value | constant | `ERROR_TYPE_PIXEL_LIMIT` |
| 29 | 0 | constant/internal value | constant | `ERROR_TYPE_MEMORY` |
| 30 | 0 | constant/internal value | constant | `ERROR_TYPE_TIMEOUT` |
| 31 | 0 | constant/internal value | constant | `ERROR_TYPE_VIPS` |
| 32 | 0 | constant/internal value | constant | `ERROR_TYPE_PERMISSION` |
| 37 | 0 | type/class | export class | `ImageResizeError` |
| 38 | 1 | nested feature | method/function body | `constructor` |
| 50 | 0 | declaration | function | `classifyImageError` |
| 130 | 0 | declaration | function | `hashString` |
| 138 | 0 | type/type-alias | export type | `ImageDimensions` |
| 145 | 0 | type/interface | export interface | `ResizeResult` |
| 151 | 0 | type/interface | interface | `ImageCompressionContext` |
| 159 | 0 | type/interface | interface | `CompressedImageResult` |
| 169 | 0 | declaration | export async function | `maybeResizeAndDownsampleImageBuffer` |
| 435 | 0 | type/interface | export interface | `ImageBlockWithDimensions` |
| 445 | 0 | declaration | export async function | `maybeResizeAndDownsampleImageBlock` |
| 498 | 0 | declaration | export async function | `compressImageBuffer` |
| 583 | 0 | declaration | export async function | `compressImageBufferWithTokenLimit` |
| 600 | 0 | declaration | export async function | `compressImageBlock` |
| 632 | 0 | declaration | function | `createCompressedImageResult` |
| 646 | 0 | declaration | async function | `tryProgressiveResizing` |
| 682 | 0 | declaration | function | `applyFormatOptimizations` |
| 702 | 0 | declaration | async function | `tryPalettePNG` |
| 725 | 0 | declaration | async function | `tryJPEGConversion` |
| 745 | 0 | declaration | async function | `createUltraCompressedJPEG` |
| 769 | 0 | declaration | export function | `detectImageFormatFromBuffer` |
| 819 | 0 | declaration | export function | `detectImageFormatFromBase64` |
| 835 | 0 | declaration | export function | `createImageMetadataText` |

### `utils/imageStore.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `IMAGE_STORE_DIR` |
| 10 | 0 | constant/internal value | constant | `MAX_STORED_IMAGE_PATHS` |
| 13 | 0 | constant/internal value | constant | `storedImagePaths` |
| 18 | 0 | declaration | function | `getImageStoreDir` |
| 25 | 0 | declaration | async function | `ensureImageStoreDir` |
| 33 | 0 | declaration | function | `getImagePath` |
| 41 | 0 | declaration | export function | `cacheImagePath` |
| 54 | 0 | declaration | export async function | `storeImage` |
| 84 | 0 | declaration | export async function | `storeImages` |
| 104 | 0 | declaration | export function | `getStoredImagePath` |
| 111 | 0 | declaration | export function | `clearStoredImagePaths` |
| 115 | 0 | declaration | function | `evictOldestIfAtCap` |
| 129 | 0 | declaration | export async function | `cleanupOldImageCaches` |

### `utils/imageValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `OversizedImage` |
| 16 | 0 | type/class | export class | `ImageSizeError` |
| 17 | 1 | nested feature | method/function body | `constructor` |
| 40 | 0 | declaration | function | `isBase64ImageBlock` |
| 65 | 0 | declaration | export function | `validateImagesForAPI` |

### `utils/immediateCommand.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `shouldInferenceConfigCommandBeImmediate` |

### `utils/ink.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AgentColorName` |
| 7 | 0 | constant/internal value | constant | `DEFAULT_AGENT_THEME_COLOR` |
| 15 | 0 | declaration | export function | `toInkColor` |

### `utils/inProcessTeammateHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `InProcessTeammateTaskState` |
| 21 | 1 | type/type-alias | type | `PlanApprovalResponseMessage` |
| 24 | 0 | type/type-alias | type | `SetAppState` |
| 33 | 0 | declaration | export function | `findInProcessTeammateTaskId` |
| 55 | 0 | declaration | export function | `setAwaitingPlanApproval` |
| 77 | 0 | declaration | export function | `handlePlanApprovalResponse` |
| 97 | 0 | declaration | export function | `isPermissionRelatedResponse` |

### `utils/intl.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `graphemeSegmenter` |
| 11 | 0 | constant/internal value | constant | `wordSegmenter` |
| 13 | 0 | declaration | export function | `getGraphemeSegmenter` |
| 26 | 0 | declaration | export function | `firstGrapheme` |
| 37 | 0 | declaration | export function | `lastGrapheme` |
| 46 | 0 | declaration | export function | `getWordSegmenter` |
| 54 | 0 | constant/internal value | constant | `rtfCache` |
| 56 | 0 | declaration | export function | `getRelativeTimeFormat` |
| 70 | 0 | constant/internal value | constant | `cachedTimeZone` |
| 72 | 0 | declaration | export function | `getTimeZone` |
| 82 | 0 | constant/internal value | constant | `cachedSystemLocaleLanguage` |
| 84 | 0 | declaration | export function | `getSystemLocaleLanguage` |

### `utils/iTermBackup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `markITerm2SetupComplete` |
| 14 | 0 | declaration | function | `getIterm2RecoveryInfo` |
| 25 | 0 | declaration | function | `getITerm2PlistPath` |
| 34 | 0 | type/type-alias | type | `RestoreResult` |
| 43 | 0 | declaration | export async function | `checkAndRestoreITerm2Backup` |

### `utils/jetbrains.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `PLUGIN_PREFIX` |
| 9 | 0 | constant/internal value | constant | `ideNameToDirMap` |
| 29 | 0 | declaration | function | `buildCommonPluginDirectoryPaths` |
| 85 | 0 | declaration | async function | `detectPluginDirectories` |
| 134 | 0 | declaration | export async function | `isJetBrainsPluginInstalled` |
| 150 | 0 | constant/internal value | constant | `pluginInstalledCache` |
| 151 | 0 | constant/internal value | constant | `pluginInstalledPromiseCache` |
| 153 | 0 | declaration | async function | `isJetBrainsPluginInstalledMemoized` |
| 171 | 0 | declaration | export async function | `isJetBrainsPluginInstalledCached` |
| 187 | 0 | declaration | export function | `isJetBrainsPluginInstalledCachedSync` |

### `utils/json.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/type-alias | type | `CachedParse` |
| 29 | 0 | constant/internal value | constant | `PARSE_CACHE_MAX_KEY_BYTES` |
| 31 | 0 | declaration | function | `parseJSONUncached` |
| 42 | 0 | constant/internal value | constant | `parseJSONCached` |
| 45 | 0 | constant/exported value | export constant | `safeParseJSON` |
| 46 | 0 | declaration | function | `safeParseJSON` |
| 65 | 0 | declaration | export function | `safeParseJSONC` |
| 89 | 0 | type/type-alias | type | `BunJSONLParseChunk` |
| 94 | 0 | function-valued constant | function constant | `bunJSONLParse` |
| 102 | 0 | declaration | function | `parseJSONLBun` |
| 129 | 0 | declaration | function | `parseJSONLBuffer` |
| 155 | 0 | declaration | function | `parseJSONLString` |
| 182 | 0 | declaration | export function | `parseJSONL` |
| 192 | 0 | constant/internal value | constant | `MAX_JSONL_READ_BYTES` |
| 201 | 0 | declaration | export async function | `readJSONLFile` |
| 228 | 0 | declaration | export function | `addItemToJSONCArray` |

### `utils/jsonRead.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `UTF8_BOM` |
| 14 | 0 | declaration | export function | `stripBOM` |

### `utils/keyboardShortcuts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `MACOS_OPTION_SPECIAL_CHARS` |
| 10 | 0 | declaration | export function | `isMacosOptionChar` |

### `utils/lazySchema.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `lazySchema` |

### `utils/listSessionsImpl.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | type/type-alias | export type | `SessionInfo` |
| 47 | 0 | type/type-alias | export type | `ListSessionsOptions` |
| 79 | 0 | declaration | export function | `parseSessionInfoFromLite` |
| 156 | 0 | type/type-alias | type | `Candidate` |
| 169 | 0 | declaration | export async function | `listCandidates` |
| 204 | 0 | declaration | async function | `readCandidate` |
| 224 | 0 | constant/internal value | constant | `READ_BATCH_SIZE` |
| 230 | 0 | declaration | function | `compareDesc` |
| 235 | 0 | declaration | async function | `applySortAndLimit` |
| 278 | 0 | declaration | async function | `readAllAndSort` |
| 309 | 0 | declaration | async function | `gatherProjectCandidates` |
| 406 | 0 | declaration | async function | `gatherAllCandidates` |
| 439 | 0 | declaration | export async function | `listSessionsImpl` |
| 446 | 1 | function-valued constant | function constant | `doStat` |

### `utils/localInstaller.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | function | `getLocalInstallDir` |
| 22 | 0 | declaration | export function | `getLocalClaudePath` |
| 29 | 0 | declaration | export function | `isRunningFromLocalInstallation` |
| 38 | 0 | declaration | async function | `writeIfMissing` |
| 56 | 0 | declaration | export async function | `ensureLocalPackageEnvironment` |
| 97 | 0 | declaration | export async function | `installOrUpdateClaudePackage` |
| 144 | 0 | declaration | export async function | `localInstallationExists` |
| 156 | 0 | declaration | export function | `getShellType` |

### `utils/lockfile.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | type | `Lockfile` |
| 18 | 0 | declaration | function | `getLockfile` |
| 26 | 0 | declaration | export function | `lock` |
| 33 | 0 | declaration | export function | `lockSync` |
| 37 | 0 | declaration | export function | `unlock` |
| 41 | 0 | declaration | export function | `check` |

### `utils/log.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `LogOption` |
| 14 | 1 | type/type-alias | type | `SerializedMessage` |
| 30 | 0 | declaration | export function | `getLogDisplayTitle` |
| 60 | 0 | declaration | export function | `dateToFilename` |
| 66 | 0 | constant/internal value | constant | `MAX_IN_MEMORY_ERRORS` |
| 67 | 0 | constant/internal value | constant | `inMemoryErrorLog` |
| 69 | 0 | declaration | function | `addToInMemoryErrorLog` |
| 82 | 0 | type/type-alias | export type | `ErrorLogSink` |
| 83 | 1 | nested feature | object function property | `logError` |
| 84 | 1 | nested feature | object function property | `logMCPError` |
| 85 | 1 | nested feature | object function property | `logMCPDebug` |
| 86 | 1 | nested feature | object function property | `getErrorsPath` |
| 87 | 1 | nested feature | object function property | `getMCPLogsPath` |
| 91 | 0 | type/type-alias | type | `QueuedErrorEvent` |
| 96 | 0 | constant/internal value | constant | `errorQueue` |
| 99 | 0 | constant/internal value | constant | `errorLogSink` |
| 109 | 0 | declaration | export function | `attachErrorLogSink` |
| 154 | 0 | function-valued constant | function constant | `isHardFailMode` |
| 158 | 0 | declaration | export function | `logError` |
| 201 | 0 | declaration | export function | `getInMemoryErrors` |
| 209 | 0 | declaration | export function | `loadErrorLogs` |
| 218 | 0 | declaration | export async function | `getErrorLogByIndex` |
| 231 | 0 | declaration | async function | `loadLogList` |
| 285 | 0 | declaration | function | `parseISOString` |
| 300 | 0 | declaration | export function | `logMCPError` |
| 314 | 0 | declaration | export function | `logMCPDebug` |
| 331 | 0 | declaration | export function | `captureAPIRequest` |
| 358 | 0 | declaration | export function | `_resetErrorLogForTesting` |

### `utils/logoV2Utils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `MAX_LEFT_WIDTH` |
| 19 | 0 | constant/internal value | constant | `MAX_USERNAME_LENGTH` |
| 20 | 0 | constant/internal value | constant | `BORDER_PADDING` |
| 21 | 0 | constant/internal value | constant | `DIVIDER_WIDTH` |
| 22 | 0 | constant/internal value | constant | `CONTENT_PADDING` |
| 24 | 0 | type/type-alias | export type | `LayoutMode` |
| 26 | 0 | type/type-alias | export type | `LayoutDimensions` |
| 35 | 0 | declaration | export function | `getLayoutMode` |
| 43 | 0 | declaration | export function | `calculateLayoutDimensions` |
| 80 | 0 | declaration | export function | `calculateOptimalLeftWidth` |
| 97 | 0 | declaration | export function | `formatWelcomeMessage` |
| 108 | 0 | declaration | export function | `truncatePath` |
| 183 | 0 | constant/internal value | constant | `cachedActivity` |
| 184 | 0 | constant/internal value | constant | `cachePromise` |
| 189 | 0 | declaration | export async function | `getRecentActivity` |
| 224 | 0 | declaration | export function | `getRecentActivitySync` |
| 231 | 0 | declaration | export function | `formatReleaseNoteForDisplay` |
| 242 | 0 | declaration | export function | `getLogoDisplayData` |
| 272 | 0 | declaration | export function | `formatModelAndBilling` |
| 312 | 0 | declaration | export function | `getRecentReleaseNotesSync` |

### `utils/mailbox.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | type/type-alias | export type | `MessageSource` |
| 5 | 0 | type/type-alias | export type | `Message` |
| 14 | 0 | type/type-alias | type | `Waiter` |
| 15 | 1 | nested feature | object function property | `fn` |
| 16 | 1 | nested feature | object function property | `resolve` |
| 19 | 0 | type/class | export class | `Mailbox` |
| 25 | 1 | method/accessor | get accessor | `length` |
| 29 | 1 | method/accessor | get accessor | `revision` |
| 33 | 1 | nested feature | method/function body | `send` |
| 48 | 1 | nested feature | method/function body | `poll` |
| 54 | 1 | nested feature | method/function body | `receive` |
| 70 | 1 | nested feature | method/function body | `notify` |

### `utils/managedEnv.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | function | `withoutSSHTunnelVars` |
| 45 | 0 | declaration | function | `withoutHostManagedProviderVars` |
| 71 | 0 | declaration | function | `withoutCcdSpawnEnvKeys` |
| 85 | 0 | declaration | function | `filterSettingsEnv` |
| 105 | 0 | constant/internal value | constant | `TRUSTED_SETTING_SOURCES` |
| 124 | 0 | declaration | export function | `applySafeConfigEnvironmentVariables` |
| 187 | 0 | declaration | export function | `applyConfigEnvironmentVariables` |

### `utils/managedEnvConstants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/internal value | constant | `PROVIDER_MANAGED_ENV_VARS` |
| 58 | 0 | constant/internal value | constant | `PROVIDER_MANAGED_ENV_PREFIXES` |
| 64 | 0 | declaration | export function | `isProviderManagedEnvVar` |
| 75 | 0 | constant/exported value | export constant | `DANGEROUS_SHELL_SETTINGS` |
| 108 | 0 | constant/exported value | export constant | `SAFE_ENV_VARS` |

### `utils/markdown.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `EOL` |
| 19 | 0 | constant/internal value | constant | `markedConfigured` |
| 21 | 0 | declaration | export function | `configureMarked` |
| 29 | 3 | nested feature | method/function body | `del` |
| 36 | 0 | declaration | export function | `applyMarkdown` |
| 49 | 0 | declaration | export function | `formatToken` |
| 59 | 3 | function-valued constant | function constant | `inner` |
| 149 | 3 | function-valued constant | function constant | `linkText` |
| 209 | 3 | declaration | function | `getDisplayText` |
| 289 | 0 | constant/internal value | constant | `ISSUE_REF_PATTERN` |
| 295 | 0 | declaration | function | `linkifyIssueReferences` |
| 310 | 0 | declaration | function | `numberToLetter` |
| 320 | 0 | constant/internal value | constant | `ROMAN_VALUES` |
| 336 | 0 | declaration | function | `numberToRoman` |
| 347 | 0 | declaration | function | `getListNumber` |
| 366 | 0 | declaration | export function | `padAligned` |

### `utils/markdownConfigLoader.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 23 | 1 | type/type-alias | type | `SettingSource` |
| 29 | 0 | constant/exported value | export constant | `CLAUDE_CONFIG_DIRECTORIES` |
| 38 | 0 | type/type-alias | export type | `ClaudeConfigDirectory` |
| 40 | 0 | type/type-alias | export type | `MarkdownFile` |
| 52 | 0 | declaration | export function | `extractDescriptionFromMarkdown` |
| 77 | 0 | declaration | function | `parseToolListString` |
| 113 | 0 | declaration | export function | `parseAgentToolsFromFrontmatter` |
| 132 | 0 | declaration | export function | `parseSlashCommandToolsFromFrontmatter` |
| 159 | 0 | declaration | async function | `getFileIdentity` |
| 191 | 0 | declaration | function | `resolveStopBoundary` |
| 234 | 0 | declaration | export function | `getProjectDirsUpToHome` |
| 297 | 0 | function-valued constant | export function constant | `loadMarkdownFilesForSubdir` |
| 451 | 0 | declaration | async function | `findMarkdownFilesNative` |
| 458 | 1 | declaration | async function | `walk` |
| 546 | 0 | declaration | async function | `loadMarkdownFiles` |

### `utils/mcp/dateTimeParser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `DateTimeParseResult` |
| 23 | 0 | declaration | export async function | `parseNaturalLanguageDateTime` |
| 117 | 0 | declaration | export function | `looksLikeISO8601` |

### `utils/mcp/elicitationValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | export type | `ValidationResult` |
| 21 | 0 | constant/internal value | constant | `STRING_FORMATS` |
| 43 | 0 | function-valued constant | export function constant | `isEnumSchema` |
| 52 | 0 | declaration | export function | `isMultiSelectEnumSchema` |
| 67 | 0 | declaration | export function | `getMultiSelectValues` |
| 80 | 0 | declaration | export function | `getMultiSelectLabels` |
| 93 | 0 | declaration | export function | `getMultiSelectLabel` |
| 104 | 0 | declaration | export function | `getEnumValues` |
| 117 | 0 | declaration | export function | `getEnumLabels` |
| 130 | 0 | declaration | export function | `getEnumLabel` |
| 135 | 0 | declaration | function | `getZodSchema` |
| 187 | 2 | function-valued constant | function constant | `formatNum` |
| 225 | 0 | declaration | export function | `validateElicitationInput` |
| 245 | 0 | function-valued constant | function constant | `hasStringFormat` |
| 258 | 0 | declaration | export function | `getFormatHint` |
| 272 | 2 | function-valued constant | function constant | `formatNum` |
| 293 | 0 | declaration | export function | `isDateTimeSchema` |
| 307 | 0 | declaration | export async function | `validateElicitationInputAsync` |

### `utils/mcpInstructionsDelta.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `McpInstructionsDelta` |
| 24 | 0 | type/type-alias | export type | `ClientSideInstruction` |
| 37 | 0 | declaration | export function | `isMcpInstructionsDeltaEnabled` |
| 55 | 0 | declaration | export function | `getMcpInstructionsDelta` |

### `utils/mcpOutputStorage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 16 | 0 | declaration | export function | `getFormatDescription` |
| 39 | 0 | declaration | export function | `getLargeOutputInstructions` |
| 66 | 0 | declaration | export function | `extensionForMimeType` |
| 69 | 1 | function-valued constant | function constant | `mt` |
| 125 | 0 | declaration | export function | `isBinaryContentType` |
| 127 | 1 | function-valued constant | function constant | `mt` |
| 138 | 0 | type/type-alias | export type | `PersistBinaryResult` |
| 148 | 0 | declaration | export async function | `persistBinaryContent` |
| 181 | 0 | declaration | export function | `getBinaryBlobSavedMessage` |

### `utils/mcpValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/exported value | export constant | `MCP_TOKEN_COUNT_THRESHOLD_FACTOR` |
| 15 | 0 | constant/exported value | export constant | `IMAGE_TOKEN_ESTIMATE` |
| 16 | 0 | constant/internal value | constant | `DEFAULT_MAX_MCP_OUTPUT_TOKENS` |
| 26 | 0 | declaration | export function | `getMaxMcpOutputTokens` |
| 49 | 0 | type/type-alias | export type | `MCPToolResult` |
| 51 | 0 | declaration | function | `isTextBlock` |
| 55 | 0 | declaration | function | `isImageBlock` |
| 59 | 0 | declaration | export function | `getContentSizeEstimate` |
| 77 | 0 | declaration | function | `getMaxMcpOutputChars` |
| 81 | 0 | declaration | function | `getTruncationMessage` |
| 87 | 0 | declaration | function | `truncateString` |
| 94 | 0 | declaration | async function | `truncateContentBlocks` |
| 151 | 0 | declaration | export async function | `mcpContentNeedsTruncation` |
| 180 | 0 | declaration | export async function | `truncateMcpContent` |
| 200 | 0 | declaration | export async function | `truncateMcpContentIfNeeded` |

### `utils/mcpWebSocketTransport.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `JSONRPCMessage` |
| 12 | 0 | constant/internal value | constant | `WS_CONNECTING` |
| 13 | 0 | constant/internal value | constant | `WS_OPEN` |
| 16 | 0 | type/type-alias | type | `WebSocketLike` |
| 18 | 1 | type member | interface/type method signature | `close` |
| 19 | 1 | type member | interface/type method signature | `send` |
| 22 | 0 | type/class | export class | `WebSocketTransport` |
| 27 | 1 | nested feature | method/function body | `constructor` |
| 33 | 4 | function-valued constant | function constant | `onOpen` |
| 38 | 4 | function-valued constant | function constant | `onError` |
| 117 | 1 | nested feature | method/function body | `handleError` |
| 123 | 1 | nested feature | method/function body | `handleCloseCleanup` |
| 142 | 1 | nested feature | method/function body | `start` |
| 159 | 1 | nested feature | method/function body | `close` |
| 173 | 1 | nested feature | method/function body | `send` |

### `utils/memoize.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | type | `CacheEntry` |
| 11 | 0 | type/type-alias | type | `MemoizedFunction` |
| 14 | 2 | nested feature | object function property | `clear` |
| 18 | 0 | type/type-alias | type | `LRUMemoizedFunction` |
| 21 | 2 | nested feature | object function property | `clear` |
| 22 | 2 | nested feature | object function property | `size` |
| 23 | 2 | nested feature | object function property | `delete` |
| 24 | 2 | nested feature | object function property | `get` |
| 25 | 2 | nested feature | object function property | `has` |
| 40 | 0 | declaration | export function | `memoizeWithTTL` |
| 46 | 1 | function-valued constant | function constant | `memoized` |
| 103 | 2 | nested feature | object function property | `clear` |
| 120 | 0 | declaration | export function | `memoizeWithTTLAsync` |
| 134 | 1 | function-valued constant | async function constant | `memoized` |
| 211 | 2 | nested feature | object function property | `clear` |
| 234 | 0 | declaration | export function | `memoizeWithLRU` |
| 246 | 1 | function-valued constant | function constant | `memoized` |
| 260 | 2 | nested feature | object function property | `clear` |
| 261 | 2 | nested feature | object function property | `size` |
| 262 | 2 | nested feature | object function property | `delete` |
| 264 | 2 | nested feature | object function property | `get` |
| 265 | 2 | nested feature | object function property | `has` |

### `utils/memory/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `MEMORY_TYPE_VALUES` |
| 12 | 0 | type/type-alias | export type | `MemoryType` |

### `utils/memory/versions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `projectIsInGitRepo` |

### `utils/memoryFileDetection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `teamMemPaths` |
| 22 | 0 | constant/internal value | constant | `IS_WINDOWS` |
| 25 | 0 | declaration | function | `toPosix` |
| 31 | 0 | declaration | function | `toComparable` |
| 40 | 0 | declaration | export function | `detectSessionFileType` |
| 65 | 0 | declaration | export function | `detectSessionPatternType` |
| 87 | 0 | declaration | export function | `isAutoMemFile` |
| 94 | 0 | type/type-alias | export type | `MemoryScope` |
| 106 | 0 | declaration | export function | `memoryScopeForPath` |
| 119 | 0 | declaration | function | `isAgentMemFile` |
| 133 | 0 | declaration | export function | `isAutoManagedMemoryFile` |
| 152 | 0 | declaration | export function | `isMemoryDirectory` |
| 215 | 0 | declaration | export function | `isShellCommandTargetingMemory` |
| 277 | 0 | declaration | export function | `isAutoManagedMemoryPattern` |

### `utils/messagePredicates.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `isHumanTurn` |

### `utils/messageQueueManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | type/type-alias | export type | `SetAppState` |
| 28 | 0 | declaration | function | `logOperation` |
| 53 | 0 | constant/internal value | constant | `commandQueue` |
| 55 | 0 | constant/internal value | constant | `snapshot` |
| 56 | 0 | constant/internal value | constant | `queueChanged` |
| 58 | 0 | declaration | function | `notifySubscribers` |
| 71 | 0 | constant/exported value | export constant | `subscribeToCommandQueue` |
| 78 | 0 | declaration | export function | `getCommandQueueSnapshot` |
| 90 | 0 | declaration | export function | `getCommandQueue` |
| 97 | 0 | declaration | export function | `getCommandQueueLength` |
| 104 | 0 | declaration | export function | `hasCommandsInQueue` |
| 113 | 0 | declaration | export function | `recheckCommandQueue` |
| 128 | 0 | declaration | export function | `enqueue` |
| 142 | 0 | declaration | export function | `enqueuePendingNotification` |
| 151 | 0 | constant/internal value | constant | `PRIORITY_ORDER` |
| 167 | 0 | declaration | export function | `dequeue` |
| 199 | 0 | declaration | export function | `dequeueAll` |
| 219 | 0 | declaration | export function | `peek` |
| 244 | 0 | declaration | export function | `dequeueAllMatching` |
| 273 | 0 | declaration | export function | `remove` |
| 298 | 0 | declaration | export function | `removeByFilter` |
| 322 | 0 | declaration | export function | `clearCommandQueue` |
| 334 | 0 | declaration | export function | `resetCommandQueue` |
| 343 | 0 | constant/internal value | constant | `NON_EDITABLE_MODES` |
| 347 | 0 | declaration | export function | `isPromptInputModeEditable` |
| 359 | 0 | declaration | export function | `isQueuedCommandEditable` |
| 368 | 0 | declaration | export function | `isQueuedCommandVisible` |
| 382 | 0 | declaration | function | `extractTextFromValue` |
| 390 | 0 | declaration | function | `extractImagesFromValue` |
| 415 | 0 | type/type-alias | export type | `PopAllEditableResult` |
| 428 | 0 | declaration | export function | `popAllEditable` |
| 491 | 0 | constant/exported value | export constant | `subscribeToPendingNotifications` |
| 494 | 0 | declaration | export function | `getPendingNotificationsSnapshot` |
| 499 | 0 | constant/exported value | export constant | `hasPendingNotifications` |
| 502 | 0 | constant/exported value | export constant | `getPendingNotificationsCount` |
| 505 | 0 | constant/exported value | export constant | `recheckPendingNotifications` |
| 508 | 0 | declaration | export function | `dequeuePendingNotification` |
| 513 | 0 | constant/exported value | export constant | `resetPendingNotifications` |
| 516 | 0 | constant/exported value | export constant | `clearPendingNotifications` |
| 525 | 0 | declaration | export function | `getCommandsByMaxPriority` |
| 541 | 0 | declaration | export function | `isSlashCommand` |

### `utils/messages.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 78 | 1 | type/type-alias | type | `Attachment` |
| 79 | 1 | type/type-alias | type | `HookAttachment` |
| 80 | 1 | type/type-alias | type | `HookPermissionDecisionAttachment` |
| 89 | 0 | type/type-alias | type | `HookAttachmentWithName` |
| 134 | 1 | type/type-alias | type | `Tool` |
| 135 | 1 | type/type-alias | type | `Tools` |
| 140 | 1 | type/type-alias | type | `Output` |
| 166 | 0 | declaration | function | `getTeammateMailbox` |
| 176 | 0 | constant/internal value | constant | `MEMORY_CORRECTION_HINT` |
| 179 | 0 | constant/internal value | constant | `TOOL_REFERENCE_TURN_BOUNDARY` |
| 185 | 0 | declaration | export function | `withMemoryCorrectionHint` |
| 200 | 0 | declaration | export function | `deriveShortMessageId` |
| 207 | 0 | constant/exported value | export constant | `INTERRUPT_MESSAGE` |
| 208 | 0 | constant/exported value | export constant | `INTERRUPT_MESSAGE_FOR_TOOL_USE` |
| 210 | 0 | constant/exported value | export constant | `CANCEL_MESSAGE` |
| 212 | 0 | constant/exported value | export constant | `REJECT_MESSAGE` |
| 214 | 0 | constant/exported value | export constant | `REJECT_MESSAGE_WITH_REASON_PREFIX` |
| 216 | 0 | constant/exported value | export constant | `SUBAGENT_REJECT_MESSAGE` |
| 218 | 0 | constant/exported value | export constant | `SUBAGENT_REJECT_MESSAGE_WITH_REASON_PREFIX` |
| 220 | 0 | constant/exported value | export constant | `PLAN_REJECTION_PREFIX` |
| 226 | 0 | constant/exported value | export constant | `DENIAL_WORKAROUND_GUIDANCE` |
| 234 | 0 | declaration | export function | `AUTO_REJECT_MESSAGE` |
| 237 | 0 | declaration | export function | `DONT_ASK_REJECT_MESSAGE` |
| 240 | 0 | constant/exported value | export constant | `NO_RESPONSE_REQUESTED` |
| 246 | 0 | constant/exported value | export constant | `SYNTHETIC_TOOL_RESULT_PLACEHOLDER` |
| 250 | 0 | constant/internal value | constant | `AUTO_MODE_REJECTION_PREFIX` |
| 257 | 0 | declaration | export function | `isClassifierDenial` |
| 267 | 0 | declaration | export function | `buildYoloRejectionMessage` |
| 288 | 0 | declaration | export function | `buildClassifierUnavailableMessage` |
| 300 | 0 | constant/exported value | export constant | `SYNTHETIC_MODEL` |
| 302 | 0 | constant/exported value | export constant | `SYNTHETIC_MESSAGES` |
| 310 | 0 | declaration | export function | `isSyntheticMessage` |
| 321 | 0 | declaration | function | `isSyntheticApiErrorMessage` |
| 331 | 0 | declaration | export function | `getLastAssistantMessage` |
| 341 | 0 | declaration | export function | `hasToolCallsInLastAssistantTurn` |
| 355 | 0 | declaration | function | `baseCreateAssistantMessage` |
| 411 | 0 | declaration | export function | `createAssistantMessage` |
| 435 | 0 | declaration | export function | `createAssistantAPIErrorMessage` |
| 460 | 0 | declaration | export function | `createUserMessage` |
| 525 | 0 | declaration | export function | `prepareUserContent` |
| 545 | 0 | declaration | export function | `createUserInterruptionMessage` |
| 566 | 0 | declaration | export function | `createSyntheticUserCaveatMessage` |
| 576 | 0 | declaration | export function | `formatCommandInputTags` |
| 590 | 0 | declaration | export function | `createModelSwitchBreadcrumbs` |
| 603 | 0 | declaration | export function | `createProgressMessage` |
| 622 | 0 | declaration | export function | `createToolResultStopMessage` |
| 633 | 0 | declaration | export function | `extractTag` |
| 689 | 0 | declaration | export function | `isNotEmptyMessage` |
| 725 | 0 | declaration | export function | `deriveUUID` |
| 731 | 0 | declaration | export function | `normalizeMessages` |
| 734 | 0 | declaration | export function | `normalizeMessages` |
| 737 | 0 | declaration | export function | `normalizeMessages` |
| 740 | 0 | declaration | export function | `normalizeMessages` |
| 741 | 0 | declaration | export function | `normalizeMessages` |
| 825 | 0 | type/type-alias | type | `ToolUseRequestMessage` |
| 829 | 0 | declaration | export function | `isToolUseRequestMessage` |
| 839 | 0 | type/type-alias | type | `ToolUseResultMessage` |
| 843 | 0 | declaration | export function | `isToolUseResultMessage` |
| 855 | 0 | declaration | export function | `reorderMessagesInUI` |
| 1028 | 0 | declaration | function | `isHookAttachmentMessage` |
| 1044 | 0 | declaration | function | `getInProgressHookCount` |
| 1059 | 0 | declaration | function | `getResolvedHookCount` |
| 1079 | 0 | declaration | export function | `hasUnresolvedHooks` |
| 1098 | 0 | declaration | export function | `getToolResultIDs` |
| 1115 | 0 | declaration | export function | `getSiblingToolUseIDs` |
| 1146 | 0 | type/type-alias | export type | `MessageLookups` |
| 1170 | 0 | declaration | export function | `buildMessageLookups` |
| 1278 | 3 | function-valued constant | function constant | `hookName` |
| 1322 | 4 | function-valued constant | function constant | `id` |
| 1343 | 0 | constant/exported value | export constant | `EMPTY_LOOKUPS` |
| 1362 | 0 | constant/exported value | export constant | `EMPTY_STRING_SET` |
| 1373 | 0 | declaration | export function | `buildSubagentLookups` |
| 1421 | 0 | declaration | export function | `getSiblingToolUseIDsFromLookup` |
| 1435 | 0 | declaration | export function | `getProgressMessagesFromLookup` |
| 1449 | 0 | declaration | export function | `hasUnresolvedHooksFromLookup` |
| 1461 | 0 | declaration | export function | `getToolUseIDs` |
| 1481 | 0 | declaration | export function | `reorderAttachmentsForAPI` |
| 1529 | 0 | declaration | export function | `isSystemLocalCommandMessage` |
| 1541 | 0 | declaration | function | `stripUnavailableToolReferencesFromUserMessage` |
| 1557 | 2 | function-valued constant | function constant | `toolName` |
| 1580 | 5 | function-valued constant | function constant | `rawToolName` |
| 1620 | 0 | declaration | function | `appendMessageTagToUserMessage` |
| 1677 | 0 | declaration | export function | `stripToolReferenceBlocksFromUserMessage` |
| 1742 | 0 | declaration | export function | `stripCallerFieldFromAssistantMessage` |
| 1778 | 0 | declaration | function | `contentHasToolReference` |
| 1797 | 0 | declaration | function | `ensureSystemReminderWrap` |
| 1835 | 0 | declaration | function | `smooshSystemReminderSiblings` |
| 1884 | 0 | declaration | function | `sanitizeErrorToolResultContent` |
| 1933 | 0 | declaration | function | `relocateToolReferenceSiblings` |
| 1989 | 0 | declaration | export function | `normalizeMessagesForAPI` |
| 2372 | 0 | declaration | export function | `mergeUserMessagesAndToolResults` |
| 2389 | 0 | declaration | export function | `mergeAssistantMessages` |
| 2402 | 0 | declaration | function | `isToolResultMessage` |
| 2411 | 0 | declaration | export function | `mergeUserMessages` |
| 2451 | 0 | declaration | function | `mergeAdjacentUserMessages` |
| 2470 | 0 | declaration | function | `hoistToolResults` |
| 2485 | 0 | declaration | function | `normalizeUserTextContent` |
| 2505 | 0 | declaration | function | `joinTextAtSeam` |
| 2517 | 0 | type/type-alias | type | `ToolResultContentItem` |
| 2534 | 0 | declaration | function | `smooshIntoToolResult` |
| 2600 | 0 | declaration | export function | `mergeUserContentBlocks` |
| 2651 | 0 | declaration | export function | `normalizeContentFromAPI` |
| 2753 | 0 | declaration | export function | `isEmptyMessageText` |
| 2758 | 0 | constant/internal value | constant | `STRIPPED_TAGS_RE` |
| 2761 | 0 | declaration | export function | `stripPromptXMLTags` |
| 2765 | 0 | declaration | export function | `getToolUseID` |
| 2795 | 0 | declaration | export function | `filterUnresolvedToolUses` |
| 2843 | 0 | declaration | export function | `getAssistantMessageText` |
| 2861 | 0 | declaration | export function | `getUserMessageText` |
| 2873 | 0 | declaration | export function | `textForResubmit` |
| 2893 | 0 | declaration | export function | `extractTextContent` |
| 2903 | 0 | declaration | export function | `getContentText` |
| 2915 | 0 | type/type-alias | export type | `StreamingToolUse` |
| 2921 | 0 | type/type-alias | export type | `StreamingThinking` |
| 2930 | 0 | declaration | export function | `handleMessageFromStream` |
| 3097 | 0 | declaration | export function | `wrapInSystemReminder` |
| 3101 | 0 | declaration | export function | `wrapMessagesInSystemReminder` |
| 3136 | 0 | declaration | function | `getPlanModeInstructions` |
| 3156 | 0 | constant/exported value | export constant | `PLAN_PHASE4_CONTROL` |
| 3165 | 0 | constant/internal value | constant | `PLAN_PHASE4_TRIM` |
| 3173 | 0 | constant/internal value | constant | `PLAN_PHASE4_CUT` |
| 3181 | 0 | constant/internal value | constant | `PLAN_PHASE4_CAP` |
| 3190 | 0 | declaration | function | `getPlanPhase4Section` |
| 3207 | 0 | declaration | function | `getPlanModeV2Instructions` |
| 3299 | 0 | declaration | function | `getReadOnlyToolNames` |
| 3323 | 0 | declaration | function | `getPlanModeInterviewInstructions` |
| 3385 | 0 | declaration | function | `getPlanModeV2SparseInstructions` |
| 3399 | 0 | declaration | function | `getPlanModeV2SubAgentInstructions` |
| 3419 | 0 | declaration | function | `getAutoModeInstructions` |
| 3428 | 0 | declaration | function | `getAutoModeFullInstructions` |
| 3445 | 0 | declaration | function | `getAutoModeSparseInstructions` |
| 3453 | 0 | declaration | export function | `normalizeAttachmentForAPI` |
| 4288 | 0 | declaration | function | `createToolResultMessage` |
| 4325 | 0 | declaration | function | `createToolUseMessage` |
| 4335 | 0 | declaration | export function | `createSystemMessage` |
| 4354 | 0 | declaration | export function | `createPermissionRetryMessage` |
| 4369 | 0 | declaration | export function | `createBridgeStatusMessage` |
| 4385 | 0 | declaration | export function | `createScheduledTaskFireMessage` |
| 4398 | 0 | declaration | export function | `createStopHookSummaryMessage` |
| 4428 | 0 | declaration | export function | `createTurnDurationMessage` |
| 4447 | 0 | declaration | export function | `createAwaySummaryMessage` |
| 4460 | 0 | declaration | export function | `createMemorySavedMessage` |
| 4473 | 0 | declaration | export function | `createAgentsKilledMessage` |
| 4483 | 0 | declaration | export function | `createApiMetricsMessage` |
| 4516 | 0 | declaration | export function | `createCommandInputMessage` |
| 4530 | 0 | declaration | export function | `createCompactBoundaryMessage` |
| 4557 | 0 | declaration | export function | `createMicrocompactBoundaryMessage` |
| 4585 | 0 | declaration | export function | `createSystemAPIErrorMessage` |
| 4608 | 0 | declaration | export function | `isCompactBoundaryMessage` |
| 4618 | 0 | declaration | export function | `findLastCompactBoundaryIndex` |
| 4643 | 0 | declaration | export function | `getMessagesAfterCompactBoundary` |
| 4658 | 0 | declaration | export function | `shouldShowUserMessage` |
| 4679 | 0 | declaration | export function | `isThinkingMessage` |
| 4691 | 0 | declaration | export function | `countToolCalls` |
| 4719 | 0 | declaration | export function | `hasSuccessfulToolCall` |
| 4763 | 0 | type/type-alias | type | `ThinkingBlockType` |
| 4771 | 0 | declaration | function | `isThinkingBlock` |
| 4781 | 0 | declaration | function | `filterTrailingThinkingFromLastAssistant` |
| 4835 | 0 | declaration | function | `hasOnlyWhitespaceTextContent` |
| 4869 | 0 | declaration | export function | `filterWhitespaceOnlyAssistantMessages` |
| 4872 | 0 | declaration | export function | `filterWhitespaceOnlyAssistantMessages` |
| 4875 | 0 | declaration | export function | `filterWhitespaceOnlyAssistantMessages` |
| 4933 | 0 | declaration | function | `ensureNonEmptyAssistantContent` |
| 4991 | 0 | declaration | export function | `filterOrphanedThinkingOnlyMessages` |
| 4994 | 0 | declaration | export function | `filterOrphanedThinkingOnlyMessages` |
| 4997 | 0 | declaration | export function | `filterOrphanedThinkingOnlyMessages` |
| 5066 | 0 | declaration | export function | `stripSignatureBlocks` |
| 5105 | 0 | declaration | export function | `createToolUseSummaryMessage` |
| 5133 | 0 | declaration | export function | `ensureToolResultPairing` |
| 5291 | 6 | function-valued constant | function constant | `trId` |
| 5346 | 6 | function-valued constant | function constant | `trId` |
| 5466 | 0 | declaration | export function | `stripAdvisorBlocks` |
| 5496 | 0 | declaration | export function | `wrapCommandText` |

### `utils/messages/mappers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | declaration | export function | `toInternalMessages` |
| 76 | 0 | type/type-alias | type | `SDKCompactMetadata` |
| 78 | 0 | declaration | export function | `toSDKCompactMetadata` |
| 98 | 0 | declaration | export function | `fromSDKCompactMetadata` |
| 115 | 0 | declaration | export function | `toSDKMessages` |
| 196 | 0 | declaration | export function | `localCommandOutputToSDKAssistantMessage` |
| 221 | 0 | declaration | export function | `toSDKRateLimitInfo` |
| 260 | 0 | declaration | function | `normalizeAssistantMessageForSDK` |

### `utils/messages/systemInit.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export function | `sdkCompatToolName` |
| 27 | 0 | type/type-alias | type | `CommandLike` |
| 29 | 0 | type/type-alias | export type | `SystemInitInputs` |
| 53 | 0 | declaration | export function | `buildSystemInitMessage` |

### `utils/model/agent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/exported value | export constant | `AGENT_MODEL_OPTIONS` |
| 13 | 0 | type/type-alias | export type | `AgentModelAlias` |
| 15 | 0 | type/type-alias | export type | `AgentModelOption` |
| 25 | 0 | declaration | export function | `getDefaultSubagentModel` |
| 37 | 0 | declaration | export function | `getAgentModel` |
| 58 | 1 | function-valued constant | function constant | `applyParentRegionPrefix` |
| 110 | 0 | declaration | function | `aliasMatchesParentTier` |
| 124 | 0 | declaration | export function | `getAgentModelDisplay` |
| 134 | 0 | declaration | export function | `getAgentModelOptions` |

### `utils/model/aliases.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `MODEL_ALIASES` |
| 10 | 0 | type/type-alias | export type | `ModelAlias` |
| 12 | 0 | declaration | export function | `isModelAlias` |
| 21 | 0 | constant/exported value | export constant | `MODEL_FAMILY_ALIASES` |
| 23 | 0 | declaration | export function | `isModelFamilyAlias` |

### `utils/model/antModels.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `AntModel` |
| 18 | 0 | type/type-alias | export type | `AntModelSwitchCalloutConfig` |
| 24 | 0 | type/type-alias | export type | `AntModelOverrideConfig` |
| 34 | 0 | declaration | export function | `getAntModelOverrideConfig` |
| 44 | 0 | declaration | export function | `getAntModels` |
| 51 | 0 | declaration | export function | `resolveAntModel` |

### `utils/model/bedrock.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | function-valued constant | export function constant | `getBedrockInferenceProfiles` |
| 43 | 0 | declaration | export function | `findFirstMatch` |
| 50 | 0 | declaration | async function | `createBedrockClient` |
| 73 | 4 | nested feature | object function property | `identityProvider` |
| 77 | 3 | nested feature | object function property | `httpAuthSchemeProvider` |
| 96 | 0 | declaration | export async function | `createBedrockRuntimeClient` |
| 118 | 4 | nested feature | object function property | `identityProvider` |
| 122 | 3 | nested feature | object function property | `httpAuthSchemeProvider` |
| 141 | 0 | function-valued constant | export function constant | `getInferenceProfileBackingModel` |
| 181 | 0 | declaration | export function | `isFoundationModel` |
| 189 | 0 | constant/internal value | constant | `BEDROCK_REGION_PREFIXES` |
| 199 | 0 | declaration | export function | `extractModelIdFromArn` |
| 210 | 0 | type/type-alias | export type | `BedrockRegionPrefix` |
| 222 | 0 | declaration | export function | `getBedrockRegionPrefix` |
| 248 | 0 | declaration | export function | `applyBedrockRegionPrefix` |

### `utils/model/check1mAccess.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | function | `isExtraUsageEnabled` |
| 46 | 0 | declaration | export function | `checkOpus1mAccess` |
| 60 | 0 | declaration | export function | `checkSonnet1mAccess` |

### `utils/model/configs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `ModelConfig` |
| 9 | 0 | constant/exported value | export constant | `CLAUDE_3_7_SONNET_CONFIG` |
| 16 | 0 | constant/exported value | export constant | `CLAUDE_3_5_V2_SONNET_CONFIG` |
| 23 | 0 | constant/exported value | export constant | `CLAUDE_3_5_HAIKU_CONFIG` |
| 30 | 0 | constant/exported value | export constant | `CLAUDE_HAIKU_4_5_CONFIG` |
| 37 | 0 | constant/exported value | export constant | `CLAUDE_SONNET_4_CONFIG` |
| 44 | 0 | constant/exported value | export constant | `CLAUDE_SONNET_4_5_CONFIG` |
| 51 | 0 | constant/exported value | export constant | `CLAUDE_OPUS_4_CONFIG` |
| 58 | 0 | constant/exported value | export constant | `CLAUDE_OPUS_4_1_CONFIG` |
| 65 | 0 | constant/exported value | export constant | `CLAUDE_OPUS_4_5_CONFIG` |
| 72 | 0 | constant/exported value | export constant | `CLAUDE_OPUS_4_6_CONFIG` |
| 79 | 0 | constant/exported value | export constant | `CLAUDE_SONNET_4_6_CONFIG` |
| 87 | 0 | constant/exported value | export constant | `ALL_MODEL_CONFIGS` |
| 101 | 0 | type/type-alias | export type | `ModelKey` |
| 104 | 0 | type/type-alias | export type | `CanonicalModelId` |
| 108 | 0 | constant/exported value | export constant | `CANONICAL_MODEL_IDS` |
| 113 | 0 | constant/exported value | export constant | `CANONICAL_ID_TO_KEY` |

### `utils/model/contextWindowUpgradeCheck.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | function | `getAvailableUpgrade` |
| 35 | 0 | declaration | export function | `getUpgradeMessage` |

### `utils/model/deprecation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | type | `DeprecatedModelInfo` |
| 15 | 0 | type/type-alias | type | `NotDeprecatedInfo` |
| 19 | 0 | type/type-alias | type | `DeprecationInfo` |
| 21 | 0 | type/type-alias | type | `DeprecationEntry` |
| 33 | 0 | constant/internal value | constant | `DEPRECATED_MODELS` |
| 66 | 0 | declaration | function | `getDeprecatedModelInfo` |
| 88 | 0 | declaration | export function | `getModelDeprecationWarning` |

### `utils/model/model.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | type/type-alias | export type | `ModelShortName` |
| 33 | 0 | type/type-alias | export type | `ModelName` |
| 34 | 0 | type/type-alias | export type | `ModelSetting` |
| 36 | 0 | declaration | export function | `getSmallFastModel` |
| 40 | 0 | declaration | export function | `isNonCustomOpusModel` |
| 61 | 0 | declaration | export function | `getUserSpecifiedModelSetting` |
| 92 | 0 | declaration | export function | `getMainLoopModel` |
| 100 | 0 | declaration | export function | `getBestModel` |
| 105 | 0 | declaration | export function | `getDefaultOpusModel` |
| 119 | 0 | declaration | export function | `getDefaultSonnetModel` |
| 131 | 0 | declaration | export function | `getDefaultHaikuModel` |
| 145 | 0 | declaration | export function | `getRuntimeMainLoopModel` |
| 178 | 0 | declaration | export function | `getDefaultMainLoopModelSetting` |
| 206 | 0 | declaration | export function | `getDefaultMainLoopModel` |
| 217 | 0 | declaration | export function | `firstPartyNameToCanonical` |
| 279 | 0 | declaration | export function | `getCanonicalName` |
| 286 | 0 | declaration | export function | `getClaudeAiUserDefaultModelDescription` |
| 298 | 0 | declaration | export function | `renderDefaultModelSetting` |
| 307 | 0 | declaration | export function | `getOpus46PricingSuffix` |
| 314 | 0 | declaration | export function | `isOpus1mMergeEnabled` |
| 334 | 0 | declaration | export function | `renderModelSetting` |
| 349 | 0 | declaration | export function | `getPublicModelDisplayName` |
| 386 | 0 | declaration | function | `maskModelCodename` |
| 395 | 0 | declaration | export function | `renderModelName` |
| 425 | 0 | declaration | export function | `getPublicModelName` |
| 445 | 0 | declaration | export function | `parseUserSpecifiedModel` |
| 523 | 0 | declaration | export function | `resolveSkillModelOverride` |
| 538 | 0 | constant/internal value | constant | `LEGACY_OPUS_FIRSTPARTY` |
| 545 | 0 | declaration | function | `isLegacyOpusFirstParty` |
| 552 | 0 | declaration | export function | `isLegacyModelRemapEnabled` |
| 556 | 0 | declaration | export function | `modelDisplayString` |
| 570 | 0 | declaration | export function | `getMarketingNameForModel` |
| 616 | 0 | declaration | export function | `normalizeModelStringForAPI` |

### `utils/model/modelAllowlist.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | function | `modelBelongsToFamily` |
| 27 | 0 | declaration | function | `prefixMatchesModel` |
| 39 | 0 | declaration | function | `modelMatchesVersionPrefix` |
| 65 | 0 | declaration | function | `familyHasSpecificEntries` |
| 100 | 0 | declaration | export function | `isModelAllowed` |

### `utils/model/modelCapabilities.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | constant/internal value | constant | `ModelCapabilitySchema` |
| 29 | 0 | constant/internal value | constant | `CacheFileSchema` |
| 36 | 0 | type/type-alias | export type | `ModelCapability` |
| 38 | 0 | declaration | function | `getCacheDir` |
| 42 | 0 | declaration | function | `getCachePath` |
| 46 | 0 | declaration | function | `isModelCapabilitiesEligible` |
| 54 | 0 | declaration | function | `sortForMatching` |
| 61 | 0 | function-valued constant | function constant | `loadCache` |
| 75 | 0 | declaration | export function | `getModelCapability` |
| 85 | 0 | declaration | export async function | `refreshModelCapabilities` |

### `utils/model/modelOptions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 31 | 1 | type/type-alias | type | `ModelSetting` |
| 38 | 0 | type/type-alias | export type | `ModelOption` |
| 45 | 0 | declaration | export function | `getDefaultOptionForUser` |
| 76 | 0 | declaration | function | `getCustomSonnetOption` |
| 96 | 0 | declaration | function | `getSonnet46Option` |
| 107 | 0 | declaration | function | `getCustomOpusOption` |
| 124 | 0 | declaration | function | `getOpus41Option` |
| 133 | 0 | declaration | function | `getOpus46Option` |
| 143 | 0 | declaration | export function | `getSonnet46_1MOption` |
| 154 | 0 | declaration | export function | `getOpus46_1MOption` |
| 165 | 0 | declaration | function | `getCustomHaikuOption` |
| 181 | 0 | declaration | function | `getHaiku45Option` |
| 192 | 0 | declaration | function | `getHaiku35Option` |
| 203 | 0 | declaration | function | `getHaikuOption` |
| 211 | 0 | declaration | function | `getMaxOpusOption` |
| 219 | 0 | declaration | export function | `getMaxSonnet46_1MOption` |
| 229 | 0 | declaration | export function | `getMaxOpus46_1MOption` |
| 238 | 0 | declaration | function | `getMergedOpus1MOption` |
| 249 | 0 | constant/internal value | constant | `MaxSonnet46Option` |
| 255 | 0 | constant/internal value | constant | `MaxHaiku45Option` |
| 261 | 0 | declaration | function | `getOpusPlanOption` |
| 271 | 0 | declaration | function | `getModelOptionsBase` |
| 385 | 0 | declaration | function | `getModelFamilyInfo` |
| 431 | 0 | declaration | function | `getKnownModelOption` |
| 461 | 0 | declaration | export function | `getModelOptions` |
| 531 | 0 | declaration | function | `filterModelOptionsByAllowlist` |

### `utils/model/modelStrings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 1 | type/type-alias | type | `CanonicalModelId` |
| 13 | 1 | type/type-alias | type | `ModelKey` |
| 21 | 0 | type/type-alias | export type | `ModelStrings` |
| 23 | 0 | constant/internal value | constant | `MODEL_KEYS` |
| 25 | 0 | declaration | function | `getBuiltinModelStrings` |
| 33 | 0 | declaration | async function | `getBedrockModelStrings` |
| 63 | 0 | declaration | function | `applyModelOverrides` |
| 84 | 0 | declaration | export function | `resolveOverriddenModel` |
| 102 | 0 | constant/internal value | constant | `updateBedrockModelStrings` |
| 118 | 0 | declaration | function | `initModelStrings` |
| 136 | 0 | declaration | export function | `getModelStrings` |
| 152 | 0 | declaration | export async function | `ensureModelStringsInitialized` |

### `utils/model/modelSupportOverrides.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `ModelCapabilityOverride` |
| 11 | 0 | constant/internal value | constant | `TIERS` |
| 30 | 0 | function-valued constant | export function constant | `get3PModelCapabilityOverride` |

### `utils/model/providers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `APIProvider` |
| 6 | 0 | declaration | export function | `getAPIProvider` |
| 16 | 0 | declaration | export function | `getAPIProviderForStatsig` |
| 25 | 0 | declaration | export function | `isFirstPartyAnthropicBaseUrl` |

### `utils/model/validateModel.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `validModelCache` |
| 20 | 0 | declaration | export async function | `validateModel` |
| 84 | 0 | declaration | function | `handleValidationError` |
| 144 | 0 | declaration | function | `get3PFallbackSuggestion` |

### `utils/modelCost.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 1 | type/type-alias | type | `ModelShortName` |
| 27 | 0 | type/type-alias | export type | `ModelCosts` |
| 36 | 0 | constant/exported value | export constant | `COST_TIER_3_15` |
| 45 | 0 | constant/exported value | export constant | `COST_TIER_15_75` |
| 54 | 0 | constant/exported value | export constant | `COST_TIER_5_25` |
| 63 | 0 | constant/exported value | export constant | `COST_TIER_30_150` |
| 72 | 0 | constant/exported value | export constant | `COST_HAIKU_35` |
| 81 | 0 | constant/exported value | export constant | `COST_HAIKU_45` |
| 89 | 0 | constant/internal value | constant | `DEFAULT_UNKNOWN_MODEL_COST` |
| 94 | 0 | declaration | export function | `getOpus46CostTier` |
| 104 | 0 | constant/exported value | export constant | `MODEL_COSTS` |
| 131 | 0 | declaration | function | `tokensToUSDCost` |
| 144 | 0 | declaration | export function | `getModelCosts` |
| 166 | 0 | declaration | function | `trackUnknownModelCost` |
| 177 | 0 | declaration | export function | `calculateUSDCost` |
| 186 | 0 | declaration | export function | `calculateCostFromTokens` |
| 204 | 0 | declaration | function | `formatPrice` |
| 217 | 0 | declaration | export function | `formatModelPricing` |
| 226 | 0 | declaration | export function | `getModelPricingString` |

### `utils/modifiers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | export type | `ModifierKey` |
| 3 | 0 | constant/internal value | constant | `prewarmed` |
| 9 | 0 | declaration | export function | `prewarmModifiers` |
| 27 | 0 | declaration | export function | `isModifierPressed` |

### `utils/mtls.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `MTLSConfig` |
| 16 | 0 | type/type-alias | export type | `TLSConfig` |
| 23 | 0 | function-valued constant | export function constant | `getMTLSConfig` |
| 78 | 0 | function-valued constant | export function constant | `getMTLSAgent` |
| 100 | 0 | declaration | export function | `getWebSocketTLSOptions` |
| 117 | 0 | declaration | export function | `getTLSFetchOptions` |
| 157 | 0 | declaration | export function | `clearMTLSCache` |
| 166 | 0 | declaration | export function | `configureGlobalMTLS` |

### `utils/nativeInstaller/download.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/internal value | constant | `GCS_BUCKET_URL` |
| 27 | 0 | constant/exported value | export constant | `ARTIFACTORY_REGISTRY_URL` |
| 30 | 0 | declaration | export async function | `getLatestVersionFromArtifactory` |
| 74 | 0 | declaration | export async function | `getLatestVersionFromBinaryRepo` |
| 112 | 0 | declaration | export async function | `getLatestVersion` |
| 151 | 0 | declaration | export async function | `downloadVersionFromArtifactory` |
| 272 | 0 | constant/internal value | constant | `DEFAULT_STALL_TIMEOUT_MS` |
| 273 | 0 | constant/internal value | constant | `MAX_DOWNLOAD_RETRIES` |
| 275 | 0 | declaration | function | `getStallTimeoutMs` |
| 282 | 0 | type/class | class | `StallTimeoutError` |
| 283 | 1 | nested feature | method/function body | `constructor` |
| 293 | 0 | declaration | async function | `downloadAndVerifyBinary` |
| 305 | 2 | function-valued constant | function constant | `clearStallTimer` |
| 312 | 2 | function-valued constant | function constant | `resetStallTimer` |
| 325 | 4 | nested feature | object function property | `onDownloadProgress` |
| 382 | 0 | declaration | export async function | `downloadVersionFromBinaryRepo` |
| 487 | 0 | declaration | export async function | `downloadVersion` |
| 521 | 0 | re-export | re-export | `StallTimeoutError` |
| 522 | 0 | constant/exported value | export constant | `STALL_TIMEOUT_MS` |
| 523 | 0 | constant/exported value | export constant | `_downloadAndVerifyBinaryForTesting` |

### `utils/nativeInstaller/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `SetupMessage` |

### `utils/nativeInstaller/installer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 34 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 74 | 0 | constant/exported value | export constant | `VERSION_RETENTION_COUNT` |
| 79 | 0 | constant/internal value | constant | `LOCK_STALE_MS` |
| 81 | 0 | type/type-alias | export type | `SetupMessage` |
| 87 | 0 | declaration | export function | `getPlatform` |
| 111 | 0 | declaration | export function | `getBinaryName` |
| 115 | 0 | declaration | function | `getBaseDirectories` |
| 134 | 0 | declaration | async function | `isPossibleClaudeBinary` |
| 153 | 0 | declaration | async function | `getVersionPaths` |
| 181 | 0 | declaration | async function | `tryWithVersionLock` |
| 265 | 4 | nested feature | object function property | `onCompromised` |
| 300 | 0 | declaration | async function | `atomicMoveToInstallPath` |
| 328 | 0 | declaration | async function | `installVersionFromPackage` |
| 385 | 0 | declaration | async function | `installVersionFromBinary` |
| 424 | 0 | declaration | async function | `installVersion` |
| 441 | 0 | declaration | async function | `performVersionUpdate` |
| 490 | 0 | declaration | async function | `versionIsAvailable` |
| 495 | 0 | declaration | async function | `updateLatest` |
| 623 | 0 | declaration | export async function | `removeDirectoryIfEmpty` |
| 639 | 0 | declaration | async function | `updateSymlink` |
| 800 | 0 | declaration | export async function | `checkInstall` |
| 896 | 1 | function-valued constant | function constant | `isInCurrentPath` |
| 942 | 0 | type/type-alias | type | `InstallLatestResult` |
| 954 | 0 | constant/internal value | constant | `inFlightInstall` |
| 956 | 0 | declaration | export function | `installLatest` |
| 969 | 1 | function-valued constant | function constant | `clear` |
| 976 | 0 | declaration | async function | `installLatestImpl` |
| 1018 | 0 | declaration | async function | `getVersionFromSymlink` |
| 1033 | 0 | declaration | function | `getLockFilePathFromVersionPath` |
| 1048 | 0 | declaration | export async function | `lockCurrentVersion` |
| 1102 | 5 | nested feature | object function property | `onCompromised` |
| 1118 | 4 | nested feature | method/function body | `registerCleanup` |
| 1158 | 0 | declaration | function | `logLockAcquisitionError` |
| 1171 | 0 | declaration | async function | `forceRemoveLock` |
| 1184 | 0 | declaration | export async function | `cleanupOldVersions` |
| 1277 | 1 | type/type-alias | type | `VersionInfo` |
| 1446 | 0 | declaration | async function | `isNpmSymlink` |
| 1465 | 0 | declaration | export async function | `removeInstalledSymlink` |
| 1492 | 0 | declaration | export async function | `cleanupShellAliases` |
| 1525 | 0 | declaration | async function | `manualRemoveNpmPackage` |
| 1549 | 2 | declaration | async function | `tryRemove` |
| 1609 | 0 | declaration | async function | `attemptNpmUninstall` |
| 1656 | 0 | declaration | export async function | `cleanupNpmInstallations` |

### `utils/nativeInstaller/packageManagers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `PackageManager` |
| 29 | 0 | function-valued constant | export function constant | `getOsRelease` |
| 45 | 0 | declaration | function | `isDistroFamily` |
| 62 | 0 | declaration | export function | `detectMise` |
| 81 | 0 | declaration | export function | `detectAsdf` |
| 103 | 0 | declaration | export function | `detectHomebrew` |
| 133 | 0 | declaration | export function | `detectWinget` |
| 167 | 0 | function-valued constant | export async function constant | `detectPacman` |
| 200 | 0 | function-valued constant | export async function constant | `detectDeb` |
| 233 | 0 | function-valued constant | export async function constant | `detectRpm` |
| 267 | 0 | function-valued constant | export async function constant | `detectApk` |
| 302 | 0 | function-valued constant | export async function constant | `getPackageManager` |

### `utils/nativeInstaller/pidLock.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 0 | declaration | export function | `isPidBasedLockingEnabled` |
| 54 | 0 | type/type-alias | export type | `VersionLockContent` |
| 64 | 0 | type/type-alias | export type | `LockInfo` |
| 76 | 0 | constant/internal value | constant | `FALLBACK_STALE_MS` |
| 82 | 0 | declaration | export function | `isProcessRunning` |
| 101 | 0 | declaration | function | `isClaudeProcess` |
| 137 | 0 | declaration | export function | `readLockContent` |
| 164 | 0 | declaration | export function | `isLockActive` |
| 210 | 0 | declaration | function | `writeLockFile` |
| 238 | 0 | declaration | export async function | `tryAcquireLock` |
| 299 | 0 | declaration | export async function | `acquireProcessLifetimeLock` |
| 310 | 1 | function-valued constant | function constant | `cleanup` |
| 330 | 0 | declaration | export async function | `withLock` |
| 352 | 0 | declaration | export function | `getAllLockInfo` |
| 394 | 0 | declaration | export function | `cleanupStaleLocks` |

### `utils/notebook.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | constant/internal value | constant | `LARGE_OUTPUT_THRESHOLD` |
| 22 | 0 | declaration | function | `isLargeOutputs` |
| 34 | 0 | declaration | function | `processOutputText` |
| 41 | 0 | declaration | function | `extractImage` |
| 59 | 0 | declaration | function | `processOutput` |
| 83 | 0 | declaration | function | `processCell` |
| 119 | 0 | declaration | function | `cellContentToToolResult` |
| 134 | 0 | declaration | function | `cellOutputToToolResult` |
| 155 | 0 | declaration | function | `getToolResultFromCell` |
| 164 | 0 | declaration | export async function | `readNotebook` |
| 188 | 0 | declaration | export function | `mapNotebookCellsToToolResult` |
| 217 | 0 | declaration | export function | `parseCellId` |

### `utils/objectGroupBy.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `objectGroupBy` |

### `utils/pasteStore.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `PASTE_STORE_DIR` |
| 13 | 0 | declaration | function | `getPasteStoreDir` |
| 21 | 0 | declaration | export function | `hashPastedText` |
| 28 | 0 | declaration | function | `getPastePath` |
| 37 | 0 | declaration | export async function | `storePastedText` |
| 59 | 0 | declaration | export async function | `retrievePastedText` |
| 76 | 0 | declaration | export async function | `cleanupOldPastes` |

### `utils/path.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 32 | 0 | declaration | export function | `expandPath` |
| 95 | 0 | declaration | export function | `toRelativePath` |
| 109 | 0 | declaration | export function | `getDirectoryForPath` |
| 133 | 0 | declaration | export function | `containsPathTraversal` |
| 138 | 0 | re-export | re-export | `sanitizePath` |
| 149 | 0 | declaration | export function | `normalizePathForConfigKey` |

### `utils/pdf.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | export type | `PDFError` |
| 25 | 0 | type/type-alias | export type | `PDFResult` |
| 34 | 0 | declaration | export async function | `readPDF` |
| 119 | 0 | declaration | export async function | `getPDFPageCount` |
| 137 | 0 | type/type-alias | export type | `PDFExtractPagesResult` |
| 152 | 0 | declaration | export function | `resetPdftoppmCache` |
| 160 | 0 | declaration | export async function | `isPdftoppmAvailable` |
| 179 | 0 | declaration | export async function | `extractPDFPages` |

### `utils/pdfUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `DOCUMENT_EXTENSIONS` |
| 16 | 0 | declaration | export function | `parsePDFPageRange` |
| 59 | 0 | declaration | export function | `isPDFSupported` |
| 67 | 0 | declaration | export function | `isPDFExtension` |

### `utils/peerAddress.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export function | `parseAddress` |

### `utils/permissions/autoModeState.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `autoModeActive` |
| 5 | 0 | constant/internal value | constant | `autoModeFlagCli` |
| 9 | 0 | constant/internal value | constant | `autoModeCircuitBroken` |
| 11 | 0 | declaration | export function | `setAutoModeActive` |
| 15 | 0 | declaration | export function | `isAutoModeActive` |
| 19 | 0 | declaration | export function | `setAutoModeFlagCli` |
| 23 | 0 | declaration | export function | `getAutoModeFlagCli` |
| 27 | 0 | declaration | export function | `setAutoModeCircuitBroken` |
| 31 | 0 | declaration | export function | `isAutoModeCircuitBroken` |
| 35 | 0 | declaration | export function | `_resetForTesting` |

### `utils/permissions/bashClassifier.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `PROMPT_PREFIX` |
| 5 | 0 | type/type-alias | export type | `ClassifierResult` |
| 12 | 0 | type/type-alias | export type | `ClassifierBehavior` |
| 14 | 0 | declaration | export function | `extractPromptDescription` |
| 20 | 0 | declaration | export function | `createPromptRuleContent` |
| 24 | 0 | declaration | export function | `isClassifierPermissionsEnabled` |
| 28 | 0 | declaration | export function | `getBashPromptDenyDescriptions` |
| 32 | 0 | declaration | export function | `getBashPromptAskDescriptions` |
| 36 | 0 | declaration | export function | `getBashPromptAllowDescriptions` |
| 40 | 0 | declaration | export async function | `classifyBashCommand` |
| 55 | 0 | declaration | export async function | `generateGenericDescription` |

### `utils/permissions/bypassPermissionsKillswitch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `AppState` |
| 17 | 0 | constant/internal value | constant | `bypassPermissionsCheckRan` |
| 19 | 0 | declaration | export async function | `checkAndDisableBypassPermissionsIfNeeded` |
| 53 | 0 | declaration | export function | `resetBypassPermissionsCheck` |
| 57 | 0 | declaration | export function | `useKickOffCheckAndDisableBypassPermissionsIfNeeded` |
| 62 | 1 | nested feature | method/function body | `useEffect` |
| 72 | 0 | constant/internal value | constant | `autoModeCheckRan` |
| 74 | 0 | declaration | export async function | `checkAndDisableAutoModeIfNeeded` |
| 123 | 0 | declaration | export function | `resetAutoModeGateCheck` |
| 127 | 0 | declaration | export function | `useKickOffCheckAndDisableAutoModeIfNeeded` |
| 141 | 1 | nested feature | method/function body | `useEffect` |

### `utils/permissions/classifierDecision.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | constant/internal value | constant | `TERMINAL_CAPTURE_TOOL_NAME` |
| 32 | 0 | constant/internal value | constant | `OVERFLOW_TEST_TOOL_NAME` |
| 37 | 0 | constant/internal value | constant | `VERIFY_PLAN_EXECUTION_TOOL_NAME` |
| 43 | 0 | constant/internal value | constant | `WORKFLOW_TOOL_NAME` |
| 56 | 0 | constant/internal value | constant | `SAFE_YOLO_ALLOWLISTED_TOOLS` |
| 96 | 0 | declaration | export function | `isAutoModeAllowlistedTool` |

### `utils/permissions/classifierShared.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | export function | `extractToolUseBlock` |
| 30 | 0 | declaration | export function | `parseClassifierResponse` |

### `utils/permissions/dangerousPatterns.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/exported value | export constant | `CROSS_PLATFORM_CODE_EXEC` |
| 44 | 0 | constant/exported value | export constant | `DANGEROUS_BASH_PATTERNS` |

### `utils/permissions/denialTracking.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `DenialTrackingState` |
| 12 | 0 | constant/exported value | export constant | `DENIAL_LIMITS` |
| 17 | 0 | declaration | export function | `createDenialTrackingState` |
| 24 | 0 | declaration | export function | `recordDenial` |
| 32 | 0 | declaration | export function | `recordSuccess` |
| 40 | 0 | declaration | export function | `shouldFallbackToPrompting` |

### `utils/permissions/filesystem.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 57 | 0 | constant/exported value | export constant | `DANGEROUS_FILES` |
| 74 | 0 | constant/exported value | export constant | `DANGEROUS_DIRECTORIES` |
| 90 | 0 | declaration | export function | `normalizeCaseForComparison` |
| 101 | 0 | declaration | export function | `getClaudeSkillScope` |
| 170 | 5 | declaration | export function | `relativePath` |
| 187 | 5 | declaration | export function | `toPosixPath` |
| 194 | 5 | declaration | function | `getSettingsPaths` |
| 200 | 5 | declaration | export function | `isClaudeSettingsPath` |
| 225 | 5 | declaration | function | `isClaudeConfigFilePath` |
| 245 | 5 | declaration | function | `isSessionPlanFile` |
| 261 | 5 | declaration | export function | `getSessionMemoryDir` |
| 269 | 5 | declaration | export function | `getSessionMemoryPath` |
| 274 | 5 | declaration | function | `isSessionMemoryPath` |
| 284 | 5 | declaration | function | `isProjectDirPath` |
| 298 | 5 | declaration | export function | `isScratchpadEnabled` |
| 307 | 5 | declaration | export function | `getClaudeTempDirName` |
| 331 | 5 | function-valued constant | export function constant | `getClaudeTempDir` |
| 365 | 5 | function-valued constant | export function constant | `getBundledSkillsRoot` |
| 366 | 5 | declaration | function | `getBundledSkillsRoot` |
| 376 | 5 | declaration | export function | `getProjectTempDir` |
| 384 | 5 | declaration | export function | `getScratchpadDir` |
| 394 | 5 | declaration | export async function | `ensureScratchpadDir` |
| 410 | 5 | declaration | function | `isScratchpadPath` |
| 435 | 5 | declaration | function | `isDangerousFilePathToAutoEdit` |
| 537 | 4 | declaration | function | `hasSuspiciousWindowsPathPattern` |
| 620 | 4 | declaration | export function | `checkPathSafetyForAutoEdit` |
| 667 | 4 | declaration | export function | `allWorkingDirectories` |
| 681 | 4 | function-valued constant | export function constant | `getResolvedWorkingDirPaths` |
| 683 | 4 | declaration | export function | `pathInAllowedWorkingPath` |
| 709 | 4 | declaration | export function | `pathInWorkingPath` |
| 746 | 4 | declaration | function | `rootPathForSource` |
| 761 | 4 | declaration | function | `prependDirSep` |
| 765 | 4 | declaration | function | `normalizePatternToPath` |
| 800 | 4 | declaration | export function | `normalizePatternsToPath` |
| 837 | 4 | declaration | export function | `getFileReadIgnorePatterns` |
| 853 | 4 | declaration | function | `patternWithRoot` |
| 919 | 4 | declaration | function | `getPatternsByRoot` |
| 924 | 5 | function-valued constant | function constant | `toolName` |
| 955 | 4 | declaration | export function | `matchingRuleForInput` |
| 1030 | 7 | declaration | export function | `checkReadPermissionForTool` |
| 1205 | 6 | declaration | export function | `checkWritePermissionForTool` |
| 1479 | 8 | declaration | export function | `checkEditableInternalPath` |
| 1611 | 8 | declaration | export function | `checkReadableInternalPath` |

### `utils/permissions/getNextPermissionMode.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | function | `canCycleToAuto` |
| 34 | 0 | declaration | export function | `getNextPermissionMode` |
| 88 | 0 | declaration | export function | `cyclePermissionMode` |

### `utils/permissions/pathValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | constant/internal value | constant | `MAX_DIRS_TO_LIST` |
| 25 | 0 | constant/internal value | constant | `GLOB_PATTERN_REGEX` |
| 27 | 0 | type/type-alias | export type | `FileOperationType` |
| 29 | 0 | type/type-alias | export type | `PathCheckResult` |
| 34 | 0 | type/type-alias | export type | `ResolvedPathCheckResult` |
| 38 | 0 | declaration | export function | `formatDirectoryList` |
| 57 | 0 | declaration | export function | `getGlobBaseDirectory` |
| 80 | 0 | declaration | export function | `expandTilde` |
| 101 | 0 | declaration | export function | `isPathInSandboxWriteAllowlist` |
| 128 | 0 | function-valued constant | function constant | `getResolvedSandboxConfigPath` |
| 141 | 0 | declaration | export function | `isPathAllowed` |
| 269 | 0 | declaration | export function | `validateGlobPattern` |
| 318 | 0 | constant/internal value | constant | `WINDOWS_DRIVE_ROOT_REGEX` |
| 319 | 0 | constant/internal value | constant | `WINDOWS_DRIVE_CHILD_REGEX` |
| 331 | 0 | declaration | export function | `isDangerousRemovalPath` |
| 373 | 1 | declaration | export function | `validatePath` |

### `utils/permissions/permissionExplainer.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | export type | `RiskLevel` |
| 17 | 0 | constant/internal value | constant | `RISK_LEVEL_NUMERIC` |
| 24 | 0 | constant/internal value | constant | `ERROR_TYPE_PARSE` |
| 25 | 0 | constant/internal value | constant | `ERROR_TYPE_NETWORK` |
| 26 | 0 | constant/internal value | constant | `ERROR_TYPE_UNKNOWN` |
| 28 | 0 | type/type-alias | export type | `PermissionExplanation` |
| 35 | 0 | type/type-alias | type | `GenerateExplanationParams` |
| 43 | 0 | constant/internal value | constant | `SYSTEM_PROMPT` |
| 46 | 0 | constant/internal value | constant | `EXPLAIN_COMMAND_TOOL` |
| 77 | 0 | constant/internal value | constant | `RiskAssessmentSchema` |
| 86 | 0 | declaration | function | `formatToolInput` |
| 102 | 0 | declaration | function | `extractConversationContext` |
| 139 | 0 | declaration | export function | `isPermissionExplainerEnabled` |
| 147 | 0 | declaration | export async function | `generatePermissionExplanation` |

### `utils/permissions/PermissionMode.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 1 | type/type-alias | type | `ExternalPermissionMode` |
| 9 | 1 | type/type-alias | type | `PermissionMode` |
| 17 | 1 | type/type-alias | type | `ExternalPermissionMode` |
| 18 | 1 | type/type-alias | type | `PermissionMode` |
| 21 | 0 | constant/exported value | export constant | `permissionModeSchema` |
| 22 | 0 | constant/exported value | export constant | `externalPermissionModeSchema` |
| 26 | 0 | type/type-alias | type | `ModeColorKey` |
| 34 | 0 | type/type-alias | type | `PermissionModeConfig` |
| 97 | 0 | declaration | export function | `isExternalPermissionMode` |
| 107 | 0 | declaration | function | `getModeConfig` |
| 111 | 0 | declaration | export function | `toExternalPermissionMode` |
| 117 | 0 | declaration | export function | `permissionModeFromString` |
| 123 | 0 | declaration | export function | `permissionModeTitle` |
| 127 | 0 | declaration | export function | `isDefaultMode` |
| 131 | 0 | declaration | export function | `permissionModeShortTitle` |
| 135 | 0 | declaration | export function | `permissionModeSymbol` |
| 139 | 0 | declaration | export function | `getModeColor` |

### `utils/permissions/PermissionPromptToolResultSchema.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/exported value | export constant | `inputSchema` |
| 28 | 0 | type/type-alias | export type | `Input` |
| 37 | 0 | constant/internal value | constant | `decisionClassificationField` |
| 44 | 0 | constant/internal value | constant | `PermissionAllowResultSchema` |
| 65 | 0 | constant/internal value | constant | `PermissionDenyResultSchema` |
| 75 | 0 | constant/exported value | export constant | `outputSchema` |
| 79 | 0 | type/type-alias | export type | `Output` |
| 84 | 0 | declaration | export function | `permissionPromptToolResultToPermissionDecision` |

### `utils/permissions/PermissionResult.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | declaration | export function | `getRuleBehaviorDescription` |

### `utils/permissions/PermissionRule.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/exported value | export constant | `permissionBehaviorSchema` |
| 35 | 0 | constant/exported value | export constant | `permissionRuleValueSchema` |

### `utils/permissions/permissionRuleParser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `BRIEF_TOOL_NAME` |
| 21 | 0 | constant/internal value | constant | `LEGACY_TOOL_NAME_ALIASES` |
| 31 | 0 | declaration | export function | `normalizeLegacyToolName` |
| 35 | 0 | declaration | export function | `getLegacyToolNames` |
| 55 | 0 | declaration | export function | `escapeRuleContent` |
| 74 | 0 | declaration | export function | `unescapeRuleContent` |
| 93 | 0 | declaration | export function | `permissionRuleValueFromString` |
| 144 | 0 | declaration | export function | `permissionRuleValueToString` |
| 158 | 0 | declaration | function | `findFirstUnescapedChar` |
| 181 | 0 | declaration | function | `findLastUnescapedChar` |

### `utils/permissions/permissions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 54 | 1 | type/type-alias | type | `PermissionRuleFromEditableSettings` |
| 59 | 0 | constant/internal value | constant | `classifierDecisionModule` |
| 62 | 0 | constant/internal value | constant | `autoModeStateModule` |
| 75 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 97 | 1 | type/type-alias | type | `DenialTrackingState` |
| 107 | 0 | constant/internal value | constant | `CLASSIFIER_FAIL_CLOSED_REFRESH_MS` |
| 109 | 0 | constant/internal value | constant | `PERMISSION_RULE_SOURCES` |
| 116 | 0 | declaration | export function | `permissionRuleSourceDisplayString` |
| 122 | 0 | declaration | export function | `getAllowRules` |
| 137 | 0 | declaration | export function | `createPermissionRequestMessage` |
| 213 | 0 | declaration | export function | `getDenyRules` |
| 223 | 0 | declaration | export function | `getAskRules` |
| 238 | 0 | declaration | function | `toolMatchesRule` |
| 275 | 0 | declaration | export function | `toolAlwaysAllowedRule` |
| 287 | 0 | declaration | export function | `getDenyRuleForTool` |
| 297 | 0 | declaration | export function | `getAskRuleForTool` |
| 308 | 0 | declaration | export function | `getDenyRuleForAgent` |
| 325 | 0 | declaration | export function | `filterDeniedAgents` |
| 349 | 0 | declaration | export function | `getRuleByContentsForTool` |
| 362 | 0 | declaration | export function | `getRuleByContentsForToolName` |
| 400 | 0 | declaration | async function | `runPermissionRequestHooksForHeadlessAgent` |
| 473 | 0 | function-valued constant | export async function constant | `hasPermissionsToUseTool` |
| 609 | 6 | nested feature | object function property | `getAppState` |
| 963 | 0 | declaration | function | `persistDenialState` |
| 984 | 0 | declaration | function | `handleDenialLimitExceeded` |
| 1071 | 0 | declaration | export async function | `checkRuleBasedPermissions` |
| 1158 | 0 | declaration | async function | `hasPermissionsToUseToolInner` |
| 1321 | 0 | type/type-alias | type | `EditPermissionRuleArgs` |
| 1323 | 1 | nested feature | object function property | `setToolPermissionContext` |
| 1329 | 0 | declaration | export async function | `deletePermissionRule` |
| 1375 | 0 | declaration | function | `convertRulesToUpdates` |
| 1408 | 0 | declaration | export function | `applyPermissionRulesToPermissionContext` |
| 1419 | 0 | declaration | export function | `syncPermissionRulesFromDisk` |
| 1477 | 0 | declaration | function | `getUpdatedInputOrFallback` |

### `utils/permissions/permissionSetup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 1 | type/type-alias | type | `PermissionMode` |
| 32 | 0 | constant/internal value | constant | `autoModeStateModule` |
| 48 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 74 | 1 | type/type-alias | type | `AdditionalWorkingDirectory` |
| 94 | 0 | declaration | export function | `isDangerousBashPermission` |
| 157 | 0 | declaration | export function | `isDangerousPowerShellPermission` |
| 240 | 0 | declaration | export function | `isDangerousTaskPermission` |
| 247 | 0 | declaration | function | `formatPermissionSource` |
| 258 | 0 | type/type-alias | export type | `DangerousPermissionInfo` |
| 272 | 0 | declaration | function | `isDangerousClassifierPermission` |
| 295 | 0 | declaration | export function | `findDangerousClassifierPermissions` |
| 351 | 0 | declaration | export function | `isOverlyBroadBashAllowRule` |
| 365 | 0 | declaration | export function | `isOverlyBroadPowerShellAllowRule` |
| 379 | 0 | declaration | export function | `findOverlyBroadBashPermissions` |
| 417 | 0 | declaration | export function | `findOverlyBroadPowerShellPermissions` |
| 456 | 0 | declaration | function | `isPermissionUpdateDestination` |
| 472 | 0 | declaration | export function | `removeDangerousPermissions` |
| 510 | 0 | declaration | export function | `stripDangerousPermissionsForAutoMode` |
| 561 | 0 | declaration | export function | `restoreDangerousPermissions` |
| 597 | 0 | declaration | export function | `transitionPermissionMode` |
| 652 | 0 | declaration | export function | `parseBaseToolsFromCLI` |
| 670 | 0 | declaration | function | `isSymlinkTo` |
| 689 | 0 | declaration | export function | `initialPermissionModeFromCLI` |
| 813 | 0 | declaration | export function | `parseToolListFromCLI` |
| 872 | 0 | declaration | export async function | `initializeToolPermissionContext` |
| 1035 | 0 | type/type-alias | export type | `AutoModeGateCheckResult` |
| 1041 | 1 | nested feature | object function property | `updateContext` |
| 1045 | 0 | type/type-alias | export type | `AutoModeUnavailableReason` |
| 1047 | 0 | declaration | export function | `getAutoModeUnavailableNotification` |
| 1078 | 0 | declaration | export async function | `verifyAutoModeGateAccess` |
| 1142 | 1 | function-valued constant | function constant | `setAvailable` |
| 1190 | 1 | function-valued constant | function constant | `kickOutOfAutoIfNeeded` |
| 1265 | 0 | declaration | export function | `shouldDisableBypassPermissions` |
| 1269 | 0 | declaration | function | `isAutoModeDisabledBySettings` |
| 1283 | 0 | declaration | export function | `isAutoModeGateEnabled` |
| 1294 | 0 | declaration | export function | `getAutoModeUnavailableReason` |
| 1311 | 0 | type/type-alias | export type | `AutoModeEnabledState` |
| 1313 | 0 | constant/internal value | constant | `AUTO_MODE_ENABLED_DEFAULT` |
| 1315 | 0 | declaration | function | `parseAutoModeEnabledState` |
| 1328 | 0 | declaration | export function | `getAutoModeEnabledState` |
| 1335 | 0 | constant/internal value | constant | `NO_CACHED_AUTO_MODE_CONFIG` |
| 1344 | 0 | declaration | export function | `getAutoModeEnabledStateIfCached` |
| 1362 | 0 | declaration | export function | `hasAutoModeOptInAnySource` |
| 1371 | 0 | declaration | export function | `isBypassPermissionsModeDisabled` |
| 1389 | 0 | declaration | export function | `createDisabledBypassPermissionsContext` |
| 1411 | 0 | declaration | export async function | `checkAndDisableBypassPermissions` |
| 1433 | 0 | declaration | export function | `isDefaultPermissionModeAuto` |
| 1446 | 0 | declaration | export function | `shouldPlanUseAutoMode` |
| 1462 | 0 | declaration | export function | `prepareContextForPlanMode` |
| 1502 | 0 | declaration | export function | `transitionPlanAutoMode` |

### `utils/permissions/permissionsLoader.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `EditableSettingSource` |
| 8 | 1 | type/type-alias | type | `SettingSource` |
| 31 | 0 | declaration | export function | `shouldAllowManagedPermissionRulesOnly` |
| 42 | 0 | declaration | export function | `shouldShowAlwaysAllowOptions` |
| 46 | 0 | constant/internal value | constant | `SUPPORTED_RULE_BEHAVIORS` |
| 61 | 0 | declaration | function | `getSettingsForSourceLenient_FOR_EDITING_ONLY_NOT_FOR_READING` |
| 91 | 0 | declaration | function | `settingsJsonToRules` |
| 120 | 0 | declaration | export function | `loadAllPermissionRulesFromDisk` |
| 140 | 0 | declaration | export function | `getPermissionRulesForSource` |
| 147 | 0 | type/type-alias | export type | `PermissionRuleFromEditableSettings` |
| 152 | 0 | constant/internal value | constant | `EDITABLE_SOURCES` |
| 163 | 0 | declaration | export function | `deletePermissionRuleFromSettings` |
| 186 | 1 | function-valued constant | function constant | `normalizeEntry` |
| 218 | 0 | declaration | function | `getEmptyPermissionSettingsJson` |
| 229 | 0 | declaration | export function | `addPermissionRulesToSettings` |

### `utils/permissions/PermissionUpdate.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 0 | re-export | type re-export | `AdditionalWorkingDirectory` |
| 30 | 0 | declaration | export function | `extractRules` |
| 45 | 0 | declaration | export function | `hasRules` |
| 55 | 0 | declaration | export function | `applyPermissionUpdate` |
| 196 | 0 | declaration | export function | `applyPermissionUpdates` |
| 208 | 0 | declaration | export function | `supportsPersistence` |
| 222 | 0 | declaration | export function | `persistPermissionUpdate` |
| 349 | 0 | declaration | export function | `persistPermissionUpdates` |
| 361 | 0 | declaration | export function | `createReadRuleSuggestion` |

### `utils/permissions/PermissionUpdateSchema.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | re-export | type re-export | `PermissionUpdate` |
| 27 | 0 | constant/exported value | export constant | `permissionUpdateDestinationSchema` |
| 42 | 0 | constant/exported value | export constant | `permissionUpdateSchema` |

### `utils/permissions/shadowedRuleDetection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | export type | `ShadowType` |
| 19 | 0 | type/type-alias | export type | `UnreachableRule` |
| 30 | 0 | type/type-alias | export type | `DetectUnreachableRulesOptions` |
| 43 | 0 | type/type-alias | type | `ShadowResult` |
| 61 | 0 | declaration | export function | `isSharedSettingSource` |
| 72 | 0 | declaration | function | `formatSource` |
| 79 | 0 | declaration | function | `generateFixSuggestion` |
| 111 | 0 | declaration | function | `isAllowRuleShadowedByAskRule` |
| 160 | 0 | declaration | function | `isAllowRuleShadowedByDenyRule` |
| 193 | 0 | declaration | export function | `detectUnreachableRules` |

### `utils/permissions/shellRuleMatching.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/internal value | constant | `ESCAPED_STAR_PLACEHOLDER` |
| 15 | 0 | constant/internal value | constant | `ESCAPED_BACKSLASH_PLACEHOLDER` |
| 16 | 0 | constant/internal value | constant | `ESCAPED_STAR_PLACEHOLDER_RE` |
| 17 | 0 | constant/internal value | constant | `ESCAPED_BACKSLASH_PLACEHOLDER_RE` |
| 25 | 0 | type/type-alias | export type | `ShellPermissionRule` |
| 43 | 0 | declaration | export function | `permissionRuleExtractPrefix` |
| 54 | 0 | declaration | export function | `hasWildcards` |
| 90 | 0 | declaration | export function | `matchWildcardPattern` |
| 142 | 1 | function-valued constant | function constant | `unescapedStarCount` |
| 159 | 0 | declaration | export function | `parsePermissionRule` |
| 189 | 0 | declaration | export function | `suggestionForExactCommand` |
| 211 | 0 | declaration | export function | `suggestionForPrefix` |

### `utils/permissions/yoloClassifier.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 50 | 0 | declaration | function | `txtRequire` |
| 54 | 0 | constant/internal value | constant | `BASE_PROMPT` |
| 61 | 0 | constant/internal value | constant | `EXTERNAL_PERMISSIONS_TEMPLATE` |
| 65 | 0 | constant/internal value | constant | `ANTHROPIC_PERMISSIONS_TEMPLATE` |
| 71 | 0 | declaration | function | `isUsingExternalPermissions` |
| 85 | 0 | type/type-alias | export type | `AutoModeRules` |
| 100 | 0 | declaration | export function | `getDefaultExternalAutoModeRules` |
| 108 | 0 | declaration | function | `extractTaggedBullets` |
| 125 | 0 | declaration | export function | `buildDefaultExternalSystemPrompt` |
| 144 | 0 | declaration | function | `getAutoModeDumpDir` |
| 153 | 0 | declaration | async function | `maybeDumpAutoMode` |
| 186 | 0 | declaration | export function | `getAutoModeClassifierErrorDumpPath` |
| 200 | 0 | declaration | export function | `getAutoModeClassifierTranscript` |
| 213 | 0 | declaration | async function | `dumpErrorPrompts` |
| 252 | 0 | constant/internal value | constant | `yoloClassifierResponseSchema` |
| 260 | 0 | constant/exported value | export constant | `YOLO_CLASSIFIER_TOOL_NAME` |
| 262 | 0 | constant/internal value | constant | `YOLO_CLASSIFIER_TOOL_SCHEMA` |
| 287 | 0 | type/type-alias | type | `TranscriptBlock` |
| 291 | 0 | type/type-alias | export type | `TranscriptEntry` |
| 302 | 0 | declaration | export function | `buildTranscriptEntries` |
| 362 | 0 | type/type-alias | type | `ToolLookup` |
| 364 | 0 | declaration | function | `buildToolLookup` |
| 384 | 0 | declaration | function | `toCompactBlock` |
| 392 | 2 | function-valued constant | function constant | `input` |
| 426 | 0 | declaration | function | `toCompact` |
| 434 | 0 | declaration | export function | `buildTranscriptForClassifier` |
| 460 | 0 | declaration | function | `buildClaudeMdMessage` |
| 484 | 0 | declaration | export async function | `buildYoloSystemPrompt` |
| 550 | 0 | constant/internal value | constant | `XML_S1_SUFFIX` |
| 560 | 0 | constant/internal value | constant | `XML_S2_SUFFIX` |
| 567 | 0 | declaration | function | `stripThinking` |
| 578 | 0 | declaration | function | `parseXmlBlock` |
| 590 | 0 | declaration | function | `parseXmlReason` |
| 601 | 0 | declaration | function | `parseXmlThinking` |
| 609 | 0 | declaration | function | `extractUsage` |
| 624 | 0 | declaration | function | `extractRequestId` |
| 633 | 0 | declaration | function | `combineUsage` |
| 648 | 0 | declaration | function | `replaceOutputFormatWithXml` |
| 683 | 0 | declaration | function | `getClassifierThinkingConfig` |
| 711 | 0 | declaration | async function | `classifyYoloActionXml` |
| 888 | 2 | function-valued constant | function constant | `totalDurationMs` |
| 943 | 3 | type member | interface/type method signature | `logForDebugging` |
| 1012 | 0 | declaration | export async function | `classifyYoloAction` |
| 1308 | 0 | type/type-alias | type | `TwoStageMode` |
| 1310 | 0 | type/type-alias | type | `AutoModeConfig` |
| 1334 | 0 | declaration | function | `getClassifierModel` |
| 1353 | 0 | declaration | function | `resolveTwoStageClassifier` |
| 1374 | 0 | declaration | function | `isTwoStageClassifierEnabled` |
| 1379 | 0 | declaration | function | `isJsonlTranscriptEnabled` |
| 1402 | 0 | constant/internal value | constant | `POWERSHELL_DENY_GUIDANCE` |
| 1413 | 0 | type/type-alias | type | `AutoModeOutcome` |
| 1425 | 0 | declaration | function | `logAutoModeOutcome` |
| 1463 | 0 | declaration | function | `detectPromptTooLong` |
| 1477 | 0 | declaration | function | `getTwoStageMode` |
| 1487 | 0 | declaration | export function | `formatActionForClassifier` |

### `utils/planModeV2.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `getPlanModeV2AgentCount` |
| 31 | 0 | declaration | export function | `getPlanModeV2ExploreAgentCount` |
| 50 | 0 | declaration | export function | `isPlanModeInterviewPhaseEnabled` |
| 64 | 0 | type/type-alias | export type | `PewterLedgerVariant` |
| 88 | 0 | declaration | export function | `getPewterLedgerVariant` |

### `utils/plans.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/internal value | constant | `MAX_SLUG_RETRIES` |
| 32 | 0 | declaration | export function | `getPlanSlug` |
| 54 | 0 | declaration | export function | `setPlanSlug` |
| 62 | 0 | declaration | export function | `clearPlanSlug` |
| 71 | 0 | declaration | export function | `clearAllPlanSlugs` |
| 79 | 0 | function-valued constant | export function constant | `getPlansDirectory` |
| 119 | 0 | declaration | export function | `getPlanFilePath` |
| 135 | 0 | declaration | export function | `getPlan` |
| 149 | 0 | declaration | function | `getSlugFromLog` |
| 164 | 0 | declaration | export async function | `copyPlanForResume` |
| 239 | 0 | declaration | export async function | `copyPlanForFork` |
| 279 | 0 | declaration | function | `recoverPlanFromMessages` |
| 317 | 4 | function-valued constant | function constant | `plan` |
| 332 | 0 | declaration | function | `findFileSnapshotEntry` |
| 360 | 0 | declaration | export async function | `persistFileSnapshotIfRemote` |

### `utils/platform.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `Platform` |
| 9 | 0 | constant/exported value | export constant | `SUPPORTED_PLATFORMS` |
| 11 | 0 | function-valued constant | export function constant | `getPlatform` |
| 51 | 0 | function-valued constant | export function constant | `getWslVersion` |
| 81 | 0 | type/type-alias | export type | `LinuxDistroInfo` |
| 87 | 0 | function-valued constant | export function constant | `getLinuxDistroInfo` |
| 118 | 0 | constant/internal value | constant | `VCS_MARKERS` |
| 129 | 0 | declaration | export async function | `detectVcs` |

### `utils/plugins/addDirPluginSettings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | type | `ExtraKnownMarketplace` |
| 22 | 0 | constant/internal value | constant | `SETTINGS_FILES` |
| 34 | 0 | declaration | export function | `getAddDirEnabledPlugins` |
| 56 | 0 | declaration | export function | `getAddDirExtraMarketplaces` |

### `utils/plugins/cacheUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `ORPHANED_AT_FILENAME` |
| 24 | 0 | constant/internal value | constant | `CLEANUP_AGE_MS` |
| 26 | 0 | declaration | export function | `clearAllPluginCaches` |
| 44 | 0 | declaration | export function | `clearAllCaches` |
| 56 | 0 | declaration | export async function | `markPluginVersionOrphaned` |
| 74 | 0 | declaration | export async function | `cleanupOrphanedPluginVersionsInBackground` |
| 118 | 0 | declaration | function | `getOrphanedAtPath` |
| 122 | 0 | declaration | async function | `removeOrphanedAtMarker` |
| 133 | 0 | declaration | function | `getInstalledVersionPaths` |
| 149 | 0 | declaration | async function | `processOrphanedPluginVersion` |
| 179 | 0 | declaration | async function | `removeIfEmpty` |
| 189 | 0 | declaration | async function | `readSubdirs` |

### `utils/plugins/dependencyResolver.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/internal value | constant | `INLINE_MARKETPLACE` |
| 38 | 0 | declaration | export function | `qualifyDependency` |
| 53 | 0 | type/type-alias | export type | `DependencyLookupResult` |
| 58 | 0 | type/type-alias | export type | `ResolutionResult` |
| 95 | 0 | declaration | export async function | `resolveDependencyClosure` |
| 106 | 1 | declaration | async function | `walk` |
| 177 | 0 | declaration | export function | `verifyAndDemote` |
| 244 | 0 | declaration | export function | `findReverseDependents` |
| 275 | 0 | declaration | export function | `getEnabledPluginIdsForScope` |
| 289 | 0 | declaration | export function | `formatDependencyCountSuffix` |
| 300 | 0 | declaration | export function | `formatReverseDependentsSuffix` |

### `utils/plugins/fetchTelemetry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 21 | 0 | type/type-alias | export type | `PluginFetchSource` |
| 29 | 0 | type/type-alias | export type | `PluginFetchOutcome` |
| 35 | 0 | constant/internal value | constant | `KNOWN_PUBLIC_HOSTS` |
| 54 | 0 | declaration | function | `extractHost` |
| 75 | 0 | declaration | function | `isOfficialRepo` |
| 79 | 0 | declaration | export function | `logPluginFetch` |
| 108 | 0 | declaration | export function | `classifyFetchError` |

### `utils/plugins/gitAvailability.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | declaration | async function | `isCommandAvailable` |
| 42 | 0 | function-valued constant | export async function constant | `checkGitAvailable` |
| 59 | 0 | declaration | export function | `markGitUnavailable` |
| 67 | 0 | declaration | export function | `clearGitAvailabilityCache` |

### `utils/plugins/headlessPluginInstall.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 43 | 0 | declaration | export async function | `installPluginsForHeadless` |
| 102 | 4 | nested feature | object function property | `onProgress` |

### `utils/plugins/hintRecommendation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 16 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 20 | 1 | type/type-alias | type | `ClaudeCodeHint` |
| 39 | 0 | constant/internal value | constant | `MAX_SHOWN_PLUGINS` |
| 41 | 0 | type/type-alias | export type | `PluginHintRecommendation` |
| 65 | 0 | declaration | export function | `maybeRecordPluginHint` |
| 91 | 0 | constant/internal value | constant | `triedThisSession` |
| 94 | 0 | declaration | export function | `_resetHintRecommendationForTesting` |
| 103 | 0 | declaration | export async function | `resolvePluginHint` |
| 141 | 0 | declaration | export function | `markHintPluginShown` |
| 156 | 0 | declaration | export function | `disableHintRecommendations` |

### `utils/plugins/installCounts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `INSTALL_COUNTS_CACHE_VERSION` |
| 24 | 0 | constant/internal value | constant | `INSTALL_COUNTS_CACHE_FILENAME` |
| 25 | 0 | constant/internal value | constant | `INSTALL_COUNTS_URL` |
| 27 | 0 | constant/internal value | constant | `CACHE_TTL_MS` |
| 32 | 0 | type/type-alias | type | `InstallCountsCache` |
| 44 | 0 | type/type-alias | type | `GitHubStatsResponse` |
| 54 | 0 | declaration | function | `getInstallCountsCachePath` |
| 62 | 0 | declaration | async function | `loadInstallCountsCache` |
| 149 | 0 | declaration | async function | `saveInstallCountsCache` |
| 184 | 0 | declaration | async function | `fetchInstallCountsFromGitHub` |
| 225 | 0 | declaration | export async function | `getInstallCounts` |
| 273 | 0 | declaration | export function | `formatInstallCount` |

### `utils/plugins/installedPluginsManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 1 | type/type-alias | type | `InstalledPlugin` |
| 31 | 1 | type/type-alias | type | `InstalledPluginsFileV1` |
| 32 | 1 | type/type-alias | type | `InstalledPluginsFileV2` |
| 33 | 1 | type/type-alias | type | `PluginInstallationEntry` |
| 34 | 1 | type/type-alias | type | `PluginScope` |
| 38 | 0 | type/type-alias | type | `InstalledPluginsMapV2` |
| 41 | 0 | type/type-alias | export type | `PersistableScope` |
| 59 | 0 | constant/internal value | constant | `migrationCompleted` |
| 66 | 0 | constant/internal value | constant | `installedPluginsCacheV2` |
| 73 | 0 | constant/internal value | constant | `inMemoryInstalledPlugins` |
| 78 | 0 | declaration | export function | `getInstalledPluginsFilePath` |
| 86 | 0 | declaration | export function | `getInstalledPluginsV2FilePath` |
| 99 | 0 | declaration | export function | `clearInstalledPluginsCache` |
| 115 | 0 | declaration | export function | `migrateToSinglePluginFile` |
| 192 | 0 | declaration | function | `cleanupLegacyCache` |
| 250 | 0 | declaration | export function | `resetMigrationState` |
| 259 | 0 | declaration | function | `readInstalledPluginsFileRaw` |
| 284 | 0 | declaration | function | `migrateV1ToV2` |
| 315 | 0 | declaration | export function | `loadInstalledPluginsV2` |
| 370 | 0 | declaration | function | `saveInstalledPluginsV2` |
| 406 | 0 | declaration | export function | `addPluginInstallation` |
| 452 | 0 | declaration | export function | `removePluginInstallation` |
| 488 | 0 | declaration | export function | `getInMemoryInstalledPlugins` |
| 502 | 0 | declaration | export function | `loadInstalledPluginsFromDisk` |
| 537 | 0 | declaration | export function | `updateInstallationPathOnDisk` |
| 595 | 0 | declaration | export function | `hasPendingUpdates` |
| 625 | 0 | declaration | export function | `getPendingUpdateCount` |
| 656 | 0 | declaration | export function | `getPendingUpdatesDetails` |
| 702 | 0 | declaration | export function | `resetInMemoryState` |
| 714 | 0 | declaration | export async function | `initializeVersionedPlugins` |
| 746 | 0 | declaration | export function | `removeAllPluginsForMarketplace` |
| 800 | 0 | declaration | export function | `isInstallationRelevantToCurrentProject` |
| 818 | 0 | declaration | export function | `isPluginInstalled` |
| 849 | 0 | declaration | export function | `isPluginGloballyInstalled` |
| 874 | 0 | declaration | export function | `addInstalledPlugin` |
| 924 | 0 | declaration | export function | `removeInstalledPlugin` |
| 963 | 0 | re-export | re-export | `getGitCommitSha` |
| 965 | 0 | declaration | export function | `deletePluginCache` |
| 1002 | 0 | declaration | async function | `getGitCommitSha` |
| 1010 | 0 | declaration | function | `getPluginVersionFromManifest` |
| 1048 | 0 | declaration | export async function | `migrateFromEnabledPlugins` |

### `utils/plugins/loadPluginAgents.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 1 | type/type-alias | type | `AgentMemoryScope` |
| 35 | 0 | constant/internal value | constant | `VALID_MEMORY_SCOPES` |
| 37 | 0 | declaration | async function | `loadAgentsFromDirectory` |
| 65 | 0 | declaration | async function | `loadAgentFromFile` |
| 205 | 3 | nested feature | object function property | `getSystemPrompt` |
| 231 | 0 | function-valued constant | export function constant | `loadPluginAgents` |
| 346 | 0 | declaration | export function | `clearPluginAgentCache` |

### `utils/plugins/loadPluginCommands.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 1 | type/type-alias | type | `FrontmatterData` |
| 38 | 0 | type/type-alias | type | `PluginMarkdownFile` |
| 46 | 0 | type/type-alias | type | `LoadConfig` |
| 53 | 0 | declaration | function | `isSkillFile` |
| 60 | 0 | declaration | function | `getCommandNameFromFile` |
| 102 | 0 | declaration | async function | `collectMarkdownFiles` |
| 135 | 0 | declaration | function | `transformPluginSkillFiles` |
| 169 | 0 | declaration | async function | `loadCommandsFromDirectory` |
| 218 | 0 | declaration | function | `createPluginCommand` |
| 323 | 3 | nested feature | method/function body | `userFacingName` |
| 326 | 3 | nested feature | method/function body | `getPromptForCommand` |
| 382 | 5 | nested feature | method/function body | `getAppState` |
| 414 | 0 | function-valued constant | export async function constant | `getPluginCommands` |
| 679 | 0 | declaration | export function | `clearPluginCommandCache` |
| 687 | 0 | declaration | async function | `loadSkillsFromDirectory` |
| 840 | 0 | function-valued constant | export async function constant | `getPluginSkills` |
| 944 | 0 | declaration | export function | `clearPluginSkillsCache` |

### `utils/plugins/loadPluginHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | constant/internal value | constant | `hotReloadSubscribed` |
| 28 | 0 | declaration | function | `convertPluginHooksToMatchers` |
| 91 | 0 | function-valued constant | export async function constant | `loadPluginHooks` |
| 159 | 0 | declaration | export function | `clearPluginHookCache` |
| 179 | 0 | declaration | export async function | `pruneRemovedPluginHooks` |
| 212 | 0 | declaration | export function | `resetHotReloadState` |
| 233 | 0 | declaration | export function | `getPluginAffectingSettingsSnapshot` |
| 255 | 0 | declaration | export function | `setupPluginHookHotReload` |

### `utils/plugins/loadPluginOutputStyles.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | async function | `loadOutputStylesFromDirectory` |
| 36 | 0 | declaration | async function | `loadOutputStyleFromFile` |
| 53 | 2 | function-valued constant | function constant | `baseStyleName` |
| 87 | 0 | function-valued constant | export function constant | `loadPluginOutputStyles` |
| 176 | 0 | declaration | export function | `clearPluginOutputStyleCache` |

### `utils/plugins/lspPluginIntegration.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `PluginOptionValues` |
| 28 | 0 | declaration | function | `validatePathWithinPlugin` |
| 57 | 0 | declaration | export async function | `loadPluginLspServers` |
| 127 | 0 | declaration | async function | `loadLspServersFromManifest` |
| 229 | 0 | declaration | export function | `resolvePluginLspEnvironment` |
| 237 | 1 | function-valued constant | function constant | `resolveValue` |
| 298 | 0 | declaration | export function | `addPluginScopeToLspServers` |
| 322 | 0 | declaration | export async function | `getPluginLspServers` |
| 363 | 0 | declaration | export async function | `extractLspServersFromPlugins` |

### `utils/plugins/lspRecommendation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 1 | type/type-alias | type | `PluginMarketplaceEntry` |
| 30 | 0 | type/type-alias | export type | `LspPluginRecommendation` |
| 41 | 0 | constant/internal value | constant | `MAX_IGNORED_COUNT` |
| 46 | 0 | declaration | function | `isOfficialMarketplace` |
| 53 | 0 | type/type-alias | type | `LspInfo` |
| 67 | 0 | declaration | function | `extractLspInfoFromManifest` |
| 108 | 0 | declaration | function | `isRecord` |
| 112 | 0 | declaration | function | `extractFromServerConfigRecord` |
| 147 | 0 | type/type-alias | type | `LspPluginInfo` |
| 160 | 0 | declaration | async function | `getLspPluginsFromMarketplaces` |
| 222 | 0 | declaration | export async function | `getMatchingLspPlugins` |
| 316 | 0 | declaration | export function | `addToNeverSuggest` |
| 334 | 0 | declaration | export function | `incrementIgnoredCount` |
| 336 | 2 | function-valued constant | function constant | `newCount` |
| 351 | 0 | declaration | export function | `isLspRecommendationsDisabled` |
| 362 | 0 | declaration | export function | `resetIgnoredCount` |

### `utils/plugins/managedPlugins.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `getManagedPluginNames` |

### `utils/plugins/marketplaceHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export function | `formatFailureDetails` |
| 38 | 0 | declaration | export function | `getMarketplaceSourceDisplay` |
| 60 | 0 | declaration | export function | `createPluginId` |
| 71 | 0 | declaration | export async function | `loadMarketplacesWithGracefulDegradation` |
| 119 | 0 | declaration | export function | `formatMarketplaceLoadingErrors` |
| 143 | 0 | declaration | function | `formatFailureNames` |
| 149 | 0 | declaration | function | `formatFailureErrors` |
| 159 | 0 | declaration | export function | `getStrictKnownMarketplaces` |
| 171 | 0 | declaration | export function | `getBlockedMarketplaces` |
| 183 | 0 | declaration | export function | `getPluginTrustMessage` |
| 191 | 0 | declaration | function | `areSourcesEqual` |
| 235 | 0 | declaration | export function | `extractHostFromSource` |
| 278 | 0 | declaration | function | `doesSourceMatchHostPattern` |
| 305 | 0 | declaration | function | `doesSourceMatchPathPattern` |
| 327 | 0 | declaration | export function | `getHostPatternsFromAllowlist` |
| 348 | 0 | declaration | function | `extractGitHubRepoFromGitUrl` |
| 371 | 0 | declaration | function | `blockedConstraintMatches` |
| 391 | 0 | declaration | function | `areSourcesEquivalentForBlocklist` |
| 461 | 0 | declaration | export function | `isSourceInBlocklist` |
| 480 | 0 | declaration | export function | `isSourceAllowedByPolicy` |
| 510 | 0 | declaration | export function | `formatSourceForDisplay` |
| 538 | 0 | type/type-alias | export type | `EmptyMarketplaceReason` |
| 550 | 0 | declaration | export async function | `detectEmptyMarketplaceReason` |

### `utils/plugins/marketplaceManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 80 | 1 | type/type-alias | type | `KnownMarketplace` |
| 81 | 1 | type/type-alias | type | `KnownMarketplacesFile` |
| 83 | 1 | type/type-alias | type | `MarketplaceSource` |
| 84 | 1 | type/type-alias | type | `PluginMarketplace` |
| 85 | 1 | type/type-alias | type | `PluginMarketplaceEntry` |
| 93 | 0 | type/type-alias | type | `LoadedPluginMarketplace` |
| 102 | 0 | declaration | function | `getKnownMarketplacesFile` |
| 110 | 0 | declaration | export function | `getMarketplacesCacheDir` |
| 122 | 0 | declaration | export function | `clearMarketplacesCache` |
| 129 | 0 | type/type-alias | export type | `KnownMarketplacesConfig` |
| 138 | 0 | type/type-alias | export type | `DeclaredMarketplace` |
| 161 | 0 | declaration | export function | `getDeclaredMarketplaces` |
| 200 | 0 | declaration | export function | `getMarketplaceDeclaringSource` |
| 226 | 0 | declaration | export function | `saveMarketplaceToSettings` |
| 264 | 0 | declaration | export async function | `loadKnownMarketplacesConfig` |
| 309 | 0 | declaration | export async function | `loadKnownMarketplacesConfigSafe` |
| 327 | 0 | declaration | export async function | `saveKnownMarketplacesConfig` |
| 380 | 0 | declaration | export async function | `registerSeedMarketplaces` |
| 436 | 0 | declaration | async function | `readSeedKnownMarketplaces` |
| 473 | 0 | declaration | async function | `findSeedMarketplaceLocation` |
| 496 | 0 | declaration | function | `seedDirFor` |
| 510 | 0 | constant/internal value | constant | `GIT_NO_PROMPT_ENV` |
| 515 | 0 | constant/internal value | constant | `DEFAULT_PLUGIN_GIT_TIMEOUT_MS` |
| 517 | 0 | declaration | function | `getPluginGitTimeoutMs` |
| 528 | 0 | declaration | export async function | `gitPull` |
| 609 | 0 | declaration | async function | `gitSubmoduleUpdate` |
| 649 | 0 | declaration | function | `enhanceGitPullErrorMessages` |
| 723 | 0 | declaration | async function | `isGitHubSshLikelyConfigured` |
| 767 | 0 | declaration | function | `isAuthenticationError` |
| 781 | 0 | declaration | function | `extractSshHost` |
| 803 | 0 | declaration | export async function | `gitClone` |
| 998 | 0 | type/type-alias | export type | `MarketplaceProgressCallback` |
| 1007 | 0 | declaration | function | `safeCallProgress` |
| 1034 | 0 | declaration | export async function | `reconcileSparseCheckout` |
| 1084 | 0 | declaration | async function | `cacheMarketplaceFromGit` |
| 1186 | 0 | declaration | function | `redactHeaders` |
| 1213 | 0 | declaration | function | `redactUrlCredentials` |
| 1256 | 0 | declaration | async function | `cacheMarketplaceFromUrl` |
| 1355 | 0 | declaration | function | `getCachePathForSource` |
| 1372 | 0 | declaration | async function | `parseFileWithSchema` |
| 1375 | 1 | nested feature | object function property | `safeParse` |
| 1433 | 0 | declaration | async function | `loadAndCacheMarketplace` |
| 1782 | 0 | declaration | export async function | `addMarketplaceSource` |
| 1937 | 0 | declaration | export async function | `removeMarketplaceSource` |
| 2058 | 0 | declaration | async function | `readCachedMarketplace` |
| 2081 | 0 | declaration | export async function | `getMarketplaceCacheOnly` |
| 2122 | 0 | function-valued constant | export function constant | `getMarketplace` |
| 2188 | 0 | declaration | export async function | `getPluginByIdCacheOnly` |
| 2238 | 0 | declaration | export async function | `getPluginById` |
| 2296 | 0 | declaration | export async function | `refreshAllMarketplaces` |
| 2365 | 0 | declaration | export async function | `refreshMarketplace` |
| 2587 | 0 | declaration | export async function | `setMarketplaceAutoUpdate` |
| 2641 | 0 | constant/exported value | export constant | `_test` |

### `utils/plugins/mcpbHandler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | type/type-alias | export type | `UserConfigValues` |
| 35 | 0 | type/type-alias | export type | `UserConfigSchema` |
| 40 | 0 | type/type-alias | export type | `McpbLoadResult` |
| 50 | 0 | type/type-alias | export type | `McpbNeedsConfigResult` |
| 63 | 0 | type/type-alias | export type | `McpbCacheMetadata` |
| 74 | 0 | type/type-alias | export type | `ProgressCallback` |
| 79 | 0 | declaration | export function | `isMcpbSource` |
| 86 | 0 | declaration | function | `isUrl` |
| 93 | 0 | declaration | function | `generateContentHash` |
| 100 | 0 | declaration | function | `getMcpbCacheDir` |
| 107 | 0 | declaration | function | `getMetadataPath` |
| 124 | 0 | declaration | function | `serverSecretsKey` |
| 141 | 0 | declaration | export function | `loadMcpServerUserConfig` |
| 193 | 0 | declaration | export function | `saveMcpServerUserConfig` |
| 346 | 0 | declaration | export function | `validateUserConfig` |
| 413 | 0 | declaration | async function | `generateMcpConfig` |
| 443 | 0 | declaration | async function | `loadCacheMetadata` |
| 468 | 0 | declaration | async function | `saveCacheMetadata` |
| 482 | 0 | declaration | async function | `downloadMcpb` |
| 499 | 3 | nested feature | object function property | `onDownloadProgress` |
| 550 | 0 | declaration | async function | `extractMcpbContents` |
| 622 | 0 | declaration | export async function | `checkMcpbChanged` |
| 698 | 0 | declaration | export async function | `loadMcpbFile` |

### `utils/plugins/mcpPluginIntegration.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 1 | type/type-alias | type | `McpServerConfig` |
| 6 | 1 | type/type-alias | type | `ScopedMcpServerConfig` |
| 17 | 1 | type/type-alias | type | `McpbLoadResult` |
| 18 | 1 | type/type-alias | type | `UserConfigSchema` |
| 19 | 1 | type/type-alias | type | `UserConfigValues` |
| 34 | 0 | declaration | async function | `loadMcpServersFromMcpb` |
| 131 | 0 | declaration | export async function | `loadPluginMcpServers` |
| 219 | 0 | declaration | async function | `loadMcpServersFromFile` |
| 272 | 0 | type/type-alias | export type | `UnconfiguredChannel` |
| 290 | 0 | declaration | export function | `getUnconfiguredChannels` |
| 326 | 0 | declaration | function | `loadChannelUserConfig` |
| 341 | 0 | declaration | export function | `addPluginScopeToServers` |
| 366 | 0 | declaration | export async function | `extractMcpServersFromPlugins` |
| 440 | 0 | declaration | function | `buildMcpUserConfig` |
| 465 | 0 | declaration | export function | `resolvePluginMcpEnvironment` |
| 475 | 1 | function-valued constant | function constant | `resolveValue` |
| 589 | 0 | declaration | export async function | `getPluginMcpServers` |

### `utils/plugins/officialMarketplace.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/exported value | export constant | `OFFICIAL_MARKETPLACE_SOURCE` |
| 25 | 0 | constant/exported value | export constant | `OFFICIAL_MARKETPLACE_NAME` |

### `utils/plugins/officialMarketplaceGcs.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | type/type-alias | type | `SafeString` |
| 28 | 0 | constant/internal value | constant | `GCS_BASE` |
| 34 | 0 | constant/internal value | constant | `ARC_PREFIX` |
| 47 | 0 | declaration | export async function | `fetchOfficialMarketplaceFromGcs` |
| 174 | 0 | constant/internal value | constant | `KNOWN_FS_CODES` |
| 196 | 0 | declaration | export function | `classifyGcsError` |

### `utils/plugins/officialMarketplaceStartupCheck.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | type/type-alias | export type | `OfficialMarketplaceSkipReason` |
| 47 | 0 | declaration | export function | `isOfficialMarketplaceAutoInstallDisabled` |
| 56 | 0 | constant/exported value | export constant | `RETRY_CONFIG` |
| 66 | 0 | declaration | function | `calculateNextRetryDelay` |
| 76 | 0 | declaration | function | `shouldRetryInstallation` |
| 122 | 0 | type/type-alias | export type | `OfficialMarketplaceCheckResult` |
| 147 | 0 | declaration | export async function | `checkAndInstallOfficialMarketplace` |

### `utils/plugins/orphanedPluginFilter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `ORPHANED_AT_FILENAME` |
| 26 | 0 | constant/internal value | constant | `cachedExclusions` |
| 38 | 0 | declaration | export async function | `getGlobExclusionsForPluginCache` |
| 99 | 3 | declaration | function | `pathsOverlap` |
| 111 | 3 | declaration | function | `normalizeForCompare` |

### `utils/plugins/parseMarketplaceInput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export async function | `parseMarketplaceInput` |
| 93 | 0 | constant/internal value | constant | `isWindows` |
| 94 | 0 | constant/internal value | constant | `isWindowsPath` |

### `utils/plugins/performStartupChecks.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `SetAppState` |
| 24 | 0 | declaration | export async function | `performStartupChecks` |

### `utils/plugins/pluginAutoupdate.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 0 | type/type-alias | export type | `PluginAutoUpdateCallback` |
| 38 | 0 | constant/internal value | constant | `pluginUpdateCallback` |
| 42 | 0 | constant/internal value | constant | `pendingNotification` |
| 51 | 0 | declaration | export function | `onPluginsAutoUpdated` |
| 71 | 0 | declaration | export function | `getAutoUpdatedPluginNames` |
| 84 | 0 | declaration | async function | `getAutoUpdateEnabledMarketplaces` |
| 108 | 0 | declaration | async function | `updatePlugin` |
| 161 | 0 | declaration | export async function | `updatePluginsForMarketplaces` |
| 206 | 0 | declaration | async function | `updatePlugins` |
| 227 | 0 | declaration | export function | `autoUpdateMarketplacesAndPluginsInBackground` |
| 228 | 1 | nested feature | method/function body | `void` |

### `utils/plugins/pluginBlocklist.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 34 | 0 | declaration | export function | `detectDelistedPlugins` |
| 64 | 0 | declaration | export async function | `detectAndUninstallDelistedPlugins` |

### `utils/plugins/pluginDirectories.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | constant/internal value | constant | `PLUGINS_DIR` |
| 23 | 0 | constant/internal value | constant | `COWORK_PLUGINS_DIR` |
| 34 | 0 | declaration | function | `getPluginsDirectoryName` |
| 53 | 0 | declaration | export function | `getPluginsDirectory` |
| 85 | 0 | declaration | export function | `getPluginSeedDirs` |
| 92 | 0 | declaration | function | `sanitizePluginId` |
| 98 | 0 | declaration | export function | `pluginDataDirPath` |
| 119 | 0 | declaration | export function | `getPluginDataDir` |
| 130 | 0 | declaration | export async function | `getPluginDataDirSize` |
| 135 | 1 | function-valued constant | async function constant | `walk` |
| 168 | 0 | declaration | export async function | `deletePluginDataDir` |

### `utils/plugins/pluginFlagging.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | constant/internal value | constant | `FLAGGED_PLUGINS_FILENAME` |
| 26 | 0 | type/type-alias | export type | `FlaggedPlugin` |
| 31 | 0 | constant/internal value | constant | `SEEN_EXPIRY_MS` |
| 34 | 0 | constant/internal value | constant | `cache` |
| 36 | 0 | declaration | function | `getFlaggedPluginsPath` |
| 40 | 0 | declaration | function | `parsePluginsData` |
| 51 | 1 | function-valued constant | function constant | `plugins` |
| 75 | 0 | declaration | async function | `readFromDisk` |
| 86 | 0 | declaration | async function | `writeToDisk` |
| 117 | 0 | declaration | export async function | `loadFlaggedPlugins` |
| 142 | 0 | declaration | export function | `getFlaggedPlugins` |
| 151 | 0 | declaration | export async function | `addFlaggedPlugin` |
| 172 | 0 | declaration | export async function | `markFlaggedPluginsSeen` |
| 199 | 0 | declaration | export async function | `removeFlaggedPlugin` |

### `utils/plugins/pluginIdentifier.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 1 | type/type-alias | type | `PluginScope` |
| 14 | 0 | type/type-alias | export type | `ExtendedPluginScope` |
| 20 | 0 | type/type-alias | export type | `PersistablePluginScope` |
| 26 | 0 | constant/exported value | export constant | `SETTING_SOURCE_TO_SCOPE` |
| 37 | 0 | type/type-alias | export type | `ParsedPluginIdentifier` |
| 51 | 0 | declaration | export function | `parsePluginIdentifier` |
| 65 | 0 | declaration | export function | `buildPluginId` |
| 75 | 0 | declaration | export function | `isOfficialMarketplaceName` |
| 104 | 0 | declaration | export function | `scopeToSettingSource` |
| 119 | 0 | declaration | export function | `settingSourceToScope` |

### `utils/plugins/pluginInstallationHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 13 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 29 | 1 | type/type-alias | type | `ResolutionResult` |
| 52 | 1 | type/type-alias | type | `PluginMarketplaceEntry` |
| 53 | 1 | type/type-alias | type | `PluginScope` |
| 54 | 1 | type/type-alias | type | `PluginSource` |
| 64 | 0 | type/type-alias | export type | `PluginInstallationInfo` |
| 73 | 0 | declaration | export function | `getCurrentTimestamp` |
| 87 | 0 | declaration | export function | `validatePathWithinBase` |
| 128 | 0 | declaration | export async function | `cacheAndRegisterPlugin` |
| 239 | 0 | declaration | export function | `registerPluginInstallation` |
| 264 | 0 | declaration | export function | `parsePluginId` |
| 282 | 0 | type/type-alias | export type | `InstallCoreResult` |
| 304 | 0 | declaration | export function | `formatResolutionError` |
| 348 | 0 | declaration | export async function | `installResolvedPlugin` |
| 453 | 3 | function-valued constant | function constant | `mktLocation` |
| 486 | 0 | type/type-alias | export type | `InstallPluginResult` |
| 493 | 0 | type/type-alias | export type | `InstallPluginParams` |
| 506 | 0 | declaration | export async function | `installPluginFromMarketplace` |

### `utils/plugins/pluginLoader.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 109 | 1 | type/type-alias | type | `CommandMetadata` |
| 113 | 1 | type/type-alias | type | `PluginMarketplaceEntry` |
| 114 | 1 | type/type-alias | type | `PluginSource` |
| 126 | 0 | declaration | export function | `getPluginCachePath` |
| 139 | 0 | declaration | export function | `getVersionedCachePathIn` |
| 145 | 1 | function-valued constant | function constant | `sanitizedMarketplace` |
| 149 | 1 | function-valued constant | function constant | `sanitizedPlugin` |
| 172 | 0 | declaration | export function | `getVersionedCachePath` |
| 183 | 0 | declaration | export function | `getVersionedZipCachePath` |
| 195 | 0 | declaration | async function | `probeSeedCache` |
| 220 | 0 | declaration | export async function | `probeSeedCacheAnyVersion` |
| 249 | 0 | declaration | export function | `getLegacyCachePath` |
| 266 | 0 | declaration | export async function | `resolvePluginPath` |
| 293 | 0 | declaration | export async function | `copyDir` |
| 365 | 0 | declaration | export async function | `copyPluginToVersionedCache` |
| 470 | 0 | declaration | function | `validateGitUrl` |
| 492 | 0 | declaration | export async function | `installFromNpm` |
| 534 | 0 | declaration | export async function | `gitClone` |
| 645 | 0 | declaration | async function | `installFromGit` |
| 662 | 0 | declaration | async function | `installFromGitHub` |
| 686 | 0 | declaration | function | `resolveGitSubdirUrl` |
| 718 | 0 | declaration | export async function | `installFromGitSubdir` |
| 856 | 0 | declaration | async function | `installFromLocal` |
| 873 | 0 | declaration | export function | `generateTemporaryCacheNameForPlugin` |
| 911 | 0 | declaration | export async function | `cachePlugin` |
| 1147 | 0 | declaration | export async function | `loadPluginManifest` |
| 1224 | 0 | declaration | async function | `loadPluginHooks` |
| 1265 | 0 | declaration | async function | `validatePluginPaths` |
| 1348 | 0 | declaration | export async function | `createPluginFromPath` |
| 1776 | 0 | constant/internal value | constant | `PluginSettingsSchema` |
| 1788 | 0 | declaration | function | `parsePluginSettings` |
| 1807 | 0 | declaration | async function | `loadPluginSettings` |
| 1854 | 0 | declaration | function | `mergeHooksSettings` |
| 1888 | 0 | declaration | async function | `loadPluginsFromMarketplaces` |
| 2098 | 0 | declaration | async function | `loadPluginFromMarketplaceEntryCacheOnly` |
| 2191 | 0 | declaration | async function | `loadPluginFromMarketplaceEntry` |
| 2206 | 2 | function-valued constant | function constant | `marketplaceDir` |
| 2420 | 0 | declaration | async function | `finishLoadingPluginFromPath` |
| 2928 | 0 | declaration | async function | `loadSessionOnlyPlugins` |
| 3009 | 0 | declaration | export function | `mergePluginSources` |
| 3096 | 0 | function-valued constant | export async function constant | `loadAllPlugins` |
| 3137 | 0 | function-valued constant | export function constant | `loadAllPluginsCacheOnly` |
| 3155 | 0 | declaration | async function | `assemblePluginLoadResult` |
| 3225 | 0 | declaration | export function | `clearPluginCache` |
| 3250 | 0 | declaration | function | `mergePluginSettings` |
| 3281 | 0 | declaration | export function | `cachePluginSettings` |
| 3300 | 0 | declaration | function | `isRecord` |

### `utils/plugins/pluginOptionsStorage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 1 | type/type-alias | type | `UserConfigSchema` |
| 26 | 1 | type/type-alias | type | `UserConfigValues` |
| 31 | 0 | type/type-alias | export type | `PluginOptionValues` |
| 32 | 0 | type/type-alias | export type | `PluginOptionSchema` |
| 44 | 0 | declaration | export function | `getPluginStorageId` |
| 56 | 0 | function-valued constant | export function constant | `loadPluginOptions` |
| 79 | 0 | declaration | export function | `clearPluginOptionsCache` |
| 90 | 0 | declaration | export function | `savePluginOptions` |
| 210 | 0 | declaration | export function | `deletePluginOptions` |
| 224 | 1 | type/type-alias | type | `PluginConfigs` |
| 282 | 0 | declaration | export function | `getUnconfiguredOptions` |
| 326 | 0 | declaration | export function | `substitutePluginVariables` |
| 330 | 1 | function-valued constant | function constant | `normalize` |
| 356 | 0 | declaration | export function | `substituteUserConfigVariables` |
| 385 | 0 | declaration | export function | `substituteUserConfigInContent` |

### `utils/plugins/pluginPolicy.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | export function | `isPluginBlockedByPolicy` |

### `utils/plugins/pluginStartupCheck.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `ExtendedPluginScope` |
| 19 | 1 | type/type-alias | type | `PersistablePluginScope` |
| 39 | 0 | declaration | export async function | `checkEnabledPlugins` |
| 96 | 0 | declaration | export function | `getPluginEditableScopes` |
| 170 | 0 | declaration | export function | `isPersistableScope` |
| 181 | 0 | declaration | export function | `settingSourceToScope` |
| 197 | 0 | declaration | export async function | `getInstalledPlugins` |
| 216 | 0 | declaration | export async function | `findMissingPlugins` |
| 255 | 0 | type/type-alias | export type | `PluginInstallResult` |
| 263 | 0 | type/type-alias | type | `InstallableScope` |
| 272 | 0 | declaration | export async function | `installSelectedPlugins` |

### `utils/plugins/pluginVersioning.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | declaration | export async function | `calculatePluginVersion` |
| 114 | 0 | declaration | export function | `getGitCommitSha` |
| 127 | 0 | declaration | export function | `getVersionFromPath` |
| 155 | 0 | declaration | export function | `isVersionedPath` |

### `utils/plugins/reconciler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 1 | type/type-alias | type | `DeclaredMarketplace` |
| 26 | 1 | type/type-alias | type | `KnownMarketplacesFile` |
| 27 | 1 | type/type-alias | type | `MarketplaceSource` |
| 30 | 0 | type/type-alias | export type | `MarketplaceDiff` |
| 50 | 0 | declaration | export function | `diffMarketplaces` |
| 85 | 0 | type/type-alias | export type | `ReconcileOptions` |
| 91 | 0 | type/type-alias | export type | `ReconcileProgressEvent` |
| 102 | 0 | type/type-alias | export type | `ReconcileResult` |
| 114 | 0 | declaration | export async function | `reconcileMarketplaces` |
| 134 | 1 | type/type-alias | type | `WorkItem` |
| 249 | 0 | declaration | function | `normalizeSource` |

### `utils/plugins/refresh.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 38 | 0 | type/type-alias | type | `SetAppState` |
| 40 | 0 | type/type-alias | export type | `RefreshActivePluginsResult` |
| 72 | 0 | declaration | export async function | `refreshActivePlugins` |
| 199 | 0 | declaration | function | `mergePluginErrors` |
| 211 | 0 | declaration | function | `errorKey` |

### `utils/plugins/schemas.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | constant/exported value | export constant | `ALLOWED_OFFICIAL_MARKETPLACE_NAMES` |
| 35 | 0 | constant/internal value | constant | `NO_AUTO_UPDATE_OFFICIAL_MARKETPLACES` |
| 48 | 0 | declaration | export function | `isMarketplaceAutoUpdate` |
| 71 | 0 | constant/exported value | export constant | `BLOCKED_OFFICIAL_NAME_PATTERN` |
| 79 | 0 | constant/internal value | constant | `NON_ASCII_PATTERN` |
| 87 | 0 | declaration | export function | `isBlockedOfficialName` |
| 107 | 0 | constant/exported value | export constant | `OFFICIAL_GITHUB_ORG` |
| 119 | 0 | declaration | export function | `validateOfficialNameSource` |
| 162 | 0 | constant/internal value | constant | `RelativePath` |
| 167 | 0 | constant/internal value | constant | `RelativeJSONPath` |
| 173 | 0 | constant/internal value | constant | `McpbPath` |
| 193 | 0 | constant/internal value | constant | `RelativeMarkdownPath` |
| 198 | 0 | constant/internal value | constant | `RelativeCommandPath` |
| 216 | 0 | constant/internal value | constant | `MarketplaceNameSchema` |
| 251 | 0 | constant/exported value | export constant | `PluginAuthorSchema` |
| 274 | 0 | constant/internal value | constant | `PluginManifestMetadataSchema` |
| 328 | 0 | constant/exported value | export constant | `PluginHooksSchema` |
| 348 | 0 | constant/internal value | constant | `PluginManifestHooksSchema` |
| 385 | 0 | constant/exported value | export constant | `CommandMetadataSchema` |
| 429 | 0 | constant/internal value | constant | `PluginManifestCommandsSchema` |
| 460 | 0 | constant/internal value | constant | `PluginManifestAgentsSchema` |
| 484 | 0 | constant/internal value | constant | `PluginManifestSkillsSchema` |
| 507 | 0 | constant/internal value | constant | `PluginManifestOutputStylesSchema` |
| 527 | 0 | constant/internal value | constant | `nonEmptyString` |
| 528 | 0 | constant/internal value | constant | `fileExtension` |
| 543 | 0 | constant/internal value | constant | `PluginManifestMcpServerSchema` |
| 587 | 0 | constant/internal value | constant | `PluginUserConfigOptionSchema` |
| 632 | 0 | constant/internal value | constant | `PluginManifestUserConfigSchema` |
| 670 | 0 | constant/internal value | constant | `PluginManifestChannelsSchema` |
| 708 | 0 | constant/exported value | export constant | `LspServerConfigSchema` |
| 797 | 0 | constant/internal value | constant | `PluginManifestLspServerSchema` |
| 837 | 0 | constant/internal value | constant | `NpmPackageNameSchema` |
| 857 | 0 | constant/internal value | constant | `PluginManifestSettingsSchema` |
| 884 | 0 | constant/exported value | export constant | `PluginManifestSchema` |
| 906 | 0 | constant/exported value | export constant | `MarketplaceSourceSchema` |
| 1062 | 2 | constant/exported value | export constant | `PluginSourceSchema` |
| 1221 | 2 | declaration | export function | `isLocalPluginSource` |
| 1236 | 2 | declaration | export function | `isLocalMarketplaceSource` |
| 1254 | 2 | constant/exported value | export constant | `PluginMarketplaceEntrySchema` |
| 1293 | 2 | constant/exported value | export constant | `PluginMarketplaceSchema` |
| 1339 | 2 | constant/exported value | export constant | `PluginIdSchema` |
| 1367 | 2 | constant/exported value | export constant | `DependencyRefSchema` |
| 1408 | 2 | constant/exported value | export constant | `SettingsPluginEntrySchema` |
| 1446 | 2 | constant/exported value | export constant | `InstalledPluginSchema` |
| 1482 | 2 | constant/exported value | export constant | `InstalledPluginsFileSchemaV1` |
| 1506 | 2 | constant/exported value | export constant | `PluginScopeSchema` |
| 1517 | 2 | constant/exported value | export constant | `PluginInstallationEntrySchema` |
| 1562 | 2 | constant/exported value | export constant | `InstalledPluginsFileSchemaV2` |
| 1575 | 2 | constant/exported value | export constant | `InstalledPluginsFileSchema` |
| 1592 | 2 | constant/exported value | export constant | `KnownMarketplaceSchema` |
| 1624 | 2 | constant/exported value | export constant | `KnownMarketplacesFileSchema` |
| 1647 | 2 | type/type-alias | export type | `CommandMetadata` |
| 1648 | 2 | type/type-alias | export type | `MarketplaceSource` |
| 1651 | 2 | type/type-alias | export type | `PluginAuthor` |
| 1652 | 2 | type/type-alias | export type | `PluginSource` |
| 1653 | 2 | type/type-alias | export type | `PluginManifest` |
| 1654 | 2 | type/type-alias | export type | `PluginManifestChannel` |
| 1658 | 2 | type/type-alias | export type | `PluginMarketplace` |
| 1661 | 2 | type/type-alias | export type | `PluginMarketplaceEntry` |
| 1664 | 2 | type/type-alias | export type | `PluginId` |
| 1665 | 2 | type/type-alias | export type | `InstalledPlugin` |
| 1666 | 2 | type/type-alias | export type | `InstalledPluginsFileV1` |
| 1669 | 2 | type/type-alias | export type | `InstalledPluginsFileV2` |
| 1672 | 2 | type/type-alias | export type | `PluginScope` |
| 1673 | 2 | type/type-alias | export type | `PluginInstallationEntry` |
| 1676 | 2 | type/type-alias | export type | `KnownMarketplace` |
| 1679 | 2 | type/type-alias | export type | `KnownMarketplacesFile` |

### `utils/plugins/validatePlugin.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | constant/internal value | constant | `MARKETPLACE_ONLY_MANIFEST_FIELDS` |
| 32 | 0 | type/type-alias | export type | `ValidationResult` |
| 40 | 0 | type/type-alias | export type | `ValidationError` |
| 46 | 0 | type/type-alias | export type | `ValidationWarning` |
| 54 | 0 | declaration | function | `detectManifestType` |
| 75 | 0 | declaration | function | `formatZodErrors` |
| 92 | 0 | declaration | function | `checkPathTraversal` |
| 113 | 0 | declaration | function | `marketplaceSourceHint` |
| 129 | 0 | declaration | export async function | `validatePluginManifest` |
| 310 | 0 | declaration | export async function | `validateMarketplaceManifest` |
| 366 | 5 | function-valued constant | function constant | `source` |
| 517 | 0 | declaration | function | `validateComponentFile` |
| 646 | 0 | declaration | async function | `validateHooksJson` |
| 718 | 0 | declaration | async function | `collectMarkdown` |
| 763 | 0 | declaration | export async function | `validatePluginContents` |
| 814 | 0 | declaration | export async function | `validateManifest` |

### `utils/plugins/walkPluginMarkdown.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/internal value | constant | `SKILL_MD_RE` |
| 21 | 0 | declaration | export async function | `walkPluginMarkdown` |
| 29 | 1 | declaration | async function | `scan` |

### `utils/plugins/zipCache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 55 | 0 | declaration | export function | `isPluginZipCacheEnabled` |
| 64 | 0 | declaration | export function | `getPluginZipCachePath` |
| 75 | 0 | declaration | export function | `getZipCacheKnownMarketplacesPath` |
| 86 | 0 | declaration | export function | `getZipCacheInstalledPluginsPath` |
| 97 | 0 | declaration | export function | `getZipCacheMarketplacesDir` |
| 108 | 0 | declaration | export function | `getZipCachePluginsDir` |
| 118 | 0 | constant/internal value | constant | `sessionPluginCachePath` |
| 119 | 0 | constant/internal value | constant | `sessionPluginCachePromise` |
| 125 | 0 | declaration | export async function | `getSessionPluginCachePath` |
| 146 | 0 | declaration | export async function | `cleanupSessionPluginCache` |
| 166 | 0 | declaration | export function | `resetSessionPluginCache` |
| 175 | 0 | declaration | export async function | `atomicWriteToZipCache` |
| 205 | 0 | type/type-alias | type | `ZipEntry` |
| 216 | 0 | declaration | export async function | `createZipFromDirectory` |
| 235 | 0 | declaration | async function | `collectFilesForZip` |
| 331 | 0 | declaration | export async function | `extractZipToDirectory` |
| 371 | 0 | declaration | export async function | `convertDirectoryToZipInPlace` |
| 384 | 0 | declaration | export function | `getMarketplaceJsonRelativePath` |
| 402 | 0 | declaration | export function | `isMarketplaceSourceSupportedByZipCache` |

### `utils/plugins/zipCacheAdapters.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 1 | type/type-alias | type | `KnownMarketplacesFile` |
| 21 | 1 | type/type-alias | type | `PluginMarketplace` |
| 38 | 0 | declaration | export async function | `readZipCacheKnownMarketplaces` |
| 58 | 0 | declaration | export async function | `writeZipCacheKnownMarketplaces` |
| 72 | 0 | declaration | export async function | `readMarketplaceJson` |
| 100 | 0 | declaration | export async function | `saveMarketplaceJsonToZipCache` |
| 120 | 0 | declaration | async function | `readMarketplaceJsonContent` |
| 141 | 0 | declaration | export async function | `syncMarketplacesToZipCache` |

### `utils/powershell/dangerousCmdlets.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/exported value | export constant | `FILEPATH_EXECUTION_CMDLETS` |
| 28 | 0 | constant/exported value | export constant | `DANGEROUS_SCRIPT_BLOCK_CMDLETS` |
| 45 | 0 | constant/exported value | export constant | `MODULE_LOADING_CMDLETS` |
| 59 | 0 | constant/internal value | constant | `SHELLS_AND_SPAWNERS` |
| 72 | 0 | declaration | function | `aliasesOf` |
| 82 | 0 | constant/exported value | export constant | `NETWORK_CMDLETS` |
| 92 | 0 | constant/exported value | export constant | `ALIAS_HIJACK_CMDLETS` |
| 110 | 0 | constant/exported value | export constant | `WMI_CIM_CMDLETS` |
| 129 | 0 | constant/exported value | export constant | `ARG_GATED_CMDLETS` |
| 158 | 0 | function-valued constant | export function constant | `NEVER_SUGGEST` |

### `utils/powershell/parser.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | type/type-alias | type | `PipelineElementType` |
| 27 | 0 | type/type-alias | type | `CommandElementType` |
| 43 | 0 | type/type-alias | export type | `CommandElementChild` |
| 52 | 0 | type/type-alias | type | `StatementType` |
| 72 | 0 | type/type-alias | export type | `ParsedCommandElement` |
| 100 | 0 | type/type-alias | type | `ParsedRedirection` |
| 113 | 0 | type/type-alias | type | `ParsedStatement` |
| 146 | 0 | type/type-alias | type | `ParsedVariable` |
| 156 | 0 | type/type-alias | type | `ParseError` |
| 164 | 0 | type/type-alias | export type | `ParsedPowerShellCommand` |
| 207 | 0 | constant/internal value | constant | `DEFAULT_PARSE_TIMEOUT_MS` |
| 208 | 0 | declaration | function | `getParseTimeoutMs` |
| 226 | 0 | type/type-alias | export type | `RawCommandElement` |
| 234 | 0 | type/type-alias | export type | `RawRedirection` |
| 241 | 0 | type/type-alias | export type | `RawPipelineElement` |
| 249 | 0 | type/type-alias | export type | `RawStatement` |
| 264 | 0 | type/type-alias | type | `RawParsedOutput` |
| 315 | 0 | constant/exported value | export constant | `PARSE_SCRIPT_BODY` |
| 333 | 0 | declaration | function | `Get` |
| 336 | 1 | nested feature | method/function body | `foreach` |
| 350 | 0 | declaration | function | `Get` |
| 353 | 1 | nested feature | method/function body | `foreach` |
| 365 | 0 | declaration | function | `Get` |
| 412 | 0 | declaration | function | `Process` |
| 416 | 1 | nested feature | method/function body | `foreach` |
| 424 | 3 | nested feature | method/function body | `foreach` |
| 447 | 3 | nested feature | method/function body | `foreach` |
| 471 | 3 | nested feature | method/function body | `foreach` |
| 493 | 2 | nested feature | method/function body | `foreach` |
| 503 | 3 | nested feature | method/function body | `foreach` |
| 611 | 0 | constant/internal value | constant | `WINDOWS_ARGV_CAP` |
| 615 | 0 | constant/internal value | constant | `FIXED_ARGV_OVERHEAD` |
| 617 | 0 | constant/internal value | constant | `ENCODED_CMD_WRAPPER` |
| 621 | 0 | constant/internal value | constant | `SAFETY_MARGIN` |
| 622 | 0 | function-valued constant | function constant | `SCRIPT_CHARS_BUDGET` |
| 623 | 0 | constant/internal value | constant | `CMD_B64_BUDGET` |
| 627 | 0 | constant/exported value | export constant | `WINDOWS_MAX_COMMAND_LENGTH` |
| 636 | 0 | constant/internal value | constant | `UNIX_MAX_COMMAND_LENGTH` |
| 638 | 0 | constant/exported value | export constant | `MAX_COMMAND_LENGTH` |
| 653 | 0 | declaration | function | `makeInvalidResult` |
| 669 | 0 | declaration | function | `toUtf16LeBase64` |
| 687 | 0 | declaration | function | `buildParseScript` |
| 703 | 0 | declaration | function | `ensureArray` |
| 712 | 0 | declaration | export function | `mapStatementType` |
| 749 | 0 | declaration | export function | `mapElementType` |
| 800 | 0 | declaration | export function | `classifyCommandName` |
| 814 | 0 | declaration | export function | `stripModulePrefix` |
| 830 | 0 | declaration | export function | `transformCommandAst` |
| 939 | 0 | declaration | export function | `transformExpressionElement` |
| 962 | 0 | declaration | export function | `transformRedirection` |
| 1002 | 0 | declaration | export function | `transformStatement` |
| 1106 | 0 | declaration | function | `transformRawOutput` |
| 1136 | 0 | declaration | async function | `parsePowerShellCommandImpl` |
| 1267 | 0 | constant/internal value | constant | `TRANSIENT_ERROR_IDS` |
| 1275 | 0 | constant/internal value | constant | `parsePowerShellCommandCached` |
| 1294 | 0 | re-export | re-export | `parsePowerShellCommand` |
| 1303 | 0 | type/type-alias | type | `SecurityFlags` |
| 1326 | 0 | constant/exported value | export constant | `COMMON_ALIASES` |
| 1454 | 0 | constant/internal value | constant | `DIRECTORY_CHANGE_CMDLETS` |
| 1460 | 0 | constant/internal value | constant | `DIRECTORY_CHANGE_ALIASES` |
| 1467 | 0 | declaration | export function | `getAllCommandNames` |
| 1486 | 0 | declaration | export function | `getAllCommands` |
| 1507 | 0 | declaration | export function | `getAllRedirections` |
| 1533 | 0 | declaration | export function | `getVariablesByScope` |
| 1545 | 0 | declaration | export function | `hasCommandNamed` |
| 1578 | 0 | declaration | export function | `hasDirectoryChange` |
| 1594 | 0 | declaration | export function | `isSingleCommand` |
| 1608 | 0 | declaration | export function | `commandHasArg` |
| 1627 | 0 | constant/exported value | export constant | `PS_TOKENIZER_DASH_CHARS` |
| 1647 | 0 | declaration | export function | `isPowerShellParameter` |
| 1663 | 0 | declaration | export function | `commandHasArgAbbreviation` |
| 1690 | 0 | declaration | export function | `getPipelineSegments` |
| 1703 | 0 | declaration | export function | `isNullRedirectionTarget` |
| 1713 | 0 | declaration | export function | `getFileRedirections` |
| 1728 | 0 | declaration | export function | `deriveSecurityFlags` |
| 1741 | 1 | declaration | function | `checkElements` |

### `utils/powershell/staticPrefix.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 1 | type/type-alias | type | `ParsedCommandElement` |
| 30 | 0 | declaration | async function | `extractPrefixFromElement` |
| 166 | 0 | declaration | export async function | `getCommandPrefixStatic` |
| 204 | 0 | declaration | export async function | `getCompoundCommandPrefixesStatic` |
| 294 | 0 | declaration | function | `wordAlignedLCP` |

### `utils/preflightChecks.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | type/interface | export interface | `PreflightCheckResult` |
| 17 | 0 | declaration | async function | `checkEndpoints` |
| 22 | 2 | function-valued constant | async function constant | `checkEndpoint` |
| 75 | 0 | type/interface | interface | `PreflightStepProps` |
| 76 | 1 | nested feature | object function property | `onSuccess` |
| 78 | 0 | declaration | export function | `PreflightStep` |
| 90 | 3 | function-valued constant | async function constant | `run` |
| 148 | 1 | declaration | function | `_temp` |

### `utils/privacyLevel.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | type | `PrivacyLevel` |
| 20 | 0 | declaration | export function | `getPrivacyLevel` |
| 34 | 0 | declaration | export function | `isEssentialTrafficOnly` |
| 42 | 0 | declaration | export function | `isTelemetryDisabled` |
| 50 | 0 | declaration | export function | `getEssentialTrafficOnlyReason` |

### `utils/process.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | declaration | function | `handleEPIPE` |
| 12 | 0 | declaration | export function | `registerProcessOutputErrorHandlers` |
| 17 | 0 | declaration | function | `writeOut` |
| 28 | 0 | declaration | export function | `writeToStdout` |
| 32 | 0 | declaration | export function | `writeToStderr` |
| 38 | 0 | declaration | export function | `exitWithError` |
| 50 | 0 | declaration | export function | `peekForStdinData` |
| 55 | 2 | function-valued constant | function constant | `done` |
| 61 | 2 | function-valued constant | function constant | `onEnd` |
| 62 | 2 | function-valued constant | function constant | `onFirstData` |

### `utils/processUserInput/processBashCommand.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | export async function | `processBashCommand` |
| 49 | 3 | nested feature | object function property | `setToolJSX` |
| 55 | 2 | function-valued constant | function constant | `onProgress` |
| 74 | 2 | type/type-alias | type | `PSMod` |

### `utils/processUserInput/processSlashCommand.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 49 | 0 | type/type-alias | type | `SlashCommandResult` |
| 56 | 0 | constant/internal value | constant | `MCP_SETTLE_POLL_MS` |
| 57 | 0 | constant/internal value | constant | `MCP_SETTLE_TIMEOUT_MS` |
| 62 | 0 | declaration | async function | `executeForkedSlashCommand` |
| 126 | 2 | function-valued constant | function constant | `enqueueResult` |
| 134 | 2 | nested feature | method/function body | `void` |
| 194 | 1 | function-valued constant | function constant | `createProgressMessage` |
| 212 | 1 | function-valued constant | function constant | `updateProgress` |
| 304 | 0 | declaration | export function | `looksLikeCommand` |
| 309 | 0 | declaration | export async function | `processSlashCommand` |
| 525 | 0 | declaration | async function | `getMessagesForSlashCommand` |
| 555 | 5 | function-valued constant | function constant | `onDone` |
| 576 | 6 | function-valued constant | function constant | `metaMessages` |
| 778 | 0 | declaration | function | `formatCommandInput` |
| 786 | 0 | declaration | export function | `formatSkillLoadingMetadata` |
| 794 | 0 | declaration | function | `formatSlashCommandLoadingMetadata` |
| 803 | 0 | declaration | function | `formatCommandLoadingMetadata` |
| 817 | 0 | declaration | export async function | `processPromptSlashCommand` |
| 827 | 0 | declaration | async function | `getMessagesForPromptSlashCommand` |

### `utils/processUserInput/processTextPrompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `processTextPrompt` |

### `utils/processUserInput/processUserInput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 1 | type/type-alias | type | `LocalJSXCommandContext` |
| 31 | 1 | type/type-alias | type | `PromptInputMode` |
| 34 | 1 | type/type-alias | type | `AgentMentionAttachment` |
| 62 | 0 | type/type-alias | export type | `ProcessUserInputContext` |
| 64 | 0 | type/type-alias | export type | `ProcessUserInputBaseResult` |
| 85 | 0 | declaration | export async function | `processUserInput` |
| 272 | 0 | constant/internal value | constant | `MAX_HOOK_OUTPUT_LENGTH` |
| 274 | 0 | declaration | function | `applyTruncation` |
| 281 | 0 | declaration | async function | `processUserInputBase` |
| 592 | 0 | declaration | function | `addImageMetadataMessage` |

### `utils/profilerBase.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/internal value | constant | `performance` |
| 14 | 0 | declaration | export function | `getPerformance` |
| 22 | 0 | declaration | export function | `formatMs` |
| 33 | 0 | declaration | export function | `formatTimelineLine` |

### `utils/promptCategory.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export function | `getQuerySourceForAgent` |
| 36 | 0 | declaration | export function | `getQuerySourceForREPL` |

### `utils/promptEditor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `EDITOR_OVERRIDES` |
| 21 | 0 | declaration | function | `isGuiEditor` |
| 25 | 0 | type/type-alias | export type | `EditorResult` |
| 31 | 0 | declaration | export function | `editFileInEditor` |
| 83 | 3 | function-valued constant | function constant | `status` |
| 107 | 0 | declaration | function | `recollapsePastedContent` |
| 138 | 0 | declaration | export function | `editPromptInEditor` |

### `utils/promptShellExecution.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | type/type-alias | type | `ShellOut` |
| 20 | 0 | type/type-alias | type | `PromptShellTool` |
| 35 | 0 | function-valued constant | function constant | `getPowerShellTool` |
| 49 | 0 | constant/internal value | constant | `BLOCK_PATTERN` |
| 56 | 0 | constant/internal value | constant | `INLINE_PATTERN` |
| 69 | 0 | declaration | export async function | `executeShellCommandsInPrompt` |
| 145 | 0 | declaration | function | `formatBashOutput` |
| 167 | 0 | declaration | function | `formatBashError` |

### `utils/proxy.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `TLSConfig` |
| 27 | 0 | constant/internal value | constant | `keepAliveDisabled` |
| 29 | 0 | declaration | export function | `disableKeepAlive` |
| 33 | 0 | declaration | export function | `_resetKeepAliveForTesting` |
| 41 | 0 | declaration | export function | `getAddressFamily` |
| 57 | 0 | type/type-alias | type | `EnvLike` |
| 64 | 0 | declaration | export function | `getProxyUrl` |
| 73 | 0 | declaration | export function | `getNoProxy` |
| 88 | 0 | declaration | export function | `shouldBypassProxy` |
| 135 | 0 | declaration | function | `createHttpsProxyAgent` |
| 168 | 0 | declaration | export function | `createAxiosInstance` |
| 198 | 0 | function-valued constant | export function constant | `getProxyAgent` |
| 243 | 0 | declaration | export function | `getWebSocketProxyAgent` |
| 263 | 0 | declaration | export function | `getWebSocketProxyUrl` |
| 288 | 0 | declaration | export function | `getProxyFetchOptions` |
| 327 | 0 | declaration | export function | `configureGlobalAgents` |
| 394 | 0 | declaration | export async function | `getAWSClientProxyConfig` |
| 423 | 0 | declaration | export function | `clearProxyCache` |

### `utils/queryContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 1 | type/type-alias | type | `ThinkingConfig` |
| 44 | 0 | declaration | export async function | `fetchSystemPromptParts` |
| 88 | 0 | declaration | export async function | `buildSideQuestionFallbackParams` |
| 106 | 1 | nested feature | object function property | `getAppState` |
| 107 | 1 | nested feature | object function property | `setAppState` |
| 166 | 2 | nested feature | object function property | `setInProgressToolUseIDs` |
| 167 | 2 | nested feature | object function property | `setResponseLength` |
| 168 | 2 | nested feature | object function property | `updateFileHistoryState` |
| 169 | 2 | nested feature | object function property | `updateAttributionState` |

### `utils/QueryGuard.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 29 | 0 | type/class | export class | `QueryGuard` |
| 38 | 1 | nested feature | method/function body | `reserve` |
| 49 | 1 | nested feature | method/function body | `cancelReservation` |
| 61 | 1 | nested feature | method/function body | `tryStart` |
| 74 | 1 | nested feature | method/function body | `end` |
| 88 | 1 | nested feature | method/function body | `forceEnd` |
| 99 | 1 | method/accessor | get accessor | `isActive` |
| 103 | 1 | method/accessor | get accessor | `generation` |
| 118 | 1 | nested feature | method/function body | `_notify` |

### `utils/queryHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 1 | type/type-alias | type | `FileStateCache` |
| 39 | 0 | type/type-alias | export type | `PermissionPromptTool` |
| 46 | 0 | constant/internal value | constant | `ASK_READ_FILE_STATE_CACHE_SIZE` |
| 56 | 0 | declaration | export function | `isResultSuccessful` |
| 98 | 0 | constant/internal value | constant | `MAX_TOOL_PROGRESS_TRACKING_ENTRIES` |
| 99 | 0 | constant/internal value | constant | `TOOL_PROGRESS_THROTTLE_MS` |
| 100 | 0 | constant/internal value | constant | `toolProgressLastSentTime` |
| 278 | 1 | function-valued constant | async function constant | `canUseTool` |
| 346 | 0 | declaration | export function | `extractReadFilesFromMessages` |
| 507 | 0 | declaration | export function | `extractBashToolsFromMessages` |
| 536 | 0 | constant/internal value | constant | `STRIPPED_COMMANDS` |
| 543 | 0 | declaration | function | `extractCliName` |

### `utils/queryProfiler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | constant/internal value | constant | `ENABLED` |
| 39 | 0 | constant/internal value | constant | `memorySnapshots` |
| 42 | 0 | constant/internal value | constant | `queryCount` |
| 45 | 0 | constant/internal value | constant | `firstTokenTime` |
| 50 | 0 | declaration | export function | `startQueryProfile` |
| 69 | 0 | declaration | export function | `queryCheckpoint` |
| 89 | 0 | declaration | export function | `endQueryProfile` |
| 98 | 0 | declaration | function | `getSlowWarning` |
| 129 | 0 | declaration | function | `getQueryProfileReport` |
| 188 | 2 | function-valued constant | function constant | `preRequestPercent` |
| 192 | 2 | function-valued constant | function constant | `networkPercent` |
| 216 | 0 | declaration | function | `getPhaseSummary` |
| 298 | 0 | declaration | export function | `logQueryProfileReport` |

### `utils/queueProcessor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | type | `ProcessQueueParams` |
| 10 | 1 | nested feature | object function property | `executeInput` |
| 13 | 0 | type/type-alias | type | `ProcessQueueResult` |
| 20 | 0 | declaration | function | `isSlashCommand` |
| 52 | 0 | declaration | export function | `processQueueIfReady` |
| 61 | 1 | function-valued constant | function constant | `isMainThread` |
| 93 | 0 | declaration | export function | `hasQueuedCommands` |

### `utils/readEditContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `CHUNK_SIZE` |
| 5 | 0 | constant/exported value | export constant | `MAX_SCAN_BYTES` |
| 6 | 0 | constant/internal value | constant | `NL` |
| 8 | 0 | type/type-alias | export type | `EditContext` |
| 31 | 0 | declaration | export async function | `readEditContext` |
| 48 | 0 | declaration | export async function | `openForScan` |
| 60 | 0 | declaration | export async function | `scanForContext` |
| 123 | 0 | declaration | export async function | `readCapped` |
| 148 | 0 | declaration | function | `indexOfWithin` |
| 153 | 0 | declaration | function | `countNewlines` |
| 160 | 0 | declaration | function | `normalizeCRLF` |
| 171 | 0 | declaration | async function | `sliceContext` |

### `utils/readFileInRange.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 44 | 0 | constant/internal value | constant | `FAST_PATH_MAX_SIZE` |
| 46 | 0 | type/type-alias | export type | `ReadFileRangeResult` |
| 57 | 0 | type/class | export class | `FileTooLargeError` |
| 73 | 0 | declaration | export async function | `readFileInRange` |
| 128 | 0 | declaration | function | `readFileInRangeFast` |
| 148 | 1 | declaration | function | `tryPush` |
| 200 | 0 | type/type-alias | type | `StreamState` |
| 206 | 1 | nested feature | object function property | `resolve` |
| 214 | 1 | nested feature | object function property | `resolveMtime` |
| 218 | 0 | declaration | function | `streamOnOpen` |
| 219 | 1 | nested feature | method/function body | `fstat` |
| 224 | 0 | declaration | function | `streamOnData` |
| 306 | 0 | declaration | function | `streamOnEnd` |
| 344 | 0 | declaration | function | `readFileInRangeStreaming` |
| 371 | 3 | nested feature | object function property | `resolveMtime` |

### `utils/releaseNotes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/internal value | constant | `MAX_RELEASE_NOTES_SHOWN` |
| 28 | 0 | constant/exported value | export constant | `CHANGELOG_URL` |
| 30 | 0 | constant/internal value | constant | `RAW_CHANGELOG_URL` |
| 37 | 0 | declaration | function | `getChangelogCachePath` |
| 43 | 0 | constant/internal value | constant | `changelogMemoryCache` |
| 46 | 0 | declaration | export function | `_resetChangelogCacheForTesting` |
| 55 | 0 | declaration | export async function | `migrateChangelogFromConfig` |
| 82 | 0 | declaration | export async function | `fetchAndStoreChangelog` |
| 126 | 0 | declaration | export async function | `getStoredChangelog` |
| 147 | 0 | declaration | export function | `getStoredChangelogFromMemory` |
| 156 | 0 | declaration | export function | `parseChangelog` |
| 207 | 0 | declaration | export function | `getRecentReleaseNotes` |
| 249 | 0 | declaration | export function | `getAllReleaseNotes` |
| 287 | 0 | declaration | export async function | `checkForReleaseNotes` |
| 335 | 0 | declaration | export function | `checkForReleaseNotesSync` |

### `utils/renderOptions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `cachedStdinOverride` |
| 15 | 0 | declaration | function | `getStdinOverride` |
| 68 | 0 | declaration | export function | `getBaseRenderOptions` |

### `utils/ripgrep.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/internal value | constant | `__filename` |
| 19 | 0 | constant/internal value | constant | `__dirname` |
| 24 | 0 | type/type-alias | type | `RipgrepConfig` |
| 31 | 0 | function-valued constant | function constant | `getRipgrepConfig` |
| 67 | 0 | declaration | export function | `ripgrepCommand` |
| 80 | 0 | constant/internal value | constant | `MAX_BUFFER_SIZE` |
| 87 | 0 | declaration | function | `isEagainError` |
| 98 | 0 | type/class | export class | `RipgrepTimeoutError` |
| 108 | 0 | declaration | function | `ripGrepRaw` |
| 246 | 0 | declaration | async function | `ripGrepFileCount` |
| 295 | 0 | declaration | export async function | `ripGrepStream` |
| 312 | 2 | function-valued constant | function constant | `stripCR` |
| 345 | 0 | declaration | export async function | `ripGrep` |
| 358 | 2 | function-valued constant | function constant | `handleResult` |
| 459 | 2 | nested feature | method/function body | `ripGrepRaw` |
| 476 | 0 | function-valued constant | export function constant | `countFilesRoundedRg` |
| 535 | 0 | declaration | export function | `getRipgrepStatus` |
| 551 | 0 | function-valued constant | async function constant | `testRipgrepOnFirstUse` |
| 619 | 0 | constant/internal value | constant | `alreadyDoneSignCheck` |
| 620 | 0 | declaration | async function | `codesignRipgrepIfNecessary` |
| 635 | 1 | function-valued constant | function constant | `lines` |

### `utils/sandbox/sandbox-adapter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 63 | 0 | declaration | function | `permissionRuleValueFromString` |
| 78 | 0 | declaration | function | `permissionRuleExtractPrefix` |
| 99 | 0 | declaration | export function | `resolvePathPatternForSandbox` |
| 111 | 0 | constant/internal value | constant | `root` |
| 138 | 0 | declaration | export function | `resolveSandboxFilesystemPath` |
| 152 | 0 | declaration | export function | `shouldAllowManagedSandboxDomainsOnly` |
| 159 | 0 | declaration | function | `shouldAllowManagedReadPathsOnly` |
| 172 | 0 | declaration | export function | `convertToSandboxRuntimeConfig` |
| 388 | 0 | constant/internal value | constant | `settingsSubscriptionCleanup` |
| 397 | 0 | constant/internal value | constant | `bareGitRepoScrubPaths` |
| 404 | 0 | declaration | function | `scrubBareGitRepoFiles` |
| 422 | 0 | declaration | async function | `detectWorktreeMainRepoPath` |
| 451 | 0 | function-valued constant | function constant | `checkDependencies` |
| 459 | 0 | declaration | function | `getSandboxEnabledSetting` |
| 469 | 0 | declaration | function | `isAutoAllowBashIfSandboxedEnabled` |
| 474 | 0 | declaration | function | `areUnsandboxedCommandsAllowed` |
| 479 | 0 | declaration | function | `isSandboxRequired` |
| 491 | 0 | function-valued constant | function constant | `isSupportedPlatform` |
| 505 | 0 | declaration | function | `isPlatformInEnabledList` |
| 508 | 2 | function-valued constant | function constant | `enabledPlatforms` |
| 532 | 0 | declaration | function | `isSandboxingEnabled` |
| 562 | 0 | declaration | function | `getSandboxUnavailableReason` |
| 597 | 0 | declaration | function | `getLinuxGlobPatternWarnings` |
| 616 | 2 | function-valued constant | function constant | `hasGlobs` |
| 647 | 0 | declaration | function | `areSandboxSettingsLockedByPolicy` |
| 669 | 0 | declaration | async function | `setSandboxSettings` |
| 696 | 0 | declaration | function | `getExcludedCommands` |
| 704 | 0 | declaration | async function | `wrapWithSandbox` |
| 730 | 0 | declaration | async function | `initialize` |
| 798 | 0 | declaration | function | `refreshConfig` |
| 808 | 0 | declaration | async function | `reset` |
| 828 | 0 | declaration | export function | `addToExcludedCommands` |
| 880 | 0 | type/interface | export interface | `ISandboxManager` |
| 881 | 1 | type member | interface/type method signature | `initialize` |
| 882 | 1 | type member | interface/type method signature | `isSupportedPlatform` |
| 883 | 1 | type member | interface/type method signature | `isPlatformInEnabledList` |
| 884 | 1 | type member | interface/type method signature | `getSandboxUnavailableReason` |
| 885 | 1 | type member | interface/type method signature | `isSandboxingEnabled` |
| 886 | 1 | type member | interface/type method signature | `isSandboxEnabledInSettings` |
| 887 | 1 | type member | interface/type method signature | `checkDependencies` |
| 888 | 1 | type member | interface/type method signature | `isAutoAllowBashIfSandboxedEnabled` |
| 889 | 1 | type member | interface/type method signature | `areUnsandboxedCommandsAllowed` |
| 890 | 1 | type member | interface/type method signature | `isSandboxRequired` |
| 891 | 1 | type member | interface/type method signature | `areSandboxSettingsLockedByPolicy` |
| 897 | 1 | type member | interface/type method signature | `getFsReadConfig` |
| 898 | 1 | type member | interface/type method signature | `getFsWriteConfig` |
| 899 | 1 | type member | interface/type method signature | `getNetworkRestrictionConfig` |
| 900 | 1 | type member | interface/type method signature | `getAllowUnixSockets` |
| 901 | 1 | type member | interface/type method signature | `getAllowLocalBinding` |
| 902 | 1 | type member | interface/type method signature | `getIgnoreViolations` |
| 903 | 1 | type member | interface/type method signature | `getEnableWeakerNestedSandbox` |
| 904 | 1 | type member | interface/type method signature | `getExcludedCommands` |
| 905 | 1 | type member | interface/type method signature | `getProxyPort` |
| 906 | 1 | type member | interface/type method signature | `getSocksProxyPort` |
| 907 | 1 | type member | interface/type method signature | `getLinuxHttpSocketPath` |
| 908 | 1 | type member | interface/type method signature | `getLinuxSocksSocketPath` |
| 909 | 1 | type member | interface/type method signature | `waitForNetworkInitialization` |
| 916 | 1 | type member | interface/type method signature | `cleanupAfterCommand` |
| 917 | 1 | type member | interface/type method signature | `getSandboxViolationStore` |
| 918 | 1 | type member | interface/type method signature | `annotateStderrWithSandboxFailures` |
| 919 | 1 | type member | interface/type method signature | `getLinuxGlobPatternWarnings` |
| 920 | 1 | type member | interface/type method signature | `refreshConfig` |
| 921 | 1 | type member | interface/type method signature | `reset` |
| 927 | 0 | constant/exported value | export constant | `SandboxManager` |
| 985 | 0 | re-export | re-export | `SandboxViolationStore` |

### `utils/sandbox/sandbox-ui-utils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `removeSandboxViolationTags` |

### `utils/sanitization.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | declaration | export function | `partiallySanitizeUnicode` |
| 67 | 0 | declaration | export function | `recursivelySanitizeUnicode` |
| 68 | 0 | declaration | export function | `recursivelySanitizeUnicode` |
| 69 | 0 | declaration | export function | `recursivelySanitizeUnicode` |
| 70 | 0 | declaration | export function | `recursivelySanitizeUnicode` |
| 71 | 0 | declaration | export function | `recursivelySanitizeUnicode` |

### `utils/screenshotClipboard.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export async function | `copyAnsiToClipboard` |
| 46 | 0 | declaration | async function | `copyPngToClipboard` |

### `utils/sdkEventQueue.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | type | `TaskStartedEvent` |
| 17 | 0 | type/type-alias | type | `TaskProgressEvent` |
| 41 | 0 | type/type-alias | type | `TaskNotificationSdkEvent` |
| 62 | 0 | type/type-alias | type | `SessionStateChangedEvent` |
| 68 | 0 | type/type-alias | export type | `SdkEvent` |
| 74 | 0 | constant/internal value | constant | `MAX_QUEUE_SIZE` |
| 75 | 0 | constant/internal value | constant | `queue` |
| 77 | 0 | declaration | export function | `enqueueSdkEvent` |
| 89 | 0 | declaration | export function | `drainSdkEvents` |
| 114 | 0 | declaration | export function | `emitTaskTerminatedSdk` |

### `utils/secureStorage/fallbackStorage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `createFallbackStorage` |
| 13 | 2 | nested feature | method/function body | `read` |
| 20 | 2 | nested feature | method/function body | `readAsync` |
| 27 | 2 | nested feature | method/function body | `update` |
| 63 | 2 | nested feature | method/function body | `delete` |

### `utils/secureStorage/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `getSecureStorage` |

### `utils/secureStorage/keychainPrefetch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | constant/internal value | constant | `KEYCHAIN_PREFETCH_TIMEOUT_MS` |
| 39 | 0 | constant/internal value | constant | `legacyApiKeyPrefetch` |
| 41 | 0 | constant/internal value | constant | `prefetchPromise` |
| 43 | 0 | type/type-alias | type | `SpawnResult` |
| 45 | 0 | declaration | function | `spawnSecurity` |
| 69 | 0 | declaration | export function | `startKeychainPrefetch` |
| 96 | 0 | declaration | export async function | `ensureKeychainPrefetchCompleted` |
| 104 | 0 | declaration | export function | `getLegacyApiKeyPrefetchResult` |
| 114 | 0 | declaration | export function | `clearLegacyApiKeyPrefetch` |

### `utils/secureStorage/macOsKeychainHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | constant/exported value | export constant | `CREDENTIALS_SERVICE_SUFFIX` |
| 29 | 0 | declaration | export function | `getMacOsKeychainStorageServiceName` |
| 43 | 0 | declaration | export function | `getUsername` |
| 69 | 0 | constant/exported value | export constant | `KEYCHAIN_CACHE_TTL_MS` |
| 87 | 0 | declaration | export function | `clearKeychainCache` |
| 98 | 0 | declaration | export function | `primeKeychainCacheFromPrefetch` |

### `utils/secureStorage/macOsKeychainStorage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | constant/internal value | constant | `SECURITY_STDIN_LINE_LIMIT` |
| 26 | 0 | constant/exported value | export constant | `macOsKeychainStorage` |
| 28 | 1 | nested feature | method/function body | `read` |
| 67 | 1 | nested feature | method/function body | `readAsync` |
| 97 | 1 | nested feature | method/function body | `update` |
| 159 | 1 | nested feature | method/function body | `delete` |
| 178 | 0 | declaration | async function | `doReadAsync` |
| 211 | 0 | declaration | export function | `isMacOsKeychainLocked` |

### `utils/secureStorage/plainTextStorage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | function | `getStoragePath` |
| 19 | 0 | constant/exported value | export constant | `plainTextStorage` |
| 21 | 1 | nested feature | method/function body | `read` |
| 33 | 1 | nested feature | method/function body | `readAsync` |
| 44 | 1 | nested feature | method/function body | `update` |
| 70 | 1 | nested feature | method/function body | `delete` |

### `utils/semanticBoolean.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | declaration | export function | `semanticBoolean` |

### `utils/semanticNumber.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | declaration | export function | `semanticNumber` |

### `utils/semver.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | function | `getNpmSemver` |
| 19 | 0 | declaration | export function | `gt` |
| 26 | 0 | declaration | export function | `gte` |
| 33 | 0 | declaration | export function | `lt` |
| 40 | 0 | declaration | export function | `lte` |
| 47 | 0 | declaration | export function | `satisfies` |
| 54 | 0 | declaration | export function | `order` |

### `utils/sequential.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | type | `QueueItem` |
| 3 | 1 | nested feature | object function property | `resolve` |
| 4 | 1 | nested feature | object function property | `reject` |
| 19 | 0 | declaration | export function | `sequential` |
| 25 | 1 | declaration | async function | `processQueue` |

### `utils/sessionActivity.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `SESSION_ACTIVITY_INTERVAL_MS` |
| 20 | 0 | type/type-alias | export type | `SessionActivityReason` |
| 22 | 0 | constant/internal value | constant | `activityCallback` |
| 23 | 0 | constant/internal value | constant | `refcount` |
| 24 | 0 | constant/internal value | constant | `activeReasons` |
| 25 | 0 | constant/internal value | constant | `oldestActivityStartedAt` |
| 26 | 0 | constant/internal value | constant | `heartbeatTimer` |
| 27 | 0 | constant/internal value | constant | `idleTimer` |
| 28 | 0 | constant/internal value | constant | `cleanupRegistered` |
| 30 | 0 | declaration | function | `startHeartbeatTimer` |
| 42 | 0 | declaration | function | `startIdleTimer` |
| 53 | 0 | declaration | function | `clearIdleTimer` |
| 60 | 0 | declaration | export function | `registerSessionActivityCallback` |
| 68 | 0 | declaration | export function | `unregisterSessionActivityCallback` |
| 78 | 0 | declaration | export function | `sendSessionActivitySignal` |
| 84 | 0 | declaration | export function | `isSessionActivityTrackingActive` |
| 92 | 0 | declaration | export function | `startSessionActivity` |
| 103 | 2 | nested feature | method/function body | `registerCleanup` |
| 121 | 0 | declaration | export function | `stopSessionActivity` |
| 125 | 1 | function-valued constant | function constant | `n` |

### `utils/sessionEnvironment.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | constant/internal value | constant | `sessionEnvScript` |
| 15 | 0 | declaration | export async function | `getSessionEnvDirPath` |
| 25 | 0 | declaration | export async function | `getHookEnvFilePath` |
| 33 | 0 | declaration | export async function | `clearCwdEnvFiles` |
| 55 | 0 | declaration | export function | `invalidateSessionEnvCache` |
| 60 | 0 | declaration | export async function | `getSessionEnvironmentScript` |
| 77 | 3 | function-valued constant | function constant | `envScript` |
| 105 | 4 | function-valued constant | function constant | `content` |
| 146 | 0 | constant/internal value | constant | `HOOK_ENV_PRIORITY` |
| 152 | 0 | constant/internal value | constant | `HOOK_ENV_REGEX` |
| 155 | 0 | declaration | function | `sortHookEnvFiles` |

### `utils/sessionEnvVars.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `sessionEnvVars` |
| 8 | 0 | declaration | export function | `getSessionEnvVars` |
| 12 | 0 | declaration | export function | `setSessionEnvVar` |
| 16 | 0 | declaration | export function | `deleteSessionEnvVar` |
| 20 | 0 | declaration | export function | `clearSessionEnvVars` |

### `utils/sessionFileAccessHooks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 32 | 0 | constant/internal value | constant | `teamMemPaths` |
| 35 | 0 | constant/internal value | constant | `teamMemWatcher` |
| 38 | 0 | constant/internal value | constant | `memoryShapeTelemetry` |
| 49 | 0 | declaration | function | `getFilePathFromInput` |
| 75 | 0 | declaration | function | `getSessionFileTypeFromInput` |
| 123 | 0 | declaration | export function | `isMemoryFileAccess` |
| 146 | 0 | declaration | async function | `handleSessionFileAccess` |
| 233 | 0 | declaration | export function | `registerSessionFileAccessHooks` |

### `utils/sessionIngressAuth.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | function | `getTokenFromFileDescriptor` |
| 101 | 0 | declaration | export function | `getSessionIngressAuthToken` |
| 117 | 0 | declaration | export function | `getSessionIngressAuthHeaders` |
| 138 | 0 | declaration | export function | `updateSessionIngressAuthToken` |

### `utils/sessionRestore.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `AgentDefinition` |
| 18 | 1 | type/type-alias | type | `AgentDefinitionsResult` |
| 34 | 1 | type/type-alias | type | `AttributionState` |
| 64 | 0 | type/type-alias | type | `ResumeResult` |
| 77 | 0 | declaration | function | `extractTodosFromTranscript` |
| 99 | 0 | declaration | export function | `restoreSessionStateFromLog` |
| 157 | 0 | declaration | export function | `computeRestoredAttributionState` |
| 175 | 0 | declaration | export function | `computeStandaloneAgentContext` |
| 200 | 0 | declaration | export function | `restoreAgentFromSession` |
| 251 | 0 | declaration | export async function | `refreshAgentDefinitionsForModeSwitch` |
| 276 | 0 | type/type-alias | export type | `ProcessedResume` |
| 289 | 0 | type/type-alias | type | `CoordinatorModeApi` |
| 290 | 1 | type member | interface/type method signature | `matchSessionMode` |
| 291 | 1 | type member | interface/type method signature | `isCoordinatorMode` |
| 297 | 0 | type/type-alias | type | `ResumeLoadResult` |
| 332 | 0 | declaration | export function | `restoreWorktreeForResume` |
| 380 | 0 | declaration | export function | `exitRestoredWorktree` |
| 409 | 0 | declaration | export async function | `processResumedConversation` |

### `utils/sessionStart.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | type | `SessionStartHooksOptions` |
| 28 | 0 | declaration | export function | `takeInitialUserMessage` |
| 35 | 0 | declaration | export async function | `processSessionStartHooks` |
| 177 | 0 | declaration | export async function | `processSetupHooks` |

### `utils/sessionState.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | export type | `SessionState` |
| 15 | 0 | type/type-alias | export type | `RequiresActionDetails` |
| 32 | 0 | type/type-alias | export type | `SessionExternalMetadata` |
| 47 | 0 | type/type-alias | type | `SessionStateChangedListener` |
| 51 | 0 | type/type-alias | type | `SessionMetadataChangedListener` |
| 54 | 0 | type/type-alias | type | `PermissionModeChangedListener` |
| 56 | 0 | constant/internal value | constant | `stateListener` |
| 57 | 0 | constant/internal value | constant | `metadataListener` |
| 58 | 0 | constant/internal value | constant | `permissionModeListener` |
| 60 | 0 | declaration | export function | `setSessionStateChangedListener` |
| 66 | 0 | declaration | export function | `setSessionMetadataChangedListener` |
| 79 | 0 | declaration | export function | `setPermissionModeChangedListener` |
| 85 | 0 | constant/internal value | constant | `hasPendingAction` |
| 86 | 0 | constant/internal value | constant | `currentState` |
| 88 | 0 | declaration | export function | `getSessionState` |
| 92 | 0 | declaration | export function | `notifySessionStateChanged` |
| 136 | 0 | declaration | export function | `notifySessionMetadataChanged` |
| 148 | 0 | declaration | export function | `notifyPermissionModeChanged` |

### `utils/sessionStorage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 39 | 1 | type/type-alias | type | `AgentId` |
| 42 | 1 | type/type-alias | type | `SessionId` |
| 46 | 1 | type/type-alias | type | `ContentReplacementEntry` |
| 47 | 1 | type/type-alias | type | `ContextCollapseCommitEntry` |
| 48 | 1 | type/type-alias | type | `ContextCollapseSnapshotEntry` |
| 49 | 1 | type/type-alias | type | `Entry` |
| 50 | 1 | type/type-alias | type | `FileHistorySnapshotMessage` |
| 51 | 1 | type/type-alias | type | `LogOption` |
| 52 | 1 | type/type-alias | type | `PersistedWorktreeSession` |
| 53 | 1 | type/type-alias | type | `SerializedMessage` |
| 55 | 1 | type/type-alias | type | `TranscriptMessage` |
| 99 | 0 | constant/internal value | constant | `VERSION` |
| 101 | 0 | type/type-alias | type | `Transcript` |
| 123 | 0 | constant/internal value | constant | `MAX_TOMBSTONE_REWRITE_BYTES` |
| 125 | 0 | constant/internal value | constant | `SKIP_FIRST_PROMPT_PATTERN` |
| 139 | 0 | declaration | export function | `isTranscriptMessage` |
| 154 | 0 | declaration | export function | `isChainParticipant` |
| 158 | 0 | type/type-alias | type | `LegacyProgressEntry` |
| 169 | 0 | declaration | function | `isLegacyProgressEntry` |
| 186 | 0 | constant/internal value | constant | `EPHEMERAL_PROGRESS_TYPES` |
| 194 | 0 | declaration | export function | `isEphemeralToolProgress` |
| 198 | 0 | declaration | export function | `getProjectsDir` |
| 202 | 0 | declaration | export function | `getTranscriptPath` |
| 207 | 0 | declaration | export function | `getTranscriptPathForSession` |
| 229 | 0 | constant/exported value | export constant | `MAX_TRANSCRIPT_READ_BYTES` |
| 234 | 0 | constant/internal value | constant | `agentTranscriptSubdirs` |
| 236 | 0 | declaration | export function | `setAgentTranscriptSubdir` |
| 243 | 0 | declaration | export function | `clearAgentTranscriptSubdir` |
| 247 | 0 | declaration | export function | `getAgentTranscriptPath` |
| 260 | 0 | declaration | function | `getAgentMetadataPath` |
| 264 | 0 | type/type-alias | export type | `AgentMetadata` |
| 283 | 0 | declaration | export async function | `writeAgentMetadata` |
| 292 | 0 | declaration | export async function | `readAgentMetadata` |
| 305 | 0 | type/type-alias | export type | `RemoteAgentMetadata` |
| 320 | 0 | declaration | function | `getRemoteAgentsDir` |
| 327 | 0 | declaration | function | `getRemoteAgentMetadataPath` |
| 337 | 0 | declaration | export async function | `writeRemoteAgentMetadata` |
| 346 | 0 | declaration | export async function | `readRemoteAgentMetadata` |
| 359 | 0 | declaration | export async function | `deleteRemoteAgentMetadata` |
| 373 | 0 | declaration | export async function | `listRemoteAgentMetadata` |
| 401 | 0 | declaration | export function | `sessionIdExists` |
| 414 | 0 | declaration | export function | `getNodeEnv` |
| 419 | 0 | declaration | export function | `getUserType` |
| 423 | 0 | declaration | function | `getEntrypoint` |
| 427 | 0 | declaration | export function | `isCustomTitleEnabled` |
| 436 | 0 | function-valued constant | export function constant | `getProjectDir` |
| 440 | 0 | constant/internal value | constant | `project` |
| 441 | 0 | constant/internal value | constant | `cleanupRegistered` |
| 443 | 0 | declaration | function | `getProject` |
| 449 | 3 | nested feature | method/function body | `registerCleanup` |
| 473 | 0 | declaration | export function | `resetProjectFlushStateForTesting` |
| 482 | 0 | declaration | export function | `resetProjectForTesting` |
| 486 | 0 | declaration | export function | `setSessionFileForTesting` |
| 490 | 0 | type/type-alias | type | `InternalEventWriter` |
| 501 | 0 | declaration | export function | `setInternalEventWriter` |
| 505 | 0 | type/type-alias | type | `InternalEventReader` |
| 514 | 0 | declaration | export function | `setInternalEventReader` |
| 526 | 0 | declaration | export function | `setRemoteIngressUrlForTesting` |
| 530 | 0 | constant/internal value | constant | `REMOTE_FLUSH_INTERVAL_MS` |
| 532 | 0 | type/class | class | `Project` |
| 570 | 1 | nested feature | method/function body | `constructor` |
| 573 | 1 | nested feature | method/function body | `_resetFlushState` |
| 582 | 1 | nested feature | method/function body | `incrementPendingWrites` |
| 586 | 1 | nested feature | method/function body | `decrementPendingWrites` |
| 597 | 1 | nested feature | method/function body | `trackWrite` |
| 606 | 1 | nested feature | method/function body | `enqueueWrite` |
| 618 | 1 | nested feature | method/function body | `scheduleDrain` |
| 634 | 1 | nested feature | method/function body | `appendToFile` |
| 645 | 1 | nested feature | method/function body | `drainWriteQueue` |
| 688 | 1 | nested feature | method/function body | `resetSessionFile` |
| 721 | 1 | nested feature | method/function body | `reAppendSessionMetadata` |
| 841 | 1 | nested feature | method/function body | `flush` |
| 871 | 1 | nested feature | method/function body | `removeMessageByUuid` |
| 960 | 1 | nested feature | method/function body | `shouldSkipPersistence` |
| 976 | 1 | nested feature | method/function body | `materializeSessionFile` |
| 1101 | 1 | nested feature | method/function body | `insertQueueOperation` |
| 1107 | 1 | nested feature | method/function body | `insertAttributionSnapshot` |
| 1128 | 1 | nested feature | method/function body | `appendEntry` |
| 1271 | 1 | nested feature | method/function body | `ensureCurrentSessionFile` |
| 1302 | 1 | nested feature | method/function body | `persistToRemote` |
| 1345 | 1 | nested feature | method/function body | `setRemoteIngressUrl` |
| 1354 | 1 | nested feature | method/function body | `setInternalEventWriter` |
| 1363 | 1 | nested feature | method/function body | `setInternalEventReader` |
| 1370 | 1 | nested feature | method/function body | `setInternalSubagentEventReader` |
| 1377 | 1 | nested feature | method/function body | `getInternalEventReader` |
| 1381 | 1 | nested feature | method/function body | `getInternalSubagentEventReader` |
| 1386 | 0 | type/type-alias | export type | `TeamInfo` |
| 1408 | 0 | declaration | export async function | `recordTranscript` |
| 1451 | 0 | declaration | export async function | `recordSidechainTranscript` |
| 1464 | 0 | declaration | export async function | `recordQueueOperation` |
| 1472 | 0 | declaration | export async function | `removeTranscriptMessage` |
| 1476 | 0 | declaration | export async function | `recordFileHistorySnapshot` |
| 1488 | 0 | declaration | export async function | `recordAttributionSnapshot` |
| 1494 | 0 | declaration | export async function | `recordContentReplacement` |
| 1505 | 0 | declaration | export async function | `resetSessionFilePointer` |
| 1530 | 0 | declaration | export function | `adoptResumedSessionFile` |
| 1541 | 0 | declaration | export async function | `recordContextCollapseCommit` |
| 1563 | 0 | declaration | export async function | `recordContextCollapseSnapshot` |
| 1583 | 0 | declaration | export async function | `flushSessionStorage` |
| 1587 | 0 | declaration | export async function | `hydrateRemoteSession` |
| 1632 | 0 | declaration | export async function | `hydrateFromCCRv2InternalEvents` |
| 1725 | 0 | declaration | function | `extractFirstPrompt` |
| 1746 | 0 | declaration | export function | `getFirstMeaningfulUserMessageTextContent` |
| 1814 | 0 | declaration | export function | `removeExtraFields` |
| 1839 | 0 | declaration | function | `applyPreservedSegmentRelinks` |
| 1842 | 1 | type/type-alias | type | `Seg` |
| 1982 | 0 | declaration | function | `applySnipRemovals` |
| 1986 | 1 | type/type-alias | type | `WithSnipMeta` |
| 1989 | 2 | function-valued constant | function constant | `removedUuids` |
| 2014 | 1 | function-valued constant | function constant | `resolve` |
| 2046 | 0 | declaration | function | `findLatestMessage` |
| 2069 | 0 | declaration | export function | `buildConversationChain` |
| 2118 | 0 | declaration | function | `recoverOrphanedParallelToolResults` |
| 2123 | 1 | type/type-alias | type | `ChainAssistant` |
| 2224 | 0 | declaration | export function | `checkResumeConsistency` |
| 2248 | 0 | declaration | function | `buildFileHistorySnapshotChain` |
| 2280 | 0 | declaration | function | `buildAttributionSnapshotChain` |
| 2294 | 0 | declaration | export async function | `loadTranscriptFromFile` |
| 2399 | 0 | declaration | function | `hasVisibleUserContent` |
| 2430 | 0 | declaration | function | `hasVisibleAssistantContent` |
| 2453 | 0 | declaration | function | `countVisibleMessages` |
| 2479 | 0 | declaration | function | `convertToLogOption` |
| 2526 | 0 | declaration | async function | `trackSessionBranchingAnalytics` |
| 2534 | 3 | function-valued constant | function constant | `newCount` |
| 2559 | 0 | declaration | export async function | `fetchLogs` |
| 2572 | 0 | declaration | function | `appendEntryToFile` |
| 2592 | 0 | declaration | function | `readFileTailSync` |
| 2617 | 0 | declaration | export async function | `saveCustomTitle` |
| 2667 | 0 | declaration | export function | `saveAiGeneratedTitle` |
| 2681 | 0 | declaration | export function | `saveTaskSummary` |
| 2690 | 0 | declaration | export async function | `saveTag` |
| 2705 | 0 | declaration | export async function | `linkSessionToPR` |
| 2731 | 0 | declaration | export function | `getCurrentSessionTag` |
| 2739 | 0 | declaration | export function | `getCurrentSessionTitle` |
| 2749 | 0 | declaration | export function | `getCurrentSessionAgentColor` |
| 2758 | 0 | declaration | export function | `restoreSessionMetadata` |
| 2792 | 0 | declaration | export function | `clearSessionMetadata` |
| 2815 | 0 | declaration | export function | `reAppendSessionMetadata` |
| 2819 | 0 | declaration | export async function | `saveAgentName` |
| 2838 | 0 | declaration | export async function | `saveAgentColor` |
| 2861 | 0 | declaration | export function | `saveAgentSetting` |
| 2870 | 0 | declaration | export function | `cacheSessionTitle` |
| 2879 | 0 | declaration | export function | `saveMode` |
| 2889 | 0 | declaration | export function | `saveWorktreeState` |
| 2927 | 0 | declaration | export function | `getSessionIdFromLog` |
| 2940 | 0 | declaration | export function | `isLiteLog` |
| 2949 | 0 | declaration | export async function | `loadFullLog` |
| 3065 | 0 | declaration | export async function | `searchSessionsByCustomTitle` |
| 3113 | 0 | constant/internal value | constant | `METADATA_TYPE_MARKERS` |
| 3124 | 0 | constant/internal value | constant | `METADATA_MARKER_BUFS` |
| 3126 | 0 | constant/internal value | constant | `METADATA_PREFIX_BOUND` |
| 3130 | 0 | declaration | function | `resolveMetadataBuf` |
| 3157 | 0 | declaration | async function | `scanPreBoundaryMetadata` |
| 3275 | 0 | declaration | function | `pickDepthOneUuidCandidate` |
| 3306 | 0 | declaration | function | `walkChainBeforeParse` |
| 3472 | 0 | declaration | export async function | `loadTranscriptFile` |
| 3818 | 0 | declaration | async function | `loadSessionFile` |
| 3842 | 0 | function-valued constant | function constant | `getSessionMessages` |
| 3854 | 0 | declaration | export function | `clearSessionMessagesCache` |
| 3861 | 0 | declaration | export async function | `doesMessageExistInSession` |
| 3869 | 0 | declaration | export async function | `getLastSessionLog` |
| 3939 | 0 | declaration | export async function | `loadMessageLogs` |
| 3963 | 0 | declaration | export async function | `loadAllProjectsMessageLogs` |
| 3978 | 0 | declaration | async function | `loadAllProjectsMessageLogsFull` |
| 4018 | 0 | declaration | export async function | `loadAllProjectsMessageLogsProgressive` |
| 4064 | 0 | type/type-alias | export type | `SessionLogResult` |
| 4073 | 0 | declaration | export async function | `loadSameRepoMessageLogs` |
| 4086 | 0 | declaration | export async function | `loadSameRepoMessageLogsProgressive` |
| 4113 | 0 | declaration | async function | `getStatOnlyLogsForWorktrees` |
| 4190 | 0 | declaration | export async function | `getAgentTranscript` |
| 4244 | 0 | declaration | export function | `extractAgentIdsFromMessages` |
| 4271 | 0 | declaration | export function | `extractTeammateTranscriptsFromTasks` |
| 4297 | 0 | declaration | export async function | `loadSubagentTranscripts` |
| 4325 | 0 | declaration | export async function | `loadAllSubagentTranscriptsFromDisk` |
| 4351 | 0 | declaration | export function | `isLoggableMessage` |
| 4369 | 0 | declaration | function | `collectReplIds` |
| 4396 | 0 | declaration | function | `transformMessagesForExternalTranscript` |
| 4450 | 0 | declaration | export function | `cleanMessagesForLogging` |
| 4468 | 0 | declaration | export async function | `getLogByIndex` |
| 4478 | 0 | declaration | export async function | `findUnresolvedToolUse` |
| 4526 | 0 | declaration | export async function | `getSessionFilesWithMtime` |
| 4577 | 0 | constant/internal value | constant | `INITIAL_ENRICH_COUNT` |
| 4579 | 0 | type/type-alias | type | `LiteMetadata` |
| 4598 | 0 | declaration | export async function | `loadAllLogsFromSessionFile` |
| 4701 | 0 | declaration | async function | `getLogsWithoutIndex` |
| 4739 | 0 | declaration | async function | `readLiteMetadata` |
| 4818 | 0 | declaration | function | `extractFirstPromptFromChunk` |
| 4921 | 0 | declaration | function | `extractJsonStringFieldPrefix` |
| 4955 | 0 | declaration | function | `deduplicateLogsBySessionId` |
| 4975 | 0 | declaration | export async function | `getSessionFilesLite` |
| 5023 | 0 | declaration | async function | `enrichLog` |
| 5077 | 0 | declaration | export async function | `enrichLogs` |

### `utils/sessionStoragePortable.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | constant/exported value | export constant | `LITE_READ_BUF_SIZE` |
| 23 | 0 | constant/internal value | constant | `uuidRegex` |
| 26 | 0 | declaration | export function | `validateUuid` |
| 39 | 0 | declaration | export function | `unescapeJsonString` |
| 53 | 0 | declaration | export function | `extractJsonStringField` |
| 82 | 0 | declaration | export function | `extractLastJsonStringField` |
| 123 | 0 | constant/internal value | constant | `SKIP_FIRST_PROMPT_PATTERN` |
| 126 | 0 | constant/internal value | constant | `COMMAND_NAME_RE` |
| 135 | 0 | declaration | export function | `extractFirstPromptFromHead` |
| 215 | 0 | declaration | export async function | `readHeadAndTail` |
| 244 | 0 | type/type-alias | export type | `LiteSessionFile` |
| 256 | 0 | declaration | export async function | `readSessionLite` |
| 293 | 0 | constant/exported value | export constant | `MAX_SANITIZED_LENGTH` |
| 295 | 0 | declaration | function | `simpleHash` |
| 311 | 0 | declaration | export function | `sanitizePath` |
| 325 | 0 | declaration | export function | `getProjectsDir` |
| 329 | 0 | declaration | export function | `getProjectDir` |
| 339 | 0 | declaration | export async function | `canonicalizePath` |
| 354 | 0 | declaration | export async function | `findProjectDir` |
| 403 | 0 | declaration | export async function | `resolveSessionFilePath` |
| 473 | 0 | constant/internal value | constant | `TRANSCRIPT_READ_CHUNK_SIZE` |
| 480 | 0 | constant/exported value | export constant | `SKIP_PRECOMPACT_THRESHOLD` |
| 485 | 0 | declaration | function | `compactBoundaryMarker` |
| 493 | 0 | declaration | function | `parseBoundaryLine` |
| 523 | 0 | type/type-alias | type | `Sink` |
| 525 | 0 | declaration | function | `sinkWrite` |
| 539 | 0 | declaration | function | `hasPrefix` |
| 551 | 0 | constant/internal value | constant | `ATTR_SNAP_PREFIX` |
| 552 | 0 | constant/internal value | constant | `SYSTEM_PREFIX` |
| 553 | 0 | constant/internal value | constant | `LF` |
| 554 | 0 | constant/internal value | constant | `LF_BYTE` |
| 555 | 0 | constant/internal value | constant | `BOUNDARY_SEARCH_BOUND` |
| 557 | 0 | type/type-alias | type | `LoadState` |
| 572 | 0 | declaration | function | `processStraddle` |
| 614 | 0 | declaration | function | `scanChunkLines` |
| 664 | 0 | declaration | function | `captureSnap` |
| 689 | 0 | declaration | function | `captureCarry` |
| 699 | 0 | declaration | function | `finalizeOutput` |
| 717 | 0 | declaration | export async function | `readTranscriptForLoad` |

### `utils/sessionTitle.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | constant/internal value | constant | `MAX_CONVERSATION_TEXT` |
| 33 | 0 | declaration | export function | `extractConversationText` |
| 56 | 0 | constant/internal value | constant | `SESSION_TITLE_PROMPT` |
| 70 | 0 | constant/internal value | constant | `titleSchema` |
| 79 | 0 | declaration | export async function | `generateSessionTitle` |

### `utils/sessionUrl.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `ParsedSessionUrl` |
| 20 | 0 | declaration | export function | `parseSessionIdentifier` |

### `utils/set.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `difference` |
| 17 | 0 | declaration | export function | `intersects` |
| 32 | 0 | declaration | export function | `every` |
| 44 | 0 | declaration | export function | `union` |

### `utils/settings/allErrors.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export function | `getSettingsWithAllErrors` |

### `utils/settings/applySettingsChange.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 33 | 0 | declaration | export function | `applySettingsChange` |

### `utils/settings/changeDetector.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `ConfigChangeSource` |
| 31 | 0 | constant/internal value | constant | `FILE_STABILITY_THRESHOLD_MS` |
| 38 | 0 | constant/internal value | constant | `FILE_STABILITY_POLL_INTERVAL_MS` |
| 45 | 0 | constant/internal value | constant | `INTERNAL_WRITE_WINDOW_MS` |
| 51 | 0 | constant/internal value | constant | `MDM_POLL_INTERVAL_MS` |
| 62 | 0 | constant/internal value | constant | `DELETION_GRACE_MS` |
| 65 | 0 | constant/internal value | constant | `watcher` |
| 66 | 0 | constant/internal value | constant | `mdmPollTimer` |
| 67 | 0 | constant/internal value | constant | `lastMdmSnapshot` |
| 68 | 0 | constant/internal value | constant | `initialized` |
| 69 | 0 | constant/internal value | constant | `disposed` |
| 70 | 0 | constant/internal value | constant | `pendingDeletions` |
| 71 | 0 | constant/internal value | constant | `settingsChanged` |
| 84 | 0 | declaration | export async function | `initialize` |
| 113 | 2 | nested feature | object function property | `ignored` |
| 154 | 0 | declaration | export function | `dispose` |
| 173 | 0 | constant/exported value | export constant | `subscribe` |
| 180 | 0 | declaration | async function | `getWatchTargets` |
| 252 | 0 | declaration | function | `settingSourceToConfigChangeSource` |
| 268 | 0 | declaration | function | `handleChange` |
| 308 | 0 | declaration | function | `handleAdd` |
| 330 | 0 | declaration | function | `handleDelete` |
| 362 | 0 | declaration | function | `getSourceForPath` |
| 381 | 0 | declaration | function | `startMdmPoll` |
| 393 | 2 | nested feature | method/function body | `void` |
| 437 | 0 | declaration | function | `fanOut` |
| 447 | 0 | declaration | export function | `notifyChange` |
| 461 | 0 | declaration | export function | `resetForTesting` |
| 482 | 0 | constant/exported value | export constant | `settingsChangeDetector` |

### `utils/settings/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/exported value | export constant | `SETTING_SOURCES` |
| 24 | 0 | type/type-alias | export type | `SettingSource` |
| 26 | 0 | declaration | export function | `getSettingSourceName` |
| 46 | 0 | declaration | export function | `getSourceDisplayName` |
| 72 | 0 | declaration | export function | `getSettingSourceDisplayNameLowercase` |
| 100 | 0 | declaration | export function | `getSettingSourceDisplayNameCapitalized` |
| 128 | 0 | declaration | export function | `parseSettingSourcesFlag` |
| 159 | 0 | declaration | export function | `getEnabledSettingSources` |
| 174 | 0 | declaration | export function | `isSettingSourceEnabled` |
| 182 | 0 | type/type-alias | export type | `EditableSettingSource` |
| 191 | 0 | constant/exported value | export constant | `SOURCES` |
| 201 | 0 | constant/exported value | export constant | `CLAUDE_CODE_SETTINGS_SCHEMA_URL` |

### `utils/settings/internalWrites.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `timestamps` |
| 17 | 0 | declaration | export function | `markInternalWrite` |
| 26 | 0 | declaration | export function | `consumeInternalWrite` |
| 35 | 0 | declaration | export function | `clearInternalWrites` |

### `utils/settings/managedPath.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | function-valued constant | export function constant | `getManagedFilePath` |
| 32 | 0 | function-valued constant | export function constant | `getManagedSettingsDropInDir` |

### `utils/settings/mdm/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/exported value | export constant | `MACOS_PREFERENCE_DOMAIN` |
| 23 | 0 | constant/exported value | export constant | `WINDOWS_REGISTRY_KEY_PATH_HKLM` |
| 25 | 0 | constant/exported value | export constant | `WINDOWS_REGISTRY_KEY_PATH_HKCU` |
| 29 | 0 | constant/exported value | export constant | `WINDOWS_REGISTRY_VALUE_NAME` |
| 32 | 0 | constant/exported value | export constant | `PLUTIL_PATH` |
| 35 | 0 | constant/exported value | export constant | `PLUTIL_ARGS_PREFIX` |
| 38 | 0 | constant/exported value | export constant | `MDM_SUBPROCESS_TIMEOUT_MS` |
| 45 | 0 | declaration | export function | `getMacOSPlistPaths` |

### `utils/settings/mdm/rawRead.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | type/type-alias | export type | `RawReadResult` |
| 30 | 0 | constant/internal value | constant | `rawReadPromise` |
| 32 | 0 | declaration | function | `execFilePromise` |
| 55 | 0 | declaration | export function | `fireRawRead` |
| 120 | 0 | declaration | export function | `startMdmRawRead` |
| 128 | 0 | declaration | export function | `getMdmRawReadPromise` |

### `utils/settings/mdm/settings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 1 | type/type-alias | type | `ValidationError` |
| 46 | 1 | type/type-alias | type | `RawReadResult` |
| 53 | 0 | type/type-alias | type | `MdmResult` |
| 54 | 0 | constant/internal value | constant | `EMPTY_RESULT` |
| 55 | 0 | constant/internal value | constant | `mdmCache` |
| 56 | 0 | constant/internal value | constant | `hkcuCache` |
| 57 | 0 | constant/internal value | constant | `mdmLoadPromise` |
| 67 | 0 | declaration | export function | `startMdmSettingsLoad` |
| 104 | 0 | declaration | export async function | `ensureMdmSettingsLoaded` |
| 124 | 0 | declaration | export function | `getMdmSettings` |
| 132 | 0 | declaration | export function | `getHkcuSettings` |
| 143 | 0 | declaration | export function | `clearMdmSettingsCache` |
| 152 | 0 | declaration | export function | `setMdmSettingsCache` |
| 166 | 0 | declaration | export async function | `refreshMdmSettings` |
| 183 | 0 | declaration | export function | `parseCommandOutputAsSettings` |
| 208 | 0 | declaration | export function | `parseRegQueryStdout` |
| 228 | 0 | declaration | function | `consumeRawReadResult` |
| 280 | 0 | declaration | function | `hasManagedSettingsFile` |

### `utils/settings/permissionValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | function | `isEscaped` |
| 29 | 0 | declaration | function | `countUnescapedChar` |
| 43 | 0 | declaration | function | `hasUnescapedEmptyParens` |
| 58 | 0 | declaration | export function | `validatePermissionRule` |
| 244 | 4 | constant/exported value | export constant | `PermissionRuleSchema` |

### `utils/settings/pluginOnlyPolicy.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `CustomizationSurface` |
| 19 | 0 | declaration | export function | `isRestrictedToPluginOnly` |
| 40 | 0 | constant/internal value | constant | `ADMIN_TRUSTED_SOURCES` |
| 58 | 0 | declaration | export function | `isSourceAdminTrusted` |

### `utils/settings/schemaOutput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `generateSettingsJSONSchema` |

### `utils/settings/settings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 1 | type/type-alias | type | `EditableSettingSource` |
| 29 | 1 | type/type-alias | type | `SettingSource` |
| 51 | 1 | type/type-alias | type | `SettingsWithErrors` |
| 52 | 1 | type/type-alias | type | `ValidationError` |
| 58 | 0 | declaration | function | `getManagedSettingsFilePath` |
| 74 | 0 | declaration | export function | `loadManagedFileSettings` |
| 127 | 0 | declaration | export function | `getManagedFileSettingsPresence` |
| 157 | 0 | declaration | function | `handleFileSystemError` |
| 178 | 0 | declaration | export function | `parseSettingsFile` |
| 201 | 0 | declaration | function | `parseSettingsFileUncached` |
| 239 | 0 | declaration | export function | `getSettingsRootPathForSource` |
| 264 | 0 | declaration | function | `getUserSettingsFilePath` |
| 274 | 0 | declaration | export function | `getSettingsFilePathForSource` |
| 298 | 0 | declaration | export function | `getRelativeSettingsFilePathForSource` |
| 309 | 0 | declaration | export function | `getSettingsForSource` |
| 319 | 0 | declaration | function | `getSettingsForSourceUncached` |
| 375 | 0 | declaration | export function | `getPolicySettingsOrigin` |
| 416 | 0 | declaration | export function | `updateSettingsForSource` |
| 529 | 0 | declaration | function | `mergeArrays` |
| 538 | 0 | declaration | export function | `settingsMergeCustomizer` |
| 558 | 0 | declaration | export function | `getManagedSettingsKeysForLogging` |
| 639 | 0 | constant/internal value | constant | `isLoadingSettings` |
| 645 | 0 | declaration | function | `loadSettingsFromDisk` |
| 812 | 0 | declaration | export function | `getInitialSettings` |
| 820 | 0 | constant/exported value | export constant | `getSettings_DEPRECATED` |
| 822 | 0 | type/type-alias | export type | `SettingsWithSources` |
| 836 | 0 | declaration | export function | `getSettingsWithSources` |
| 856 | 0 | declaration | export function | `getSettingsWithErrors` |
| 882 | 0 | declaration | export function | `hasSkipDangerousModePermissionPrompt` |
| 896 | 0 | declaration | export function | `hasAutoModeOptIn` |
| 918 | 0 | declaration | export function | `getUseAutoModeDuringPlan` |
| 936 | 0 | declaration | export function | `getAutoModeConfig` |
| 984 | 0 | declaration | export function | `rawSettingsContainsKey` |

### `utils/settings/settingsCache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/internal value | constant | `sessionSettingsCache` |
| 7 | 0 | declaration | export function | `getSessionSettingsCache` |
| 11 | 0 | declaration | export function | `setSessionSettingsCache` |
| 20 | 0 | constant/internal value | constant | `perSourceCache` |
| 22 | 0 | declaration | export function | `getCachedSettingsForSource` |
| 29 | 0 | declaration | export function | `setCachedSettingsForSource` |
| 41 | 0 | type/type-alias | type | `ParsedSettings` |
| 45 | 0 | constant/internal value | constant | `parseFileCache` |
| 47 | 0 | declaration | export function | `getCachedParsedFile` |
| 51 | 0 | declaration | export function | `setCachedParsedFile` |
| 55 | 0 | declaration | export function | `resetSettingsCache` |
| 68 | 0 | declaration | export function | `getPluginSettingsBase` |
| 72 | 0 | declaration | export function | `setPluginSettingsBase` |
| 78 | 0 | declaration | export function | `clearPluginSettingsBase` |

### `utils/settings/toolValidationConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `ToolValidationConfig` |
| 26 | 0 | constant/exported value | export constant | `TOOL_VALIDATION_CONFIG` |
| 43 | 2 | nested feature | object function property | `WebSearch` |
| 56 | 2 | nested feature | object function property | `WebFetch` |
| 91 | 0 | declaration | export function | `isFilePatternTool` |
| 96 | 0 | declaration | export function | `isBashPrefixTool` |
| 101 | 0 | declaration | export function | `getCustomValidation` |

### `utils/settings/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 1 | type/type-alias | type | `AgentHook` |
| 17 | 1 | type/type-alias | type | `BashCommandHook` |
| 18 | 1 | type/type-alias | type | `HookCommand` |
| 20 | 1 | type/type-alias | type | `HookMatcher` |
| 23 | 1 | type/type-alias | type | `HooksSettings` |
| 24 | 1 | type/type-alias | type | `HttpHook` |
| 25 | 1 | type/type-alias | type | `PromptHook` |
| 35 | 0 | constant/exported value | export constant | `EnvironmentVariablesSchema` |
| 42 | 0 | constant/exported value | export constant | `PermissionsSchema` |
| 91 | 0 | constant/exported value | export constant | `ExtraKnownMarketplaceSchema` |
| 115 | 0 | constant/exported value | export constant | `AllowedMcpServerEntrySchema` |
| 164 | 0 | constant/exported value | export constant | `DeniedMcpServerEntrySchema` |
| 248 | 0 | constant/exported value | export constant | `CUSTOMIZATION_SURFACES` |
| 255 | 0 | constant/exported value | export constant | `SettingsSchema` |
| 1079 | 1 | type/type-alias | export type | `PluginHookMatcher` |
| 1091 | 1 | type/type-alias | export type | `SkillHookMatcher` |
| 1098 | 1 | type/type-alias | export type | `AllowedMcpServerEntry` |
| 1101 | 1 | type/type-alias | export type | `DeniedMcpServerEntry` |
| 1104 | 1 | type/type-alias | export type | `SettingsJson` |
| 1109 | 1 | declaration | export function | `isMcpServerNameEntry` |
| 1118 | 1 | declaration | export function | `isMcpServerCommandEntry` |
| 1127 | 1 | declaration | export function | `isMcpServerUrlEntry` |
| 1136 | 1 | type/type-alias | export type | `UserConfigValues` |
| 1144 | 1 | type/type-alias | export type | `PluginConfig` |

### `utils/settings/validateEditTool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | declaration | export function | `validateInputForSettingsFileEdit` |

### `utils/settings/validation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | function | `isInvalidTypeIssue` |
| 23 | 0 | declaration | function | `isInvalidValueIssue` |
| 31 | 0 | declaration | function | `isUnrecognizedKeysIssue` |
| 37 | 0 | declaration | function | `isTooSmallIssue` |
| 46 | 0 | type/type-alias | export type | `FieldPath` |
| 48 | 0 | type/type-alias | export type | `ValidationError` |
| 74 | 0 | type/type-alias | export type | `SettingsWithErrors` |
| 85 | 0 | declaration | function | `getReceivedType` |
| 92 | 0 | declaration | function | `extractReceivedFromMessage` |
| 97 | 0 | declaration | export function | `formatZodError` |
| 179 | 0 | declaration | export function | `validateSettingsFileContent` |
| 224 | 0 | declaration | export function | `filterInvalidPermissionRules` |

### `utils/settings/validationTips.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | type | `ZodIssueCodeType` |
| 6 | 0 | type/type-alias | export type | `ValidationTip` |
| 11 | 0 | type/type-alias | export type | `TipContext` |
| 21 | 0 | type/type-alias | type | `TipMatcher` |
| 22 | 1 | nested feature | object function property | `matches` |
| 26 | 0 | constant/internal value | constant | `DOCUMENTATION_BASE` |
| 28 | 0 | constant/internal value | constant | `TIP_MATCHERS` |

### `utils/Shell.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 1 | type/type-alias | type | `ShellCommand` |
| 29 | 0 | re-export | type re-export | `ExecResult` |
| 44 | 0 | constant/internal value | constant | `DEFAULT_TIMEOUT` |
| 46 | 0 | type/type-alias | export type | `ShellConfig` |
| 50 | 0 | declaration | function | `isExecutable` |
| 73 | 0 | declaration | export async function | `findSuitableShell` |
| 139 | 0 | declaration | async function | `getShellConfigImpl` |
| 146 | 0 | function-valued constant | export function constant | `getShellConfig` |
| 148 | 0 | function-valued constant | export async function constant | `getPsProvider` |
| 156 | 0 | constant/internal value | constant | `resolveProvider` |
| 157 | 1 | nested feature | object function property | `bash` |
| 161 | 0 | type/type-alias | export type | `ExecOptions` |
| 181 | 0 | declaration | export async function | `exec` |
| 447 | 0 | declaration | export function | `setCwd` |

### `utils/shell/bashProvider.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 39 | 0 | declaration | function | `getDisableExtglobCommand` |
| 58 | 0 | declaration | export async function | `createBashShellProvider` |
| 200 | 2 | nested feature | method/function body | `getSpawnArgs` |

### `utils/shell/outputLimits.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/exported value | export constant | `BASH_MAX_OUTPUT_UPPER_LIMIT` |
| 4 | 0 | constant/exported value | export constant | `BASH_MAX_OUTPUT_DEFAULT` |
| 6 | 0 | declaration | export function | `getMaxOutputLength` |

### `utils/shell/powershellDetection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | async function | `probePath` |
| 24 | 0 | declaration | export async function | `findPowerShell` |
| 59 | 0 | constant/internal value | constant | `cachedPowerShellPath` |
| 65 | 0 | declaration | export function | `getCachedPowerShellPath` |
| 72 | 0 | type/type-alias | export type | `PowerShellEdition` |
| 87 | 0 | declaration | export async function | `getPowerShellEdition` |
| 105 | 0 | declaration | export function | `resetPowerShellCache` |

### `utils/shell/powershellProvider.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | declaration | export function | `buildPowerShellArgs` |
| 23 | 0 | declaration | function | `encodePowerShellCommand` |
| 27 | 0 | declaration | export function | `createPowerShellProvider` |
| 99 | 2 | nested feature | method/function body | `getSpawnArgs` |
| 103 | 2 | nested feature | method/function body | `getEnvironmentOverrides` |

### `utils/shell/prefix.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 28 | 0 | constant/internal value | constant | `DANGEROUS_SHELL_PREFIXES` |
| 49 | 0 | type/type-alias | export type | `CommandPrefixResult` |
| 57 | 0 | type/type-alias | export type | `CommandSubcommandPrefixResult` |
| 64 | 0 | type/type-alias | export type | `PrefixExtractorConfig` |
| 92 | 0 | declaration | export function | `createCommandPrefixExtractor` |
| 138 | 0 | declaration | export function | `createSubcommandPrefixExtractor` |
| 172 | 0 | declaration | async function | `getCommandPrefixImpl` |
| 332 | 0 | declaration | async function | `getCommandSubcommandPrefixImpl` |

### `utils/shell/readOnlyCommandValidation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | export type | `FlagArgType` |
| 26 | 0 | type/type-alias | export type | `ExternalCommandConfig` |
| 44 | 0 | constant/internal value | constant | `GIT_REF_SELECTION_FLAGS` |
| 51 | 0 | constant/internal value | constant | `GIT_DATE_FILTER_FLAGS` |
| 58 | 0 | constant/internal value | constant | `GIT_LOG_DISPLAY_FLAGS` |
| 67 | 0 | constant/internal value | constant | `GIT_COUNT_FLAGS` |
| 73 | 0 | constant/internal value | constant | `GIT_STAT_FLAGS` |
| 82 | 0 | constant/internal value | constant | `GIT_COLOR_FLAGS` |
| 88 | 0 | constant/internal value | constant | `GIT_PATCH_FLAGS` |
| 97 | 0 | constant/internal value | constant | `GIT_AUTHOR_FILTER_FLAGS` |
| 107 | 0 | constant/exported value | export constant | `GIT_READ_ONLY_COMMANDS` |
| 944 | 0 | declaration | function | `ghIsDangerousCallback` |
| 976 | 1 | function-valued constant | function constant | `slashCount` |
| 984 | 0 | constant/exported value | export constant | `GH_READ_ONLY_COMMANDS` |
| 1386 | 0 | constant/exported value | export constant | `DOCKER_READ_ONLY_COMMANDS` |
| 1416 | 0 | constant/exported value | export constant | `RIPGREP_READ_ONLY_COMMANDS` |
| 1504 | 0 | constant/exported value | export constant | `PYRIGHT_READ_ONLY_COMMANDS` |
| 1539 | 0 | constant/exported value | export constant | `EXTERNAL_READONLY_COMMANDS` |
| 1562 | 0 | declaration | export function | `containsVulnerableUncPath` |
| 1645 | 0 | constant/exported value | export constant | `FLAG_PATTERN` |
| 1650 | 0 | declaration | export function | `validateFlagArgument` |
| 1684 | 0 | declaration | export function | `validateFlags` |

### `utils/shell/resolveDefaultShell.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | declaration | export function | `resolveDefaultShell` |

### `utils/shell/shellProvider.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `SHELL_TYPES` |
| 2 | 0 | type/type-alias | export type | `ShellType` |
| 3 | 0 | constant/exported value | export constant | `DEFAULT_HOOK_SHELL` |
| 5 | 0 | type/type-alias | export type | `ShellProvider` |
| 26 | 1 | type member | interface/type method signature | `getSpawnArgs` |
| 32 | 1 | type member | interface/type method signature | `getEnvironmentOverrides` |

### `utils/shell/shellToolUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/exported value | export constant | `SHELL_TOOL_NAMES` |
| 17 | 0 | declaration | export function | `isPowerShellToolEnabled` |

### `utils/shell/specPrefix.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `URL_PROTOCOLS` |
| 21 | 0 | constant/exported value | export constant | `DEPTH_RULES` |
| 36 | 0 | constant/internal value | constant | `toArray` |
| 40 | 0 | declaration | function | `isKnownSubcommand` |
| 51 | 0 | declaration | function | `flagTakesArg` |
| 71 | 0 | declaration | function | `findFirstSubcommand` |
| 88 | 0 | declaration | export async function | `buildPrefix` |
| 139 | 0 | declaration | async function | `calculateDepth` |
| 211 | 0 | declaration | async function | `shouldStopAtArg` |

### `utils/ShellCommand.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | export type | `ExecResult` |
| 32 | 0 | type/type-alias | export type | `ShellCommand` |
| 33 | 1 | nested feature | object function property | `background` |
| 35 | 1 | nested feature | object function property | `kill` |
| 41 | 1 | nested feature | object function property | `cleanup` |
| 43 | 1 | nested feature | object function property | `callback` |
| 49 | 0 | constant/internal value | constant | `SIGKILL` |
| 50 | 0 | constant/internal value | constant | `SIGTERM` |
| 54 | 0 | constant/internal value | constant | `SIZE_WATCHDOG_INTERVAL_MS` |
| 56 | 0 | declaration | function | `prependStderr` |
| 66 | 0 | type/class | class | `StreamWrapper` |
| 73 | 1 | nested feature | method/function body | `constructor` |
| 92 | 1 | nested feature | method/function body | `cleanup` |
| 114 | 0 | type/class | class | `ShellCommandImpl` |
| 145 | 1 | nested feature | object function property | `callback` |
| 182 | 1 | method/accessor | get accessor | `status` |
| 345 | 1 | nested feature | method/function body | `kill` |
| 349 | 1 | nested feature | method/function body | `background` |
| 368 | 1 | nested feature | method/function body | `cleanup` |
| 387 | 0 | declaration | export function | `wrapSpawn` |
| 408 | 0 | type/class | class | `AbortedShellCommand` |
| 428 | 1 | nested feature | method/function body | `background` |
| 432 | 1 | nested feature | method/function body | `kill` |
| 434 | 1 | nested feature | method/function body | `cleanup` |
| 437 | 0 | declaration | export function | `createAbortedCommand` |
| 447 | 0 | declaration | export function | `createFailedCommand` |
| 459 | 2 | nested feature | method/function body | `background` |
| 462 | 2 | nested feature | method/function body | `kill` |
| 463 | 2 | nested feature | method/function body | `cleanup` |

### `utils/shellConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | constant/exported value | export constant | `CLAUDE_ALIAS_REGEX` |
| 14 | 0 | type/type-alias | type | `EnvLike` |
| 16 | 0 | type/type-alias | type | `ShellConfigOptions` |
| 26 | 0 | declaration | export function | `getShellConfigPaths` |
| 45 | 0 | declaration | export function | `filterClaudeAliases` |
| 81 | 0 | declaration | export async function | `readFileLines` |
| 96 | 0 | declaration | export async function | `writeFileLines` |
| 114 | 0 | declaration | export async function | `findClaudeAlias` |
| 142 | 0 | declaration | export async function | `findValidClaudeAlias` |

### `utils/sideQuery.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | type/type-alias | type | `MessageParam` |
| 22 | 0 | type/type-alias | type | `TextBlockParam` |
| 23 | 0 | type/type-alias | type | `Tool` |
| 24 | 0 | type/type-alias | type | `ToolChoice` |
| 25 | 0 | type/type-alias | type | `BetaMessage` |
| 26 | 0 | type/type-alias | type | `BetaJSONOutputFormat` |
| 27 | 0 | type/type-alias | type | `BetaThinkingConfigParam` |
| 29 | 0 | type/type-alias | export type | `SideQueryOptions` |
| 69 | 0 | declaration | function | `extractFirstUserMessageText` |
| 107 | 0 | declaration | export async function | `sideQuery` |

### `utils/sideQuestion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `BTW_PATTERN` |
| 22 | 0 | declaration | export function | `findBtwTriggerPositions` |
| 43 | 0 | type/type-alias | export type | `SideQuestionResult` |
| 53 | 0 | declaration | export async function | `runSideQuestion` |
| 86 | 2 | nested feature | object function property | `canUseTool` |
| 125 | 0 | declaration | function | `extractSideQuestionResponse` |

### `utils/signal.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | type/type-alias | export type | `Signal` |
| 20 | 1 | nested feature | object function property | `subscribe` |
| 22 | 1 | nested feature | object function property | `emit` |
| 24 | 1 | nested feature | object function property | `clear` |
| 27 | 0 | declaration | export function | `createSignal` |
| 30 | 2 | nested feature | method/function body | `subscribe` |
| 36 | 2 | nested feature | method/function body | `emit` |
| 39 | 2 | nested feature | method/function body | `clear` |

### `utils/sinks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | declaration | export function | `initSinks` |

### `utils/skills/skillChangeDetector.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 27 | 0 | constant/internal value | constant | `FILE_STABILITY_THRESHOLD_MS` |
| 32 | 0 | constant/internal value | constant | `FILE_STABILITY_POLL_INTERVAL_MS` |
| 42 | 0 | constant/internal value | constant | `RELOAD_DEBOUNCE_MS` |
| 49 | 0 | constant/internal value | constant | `POLLING_INTERVAL_MS` |
| 62 | 0 | constant/internal value | constant | `USE_POLLING` |
| 64 | 0 | constant/internal value | constant | `watcher` |
| 65 | 0 | constant/internal value | constant | `reloadTimer` |
| 66 | 0 | constant/internal value | constant | `pendingChangedPaths` |
| 67 | 0 | constant/internal value | constant | `initialized` |
| 68 | 0 | constant/internal value | constant | `disposed` |
| 69 | 0 | constant/internal value | constant | `dynamicSkillsCallbackRegistered` |
| 70 | 0 | constant/internal value | constant | `unregisterCleanup` |
| 71 | 0 | constant/internal value | constant | `skillsChanged` |
| 85 | 0 | declaration | export async function | `initialize` |
| 92 | 2 | nested feature | method/function body | `onDynamicSkillsLoaded` |
| 122 | 2 | nested feature | object function property | `ignored` |
| 146 | 0 | declaration | export function | `dispose` |
| 169 | 0 | constant/exported value | export constant | `subscribe` |
| 171 | 0 | declaration | async function | `getWatchablePaths` |
| 237 | 0 | declaration | function | `handleChange` |
| 255 | 0 | declaration | function | `scheduleReload` |
| 284 | 0 | declaration | export async function | `resetForTesting` |
| 306 | 0 | constant/exported value | export constant | `skillChangeDetector` |

### `utils/slashCommandParsing.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | export type | `ParsedSlashCommand` |
| 25 | 0 | declaration | export function | `parseSlashCommand` |

### `utils/sleep.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | declaration | export function | `sleep` |
| 41 | 2 | declaration | function | `onAbort` |
| 56 | 0 | declaration | function | `rejectWithTimeout` |
| 70 | 0 | declaration | export function | `withTimeout` |

### `utils/sliceAnsi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnsiCode` |
| 11 | 0 | declaration | function | `isEndCode` |
| 16 | 0 | declaration | function | `filterStartCodes` |
| 26 | 0 | declaration | export default function | `sliceAnsi` |

### `utils/slowOperations.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/type-alias | type | `WriteFileOptionsWithFlush` |
| 29 | 0 | function-valued constant | function constant | `SLOW_OPERATION_THRESHOLD_MS` |
| 47 | 0 | re-export | re-export | `SLOW_OPERATION_THRESHOLD_MS` |
| 52 | 0 | constant/internal value | constant | `isLogging` |
| 59 | 0 | declaration | export function | `callerFrame` |
| 75 | 0 | declaration | function | `buildDescription` |
| 96 | 0 | type/class | class | `AntSlowLogger` |
| 101 | 1 | nested feature | method/function body | `constructor` |
| 127 | 0 | constant/internal value | constant | `NOOP_LOGGER` |
| 130 | 0 | declaration | function | `slowLoggingAnt` |
| 138 | 0 | declaration | function | `slowLoggingExternal` |
| 170 | 0 | declaration | export function | `jsonStringify` |
| 175 | 0 | declaration | export function | `jsonStringify` |
| 180 | 0 | declaration | export function | `jsonStringify` |
| 204 | 0 | function-valued constant | export function constant | `jsonParse` |
| 221 | 0 | declaration | export function | `clone` |
| 234 | 0 | declaration | export function | `cloneDeep` |
| 248 | 0 | declaration | export function | `writeFileSync_DEPRECATED` |

### `utils/standaloneAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | declaration | export function | `getStandaloneAgentName` |

### `utils/startupProfiler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 26 | 0 | constant/internal value | constant | `DETAILED_PROFILING` |
| 30 | 0 | constant/internal value | constant | `STATSIG_SAMPLE_RATE` |
| 32 | 0 | constant/internal value | constant | `STATSIG_LOGGING_SAMPLED` |
| 36 | 0 | constant/internal value | constant | `SHOULD_PROFILE` |
| 46 | 0 | constant/internal value | constant | `memorySnapshots` |
| 49 | 0 | constant/internal value | constant | `PHASE_DEFINITIONS` |
| 65 | 0 | declaration | export function | `profileCheckpoint` |
| 81 | 0 | declaration | function | `getReport` |
| 121 | 0 | constant/internal value | constant | `reported` |
| 123 | 0 | declaration | export function | `profileReport` |
| 147 | 0 | declaration | export function | `isDetailedProfilingEnabled` |
| 151 | 0 | declaration | export function | `getStartupPerfLogPath` |
| 159 | 0 | declaration | export function | `logStartupPerf` |

### `utils/staticRender.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | declaration | function | `RenderOnceAndExit` |
| 54 | 0 | constant/internal value | constant | `SYNC_START` |
| 55 | 0 | constant/internal value | constant | `SYNC_END` |
| 62 | 0 | declaration | function | `extractFirstFrame` |
| 74 | 0 | declaration | export function | `renderToAnsiString` |
| 112 | 0 | declaration | export async function | `renderToString` |

### `utils/stats.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 1 | type/type-alias | type | `PersistedStatsCache` |
| 26 | 0 | type/type-alias | export type | `DailyActivity` |
| 33 | 0 | type/type-alias | export type | `DailyModelTokens` |
| 38 | 0 | type/type-alias | export type | `StreakInfo` |
| 46 | 0 | type/type-alias | export type | `SessionStats` |
| 53 | 0 | type/type-alias | export type | `ClaudeCodeStats` |
| 92 | 0 | type/type-alias | type | `ProcessedStats` |
| 106 | 0 | type/type-alias | type | `ProcessOptions` |
| 117 | 0 | declaration | async function | `processSessionFiles` |
| 374 | 0 | declaration | async function | `getAllSessionFiles` |
| 440 | 0 | declaration | function | `cacheToStats` |
| 640 | 0 | declaration | export async function | `aggregateClaudeCodeStats` |
| 712 | 0 | type/type-alias | export type | `StatsDateRange` |
| 718 | 0 | declaration | export async function | `aggregateClaudeCodeStatsForRange` |
| 749 | 0 | declaration | function | `processedStatsToClaudeCodeStats` |
| 847 | 0 | declaration | function | `getNextDay` |
| 853 | 0 | declaration | function | `calculateStreaks` |
| 933 | 0 | constant/internal value | constant | `SHOT_COUNT_REGEX` |
| 940 | 0 | declaration | function | `extractShotCountFromMessages` |
| 971 | 0 | constant/internal value | constant | `TRANSCRIPT_MESSAGE_TYPES` |
| 994 | 0 | declaration | export async function | `readSessionStartDate` |
| 1038 | 0 | declaration | function | `getEmptyStats` |

### `utils/statsCache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/exported value | export constant | `STATS_CACHE_VERSION` |
| 15 | 0 | constant/internal value | constant | `MIN_MIGRATABLE_VERSION` |
| 16 | 0 | constant/internal value | constant | `STATS_CACHE_FILENAME` |
| 21 | 0 | constant/internal value | constant | `statsCacheLockPromise` |
| 27 | 0 | declaration | export async function | `withStatsCacheLock` |
| 53 | 0 | type/type-alias | export type | `PersistedStatsCache` |
| 77 | 0 | declaration | export function | `getStatsCachePath` |
| 81 | 0 | declaration | function | `getEmptyCache` |
| 107 | 0 | declaration | function | `migrateStatsCache` |
| 147 | 0 | declaration | export async function | `loadStatsCache` |
| 214 | 0 | declaration | export async function | `saveStatsCache` |
| 260 | 0 | declaration | export function | `mergeCacheWithNewStats` |
| 403 | 0 | declaration | export function | `toDateString` |
| 415 | 0 | declaration | export function | `getTodayDateString` |
| 422 | 0 | declaration | export function | `getYesterdayDateString` |
| 432 | 0 | declaration | export function | `isDateBefore` |

### `utils/status.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | type/type-alias | export type | `Property` |
| 27 | 0 | type/type-alias | export type | `Diagnostic` |
| 28 | 0 | declaration | export function | `buildSandboxProperties` |
| 38 | 0 | declaration | export function | `buildIDEProperties` |
| 89 | 0 | declaration | export function | `buildMcpProperties` |
| 116 | 0 | declaration | export async function | `buildMemoryDiagnostics` |
| 126 | 0 | declaration | export function | `buildSettingSourcesProperties` |
| 175 | 0 | declaration | export async function | `buildInstallationDiagnostics` |
| 179 | 0 | declaration | export async function | `buildInstallationHealthDiagnostics` |
| 200 | 0 | declaration | export function | `buildAccountProperties` |
| 240 | 0 | declaration | export function | `buildAPIProviderProperties` |
| 354 | 0 | declaration | export function | `getModelDisplayLabel` |

### `utils/statusNoticeDefinitions.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 0 | type/type-alias | export type | `StatusNoticeType` |
| 18 | 0 | type/type-alias | export type | `StatusNoticeContext` |
| 23 | 0 | type/type-alias | export type | `StatusNoticeDefinition` |
| 26 | 1 | nested feature | object function property | `isActive` |
| 27 | 1 | nested feature | object function property | `render` |
| 31 | 0 | constant/internal value | constant | `largeMemoryFilesNotice` |
| 34 | 1 | nested feature | object function property | `isActive` |
| 35 | 1 | nested feature | object function property | `render` |
| 53 | 0 | constant/internal value | constant | `claudeAiSubscriberExternalTokenNotice` |
| 56 | 1 | nested feature | object function property | `isActive` |
| 60 | 1 | nested feature | object function property | `render` |
| 72 | 0 | constant/internal value | constant | `apiKeyConflictNotice` |
| 75 | 1 | nested feature | object function property | `isActive` |
| 83 | 1 | nested feature | object function property | `render` |
| 98 | 0 | constant/internal value | constant | `bothAuthMethodsNotice` |
| 101 | 1 | nested feature | object function property | `isActive` |
| 110 | 1 | nested feature | object function property | `render` |
| 140 | 0 | constant/internal value | constant | `largeAgentDescriptionsNotice` |
| 143 | 1 | nested feature | object function property | `isActive` |
| 147 | 1 | nested feature | object function property | `render` |
| 160 | 0 | constant/internal value | constant | `jetbrainsPluginNotice` |
| 163 | 1 | nested feature | object function property | `isActive` |
| 177 | 1 | nested feature | object function property | `render` |
| 192 | 0 | constant/exported value | export constant | `statusNoticeDefinitions` |
| 195 | 0 | declaration | export function | `getActiveNotices` |

### `utils/statusNoticeHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `AGENT_DESCRIPTIONS_THRESHOLD` |
| 9 | 0 | declaration | export function | `getAgentDescriptionsTotalTokens` |

### `utils/stream.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/class | export class | `Stream` |
| 9 | 1 | nested feature | method/function body | `constructor` |
| 19 | 1 | nested feature | method/function body | `next` |
| 38 | 1 | nested feature | method/function body | `enqueue` |
| 49 | 1 | nested feature | method/function body | `done` |
| 59 | 1 | nested feature | method/function body | `error` |

### `utils/streamJsonStdoutGuard.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/exported value | export constant | `STDOUT_GUARD_MARKER` |
| 10 | 0 | constant/internal value | constant | `installed` |
| 11 | 0 | constant/internal value | constant | `buffer` |
| 12 | 0 | constant/internal value | constant | `originalWrite` |
| 14 | 0 | declaration | function | `isJsonLine` |
| 49 | 0 | declaration | export function | `installStreamJsonStdoutGuard` |
| 93 | 1 | nested feature | method/function body | `registerCleanup` |
| 116 | 0 | declaration | export function | `_resetStreamJsonStdoutGuardForTesting` |

### `utils/streamlinedTransform.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | type/type-alias | type | `ToolCounts` |
| 38 | 0 | constant/internal value | constant | `SEARCH_TOOLS` |
| 44 | 0 | constant/internal value | constant | `READ_TOOLS` |
| 45 | 0 | constant/internal value | constant | `WRITE_TOOLS` |
| 50 | 0 | constant/internal value | constant | `COMMAND_TOOLS` |
| 52 | 0 | declaration | function | `categorizeToolName` |
| 60 | 0 | declaration | function | `createEmptyToolCounts` |
| 73 | 0 | declaration | function | `getToolSummaryText` |
| 109 | 0 | declaration | function | `accumulateToolUses` |
| 130 | 0 | declaration | export function | `createStreamlinedTransformer` |
| 199 | 0 | declaration | export function | `shouldIncludeInStreamlined` |

### `utils/stringUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `escapeRegExp` |
| 20 | 0 | declaration | export function | `capitalize` |
| 32 | 0 | declaration | export function | `plural` |
| 44 | 0 | declaration | export function | `firstLineOf` |
| 54 | 0 | declaration | export function | `countCharInString` |
| 72 | 0 | declaration | export function | `normalizeFullWidthDigits` |
| 82 | 0 | declaration | export function | `normalizeFullWidthSpace` |
| 88 | 0 | constant/internal value | constant | `MAX_STRING_LENGTH` |
| 98 | 0 | declaration | export function | `safeJoinLines` |
| 140 | 0 | type/class | export class | `EndTruncatingAccumulator` |
| 149 | 1 | nested feature | method/function body | `constructor` |
| 156 | 1 | nested feature | method/function body | `append` |
| 181 | 1 | nested feature | method/function body | `toString` |
| 194 | 1 | nested feature | method/function body | `clear` |
| 203 | 1 | method/accessor | get accessor | `length` |
| 210 | 1 | method/accessor | get accessor | `truncated` |
| 217 | 1 | method/accessor | get accessor | `totalBytes` |
| 229 | 0 | declaration | export function | `truncateToLines` |

### `utils/subprocessEnv.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `GHA_SUBPROCESS_SCRUB` |
| 67 | 0 | constant/internal value | constant | `_getUpstreamProxyEnv` |
| 73 | 0 | declaration | export function | `registerUpstreamProxyEnvFn` |
| 79 | 0 | declaration | export function | `subprocessEnv` |

### `utils/suggestions/commandSuggestions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `Command` |
| 12 | 0 | constant/internal value | constant | `SEPARATORS` |
| 14 | 0 | type/type-alias | type | `CommandSearchItem` |
| 30 | 0 | declaration | function | `getCommandFuse` |
| 86 | 0 | declaration | function | `isCommandMetadata` |
| 99 | 0 | type/type-alias | export type | `MidInputSlashCommand` |
| 114 | 0 | declaration | export function | `findMidInputSlashCommand` |
| 164 | 0 | declaration | export function | `getBestCommandMatch` |
| 200 | 0 | declaration | export function | `isCommandInput` |
| 208 | 0 | declaration | export function | `hasCommandArgs` |
| 221 | 0 | declaration | export function | `formatCommand` |
| 233 | 0 | declaration | function | `getCommandId` |
| 250 | 0 | declaration | function | `findMatchedAlias` |
| 265 | 0 | declaration | function | `createCommandSuggestionItem` |
| 292 | 0 | declaration | export function | `generateCommandSuggestions` |
| 361 | 2 | function-valued constant | function constant | `sortAlphabetically` |
| 467 | 2 | function-valued constant | function constant | `scoreDiff` |
| 503 | 0 | declaration | export function | `applyCommandSuggestion` |
| 542 | 0 | declaration | function | `cleanWord` |
| 552 | 0 | declaration | export function | `findSlashCommandPositions` |

### `utils/suggestions/directoryCompletion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `DirectoryEntry` |
| 15 | 0 | type/type-alias | export type | `PathEntry` |
| 21 | 0 | type/type-alias | export type | `CompletionOptions` |
| 26 | 0 | type/type-alias | export type | `PathCompletionOptions` |
| 31 | 0 | type/type-alias | type | `ParsedPath` |
| 37 | 0 | constant/internal value | constant | `CACHE_SIZE` |
| 38 | 0 | constant/internal value | constant | `CACHE_TTL` |
| 41 | 0 | constant/internal value | constant | `directoryCache` |
| 47 | 0 | constant/internal value | constant | `pathCache` |
| 55 | 0 | declaration | export function | `parsePartialPath` |
| 84 | 0 | declaration | export async function | `scanDirectory` |
| 121 | 0 | declaration | export async function | `getDirectoryCompletions` |
| 145 | 0 | declaration | export function | `clearDirectoryCache` |
| 152 | 0 | declaration | export function | `isPathLikeToken` |
| 168 | 0 | declaration | export async function | `scanDirectoryForPaths` |
| 208 | 0 | declaration | export async function | `getPathCompletions` |
| 260 | 0 | declaration | export function | `clearPathCache` |

### `utils/suggestions/shellHistoryCompletion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `ShellHistoryMatch` |
| 16 | 0 | constant/internal value | constant | `shellHistoryCache` |
| 17 | 0 | constant/internal value | constant | `shellHistoryCacheTimestamp` |
| 18 | 0 | constant/internal value | constant | `CACHE_TTL_MS` |
| 23 | 0 | declaration | async function | `getShellHistoryCommands` |
| 62 | 0 | declaration | export function | `clearShellHistoryCache` |
| 74 | 0 | declaration | export function | `prependToShellHistoryCache` |
| 91 | 0 | declaration | export async function | `getShellHistoryCompletion` |

### `utils/suggestions/skillUsageTracking.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `SKILL_USAGE_DEBOUNCE_MS` |
| 7 | 0 | constant/internal value | constant | `lastWriteBySkill` |
| 13 | 0 | declaration | export function | `recordSkillUsage` |
| 44 | 0 | declaration | export function | `getSkillUsageScore` |
| 50 | 1 | function-valued constant | function constant | `daysSinceUse` |

### `utils/suggestions/slackChannelSuggestions.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `SLACK_SEARCH_TOOL` |
| 13 | 0 | constant/internal value | constant | `cache` |
| 16 | 0 | constant/internal value | constant | `knownChannels` |
| 17 | 0 | constant/internal value | constant | `knownChannelsVersion` |
| 18 | 0 | constant/internal value | constant | `knownChannelsChanged` |
| 19 | 0 | constant/exported value | export constant | `subscribeKnownChannels` |
| 20 | 0 | constant/internal value | constant | `inflightQuery` |
| 21 | 0 | constant/internal value | constant | `inflightPromise` |
| 23 | 0 | declaration | function | `findSlackClient` |
| 29 | 0 | declaration | async function | `fetchChannels` |
| 69 | 0 | constant/internal value | constant | `resultsEnvelopeSchema` |
| 73 | 0 | declaration | function | `unwrapResults` |
| 87 | 0 | declaration | function | `parseChannels` |
| 102 | 0 | declaration | export function | `hasSlackMcpServer` |
| 106 | 0 | declaration | export function | `getKnownChannelsVersion` |
| 110 | 0 | declaration | export function | `findSlackChannelPositions` |
| 129 | 0 | declaration | function | `mcpQueryFor` |
| 140 | 0 | declaration | function | `findReusableCacheEntry` |
| 159 | 0 | declaration | export async function | `getSlackChannelSuggestions` |
| 203 | 0 | declaration | export function | `clearSlackChannelCache` |

### `utils/swarm/backends/detection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `ORIGINAL_USER_TMUX` |
| 19 | 0 | constant/internal value | constant | `ORIGINAL_TMUX_PANE` |
| 22 | 0 | constant/internal value | constant | `isInsideTmuxCached` |
| 25 | 0 | constant/internal value | constant | `isInITerm2Cached` |
| 36 | 0 | declaration | export function | `isInsideTmuxSync` |
| 50 | 0 | declaration | export async function | `isInsideTmux` |
| 66 | 0 | declaration | export function | `getLeaderPaneId` |
| 73 | 0 | declaration | export async function | `isTmuxAvailable` |
| 90 | 0 | declaration | export function | `isInITerm2` |
| 109 | 0 | constant/exported value | export constant | `IT2_COMMAND` |
| 117 | 0 | declaration | export async function | `isIt2CliAvailable` |
| 125 | 0 | declaration | export function | `resetDetectionCache` |

### `utils/swarm/backends/InProcessBackend.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 38 | 0 | type/class | export class | `InProcessBackend` |
| 51 | 1 | nested feature | method/function body | `setContext` |
| 58 | 1 | nested feature | method/function body | `isAvailable` |
| 72 | 1 | nested feature | method/function body | `spawn` |
| 150 | 1 | nested feature | method/function body | `sendMessage` |
| 192 | 1 | nested feature | method/function body | `terminate` |
| 261 | 1 | nested feature | method/function body | `kill` |
| 298 | 1 | nested feature | method/function body | `isActive` |
| 337 | 0 | declaration | export function | `createInProcessBackend` |

### `utils/swarm/backends/it2Setup.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | type/type-alias | export type | `PythonPackageManager` |
| 19 | 0 | type/type-alias | export type | `It2InstallResult` |
| 28 | 0 | type/type-alias | export type | `It2VerifyResult` |
| 40 | 0 | declaration | export async function | `detectPythonPackageManager` |
| 79 | 0 | declaration | export async function | `isIt2CliAvailable` |
| 90 | 0 | declaration | export async function | `installIt2` |
| 152 | 0 | declaration | export async function | `verifyIt2Setup` |
| 200 | 0 | declaration | export function | `getPythonApiInstructions` |
| 214 | 0 | declaration | export function | `markIt2SetupComplete` |
| 229 | 0 | declaration | export function | `setPreferTmuxOverIterm2` |
| 243 | 0 | declaration | export function | `getPreferTmuxOverIterm2` |

### `utils/swarm/backends/ITermBackend.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `teammateSessionIds` |
| 12 | 0 | constant/internal value | constant | `firstPaneUsed` |
| 15 | 0 | constant/internal value | constant | `paneCreationLock` |
| 21 | 0 | declaration | function | `acquirePaneCreationLock` |
| 36 | 0 | declaration | function | `runIt2` |
| 50 | 0 | declaration | function | `parseSplitOutput` |
| 63 | 0 | declaration | function | `getLeaderSessionId` |
| 79 | 0 | type/class | export class | `ITermBackend` |
| 87 | 1 | nested feature | method/function body | `isAvailable` |
| 104 | 1 | nested feature | method/function body | `isRunningInside` |

### `utils/swarm/backends/PaneBackendExecutor.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 39 | 0 | type/class | export class | `PaneBackendExecutor` |
| 52 | 1 | nested feature | method/function body | `constructor` |
| 62 | 1 | nested feature | method/function body | `setContext` |
| 69 | 1 | nested feature | method/function body | `isAvailable` |
| 79 | 1 | nested feature | method/function body | `spawn` |
| 166 | 4 | nested feature | method/function body | `registerCleanup` |
| 216 | 1 | nested feature | method/function body | `sendMessage` |
| 252 | 1 | nested feature | method/function body | `terminate` |
| 295 | 1 | nested feature | method/function body | `kill` |
| 329 | 1 | nested feature | method/function body | `isActive` |
| 350 | 0 | declaration | export function | `createPaneBackendExecutor` |

### `utils/swarm/backends/registry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | constant/internal value | constant | `cachedBackend` |
| 31 | 0 | constant/internal value | constant | `cachedDetectionResult` |
| 36 | 0 | constant/internal value | constant | `backendsRegistered` |
| 41 | 0 | constant/internal value | constant | `cachedInProcessBackend` |
| 47 | 0 | constant/internal value | constant | `cachedPaneBackendExecutor` |
| 54 | 0 | constant/internal value | constant | `inProcessFallbackActive` |
| 60 | 0 | constant/internal value | constant | `TmuxBackendClass` |
| 66 | 0 | constant/internal value | constant | `ITermBackendClass` |
| 74 | 0 | declaration | export async function | `ensureBackendsRegistered` |
| 85 | 0 | declaration | export function | `registerTmuxBackend` |
| 93 | 0 | declaration | export function | `registerITermBackend` |
| 106 | 0 | declaration | function | `createTmuxBackend` |
| 119 | 0 | declaration | function | `createITermBackend` |
| 136 | 0 | declaration | export async function | `detectAndGetBackend` |
| 259 | 0 | declaration | function | `getTmuxInstallInstructions` |
| 295 | 0 | declaration | export function | `getBackendByType` |
| 308 | 0 | declaration | export function | `getCachedBackend` |
| 317 | 0 | declaration | export function | `getCachedDetectionResult` |
| 326 | 0 | declaration | export function | `markInProcessFallback` |
| 335 | 0 | declaration | function | `getTeammateMode` |
| 351 | 0 | declaration | export function | `isInProcessEnabled` |
| 396 | 0 | declaration | export function | `getResolvedTeammateMode` |
| 404 | 0 | declaration | export function | `getInProcessBackend` |
| 425 | 0 | declaration | export async function | `getTeammateExecutor` |
| 442 | 0 | declaration | async function | `getPaneBackendExecutor` |
| 457 | 0 | declaration | export function | `resetBackendDetection` |

### `utils/swarm/backends/teammateModeSnapshot.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | export type | `TeammateMode` |
| 16 | 0 | constant/internal value | constant | `initialTeammateMode` |
| 19 | 0 | constant/internal value | constant | `cliTeammateModeOverride` |
| 25 | 0 | declaration | export function | `setCliTeammateModeOverride` |
| 33 | 0 | declaration | export function | `getCliTeammateModeOverride` |
| 43 | 0 | declaration | export function | `clearCliTeammateModeOverride` |
| 56 | 0 | declaration | export function | `captureTeammateModeSnapshot` |
| 75 | 0 | declaration | export function | `getTeammateModeFromSnapshot` |

### `utils/swarm/backends/TmuxBackend.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | constant/internal value | constant | `firstPaneUsedForExternal` |
| 26 | 0 | constant/internal value | constant | `cachedLeaderWindowTarget` |
| 29 | 0 | constant/internal value | constant | `paneCreationLock` |
| 33 | 0 | constant/internal value | constant | `PANE_SHELL_INIT_DELAY_MS` |
| 35 | 0 | declaration | function | `waitForPaneShellReady` |
| 43 | 0 | declaration | function | `acquirePaneCreationLock` |
| 59 | 0 | declaration | function | `getTmuxColorName` |
| 77 | 0 | declaration | function | `runTmuxInUserSession` |
| 87 | 0 | declaration | function | `runTmuxInSwarm` |
| 104 | 0 | type/class | export class | `TmuxBackend` |
| 113 | 1 | nested feature | method/function body | `isAvailable` |
| 121 | 1 | nested feature | method/function body | `isRunningInside` |
| 271 | 1 | nested feature | method/function body | `killPane` |
| 281 | 1 | nested feature | method/function body | `hidePane` |
| 370 | 1 | nested feature | method/function body | `getCurrentPaneId` |
| 400 | 1 | nested feature | method/function body | `getCurrentWindowTarget` |
| 459 | 1 | nested feature | method/function body | `hasSessionInSwarm` |
| 467 | 1 | nested feature | method/function body | `createExternalSwarmSession` |
| 707 | 1 | nested feature | method/function body | `rebalancePanesWithLeader` |
| 739 | 1 | nested feature | method/function body | `rebalancePanesTiled` |

### `utils/swarm/backends/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `BackendType` |
| 15 | 0 | type/type-alias | export type | `PaneBackendType` |
| 22 | 0 | type/type-alias | export type | `PaneId` |
| 27 | 0 | type/type-alias | export type | `CreatePaneResult` |
| 39 | 0 | type/type-alias | export type | `PaneBackend` |
| 54 | 1 | type member | interface/type method signature | `isAvailable` |
| 61 | 1 | type member | interface/type method signature | `isRunningInside` |
| 134 | 1 | type member | interface/type method signature | `rebalancePanes` |
| 143 | 1 | type member | interface/type method signature | `killPane` |
| 153 | 1 | type member | interface/type method signature | `hidePane` |
| 173 | 0 | type/type-alias | export type | `BackendDetectionResult` |
| 191 | 0 | type/type-alias | export type | `TeammateIdentity` |
| 205 | 0 | type/type-alias | export type | `TeammateSpawnConfig` |
| 230 | 0 | type/type-alias | export type | `TeammateSpawnResult` |
| 259 | 0 | type/type-alias | export type | `TeammateMessage` |
| 279 | 0 | type/type-alias | export type | `TeammateExecutor` |
| 284 | 1 | type member | interface/type method signature | `isAvailable` |
| 287 | 1 | type member | interface/type method signature | `spawn` |
| 290 | 1 | type member | interface/type method signature | `sendMessage` |
| 293 | 1 | type member | interface/type method signature | `terminate` |
| 296 | 1 | type member | interface/type method signature | `kill` |
| 299 | 1 | type member | interface/type method signature | `isActive` |
| 309 | 0 | declaration | export function | `isPaneBackend` |

### `utils/swarm/constants.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `TEAM_LEAD_NAME` |
| 2 | 0 | constant/exported value | export constant | `SWARM_SESSION_NAME` |
| 3 | 0 | constant/exported value | export constant | `SWARM_VIEW_WINDOW_NAME` |
| 4 | 0 | constant/exported value | export constant | `TMUX_COMMAND` |
| 5 | 0 | constant/exported value | export constant | `HIDDEN_SESSION_NAME` |
| 12 | 0 | declaration | export function | `getSwarmSocketName` |
| 21 | 0 | constant/exported value | export constant | `TEAMMATE_COMMAND_ENV_VAR` |
| 27 | 0 | constant/exported value | export constant | `TEAMMATE_COLOR_ENV_VAR` |
| 33 | 0 | constant/exported value | export constant | `PLAN_MODE_REQUIRED_ENV_VAR` |

### `utils/swarm/inProcessRunner.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 112 | 0 | type/type-alias | type | `SetAppStateFn` |
| 114 | 0 | constant/internal value | constant | `PERMISSION_POLL_INTERVAL_MS` |
| 128 | 0 | declaration | function | `createInProcessCanUseTool` |
| 205 | 4 | function-valued constant | function constant | `reportPermissionWait` |
| 209 | 4 | function-valued constant | function constant | `onAbortListener` |
| 237 | 5 | nested feature | method/function body | `onUserInteraction` |
| 240 | 5 | nested feature | method/function body | `onAbort` |
| 292 | 5 | nested feature | method/function body | `onReject` |
| 305 | 5 | nested feature | method/function body | `recheckPermission` |
| 373 | 4 | nested feature | method/function body | `onReject` |
| 435 | 3 | function-valued constant | function constant | `onAbortListener` |
| 444 | 3 | declaration | function | `cleanup` |
| 457 | 0 | declaration | function | `formatAsTeammateMessage` |
| 471 | 0 | type/type-alias | export type | `InProcessRunnerConfig` |
| 507 | 0 | type/type-alias | export type | `InProcessRunnerResult` |
| 519 | 0 | declaration | function | `updateTaskState` |
| 547 | 0 | declaration | async function | `sendMessageToLeader` |
| 569 | 0 | declaration | async function | `sendIdleNotification` |
| 595 | 0 | declaration | function | `findAvailableTask` |
| 610 | 0 | declaration | function | `formatTaskAsPrompt` |
| 624 | 0 | declaration | async function | `tryClaimNextTask` |
| 662 | 0 | type/type-alias | type | `WaitResult` |
| 689 | 0 | declaration | async function | `waitForNextPromptOrShutdown` |
| 883 | 0 | declaration | export async function | `runInProcessTeammate` |
| 978 | 2 | nested feature | object function property | `getSystemPrompt` |
| 1544 | 0 | declaration | export function | `startInProcessTeammate` |

### `utils/swarm/It2SetupPrompt.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | type | `SetupStep` |
| 12 | 0 | type/type-alias | type | `Props` |
| 13 | 1 | nested feature | object function property | `onDone` |
| 16 | 0 | declaration | export function | `It2SetupPrompt` |
| 134 | 2 | function-valued constant | function constant | `renderContent` |
| 170 | 2 | declaration | function | `renderInitialPrompt` |
| 207 | 2 | declaration | function | `renderInstalling` |
| 210 | 2 | declaration | function | `renderInstallFailed` |
| 247 | 2 | declaration | function | `renderApiInstructions` |
| 251 | 2 | declaration | function | `renderVerifying` |
| 254 | 2 | declaration | function | `renderSuccess` |
| 257 | 2 | declaration | function | `renderFailed` |
| 377 | 0 | declaration | function | `_temp` |

### `utils/swarm/leaderPermissionBridge.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/type-alias | export type | `SetToolUseConfirmQueueFn` |
| 20 | 0 | type/type-alias | export type | `SetToolPermissionContextFn` |
| 25 | 0 | constant/internal value | constant | `registeredSetter` |
| 26 | 0 | constant/internal value | constant | `registeredPermissionContextSetter` |
| 28 | 0 | declaration | export function | `registerLeaderToolUseConfirmQueue` |
| 34 | 0 | declaration | export function | `getLeaderToolUseConfirmQueue` |
| 38 | 0 | declaration | export function | `unregisterLeaderToolUseConfirmQueue` |
| 42 | 0 | declaration | export function | `registerLeaderSetToolPermissionContext` |
| 48 | 0 | declaration | export function | `getLeaderSetToolPermissionContext` |
| 52 | 0 | declaration | export function | `unregisterLeaderSetToolPermissionContext` |

### `utils/swarm/permissionSync.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 49 | 0 | constant/exported value | export constant | `SwarmPermissionRequestSchema` |
| 88 | 0 | type/type-alias | export type | `SwarmPermissionRequest` |
| 95 | 0 | type/type-alias | export type | `PermissionResolution` |
| 112 | 0 | declaration | export function | `getPermissionDir` |
| 119 | 0 | declaration | function | `getPendingDir` |
| 126 | 0 | declaration | function | `getResolvedDir` |
| 133 | 0 | declaration | async function | `ensurePermissionDirsAsync` |
| 146 | 0 | declaration | function | `getPendingRequestPath` |
| 153 | 0 | declaration | function | `getResolvedRequestPath` |
| 160 | 0 | declaration | export function | `generateRequestId` |
| 167 | 0 | declaration | export function | `createPermissionRequest` |
| 215 | 0 | declaration | export async function | `writePermissionRequest` |
| 256 | 0 | declaration | export async function | `readPendingPermissions` |
| 320 | 0 | declaration | export async function | `readResolvedPermission` |
| 360 | 0 | declaration | export async function | `resolvePermission` |
| 452 | 0 | declaration | export async function | `cleanupOldResolutions` |
| 523 | 0 | type/type-alias | export type | `PermissionResponse` |
| 544 | 0 | declaration | export async function | `pollForResponse` |
| 570 | 0 | declaration | export async function | `removeWorkerResponse` |
| 581 | 0 | declaration | export function | `isTeamLeader` |
| 596 | 0 | declaration | export function | `isSwarmWorker` |
| 607 | 0 | declaration | export async function | `deleteResolvedPermission` |
| 641 | 0 | constant/exported value | export constant | `submitPermissionRequest` |
| 651 | 0 | declaration | export async function | `getLeaderName` |
| 676 | 0 | declaration | export async function | `sendPermissionRequestViaMailbox` |
| 734 | 0 | declaration | export async function | `sendPermissionResponseViaMailbox` |
| 792 | 0 | declaration | export function | `generateSandboxRequestId` |
| 805 | 0 | declaration | export async function | `sendSandboxPermissionRequestViaMailbox` |
| 882 | 0 | declaration | export async function | `sendSandboxPermissionResponseViaMailbox` |

### `utils/swarm/reconnection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export function | `computeInitialTeamContext` |
| 75 | 0 | declaration | export function | `initializeTeammateContextFromSession` |

### `utils/swarm/spawnInProcess.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 45 | 0 | type/type-alias | type | `SetAppStateFn` |
| 51 | 0 | type/type-alias | export type | `SpawnContext` |
| 59 | 0 | type/type-alias | export type | `InProcessSpawnConfig` |
| 77 | 0 | type/type-alias | export type | `InProcessSpawnOutput` |
| 104 | 0 | declaration | export async function | `spawnInProcessTeammate` |
| 227 | 0 | declaration | export function | `killInProcessTeammate` |
| 237 | 1 | nested feature | method/function body | `setAppState` |

### `utils/swarm/spawnUtils.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 23 | 0 | declaration | export function | `getTeammateCommand` |
| 38 | 0 | declaration | export function | `buildInheritedCliFlags` |
| 96 | 0 | constant/internal value | constant | `TEAMMATE_ENV_VARS` |
| 135 | 0 | declaration | export function | `buildInheritedEnvVars` |

### `utils/swarm/teamHelpers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | constant/exported value | export constant | `inputSchema` |
| 45 | 0 | type/type-alias | export type | `SpawnTeamOutput` |
| 51 | 0 | type/type-alias | export type | `CleanupOutput` |
| 57 | 0 | type/type-alias | export type | `TeamAllowedPath` |
| 64 | 0 | type/type-alias | export type | `TeamFile` |
| 92 | 0 | type/type-alias | export type | `Input` |
| 94 | 0 | type/type-alias | export type | `Output` |
| 100 | 0 | declaration | export function | `sanitizeName` |
| 108 | 0 | declaration | export function | `sanitizeAgentName` |
| 115 | 0 | declaration | export function | `getTeamDir` |
| 122 | 0 | declaration | export function | `getTeamFilePath` |
| 131 | 0 | declaration | export function | `readTeamFile` |
| 147 | 0 | declaration | export async function | `readTeamFileAsync` |
| 166 | 0 | declaration | function | `writeTeamFile` |
| 175 | 0 | declaration | export async function | `writeTeamFileAsync` |
| 188 | 0 | declaration | export function | `removeTeammateFromTeamFile` |
| 235 | 0 | declaration | export function | `addHiddenPaneId` |
| 259 | 0 | declaration | export function | `removeHiddenPaneId` |
| 285 | 0 | declaration | export function | `removeMemberFromTeam` |
| 326 | 0 | declaration | export function | `removeMemberByAgentId` |
| 357 | 0 | declaration | export function | `setMemberMode` |
| 397 | 0 | declaration | export function | `syncTeammateMode` |
| 415 | 0 | declaration | export function | `setMultipleMemberModes` |
| 454 | 0 | declaration | export async function | `setMemberActive` |
| 492 | 0 | declaration | async function | `destroyWorktree` |
| 498 | 2 | function-valued constant | function constant | `gitFileContent` |
| 560 | 0 | declaration | export function | `registerTeamForSessionCleanup` |
| 568 | 0 | declaration | export function | `unregisterTeamForSessionCleanup` |
| 576 | 0 | declaration | export async function | `cleanupSessionTeams` |
| 598 | 0 | declaration | async function | `killOrphanedTeammatePanes` |
| 641 | 0 | declaration | export async function | `cleanupTeamDirectories` |

### `utils/swarm/teammateInit.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 0 | declaration | export function | `initializeTeammateHooks` |

### `utils/swarm/teammateLayoutManager.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `teammateColorAssignments` |
| 8 | 0 | constant/internal value | constant | `colorIndex` |
| 14 | 0 | declaration | async function | `getBackend` |
| 22 | 0 | declaration | export function | `assignTeammateColor` |
| 38 | 0 | declaration | export function | `getTeammateColor` |
| 48 | 0 | declaration | export function | `clearTeammateColors` |
| 57 | 0 | declaration | export async function | `isInsideTmux` |
| 76 | 0 | declaration | export async function | `createTeammatePaneInSwarmView` |
| 88 | 0 | declaration | export async function | `enablePaneBorderStatus` |
| 100 | 0 | declaration | export async function | `sendCommandToPane` |

### `utils/swarm/teammateModel.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export function | `getHardcodedTeammateModelFallback` |

### `utils/swarm/teammatePromptAddendum.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/exported value | export constant | `TEAMMATE_SYSTEM_PROMPT_ADDENDUM` |

### `utils/systemDirectories.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | type/type-alias | export type | `SystemDirectories` |
| 14 | 0 | type/type-alias | type | `EnvLike` |
| 16 | 0 | type/type-alias | type | `SystemDirectoriesOptions` |
| 27 | 0 | declaration | export function | `getSystemDirectories` |

### `utils/systemPrompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 12 | 0 | re-export | re-export | `asSystemPrompt` |
| 18 | 0 | constant/internal value | constant | `proactiveModule` |
| 24 | 0 | declaration | function | `isProactiveActive_SAFE_TO_CALL_ANYWHERE` |
| 41 | 0 | declaration | export function | `buildEffectiveSystemPrompt` |

### `utils/systemPromptType.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `SystemPrompt` |
| 12 | 0 | declaration | export function | `asSystemPrompt` |

### `utils/systemTheme.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | type/type-alias | export type | `SystemTheme` |
| 24 | 0 | declaration | export function | `getSystemThemeName` |
| 35 | 0 | declaration | export function | `setCachedSystemTheme` |
| 42 | 0 | declaration | export function | `resolveThemeSetting` |
| 60 | 0 | declaration | export function | `themeFromOscColor` |
| 68 | 0 | type/type-alias | type | `Rgb` |
| 70 | 0 | declaration | function | `parseOscRgb` |
| 97 | 0 | declaration | function | `hexComponent` |
| 109 | 0 | declaration | function | `detectFromColorFgBg` |

### `utils/taggedId.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `BASE_58_CHARS` |
| 12 | 0 | constant/internal value | constant | `VERSION` |
| 14 | 0 | constant/internal value | constant | `ENCODED_LENGTH` |
| 19 | 0 | declaration | function | `base58Encode` |
| 36 | 0 | declaration | function | `uuidToBigInt` |
| 51 | 0 | declaration | export function | `toTaggedId` |

### `utils/task/diskOutput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `FileHandle` |
| 21 | 0 | constant/internal value | constant | `O_NOFOLLOW` |
| 23 | 0 | constant/internal value | constant | `DEFAULT_MAX_READ_BYTES` |
| 30 | 0 | constant/exported value | export constant | `MAX_TASK_OUTPUT_BYTES` |
| 31 | 0 | constant/exported value | export constant | `MAX_TASK_OUTPUT_BYTES_DISPLAY` |
| 50 | 0 | declaration | export function | `getTaskOutputDir` |
| 58 | 0 | declaration | export function | `_resetTaskOutputDirForTest` |
| 65 | 0 | declaration | async function | `ensureOutputDir` |
| 72 | 0 | declaration | export function | `getTaskOutputPath` |
| 82 | 0 | constant/internal value | constant | `_pendingOps` |
| 83 | 0 | declaration | function | `track` |
| 97 | 0 | type/class | export class | `DiskTaskOutput` |
| 106 | 1 | nested feature | method/function body | `constructor` |
| 110 | 1 | nested feature | method/function body | `append` |
| 133 | 1 | nested feature | method/function body | `flush` |
| 137 | 1 | nested feature | method/function body | `cancel` |
| 233 | 0 | constant/internal value | constant | `outputs` |
| 245 | 0 | declaration | export async function | `_clearOutputsForTest` |
| 255 | 0 | declaration | function | `getOrCreateOutput` |
| 268 | 0 | declaration | export function | `appendTaskOutput` |
| 276 | 0 | declaration | export async function | `flushTaskOutput` |
| 288 | 0 | declaration | export function | `evictTaskOutput` |
| 304 | 0 | declaration | export async function | `getTaskOutputDelta` |
| 336 | 0 | declaration | export async function | `getTaskOutput` |
| 362 | 0 | declaration | export async function | `getTaskOutputSize` |
| 378 | 0 | declaration | export async function | `cleanupTaskOutput` |
| 400 | 0 | declaration | export function | `initTaskOutput` |
| 427 | 0 | declaration | export function | `initTaskOutputAsSymlink` |

### `utils/task/framework.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 1 | type/type-alias | type | `TaskStatus` |
| 14 | 1 | type/type-alias | type | `TaskType` |
| 22 | 0 | constant/exported value | export constant | `POLL_INTERVAL_MS` |
| 25 | 0 | constant/exported value | export constant | `STOPPED_DISPLAY_MS` |
| 28 | 0 | constant/exported value | export constant | `PANEL_GRACE_MS` |
| 31 | 0 | type/type-alias | export type | `TaskAttachment` |
| 41 | 0 | type/type-alias | type | `SetAppState` |
| 48 | 0 | declaration | export function | `updateTaskState` |
| 77 | 0 | declaration | export function | `registerTask` |
| 125 | 0 | declaration | export function | `evictTerminalTask` |
| 149 | 0 | declaration | export function | `getRunningTasks` |
| 158 | 0 | declaration | export async function | `generateTaskAttachments` |
| 213 | 0 | declaration | export function | `applyTaskOffsetsAndEvictions` |
| 255 | 0 | declaration | export async function | `pollTasks` |
| 274 | 0 | declaration | function | `enqueueTaskNotification` |
| 295 | 0 | declaration | function | `getStatusText` |

### `utils/task/outputFormatting.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/exported value | export constant | `TASK_MAX_OUTPUT_UPPER_LIMIT` |
| 5 | 0 | constant/exported value | export constant | `TASK_MAX_OUTPUT_DEFAULT` |
| 7 | 0 | declaration | export function | `getMaxTaskOutputLength` |
| 22 | 0 | declaration | export function | `formatTaskOutput` |

### `utils/task/sdkProgress.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | export function | `emitTaskProgress` |

### `utils/task/TaskOutput.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `DEFAULT_MAX_MEMORY` |
| 10 | 0 | constant/internal value | constant | `POLL_INTERVAL_MS` |
| 11 | 0 | constant/internal value | constant | `PROGRESS_TAIL_BYTES` |
| 13 | 0 | type/type-alias | type | `ProgressCallback` |
| 32 | 0 | type/class | export class | `TaskOutput` |
| 81 | 1 | nested feature | method/function body | `startPolling` |
| 97 | 1 | nested feature | method/function body | `stopPolling` |
| 167 | 1 | nested feature | method/function body | `writeStdout` |
| 172 | 1 | nested feature | method/function body | `writeStderr` |
| 282 | 1 | nested feature | method/function body | `getStdout` |
| 329 | 1 | nested feature | method/function body | `getStderr` |
| 336 | 1 | method/accessor | get accessor | `isOverflowed` |
| 340 | 1 | method/accessor | get accessor | `totalLines` |
| 344 | 1 | method/accessor | get accessor | `totalBytes` |
| 352 | 1 | method/accessor | get accessor | `outputFileRedundant` |
| 357 | 1 | method/accessor | get accessor | `outputFileSize` |
| 362 | 1 | nested feature | method/function body | `spillToDisk` |
| 368 | 1 | nested feature | method/function body | `flush` |
| 373 | 1 | nested feature | method/function body | `deleteOutputFile` |
| 381 | 1 | nested feature | method/function body | `clear` |

### `utils/tasks.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 0 | constant/internal value | constant | `tasksUpdated` |
| 31 | 0 | declaration | export function | `setLeaderTeamName` |
| 43 | 0 | declaration | export function | `clearLeaderTeamName` |
| 53 | 0 | constant/exported value | export constant | `onTasksUpdated` |
| 61 | 0 | declaration | export function | `notifyTasksUpdated` |
| 69 | 0 | constant/exported value | export constant | `TASK_STATUSES` |
| 71 | 0 | constant/exported value | export constant | `TaskStatusSchema` |
| 74 | 0 | type/type-alias | export type | `TaskStatus` |
| 76 | 0 | constant/exported value | export constant | `TaskSchema` |
| 89 | 0 | type/type-alias | export type | `Task` |
| 92 | 0 | constant/internal value | constant | `HIGH_WATER_MARK_FILE` |
| 102 | 0 | constant/internal value | constant | `LOCK_OPTIONS` |
| 110 | 0 | declaration | function | `getHighWaterMarkPath` |
| 114 | 0 | declaration | async function | `readHighWaterMark` |
| 117 | 2 | function-valued constant | function constant | `content` |
| 125 | 0 | declaration | async function | `writeHighWaterMark` |
| 133 | 0 | declaration | export function | `isTodoV2Enabled` |
| 147 | 0 | declaration | export async function | `resetTaskList` |
| 199 | 0 | declaration | export function | `getTaskListId` |
| 217 | 0 | declaration | export function | `sanitizePathComponent` |
| 221 | 0 | declaration | export function | `getTasksDir` |
| 229 | 0 | declaration | export function | `getTaskPath` |
| 233 | 0 | declaration | export async function | `ensureTasksDir` |
| 246 | 0 | declaration | async function | `findHighestTaskIdFromFiles` |
| 271 | 0 | declaration | async function | `findHighestTaskId` |
| 284 | 0 | declaration | export async function | `createTask` |
| 310 | 0 | declaration | export async function | `getTask` |
| 354 | 0 | declaration | async function | `updateTaskUnsafe` |
| 370 | 0 | declaration | export async function | `updateTask` |
| 393 | 0 | declaration | export async function | `deleteTask` |
| 443 | 0 | declaration | export async function | `listTasks` |
| 458 | 0 | declaration | export async function | `blockTask` |
| 488 | 0 | type/type-alias | export type | `ClaimTaskResult` |
| 504 | 0 | declaration | function | `getTaskListLockPath` |
| 511 | 0 | declaration | async function | `ensureTaskListLockFile` |
| 525 | 0 | type/type-alias | export type | `ClaimTaskOptions` |
| 541 | 0 | declaration | export async function | `claimTask` |
| 618 | 0 | declaration | async function | `claimTaskWithBusyCheck` |
| 697 | 0 | type/type-alias | export type | `TeamMember` |
| 706 | 0 | type/type-alias | export type | `AgentStatus` |
| 717 | 0 | declaration | function | `sanitizeName` |
| 724 | 0 | declaration | async function | `readTeamMembers` |
| 763 | 0 | declaration | export async function | `getAgentStatuses` |
| 803 | 0 | type/type-alias | export type | `UnassignTasksResult` |
| 818 | 0 | declaration | export async function | `unassignTeammateTasks` |
| 862 | 0 | constant/exported value | export constant | `DEFAULT_TASKS_MODE_TASK_LIST_ID` |

### `utils/teamDiscovery.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | type/type-alias | export type | `TeamSummary` |
| 18 | 0 | type/type-alias | export type | `TeammateStatus` |
| 39 | 0 | declaration | export function | `getTeammateStatuses` |

### `utils/teammate.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 1 | type/type-alias | type | `TeammateContext` |
| 34 | 0 | declaration | export function | `getParentSessionId` |
| 56 | 0 | declaration | export function | `setDynamicTeamContext` |
| 72 | 0 | declaration | export function | `clearDynamicTeamContext` |
| 79 | 0 | declaration | export function | `getDynamicTeamContext` |
| 88 | 0 | declaration | export function | `getAgentId` |
| 98 | 0 | declaration | export function | `getAgentName` |
| 111 | 0 | declaration | export function | `getTeamName` |
| 125 | 0 | declaration | export function | `isTeammate` |
| 138 | 0 | declaration | export function | `getTeammateColor` |
| 149 | 0 | declaration | export function | `isPlanModeRequired` |
| 171 | 0 | declaration | export function | `isTeamLead` |
| 205 | 0 | declaration | export function | `hasActiveInProcessTeammates` |
| 220 | 0 | declaration | export function | `hasWorkingInProcessTeammates` |
| 238 | 0 | declaration | export function | `waitForTeammatesToBecomeIdle` |
| 262 | 2 | function-valued constant | function constant | `onIdle` |

### `utils/teammateContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | type/type-alias | export type | `TeammateContext` |
| 41 | 0 | constant/internal value | constant | `teammateContextStorage` |
| 47 | 0 | declaration | export function | `getTeammateContext` |
| 59 | 0 | declaration | export function | `runWithTeammateContext` |
| 70 | 0 | declaration | export function | `isInProcessTeammate` |
| 83 | 0 | declaration | export function | `createTeammateContext` |

### `utils/teammateMailbox.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 0 | constant/internal value | constant | `LOCK_OPTIONS` |
| 43 | 0 | type/type-alias | export type | `TeammateMessage` |
| 56 | 0 | declaration | export function | `getInboxPath` |
| 71 | 0 | declaration | async function | `ensureInboxDir` |
| 84 | 0 | declaration | export async function | `readMailbox` |
| 115 | 0 | declaration | export async function | `readUnreadMessages` |
| 134 | 0 | declaration | export async function | `writeToMailbox` |
| 201 | 0 | declaration | export async function | `markMessageAsReadByIndex` |
| 279 | 0 | declaration | export async function | `markMessagesAsRead` |
| 349 | 0 | declaration | export async function | `clearMailbox` |
| 373 | 0 | declaration | export function | `formatTeammateMessages` |
| 394 | 0 | type/type-alias | export type | `IdleNotificationMessage` |
| 410 | 0 | declaration | export function | `createIdleNotification` |
| 435 | 0 | declaration | export function | `isIdleNotification` |
| 453 | 0 | type/type-alias | export type | `PermissionRequestMessage` |
| 468 | 0 | type/type-alias | export type | `PermissionResponseMessage` |
| 488 | 0 | declaration | export function | `createPermissionRequestMessage` |
| 512 | 0 | declaration | export function | `createPermissionResponseMessage` |
| 541 | 0 | declaration | export function | `isPermissionRequest` |
| 558 | 0 | declaration | export function | `isPermissionResponse` |
| 576 | 0 | type/type-alias | export type | `SandboxPermissionRequestMessage` |
| 597 | 0 | type/type-alias | export type | `SandboxPermissionResponseMessage` |
| 612 | 0 | declaration | export function | `createSandboxPermissionRequestMessage` |
| 633 | 0 | declaration | export function | `createSandboxPermissionResponseMessage` |
| 650 | 0 | declaration | export function | `isSandboxPermissionRequest` |
| 667 | 0 | declaration | export function | `isSandboxPermissionResponse` |
| 684 | 0 | constant/exported value | export constant | `PlanApprovalRequestMessageSchema` |
| 695 | 0 | type/type-alias | export type | `PlanApprovalRequestMessage` |
| 702 | 0 | constant/exported value | export constant | `PlanApprovalResponseMessageSchema` |
| 713 | 0 | type/type-alias | export type | `PlanApprovalResponseMessage` |
| 720 | 0 | constant/exported value | export constant | `ShutdownRequestMessageSchema` |
| 730 | 0 | type/type-alias | export type | `ShutdownRequestMessage` |
| 737 | 0 | constant/exported value | export constant | `ShutdownApprovedMessageSchema` |
| 748 | 0 | type/type-alias | export type | `ShutdownApprovedMessage` |
| 755 | 0 | constant/exported value | export constant | `ShutdownRejectedMessageSchema` |
| 765 | 0 | type/type-alias | export type | `ShutdownRejectedMessage` |
| 772 | 0 | declaration | export function | `createShutdownRequestMessage` |
| 789 | 0 | declaration | export function | `createShutdownApprovedMessage` |
| 808 | 0 | declaration | export function | `createShutdownRejectedMessage` |
| 831 | 0 | declaration | export async function | `sendShutdownRequestToMailbox` |
| 868 | 0 | declaration | export function | `isShutdownRequest` |
| 885 | 0 | declaration | export function | `isPlanApprovalRequest` |
| 902 | 0 | declaration | export function | `isShutdownApproved` |
| 919 | 0 | declaration | export function | `isShutdownRejected` |
| 936 | 0 | declaration | export function | `isPlanApprovalResponse` |
| 953 | 0 | type/type-alias | export type | `TaskAssignmentMessage` |
| 965 | 0 | declaration | export function | `isTaskAssignment` |
| 983 | 0 | type/type-alias | export type | `TeamPermissionUpdateMessage` |
| 1001 | 0 | declaration | export function | `isTeamPermissionUpdate` |
| 1019 | 0 | constant/exported value | export constant | `ModeSetRequestMessageSchema` |
| 1027 | 0 | type/type-alias | export type | `ModeSetRequestMessage` |
| 1034 | 0 | declaration | export function | `createModeSetRequestMessage` |
| 1048 | 0 | declaration | export function | `isModeSetRequest` |
| 1073 | 0 | declaration | export function | `isStructuredProtocolMessage` |
| 1079 | 2 | function-valued constant | function constant | `type` |
| 1101 | 0 | declaration | export async function | `markMessagesAsReadByPredicate` |
| 1149 | 0 | declaration | export function | `getLastPeerDmSummary` |

### `utils/teamMemoryOps.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | re-export | re-export | `isTeamMemFile` |
| 10 | 0 | declaration | export function | `isTeamMemorySearch` |
| 26 | 0 | declaration | export function | `isTeamMemoryWriteOrEdit` |
| 42 | 0 | declaration | export function | `appendTeamMemorySummaryParts` |

### `utils/telemetry/betaSessionTracing.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 39 | 0 | type/type-alias | type | `APIMessage` |
| 48 | 0 | constant/internal value | constant | `seenHashes` |
| 59 | 0 | constant/internal value | constant | `lastReportedMessageHash` |
| 65 | 0 | declaration | export function | `clearBetaTracingState` |
| 70 | 0 | constant/internal value | constant | `MAX_CONTENT_SIZE` |
| 78 | 0 | declaration | export function | `isBetaTracingEnabled` |
| 103 | 0 | declaration | export function | `truncateContent` |
| 122 | 0 | declaration | function | `shortHash` |
| 129 | 0 | declaration | function | `hashSystemPrompt` |
| 136 | 0 | declaration | function | `hashMessage` |
| 142 | 0 | constant/internal value | constant | `SYSTEM_REMINDER_REGEX` |
| 149 | 0 | declaration | function | `extractSystemReminderContent` |
| 157 | 0 | type/interface | interface | `FormattedMessages` |
| 166 | 0 | declaration | function | `formatMessagesForContext` |
| 210 | 0 | type/interface | export interface | `LLMRequestNewContext` |
| 223 | 0 | declaration | export function | `addBetaInteractionAttributes` |
| 247 | 0 | declaration | export function | `addBetaLLMRequestAttributes` |
| 406 | 0 | declaration | export function | `addBetaLLMResponseAttributes` |
| 449 | 0 | declaration | export function | `addBetaToolInputAttributes` |
| 474 | 0 | declaration | export function | `addBetaToolResultAttributes` |

### `utils/telemetry/bigqueryExporter.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `MetricData` |
| 6 | 1 | type/type-alias | type | `DataPoint` |
| 7 | 1 | type/type-alias | type | `PushMetricExporter` |
| 8 | 1 | type/type-alias | type | `ResourceMetrics` |
| 22 | 0 | type/type-alias | type | `DataPoint` |
| 28 | 0 | type/type-alias | type | `Metric` |
| 35 | 0 | type/type-alias | type | `InternalMetricsPayload` |
| 40 | 0 | type/class | export class | `BigQueryMetricsExporter` |
| 65 | 1 | nested feature | object function property | `resultCallback` |
| 89 | 1 | nested feature | object function property | `resultCallback` |
| 198 | 1 | nested feature | method/function body | `extractDataPoints` |
| 215 | 1 | nested feature | method/function body | `shutdown` |
| 221 | 1 | nested feature | method/function body | `forceFlush` |
| 240 | 1 | nested feature | method/function body | `hrTimeToISOString` |
| 246 | 1 | nested feature | method/function body | `selectAggregationTemporality` |

### `utils/telemetry/events.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/internal value | constant | `eventSequence` |
| 11 | 0 | constant/internal value | constant | `hasWarnedNoEventLogger` |
| 13 | 0 | declaration | function | `isUserPromptLoggingEnabled` |
| 17 | 0 | declaration | export function | `redactIfDisabled` |
| 21 | 0 | declaration | export async function | `logOTelEvent` |

### `utils/telemetry/instrumentation.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 69 | 0 | constant/internal value | constant | `DEFAULT_METRICS_EXPORT_INTERVAL_MS` |
| 70 | 0 | constant/internal value | constant | `DEFAULT_LOGS_EXPORT_INTERVAL_MS` |
| 71 | 0 | constant/internal value | constant | `DEFAULT_TRACES_EXPORT_INTERVAL_MS` |
| 73 | 0 | type/class | class | `TelemetryTimeoutError` |
| 75 | 0 | declaration | function | `telemetryTimeout` |
| 87 | 0 | declaration | export function | `bootstrapTelemetry` |
| 121 | 0 | declaration | export function | `parseExporterTypes` |
| 130 | 0 | declaration | async function | `getOtlpReaders` |
| 217 | 0 | declaration | async function | `getOtlpLogExporters` |
| 273 | 0 | declaration | async function | `getOtlpTraceExporters` |
| 324 | 0 | declaration | export function | `isTelemetryEnabled` |
| 328 | 0 | declaration | function | `getBigQueryExportingReader` |
| 336 | 0 | declaration | function | `isBigQueryMetricsEnabled` |
| 353 | 0 | declaration | async function | `initializeBetaTracing` |
| 421 | 0 | declaration | export async function | `initializeTelemetry` |
| 527 | 2 | function-valued constant | async function constant | `shutdownTelemetry` |
| 654 | 1 | function-valued constant | async function constant | `shutdownTelemetry` |
| 707 | 0 | declaration | export async function | `flushTelemetry` |
| 749 | 0 | declaration | function | `parseOtelHeadersEnvVar` |
| 768 | 0 | declaration | function | `getOTLPExporterConfig` |
| 806 | 1 | function-valued constant | function constant | `agentFactory` |

### `utils/telemetry/logger.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/class | export class | `ClaudeCodeDiagLogger` |
| 5 | 1 | nested feature | method/function body | `error` |
| 11 | 1 | nested feature | method/function body | `warn` |
| 17 | 1 | nested feature | method/function body | `info` |
| 20 | 1 | nested feature | method/function body | `debug` |
| 23 | 1 | nested feature | method/function body | `verbose` |

### `utils/telemetry/perfettoTracing.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 47 | 0 | type/type-alias | export type | `TraceEventPhase` |
| 58 | 0 | type/type-alias | export type | `TraceEvent` |
| 74 | 0 | type/type-alias | type | `AgentInfo` |
| 85 | 0 | type/type-alias | type | `PendingSpan` |
| 94 | 0 | constant/internal value | constant | `isEnabled` |
| 95 | 0 | constant/internal value | constant | `tracePath` |
| 99 | 0 | constant/internal value | constant | `metadataEvents` |
| 100 | 0 | constant/internal value | constant | `events` |
| 106 | 0 | constant/internal value | constant | `MAX_EVENTS` |
| 107 | 0 | constant/internal value | constant | `pendingSpans` |
| 108 | 0 | constant/internal value | constant | `agentRegistry` |
| 109 | 0 | constant/internal value | constant | `totalAgentCount` |
| 110 | 0 | constant/internal value | constant | `startTimeMs` |
| 111 | 0 | constant/internal value | constant | `spanIdCounter` |
| 112 | 0 | constant/internal value | constant | `traceWritten` |
| 115 | 0 | constant/internal value | constant | `processIdCounter` |
| 116 | 0 | constant/internal value | constant | `agentIdToProcessId` |
| 119 | 0 | constant/internal value | constant | `writeIntervalId` |
| 121 | 0 | constant/internal value | constant | `STALE_SPAN_TTL_MS` |
| 122 | 0 | constant/internal value | constant | `STALE_SPAN_CLEANUP_INTERVAL_MS` |
| 123 | 0 | constant/internal value | constant | `staleSpanCleanupId` |
| 128 | 0 | declaration | function | `stringToNumericHash` |
| 135 | 0 | declaration | function | `getProcessIdForAgent` |
| 147 | 0 | declaration | function | `getCurrentAgentInfo` |
| 172 | 0 | declaration | function | `getTimestamp` |
| 179 | 0 | declaration | function | `generateSpanId` |
| 187 | 0 | declaration | function | `evictStaleSpans` |
| 214 | 0 | declaration | function | `buildTraceDocument` |
| 232 | 0 | declaration | function | `evictOldestEvents` |
| 253 | 0 | declaration | export function | `initializePerfettoTracing` |
| 308 | 2 | nested feature | method/function body | `registerCleanup` |
| 340 | 0 | declaration | function | `emitProcessMetadata` |
| 384 | 0 | declaration | export function | `isPerfettoTracingEnabled` |
| 392 | 0 | declaration | export function | `registerAgent` |
| 416 | 0 | declaration | export function | `unregisterAgent` |
| 425 | 0 | declaration | export function | `startLLMRequestPerfettoSpan` |
| 468 | 0 | declaration | export function | `endLLMRequestPerfettoSpan` |
| 690 | 0 | declaration | export function | `startToolPerfettoSpan` |
| 727 | 0 | declaration | export function | `endToolPerfettoSpan` |
| 768 | 0 | declaration | export function | `startUserInputPerfettoSpan` |
| 801 | 0 | declaration | export function | `endUserInputPerfettoSpan` |
| 840 | 0 | declaration | export function | `emitPerfettoInstant` |
| 863 | 0 | declaration | export function | `emitPerfettoCounter` |
| 885 | 0 | declaration | export function | `startInteractionPerfettoSpan` |
| 918 | 0 | declaration | export function | `endInteractionPerfettoSpan` |
| 951 | 0 | declaration | function | `stopWriteInterval` |
| 965 | 0 | declaration | function | `closeOpenSpans` |
| 990 | 0 | declaration | async function | `periodicWrite` |
| 1011 | 0 | declaration | async function | `writePerfettoTrace` |
| 1042 | 0 | declaration | function | `writePerfettoTraceSync` |
| 1076 | 0 | declaration | export function | `getPerfettoEvents` |
| 1083 | 0 | declaration | export function | `resetPerfettoTracer` |
| 1106 | 0 | declaration | export async function | `triggerPeriodicWriteForTesting` |
| 1113 | 0 | declaration | export function | `evictStaleSpansForTesting` |
| 1117 | 0 | constant/exported value | export constant | `MAX_EVENTS_FOR_TESTING` |
| 1118 | 0 | declaration | export function | `evictOldestEventsForTesting` |

### `utils/telemetry/pluginTelemetry.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 18 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 33 | 0 | constant/internal value | constant | `BUILTIN_MARKETPLACE_NAME` |
| 39 | 0 | constant/internal value | constant | `PLUGIN_ID_HASH_SALT` |
| 48 | 0 | declaration | export function | `hashPluginId` |
| 66 | 0 | type/type-alias | export type | `TelemetryPluginScope` |
| 72 | 0 | declaration | export function | `getTelemetryPluginScope` |
| 88 | 0 | type/type-alias | export type | `EnabledVia` |
| 95 | 0 | type/type-alias | export type | `InvocationTrigger` |
| 101 | 0 | type/type-alias | export type | `SkillExecutionContext` |
| 104 | 0 | type/type-alias | export type | `InstallSource` |
| 110 | 0 | declaration | export function | `getEnabledVia` |
| 133 | 0 | declaration | export function | `buildPluginTelemetryFields` |
| 173 | 0 | declaration | export function | `buildPluginCommandTelemetryFields` |
| 191 | 0 | declaration | export function | `logPluginsEnabledForSession` |
| 231 | 0 | type/type-alias | export type | `PluginCommandErrorCategory` |
| 238 | 0 | declaration | export function | `classifyPluginCommandError` |
| 267 | 0 | declaration | export function | `logPluginLoadErrors` |

### `utils/telemetry/sessionTracing.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 1 | type/type-alias | type | `LLMRequestNewContext` |
| 43 | 0 | re-export | type re-export | `Span` |
| 44 | 0 | re-export | re-export | `isBetaTracingEnabled` |
| 47 | 0 | type/type-alias | type | `APIMessage` |
| 49 | 0 | type/type-alias | type | `SpanType` |
| 57 | 0 | type/interface | interface | `SpanContext` |
| 69 | 0 | constant/internal value | constant | `interactionContext` |
| 70 | 0 | constant/internal value | constant | `toolContext` |
| 71 | 0 | constant/internal value | constant | `activeSpans` |
| 75 | 0 | constant/internal value | constant | `strongSpans` |
| 76 | 0 | constant/internal value | constant | `interactionSequence` |
| 77 | 0 | constant/internal value | constant | `_cleanupIntervalStarted` |
| 79 | 0 | constant/internal value | constant | `SPAN_TTL_MS` |
| 81 | 0 | declaration | function | `getSpanId` |
| 100 | 0 | declaration | function | `ensureCleanupInterval` |
| 126 | 0 | declaration | export function | `isEnhancedTelemetryEnabled` |
| 148 | 0 | declaration | function | `isAnyTracingEnabled` |
| 152 | 0 | declaration | function | `getTracer` |
| 156 | 0 | declaration | function | `createSpanAttributes` |
| 176 | 0 | declaration | export function | `startInteractionSpan` |
| 237 | 0 | declaration | export function | `endInteractionSpan` |
| 274 | 0 | declaration | export function | `startLLMRequestSpan` |
| 353 | 0 | declaration | export function | `endLLMRequestSpan` |
| 466 | 0 | declaration | export function | `startToolSpan` |
| 526 | 0 | declaration | export function | `startToolBlockedOnUserSpan` |
| 577 | 0 | declaration | export function | `endToolBlockedOnUserSpan` |
| 626 | 0 | declaration | export function | `startToolExecutionSpan` |
| 657 | 0 | declaration | export function | `endToolExecutionSpan` |
| 691 | 0 | declaration | export function | `endToolSpan` |
| 738 | 0 | declaration | function | `isToolContentLoggingEnabled` |
| 747 | 0 | declaration | export function | `addToolContentEvent` |
| 778 | 0 | declaration | export function | `getCurrentSpan` |
| 788 | 0 | declaration | export async function | `executeInSpan` |
| 844 | 0 | declaration | export function | `startHookSpan` |
| 887 | 0 | declaration | export function | `endHookSpan` |

### `utils/telemetry/skillLoadedEvent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 4 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED` |
| 13 | 0 | declaration | export async function | `logSkillsLoaded` |

### `utils/telemetryAttributes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | constant/internal value | constant | `METRICS_CARDINALITY_DEFAULTS` |
| 16 | 0 | declaration | function | `shouldIncludeAttribute` |
| 29 | 0 | declaration | export function | `getTelemetryAttributes` |

### `utils/teleport.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 43 | 0 | type/type-alias | export type | `TeleportResult` |
| 47 | 0 | type/type-alias | export type | `TeleportProgressStep` |
| 48 | 0 | type/type-alias | export type | `TeleportProgressCallback` |
| 54 | 0 | declaration | function | `createTeleportResumeSystemMessage` |
| 66 | 0 | declaration | function | `createTeleportResumeUserMessage` |
| 72 | 0 | type/type-alias | type | `TeleportToRemoteResponse` |
| 76 | 0 | constant/internal value | constant | `SESSION_TITLE_AND_BRANCH_PROMPT` |
| 92 | 0 | type/type-alias | type | `TitleAndBranch` |
| 102 | 0 | declaration | async function | `generateTitleAndBranch` |
| 172 | 0 | declaration | export async function | `validateGitState` |
| 187 | 0 | declaration | async function | `fetchFromOrigin` |
| 215 | 0 | declaration | async function | `ensureUpstreamIsSet` |
| 251 | 0 | declaration | async function | `checkoutBranch` |
| 287 | 0 | declaration | async function | `getCurrentBranch` |
| 301 | 0 | declaration | export function | `processMessagesForTeleportResume` |
| 315 | 0 | declaration | export async function | `checkOutTeleportedSessionBranch` |
| 349 | 0 | type/type-alias | export type | `RepoValidationResult` |
| 367 | 0 | declaration | export async function | `validateSessionRepository` |
| 400 | 1 | function-valued constant | function constant | `stripPort` |
| 430 | 0 | declaration | export async function | `teleportResumeCodeSession` |
| 509 | 0 | declaration | async function | `handleTeleportPrerequisites` |
| 544 | 0 | declaration | export async function | `teleportToRemoteWithErrorHandling` |
| 551 | 2 | nested feature | object function property | `onBundleFail` |
| 565 | 0 | declaration | export async function | `teleportFromSessionsAPI` |
| 621 | 0 | type/type-alias | export type | `PollRemoteSessionResponse` |
| 633 | 0 | declaration | export async function | `pollRemoteSessionEvents` |
| 650 | 1 | type/type-alias | type | `EventsResponse` |
| 730 | 0 | declaration | export async function | `teleportToRemote` |
| 1200 | 0 | declaration | export async function | `archiveRemoteSession` |
| 1215 | 3 | nested feature | object function property | `validateStatus` |

### `utils/teleport/api.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `TELEPORT_RETRY_DELAYS` |
| 17 | 0 | constant/internal value | constant | `MAX_TELEPORT_RETRIES` |
| 19 | 0 | constant/exported value | export constant | `CCR_BYOC_BETA` |
| 24 | 0 | declaration | export function | `isTransientNetworkError` |
| 47 | 0 | declaration | export async function | `axiosGetWithRetry` |
| 84 | 0 | type/type-alias | export type | `SessionStatus` |
| 86 | 0 | type/type-alias | export type | `GitSource` |
| 93 | 0 | type/type-alias | export type | `KnowledgeBaseSource` |
| 98 | 0 | type/type-alias | export type | `SessionContextSource` |
| 101 | 0 | type/type-alias | export type | `OutcomeGitInfo` |
| 107 | 0 | type/type-alias | export type | `GitRepositoryOutcome` |
| 112 | 0 | type/type-alias | export type | `Outcome` |
| 114 | 0 | type/type-alias | export type | `SessionContext` |
| 127 | 0 | type/type-alias | export type | `SessionResource` |
| 138 | 0 | type/type-alias | export type | `ListSessionsResponse` |
| 145 | 0 | constant/exported value | export constant | `CodeSessionSchema` |
| 175 | 0 | type/type-alias | export type | `CodeSession` |
| 181 | 0 | declaration | export async function | `prepareApiRequest` |
| 204 | 0 | declaration | export async function | `fetchCodeSessionsFromSessionsAPI` |
| 276 | 0 | declaration | export function | `getOAuthHeaders` |
| 289 | 0 | declaration | export async function | `fetchSession` |
| 304 | 2 | nested feature | object function property | `validateStatus` |
| 334 | 0 | declaration | export function | `getBranchFromSession` |
| 349 | 0 | type/type-alias | export type | `RemoteMessageContent` |
| 361 | 0 | declaration | export async function | `sendEventToRemoteSession` |
| 398 | 3 | nested feature | object function property | `validateStatus` |
| 425 | 0 | declaration | export async function | `updateSessionTitle` |
| 447 | 3 | nested feature | object function property | `validateStatus` |

### `utils/teleport/environments.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | type/type-alias | export type | `EnvironmentKind` |
| 10 | 0 | type/type-alias | export type | `EnvironmentState` |
| 12 | 0 | type/type-alias | export type | `EnvironmentResource` |
| 20 | 0 | type/type-alias | export type | `EnvironmentListResponse` |
| 32 | 0 | declaration | export async function | `fetchEnvironments` |
| 76 | 0 | declaration | export async function | `createDefaultCloudEnvironment` |

### `utils/teleport/environmentSelection.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | type/type-alias | export type | `EnvironmentSelectionInfo` |
| 24 | 0 | declaration | export async function | `getEnvironmentSelectionInfo` |

### `utils/teleport/gitBundle.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 26 | 0 | constant/internal value | constant | `DEFAULT_BUNDLE_MAX_BYTES` |
| 28 | 0 | type/type-alias | type | `BundleScope` |
| 30 | 0 | type/type-alias | export type | `BundleUploadResult` |
| 40 | 0 | type/type-alias | type | `BundleFailReason` |
| 42 | 0 | type/type-alias | type | `BundleCreateResult` |
| 50 | 0 | declaration | async function | `_bundleWithFallback` |
| 59 | 1 | function-valued constant | function constant | `mkBundle` |
| 152 | 0 | declaration | export async function | `createAndUploadGitBundle` |

### `utils/tempfile.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 19 | 0 | declaration | export function | `generateTempFilePath` |

### `utils/terminal.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `MAX_LINES_TO_SHOW` |
| 10 | 0 | constant/internal value | constant | `PADDING_TO_PREVENT_OVERFLOW` |
| 19 | 0 | declaration | function | `wrapText` |
| 71 | 0 | declaration | export function | `renderTruncatedContent` |
| 119 | 0 | declaration | export function | `isOutputLineTruncated` |

### `utils/terminalPanel.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | constant/internal value | constant | `TMUX_SESSION` |
| 32 | 0 | declaration | export function | `getTerminalPanelSocket` |
| 43 | 0 | declaration | export function | `getTerminalPanel` |
| 50 | 0 | type/class | class | `TerminalPanel` |
| 56 | 1 | nested feature | method/function body | `toggle` |
| 62 | 1 | nested feature | method/function body | `checkTmux` |
| 74 | 1 | nested feature | method/function body | `hasSession` |
| 83 | 1 | nested feature | method/function body | `createSession` |
| 127 | 3 | nested feature | method/function body | `registerCleanup` |
| 144 | 1 | nested feature | method/function body | `attachSession` |
| 154 | 1 | nested feature | method/function body | `showShell` |
| 176 | 1 | nested feature | method/function body | `ensureSession` |
| 182 | 1 | nested feature | method/function body | `runShellDirect` |

### `utils/textHighlighting.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnsiCode` |
| 5 | 1 | type/type-alias | type | `Token` |
| 11 | 0 | type/type-alias | export type | `TextHighlight` |
| 21 | 0 | type/type-alias | export type | `TextSegment` |
| 27 | 0 | declaration | export function | `segmentTextByHighlights` |
| 62 | 0 | type/class | class | `HighlightSegmenter` |
| 72 | 1 | nested feature | method/function body | `constructor` |
| 76 | 1 | nested feature | method/function body | `segment` |
| 96 | 1 | nested feature | method/function body | `segmentTo` |
| 164 | 0 | declaration | function | `reduceCodes` |

### `utils/theme.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | type/type-alias | export type | `Theme` |
| 91 | 0 | constant/exported value | export constant | `THEME_NAMES` |
| 101 | 0 | type/type-alias | export type | `ThemeName` |
| 103 | 0 | constant/exported value | export constant | `THEME_SETTINGS` |
| 109 | 0 | type/type-alias | export type | `ThemeSetting` |
| 115 | 0 | constant/internal value | constant | `lightTheme` |
| 197 | 0 | constant/internal value | constant | `lightAnsiTheme` |
| 278 | 0 | constant/internal value | constant | `darkAnsiTheme` |
| 359 | 0 | constant/internal value | constant | `lightDaltonizedTheme` |
| 440 | 0 | constant/internal value | constant | `darkTheme` |
| 521 | 0 | constant/internal value | constant | `darkDaltonizedTheme` |
| 598 | 0 | declaration | export function | `getTheme` |
| 617 | 0 | constant/internal value | constant | `chalkForChart` |
| 626 | 0 | declaration | export function | `themeColorToAnsi` |

### `utils/thinking.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/type-alias | export type | `ThinkingConfig` |
| 19 | 0 | declaration | export function | `isUltrathinkEnabled` |
| 29 | 0 | declaration | export function | `hasUltrathinkKeyword` |
| 36 | 0 | declaration | export function | `findThinkingTriggerPositions` |
| 60 | 0 | constant/internal value | constant | `RAINBOW_COLORS` |
| 70 | 0 | constant/internal value | constant | `RAINBOW_SHIMMER_COLORS` |
| 80 | 0 | declaration | export function | `getRainbowColor` |
| 90 | 0 | declaration | export function | `modelSupportsThinking` |
| 113 | 0 | declaration | export function | `modelSupportsAdaptiveThinking` |
| 146 | 0 | declaration | export function | `shouldEnableThinkingByDefault` |

### `utils/timeouts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 0 | constant/internal value | constant | `DEFAULT_TIMEOUT_MS` |
| 3 | 0 | constant/internal value | constant | `MAX_TIMEOUT_MS` |
| 5 | 0 | type/type-alias | type | `EnvLike` |
| 12 | 0 | declaration | export function | `getDefaultBashTimeoutMs` |
| 28 | 0 | declaration | export function | `getMaxBashTimeoutMs` |

### `utils/tmuxSocket.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 35 | 0 | constant/internal value | constant | `TMUX_COMMAND` |
| 36 | 0 | constant/internal value | constant | `CLAUDE_SOCKET_PREFIX` |
| 44 | 0 | declaration | async function | `execTmux` |
| 73 | 0 | constant/internal value | constant | `socketName` |
| 74 | 0 | constant/internal value | constant | `socketPath` |
| 75 | 0 | constant/internal value | constant | `serverPid` |
| 76 | 0 | constant/internal value | constant | `isInitializing` |
| 77 | 0 | constant/internal value | constant | `initPromise` |
| 80 | 0 | constant/internal value | constant | `tmuxAvailabilityChecked` |
| 81 | 0 | constant/internal value | constant | `tmuxAvailable` |
| 85 | 0 | constant/internal value | constant | `tmuxToolUsed` |
| 91 | 0 | declaration | export function | `getClaudeSocketName` |
| 102 | 0 | declaration | export function | `getClaudeSocketPath` |
| 110 | 0 | declaration | export function | `setClaudeSocketInfo` |
| 118 | 0 | declaration | export function | `isSocketInitialized` |
| 135 | 0 | declaration | export function | `getClaudeTmuxEnv` |
| 151 | 0 | declaration | export async function | `checkTmuxAvailable` |
| 178 | 0 | declaration | export function | `isTmuxAvailable` |
| 187 | 0 | declaration | export function | `markTmuxToolUsed` |
| 195 | 0 | declaration | export function | `hasTmuxToolBeenUsed` |
| 208 | 0 | declaration | export async function | `ensureSocketInitialized` |
| 252 | 0 | declaration | async function | `killTmuxServer` |
| 268 | 0 | declaration | async function | `doInitialize` |
| 418 | 0 | declaration | export function | `resetSocketState` |

### `utils/todo/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `TodoStatusSchema` |
| 8 | 0 | constant/exported value | export constant | `TodoItemSchema` |
| 15 | 0 | type/type-alias | export type | `TodoItem` |
| 17 | 0 | constant/exported value | export constant | `TodoListSchema` |
| 18 | 0 | type/type-alias | export type | `TodoList` |

### `utils/tokenBudget.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 0 | constant/internal value | constant | `SHORTHAND_START_RE` |
| 7 | 0 | constant/internal value | constant | `SHORTHAND_END_RE` |
| 8 | 0 | constant/internal value | constant | `VERBOSE_RE` |
| 9 | 0 | constant/internal value | constant | `VERBOSE_RE_G` |
| 11 | 0 | constant/internal value | constant | `MULTIPLIERS` |
| 17 | 0 | declaration | function | `parseBudgetMatch` |
| 21 | 0 | declaration | export function | `parseTokenBudget` |
| 31 | 0 | declaration | export function | `findTokenBudgetPositions` |
| 66 | 0 | declaration | export function | `getBudgetContinuationMessage` |
| 71 | 1 | function-valued constant | function constant | `fmt` |

### `utils/tokens.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `getTokenUsage` |
| 28 | 0 | declaration | function | `getAssistantMessageId` |
| 46 | 0 | declaration | export function | `getTokenCountFromUsage` |
| 55 | 0 | declaration | export function | `tokenCountFromLastAPIResponse` |
| 79 | 0 | declaration | export function | `finalContextTokensFromLastResponse` |
| 88 | 3 | function-valued constant | function constant | `iterations` |
| 123 | 0 | declaration | export function | `messageTokenCountFromLastAPIResponse` |
| 138 | 0 | declaration | export function | `getCurrentUsage` |
| 159 | 0 | declaration | export function | `doesMostRecentAssistantMessageExceed200k` |
| 183 | 0 | declaration | export function | `getAssistantMessageContentLength` |
| 226 | 0 | declaration | export function | `tokenCountWithEstimation` |

### `utils/toolErrors.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `formatError` |
| 24 | 0 | declaration | export function | `getErrorParts` |
| 47 | 0 | declaration | function | `formatValidationPath` |
| 66 | 0 | declaration | export function | `formatZodValidationError` |

### `utils/toolPool.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 11 | 0 | constant/internal value | constant | `PR_ACTIVITY_TOOL_SUFFIXES` |
| 16 | 0 | declaration | export function | `isPrActivitySubscriptionTool` |
| 22 | 0 | constant/internal value | constant | `coordinatorModeModule` |
| 35 | 0 | declaration | export function | `applyCoordinatorToolFilter` |
| 55 | 0 | declaration | export function | `mergeAndFilterTools` |
| 69 | 1 | function-valued constant | function constant | `byName` |

### `utils/toolResultStorage.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 27 | 0 | constant/exported value | export constant | `TOOL_RESULTS_SUBDIR` |
| 30 | 0 | constant/exported value | export constant | `PERSISTED_OUTPUT_TAG` |
| 31 | 0 | constant/exported value | export constant | `PERSISTED_OUTPUT_CLOSING_TAG` |
| 34 | 0 | constant/exported value | export constant | `TOOL_RESULT_CLEARED_MESSAGE` |
| 43 | 0 | constant/internal value | constant | `PERSIST_THRESHOLD_OVERRIDE_FLAG` |
| 55 | 0 | declaration | export function | `getPersistenceThreshold` |
| 81 | 0 | type/type-alias | export type | `PersistedToolResult` |
| 90 | 0 | type/type-alias | export type | `PersistToolResultError` |
| 97 | 0 | declaration | function | `getSessionDir` |
| 104 | 0 | declaration | export function | `getToolResultsDir` |
| 109 | 0 | constant/exported value | export constant | `PREVIEW_SIZE_BYTES` |
| 114 | 0 | declaration | export function | `getToolResultPath` |
| 122 | 0 | declaration | export async function | `ensureToolResultsDir` |
| 137 | 0 | declaration | export async function | `persistToolResult` |
| 189 | 0 | declaration | export function | `buildLargeToolResultMessage` |
| 205 | 0 | declaration | export async function | `processToolResultBlock` |
| 232 | 0 | declaration | export async function | `processPreMappedToolResultBlock` |
| 250 | 0 | declaration | export function | `isToolResultContentEmpty` |
| 272 | 0 | declaration | async function | `maybePersistLargeToolResult` |
| 339 | 0 | declaration | export function | `generatePreview` |
| 361 | 0 | declaration | export function | `isPersistError` |
| 390 | 0 | type/type-alias | export type | `ContentReplacementState` |
| 395 | 0 | declaration | export function | `createContentReplacementState` |
| 405 | 0 | declaration | export function | `cloneContentReplacementState` |
| 421 | 0 | declaration | export function | `getPerMessageBudgetLimit` |
| 447 | 0 | declaration | export function | `provisionContentReplacementState` |
| 475 | 0 | type/type-alias | export type | `ContentReplacementRecord` |
| 481 | 0 | type/type-alias | export type | `ToolResultReplacementRecord` |
| 486 | 0 | type/type-alias | type | `ToolResultCandidate` |
| 492 | 0 | type/type-alias | type | `CandidatePartition` |
| 498 | 0 | declaration | function | `isContentAlreadyCompacted` |
| 507 | 0 | declaration | function | `hasImageBlock` |
| 518 | 0 | declaration | function | `contentSize` |
| 536 | 0 | declaration | function | `buildToolNameMap` |
| 557 | 0 | declaration | function | `collectCandidatesFromMessage` |
| 600 | 0 | declaration | function | `collectCandidatesByMessage` |
| 606 | 1 | function-valued constant | function constant | `flush` |
| 649 | 0 | declaration | function | `partitionByPriorDecision` |
| 675 | 0 | declaration | function | `selectFreshToReplace` |
| 699 | 0 | declaration | function | `replaceToolResultContents` |
| 728 | 0 | declaration | async function | `buildReplacement` |
| 769 | 0 | declaration | export async function | `enforceToolResultBudget` |
| 780 | 1 | function-valued constant | function constant | `shouldSkip` |
| 924 | 0 | declaration | export async function | `applyToolResultBudget` |
| 960 | 0 | declaration | export function | `reconstructContentReplacementState` |
| 1001 | 0 | declaration | export function | `reconstructForSubagentResume` |
| 1017 | 0 | declaration | function | `getFileSystemErrorMessage` |

### `utils/toolSchemaCache.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | type | `CachedSchema` |
| 18 | 0 | constant/internal value | constant | `TOOL_SCHEMA_CACHE` |
| 20 | 0 | declaration | export function | `getToolSchemaCache` |
| 24 | 0 | declaration | export function | `clearToolSchemaCache` |

### `utils/toolSearch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 17 | 1 | type/type-alias | type | `ToolPermissionContext` |
| 18 | 1 | type/type-alias | type | `Tools` |
| 49 | 0 | constant/internal value | constant | `DEFAULT_AUTO_TOOL_SEARCH_PERCENTAGE` |
| 55 | 0 | declaration | function | `parseAutoPercentage` |
| 75 | 0 | declaration | function | `isAutoToolSearchMode` |
| 83 | 0 | declaration | function | `getAutoToolSearchPercentage` |
| 99 | 0 | constant/internal value | constant | `CHARS_PER_TOKEN` |
| 104 | 0 | declaration | function | `getAutoToolSearchTokenThreshold` |
| 115 | 0 | declaration | export function | `getAutoToolSearchCharThreshold` |
| 124 | 0 | function-valued constant | function constant | `getDeferredToolTokenCount` |
| 161 | 0 | type/type-alias | export type | `ToolSearchMode` |
| 172 | 0 | declaration | export function | `getToolSearchMode` |
| 204 | 0 | constant/internal value | constant | `DEFAULT_UNSUPPORTED_MODEL_PATTERNS` |
| 210 | 0 | declaration | function | `getUnsupportedToolReferencePatterns` |
| 239 | 0 | declaration | export function | `modelSupportsToolReference` |
| 268 | 0 | constant/internal value | constant | `loggedOptimistic` |
| 270 | 0 | declaration | export function | `isToolSearchEnabledOptimistic` |
| 330 | 0 | declaration | export function | `isToolSearchToolAvailable` |
| 340 | 0 | declaration | async function | `calculateDeferredToolDescriptionChars` |
| 385 | 0 | declaration | export async function | `isToolSearchEnabled` |
| 395 | 1 | declaration | function | `logModeDecision` |
| 479 | 0 | declaration | export function | `isToolReferenceBlock` |
| 491 | 0 | declaration | function | `isToolReferenceWithName` |
| 505 | 0 | type/type-alias | type | `ToolResultBlock` |
| 513 | 0 | declaration | function | `isToolResultBlockWithContent` |
| 545 | 0 | declaration | export function | `extractDiscoveredToolNames` |
| 594 | 0 | type/type-alias | export type | `DeferredToolsDelta` |
| 614 | 0 | type/type-alias | export type | `DeferredToolsDeltaScanContext` |
| 629 | 0 | declaration | export function | `isDeferredToolsDeltaEnabled` |
| 646 | 0 | declaration | export function | `getDeferredToolsDelta` |
| 712 | 0 | declaration | async function | `checkAutoThreshold` |

### `utils/transcriptSearch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `SYSTEM_REMINDER_CLOSE` |
| 12 | 0 | constant/internal value | constant | `RENDERED_AS_SENTINEL` |
| 17 | 0 | constant/internal value | constant | `searchTextCache` |
| 24 | 0 | declaration | export function | `renderableSearchText` |
| 32 | 0 | declaration | function | `computeSearchText` |
| 134 | 0 | declaration | export function | `toolUseSearchText` |
| 171 | 0 | declaration | export function | `toolResultSearchText` |

### `utils/treeify.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | type/type-alias | export type | `TreeNode` |
| 9 | 0 | type/type-alias | export type | `TreeifyOptions` |
| 21 | 0 | type/type-alias | type | `TreeCharacters` |
| 28 | 0 | constant/internal value | constant | `DEFAULT_TREE_CHARS` |
| 39 | 0 | declaration | export function | `treeify` |
| 50 | 1 | declaration | function | `colorize` |
| 55 | 1 | declaration | function | `growBranch` |

### `utils/truncate.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | declaration | export function | `truncatePathMiddle` |
| 63 | 0 | declaration | export function | `truncateToWidth` |
| 82 | 0 | declaration | export function | `truncateStartToWidth` |
| 108 | 0 | declaration | export function | `truncateToWidthNoEllipsis` |
| 134 | 0 | declaration | export function | `truncate` |
| 160 | 0 | declaration | export function | `wrapText` |

### `utils/ultraplan/ccrSession.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `PollRemoteSessionResponse` |
| 21 | 0 | constant/internal value | constant | `POLL_INTERVAL_MS` |
| 24 | 0 | constant/internal value | constant | `MAX_CONSECUTIVE_FAILURES` |
| 26 | 0 | type/type-alias | export type | `PollFailReason` |
| 34 | 0 | type/class | export class | `UltraplanPollError` |
| 48 | 0 | constant/exported value | export constant | `ULTRAPLAN_TELEPORT_SENTINEL` |
| 50 | 0 | type/type-alias | export type | `ScanResult` |
| 66 | 0 | type/type-alias | export type | `UltraplanPhase` |
| 80 | 0 | type/class | export class | `ExitPlanModeScanner` |
| 88 | 1 | method/accessor | get accessor | `rejectCount` |
| 96 | 1 | method/accessor | get accessor | `hasPendingPlan` |
| 101 | 1 | nested feature | method/function body | `ingest` |
| 183 | 0 | type/type-alias | export type | `PollResult` |
| 198 | 0 | declaration | export async function | `pollForApprovedExitPlanMode` |
| 310 | 0 | declaration | function | `contentToText` |
| 321 | 0 | declaration | function | `extractTeleportPlan` |
| 333 | 0 | declaration | function | `extractApprovedPlan` |

### `utils/ultraplan/keyword.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | type/type-alias | type | `TriggerPosition` |
| 3 | 0 | constant/internal value | constant | `OPEN_TO_CLOSE` |
| 46 | 0 | declaration | function | `findKeywordTriggerPositions` |
| 56 | 1 | function-valued constant | function constant | `isWord` |
| 97 | 0 | declaration | export function | `findUltraplanTriggerPositions` |
| 101 | 0 | declaration | export function | `findUltrareviewTriggerPositions` |
| 107 | 0 | declaration | export function | `hasUltraplanKeyword` |
| 111 | 0 | declaration | export function | `hasUltrareviewKeyword` |
| 120 | 0 | declaration | export function | `replaceUltraplanKeyword` |

### `utils/unaryLogging.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 2 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 6 | 0 | type/type-alias | export type | `CompletionType` |
| 12 | 0 | type/type-alias | type | `LogEvent` |
| 23 | 0 | declaration | export async function | `logUnaryEvent` |

### `utils/undercover.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 28 | 0 | declaration | export function | `isUndercover` |
| 39 | 0 | declaration | export function | `getUndercoverInstructions` |
| 80 | 0 | declaration | export function | `shouldShowUndercoverAutoNotice` |

### `utils/user.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | constant/internal value | constant | `cachedEmail` |
| 16 | 0 | constant/internal value | constant | `emailFetchPromise` |
| 21 | 0 | type/type-alias | export type | `GitHubActionsMetadata` |
| 34 | 0 | type/type-alias | export type | `CoreUserData` |
| 53 | 0 | declaration | export async function | `initUser` |
| 67 | 0 | declaration | export function | `resetUserCache` |
| 78 | 0 | function-valued constant | export function constant | `getCoreUserData` |
| 133 | 0 | declaration | export function | `getUserForGrowthBook` |
| 137 | 0 | declaration | function | `getEmail` |
| 162 | 0 | declaration | async function | `getEmailAsync` |
| 185 | 0 | function-valued constant | export async function constant | `getGitEmail` |

### `utils/userAgent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | declaration | export function | `getClaudeCodeUserAgent` |

### `utils/userPromptKeywords.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `matchesNegativeKeyword` |
| 16 | 0 | declaration | export function | `matchesKeepGoingKeyword` |

### `utils/uuid.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `uuidRegex` |
| 12 | 0 | declaration | export function | `validateUuid` |
| 24 | 0 | declaration | export function | `createAgentId` |

### `utils/warningHandler.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 11 | 0 | constant/exported value | export constant | `MAX_WARNING_KEYS` |
| 12 | 0 | constant/internal value | constant | `warningCounts` |
| 16 | 0 | declaration | function | `isRunningFromBuildDirectory` |
| 38 | 0 | constant/internal value | constant | `INTERNAL_WARNINGS` |
| 43 | 0 | declaration | function | `isInternalWarning` |
| 49 | 0 | constant/internal value | constant | `warningHandler` |
| 52 | 0 | declaration | export function | `resetWarningHandler` |
| 60 | 0 | declaration | export function | `initializeWarningHandler` |

### `utils/which.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | async function | `whichNodeAsync` |
| 33 | 0 | declaration | function | `whichNodeSync` |
| 58 | 0 | constant/internal value | constant | `bunWhich` |
| 71 | 0 | constant/exported value | export constant | `which` |
| 81 | 0 | constant/exported value | export constant | `whichSync` |

### `utils/windowsPaths.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | declaration | function | `checkPathExists` |
| 29 | 0 | declaration | function | `findExecutable` |
| 87 | 0 | declaration | export function | `setShellIfWindows` |
| 98 | 0 | function-valued constant | export function constant | `findGitBashPath` |
| 128 | 0 | constant/exported value | export constant | `windowsPathToPosixPath` |
| 148 | 0 | constant/exported value | export constant | `posixPathToWindowsPath` |
| 155 | 0 | constant/internal value | constant | `cygdriveMatch` |
| 162 | 0 | constant/internal value | constant | `driveMatch` |

### `utils/withResolvers.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | declaration | export function | `withResolvers` |

### `utils/words.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `ADJECTIVES` |
| 235 | 0 | constant/internal value | constant | `NOUNS` |
| 652 | 0 | constant/internal value | constant | `VERBS` |
| 767 | 0 | declaration | function | `randomInt` |
| 777 | 0 | declaration | function | `pickRandom` |
| 785 | 0 | declaration | export function | `generateWordSlug` |
| 796 | 0 | declaration | export function | `generateShortWordSlug` |

### `utils/workloadContext.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 25 | 0 | type/type-alias | export type | `Workload` |
| 26 | 0 | constant/exported value | export constant | `WORKLOAD_CRON` |
| 28 | 0 | constant/internal value | constant | `workloadStorage` |
| 32 | 0 | declaration | export function | `getWorkload` |
| 52 | 0 | declaration | export function | `runWithWorkload` |

### `utils/worktree.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 48 | 0 | constant/internal value | constant | `VALID_WORKTREE_SLUG_SEGMENT` |
| 49 | 0 | constant/internal value | constant | `MAX_WORKTREE_SLUG_LENGTH` |
| 66 | 0 | declaration | export function | `validateWorktreeSlug` |
| 90 | 0 | declaration | async function | `mkdirRecursive` |
| 102 | 0 | declaration | async function | `symlinkDirectories` |
| 140 | 0 | type/type-alias | export type | `WorktreeSession` |
| 156 | 0 | constant/internal value | constant | `currentWorktreeSession` |
| 158 | 0 | declaration | export function | `getCurrentWorktreeSession` |
| 167 | 0 | declaration | export function | `restoreWorktreeSession` |
| 171 | 0 | declaration | export function | `generateTmuxSessionName` |
| 180 | 0 | type/type-alias | type | `WorktreeCreateResult` |
| 199 | 0 | constant/internal value | constant | `GIT_NO_PROMPT_ENV` |
| 204 | 0 | declaration | function | `worktreesDir` |
| 217 | 0 | declaration | function | `flattenSlug` |
| 221 | 0 | declaration | export function | `worktreeBranchName` |
| 225 | 0 | declaration | function | `worktreePathFor` |
| 235 | 0 | declaration | async function | `getOrCreateWorktree` |
| 341 | 2 | function-valued constant | async function constant | `tearDown` |
| 391 | 0 | declaration | export async function | `copyWorktreeIncludeFiles` |
| 510 | 0 | declaration | async function | `performPostCreationSetup` |
| 633 | 0 | declaration | export function | `parsePRReference` |
| 653 | 0 | declaration | export async function | `isTmuxAvailable` |
| 658 | 0 | declaration | export function | `getTmuxInstallInstructions` |
| 673 | 0 | declaration | export async function | `createTmuxSessionForWorktree` |
| 693 | 0 | declaration | export async function | `killTmuxSession` |
| 702 | 0 | declaration | export async function | `createWorktreeForSession` |
| 780 | 0 | declaration | export async function | `keepWorktree` |
| 813 | 0 | declaration | export async function | `cleanupWorktree` |
| 902 | 0 | declaration | export async function | `createAgentWorktree` |
| 961 | 0 | declaration | export async function | `removeAgentWorktree` |
| 1030 | 0 | constant/internal value | constant | `EPHEMERAL_WORKTREE_PATTERNS` |
| 1058 | 0 | declaration | export async function | `cleanupStaleAgentWorktrees` |
| 1144 | 0 | declaration | export async function | `hasWorktreeChanges` |
| 1180 | 0 | declaration | export async function | `execIntoTmuxWorktree` |

### `utils/worktreeModeEnabled.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `isWorktreeModeEnabled` |

### `utils/xdg.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | type | `EnvLike` |
| 15 | 0 | type/type-alias | type | `XDGOptions` |
| 20 | 0 | declaration | function | `resolveOptions` |
| 32 | 0 | declaration | export function | `getXDGStateHome` |
| 42 | 0 | declaration | export function | `getXDGCacheHome` |
| 52 | 0 | declaration | export function | `getXDGDataHome` |
| 62 | 0 | declaration | export function | `getUserBinDir` |

### `utils/xml.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `escapeXml` |
| 14 | 0 | declaration | export function | `escapeXmlAttr` |

### `utils/yaml.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | declaration | export function | `parseYaml` |

### `utils/zodToJsonSchema.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | export type | `JsonSchema7Type` |
| 12 | 0 | constant/internal value | constant | `cache` |
| 17 | 0 | declaration | export function | `zodToJsonSchema` |


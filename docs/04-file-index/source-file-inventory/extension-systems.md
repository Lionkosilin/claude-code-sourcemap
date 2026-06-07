# Source File Inventory: extension-systems

## Purpose
List file roles, important anchors, and dependency groups for files in the `extension-systems` group.

## Source Facts
- Files in this group: 39.
- Files with detected feature anchors: 39.
- Files with detected public surface: 38.
- Source lines in this group: 7836.

## Files

### `assistant/sessionHistory.ts`

- Source: `restored-src/src/assistant/sessionHistory.ts`
- Lines: 87
- Role: Inference: exports `HISTORY_PAGE_SIZE`, `HistoryPage`, `HistoryAuthCtx`, `createHistoryAuthCtx` for assistant.
- Public surface: line 7 `HISTORY_PAGE_SIZE`; line 9 `HistoryPage`; line 25 `HistoryAuthCtx`; line 31 `createHistoryAuthCtx`; line 73 `fetchLatestEvents`; line 81 `fetchOlderEvents`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export constant | `HISTORY_PAGE_SIZE` |
| 9 | 0 | export type | `HistoryPage` |
| 18 | 0 | type | `SessionEventsResponse` |
| 25 | 0 | export type | `HistoryAuthCtx` |
| 31 | 0 | export async function | `createHistoryAuthCtx` |
| 45 | 0 | async function | `fetchPage` |
| 55 | 2 | object function property | `validateStatus` |
| 73 | 0 | export async function | `fetchLatestEvents` |
| 81 | 0 | export async function | `fetchOlderEvents` |

### `buddy/companion.ts`

- Source: `restored-src/src/buddy/companion.ts`
- Lines: 133
- Role: Inference: exports `Roll`, `roll`, `rollWithSeed`, `companionUserId` for buddy.
- Public surface: line 86 `Roll`; line 107 `roll`; line 115 `rollWithSeed`; line 119 `companionUserId`; line 127 `getCompanion`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | function | `mulberry32` |
| 27 | 0 | function | `hashString` |
| 39 | 0 | function | `pick` |
| 43 | 0 | function | `rollRarity` |
| 53 | 0 | constant | `RARITY_FLOOR` |
| 62 | 0 | function | `rollStats` |
| 84 | 0 | constant | `SALT` |
| 86 | 0 | export type | `Roll` |
| 107 | 0 | export function | `roll` |
| 115 | 0 | export function | `rollWithSeed` |
| 119 | 0 | export function | `companionUserId` |
| 127 | 0 | export function | `getCompanion` |

### `buddy/CompanionSprite.tsx`

- Source: `restored-src/src/buddy/CompanionSprite.tsx`
- Lines: 370
- Role: Inference: Ink/React UI surface for buddy.
- Public surface: line 152 `MIN_COLS_FOR_FULL_SPRITE`; line 167 `companionReservedColumns`; line 176 `CompanionSprite`; line 296 `CompanionFloatingBubble`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `TICK_MS` |
| 17 | 0 | constant | `BUBBLE_SHOW` |
| 18 | 0 | constant | `FADE_WINDOW` |
| 19 | 0 | constant | `PET_BURST_MS` |
| 23 | 0 | constant | `IDLE_SEQUENCE` |
| 26 | 0 | constant | `H` |
| 27 | 0 | constant | `PET_HEARTS` |
| 28 | 0 | function | `wrap` |
| 152 | 0 | export constant | `MIN_COLS_FOR_FULL_SPRITE` |
| 167 | 0 | export function | `companionReservedColumns` |
| 176 | 0 | export function | `CompanionSprite` |
| 296 | 0 | export function | `CompanionFloatingBubble` |

### `buddy/prompt.ts`

- Source: `restored-src/src/buddy/prompt.ts`
- Lines: 36
- Role: Inference: exports `companionIntroText`, `getCompanionIntroAttachment` for buddy.
- Public surface: line 7 `companionIntroText`; line 15 `getCompanionIntroAttachment`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `companionIntroText` |
| 15 | 0 | export function | `getCompanionIntroAttachment` |

### `buddy/sprites.ts`

- Source: `restored-src/src/buddy/sprites.ts`
- Lines: 514
- Role: Inference: exports `renderSprite`, `spriteFrameCount`, `renderFace` for buddy.
- Public surface: line 454 `renderSprite`; line 471 `spriteFrameCount`; line 475 `renderFace`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | constant | `BODIES` |
| 443 | 0 | constant | `HAT_LINES` |
| 454 | 0 | export function | `renderSprite` |
| 471 | 0 | export function | `spriteFrameCount` |
| 475 | 0 | export function | `renderFace` |

### `buddy/types.ts`

- Source: `restored-src/src/buddy/types.ts`
- Lines: 148
- Role: Inference: exports `RARITIES`, `Rarity`, `duck`, `goose` for buddy.
- Public surface: line 1 `RARITIES`; line 8 `Rarity`; line 17 `duck`; line 18 `goose`; line 19 `blob`; line 20 `cat`; line 21 `dragon`; line 22 `octopus`; line 23 `owl`; line 24 `penguin`; line 25 `turtle`; line 26 `snail`; plus 23 more
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `RARITIES` |
| 8 | 0 | export type | `Rarity` |
| 17 | 0 | export constant | `duck` |
| 18 | 0 | export constant | `goose` |
| 74 | 0 | export type | `Species` |
| 77 | 0 | export type | `Eye` |
| 89 | 0 | export type | `Hat` |
| 98 | 0 | export type | `StatName` |
| 101 | 0 | export type | `CompanionBones` |
| 111 | 0 | export type | `CompanionSoul` |
| 116 | 0 | export type | `Companion` |
| 124 | 0 | export type | `StoredCompanion` |

### `buddy/useBuddyNotification.tsx`

- Source: `restored-src/src/buddy/useBuddyNotification.tsx`
- Lines: 97
- Role: Inference: Ink/React UI surface for buddy.
- Public surface: line 12 `isBuddyTeaserWindow`; line 17 `isBuddyLive`; line 43 `useBuddyNotification`; line 79 `findBuddyTriggerPositions`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `isBuddyTeaserWindow` |
| 17 | 0 | export function | `isBuddyLive` |
| 22 | 0 | function | `RainbowText` |
| 40 | 0 | function | `_temp` |
| 43 | 0 | export function | `useBuddyNotification` |
| 79 | 0 | export function | `findBuddyTriggerPositions` |

### `coordinator/coordinatorMode.ts`

- Source: `restored-src/src/coordinator/coordinatorMode.ts`
- Lines: 369
- Role: Inference: tool implementation, tool UI, or tool registry support for coordinator.
- Public surface: line 36 `isCoordinatorMode`; line 49 `matchSessionMode`; line 80 `getCoordinatorUserContext`; line 111 `getCoordinatorSystemPrompt`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 25 | 0 | function | `isScratchpadGateEnabled` |
| 29 | 0 | constant | `INTERNAL_WORKER_TOOLS` |
| 36 | 0 | export function | `isCoordinatorMode` |
| 49 | 0 | export function | `matchSessionMode` |
| 80 | 0 | export function | `getCoordinatorUserContext` |
| 111 | 0 | export function | `getCoordinatorSystemPrompt` |

### `memdir/findRelevantMemories.ts`

- Source: `restored-src/src/memdir/findRelevantMemories.ts`
- Lines: 141
- Role: Inference: exports `RelevantMemory`, `findRelevantMemories` for memdir.
- Public surface: line 13 `RelevantMemory`; line 39 `findRelevantMemories`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `MemoryHeader` |
| 13 | 0 | export type | `RelevantMemory` |
| 18 | 0 | constant | `SELECT_MEMORIES_SYSTEM_PROMPT` |
| 39 | 0 | export async function | `findRelevantMemories` |
| 46 | 1 | function constant | `memories` |
| 77 | 0 | async function | `selectRelevantMemories` |

### `memdir/memdir.ts`

- Source: `restored-src/src/memdir/memdir.ts`
- Lines: 507
- Role: Inference: tool implementation, tool UI, or tool registry support for memdir.
- Public surface: line 34 `ENTRYPOINT_NAME`; line 35 `MAX_ENTRYPOINT_LINES`; line 38 `MAX_ENTRYPOINT_BYTES`; line 41 `EntrypointTruncation`; line 57 `truncateEntrypointContent`; line 116 `DIR_EXISTS_GUIDANCE`; line 118 `DIRS_EXIST_GUIDANCE`; line 129 `ensureMemoryDirExists`; line 199 `buildMemoryLines`; line 272 `buildMemoryPrompt`; line 375 `buildSearchingPastContextSection`; line 419 `loadMemoryPrompt`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | export constant | `ENTRYPOINT_NAME` |
| 35 | 0 | export constant | `MAX_ENTRYPOINT_LINES` |
| 38 | 0 | export constant | `MAX_ENTRYPOINT_BYTES` |
| 41 | 0 | export type | `EntrypointTruncation` |
| 57 | 0 | export function | `truncateEntrypointContent` |
| 116 | 0 | export constant | `DIR_EXISTS_GUIDANCE` |
| 118 | 0 | export constant | `DIRS_EXIST_GUIDANCE` |
| 129 | 0 | export async function | `ensureMemoryDirExists` |
| 199 | 0 | export function | `buildMemoryLines` |
| 272 | 0 | export function | `buildMemoryPrompt` |
| 375 | 0 | export function | `buildSearchingPastContextSection` |
| 419 | 0 | export async function | `loadMemoryPrompt` |

### `memdir/memoryAge.ts`

- Source: `restored-src/src/memdir/memoryAge.ts`
- Lines: 53
- Role: Inference: exports `memoryAgeDays`, `memoryAge`, `memoryFreshnessText`, `memoryFreshnessNote` for memdir.
- Public surface: line 6 `memoryAgeDays`; line 15 `memoryAge`; line 33 `memoryFreshnessText`; line 49 `memoryFreshnessNote`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `memoryAgeDays` |
| 15 | 0 | export function | `memoryAge` |
| 33 | 0 | export function | `memoryFreshnessText` |
| 49 | 0 | export function | `memoryFreshnessNote` |

### `memdir/memoryScan.ts`

- Source: `restored-src/src/memdir/memoryScan.ts`
- Lines: 94
- Role: Inference: exports `MemoryHeader`, `scanMemoryFiles`, `formatMemoryManifest` for memdir.
- Public surface: line 13 `MemoryHeader`; line 35 `scanMemoryFiles`; line 84 `formatMemoryManifest`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `MemoryHeader` |
| 21 | 0 | constant | `MAX_MEMORY_FILES` |
| 22 | 0 | constant | `FRONTMATTER_MAX_LINES` |
| 35 | 0 | export async function | `scanMemoryFiles` |
| 84 | 0 | export function | `formatMemoryManifest` |

### `memdir/memoryTypes.ts`

- Source: `restored-src/src/memdir/memoryTypes.ts`
- Lines: 271
- Role: Inference: exports `MEMORY_TYPES`, `MemoryType`, `parseMemoryType`, `TYPES_SECTION_COMBINED` for memdir.
- Public surface: line 14 `MEMORY_TYPES`; line 21 `MemoryType`; line 28 `parseMemoryType`; line 37 `TYPES_SECTION_COMBINED`; line 113 `TYPES_SECTION_INDIVIDUAL`; line 183 `WHAT_NOT_TO_SAVE_SECTION`; line 201 `MEMORY_DRIFT_CAVEAT`; line 216 `WHEN_TO_ACCESS_SECTION`; line 240 `TRUSTING_RECALL_SECTION`; line 261 `MEMORY_FRONTMATTER_EXAMPLE`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export constant | `MEMORY_TYPES` |
| 21 | 0 | export type | `MemoryType` |
| 28 | 0 | export function | `parseMemoryType` |
| 37 | 0 | export constant | `TYPES_SECTION_COMBINED` |
| 113 | 0 | export constant | `TYPES_SECTION_INDIVIDUAL` |
| 183 | 0 | export constant | `WHAT_NOT_TO_SAVE_SECTION` |
| 201 | 0 | export constant | `MEMORY_DRIFT_CAVEAT` |
| 216 | 0 | export constant | `WHEN_TO_ACCESS_SECTION` |
| 240 | 0 | export constant | `TRUSTING_RECALL_SECTION` |
| 261 | 0 | export constant | `MEMORY_FRONTMATTER_EXAMPLE` |

### `memdir/paths.ts`

- Source: `restored-src/src/memdir/paths.ts`
- Lines: 278
- Role: Inference: exports `isAutoMemoryEnabled`, `isExtractModeActive`, `getMemoryBaseDir`, `hasAutoMemPathOverride` for memdir.
- Public surface: line 30 `isAutoMemoryEnabled`; line 69 `isExtractModeActive`; line 85 `getMemoryBaseDir`; line 194 `hasAutoMemPathOverride`; line 223 `getAutoMemPath`; line 246 `getAutoMemDailyLogPath`; line 257 `getAutoMemEntrypoint`; line 274 `isAutoMemPath`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export function | `isAutoMemoryEnabled` |
| 69 | 0 | export function | `isExtractModeActive` |
| 85 | 0 | export function | `getMemoryBaseDir` |
| 92 | 0 | constant | `AUTO_MEM_DIRNAME` |
| 93 | 0 | constant | `AUTO_MEM_ENTRYPOINT_NAME` |
| 109 | 0 | function | `validateMemoryPath` |
| 161 | 0 | function | `getAutoMemPathOverride` |
| 194 | 0 | export function | `hasAutoMemPathOverride` |
| 223 | 0 | export function constant | `getAutoMemPath` |
| 246 | 0 | export function | `getAutoMemDailyLogPath` |
| 257 | 0 | export function | `getAutoMemEntrypoint` |
| 274 | 0 | export function | `isAutoMemPath` |

### `memdir/teamMemPaths.ts`

- Source: `restored-src/src/memdir/teamMemPaths.ts`
- Lines: 292
- Role: Inference: exports `PathTraversalError`, `isTeamMemoryEnabled`, `getTeamMemPath`, `getTeamMemEntrypoint` for memdir.
- Public surface: line 10 `PathTraversalError`; line 73 `isTeamMemoryEnabled`; line 84 `getTeamMemPath`; line 92 `getTeamMemEntrypoint`; line 214 `isTeamMemPath`; line 228 `validateTeamMemWritePath`; line 265 `validateTeamMemKey`; line 290 `isTeamMemFile`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export class | `PathTraversalError` |
| 11 | 1 | method/function body | `constructor` |
| 22 | 0 | function | `sanitizePathKey` |
| 73 | 0 | export function | `isTeamMemoryEnabled` |
| 84 | 0 | export function | `getTeamMemPath` |
| 92 | 0 | export function | `getTeamMemEntrypoint` |
| 109 | 0 | async function | `realpathDeepestExisting` |
| 183 | 0 | async function | `isRealPathWithinTeamDir` |
| 214 | 0 | export function | `isTeamMemPath` |
| 228 | 0 | export async function | `validateTeamMemWritePath` |
| 265 | 0 | export async function | `validateTeamMemKey` |
| 290 | 0 | export function | `isTeamMemFile` |

### `memdir/teamMemPrompts.ts`

- Source: `restored-src/src/memdir/teamMemPrompts.ts`
- Lines: 100
- Role: Inference: exports `buildCombinedMemoryPrompt` for memdir.
- Public surface: line 22 `buildCombinedMemoryPrompt`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export function | `buildCombinedMemoryPrompt` |

### `outputStyles/loadOutputStylesDir.ts`

- Source: `restored-src/src/outputStyles/loadOutputStylesDir.ts`
- Lines: 98
- Role: Inference: exports `getOutputStyleDirStyles`, `clearOutputStyleCaches` for outputStyles.
- Public surface: line 26 `getOutputStyleDirStyles`; line 94 `clearOutputStyleCaches`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | export function constant | `getOutputStyleDirStyles` |
| 41 | 4 | function constant | `name` |
| 94 | 0 | export function | `clearOutputStyleCaches` |

### `plugins/builtinPlugins.ts`

- Source: `restored-src/src/plugins/builtinPlugins.ts`
- Lines: 159
- Role: Inference: extension system support for plugins.
- Public surface: line 23 `BUILTIN_MARKETPLACE_NAME`; line 28 `registerBuiltinPlugin`; line 37 `isBuiltinPluginId`; line 46 `getBuiltinPluginDefinition`; line 57 `getBuiltinPlugins`; line 108 `getBuiltinPluginSkillCommands`; line 126 `clearBuiltinPlugins`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | constant | `BUILTIN_PLUGINS` |
| 23 | 0 | export constant | `BUILTIN_MARKETPLACE_NAME` |
| 28 | 0 | export function | `registerBuiltinPlugin` |
| 37 | 0 | export function | `isBuiltinPluginId` |
| 46 | 0 | export function | `getBuiltinPluginDefinition` |
| 57 | 0 | export function | `getBuiltinPlugins` |
| 108 | 0 | export function | `getBuiltinPluginSkillCommands` |
| 126 | 0 | export function | `clearBuiltinPlugins` |
| 132 | 0 | function | `skillDefinitionToCommand` |

### `plugins/bundled/index.ts`

- Source: `restored-src/src/plugins/bundled/index.ts`
- Lines: 23
- Role: Inference: extension system support for plugins/bundled.
- Public surface: line 20 `initBuiltinPlugins`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | export function | `initBuiltinPlugins` |

### `skills/bundled/batch.ts`

- Source: `restored-src/src/skills/bundled/batch.ts`
- Lines: 124
- Role: Inference: tool implementation, tool UI, or tool registry support for skills/bundled.
- Public surface: line 100 `registerBatchSkill`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `MIN_AGENTS` |
| 10 | 0 | constant | `MAX_AGENTS` |
| 12 | 0 | constant | `WORKER_INSTRUCTIONS` |
| 19 | 0 | function | `buildPrompt` |
| 91 | 0 | constant | `NOT_A_GIT_REPO_MESSAGE` |
| 93 | 0 | constant | `MISSING_INSTRUCTION_MESSAGE` |
| 100 | 0 | export function | `registerBatchSkill` |
| 110 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/claudeApi.ts`

- Source: `restored-src/src/skills/bundled/claudeApi.ts`
- Lines: 196
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 180 `registerClaudeApiSkill`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `SkillContent` |
| 9 | 0 | type | `DetectedLanguage` |
| 19 | 0 | constant | `LANGUAGE_INDICATORS` |
| 30 | 0 | async function | `detectLanguage` |
| 55 | 0 | function | `getFilesForLanguage` |
| 64 | 0 | function | `processContent` |
| 81 | 0 | function | `buildInlineReference` |
| 96 | 0 | constant | `INLINE_READING_GUIDE` |
| 132 | 0 | function | `buildPrompt` |
| 180 | 0 | export function | `registerClaudeApiSkill` |
| 189 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/claudeApiContent.ts`

- Source: `restored-src/src/skills/bundled/claudeApiContent.ts`
- Lines: 75
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 36 `SKILL_MODEL_VARS`; line 47 `SKILL_PROMPT`; line 49 `SKILL_FILES`
- Internal dependencies: `relative` (26)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export constant | `SKILL_MODEL_VARS` |
| 47 | 0 | export constant | `SKILL_PROMPT` |
| 49 | 0 | export constant | `SKILL_FILES` |

### `skills/bundled/claudeInChrome.ts`

- Source: `restored-src/src/skills/bundled/claudeInChrome.ts`
- Lines: 34
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 16 `registerClaudeInChromeSkill`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `CLAUDE_IN_CHROME_MCP_TOOLS` |
| 10 | 0 | constant | `SKILL_ACTIVATION_MESSAGE` |
| 16 | 0 | export function | `registerClaudeInChromeSkill` |
| 25 | 2 | object function property | `isEnabled` |
| 26 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/debug.ts`

- Source: `restored-src/src/skills/bundled/debug.ts`
- Lines: 103
- Role: Inference: tool implementation, tool UI, or tool registry support for skills/bundled.
- Public surface: line 12 `registerDebugSkill`
- Internal dependencies: `relative` (4), `tools` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `DEFAULT_DEBUG_LINES_READ` |
| 10 | 0 | constant | `TAIL_READ_BYTES` |
| 12 | 0 | export function | `registerDebugSkill` |
| 25 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/index.ts`

- Source: `restored-src/src/skills/bundled/index.ts`
- Lines: 79
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 24 `initBundledSkills`
- Internal dependencies: `relative` (17), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function | `initBundledSkills` |

### `skills/bundled/keybindings.ts`

- Source: `restored-src/src/skills/bundled/keybindings.ts`
- Lines: 339
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 292 `registerKeybindingsSkill`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | function | `generateContextsTable` |
| 33 | 0 | function | `generateActionsTable` |
| 61 | 0 | function | `inferContextFromAction` |
| 89 | 0 | function | `generateReservedShortcuts` |
| 114 | 0 | constant | `FILE_FORMAT_EXAMPLE` |
| 127 | 0 | constant | `UNBIND_EXAMPLE` |
| 134 | 0 | constant | `REBIND_EXAMPLE` |
| 142 | 0 | constant | `CHORD_EXAMPLE` |
| 149 | 0 | constant | `SECTION_INTRO` |
| 162 | 0 | constant | `SECTION_FILE_FORMAT` |
| 172 | 0 | constant | `SECTION_KEYSTROKE_SYNTAX` |
| 292 | 0 | export function | `registerKeybindingsSkill` |

### `skills/bundled/loop.ts`

- Source: `restored-src/src/skills/bundled/loop.ts`
- Lines: 92
- Role: Inference: tool implementation, tool UI, or tool registry support for skills/bundled.
- Public surface: line 74 `registerLoopSkill`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `DEFAULT_INTERVAL` |
| 11 | 0 | constant | `USAGE_MESSAGE` |
| 25 | 0 | function | `buildPrompt` |
| 74 | 0 | export function | `registerLoopSkill` |
| 84 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/loremIpsum.ts`

- Source: `restored-src/src/skills/bundled/loremIpsum.ts`
- Lines: 282
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 234 `registerLoremIpsumSkill`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `ONE_TOKEN_WORDS` |
| 202 | 0 | function | `generateLoremIpsum` |
| 234 | 0 | export function | `registerLoremIpsumSkill` |
| 245 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/remember.ts`

- Source: `restored-src/src/skills/bundled/remember.ts`
- Lines: 82
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 4 `registerRememberSkill`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `registerRememberSkill` |
| 71 | 2 | object function property | `isEnabled` |
| 72 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/scheduleRemoteAgents.ts`

- Source: `restored-src/src/skills/bundled/scheduleRemoteAgents.ts`
- Lines: 447
- Role: Inference: tool implementation, tool UI, or tool registry support for skills/bundled.
- Public surface: line 324 `registerScheduleRemoteAgentsSkill`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 1 | type | `EnvironmentResource` |
| 24 | 0 | constant | `BASE58` |
| 35 | 0 | function | `taggedIdToUUID` |
| 59 | 0 | type | `ConnectorInfo` |
| 65 | 0 | function | `getConnectedClaudeAIConnectors` |
| 89 | 0 | function | `sanitizeConnectorName` |
| 97 | 0 | function | `formatConnectorsInfo` |
| 111 | 0 | constant | `BASE_QUESTION` |
| 118 | 0 | function | `formatSetupNotes` |
| 123 | 0 | async function | `getCurrentRepoHttpsUrl` |
| 135 | 0 | function | `buildPrompt` |
| 324 | 3 | export function | `registerScheduleRemoteAgentsSkill` |

### `skills/bundled/simplify.ts`

- Source: `restored-src/src/skills/bundled/simplify.ts`
- Lines: 69
- Role: Inference: tool implementation, tool UI, or tool registry support for skills/bundled.
- Public surface: line 55 `registerSimplifySkill`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `SIMPLIFY_PROMPT` |
| 55 | 0 | export function | `registerSimplifySkill` |
| 61 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/skillify.ts`

- Source: `restored-src/src/skills/bundled/skillify.ts`
- Lines: 197
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 158 `registerSkillifySkill`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | function | `extractUserMessages` |
| 22 | 0 | constant | `SKILLIFY_PROMPT` |
| 158 | 0 | export function | `registerSkillifySkill` |
| 179 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/stuck.ts`

- Source: `restored-src/src/skills/bundled/stuck.ts`
- Lines: 79
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 61 `registerStuckSkill`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `STUCK_PROMPT` |
| 61 | 0 | export function | `registerStuckSkill` |
| 71 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/updateConfig.ts`

- Source: `restored-src/src/skills/bundled/updateConfig.ts`
- Lines: 475
- Role: Inference: extension system support for skills/bundled.
- Public surface: No direct exported surface detected.
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | function | `generateSettingsSchema` |
| 15 | 0 | constant | `SETTINGS_EXAMPLES_DOCS` |

### `skills/bundled/verify.ts`

- Source: `restored-src/src/skills/bundled/verify.ts`
- Lines: 30
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 12 `registerVerifySkill`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `DESCRIPTION` |
| 12 | 0 | export function | `registerVerifySkill` |
| 22 | 2 | method/function body | `getPromptForCommand` |

### `skills/bundled/verifyContent.ts`

- Source: `restored-src/src/skills/bundled/verifyContent.ts`
- Lines: 13
- Role: Inference: extension system support for skills/bundled.
- Public surface: line 8 `SKILL_MD`; line 10 `SKILL_FILES`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `SKILL_MD` |
| 10 | 0 | export constant | `SKILL_FILES` |

### `skills/bundledSkills.ts`

- Source: `restored-src/src/skills/bundledSkills.ts`
- Lines: 220
- Role: Inference: tool implementation, tool UI, or tool registry support for skills.
- Public surface: line 15 `BundledSkillDefinition`; line 53 `registerBundledSkill`; line 106 `getBundledSkills`; line 113 `clearBundledSkills`; line 120 `getBundledSkillExtractDir`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `BundledSkillDefinition` |
| 44 | 0 | constant | `bundledSkills` |
| 53 | 0 | export function | `registerBundledSkill` |
| 106 | 0 | export function | `getBundledSkills` |
| 113 | 0 | export function | `clearBundledSkills` |
| 120 | 0 | export function | `getBundledSkillExtractDir` |
| 131 | 0 | async function | `extractBundledSkillFiles` |
| 147 | 0 | async function | `writeSkillFiles` |
| 176 | 0 | constant | `O_NOFOLLOW` |
| 178 | 0 | constant | `SAFE_WRITE_FLAGS` |
| 186 | 0 | async function | `safeWriteFile` |
| 196 | 0 | function | `resolveSkillFilePath` |

### `skills/loadSkillsDir.ts`

- Source: `restored-src/src/skills/loadSkillsDir.ts`
- Lines: 1086
- Role: Inference: extension system support for skills.
- Public surface: line 67 `LoadedFrom`; line 78 `getSkillsPath`; line 100 `estimateSkillFrontmatterTokens`; line 185 `parseSkillFrontmatterFields`; line 270 `createSkillCommand`; line 638 `getSkillDirCommands`; line 806 `clearSkillCaches`; line 814 `getCommandDirCommands`; line 815 `clearCommandCaches`; line 816 `transformSkillFiles`; line 839 `onDynamicSkillsLoaded`; line 861 `discoverSkillDirsForPaths`; plus 5 more
- Internal dependencies: `relative` (22)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 67 | 0 | export type | `LoadedFrom` |
| 78 | 0 | export function | `getSkillsPath` |
| 100 | 0 | export function | `estimateSkillFrontmatterTokens` |
| 118 | 0 | async function | `getFileIdentity` |
| 127 | 0 | type | `SkillWithPath` |
| 136 | 0 | function | `parseHooksFromFrontmatter` |
| 159 | 0 | function | `parseSkillPaths` |
| 185 | 2 | export function | `parseSkillFrontmatterFields` |
| 270 | 2 | export function | `createSkillCommand` |
| 638 | 2 | export function constant | `getSkillDirCommands` |
| 806 | 2 | export function | `clearSkillCaches` |
| 839 | 2 | export function | `onDynamicSkillsLoaded` |

### `skills/mcpSkillBuilders.ts`

- Source: `restored-src/src/skills/mcpSkillBuilders.ts`
- Lines: 44
- Role: Inference: extension system support for skills.
- Public surface: line 26 `MCPSkillBuilders`; line 33 `registerMCPSkillBuilders`; line 37 `getMCPSkillBuilders`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | export type | `MCPSkillBuilders` |
| 31 | 0 | constant | `builders` |
| 33 | 0 | export function | `registerMCPSkillBuilders` |
| 37 | 0 | export function | `getMCPSkillBuilders` |


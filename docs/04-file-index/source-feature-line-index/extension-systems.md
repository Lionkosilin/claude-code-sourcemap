# Source Feature Line Index: extension-systems

## Purpose
List feature anchors and line numbers for files in the `extension-systems` group.

## Source Facts
- Files in this group: 39.
- Files with detected feature anchors: 39.
- Detected feature anchors: 338.

## Files

### `assistant/sessionHistory.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/exported value | export constant | `HISTORY_PAGE_SIZE` |
| 9 | 0 | type/type-alias | export type | `HistoryPage` |
| 18 | 0 | type/type-alias | type | `SessionEventsResponse` |
| 25 | 0 | type/type-alias | export type | `HistoryAuthCtx` |
| 31 | 0 | declaration | export async function | `createHistoryAuthCtx` |
| 45 | 0 | declaration | async function | `fetchPage` |
| 55 | 2 | nested feature | object function property | `validateStatus` |
| 73 | 0 | declaration | export async function | `fetchLatestEvents` |
| 81 | 0 | declaration | export async function | `fetchOlderEvents` |

### `buddy/companion.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 3 | 1 | type/type-alias | type | `Companion` |
| 4 | 1 | type/type-alias | type | `CompanionBones` |
| 9 | 1 | type/type-alias | type | `Rarity` |
| 12 | 1 | type/type-alias | type | `StatName` |
| 16 | 0 | declaration | function | `mulberry32` |
| 27 | 0 | declaration | function | `hashString` |
| 39 | 0 | declaration | function | `pick` |
| 43 | 0 | declaration | function | `rollRarity` |
| 53 | 0 | constant/internal value | constant | `RARITY_FLOOR` |
| 62 | 0 | declaration | function | `rollStats` |
| 84 | 0 | constant/internal value | constant | `SALT` |
| 86 | 0 | type/type-alias | export type | `Roll` |
| 91 | 0 | declaration | function | `rollFrom` |
| 107 | 0 | declaration | export function | `roll` |
| 115 | 0 | declaration | export function | `rollWithSeed` |
| 119 | 0 | declaration | export function | `companionUserId` |
| 127 | 0 | declaration | export function | `getCompanion` |

### `buddy/CompanionSprite.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 16 | 0 | constant/internal value | constant | `TICK_MS` |
| 17 | 0 | constant/internal value | constant | `BUBBLE_SHOW` |
| 18 | 0 | constant/internal value | constant | `FADE_WINDOW` |
| 19 | 0 | constant/internal value | constant | `PET_BURST_MS` |
| 23 | 0 | constant/internal value | constant | `IDLE_SEQUENCE` |
| 26 | 0 | constant/internal value | constant | `H` |
| 27 | 0 | constant/internal value | constant | `PET_HEARTS` |
| 28 | 0 | declaration | function | `wrap` |
| 43 | 0 | declaration | function | `SpeechBubble` |
| 152 | 0 | constant/exported value | export constant | `MIN_COLS_FOR_FULL_SPRITE` |
| 153 | 0 | constant/internal value | constant | `SPRITE_BODY_WIDTH` |
| 154 | 0 | constant/internal value | constant | `NAME_ROW_PAD` |
| 155 | 0 | constant/internal value | constant | `SPRITE_PADDING_X` |
| 156 | 0 | constant/internal value | constant | `BUBBLE_WIDTH` |
| 157 | 0 | constant/internal value | constant | `NARROW_QUIP_CAP` |
| 158 | 0 | declaration | function | `spriteColWidth` |
| 167 | 0 | declaration | export function | `companionReservedColumns` |
| 176 | 0 | declaration | export function | `CompanionSprite` |
| 201 | 1 | nested feature | method/function body | `useEffect` |
| 205 | 1 | nested feature | method/function body | `useEffect` |
| 296 | 0 | declaration | export function | `CompanionFloatingBubble` |
| 359 | 0 | declaration | function | `_temp3` |
| 362 | 0 | declaration | function | `_temp2` |
| 368 | 0 | declaration | function | `_temp` |

### `buddy/prompt.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | declaration | export function | `companionIntroText` |
| 15 | 0 | declaration | export function | `getCompanionIntroAttachment` |

### `buddy/sprites.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | constant/internal value | constant | `BODIES` |
| 443 | 0 | constant/internal value | constant | `HAT_LINES` |
| 454 | 0 | declaration | export function | `renderSprite` |
| 471 | 0 | declaration | export function | `spriteFrameCount` |
| 475 | 0 | declaration | export function | `renderFace` |

### `buddy/types.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 1 | 0 | constant/exported value | export constant | `RARITIES` |
| 8 | 0 | type/type-alias | export type | `Rarity` |
| 14 | 0 | constant/internal value | constant | `c` |
| 17 | 0 | constant/exported value | export constant | `duck` |
| 18 | 0 | constant/exported value | export constant | `goose` |
| 19 | 0 | constant/exported value | export constant | `blob` |
| 20 | 0 | constant/exported value | export constant | `cat` |
| 21 | 0 | constant/exported value | export constant | `dragon` |
| 22 | 0 | constant/exported value | export constant | `octopus` |
| 23 | 0 | constant/exported value | export constant | `owl` |
| 24 | 0 | constant/exported value | export constant | `penguin` |
| 25 | 0 | constant/exported value | export constant | `turtle` |
| 26 | 0 | constant/exported value | export constant | `snail` |
| 27 | 0 | constant/exported value | export constant | `ghost` |
| 28 | 0 | constant/exported value | export constant | `axolotl` |
| 29 | 0 | constant/exported value | export constant | `capybara` |
| 39 | 0 | constant/exported value | export constant | `cactus` |
| 40 | 0 | constant/exported value | export constant | `robot` |
| 41 | 0 | constant/exported value | export constant | `rabbit` |
| 42 | 0 | constant/exported value | export constant | `mushroom` |
| 52 | 0 | constant/exported value | export constant | `chonk` |
| 54 | 0 | constant/exported value | export constant | `SPECIES` |
| 74 | 0 | type/type-alias | export type | `Species` |
| 76 | 0 | constant/exported value | export constant | `EYES` |
| 77 | 0 | type/type-alias | export type | `Eye` |
| 79 | 0 | constant/exported value | export constant | `HATS` |
| 89 | 0 | type/type-alias | export type | `Hat` |
| 91 | 0 | constant/exported value | export constant | `STAT_NAMES` |
| 98 | 0 | type/type-alias | export type | `StatName` |
| 101 | 0 | type/type-alias | export type | `CompanionBones` |
| 111 | 0 | type/type-alias | export type | `CompanionSoul` |
| 116 | 0 | type/type-alias | export type | `Companion` |
| 124 | 0 | type/type-alias | export type | `StoredCompanion` |
| 126 | 0 | constant/exported value | export constant | `RARITY_WEIGHTS` |
| 134 | 0 | constant/exported value | export constant | `RARITY_STARS` |
| 142 | 0 | constant/exported value | export constant | `RARITY_COLORS` |

### `buddy/useBuddyNotification.tsx`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 12 | 0 | declaration | export function | `isBuddyTeaserWindow` |
| 17 | 0 | declaration | export function | `isBuddyLive` |
| 22 | 0 | declaration | function | `RainbowText` |
| 40 | 0 | declaration | function | `_temp` |
| 43 | 0 | declaration | export function | `useBuddyNotification` |
| 79 | 0 | declaration | export function | `findBuddyTriggerPositions` |

### `coordinator/coordinatorMode.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 25 | 0 | declaration | function | `isScratchpadGateEnabled` |
| 29 | 0 | constant/internal value | constant | `INTERNAL_WORKER_TOOLS` |
| 36 | 0 | declaration | export function | `isCoordinatorMode` |
| 49 | 0 | declaration | export function | `matchSessionMode` |
| 80 | 0 | declaration | export function | `getCoordinatorUserContext` |
| 111 | 0 | declaration | export function | `getCoordinatorSystemPrompt` |

### `memdir/findRelevantMemories.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 1 | type/type-alias | type | `MemoryHeader` |
| 13 | 0 | type/type-alias | export type | `RelevantMemory` |
| 18 | 0 | constant/internal value | constant | `SELECT_MEMORIES_SYSTEM_PROMPT` |
| 39 | 0 | declaration | export async function | `findRelevantMemories` |
| 46 | 1 | function-valued constant | function constant | `memories` |
| 77 | 0 | declaration | async function | `selectRelevantMemories` |

### `memdir/memdir.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `teamMemPaths` |
| 15 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 34 | 0 | constant/exported value | export constant | `ENTRYPOINT_NAME` |
| 35 | 0 | constant/exported value | export constant | `MAX_ENTRYPOINT_LINES` |
| 38 | 0 | constant/exported value | export constant | `MAX_ENTRYPOINT_BYTES` |
| 39 | 0 | constant/internal value | constant | `AUTO_MEM_DISPLAY_NAME` |
| 41 | 0 | type/type-alias | export type | `EntrypointTruncation` |
| 57 | 0 | declaration | export function | `truncateEntrypointContent` |
| 106 | 0 | constant/internal value | constant | `teamMemPrompts` |
| 116 | 0 | constant/exported value | export constant | `DIR_EXISTS_GUIDANCE` |
| 118 | 0 | constant/exported value | export constant | `DIRS_EXIST_GUIDANCE` |
| 129 | 0 | declaration | export async function | `ensureMemoryDirExists` |
| 153 | 0 | declaration | function | `logMemoryDirCounts` |
| 199 | 0 | declaration | export function | `buildMemoryLines` |
| 272 | 0 | declaration | export function | `buildMemoryPrompt` |
| 327 | 0 | declaration | function | `buildAssistantDailyLogPrompt` |
| 375 | 0 | declaration | export function | `buildSearchingPastContextSection` |
| 419 | 0 | declaration | export async function | `loadMemoryPrompt` |

### `memdir/memoryAge.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | export function | `memoryAgeDays` |
| 15 | 0 | declaration | export function | `memoryAge` |
| 33 | 0 | declaration | export function | `memoryFreshnessText` |
| 49 | 0 | declaration | export function | `memoryFreshnessNote` |

### `memdir/memoryScan.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 13 | 0 | type/type-alias | export type | `MemoryHeader` |
| 21 | 0 | constant/internal value | constant | `MAX_MEMORY_FILES` |
| 22 | 0 | constant/internal value | constant | `FRONTMATTER_MAX_LINES` |
| 35 | 0 | declaration | export async function | `scanMemoryFiles` |
| 84 | 0 | declaration | export function | `formatMemoryManifest` |

### `memdir/memoryTypes.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 14 | 0 | constant/exported value | export constant | `MEMORY_TYPES` |
| 21 | 0 | type/type-alias | export type | `MemoryType` |
| 28 | 0 | declaration | export function | `parseMemoryType` |
| 37 | 0 | constant/exported value | export constant | `TYPES_SECTION_COMBINED` |
| 113 | 0 | constant/exported value | export constant | `TYPES_SECTION_INDIVIDUAL` |
| 183 | 0 | constant/exported value | export constant | `WHAT_NOT_TO_SAVE_SECTION` |
| 201 | 0 | constant/exported value | export constant | `MEMORY_DRIFT_CAVEAT` |
| 216 | 0 | constant/exported value | export constant | `WHEN_TO_ACCESS_SECTION` |
| 240 | 0 | constant/exported value | export constant | `TRUSTING_RECALL_SECTION` |
| 261 | 0 | constant/exported value | export constant | `MEMORY_FRONTMATTER_EXAMPLE` |

### `memdir/paths.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 30 | 0 | declaration | export function | `isAutoMemoryEnabled` |
| 69 | 0 | declaration | export function | `isExtractModeActive` |
| 85 | 0 | declaration | export function | `getMemoryBaseDir` |
| 92 | 0 | constant/internal value | constant | `AUTO_MEM_DIRNAME` |
| 93 | 0 | constant/internal value | constant | `AUTO_MEM_ENTRYPOINT_NAME` |
| 109 | 0 | declaration | function | `validateMemoryPath` |
| 161 | 0 | declaration | function | `getAutoMemPathOverride` |
| 179 | 0 | declaration | function | `getAutoMemPathSetting` |
| 194 | 0 | declaration | export function | `hasAutoMemPathOverride` |
| 203 | 0 | declaration | function | `getAutoMemBase` |
| 223 | 0 | function-valued constant | export function constant | `getAutoMemPath` |
| 246 | 0 | declaration | export function | `getAutoMemDailyLogPath` |
| 248 | 1 | function-valued constant | function constant | `mm` |
| 257 | 0 | declaration | export function | `getAutoMemEntrypoint` |
| 274 | 0 | declaration | export function | `isAutoMemPath` |

### `memdir/teamMemPaths.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | type/class | export class | `PathTraversalError` |
| 11 | 1 | nested feature | method/function body | `constructor` |
| 22 | 0 | declaration | function | `sanitizePathKey` |
| 73 | 0 | declaration | export function | `isTeamMemoryEnabled` |
| 84 | 0 | declaration | export function | `getTeamMemPath` |
| 92 | 0 | declaration | export function | `getTeamMemEntrypoint` |
| 109 | 0 | declaration | async function | `realpathDeepestExisting` |
| 183 | 0 | declaration | async function | `isRealPathWithinTeamDir` |
| 214 | 0 | declaration | export function | `isTeamMemPath` |
| 228 | 0 | declaration | export async function | `validateTeamMemWritePath` |
| 265 | 0 | declaration | export async function | `validateTeamMemKey` |
| 290 | 0 | declaration | export function | `isTeamMemFile` |

### `memdir/teamMemPrompts.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 22 | 0 | declaration | export function | `buildCombinedMemoryPrompt` |

### `outputStyles/loadOutputStylesDir.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | function-valued constant | export function constant | `getOutputStyleDirStyles` |
| 41 | 4 | function-valued constant | function constant | `name` |
| 94 | 0 | declaration | export function | `clearOutputStyleCaches` |

### `plugins/builtinPlugins.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 21 | 0 | constant/internal value | constant | `BUILTIN_PLUGINS` |
| 23 | 0 | constant/exported value | export constant | `BUILTIN_MARKETPLACE_NAME` |
| 28 | 0 | declaration | export function | `registerBuiltinPlugin` |
| 37 | 0 | declaration | export function | `isBuiltinPluginId` |
| 46 | 0 | declaration | export function | `getBuiltinPluginDefinition` |
| 57 | 0 | declaration | export function | `getBuiltinPlugins` |
| 108 | 0 | declaration | export function | `getBuiltinPluginSkillCommands` |
| 126 | 0 | declaration | export function | `clearBuiltinPlugins` |
| 132 | 0 | declaration | function | `skillDefinitionToCommand` |

### `plugins/bundled/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | declaration | export function | `initBuiltinPlugins` |

### `skills/bundled/batch.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `MIN_AGENTS` |
| 10 | 0 | constant/internal value | constant | `MAX_AGENTS` |
| 12 | 0 | constant/internal value | constant | `WORKER_INSTRUCTIONS` |
| 19 | 0 | declaration | function | `buildPrompt` |
| 91 | 0 | constant/internal value | constant | `NOT_A_GIT_REPO_MESSAGE` |
| 93 | 0 | constant/internal value | constant | `MISSING_INSTRUCTION_MESSAGE` |
| 100 | 0 | declaration | export function | `registerBatchSkill` |
| 110 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/claudeApi.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | type/type-alias | type | `SkillContent` |
| 9 | 0 | type/type-alias | type | `DetectedLanguage` |
| 19 | 0 | constant/internal value | constant | `LANGUAGE_INDICATORS` |
| 30 | 0 | declaration | async function | `detectLanguage` |
| 55 | 0 | declaration | function | `getFilesForLanguage` |
| 64 | 0 | declaration | function | `processContent` |
| 81 | 0 | declaration | function | `buildInlineReference` |
| 96 | 0 | constant/internal value | constant | `INLINE_READING_GUIDE` |
| 132 | 0 | declaration | function | `buildPrompt` |
| 180 | 0 | declaration | export function | `registerClaudeApiSkill` |
| 189 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/claudeApiContent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 36 | 0 | constant/exported value | export constant | `SKILL_MODEL_VARS` |
| 47 | 0 | constant/exported value | export constant | `SKILL_PROMPT` |
| 49 | 0 | constant/exported value | export constant | `SKILL_FILES` |

### `skills/bundled/claudeInChrome.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `CLAUDE_IN_CHROME_MCP_TOOLS` |
| 10 | 0 | constant/internal value | constant | `SKILL_ACTIVATION_MESSAGE` |
| 16 | 0 | declaration | export function | `registerClaudeInChromeSkill` |
| 25 | 2 | nested feature | object function property | `isEnabled` |
| 26 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/debug.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `DEFAULT_DEBUG_LINES_READ` |
| 10 | 0 | constant/internal value | constant | `TAIL_READ_BYTES` |
| 12 | 0 | declaration | export function | `registerDebugSkill` |
| 25 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/index.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 24 | 0 | declaration | export function | `initBundledSkills` |

### `skills/bundled/keybindings.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 20 | 0 | declaration | function | `generateContextsTable` |
| 33 | 0 | declaration | function | `generateActionsTable` |
| 61 | 0 | declaration | function | `inferContextFromAction` |
| 89 | 0 | declaration | function | `generateReservedShortcuts` |
| 114 | 0 | constant/internal value | constant | `FILE_FORMAT_EXAMPLE` |
| 127 | 0 | constant/internal value | constant | `UNBIND_EXAMPLE` |
| 134 | 0 | constant/internal value | constant | `REBIND_EXAMPLE` |
| 142 | 0 | constant/internal value | constant | `CHORD_EXAMPLE` |
| 149 | 0 | constant/internal value | constant | `SECTION_INTRO` |
| 162 | 0 | constant/internal value | constant | `SECTION_FILE_FORMAT` |
| 172 | 0 | constant/internal value | constant | `SECTION_KEYSTROKE_SYNTAX` |
| 188 | 0 | constant/internal value | constant | `SECTION_UNBINDING` |
| 198 | 0 | constant/internal value | constant | `SECTION_INTERACTION` |
| 206 | 0 | constant/internal value | constant | `SECTION_COMMON_PATTERNS` |
| 221 | 0 | constant/internal value | constant | `SECTION_BEHAVIORAL_RULES` |
| 231 | 0 | constant/internal value | constant | `SECTION_DOCTOR` |
| 292 | 0 | declaration | export function | `registerKeybindingsSkill` |
| 300 | 2 | nested feature | method/function body | `getPromptForCommand` |
| 332 | 0 | declaration | function | `markdownTable` |

### `skills/bundled/loop.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 9 | 0 | constant/internal value | constant | `DEFAULT_INTERVAL` |
| 11 | 0 | constant/internal value | constant | `USAGE_MESSAGE` |
| 25 | 0 | declaration | function | `buildPrompt` |
| 74 | 0 | declaration | export function | `registerLoopSkill` |
| 84 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/loremIpsum.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 5 | 0 | constant/internal value | constant | `ONE_TOKEN_WORDS` |
| 202 | 0 | declaration | function | `generateLoremIpsum` |
| 234 | 0 | declaration | export function | `registerLoremIpsumSkill` |
| 245 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/remember.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | declaration | export function | `registerRememberSkill` |
| 71 | 2 | nested feature | object function property | `isEnabled` |
| 72 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/scheduleRemoteAgents.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 18 | 1 | type/type-alias | type | `EnvironmentResource` |
| 24 | 0 | constant/internal value | constant | `BASE58` |
| 35 | 0 | declaration | function | `taggedIdToUUID` |
| 59 | 0 | type/type-alias | type | `ConnectorInfo` |
| 65 | 0 | declaration | function | `getConnectedClaudeAIConnectors` |
| 89 | 0 | declaration | function | `sanitizeConnectorName` |
| 97 | 0 | declaration | function | `formatConnectorsInfo` |
| 111 | 0 | constant/internal value | constant | `BASE_QUESTION` |
| 118 | 0 | declaration | function | `formatSetupNotes` |
| 123 | 0 | declaration | async function | `getCurrentRepoHttpsUrl` |
| 135 | 0 | declaration | function | `buildPrompt` |
| 324 | 3 | declaration | export function | `registerScheduleRemoteAgentsSkill` |
| 332 | 5 | nested feature | object function property | `isEnabled` |
| 336 | 5 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/simplify.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 4 | 0 | constant/internal value | constant | `SIMPLIFY_PROMPT` |
| 55 | 0 | declaration | export function | `registerSimplifySkill` |
| 61 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/skillify.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | declaration | function | `extractUserMessages` |
| 22 | 0 | constant/internal value | constant | `SKILLIFY_PROMPT` |
| 158 | 0 | declaration | export function | `registerSkillifySkill` |
| 179 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/stuck.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 6 | 0 | constant/internal value | constant | `STUCK_PROMPT` |
| 61 | 0 | declaration | export function | `registerStuckSkill` |
| 71 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/updateConfig.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 10 | 0 | declaration | function | `generateSettingsSchema` |
| 15 | 0 | constant/internal value | constant | `SETTINGS_EXAMPLES_DOCS` |

### `skills/bundled/verify.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 7 | 0 | constant/internal value | constant | `DESCRIPTION` |
| 12 | 0 | declaration | export function | `registerVerifySkill` |
| 22 | 2 | nested feature | method/function body | `getPromptForCommand` |

### `skills/bundled/verifyContent.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 8 | 0 | constant/exported value | export constant | `SKILL_MD` |
| 10 | 0 | constant/exported value | export constant | `SKILL_FILES` |

### `skills/bundledSkills.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 15 | 0 | type/type-alias | export type | `BundledSkillDefinition` |
| 44 | 0 | constant/internal value | constant | `bundledSkills` |
| 53 | 0 | declaration | export function | `registerBundledSkill` |
| 106 | 0 | declaration | export function | `getBundledSkills` |
| 113 | 0 | declaration | export function | `clearBundledSkills` |
| 120 | 0 | declaration | export function | `getBundledSkillExtractDir` |
| 131 | 0 | declaration | async function | `extractBundledSkillFiles` |
| 147 | 0 | declaration | async function | `writeSkillFiles` |
| 176 | 0 | constant/internal value | constant | `O_NOFOLLOW` |
| 178 | 0 | constant/internal value | constant | `SAFE_WRITE_FLAGS` |
| 186 | 0 | declaration | async function | `safeWriteFile` |
| 196 | 0 | declaration | function | `resolveSkillFilePath` |
| 208 | 0 | declaration | function | `prependBaseDir` |

### `skills/loadSkillsDir.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 17 | 1 | type/type-alias | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 1 | type/type-alias | type | `EffortValue` |
| 40 | 1 | type/type-alias | type | `FrontmatterData` |
| 41 | 1 | type/type-alias | type | `FrontmatterShell` |
| 54 | 1 | type/type-alias | type | `MarkdownFile` |
| 67 | 0 | type/type-alias | export type | `LoadedFrom` |
| 78 | 0 | declaration | export function | `getSkillsPath` |
| 100 | 0 | declaration | export function | `estimateSkillFrontmatterTokens` |
| 118 | 0 | declaration | async function | `getFileIdentity` |
| 127 | 0 | type/type-alias | type | `SkillWithPath` |
| 136 | 0 | declaration | function | `parseHooksFromFrontmatter` |
| 159 | 0 | declaration | function | `parseSkillPaths` |
| 185 | 2 | declaration | export function | `parseSkillFrontmatterFields` |
| 270 | 2 | declaration | export function | `createSkillCommand` |
| 337 | 4 | nested feature | method/function body | `userFacingName` |
| 344 | 4 | nested feature | method/function body | `getPromptForCommand` |
| 379 | 7 | nested feature | method/function body | `getAppState` |
| 407 | 2 | declaration | async function | `loadSkillsFromSkillsDir` |
| 484 | 2 | declaration | function | `isSkillFile` |
| 493 | 2 | declaration | function | `transformSkillFiles` |
| 523 | 2 | declaration | function | `buildNamespace` |
| 536 | 2 | declaration | function | `getSkillCommandName` |
| 545 | 2 | declaration | function | `getRegularCommandName` |
| 554 | 2 | declaration | function | `getCommandName` |
| 566 | 2 | declaration | async function | `loadSkillsFromCommandsDir` |
| 638 | 2 | function-valued constant | export function constant | `getSkillDirCommands` |
| 806 | 2 | declaration | export function | `clearSkillCaches` |
| 814 | 2 | re-export | re-export | `getCommandDirCommands` |
| 815 | 2 | re-export | re-export | `clearCommandCaches` |
| 816 | 2 | re-export | re-export | `transformSkillFiles` |
| 839 | 2 | declaration | export function | `onDynamicSkillsLoaded` |
| 861 | 2 | declaration | export async function | `discoverSkillDirsForPaths` |
| 923 | 2 | declaration | export async function | `addSkillDirectories` |
| 981 | 2 | declaration | export function | `getDynamicSkills` |
| 997 | 2 | declaration | export function | `activateConditionalSkillsForPaths` |
| 1063 | 2 | declaration | export function | `getConditionalSkillCount` |
| 1070 | 2 | declaration | export function | `clearDynamicSkills` |

### `skills/mcpSkillBuilders.ts`

| Line | Depth | Category | Kind | Name |
| ---: | ---: | --- | --- | --- |
| 26 | 0 | type/type-alias | export type | `MCPSkillBuilders` |
| 31 | 0 | constant/internal value | constant | `builders` |
| 33 | 0 | declaration | export function | `registerMCPSkillBuilders` |
| 37 | 0 | declaration | export function | `getMCPSkillBuilders` |


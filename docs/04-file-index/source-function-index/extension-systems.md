# Source Function Index: extension-systems

## Purpose
List top-level declarations and line numbers for files in the `extension-systems` group.

## Source Facts
- Files in this group: 39.
- Files with detected declarations: 39.
- Detected declarations: 213.

## Files

### `assistant/sessionHistory.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export constant | `HISTORY_PAGE_SIZE` |
| 9 | export type | `HistoryPage` |
| 18 | type | `SessionEventsResponse` |
| 25 | export type | `HistoryAuthCtx` |
| 31 | export async function | `createHistoryAuthCtx` |
| 45 | async function | `fetchPage` |
| 73 | export async function | `fetchLatestEvents` |
| 81 | export async function | `fetchOlderEvents` |

### `buddy/companion.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | function | `mulberry32` |
| 27 | function | `hashString` |
| 39 | function | `pick` |
| 43 | function | `rollRarity` |
| 62 | function | `rollStats` |
| 86 | export type | `Roll` |
| 91 | function | `rollFrom` |
| 107 | export function | `roll` |
| 115 | export function | `rollWithSeed` |
| 119 | export function | `companionUserId` |
| 127 | export function | `getCompanion` |

### `buddy/CompanionSprite.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 28 | function | `wrap` |
| 43 | function | `SpeechBubble` |
| 152 | export constant | `MIN_COLS_FOR_FULL_SPRITE` |
| 158 | function | `spriteColWidth` |
| 167 | export function | `companionReservedColumns` |
| 176 | export function | `CompanionSprite` |
| 296 | export function | `CompanionFloatingBubble` |
| 359 | function | `_temp3` |
| 362 | function | `_temp2` |
| 368 | function | `_temp` |

### `buddy/prompt.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | export function | `companionIntroText` |
| 15 | export function | `getCompanionIntroAttachment` |

### `buddy/sprites.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 454 | export function | `renderSprite` |
| 471 | export function | `spriteFrameCount` |
| 475 | export function | `renderFace` |

### `buddy/types.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 1 | export constant | `RARITIES` |
| 8 | export type | `Rarity` |
| 17 | export constant | `duck` |
| 18 | export constant | `goose` |
| 19 | export constant | `blob` |
| 20 | export constant | `cat` |
| 21 | export constant | `dragon` |
| 22 | export constant | `octopus` |
| 23 | export constant | `owl` |
| 24 | export constant | `penguin` |
| 25 | export constant | `turtle` |
| 26 | export constant | `snail` |
| 27 | export constant | `ghost` |
| 28 | export constant | `axolotl` |
| 29 | export constant | `capybara` |
| 39 | export constant | `cactus` |
| 40 | export constant | `robot` |
| 41 | export constant | `rabbit` |
| 42 | export constant | `mushroom` |
| 52 | export constant | `chonk` |
| 54 | export constant | `SPECIES` |
| 74 | export type | `Species` |
| 76 | export constant | `EYES` |
| 77 | export type | `Eye` |
| 79 | export constant | `HATS` |
| 89 | export type | `Hat` |
| 91 | export constant | `STAT_NAMES` |
| 98 | export type | `StatName` |
| 101 | export type | `CompanionBones` |
| 111 | export type | `CompanionSoul` |
| 116 | export type | `Companion` |
| 124 | export type | `StoredCompanion` |
| 126 | export constant | `RARITY_WEIGHTS` |
| 134 | export constant | `RARITY_STARS` |
| 142 | export constant | `RARITY_COLORS` |

### `buddy/useBuddyNotification.tsx`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `isBuddyTeaserWindow` |
| 17 | export function | `isBuddyLive` |
| 22 | function | `RainbowText` |
| 40 | function | `_temp` |
| 43 | export function | `useBuddyNotification` |
| 79 | export function | `findBuddyTriggerPositions` |

### `coordinator/coordinatorMode.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | function | `isScratchpadGateEnabled` |
| 36 | export function | `isCoordinatorMode` |
| 49 | export function | `matchSessionMode` |
| 80 | export function | `getCoordinatorUserContext` |
| 111 | export function | `getCoordinatorSystemPrompt` |

### `memdir/findRelevantMemories.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `RelevantMemory` |
| 39 | export async function | `findRelevantMemories` |
| 77 | async function | `selectRelevantMemories` |

### `memdir/memdir.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 34 | export constant | `ENTRYPOINT_NAME` |
| 35 | export constant | `MAX_ENTRYPOINT_LINES` |
| 38 | export constant | `MAX_ENTRYPOINT_BYTES` |
| 41 | export type | `EntrypointTruncation` |
| 57 | export function | `truncateEntrypointContent` |
| 116 | export constant | `DIR_EXISTS_GUIDANCE` |
| 118 | export constant | `DIRS_EXIST_GUIDANCE` |
| 129 | export async function | `ensureMemoryDirExists` |
| 153 | function | `logMemoryDirCounts` |
| 199 | export function | `buildMemoryLines` |
| 272 | export function | `buildMemoryPrompt` |
| 327 | function | `buildAssistantDailyLogPrompt` |
| 375 | export function | `buildSearchingPastContextSection` |
| 419 | export async function | `loadMemoryPrompt` |

### `memdir/memoryAge.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | export function | `memoryAgeDays` |
| 15 | export function | `memoryAge` |
| 33 | export function | `memoryFreshnessText` |
| 49 | export function | `memoryFreshnessNote` |

### `memdir/memoryScan.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 13 | export type | `MemoryHeader` |
| 35 | export async function | `scanMemoryFiles` |
| 84 | export function | `formatMemoryManifest` |

### `memdir/memoryTypes.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 14 | export constant | `MEMORY_TYPES` |
| 21 | export type | `MemoryType` |
| 28 | export function | `parseMemoryType` |
| 37 | export constant | `TYPES_SECTION_COMBINED` |
| 113 | export constant | `TYPES_SECTION_INDIVIDUAL` |
| 183 | export constant | `WHAT_NOT_TO_SAVE_SECTION` |
| 201 | export constant | `MEMORY_DRIFT_CAVEAT` |
| 216 | export constant | `WHEN_TO_ACCESS_SECTION` |
| 240 | export constant | `TRUSTING_RECALL_SECTION` |
| 261 | export constant | `MEMORY_FRONTMATTER_EXAMPLE` |

### `memdir/paths.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 30 | export function | `isAutoMemoryEnabled` |
| 69 | export function | `isExtractModeActive` |
| 85 | export function | `getMemoryBaseDir` |
| 109 | function | `validateMemoryPath` |
| 161 | function | `getAutoMemPathOverride` |
| 179 | function | `getAutoMemPathSetting` |
| 194 | export function | `hasAutoMemPathOverride` |
| 203 | function | `getAutoMemBase` |
| 223 | export function constant | `getAutoMemPath` |
| 246 | export function | `getAutoMemDailyLogPath` |
| 257 | export function | `getAutoMemEntrypoint` |
| 274 | export function | `isAutoMemPath` |

### `memdir/teamMemPaths.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | export class | `PathTraversalError` |
| 22 | function | `sanitizePathKey` |
| 73 | export function | `isTeamMemoryEnabled` |
| 84 | export function | `getTeamMemPath` |
| 92 | export function | `getTeamMemEntrypoint` |
| 109 | async function | `realpathDeepestExisting` |
| 183 | async function | `isRealPathWithinTeamDir` |
| 214 | export function | `isTeamMemPath` |
| 228 | export async function | `validateTeamMemWritePath` |
| 265 | export async function | `validateTeamMemKey` |
| 290 | export function | `isTeamMemFile` |

### `memdir/teamMemPrompts.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 22 | export function | `buildCombinedMemoryPrompt` |

### `outputStyles/loadOutputStylesDir.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export function constant | `getOutputStyleDirStyles` |
| 94 | export function | `clearOutputStyleCaches` |

### `plugins/builtinPlugins.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 23 | export constant | `BUILTIN_MARKETPLACE_NAME` |
| 28 | export function | `registerBuiltinPlugin` |
| 37 | export function | `isBuiltinPluginId` |
| 46 | export function | `getBuiltinPluginDefinition` |
| 57 | export function | `getBuiltinPlugins` |
| 108 | export function | `getBuiltinPluginSkillCommands` |
| 126 | export function | `clearBuiltinPlugins` |
| 132 | function | `skillDefinitionToCommand` |

### `plugins/bundled/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | export function | `initBuiltinPlugins` |

### `skills/bundled/batch.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 19 | function | `buildPrompt` |
| 100 | export function | `registerBatchSkill` |

### `skills/bundled/claudeApi.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 7 | type | `SkillContent` |
| 9 | type | `DetectedLanguage` |
| 30 | async function | `detectLanguage` |
| 55 | function | `getFilesForLanguage` |
| 64 | function | `processContent` |
| 81 | function | `buildInlineReference` |
| 132 | function | `buildPrompt` |
| 180 | export function | `registerClaudeApiSkill` |

### `skills/bundled/claudeApiContent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 36 | export constant | `SKILL_MODEL_VARS` |
| 47 | export constant | `SKILL_PROMPT` |
| 49 | export constant | `SKILL_FILES` |

### `skills/bundled/claudeInChrome.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 16 | export function | `registerClaudeInChromeSkill` |

### `skills/bundled/debug.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `registerDebugSkill` |

### `skills/bundled/index.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 24 | export function | `initBundledSkills` |

### `skills/bundled/keybindings.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 20 | function | `generateContextsTable` |
| 33 | function | `generateActionsTable` |
| 61 | function | `inferContextFromAction` |
| 89 | function | `generateReservedShortcuts` |
| 292 | export function | `registerKeybindingsSkill` |
| 332 | function | `markdownTable` |

### `skills/bundled/loop.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 25 | function | `buildPrompt` |
| 74 | export function | `registerLoopSkill` |

### `skills/bundled/loremIpsum.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 202 | function | `generateLoremIpsum` |
| 234 | export function | `registerLoremIpsumSkill` |

### `skills/bundled/remember.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 4 | export function | `registerRememberSkill` |

### `skills/bundled/scheduleRemoteAgents.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 35 | function | `taggedIdToUUID` |
| 59 | type | `ConnectorInfo` |
| 65 | function | `getConnectedClaudeAIConnectors` |
| 89 | function | `sanitizeConnectorName` |
| 97 | function | `formatConnectorsInfo` |
| 118 | function | `formatSetupNotes` |
| 123 | async function | `getCurrentRepoHttpsUrl` |
| 135 | function | `buildPrompt` |
| 324 | export function | `registerScheduleRemoteAgentsSkill` |

### `skills/bundled/simplify.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 55 | export function | `registerSimplifySkill` |

### `skills/bundled/skillify.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 6 | function | `extractUserMessages` |
| 158 | export function | `registerSkillifySkill` |

### `skills/bundled/stuck.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 61 | export function | `registerStuckSkill` |

### `skills/bundled/updateConfig.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 10 | function | `generateSettingsSchema` |

### `skills/bundled/verify.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 12 | export function | `registerVerifySkill` |

### `skills/bundled/verifyContent.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 8 | export constant | `SKILL_MD` |
| 10 | export constant | `SKILL_FILES` |

### `skills/bundledSkills.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 15 | export type | `BundledSkillDefinition` |
| 53 | export function | `registerBundledSkill` |
| 106 | export function | `getBundledSkills` |
| 113 | export function | `clearBundledSkills` |
| 120 | export function | `getBundledSkillExtractDir` |
| 131 | async function | `extractBundledSkillFiles` |
| 147 | async function | `writeSkillFiles` |
| 186 | async function | `safeWriteFile` |
| 196 | function | `resolveSkillFilePath` |
| 208 | function | `prependBaseDir` |

### `skills/loadSkillsDir.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 67 | export type | `LoadedFrom` |
| 78 | export function | `getSkillsPath` |
| 100 | export function | `estimateSkillFrontmatterTokens` |
| 118 | async function | `getFileIdentity` |
| 127 | type | `SkillWithPath` |
| 136 | function | `parseHooksFromFrontmatter` |
| 159 | function | `parseSkillPaths` |

### `skills/mcpSkillBuilders.ts`

| Line | Kind | Name |
| ---: | --- | --- |
| 26 | export type | `MCPSkillBuilders` |
| 33 | export function | `registerMCPSkillBuilders` |
| 37 | export function | `getMCPSkillBuilders` |


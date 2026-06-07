# Source File Inventory: commands

## Purpose
List file roles, important anchors, and dependency groups for files in the `commands` group.

## Source Facts
- Files in this group: 195.
- Files with detected feature anchors: 195.
- Files with detected public surface: 194.
- Source lines in this group: 27131.

## Files

### `commands/add-dir/add-dir.tsx`

- Source: `restored-src/src/commands/add-dir/add-dir.tsx`
- Lines: 125
- Role: Inference: Ink/React UI surface for commands/add-dir.
- Public surface: line 65 `call`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | function | `AddDirError` |
| 65 | 0 | export async function | `call` |
| 66 | 1 | function constant | `directoryPath` |
| 70 | 1 | async function constant | `handleAddDirectory` |

### `commands/add-dir/index.ts`

- Source: `restored-src/src/commands/add-dir/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/add-dir.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `addDir` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/add-dir/validation.ts`

- Source: `restored-src/src/commands/add-dir/validation.ts`
- Lines: 110
- Role: Inference: slash command implementation or command registry support for commands/add-dir.
- Public surface: line 12 `AddDirectoryResult`; line 31 `validateDirectoryForWorkspace`; line 95 `addDirHelpMessage`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `AddDirectoryResult` |
| 31 | 0 | export async function | `validateDirectoryForWorkspace` |
| 95 | 0 | export function | `addDirHelpMessage` |

### `commands/advisor.ts`

- Source: `restored-src/src/commands/advisor.ts`
- Lines: 109
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 109 `default`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | async function constant | `call` |
| 96 | 0 | constant | `advisor` |
| 101 | 1 | object function property | `isEnabled` |
| 102 | 1 | get accessor | `isHidden` |
| 106 | 1 | object function property | `load` |
| 109 | 0 | export default | `default` |

### `commands/agents/agents.tsx`

- Source: `restored-src/src/commands/agents/agents.tsx`
- Lines: 11
- Role: Inference: Ink/React UI surface for commands/agents.
- Public surface: line 6 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export async function | `call` |

### `commands/agents/index.ts`

- Source: `restored-src/src/commands/agents/index.ts`
- Lines: 10
- Role: Inference: slash command implementation or command registry support for commands/agents.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `agents` |
| 7 | 1 | object function property | `load` |
| 10 | 0 | export default | `default` |

### `commands/branch/branch.ts`

- Source: `restored-src/src/commands/branch/branch.ts`
- Lines: 296
- Role: Inference: slash command implementation or command registry support for commands/branch.
- Public surface: line 38 `deriveFirstPrompt`; line 222 `call`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | type | `TranscriptEntry` |
| 38 | 0 | export function | `deriveFirstPrompt` |
| 61 | 0 | async function | `createFork` |
| 179 | 0 | async function | `getUniqueForkName` |
| 222 | 0 | export async function | `call` |

### `commands/branch/index.ts`

- Source: `restored-src/src/commands/branch/index.ts`
- Lines: 14
- Role: Inference: slash command implementation or command registry support for commands/branch.
- Public surface: line 14 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `branch` |
| 11 | 1 | object function property | `load` |
| 14 | 0 | export default | `default` |

### `commands/bridge-kick.ts`

- Source: `restored-src/src/commands/bridge-kick.ts`
- Lines: 200
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 200 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 40 | 0 | constant | `USAGE` |
| 51 | 0 | async function constant | `call` |
| 191 | 0 | constant | `bridgeKick` |
| 195 | 1 | object function property | `isEnabled` |
| 197 | 1 | object function property | `load` |
| 200 | 0 | export default | `default` |

### `commands/bridge/bridge.tsx`

- Source: `restored-src/src/commands/bridge/bridge.tsx`
- Lines: 508
- Role: Inference: Ink/React UI surface for commands/bridge.
- Public surface: line 505 `call`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | type | `Props` |
| 38 | 0 | function | `BridgeToggle` |
| 146 | 0 | function | `_temp3` |
| 149 | 0 | function | `_temp2` |
| 152 | 0 | function | `_temp` |
| 155 | 0 | function | `BridgeDisconnectDialog` |
| 432 | 0 | function | `_temp10` |
| 435 | 0 | function | `_temp1` |
| 438 | 0 | function | `_temp0` |
| 441 | 0 | function | `_temp9` |
| 444 | 0 | function | `_temp8` |
| 505 | 0 | export async function | `call` |

### `commands/bridge/index.ts`

- Source: `restored-src/src/commands/bridge/index.ts`
- Lines: 26
- Role: Inference: slash command implementation or command registry support for commands/bridge.
- Public surface: line 26 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | function | `isEnabled` |
| 12 | 0 | constant | `bridge` |
| 19 | 1 | get accessor | `isHidden` |
| 23 | 1 | object function property | `load` |
| 26 | 0 | export default | `default` |

### `commands/brief.ts`

- Source: `restored-src/src/commands/brief.ts`
- Lines: 130
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 130 `default`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 22 | 0 | constant | `briefConfigSchema` |
| 27 | 0 | type | `BriefConfig` |
| 29 | 0 | constant | `DEFAULT_BRIEF_CONFIG` |
| 38 | 0 | function | `getBriefConfig` |
| 47 | 0 | constant | `brief` |
| 51 | 1 | object function property | `isEnabled` |
| 58 | 1 | object function property | `load` |
| 130 | 0 | export default | `default` |

### `commands/btw/btw.tsx`

- Source: `restored-src/src/commands/btw/btw.tsx`
- Lines: 242
- Role: Inference: Ink/React UI surface for commands/btw.
- Public surface: line 229 `call`
- Internal dependencies: `relative` (21)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | type | `BtwComponentProps` |
| 33 | 0 | constant | `CHROME_ROWS` |
| 34 | 0 | constant | `OUTER_CHROME_ROWS` |
| 35 | 0 | constant | `SCROLL_LINES` |
| 36 | 0 | function | `BtwSideQuestion` |
| 88 | 3 | async function constant | `fetchResponse` |
| 198 | 0 | function | `_temp` |
| 201 | 0 | function | `stripInProgressAssistantMessage` |
| 208 | 0 | async function | `buildCacheSafeParams` |
| 229 | 0 | export async function | `call` |

### `commands/btw/index.ts`

- Source: `restored-src/src/commands/btw/index.ts`
- Lines: 13
- Role: Inference: slash command implementation or command registry support for commands/btw.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `btw` |
| 10 | 1 | object function property | `load` |
| 13 | 0 | export default | `default` |

### `commands/chrome/chrome.tsx`

- Source: `restored-src/src/commands/chrome/chrome.tsx`
- Lines: 284
- Role: Inference: Ink/React UI surface for commands/chrome.
- Public surface: line 278 `call`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `CHROME_EXTENSION_URL` |
| 15 | 0 | constant | `CHROME_PERMISSIONS_URL` |
| 16 | 0 | constant | `CHROME_RECONNECT_URL` |
| 17 | 0 | type | `MenuAction` |
| 18 | 0 | type | `Props` |
| 25 | 0 | function | `ClaudeInChromeMenu` |
| 263 | 0 | function | `_temp5` |
| 266 | 0 | function | `_temp4` |
| 269 | 0 | function | `_temp3` |
| 272 | 0 | function | `_temp2` |
| 275 | 0 | function | `_temp` |
| 278 | 0 | export async function constant | `call` |

### `commands/chrome/index.ts`

- Source: `restored-src/src/commands/chrome/index.ts`
- Lines: 13
- Role: Inference: slash command implementation or command registry support for commands/chrome.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `command` |
| 8 | 1 | object function property | `isEnabled` |
| 10 | 1 | object function property | `load` |
| 13 | 0 | export default | `default` |

### `commands/clear/caches.ts`

- Source: `restored-src/src/commands/clear/caches.ts`
- Lines: 144
- Role: Inference: slash command implementation or command registry support for commands/clear.
- Public surface: line 47 `clearSessionCaches`
- Internal dependencies: `relative` (26)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 47 | 0 | export function | `clearSessionCaches` |

### `commands/clear/clear.ts`

- Source: `restored-src/src/commands/clear/clear.ts`
- Lines: 7
- Role: Inference: slash command implementation or command registry support for commands/clear.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function constant | `call` |

### `commands/clear/conversation.ts`

- Source: `restored-src/src/commands/clear/conversation.ts`
- Lines: 251
- Role: Inference: slash command implementation or command registry support for commands/clear.
- Public surface: line 49 `clearConversation`
- Internal dependencies: `relative` (21)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 21 | 1 | type | `LocalAgentTaskState` |
| 49 | 0 | export async function | `clearConversation` |
| 58 | 1 | object function property | `setMessages` |
| 95 | 1 | function constant | `shouldKillTask` |

### `commands/clear/index.ts`

- Source: `restored-src/src/commands/clear/index.ts`
- Lines: 19
- Role: Inference: slash command implementation or command registry support for commands/clear.
- Public surface: line 19 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `clear` |
| 16 | 1 | object function property | `load` |
| 19 | 0 | export default | `default` |

### `commands/color/color.ts`

- Source: `restored-src/src/commands/color/color.ts`
- Lines: 93
- Role: Inference: slash command implementation or command registry support for commands/color.
- Public surface: line 20 `call`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `AgentColorName` |
| 18 | 0 | constant | `RESET_ALIASES` |
| 20 | 0 | export async function | `call` |

### `commands/color/index.ts`

- Source: `restored-src/src/commands/color/index.ts`
- Lines: 16
- Role: Inference: slash command implementation or command registry support for commands/color.
- Public surface: line 16 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `color` |
| 13 | 1 | object function property | `load` |
| 16 | 0 | export default | `default` |

### `commands/commit-push-pr.ts`

- Source: `restored-src/src/commands/commit-push-pr.ts`
- Lines: 158
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 158 `default`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `ALLOWED_TOOLS` |
| 26 | 0 | function | `getPromptContent` |
| 108 | 0 | constant | `command` |
| 113 | 1 | get accessor | `contentLength` |
| 119 | 1 | method/function body | `getPromptForCommand` |
| 137 | 3 | method/function body | `getAppState` |
| 158 | 0 | export default | `default` |

### `commands/commit.ts`

- Source: `restored-src/src/commands/commit.ts`
- Lines: 92
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 92 `default`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `ALLOWED_TOOLS` |
| 12 | 0 | function | `getPromptContent` |
| 57 | 0 | constant | `command` |
| 65 | 1 | method/function body | `getPromptForCommand` |
| 71 | 3 | method/function body | `getAppState` |
| 92 | 0 | export default | `default` |

### `commands/compact/compact.ts`

- Source: `restored-src/src/commands/compact/compact.ts`
- Lines: 287
- Role: Inference: React component or UI helper for commands/compact.
- Public surface: line 40 `call`
- Internal dependencies: `relative` (20), `bootstrap` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `CompactionResult` |
| 31 | 1 | type | `SystemPrompt` |
| 35 | 0 | constant | `reactiveCompact` |
| 40 | 0 | export async function constant | `call` |
| 139 | 0 | async function | `compactViaReactive` |
| 230 | 0 | function | `buildDisplayText` |
| 250 | 0 | async function | `getCacheSharingParams` |

### `commands/compact/index.ts`

- Source: `restored-src/src/commands/compact/index.ts`
- Lines: 15
- Role: Inference: slash command implementation or command registry support for commands/compact.
- Public surface: line 15 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `compact` |
| 9 | 1 | object function property | `isEnabled` |
| 12 | 1 | object function property | `load` |
| 15 | 0 | export default | `default` |

### `commands/config/config.tsx`

- Source: `restored-src/src/commands/config/config.tsx`
- Lines: 6
- Role: Inference: Ink/React UI surface for commands/config.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function constant | `call` |

### `commands/config/index.ts`

- Source: `restored-src/src/commands/config/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/config.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `config` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/context/context-noninteractive.ts`

- Source: `restored-src/src/commands/context/context-noninteractive.ts`
- Lines: 325
- Role: Inference: slash command implementation or command registry support for commands/context.
- Public surface: line 34 `collectContextData`; line 79 `call`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `ContextData` |
| 22 | 0 | type | `CollectContextDataInput` |
| 24 | 1 | object function property | `getAppState` |
| 34 | 0 | export async function | `collectContextData` |
| 79 | 0 | export async function | `call` |
| 90 | 0 | function | `formatContextAsMarkdownTable` |
| 164 | 3 | function constant | `percentDisplay` |
| 170 | 3 | function constant | `percentDisplay` |
| 181 | 3 | function constant | `percentDisplay` |

### `commands/context/context.tsx`

- Source: `restored-src/src/commands/context/context.tsx`
- Lines: 63
- Role: Inference: Ink/React UI surface for commands/context.
- Public surface: line 30 `call`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | function | `toApiView` |
| 30 | 0 | export async function | `call` |

### `commands/context/index.ts`

- Source: `restored-src/src/commands/context/index.ts`
- Lines: 24
- Role: Inference: slash command implementation or command registry support for commands/context.
- Public surface: line 4 `context`; line 12 `contextNonInteractive`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `context` |
| 7 | 1 | object function property | `isEnabled` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export constant | `contextNonInteractive` |
| 17 | 1 | get accessor | `isHidden` |
| 20 | 1 | method/function body | `isEnabled` |
| 23 | 1 | object function property | `load` |

### `commands/copy/copy.tsx`

- Source: `restored-src/src/commands/copy/copy.tsx`
- Lines: 370
- Role: Inference: Ink/React UI surface for commands/copy.
- Public surface: line 50 `collectRecentAssistantTexts`; line 62 `fileExtension`; line 334 `call`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `COPY_DIR` |
| 24 | 0 | constant | `RESPONSE_FILENAME` |
| 25 | 0 | constant | `MAX_LOOKBACK` |
| 26 | 0 | type | `CodeBlock` |
| 30 | 0 | function | `extractCodeBlocks` |
| 50 | 0 | export function | `collectRecentAssistantTexts` |
| 62 | 0 | export function | `fileExtension` |
| 73 | 0 | async function | `writeToFile` |
| 81 | 0 | async function | `copyOrWriteToFile` |
| 111 | 0 | type | `PickerProps` |
| 119 | 0 | type | `PickerSelection` |
| 334 | 0 | export async function constant | `call` |

### `commands/copy/index.ts`

- Source: `restored-src/src/commands/copy/index.ts`
- Lines: 15
- Role: Inference: slash command implementation or command registry support for commands/copy.
- Public surface: line 15 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `copy` |
| 12 | 1 | object function property | `load` |
| 15 | 0 | export default | `default` |

### `commands/cost/cost.ts`

- Source: `restored-src/src/commands/cost/cost.ts`
- Lines: 24
- Role: Inference: slash command implementation or command registry support for commands/cost.
- Public surface: line 6 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export async function constant | `call` |

### `commands/cost/index.ts`

- Source: `restored-src/src/commands/cost/index.ts`
- Lines: 23
- Role: Inference: slash command implementation or command registry support for commands/cost.
- Public surface: line 23 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `cost` |
| 12 | 1 | get accessor | `isHidden` |
| 20 | 1 | object function property | `load` |
| 23 | 0 | export default | `default` |

### `commands/createMovedToPluginCommand.ts`

- Source: `restored-src/src/commands/createMovedToPluginCommand.ts`
- Lines: 65
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 22 `createMovedToPluginCommand`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Options` |
| 22 | 0 | export function | `createMovedToPluginCommand` |
| 36 | 2 | method/function body | `userFacingName` |

### `commands/desktop/desktop.tsx`

- Source: `restored-src/src/commands/desktop/desktop.tsx`
- Lines: 8
- Role: Inference: Ink/React UI surface for commands/desktop.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function | `call` |

### `commands/desktop/index.ts`

- Source: `restored-src/src/commands/desktop/index.ts`
- Lines: 26
- Role: Inference: slash command implementation or command registry support for commands/desktop.
- Public surface: line 26 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | function | `isSupportedPlatform` |
| 13 | 0 | constant | `desktop` |
| 20 | 1 | get accessor | `isHidden` |
| 23 | 1 | object function property | `load` |
| 26 | 0 | export default | `default` |

### `commands/diff/diff.tsx`

- Source: `restored-src/src/commands/diff/diff.tsx`
- Lines: 8
- Role: Inference: Ink/React UI surface for commands/diff.
- Public surface: line 3 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export async function constant | `call` |

### `commands/diff/index.ts`

- Source: `restored-src/src/commands/diff/index.ts`
- Lines: 8
- Role: Inference: slash command implementation or command registry support for commands/diff.
- Public surface: line 3 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export default | `default` |
| 7 | 1 | object function property | `load` |

### `commands/doctor/doctor.tsx`

- Source: `restored-src/src/commands/doctor/doctor.tsx`
- Lines: 6
- Role: Inference: React component or UI helper for commands/doctor.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function constant | `call` |

### `commands/doctor/index.ts`

- Source: `restored-src/src/commands/doctor/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/doctor.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `doctor` |
| 7 | 1 | object function property | `isEnabled` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/effort/effort.tsx`

- Source: `restored-src/src/commands/effort/effort.tsx`
- Lines: 182
- Role: Inference: React component or UI helper for commands/effort.
- Public surface: line 62 `showCurrentEffort`; line 107 `executeEffort`; line 171 `call`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `COMMON_HELP_ARGS` |
| 10 | 0 | type | `EffortCommandResult` |
| 16 | 0 | function | `setEffortValue` |
| 62 | 0 | export function | `showCurrentEffort` |
| 76 | 0 | function | `unsetEffortLevel` |
| 107 | 0 | export function | `executeEffort` |
| 119 | 0 | function | `ShowCurrentEffort` |
| 131 | 0 | function | `_temp` |
| 134 | 0 | function | `ApplyEffortAndClose` |
| 171 | 0 | export async function | `call` |

### `commands/effort/index.ts`

- Source: `restored-src/src/commands/effort/index.ts`
- Lines: 13
- Role: Inference: slash command implementation or command registry support for commands/effort.
- Public surface: line 4 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export default | `default` |
| 9 | 1 | get accessor | `immediate` |
| 12 | 1 | object function property | `load` |

### `commands/exit/exit.tsx`

- Source: `restored-src/src/commands/exit/exit.tsx`
- Lines: 32
- Role: Inference: Ink/React UI surface for commands/exit.
- Public surface: line 14 `call`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `GOODBYE_MESSAGES` |
| 11 | 0 | function | `getRandomGoodbyeMessage` |
| 14 | 0 | export async function | `call` |

### `commands/exit/index.ts`

- Source: `restored-src/src/commands/exit/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/exit.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `exit` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/export/export.tsx`

- Source: `restored-src/src/commands/export/export.tsx`
- Lines: 90
- Role: Inference: Ink/React UI surface for commands/export.
- Public surface: line 19 `extractFirstPrompt`; line 42 `sanitizeFilename`; line 53 `call`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | function | `formatTimestamp` |
| 19 | 0 | export function | `extractFirstPrompt` |
| 42 | 0 | export function | `sanitizeFilename` |
| 49 | 0 | async function | `exportWithReactRenderer` |
| 53 | 0 | export async function | `call` |

### `commands/export/index.ts`

- Source: `restored-src/src/commands/export/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/export.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `exportCommand` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/extra-usage/extra-usage-core.ts`

- Source: `restored-src/src/commands/extra-usage/extra-usage-core.ts`
- Lines: 118
- Role: Inference: slash command implementation or command registry support for commands/extra-usage.
- Public surface: line 18 `runExtraUsage`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `ExtraUsageResult` |
| 18 | 0 | export async function | `runExtraUsage` |

### `commands/extra-usage/extra-usage-noninteractive.ts`

- Source: `restored-src/src/commands/extra-usage/extra-usage-noninteractive.ts`
- Lines: 16
- Role: Inference: slash command implementation or command registry support for commands/extra-usage.
- Public surface: line 3 `call`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export async function | `call` |

### `commands/extra-usage/extra-usage.tsx`

- Source: `restored-src/src/commands/extra-usage/extra-usage.tsx`
- Lines: 16
- Role: Inference: React component or UI helper for commands/extra-usage.
- Public surface: line 6 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export async function | `call` |

### `commands/extra-usage/index.ts`

- Source: `restored-src/src/commands/extra-usage/index.ts`
- Lines: 31
- Role: Inference: slash command implementation or command registry support for commands/extra-usage.
- Public surface: line 13 `extraUsage`; line 21 `extraUsageNonInteractive`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | function | `isExtraUsageAllowed` |
| 13 | 0 | export constant | `extraUsage` |
| 17 | 1 | object function property | `isEnabled` |
| 18 | 1 | object function property | `load` |
| 21 | 0 | export constant | `extraUsageNonInteractive` |
| 26 | 1 | object function property | `isEnabled` |
| 27 | 1 | get accessor | `isHidden` |
| 30 | 1 | object function property | `load` |

### `commands/fast/fast.tsx`

- Source: `restored-src/src/commands/fast/fast.tsx`
- Lines: 268
- Role: Inference: Ink/React UI surface for commands/fast.
- Public surface: line 41 `FastModePicker`; line 248 `call`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | function | `applyFastMode` |
| 41 | 0 | export function | `FastModePicker` |
| 211 | 0 | function | `_temp4` |
| 214 | 0 | function | `_temp3` |
| 220 | 0 | function | `_temp2` |
| 223 | 0 | function | `_temp` |
| 226 | 0 | async function | `handleFastModeShortcut` |
| 248 | 0 | export async function | `call` |

### `commands/fast/index.ts`

- Source: `restored-src/src/commands/fast/index.ts`
- Lines: 26
- Role: Inference: slash command implementation or command registry support for commands/fast.
- Public surface: line 26 `default`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `fast` |
| 11 | 1 | get accessor | `description` |
| 15 | 1 | object function property | `isEnabled` |
| 16 | 1 | get accessor | `isHidden` |
| 20 | 1 | get accessor | `immediate` |
| 23 | 1 | object function property | `load` |
| 26 | 0 | export default | `default` |

### `commands/feedback/feedback.tsx`

- Source: `restored-src/src/commands/feedback/feedback.tsx`
- Lines: 24
- Role: Inference: Ink/React UI surface for commands/feedback.
- Public surface: line 8 `renderFeedbackComponent`; line 21 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `renderFeedbackComponent` |
| 21 | 0 | export async function | `call` |

### `commands/feedback/index.ts`

- Source: `restored-src/src/commands/feedback/index.ts`
- Lines: 26
- Role: Inference: slash command implementation or command registry support for commands/feedback.
- Public surface: line 26 `default`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `feedback` |
| 12 | 1 | object function property | `isEnabled` |
| 23 | 1 | object function property | `load` |
| 26 | 0 | export default | `default` |

### `commands/files/files.ts`

- Source: `restored-src/src/commands/files/files.ts`
- Lines: 19
- Role: Inference: slash command implementation or command registry support for commands/files.
- Public surface: line 7 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export async function | `call` |

### `commands/files/index.ts`

- Source: `restored-src/src/commands/files/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/files.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `files` |
| 7 | 1 | object function property | `isEnabled` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/heapdump/heapdump.ts`

- Source: `restored-src/src/commands/heapdump/heapdump.ts`
- Lines: 17
- Role: Inference: slash command implementation or command registry support for commands/heapdump.
- Public surface: line 3 `call`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export async function | `call` |

### `commands/heapdump/index.ts`

- Source: `restored-src/src/commands/heapdump/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/heapdump.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `heapDump` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/help/help.tsx`

- Source: `restored-src/src/commands/help/help.tsx`
- Lines: 10
- Role: Inference: Ink/React UI surface for commands/help.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function constant | `call` |

### `commands/help/index.ts`

- Source: `restored-src/src/commands/help/index.ts`
- Lines: 10
- Role: Inference: slash command implementation or command registry support for commands/help.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `help` |
| 7 | 1 | object function property | `load` |
| 10 | 0 | export default | `default` |

### `commands/hooks/hooks.tsx`

- Source: `restored-src/src/commands/hooks/hooks.tsx`
- Lines: 12
- Role: Inference: Ink/React UI surface for commands/hooks.
- Public surface: line 6 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export async function constant | `call` |

### `commands/hooks/index.ts`

- Source: `restored-src/src/commands/hooks/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/hooks.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `hooks` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/ide/ide.tsx`

- Source: `restored-src/src/commands/ide/ide.tsx`
- Lines: 645
- Role: Inference: Ink/React UI surface for commands/ide.
- Public surface: line 419 `call`; line 612 `formatWorkspaceFolders`
- Internal dependencies: `relative` (12), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `IDEScreenProps` |
| 22 | 1 | object function property | `onClose` |
| 23 | 1 | object function property | `onSelect` |
| 25 | 0 | function | `IDEScreen` |
| 198 | 1 | function | `_temp3` |
| 201 | 1 | function | `_temp2` |
| 204 | 1 | function | `_temp` |
| 208 | 1 | async function | `findCurrentIDE` |
| 220 | 1 | type | `IDEOpenSelectionProps` |
| 419 | 1 | export async function | `call` |
| 508 | 1 | type | `IDECommandFlowProps` |
| 612 | 1 | export function | `formatWorkspaceFolders` |

### `commands/ide/index.ts`

- Source: `restored-src/src/commands/ide/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/ide.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `ide` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/init-verifiers.ts`

- Source: `restored-src/src/commands/init-verifiers.ts`
- Lines: 262
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 262 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `command` |
| 11 | 1 | method/function body | `getPromptForCommand` |
| 262 | 0 | export default | `default` |

### `commands/init.ts`

- Source: `restored-src/src/commands/init.ts`
- Lines: 256
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 256 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `OLD_INIT_PROMPT` |
| 28 | 0 | constant | `NEW_INIT_PROMPT` |
| 226 | 0 | constant | `command` |
| 229 | 1 | get accessor | `description` |
| 239 | 1 | method/function body | `getPromptForCommand` |
| 256 | 0 | export default | `default` |

### `commands/insights.ts`

- Source: `restored-src/src/commands/insights.ts`
- Lines: 3200
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 812 `deduplicateSessionBranches`; line 1062 `detectMultiClauding`; line 2655 `InsightsExport`; line 2679 `buildExportData`; line 2796 `generateUsageReport`; line 3200 `default`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 54 | 0 | type | `RemoteHostInfo` |
| 228 | 0 | type | `SessionMeta` |
| 260 | 0 | type | `SessionFacets` |
| 275 | 0 | type | `AggregatedData` |
| 812 | 0 | export function | `deduplicateSessionBranches` |
| 1062 | 0 | export function | `detectMultiClauding` |
| 1329 | 0 | type | `InsightSection` |
| 1497 | 0 | type | `InsightResults` |
| 2655 | 0 | export type | `InsightsExport` |
| 2679 | 0 | export function | `buildExportData` |
| 2796 | 0 | export async function | `generateUsageReport` |
| 3200 | 0 | export default | `default` |

### `commands/install-github-app/ApiKeyStep.tsx`

- Source: `restored-src/src/commands/install-github-app/ApiKeyStep.tsx`
- Lines: 230
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 18 `ApiKeyStep`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | interface | `ApiKeyStepProps` |
| 11 | 1 | object function property | `onApiKeyChange` |
| 12 | 1 | object function property | `onToggleUseExistingKey` |
| 13 | 1 | object function property | `onSubmit` |
| 18 | 0 | export function | `ApiKeyStep` |

### `commands/install-github-app/CheckExistingSecretStep.tsx`

- Source: `restored-src/src/commands/install-github-app/CheckExistingSecretStep.tsx`
- Lines: 189
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 14 `CheckExistingSecretStep`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | interface | `CheckExistingSecretStepProps` |
| 10 | 1 | object function property | `onToggleUseExistingSecret` |
| 11 | 1 | object function property | `onSecretNameChange` |
| 12 | 1 | object function property | `onSubmit` |
| 14 | 0 | export function | `CheckExistingSecretStep` |

### `commands/install-github-app/CheckGitHubStep.tsx`

- Source: `restored-src/src/commands/install-github-app/CheckGitHubStep.tsx`
- Lines: 14
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 4 `CheckGitHubStep`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `CheckGitHubStep` |

### `commands/install-github-app/ChooseRepoStep.tsx`

- Source: `restored-src/src/commands/install-github-app/ChooseRepoStep.tsx`
- Lines: 210
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 15 `ChooseRepoStep`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | interface | `ChooseRepoStepProps` |
| 11 | 1 | object function property | `onRepoUrlChange` |
| 12 | 1 | object function property | `onToggleUseCurrentRepo` |
| 13 | 1 | object function property | `onSubmit` |
| 15 | 0 | export function | `ChooseRepoStep` |

### `commands/install-github-app/CreatingStep.tsx`

- Source: `restored-src/src/commands/install-github-app/CreatingStep.tsx`
- Lines: 64
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 13 `CreatingStep`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | interface | `CreatingStepProps` |
| 13 | 0 | export function | `CreatingStep` |

### `commands/install-github-app/ErrorStep.tsx`

- Source: `restored-src/src/commands/install-github-app/ErrorStep.tsx`
- Lines: 84
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 10 `ErrorStep`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | interface | `ErrorStepProps` |
| 10 | 0 | export function | `ErrorStep` |
| 82 | 0 | function | `_temp` |

### `commands/install-github-app/ExistingWorkflowStep.tsx`

- Source: `restored-src/src/commands/install-github-app/ExistingWorkflowStep.tsx`
- Lines: 102
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 9 `ExistingWorkflowStep`
- Internal dependencies: `components` (1), `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | interface | `ExistingWorkflowStepProps` |
| 7 | 1 | object function property | `onSelectAction` |
| 9 | 0 | export function | `ExistingWorkflowStep` |

### `commands/install-github-app/index.ts`

- Source: `restored-src/src/commands/install-github-app/index.ts`
- Lines: 13
- Role: Inference: slash command implementation or command registry support for commands/install-github-app.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `installGitHubApp` |
| 9 | 1 | object function property | `isEnabled` |
| 10 | 1 | object function property | `load` |
| 13 | 0 | export default | `default` |

### `commands/install-github-app/install-github-app.tsx`

- Source: `restored-src/src/commands/install-github-app/install-github-app.tsx`
- Lines: 586
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 584 `call`
- Internal dependencies: `relative` (24), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | constant | `INITIAL_STATE` |
| 46 | 0 | function | `InstallGitHubApp` |
| 47 | 1 | object function property | `onDone` |
| 183 | 1 | async function | `openGitHubAppInstallation` |
| 187 | 1 | async function | `checkRepositoryPermissions` |
| 214 | 1 | async function | `checkExistingWorkflowFile` |
| 218 | 1 | async function | `checkExistingSecret` |
| 268 | 1 | async function constant | `handleSubmit` |
| 430 | 1 | function constant | `handleRepoUrlChange` |
| 436 | 1 | function constant | `handleApiKeyChange` |
| 442 | 1 | function constant | `handleApiKeyOptionChange` |
| 584 | 0 | export async function | `call` |

### `commands/install-github-app/InstallAppStep.tsx`

- Source: `restored-src/src/commands/install-github-app/InstallAppStep.tsx`
- Lines: 93
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 11 `InstallAppStep`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | interface | `InstallAppStepProps` |
| 9 | 1 | object function property | `onSubmit` |
| 11 | 0 | export function | `InstallAppStep` |

### `commands/install-github-app/OAuthFlowStep.tsx`

- Source: `restored-src/src/commands/install-github-app/OAuthFlowStep.tsx`
- Lines: 275
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 36 `OAuthFlowStep`
- Internal dependencies: `relative` (10), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | interface | `OAuthFlowStepProps` |
| 14 | 1 | object function property | `onSuccess` |
| 15 | 1 | object function property | `onCancel` |
| 17 | 0 | type | `OAuthStatus` |
| 35 | 0 | constant | `PASTE_HERE_MSG` |
| 36 | 0 | export function | `OAuthFlowStep` |
| 53 | 1 | function | `handleKeyDown` |
| 67 | 1 | async function | `handleSubmitCode` |
| 156 | 1 | method/function body | `useEffect` |
| 163 | 1 | method/function body | `useEffect` |
| 173 | 1 | method/function body | `useEffect` |
| 186 | 1 | method/function body | `useEffect` |

### `commands/install-github-app/setupGitHubActions.ts`

- Source: `restored-src/src/commands/install-github-app/setupGitHubActions.ts`
- Lines: 325
- Role: Inference: slash command implementation or command registry support for commands/install-github-app.
- Public surface: line 112 `setupGitHubActions`
- Internal dependencies: `relative` (5), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 17 | 0 | async function | `createWorkflowFile` |
| 112 | 0 | export async function | `setupGitHubActions` |

### `commands/install-github-app/SuccessStep.tsx`

- Source: `restored-src/src/commands/install-github-app/SuccessStep.tsx`
- Lines: 95
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 10 `SuccessStep`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `SuccessStepProps` |
| 10 | 0 | export function | `SuccessStep` |

### `commands/install-github-app/WarningsStep.tsx`

- Source: `restored-src/src/commands/install-github-app/WarningsStep.tsx`
- Lines: 72
- Role: Inference: Ink/React UI surface for commands/install-github-app.
- Public surface: line 12 `WarningsStep`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | interface | `WarningsStepProps` |
| 10 | 1 | object function property | `onContinue` |
| 12 | 0 | export function | `WarningsStep` |
| 67 | 0 | function | `_temp2` |
| 70 | 0 | function | `_temp` |

### `commands/install-slack-app/index.ts`

- Source: `restored-src/src/commands/install-slack-app/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/install-slack-app.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `installSlackApp` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/install-slack-app/install-slack-app.ts`

- Source: `restored-src/src/commands/install-slack-app/install-slack-app.ts`
- Lines: 30
- Role: Inference: slash command implementation or command registry support for commands/install-slack-app.
- Public surface: line 8 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `SLACK_APP_URL` |
| 8 | 0 | export async function | `call` |

### `commands/install.tsx`

- Source: `restored-src/src/commands/install.tsx`
- Lines: 299
- Role: Inference: Ink/React UI surface for commands.
- Public surface: line 279 `install`
- Internal dependencies: `relative` (7), `commands.js` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | interface | `InstallProps` |
| 21 | 0 | type | `InstallState` |
| 42 | 0 | function | `getInstallationPath` |
| 53 | 0 | function | `SetupNotes` |
| 86 | 0 | function | `_temp` |
| 89 | 0 | function | `Install` |
| 97 | 1 | method/function body | `useEffect` |
| 98 | 2 | async function | `run` |
| 210 | 1 | method/function body | `useEffect` |
| 279 | 0 | export constant | `install` |

### `commands/keybindings/index.ts`

- Source: `restored-src/src/commands/keybindings/index.ts`
- Lines: 13
- Role: Inference: slash command implementation or command registry support for commands/keybindings.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `keybindings` |
| 7 | 1 | object function property | `isEnabled` |
| 10 | 1 | object function property | `load` |
| 13 | 0 | export default | `default` |

### `commands/keybindings/keybindings.ts`

- Source: `restored-src/src/commands/keybindings/keybindings.ts`
- Lines: 53
- Role: Inference: slash command implementation or command registry support for commands/keybindings.
- Public surface: line 11 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export async function | `call` |

### `commands/login/index.ts`

- Source: `restored-src/src/commands/login/index.ts`
- Lines: 14
- Role: Inference: slash command implementation or command registry support for commands/login.
- Public surface: line 5 `default`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export default | `default` |
| 12 | 1 | object function property | `isEnabled` |
| 13 | 1 | object function property | `load` |

### `commands/login/login.tsx`

- Source: `restored-src/src/commands/login/login.tsx`
- Lines: 103
- Role: Inference: Ink/React UI surface for commands/login.
- Public surface: line 19 `call`; line 60 `Login`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export async function | `call` |
| 60 | 0 | export function | `Login` |
| 101 | 0 | function | `_temp` |

### `commands/logout/index.ts`

- Source: `restored-src/src/commands/logout/index.ts`
- Lines: 10
- Role: Inference: slash command implementation or command registry support for commands/logout.
- Public surface: line 4 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export default | `default` |
| 8 | 1 | object function property | `isEnabled` |
| 9 | 1 | object function property | `load` |

### `commands/logout/logout.tsx`

- Source: `restored-src/src/commands/logout/logout.tsx`
- Lines: 81
- Role: Inference: Ink/React UI surface for commands/logout.
- Public surface: line 16 `performLogout`; line 51 `clearAuthRelatedCaches`; line 72 `call`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export async function | `performLogout` |
| 51 | 0 | export async function | `clearAuthRelatedCaches` |
| 72 | 0 | export async function | `call` |
| 77 | 1 | method/function body | `setTimeout` |

### `commands/mcp/addCommand.ts`

- Source: `restored-src/src/commands/mcp/addCommand.ts`
- Lines: 280
- Role: Inference: slash command implementation or command registry support for commands/mcp.
- Public surface: line 33 `registerMcpAddCommand`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 33 | 0 | export function | `registerMcpAddCommand` |

### `commands/mcp/index.ts`

- Source: `restored-src/src/commands/mcp/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/mcp.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `mcp` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/mcp/mcp.tsx`

- Source: `restored-src/src/commands/mcp/mcp.tsx`
- Lines: 84
- Role: Inference: Ink/React UI surface for commands/mcp.
- Public surface: line 63 `call`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | function | `MCPToggle` |
| 57 | 0 | function | `_temp2` |
| 60 | 0 | function | `_temp` |
| 63 | 0 | export async function | `call` |

### `commands/mcp/xaaIdpCommand.ts`

- Source: `restored-src/src/commands/mcp/xaaIdpCommand.ts`
- Lines: 266
- Role: Inference: slash command implementation or command registry support for commands/mcp.
- Public surface: line 24 `registerMcpXaaIdpCommand`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function | `registerMcpXaaIdpCommand` |
| 205 | 4 | object function property | `onAuthorizationUrl` |

### `commands/memory/index.ts`

- Source: `restored-src/src/commands/memory/index.ts`
- Lines: 10
- Role: Inference: slash command implementation or command registry support for commands/memory.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `memory` |
| 7 | 1 | object function property | `load` |
| 10 | 0 | export default | `default` |

### `commands/memory/memory.tsx`

- Source: `restored-src/src/commands/memory/memory.tsx`
- Lines: 89
- Role: Inference: Ink/React UI surface for commands/memory.
- Public surface: line 83 `call`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | function | `MemoryCommand` |
| 21 | 1 | async function constant | `handleSelectMemoryFile` |
| 64 | 1 | function constant | `handleCancel` |
| 83 | 0 | export async function constant | `call` |

### `commands/mobile/index.ts`

- Source: `restored-src/src/commands/mobile/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/mobile.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `mobile` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/mobile/mobile.tsx`

- Source: `restored-src/src/commands/mobile/mobile.tsx`
- Lines: 273
- Role: Inference: Ink/React UI surface for commands/mobile.
- Public surface: line 271 `call`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Platform` |
| 11 | 0 | type | `Props` |
| 12 | 1 | object function property | `onDone` |
| 24 | 0 | function | `MobileQRCode` |
| 49 | 3 | async function constant | `generateQRCodes` |
| 261 | 0 | function | `_temp4` |
| 264 | 0 | function | `_temp3` |
| 267 | 0 | function | `_temp2` |
| 270 | 0 | function | `_temp` |
| 271 | 0 | export async function | `call` |

### `commands/model/index.ts`

- Source: `restored-src/src/commands/model/index.ts`
- Lines: 16
- Role: Inference: slash command implementation or command registry support for commands/model.
- Public surface: line 5 `default`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export default | `default` |
| 8 | 1 | get accessor | `description` |
| 12 | 1 | get accessor | `immediate` |
| 15 | 1 | object function property | `load` |

### `commands/model/model.tsx`

- Source: `restored-src/src/commands/model/model.tsx`
- Lines: 296
- Role: Inference: Ink/React UI surface for commands/model.
- Public surface: line 271 `call`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | function | `ModelPickerWrapper` |
| 115 | 0 | function | `_temp4` |
| 121 | 0 | function | `_temp3` |
| 124 | 0 | function | `_temp2` |
| 127 | 0 | function | `_temp` |
| 130 | 0 | function | `SetModelAndClose` |
| 198 | 0 | function | `setModel` |
| 233 | 0 | function | `isKnownAlias` |
| 236 | 0 | function | `isOpus1mUnavailable` |
| 240 | 0 | function | `isSonnet1mUnavailable` |
| 246 | 0 | function | `ShowModelAndClose` |
| 271 | 0 | export async function constant | `call` |

### `commands/output-style/index.ts`

- Source: `restored-src/src/commands/output-style/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/output-style.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `outputStyle` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/output-style/output-style.tsx`

- Source: `restored-src/src/commands/output-style/output-style.tsx`
- Lines: 6
- Role: Inference: slash command implementation or command registry support for commands/output-style.
- Public surface: line 2 `call`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export async function | `call` |

### `commands/passes/index.ts`

- Source: `restored-src/src/commands/passes/index.ts`
- Lines: 22
- Role: Inference: slash command implementation or command registry support for commands/passes.
- Public surface: line 7 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export default | `default` |
| 10 | 1 | get accessor | `description` |
| 17 | 1 | get accessor | `isHidden` |
| 21 | 1 | object function property | `load` |

### `commands/passes/passes.tsx`

- Source: `restored-src/src/commands/passes/passes.tsx`
- Lines: 23
- Role: Inference: Ink/React UI surface for commands/passes.
- Public surface: line 7 `call`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export async function | `call` |

### `commands/permissions/index.ts`

- Source: `restored-src/src/commands/permissions/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/permissions.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `permissions` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/permissions/permissions.tsx`

- Source: `restored-src/src/commands/permissions/permissions.tsx`
- Lines: 9
- Role: Inference: Ink/React UI surface for commands/permissions.
- Public surface: line 5 `call`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export async function constant | `call` |

### `commands/plan/index.ts`

- Source: `restored-src/src/commands/plan/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/plan.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `plan` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/plan/plan.tsx`

- Source: `restored-src/src/commands/plan/plan.tsx`
- Lines: 121
- Role: Inference: Ink/React UI surface for commands/plan.
- Public surface: line 64 `call`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | function | `PlanDisplay` |
| 64 | 0 | export async function | `call` |

### `commands/plugin/AddMarketplace.tsx`

- Source: `restored-src/src/commands/plugin/AddMarketplace.tsx`
- Lines: 161
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 29 `AddMarketplace`
- Internal dependencies: `relative` (12), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `Props` |
| 18 | 1 | object function property | `setInputValue` |
| 20 | 1 | object function property | `setCursorOffset` |
| 22 | 1 | object function property | `setError` |
| 24 | 1 | object function property | `setResult` |
| 25 | 1 | object function property | `setViewState` |
| 29 | 0 | export function | `AddMarketplace` |
| 45 | 1 | async function constant | `handleAdd` |
| 114 | 1 | method/function body | `useEffect` |

### `commands/plugin/BrowseMarketplace.tsx`

- Source: `restored-src/src/commands/plugin/BrowseMarketplace.tsx`
- Lines: 801
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 49 `BrowseMarketplace`
- Internal dependencies: `relative` (24)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | type | `Props` |
| 30 | 1 | object function property | `setError` |
| 32 | 1 | object function property | `setResult` |
| 33 | 1 | object function property | `setViewState` |
| 38 | 0 | type | `ViewState` |
| 43 | 0 | type | `MarketplaceInfo` |
| 49 | 0 | export function | `BrowseMarketplace` |
| 125 | 1 | method/function body | `useEffect` |
| 246 | 1 | method/function body | `useEffect` |
| 314 | 1 | async function constant | `installSelectedPlugins` |
| 371 | 1 | async function constant | `handleSinglePluginInstall` |
| 405 | 1 | method/function body | `useEffect` |

### `commands/plugin/DiscoverPlugins.tsx`

- Source: `restored-src/src/commands/plugin/DiscoverPlugins.tsx`
- Lines: 780
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 48 `DiscoverPlugins`
- Internal dependencies: `relative` (27)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | type | `Props` |
| 35 | 1 | object function property | `setError` |
| 37 | 1 | object function property | `setResult` |
| 38 | 1 | object function property | `setViewState` |
| 43 | 0 | type | `ViewState` |
| 48 | 0 | export function | `DiscoverPlugins` |
| 107 | 1 | method/function body | `useEffect` |
| 123 | 1 | method/function body | `useEffect` |
| 228 | 1 | async function constant | `installSelectedPlugins` |
| 280 | 1 | async function constant | `handleSinglePluginInstall` |
| 651 | 0 | function | `DiscoverPluginsKeyHint` |
| 706 | 0 | function | `EmptyStateMessage` |

### `commands/plugin/index.tsx`

- Source: `restored-src/src/commands/plugin/index.tsx`
- Lines: 10
- Role: Inference: slash command implementation or command registry support for commands/plugin.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | constant | `plugin` |
| 8 | 1 | object function property | `load` |
| 10 | 0 | export default | `default` |

### `commands/plugin/ManageMarketplaces.tsx`

- Source: `restored-src/src/commands/plugin/ManageMarketplaces.tsx`
- Lines: 837
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 49 `ManageMarketplaces`
- Internal dependencies: `relative` (18), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | type | `Props` |
| 26 | 1 | object function property | `setViewState` |
| 29 | 1 | object function property | `setResult` |
| 38 | 0 | type | `MarketplaceState` |
| 48 | 0 | type | `InternalViewState` |
| 49 | 0 | export function | `ManageMarketplaces` |
| 72 | 1 | method/function body | `useEffect` |
| 169 | 1 | function constant | `hasPendingChanges` |
| 174 | 1 | function constant | `getPendingCounts` |
| 184 | 1 | async function constant | `applyChanges` |
| 762 | 0 | type | `ManageMarketplacesKeyHintsProps` |
| 766 | 0 | function | `ManageMarketplacesKeyHints` |

### `commands/plugin/ManagePlugins.tsx`

- Source: `restored-src/src/commands/plugin/ManagePlugins.tsx`
- Lines: 2214
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 391 `filterManagedDisabledPlugins`; line 397 `ManagePlugins`
- Internal dependencies: `relative` (46)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 54 | 0 | type | `Props` |
| 63 | 0 | type | `FlaggedPluginInfo` |
| 71 | 0 | type | `FailedPluginInfo` |
| 78 | 0 | type | `ViewState` |
| 106 | 0 | type | `MarketplaceInfo` |
| 112 | 0 | type | `PluginState` |
| 129 | 0 | async function | `getBaseFileNames` |
| 160 | 0 | async function | `getSkillDirNames` |
| 194 | 0 | function | `PluginComponentsDisplay` |
| 376 | 0 | async function | `checkIfLocalPlugin` |
| 391 | 0 | export function | `filterManagedDisabledPlugins` |
| 397 | 0 | export function | `ManagePlugins` |

### `commands/plugin/parseArgs.ts`

- Source: `restored-src/src/commands/plugin/parseArgs.ts`
- Lines: 103
- Role: Inference: slash command implementation or command registry support for commands/plugin.
- Public surface: line 2 `ParsedCommand`; line 17 `parsePluginArgs`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export type | `ParsedCommand` |
| 17 | 0 | export function | `parsePluginArgs` |

### `commands/plugin/plugin.tsx`

- Source: `restored-src/src/commands/plugin/plugin.tsx`
- Lines: 6
- Role: Inference: React component or UI helper for commands/plugin.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function | `call` |

### `commands/plugin/pluginDetailsHelpers.tsx`

- Source: `restored-src/src/commands/plugin/pluginDetailsHelpers.tsx`
- Lines: 116
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 17 `InstallablePlugin`; line 27 `PluginDetailsMenuOption`; line 35 `extractGitHubRepo`; line 46 `buildPluginDetailsMenuOptions`; line 79 `PluginSelectionKeyHint`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export type | `InstallablePlugin` |
| 27 | 0 | export type | `PluginDetailsMenuOption` |
| 35 | 0 | export function | `extractGitHubRepo` |
| 46 | 0 | export function | `buildPluginDetailsMenuOptions` |
| 79 | 0 | export function | `PluginSelectionKeyHint` |

### `commands/plugin/PluginErrors.tsx`

- Source: `restored-src/src/commands/plugin/PluginErrors.tsx`
- Lines: 123
- Role: Inference: slash command implementation or command registry support for commands/plugin.
- Public surface: line 2 `formatErrorMessage`; line 61 `getErrorGuidance`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export function | `formatErrorMessage` |
| 61 | 0 | export function | `getErrorGuidance` |

### `commands/plugin/PluginOptionsDialog.tsx`

- Source: `restored-src/src/commands/plugin/PluginOptionsDialog.tsx`
- Lines: 356
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 24 `buildFinalValues`; line 55 `PluginOptionsDialog`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function | `buildFinalValues` |
| 46 | 0 | type | `Props` |
| 52 | 1 | object function property | `onSave` |
| 53 | 1 | object function property | `onCancel` |
| 55 | 0 | export function | `PluginOptionsDialog` |
| 131 | 4 | interface/type method signature | `setCurrentInput` |
| 160 | 4 | interface/type method signature | `setCurrentInput` |
| 348 | 0 | function | `_temp3` |
| 351 | 0 | function | `_temp2` |
| 354 | 0 | function | `_temp` |

### `commands/plugin/PluginOptionsFlow.tsx`

- Source: `restored-src/src/commands/plugin/PluginOptionsFlow.tsx`
- Lines: 134
- Role: Inference: React component or UI helper for commands/plugin.
- Public surface: line 27 `findPluginOptionsTarget`; line 59 `PluginOptionsFlow`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | export async function | `findPluginOptionsTarget` |
| 39 | 0 | type | `ConfigStep` |
| 46 | 1 | object function property | `load` |
| 47 | 1 | object function property | `save` |
| 49 | 0 | type | `Props` |
| 57 | 1 | object function property | `onDone` |
| 59 | 0 | export function | `PluginOptionsFlow` |
| 77 | 4 | object function property | `load` |
| 78 | 4 | object function property | `save` |
| 90 | 4 | object function property | `load` |
| 91 | 4 | object function property | `save` |
| 115 | 1 | function | `handleSave` |

### `commands/plugin/PluginSettings.tsx`

- Source: `restored-src/src/commands/plugin/PluginSettings.tsx`
- Lines: 1071
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 728 `PluginSettings`
- Internal dependencies: `relative` (25)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | type | `TabId` |
| 31 | 0 | function | `MarketplaceList` |
| 75 | 0 | function | `_temp` |
| 78 | 0 | function | `McpRedirectBanner` |
| 81 | 0 | type | `ErrorRowAction` |
| 101 | 0 | type | `ErrorRow` |
| 113 | 0 | function | `getExtraMarketplaceSourceInfo` |
| 153 | 0 | function | `buildMarketplaceAction` |
| 184 | 0 | function | `buildPluginAction` |
| 195 | 0 | constant | `TRANSIENT_ERROR_TYPES` |
| 196 | 0 | function | `isTransientError` |
| 728 | 0 | export function | `PluginSettings` |

### `commands/plugin/PluginTrustWarning.tsx`

- Source: `restored-src/src/commands/plugin/PluginTrustWarning.tsx`
- Lines: 31
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 6 `PluginTrustWarning`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `PluginTrustWarning` |

### `commands/plugin/UnifiedInstalledCell.tsx`

- Source: `restored-src/src/commands/plugin/UnifiedInstalledCell.tsx`
- Lines: 564
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 11 `UnifiedInstalledCell`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 11 | 0 | export function | `UnifiedInstalledCell` |

### `commands/plugin/usePagination.ts`

- Source: `restored-src/src/commands/plugin/usePagination.ts`
- Lines: 171
- Role: Inference: React component or UI helper for commands/plugin.
- Public surface: line 48 `usePagination`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `DEFAULT_MAX_VISIBLE` |
| 5 | 0 | type | `UsePaginationOptions` |
| 11 | 0 | type | `UsePaginationResult` |
| 20 | 1 | object function property | `getVisibleItems` |
| 22 | 1 | object function property | `toActualIndex` |
| 24 | 1 | object function property | `isOnCurrentPage` |
| 26 | 1 | object function property | `goToPage` |
| 27 | 1 | object function property | `nextPage` |
| 28 | 1 | object function property | `prevPage` |
| 32 | 1 | object function property | `setSelectedIndex` |
| 37 | 1 | object function property | `setSelectedIndex` |
| 48 | 0 | export function | `usePagination` |

### `commands/plugin/ValidatePlugin.tsx`

- Source: `restored-src/src/commands/plugin/ValidatePlugin.tsx`
- Lines: 97
- Role: Inference: Ink/React UI surface for commands/plugin.
- Public surface: line 14 `ValidatePlugin`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 11 | 1 | object function property | `onComplete` |
| 14 | 0 | export function | `ValidatePlugin` |
| 24 | 3 | async function constant | `runValidation` |

### `commands/pr_comments/index.ts`

- Source: `restored-src/src/commands/pr_comments/index.ts`
- Lines: 50
- Role: Inference: slash command implementation or command registry support for commands/pr_comments.
- Public surface: line 3 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export default | `default` |
| 9 | 1 | method/function body | `getPromptWhileMarketplaceIsPrivate` |

### `commands/privacy-settings/index.ts`

- Source: `restored-src/src/commands/privacy-settings/index.ts`
- Lines: 14
- Role: Inference: slash command implementation or command registry support for commands/privacy-settings.
- Public surface: line 14 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `privacySettings` |
| 8 | 1 | object function property | `isEnabled` |
| 11 | 1 | object function property | `load` |
| 14 | 0 | export default | `default` |

### `commands/privacy-settings/privacy-settings.tsx`

- Source: `restored-src/src/commands/privacy-settings/privacy-settings.tsx`
- Lines: 57
- Role: Inference: Ink/React UI surface for commands/privacy-settings.
- Public surface: line 7 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `FALLBACK_MESSAGE` |
| 7 | 0 | export async function | `call` |
| 21 | 1 | async function | `onDoneWithDecision` |
| 30 | 1 | async function | `onDoneWithSettingsCheck` |

### `commands/rate-limit-options/index.ts`

- Source: `restored-src/src/commands/rate-limit-options/index.ts`
- Lines: 19
- Role: Inference: slash command implementation or command registry support for commands/rate-limit-options.
- Public surface: line 19 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `rateLimitOptions` |
| 8 | 1 | object function property | `isEnabled` |
| 16 | 1 | object function property | `load` |
| 19 | 0 | export default | `default` |

### `commands/rate-limit-options/rate-limit-options.tsx`

- Source: `restored-src/src/commands/rate-limit-options/rate-limit-options.tsx`
- Lines: 209
- Role: Inference: Ink/React UI surface for commands/rate-limit-options.
- Public surface: line 207 `call`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `RateLimitOptionsMenuOptionType` |
| 18 | 0 | type | `RateLimitOptionsMenuProps` |
| 24 | 0 | function | `RateLimitOptionsMenu` |
| 207 | 0 | export async function | `call` |

### `commands/registry/availability.ts`

- Source: `restored-src/src/commands/registry/availability.ts`
- Lines: 41
- Role: Inference: command registry helper for commands/registry.
- Public surface: line 14 `meetsAvailabilityRequirement`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export function | `meetsAvailabilityRequirement` |

### `commands/registry/builtInCommands.ts`

- Source: `restored-src/src/commands/registry/builtInCommands.ts`
- Lines: 301
- Role: Inference: command registry helper for commands/registry.
- Public surface: line 175 `INTERNAL_ONLY_COMMANDS`; line 208 `COMMANDS`; line 298 `builtInCommandNames`
- Internal dependencies: `relative` (111)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 100 | 0 | constant | `agentsPlatform` |
| 108 | 0 | constant | `proactive` |
| 112 | 0 | constant | `briefCommand` |
| 116 | 0 | constant | `assistantCommand` |
| 119 | 0 | constant | `bridge` |
| 120 | 0 | constant | `remoteControlServerCommand` |
| 124 | 0 | constant | `voiceCommand` |
| 127 | 0 | constant | `forceSnip` |
| 130 | 0 | constant | `workflowsCmd` |
| 175 | 0 | export constant | `INTERNAL_ONLY_COMMANDS` |
| 208 | 0 | export function constant | `COMMANDS` |
| 298 | 0 | export function constant | `builtInCommandNames` |

### `commands/registry/dynamicLoading.ts`

- Source: `restored-src/src/commands/registry/dynamicLoading.ts`
- Lines: 96
- Role: Inference: command registry helper for commands/registry.
- Public surface: line 71 `loadAllCommands`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | async function | `getSkills` |
| 60 | 0 | constant | `getWorkflowCommands` |
| 71 | 0 | export function constant | `loadAllCommands` |

### `commands/registry/lookup.ts`

- Source: `restored-src/src/commands/registry/lookup.ts`
- Lines: 72
- Role: Inference: command registry helper for commands/registry.
- Public surface: line 5 `findCommand`; line 17 `hasCommand`; line 21 `getCommand`; line 45 `formatDescriptionWithSource`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `findCommand` |
| 17 | 0 | export function | `hasCommand` |
| 21 | 0 | export function | `getCommand` |
| 45 | 0 | export function | `formatDescriptionWithSource` |

### `commands/registry/remoteFiltering.ts`

- Source: `restored-src/src/commands/registry/remoteFiltering.ts`
- Lines: 100
- Role: Inference: command registry helper for commands/registry.
- Public surface: line 33 `REMOTE_SAFE_COMMANDS`; line 65 `BRIDGE_SAFE_COMMANDS`; line 86 `isBridgeSafeCommand`; line 98 `filterCommandsForRemoteMode`
- Internal dependencies: `relative` (22)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | export constant | `REMOTE_SAFE_COMMANDS` |
| 65 | 0 | export constant | `BRIDGE_SAFE_COMMANDS` |
| 86 | 0 | export function | `isBridgeSafeCommand` |
| 98 | 0 | export function | `filterCommandsForRemoteMode` |

### `commands/registry/skillSelectors.ts`

- Source: `restored-src/src/commands/registry/skillSelectors.ts`
- Lines: 93
- Role: Inference: command registry helper for commands/registry.
- Public surface: line 20 `getMcpSkillCommands`; line 34 `createSkillToolCommandSelectors`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `MemoizedCommandSelector` |
| 20 | 0 | export function | `getMcpSkillCommands` |
| 34 | 0 | export function | `createSkillToolCommandSelectors` |
| 42 | 1 | function constant | `getSkillToolCommands` |
| 65 | 1 | function constant | `getSlashCommandToolSkills` |

### `commands/release-notes/index.ts`

- Source: `restored-src/src/commands/release-notes/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/release-notes.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `releaseNotes` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/release-notes/release-notes.ts`

- Source: `restored-src/src/commands/release-notes/release-notes.ts`
- Lines: 50
- Role: Inference: slash command implementation or command registry support for commands/release-notes.
- Public surface: line 19 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | function | `formatReleaseNotes` |
| 19 | 0 | export async function | `call` |

### `commands/reload-plugins/index.ts`

- Source: `restored-src/src/commands/reload-plugins/index.ts`
- Lines: 18
- Role: Inference: slash command implementation or command registry support for commands/reload-plugins.
- Public surface: line 18 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `reloadPlugins` |
| 15 | 1 | object function property | `load` |
| 18 | 0 | export default | `default` |

### `commands/reload-plugins/reload-plugins.ts`

- Source: `restored-src/src/commands/reload-plugins/reload-plugins.ts`
- Lines: 61
- Role: Inference: slash command implementation or command registry support for commands/reload-plugins.
- Public surface: line 10 `call`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export async function constant | `call` |
| 59 | 0 | function | `n` |

### `commands/remote-env/index.ts`

- Source: `restored-src/src/commands/remote-env/index.ts`
- Lines: 15
- Role: Inference: slash command implementation or command registry support for commands/remote-env.
- Public surface: line 5 `default`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export default | `default` |
| 9 | 1 | object function property | `isEnabled` |
| 11 | 1 | get accessor | `isHidden` |
| 14 | 1 | object function property | `load` |

### `commands/remote-env/remote-env.tsx`

- Source: `restored-src/src/commands/remote-env/remote-env.tsx`
- Lines: 6
- Role: Inference: Ink/React UI surface for commands/remote-env.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function | `call` |

### `commands/remote-setup/api.ts`

- Source: `restored-src/src/commands/remote-setup/api.ts`
- Lines: 182
- Role: Inference: slash command implementation or command registry support for commands/remote-setup.
- Public surface: line 16 `RedactedGithubToken`; line 35 `ImportTokenResult`; line 39 `ImportTokenError`; line 51 `importGithubToken`; line 119 `createDefaultEnvironment`; line 171 `isSignedIn`; line 180 `getCodeWebUrl`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `CCR_BYOC_BETA_HEADER` |
| 16 | 0 | export class | `RedactedGithubToken` |
| 18 | 1 | method/function body | `constructor` |
| 21 | 1 | method/function body | `reveal` |
| 24 | 1 | method/function body | `toString` |
| 35 | 0 | export type | `ImportTokenResult` |
| 39 | 0 | export type | `ImportTokenError` |
| 51 | 0 | export async function | `importGithubToken` |
| 102 | 0 | async function | `hasExistingEnvironment` |
| 119 | 0 | export async function | `createDefaultEnvironment` |
| 171 | 0 | export async function | `isSignedIn` |
| 180 | 0 | export function | `getCodeWebUrl` |

### `commands/remote-setup/index.ts`

- Source: `restored-src/src/commands/remote-setup/index.ts`
- Lines: 20
- Role: Inference: slash command implementation or command registry support for commands/remote-setup.
- Public surface: line 20 `default`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `web` |
| 11 | 1 | object function property | `isEnabled` |
| 14 | 1 | get accessor | `isHidden` |
| 17 | 1 | object function property | `load` |
| 20 | 0 | export default | `default` |

### `commands/remote-setup/remote-setup.tsx`

- Source: `restored-src/src/commands/remote-setup/remote-setup.tsx`
- Lines: 186
- Role: Inference: Ink/React UI surface for commands/remote-setup.
- Public surface: line 184 `call`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `CheckResult` |
| 23 | 0 | async function | `checkLoginState` |
| 62 | 0 | function | `errorMessage` |
| 74 | 0 | type | `Step` |
| 82 | 0 | function | `Web` |
| 90 | 1 | method/function body | `useEffect` |
| 121 | 1 | function constant | `handleCancel` |
| 127 | 1 | async function constant | `handleConfirm` |
| 184 | 0 | export async function | `call` |

### `commands/rename/generateSessionName.ts`

- Source: `restored-src/src/commands/rename/generateSessionName.ts`
- Lines: 67
- Role: Inference: slash command implementation or command registry support for commands/rename.
- Public surface: line 10 `generateSessionName`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export async function | `generateSessionName` |

### `commands/rename/index.ts`

- Source: `restored-src/src/commands/rename/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/rename.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `rename` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/rename/rename.ts`

- Source: `restored-src/src/commands/rename/rename.ts`
- Lines: 87
- Role: Inference: slash command implementation or command registry support for commands/rename.
- Public surface: line 21 `call`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export async function | `call` |

### `commands/resume/index.ts`

- Source: `restored-src/src/commands/resume/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/resume.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `resume` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/resume/resume.tsx`

- Source: `restored-src/src/commands/resume/resume.tsx`
- Lines: 274
- Role: Inference: Ink/React UI surface for commands/resume.
- Public surface: line 191 `filterResumableSessions`; line 194 `call`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | type | `ResumeResult` |
| 31 | 0 | function | `resumeHelpMessage` |
| 39 | 0 | function | `ResumeError` |
| 89 | 0 | function | `ResumeCommand` |
| 96 | 1 | object function property | `onResume` |
| 124 | 2 | async function | `init` |
| 136 | 1 | async function | `handleSelect` |
| 172 | 1 | function | `handleCancel` |
| 191 | 0 | export function | `filterResumableSessions` |
| 194 | 0 | export async function constant | `call` |
| 195 | 1 | async function constant | `onResume` |

### `commands/review.ts`

- Source: `restored-src/src/commands/review.ts`
- Lines: 57
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 56 `default`; line 57 `ultrareview`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `CCR_TERMS_URL` |
| 9 | 0 | function constant | `LOCAL_REVIEW_PROMPT` |
| 33 | 0 | constant | `review` |
| 40 | 1 | method/function body | `getPromptForCommand` |
| 48 | 0 | constant | `ultrareview` |
| 52 | 1 | object function property | `isEnabled` |
| 53 | 1 | object function property | `load` |
| 56 | 0 | export default | `default` |
| 57 | 0 | re-export | `ultrareview` |

### `commands/review/reviewRemote.ts`

- Source: `restored-src/src/commands/review/reviewRemote.ts`
- Lines: 316
- Role: Inference: slash command implementation or command registry support for commands/review.
- Public surface: line 38 `confirmOverage`; line 42 `OverageGate`; line 52 `checkOverageGate`; line 128 `launchRemoteReview`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 36 | 0 | constant | `sessionOverageConfirmed` |
| 38 | 0 | export function | `confirmOverage` |
| 42 | 0 | export type | `OverageGate` |
| 52 | 0 | export async function | `checkOverageGate` |
| 128 | 0 | export async function | `launchRemoteReview` |
| 181 | 1 | function constant | `posInt` |
| 232 | 2 | function constant | `baseBranch` |

### `commands/review/ultrareviewCommand.tsx`

- Source: `restored-src/src/commands/review/ultrareviewCommand.tsx`
- Lines: 57
- Role: Inference: React component or UI helper for commands/review.
- Public surface: line 28 `call`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | function | `contentBlocksToString` |
| 9 | 0 | async function | `launchAndDone` |
| 28 | 0 | export async function constant | `call` |

### `commands/review/ultrareviewEnabled.ts`

- Source: `restored-src/src/commands/review/ultrareviewEnabled.ts`
- Lines: 14
- Role: Inference: slash command implementation or command registry support for commands/review.
- Public surface: line 8 `isUltrareviewEnabled`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `isUltrareviewEnabled` |

### `commands/review/UltrareviewOverageDialog.tsx`

- Source: `restored-src/src/commands/review/UltrareviewOverageDialog.tsx`
- Lines: 95
- Role: Inference: Ink/React UI surface for commands/review.
- Public surface: line 10 `UltrareviewOverageDialog`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 7 | 1 | object function property | `onProceed` |
| 8 | 1 | object function property | `onCancel` |
| 10 | 0 | export function | `UltrareviewOverageDialog` |

### `commands/rewind/index.ts`

- Source: `restored-src/src/commands/rewind/index.ts`
- Lines: 13
- Role: Inference: slash command implementation or command registry support for commands/rewind.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `rewind` |
| 10 | 1 | object function property | `load` |
| 13 | 0 | export default | `default` |

### `commands/rewind/rewind.ts`

- Source: `restored-src/src/commands/rewind/rewind.ts`
- Lines: 13
- Role: Inference: slash command implementation or command registry support for commands/rewind.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function | `call` |

### `commands/sandbox-toggle/index.ts`

- Source: `restored-src/src/commands/sandbox-toggle/index.ts`
- Lines: 50
- Role: Inference: slash command implementation or command registry support for commands/sandbox-toggle.
- Public surface: line 50 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `command` |
| 7 | 1 | get accessor | `description` |
| 39 | 1 | get accessor | `isHidden` |
| 47 | 1 | object function property | `load` |
| 50 | 0 | export default | `default` |

### `commands/sandbox-toggle/sandbox-toggle.tsx`

- Source: `restored-src/src/commands/sandbox-toggle/sandbox-toggle.tsx`
- Lines: 82
- Role: Inference: Ink/React UI surface for commands/sandbox-toggle.
- Public surface: line 10 `call`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export async function | `call` |

### `commands/security-review.ts`

- Source: `restored-src/src/commands/security-review.ts`
- Lines: 243
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 198 `default`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `SECURITY_REVIEW_MARKDOWN` |
| 198 | 0 | export default | `default` |
| 205 | 1 | method/function body | `getPromptWhileMarketplaceIsPrivate` |
| 219 | 3 | method/function body | `getAppState` |

### `commands/session/index.ts`

- Source: `restored-src/src/commands/session/index.ts`
- Lines: 16
- Role: Inference: slash command implementation or command registry support for commands/session.
- Public surface: line 16 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `session` |
| 9 | 1 | object function property | `isEnabled` |
| 10 | 1 | get accessor | `isHidden` |
| 13 | 1 | object function property | `load` |
| 16 | 0 | export default | `default` |

### `commands/session/session.tsx`

- Source: `restored-src/src/commands/session/session.tsx`
- Lines: 139
- Role: Inference: Ink/React UI surface for commands/session.
- Public surface: line 137 `call`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 12 | 1 | object function property | `onDone` |
| 14 | 0 | function | `SessionInfo` |
| 29 | 3 | async function constant | `generateQRCode` |
| 125 | 0 | function | `_temp4` |
| 128 | 0 | function | `_temp3` |
| 131 | 0 | function | `_temp2` |
| 134 | 0 | function | `_temp` |
| 137 | 0 | export async function constant | `call` |

### `commands/skills/index.ts`

- Source: `restored-src/src/commands/skills/index.ts`
- Lines: 10
- Role: Inference: slash command implementation or command registry support for commands/skills.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `skills` |
| 7 | 1 | object function property | `load` |
| 10 | 0 | export default | `default` |

### `commands/skills/skills.tsx`

- Source: `restored-src/src/commands/skills/skills.tsx`
- Lines: 7
- Role: Inference: Ink/React UI surface for commands/skills.
- Public surface: line 5 `call`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export async function | `call` |

### `commands/stats/index.ts`

- Source: `restored-src/src/commands/stats/index.ts`
- Lines: 10
- Role: Inference: slash command implementation or command registry support for commands/stats.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `stats` |
| 7 | 1 | object function property | `load` |
| 10 | 0 | export default | `default` |

### `commands/stats/stats.tsx`

- Source: `restored-src/src/commands/stats/stats.tsx`
- Lines: 6
- Role: Inference: Ink/React UI surface for commands/stats.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function constant | `call` |

### `commands/status/index.ts`

- Source: `restored-src/src/commands/status/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/status.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `status` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/status/status.tsx`

- Source: `restored-src/src/commands/status/status.tsx`
- Lines: 7
- Role: Inference: Ink/React UI surface for commands/status.
- Public surface: line 5 `call`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export async function | `call` |

### `commands/statusline.tsx`

- Source: `restored-src/src/commands/statusline.tsx`
- Lines: 23
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: No direct exported surface detected.
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `statusline` |

### `commands/stickers/index.ts`

- Source: `restored-src/src/commands/stickers/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/stickers.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `stickers` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/stickers/stickers.ts`

- Source: `restored-src/src/commands/stickers/stickers.ts`
- Lines: 16
- Role: Inference: slash command implementation or command registry support for commands/stickers.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function | `call` |

### `commands/tag/index.ts`

- Source: `restored-src/src/commands/tag/index.ts`
- Lines: 12
- Role: Inference: slash command implementation or command registry support for commands/tag.
- Public surface: line 12 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `tag` |
| 7 | 1 | object function property | `isEnabled` |
| 9 | 1 | object function property | `load` |
| 12 | 0 | export default | `default` |

### `commands/tag/tag.tsx`

- Source: `restored-src/src/commands/tag/tag.tsx`
- Lines: 214
- Role: Inference: Ink/React UI surface for commands/tag.
- Public surface: line 205 `call`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | function | `ConfirmRemoveTag` |
| 72 | 0 | function | `ToggleTagAndClose` |
| 181 | 0 | function | `ShowHelp` |
| 205 | 0 | export async function | `call` |

### `commands/tasks/index.ts`

- Source: `restored-src/src/commands/tasks/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/tasks.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `tasks` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/tasks/tasks.tsx`

- Source: `restored-src/src/commands/tasks/tasks.tsx`
- Lines: 7
- Role: Inference: Ink/React UI surface for commands/tasks.
- Public surface: line 5 `call`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export async function | `call` |

### `commands/terminalSetup/index.ts`

- Source: `restored-src/src/commands/terminalSetup/index.ts`
- Lines: 23
- Role: Inference: slash command implementation or command registry support for commands/terminalSetup.
- Public surface: line 23 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `NATIVE_CSIU_TERMINALS` |
| 12 | 0 | constant | `terminalSetup` |
| 20 | 1 | object function property | `load` |
| 23 | 0 | export default | `default` |

### `commands/terminalSetup/terminalSetup.tsx`

- Source: `restored-src/src/commands/terminalSetup/terminalSetup.tsx`
- Lines: 530
- Role: Inference: slash command implementation or command registry support for commands/terminalSetup.
- Public surface: line 47 `getNativeCSIuTerminalDisplayName`; line 73 `shouldOfferTerminalSetup`; line 79 `setupTerminal`; line 127 `isShiftEnterKeyBindingInstalled`; line 130 `hasUsedBackslashReturn`; line 133 `markBackslashReturnUsed`; line 142 `call`
- Internal dependencies: `relative` (15), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `EOL` |
| 26 | 0 | constant | `NATIVE_CSIU_TERMINALS` |
| 39 | 0 | function | `isVSCodeRemoteSSH` |
| 47 | 0 | export function | `getNativeCSIuTerminalDisplayName` |
| 65 | 0 | function | `formatPathLink` |
| 73 | 0 | export function | `shouldOfferTerminalSetup` |
| 79 | 0 | export async function | `setupTerminal` |
| 127 | 0 | export function | `isShiftEnterKeyBindingInstalled` |
| 130 | 0 | export function | `hasUsedBackslashReturn` |
| 133 | 0 | export function | `markBackslashReturnUsed` |
| 142 | 0 | export async function | `call` |
| 186 | 0 | type | `VSCodeKeybinding` |

### `commands/theme/index.ts`

- Source: `restored-src/src/commands/theme/index.ts`
- Lines: 10
- Role: Inference: slash command implementation or command registry support for commands/theme.
- Public surface: line 10 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `theme` |
| 7 | 1 | object function property | `load` |
| 10 | 0 | export default | `default` |

### `commands/theme/theme.tsx`

- Source: `restored-src/src/commands/theme/theme.tsx`
- Lines: 56
- Role: Inference: Ink/React UI surface for commands/theme.
- Public surface: line 54 `call`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 13 | 0 | function | `ThemePickerCommand` |
| 54 | 0 | export async function constant | `call` |

### `commands/thinkback-play/index.ts`

- Source: `restored-src/src/commands/thinkback-play/index.ts`
- Lines: 17
- Role: Inference: slash command implementation or command registry support for commands/thinkback-play.
- Public surface: line 17 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `thinkbackPlay` |
| 10 | 1 | object function property | `isEnabled` |
| 14 | 1 | object function property | `load` |
| 17 | 0 | export default | `default` |

### `commands/thinkback-play/thinkback-play.ts`

- Source: `restored-src/src/commands/thinkback-play/thinkback-play.ts`
- Lines: 43
- Role: Inference: slash command implementation or command registry support for commands/thinkback-play.
- Public surface: line 18 `call`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `INTERNAL_MARKETPLACE_NAME` |
| 8 | 0 | constant | `SKILL_NAME` |
| 10 | 0 | function | `getPluginId` |
| 18 | 0 | export async function | `call` |

### `commands/thinkback/index.ts`

- Source: `restored-src/src/commands/thinkback/index.ts`
- Lines: 13
- Role: Inference: slash command implementation or command registry support for commands/thinkback.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `thinkback` |
| 8 | 1 | object function property | `isEnabled` |
| 10 | 1 | object function property | `load` |
| 13 | 0 | export default | `default` |

### `commands/thinkback/thinkback.tsx`

- Source: `restored-src/src/commands/thinkback/thinkback.tsx`
- Lines: 553
- Role: Inference: Ink/React UI surface for commands/thinkback.
- Public surface: line 59 `playAnimation`; line 548 `call`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 28 | 0 | constant | `INTERNAL_MARKETPLACE_NAME` |
| 29 | 0 | constant | `INTERNAL_MARKETPLACE_REPO` |
| 30 | 0 | constant | `OFFICIAL_MARKETPLACE_REPO` |
| 31 | 0 | function | `getMarketplaceName` |
| 34 | 0 | function | `getMarketplaceRepo` |
| 37 | 0 | function | `getPluginId` |
| 40 | 0 | constant | `SKILL_NAME` |
| 59 | 0 | export async function | `playAnimation` |
| 138 | 0 | type | `InstallState` |
| 269 | 0 | type | `MenuAction` |
| 270 | 0 | type | `GenerativeAction` |
| 548 | 0 | export async function | `call` |

### `commands/ultraplan.tsx`

- Source: `restored-src/src/commands/ultraplan.tsx`
- Lines: 470
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 25 `CCR_TERMS_URL`; line 63 `buildUltraplanPrompt`; line 203 `stopUltraplan`; line 234 `launchUltraplan`; line 461 `default`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | constant | `ULTRAPLAN_TIMEOUT_MS` |
| 25 | 0 | export constant | `CCR_TERMS_URL` |
| 32 | 0 | function | `getUltraplanModel` |
| 46 | 0 | constant | `_rawPrompt` |
| 48 | 0 | function constant | `DEFAULT_INSTRUCTIONS` |
| 56 | 0 | constant | `ULTRAPLAN_INSTRUCTIONS` |
| 63 | 0 | export function | `buildUltraplanPrompt` |
| 74 | 0 | function | `startDetachedPoll` |
| 185 | 0 | function | `buildLaunchMessage` |
| 203 | 0 | export async function | `stopUltraplan` |
| 234 | 0 | export async function | `launchUltraplan` |
| 461 | 0 | export default | `default` |

### `commands/upgrade/index.ts`

- Source: `restored-src/src/commands/upgrade/index.ts`
- Lines: 16
- Role: Inference: slash command implementation or command registry support for commands/upgrade.
- Public surface: line 16 `default`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `upgrade` |
| 10 | 1 | object function property | `isEnabled` |
| 13 | 1 | object function property | `load` |
| 16 | 0 | export default | `default` |

### `commands/upgrade/upgrade.tsx`

- Source: `restored-src/src/commands/upgrade/upgrade.tsx`
- Lines: 37
- Role: Inference: React component or UI helper for commands/upgrade.
- Public surface: line 9 `call`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export async function | `call` |

### `commands/usage/index.ts`

- Source: `restored-src/src/commands/usage/index.ts`
- Lines: 9
- Role: Inference: slash command implementation or command registry support for commands/usage.
- Public surface: line 3 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export default | `default` |
| 8 | 1 | object function property | `load` |

### `commands/usage/usage.tsx`

- Source: `restored-src/src/commands/usage/usage.tsx`
- Lines: 6
- Role: Inference: Ink/React UI surface for commands/usage.
- Public surface: line 4 `call`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export async function constant | `call` |

### `commands/version.ts`

- Source: `restored-src/src/commands/version.ts`
- Lines: 22
- Role: Inference: slash command implementation or command registry support for commands.
- Public surface: line 22 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | async function constant | `call` |
| 12 | 0 | constant | `version` |
| 17 | 1 | object function property | `isEnabled` |
| 19 | 1 | object function property | `load` |
| 22 | 0 | export default | `default` |

### `commands/vim/index.ts`

- Source: `restored-src/src/commands/vim/index.ts`
- Lines: 11
- Role: Inference: slash command implementation or command registry support for commands/vim.
- Public surface: line 11 `default`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `command` |
| 8 | 1 | object function property | `load` |
| 11 | 0 | export default | `default` |

### `commands/vim/vim.ts`

- Source: `restored-src/src/commands/vim/vim.ts`
- Lines: 38
- Role: Inference: slash command implementation or command registry support for commands/vim.
- Public surface: line 8 `call`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 8 | 0 | export async function constant | `call` |

### `commands/voice/index.ts`

- Source: `restored-src/src/commands/voice/index.ts`
- Lines: 20
- Role: Inference: slash command implementation or command registry support for commands/voice.
- Public surface: line 20 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `voice` |
| 12 | 1 | object function property | `isEnabled` |
| 13 | 1 | get accessor | `isHidden` |
| 17 | 1 | object function property | `load` |
| 20 | 0 | export default | `default` |

### `commands/voice/voice.ts`

- Source: `restored-src/src/commands/voice/voice.ts`
- Lines: 150
- Role: Inference: slash command implementation or command registry support for commands/voice.
- Public surface: line 16 `call`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `LANG_HINT_MAX_SHOWS` |
| 16 | 0 | export async function constant | `call` |


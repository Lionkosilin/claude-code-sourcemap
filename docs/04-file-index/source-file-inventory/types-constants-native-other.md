# Source File Inventory: types-constants-native-other

## Purpose
List file roles, important anchors, and dependency groups for files in the `types-constants-native-other` group.

## Source Facts
- Files in this group: 155.
- Files with detected feature anchors: 155.
- Files with detected public surface: 154.
- Source lines in this group: 23929.

## Files

### `bootstrap/state.ts`

- Source: `restored-src/src/bootstrap/state.ts`
- Lines: 1758
- Role: Inference: tool implementation, tool UI, or tool registry support for bootstrap.
- Public surface: line 37 `ChannelEntry`; line 41 `AttributedCounter`; line 431 `getSessionId`; line 435 `regenerateSessionId`; line 452 `getParentSessionId`; line 468 `switchSession`; line 489 `onSessionSwitch`; line 496 `getSessionProjectDir`; line 500 `getOriginalCwd`; line 511 `getProjectRoot`; line 515 `setOriginalCwd`; line 523 `setProjectRoot`; plus 203 more
- Internal dependencies: `utils` (7), `types` (2), `entrypoints` (1), `tools` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 37 | 0 | export type | `ChannelEntry` |
| 41 | 0 | export type | `AttributedCounter` |
| 431 | 0 | export function | `getSessionId` |
| 435 | 0 | export function | `regenerateSessionId` |
| 452 | 0 | export function | `getParentSessionId` |
| 468 | 0 | export function | `switchSession` |
| 489 | 0 | export constant | `onSessionSwitch` |
| 496 | 0 | export function | `getSessionProjectDir` |
| 500 | 0 | export function | `getOriginalCwd` |
| 511 | 0 | export function | `getProjectRoot` |
| 1280 | 0 | export type | `SessionCronTask` |
| 1502 | 0 | export type | `InvokedSkillInfo` |

### `constants/apiLimits.ts`

- Source: `restored-src/src/constants/apiLimits.ts`
- Lines: 94
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 22 `API_IMAGE_MAX_BASE64_SIZE`; line 29 `IMAGE_TARGET_RAW_SIZE`; line 42 `IMAGE_MAX_WIDTH`; line 43 `IMAGE_MAX_HEIGHT`; line 54 `PDF_TARGET_RAW_SIZE`; line 59 `API_PDF_MAX_PAGES`; line 66 `PDF_EXTRACT_SIZE_THRESHOLD`; line 72 `PDF_MAX_EXTRACT_SIZE`; line 77 `PDF_MAX_PAGES_PER_READ`; line 83 `PDF_AT_MENTION_INLINE_THRESHOLD`; line 94 `API_MAX_MEDIA_PER_REQUEST`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export constant | `API_IMAGE_MAX_BASE64_SIZE` |
| 29 | 0 | export function constant | `IMAGE_TARGET_RAW_SIZE` |
| 42 | 0 | export constant | `IMAGE_MAX_WIDTH` |
| 43 | 0 | export constant | `IMAGE_MAX_HEIGHT` |
| 54 | 0 | export constant | `PDF_TARGET_RAW_SIZE` |
| 59 | 0 | export constant | `API_PDF_MAX_PAGES` |
| 66 | 0 | export constant | `PDF_EXTRACT_SIZE_THRESHOLD` |
| 72 | 0 | export constant | `PDF_MAX_EXTRACT_SIZE` |
| 77 | 0 | export constant | `PDF_MAX_PAGES_PER_READ` |
| 83 | 0 | export constant | `PDF_AT_MENTION_INLINE_THRESHOLD` |
| 94 | 0 | export constant | `API_MAX_MEDIA_PER_REQUEST` |

### `constants/betas.ts`

- Source: `restored-src/src/constants/betas.ts`
- Lines: 52
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 3 `CLAUDE_CODE_20250219_BETA_HEADER`; line 4 `INTERLEAVED_THINKING_BETA_HEADER`; line 6 `CONTEXT_1M_BETA_HEADER`; line 7 `CONTEXT_MANAGEMENT_BETA_HEADER`; line 8 `STRUCTURED_OUTPUTS_BETA_HEADER`; line 9 `WEB_SEARCH_BETA_HEADER`; line 13 `TOOL_SEARCH_BETA_HEADER_1P`; line 14 `TOOL_SEARCH_BETA_HEADER_3P`; line 15 `EFFORT_BETA_HEADER`; line 16 `TASK_BUDGETS_BETA_HEADER`; line 17 `PROMPT_CACHING_SCOPE_BETA_HEADER`; line 19 `FAST_MODE_BETA_HEADER`; plus 8 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `CLAUDE_CODE_20250219_BETA_HEADER` |
| 4 | 0 | export constant | `INTERLEAVED_THINKING_BETA_HEADER` |
| 6 | 0 | export constant | `CONTEXT_1M_BETA_HEADER` |
| 7 | 0 | export constant | `CONTEXT_MANAGEMENT_BETA_HEADER` |
| 8 | 0 | export constant | `STRUCTURED_OUTPUTS_BETA_HEADER` |
| 9 | 0 | export constant | `WEB_SEARCH_BETA_HEADER` |
| 13 | 0 | export constant | `TOOL_SEARCH_BETA_HEADER_1P` |
| 14 | 0 | export constant | `TOOL_SEARCH_BETA_HEADER_3P` |
| 15 | 0 | export constant | `EFFORT_BETA_HEADER` |
| 16 | 0 | export constant | `TASK_BUDGETS_BETA_HEADER` |
| 17 | 0 | export constant | `PROMPT_CACHING_SCOPE_BETA_HEADER` |
| 19 | 0 | export constant | `FAST_MODE_BETA_HEADER` |

### `constants/common.ts`

- Source: `restored-src/src/constants/common.ts`
- Lines: 33
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 4 `getLocalISODate`; line 24 `getSessionStartDate`; line 28 `getLocalMonthYear`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `getLocalISODate` |
| 24 | 0 | export function constant | `getSessionStartDate` |
| 28 | 0 | export function | `getLocalMonthYear` |

### `constants/cyberRiskInstruction.ts`

- Source: `restored-src/src/constants/cyberRiskInstruction.ts`
- Lines: 24
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 24 `CYBER_RISK_INSTRUCTION`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export constant | `CYBER_RISK_INSTRUCTION` |

### `constants/errorIds.ts`

- Source: `restored-src/src/constants/errorIds.ts`
- Lines: 15
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 15 `E_TOOL_USE_SUMMARY_GENERATION_FAILED`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export constant | `E_TOOL_USE_SUMMARY_GENERATION_FAILED` |

### `constants/figures.ts`

- Source: `restored-src/src/constants/figures.ts`
- Lines: 45
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 4 `BLACK_CIRCLE`; line 5 `BULLET_OPERATOR`; line 6 `TEARDROP_ASTERISK`; line 7 `UP_ARROW`; line 8 `DOWN_ARROW`; line 9 `LIGHTNING_BOLT`; line 10 `EFFORT_LOW`; line 11 `EFFORT_MEDIUM`; line 12 `EFFORT_HIGH`; line 13 `EFFORT_MAX`; line 16 `PLAY_ICON`; line 17 `PAUSE_ICON`; plus 13 more
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `BLACK_CIRCLE` |
| 5 | 0 | export constant | `BULLET_OPERATOR` |
| 6 | 0 | export constant | `TEARDROP_ASTERISK` |
| 7 | 0 | export constant | `UP_ARROW` |
| 8 | 0 | export constant | `DOWN_ARROW` |
| 9 | 0 | export constant | `LIGHTNING_BOLT` |
| 10 | 0 | export constant | `EFFORT_LOW` |
| 11 | 0 | export constant | `EFFORT_MEDIUM` |
| 12 | 0 | export constant | `EFFORT_HIGH` |
| 13 | 0 | export constant | `EFFORT_MAX` |
| 16 | 0 | export constant | `PLAY_ICON` |
| 17 | 0 | export constant | `PAUSE_ICON` |

### `constants/files.ts`

- Source: `restored-src/src/constants/files.ts`
- Lines: 156
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 5 `BINARY_EXTENSIONS`; line 117 `hasBinaryExtension`; line 131 `isBinaryContent`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export constant | `BINARY_EXTENSIONS` |
| 117 | 0 | export function | `hasBinaryExtension` |
| 125 | 0 | constant | `BINARY_CHECK_SIZE` |
| 131 | 0 | export function | `isBinaryContent` |

### `constants/github-app.ts`

- Source: `restored-src/src/constants/github-app.ts`
- Lines: 144
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 1 `PR_TITLE`; line 3 `GITHUB_ACTION_SETUP_DOCS_URL`; line 6 `WORKFLOW_CONTENT`; line 58 `PR_BODY`; line 100 `CODE_REVIEW_PLUGIN_WORKFLOW_CONTENT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `PR_TITLE` |
| 3 | 0 | export constant | `GITHUB_ACTION_SETUP_DOCS_URL` |
| 6 | 0 | export constant | `WORKFLOW_CONTENT` |
| 58 | 0 | export constant | `PR_BODY` |
| 100 | 0 | export constant | `CODE_REVIEW_PLUGIN_WORKFLOW_CONTENT` |

### `constants/keys.ts`

- Source: `restored-src/src/constants/keys.ts`
- Lines: 11
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 5 `getGrowthBookClientKey`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `getGrowthBookClientKey` |

### `constants/messages.ts`

- Source: `restored-src/src/constants/messages.ts`
- Lines: 1
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 1 `NO_CONTENT_MESSAGE`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `NO_CONTENT_MESSAGE` |

### `constants/oauth.ts`

- Source: `restored-src/src/constants/oauth.ts`
- Lines: 234
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 18 `fileSuffixForOauthConfig`; line 33 `CLAUDE_AI_INFERENCE_SCOPE`; line 34 `CLAUDE_AI_PROFILE_SCOPE`; line 36 `OAUTH_BETA_HEADER`; line 39 `CONSOLE_OAUTH_SCOPES`; line 45 `CLAUDE_AI_OAUTH_SCOPES`; line 56 `ALL_OAUTH_SCOPES`; line 113 `MCP_CLIENT_METADATA_URL`; line 186 `getOauthConfig`
- Internal dependencies: `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `OauthConfigType` |
| 6 | 0 | function | `getOauthConfigType` |
| 18 | 0 | export function | `fileSuffixForOauthConfig` |
| 33 | 0 | export constant | `CLAUDE_AI_INFERENCE_SCOPE` |
| 34 | 0 | export constant | `CLAUDE_AI_PROFILE_SCOPE` |
| 36 | 0 | export constant | `OAUTH_BETA_HEADER` |
| 39 | 0 | export constant | `CONSOLE_OAUTH_SCOPES` |
| 45 | 0 | export constant | `CLAUDE_AI_OAUTH_SCOPES` |
| 56 | 0 | export constant | `ALL_OAUTH_SCOPES` |
| 60 | 0 | type | `OauthConfig` |
| 113 | 0 | export constant | `MCP_CLIENT_METADATA_URL` |
| 186 | 0 | export function | `getOauthConfig` |

### `constants/outputStyles.ts`

- Source: `restored-src/src/constants/outputStyles.ts`
- Lines: 216
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 11 `OutputStyleConfig`; line 25 `OutputStyles`; line 39 `DEFAULT_OUTPUT_STYLE_NAME`; line 41 `OUTPUT_STYLE_CONFIG`; line 137 `getAllOutputStyles`; line 177 `clearAllOutputStylesCache`; line 181 `getOutputStyleConfig`; line 213 `hasCustomOutputStyle`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `OutputStyleConfig` |
| 25 | 0 | export type | `OutputStyles` |
| 30 | 0 | constant | `EXPLANATORY_FEATURE_PROMPT` |
| 39 | 0 | export constant | `DEFAULT_OUTPUT_STYLE_NAME` |
| 41 | 0 | export constant | `OUTPUT_STYLE_CONFIG` |
| 137 | 0 | export function constant | `getAllOutputStyles` |
| 177 | 0 | export function | `clearAllOutputStylesCache` |
| 181 | 0 | export async function | `getOutputStyleConfig` |
| 207 | 1 | function constant | `outputStyle` |
| 213 | 0 | export function | `hasCustomOutputStyle` |

### `constants/product.ts`

- Source: `restored-src/src/constants/product.ts`
- Lines: 76
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 1 `PRODUCT_URL`; line 4 `CLAUDE_AI_BASE_URL`; line 5 `CLAUDE_AI_STAGING_BASE_URL`; line 6 `CLAUDE_AI_LOCAL_BASE_URL`; line 12 `isRemoteSessionStaging`; line 26 `isRemoteSessionLocal`; line 39 `getClaudeAiBaseUrl`; line 65 `getRemoteSessionUrl`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `PRODUCT_URL` |
| 4 | 0 | export constant | `CLAUDE_AI_BASE_URL` |
| 5 | 0 | export constant | `CLAUDE_AI_STAGING_BASE_URL` |
| 6 | 0 | export constant | `CLAUDE_AI_LOCAL_BASE_URL` |
| 12 | 0 | export function | `isRemoteSessionStaging` |
| 26 | 0 | export function | `isRemoteSessionLocal` |
| 39 | 0 | export function | `getClaudeAiBaseUrl` |
| 65 | 0 | export function | `getRemoteSessionUrl` |

### `constants/prompts.ts`

- Source: `restored-src/src/constants/prompts.ts`
- Lines: 914
- Role: Inference: tool implementation, tool UI, or tool registry support for constants.
- Public surface: line 102 `CLAUDE_CODE_DOCS_MAP_URL`; line 114 `SYSTEM_PROMPT_DYNAMIC_BOUNDARY`; line 167 `prependBullets`; line 444 `getSystemPrompt`; line 606 `computeEnvInfo`; line 651 `computeSimpleEnvInfo`; line 745 `getUnameSR`; line 758 `DEFAULT_AGENT_PROMPT`; line 760 `enhanceSystemPromptWithEnvDetails`; line 797 `getScratchpadInstructions`
- Internal dependencies: `relative` (40), `tools` (4), `commands.js` (1), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 66 | 0 | constant | `getCachedMCConfigForFRC` |
| 72 | 0 | constant | `proactiveModule` |
| 102 | 0 | export constant | `CLAUDE_CODE_DOCS_MAP_URL` |
| 114 | 0 | export constant | `SYSTEM_PROMPT_DYNAMIC_BOUNDARY` |
| 167 | 0 | export function | `prependBullets` |
| 444 | 0 | export async function | `getSystemPrompt` |
| 606 | 0 | export async function | `computeEnvInfo` |
| 651 | 0 | export async function | `computeSimpleEnvInfo` |
| 745 | 0 | export function | `getUnameSR` |
| 758 | 0 | export constant | `DEFAULT_AGENT_PROMPT` |
| 760 | 0 | export async function | `enhanceSystemPromptWithEnvDetails` |
| 797 | 0 | export function | `getScratchpadInstructions` |

### `constants/spinnerVerbs.ts`

- Source: `restored-src/src/constants/spinnerVerbs.ts`
- Lines: 204
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 3 `getSpinnerVerbs`; line 16 `SPINNER_VERBS`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `getSpinnerVerbs` |
| 16 | 0 | export constant | `SPINNER_VERBS` |

### `constants/system.ts`

- Source: `restored-src/src/constants/system.ts`
- Lines: 95
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 20 `CLISyspromptPrefix`; line 26 `CLI_SYSPROMPT_PREFIXES`; line 30 `getCLISyspromptPrefix`; line 73 `getAttributionHeader`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `DEFAULT_PREFIX` |
| 11 | 0 | constant | `AGENT_SDK_CLAUDE_CODE_PRESET_PREFIX` |
| 12 | 0 | constant | `AGENT_SDK_PREFIX` |
| 14 | 0 | constant | `CLI_SYSPROMPT_PREFIX_VALUES` |
| 20 | 0 | export type | `CLISyspromptPrefix` |
| 26 | 0 | export constant | `CLI_SYSPROMPT_PREFIXES` |
| 30 | 0 | export function | `getCLISyspromptPrefix` |
| 52 | 0 | function | `isAttributionHeaderEnabled` |
| 73 | 0 | export function | `getAttributionHeader` |

### `constants/systemPromptSections.ts`

- Source: `restored-src/src/constants/systemPromptSections.ts`
- Lines: 68
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 20 `systemPromptSection`; line 32 `DANGEROUS_uncachedSystemPromptSection`; line 43 `resolveSystemPromptSections`; line 65 `clearSystemPromptSections`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `ComputeFn` |
| 10 | 0 | type | `SystemPromptSection` |
| 20 | 0 | export function | `systemPromptSection` |
| 32 | 0 | export function | `DANGEROUS_uncachedSystemPromptSection` |
| 43 | 0 | export async function | `resolveSystemPromptSections` |
| 65 | 0 | export function | `clearSystemPromptSections` |

### `constants/toolLimits.ts`

- Source: `restored-src/src/constants/toolLimits.ts`
- Lines: 56
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 13 `DEFAULT_MAX_RESULT_SIZE_CHARS`; line 22 `MAX_TOOL_RESULT_TOKENS`; line 28 `BYTES_PER_TOKEN`; line 33 `MAX_TOOL_RESULT_BYTES`; line 49 `MAX_TOOL_RESULTS_PER_MESSAGE_CHARS`; line 56 `TOOL_SUMMARY_MAX_LENGTH`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export constant | `DEFAULT_MAX_RESULT_SIZE_CHARS` |
| 22 | 0 | export constant | `MAX_TOOL_RESULT_TOKENS` |
| 28 | 0 | export constant | `BYTES_PER_TOKEN` |
| 33 | 0 | export constant | `MAX_TOOL_RESULT_BYTES` |
| 49 | 0 | export constant | `MAX_TOOL_RESULTS_PER_MESSAGE_CHARS` |
| 56 | 0 | export constant | `TOOL_SUMMARY_MAX_LENGTH` |

### `constants/tools.ts`

- Source: `restored-src/src/constants/tools.ts`
- Lines: 112
- Role: Inference: tool implementation, tool UI, or tool registry support for constants.
- Public surface: line 36 `ALL_AGENT_DISALLOWED_TOOLS`; line 48 `CUSTOM_AGENT_DISALLOWED_TOOLS`; line 55 `ASYNC_AGENT_ALLOWED_TOOLS`; line 77 `IN_PROCESS_TEAMMATE_ALLOWED_TOOLS`; line 107 `COORDINATOR_MODE_ALLOWED_TOOLS`
- Internal dependencies: `relative` (28)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | export constant | `ALL_AGENT_DISALLOWED_TOOLS` |
| 48 | 0 | export constant | `CUSTOM_AGENT_DISALLOWED_TOOLS` |
| 55 | 0 | export constant | `ASYNC_AGENT_ALLOWED_TOOLS` |
| 77 | 0 | export constant | `IN_PROCESS_TEAMMATE_ALLOWED_TOOLS` |
| 107 | 0 | export constant | `COORDINATOR_MODE_ALLOWED_TOOLS` |

### `constants/turnCompletionVerbs.ts`

- Source: `restored-src/src/constants/turnCompletionVerbs.ts`
- Lines: 12
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 3 `TURN_COMPLETION_VERBS`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export constant | `TURN_COMPLETION_VERBS` |

### `constants/xml.ts`

- Source: `restored-src/src/constants/xml.ts`
- Lines: 86
- Role: Inference: constants or product configuration values for constants.
- Public surface: line 2 `COMMAND_NAME_TAG`; line 3 `COMMAND_MESSAGE_TAG`; line 4 `COMMAND_ARGS_TAG`; line 8 `BASH_INPUT_TAG`; line 9 `BASH_STDOUT_TAG`; line 10 `BASH_STDERR_TAG`; line 11 `LOCAL_COMMAND_STDOUT_TAG`; line 12 `LOCAL_COMMAND_STDERR_TAG`; line 13 `LOCAL_COMMAND_CAVEAT_TAG`; line 16 `TERMINAL_OUTPUT_TAGS`; line 25 `TICK_TAG`; line 28 `TASK_NOTIFICATION_TAG`; plus 21 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | export constant | `COMMAND_NAME_TAG` |
| 3 | 0 | export constant | `COMMAND_MESSAGE_TAG` |
| 4 | 0 | export constant | `COMMAND_ARGS_TAG` |
| 8 | 0 | export constant | `BASH_INPUT_TAG` |
| 9 | 0 | export constant | `BASH_STDOUT_TAG` |
| 10 | 0 | export constant | `BASH_STDERR_TAG` |
| 11 | 0 | export constant | `LOCAL_COMMAND_STDOUT_TAG` |
| 12 | 0 | export constant | `LOCAL_COMMAND_STDERR_TAG` |
| 13 | 0 | export constant | `LOCAL_COMMAND_CAVEAT_TAG` |
| 16 | 0 | export constant | `TERMINAL_OUTPUT_TAGS` |
| 25 | 0 | export constant | `TICK_TAG` |
| 28 | 0 | export constant | `TASK_NOTIFICATION_TAG` |

### `keybindings/defaultBindings.ts`

- Source: `restored-src/src/keybindings/defaultBindings.ts`
- Lines: 340
- Role: Inference: exports `DEFAULT_BINDINGS` for keybindings.
- Public surface: line 32 `DEFAULT_BINDINGS`
- Internal dependencies: `relative` (3), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `IMAGE_PASTE_KEY` |
| 21 | 0 | constant | `SUPPORTS_TERMINAL_VT_MODE` |
| 30 | 0 | constant | `MODE_CYCLE_KEY` |
| 32 | 0 | export constant | `DEFAULT_BINDINGS` |

### `keybindings/KeybindingContext.tsx`

- Source: `restored-src/src/keybindings/KeybindingContext.tsx`
- Lines: 242
- Role: Inference: Ink/React UI surface for keybindings.
- Public surface: line 59 `KeybindingProvider`; line 184 `useKeybindingContext`; line 196 `useOptionalKeybindingContext`; line 215 `useRegisterKeybindingContext`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `HandlerRegistration` |
| 11 | 1 | object function property | `handler` |
| 13 | 0 | type | `KeybindingContextValue` |
| 15 | 1 | object function property | `resolve` |
| 18 | 1 | object function property | `setPendingChord` |
| 44 | 0 | constant | `KeybindingContext` |
| 45 | 0 | type | `ProviderProps` |
| 59 | 0 | export function | `KeybindingProvider` |
| 183 | 0 | function | `_temp` |
| 184 | 0 | export function | `useKeybindingContext` |
| 196 | 0 | export function | `useOptionalKeybindingContext` |
| 215 | 0 | export function | `useRegisterKeybindingContext` |

### `keybindings/KeybindingProviderSetup.tsx`

- Source: `restored-src/src/keybindings/KeybindingProviderSetup.tsx`
- Lines: 307
- Role: Inference: Ink/React UI surface for keybindings.
- Public surface: line 119 `KeybindingSetup`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | constant | `CHORD_TIMEOUT_MS` |
| 31 | 0 | type | `Props` |
| 59 | 0 | function | `useKeybindingWarnings` |
| 113 | 0 | function | `_temp2` |
| 116 | 0 | function | `_temp` |
| 119 | 0 | export function | `KeybindingSetup` |
| 149 | 2 | object function property | `handler` |
| 188 | 1 | method/function body | `useEffect` |
| 221 | 0 | type | `HandlerRegistration` |
| 224 | 1 | object function property | `handler` |
| 226 | 0 | function | `ChordInterceptor` |

### `keybindings/loadUserBindings.ts`

- Source: `restored-src/src/keybindings/loadUserBindings.ts`
- Lines: 472
- Role: Inference: exports `isKeybindingCustomizationEnabled`, `KeybindingsLoadResult`, `getKeybindingsPath`, `loadKeybindings` for keybindings.
- Public surface: line 41 `isKeybindingCustomizationEnabled`; line 61 `KeybindingsLoadResult`; line 115 `getKeybindingsPath`; line 133 `loadKeybindings`; line 243 `loadKeybindingsSync`; line 259 `loadKeybindingsSyncWithWarnings`; line 353 `initializeKeybindingWatcher`; line 409 `disposeKeybindingWatcher`; line 422 `subscribeToKeybindingChanges`; line 454 `getCachedKeybindingWarnings`; line 461 `resetKeybindingLoaderForTesting`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 41 | 0 | export function | `isKeybindingCustomizationEnabled` |
| 51 | 0 | constant | `FILE_STABILITY_THRESHOLD_MS` |
| 61 | 0 | export type | `KeybindingsLoadResult` |
| 115 | 0 | export function | `getKeybindingsPath` |
| 133 | 0 | export async function | `loadKeybindings` |
| 243 | 0 | export function | `loadKeybindingsSync` |
| 259 | 0 | export function | `loadKeybindingsSyncWithWarnings` |
| 353 | 0 | export async function | `initializeKeybindingWatcher` |
| 409 | 0 | export function | `disposeKeybindingWatcher` |
| 422 | 0 | export constant | `subscribeToKeybindingChanges` |
| 454 | 0 | export function | `getCachedKeybindingWarnings` |
| 461 | 0 | export function | `resetKeybindingLoaderForTesting` |

### `keybindings/match.ts`

- Source: `restored-src/src/keybindings/match.ts`
- Lines: 120
- Role: Inference: exports `getKeyName`, `matchesKeystroke`, `matchesBinding` for keybindings.
- Public surface: line 29 `getKeyName`; line 86 `matchesKeystroke`; line 111 `matchesBinding`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `InkModifiers` |
| 15 | 0 | function | `getInkModifiers` |
| 29 | 0 | export function | `getKeyName` |
| 60 | 0 | function | `modifiersMatch` |
| 86 | 0 | export function | `matchesKeystroke` |
| 111 | 0 | export function | `matchesBinding` |

### `keybindings/parser.ts`

- Source: `restored-src/src/keybindings/parser.ts`
- Lines: 203
- Role: Inference: exports `parseKeystroke`, `parseChord`, `keystrokeToString`, `chordToString` for keybindings.
- Public surface: line 13 `parseKeystroke`; line 80 `parseChord`; line 89 `keystrokeToString`; line 143 `chordToString`; line 157 `keystrokeToDisplayString`; line 181 `chordToDisplayString`; line 191 `parseBindings`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `parseKeystroke` |
| 80 | 0 | export function | `parseChord` |
| 89 | 0 | export function | `keystrokeToString` |
| 105 | 0 | function | `keyToDisplayName` |
| 143 | 0 | export function | `chordToString` |
| 151 | 0 | type | `DisplayPlatform` |
| 157 | 0 | export function | `keystrokeToDisplayString` |
| 181 | 0 | export function | `chordToDisplayString` |
| 191 | 0 | export function | `parseBindings` |

### `keybindings/reservedShortcuts.ts`

- Source: `restored-src/src/keybindings/reservedShortcuts.ts`
- Lines: 127
- Role: Inference: exports `ReservedShortcut`, `NON_REBINDABLE`, `TERMINAL_RESERVED`, `MACOS_RESERVED` for keybindings.
- Public surface: line 7 `ReservedShortcut`; line 16 `NON_REBINDABLE`; line 43 `TERMINAL_RESERVED`; line 59 `MACOS_RESERVED`; line 73 `getReservedShortcuts`; line 91 `normalizeKeyForComparison`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `ReservedShortcut` |
| 16 | 0 | export constant | `NON_REBINDABLE` |
| 43 | 0 | export constant | `TERMINAL_RESERVED` |
| 59 | 0 | export constant | `MACOS_RESERVED` |
| 73 | 0 | export function | `getReservedShortcuts` |
| 91 | 0 | export function | `normalizeKeyForComparison` |
| 95 | 0 | function | `normalizeStep` |

### `keybindings/resolver.ts`

- Source: `restored-src/src/keybindings/resolver.ts`
- Lines: 244
- Role: Inference: exports `ResolveResult`, `ChordResolveResult`, `resolveKey`, `getBindingDisplayText` for keybindings.
- Public surface: line 10 `ResolveResult`; line 15 `ChordResolveResult`; line 32 `resolveKey`; line 67 `getBindingDisplayText`; line 107 `keystrokesEqual`; line 166 `resolveKeyWithChordState`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `ResolveResult` |
| 15 | 0 | export type | `ChordResolveResult` |
| 32 | 0 | export function | `resolveKey` |
| 67 | 0 | export function | `getBindingDisplayText` |
| 82 | 0 | function | `buildKeystroke` |
| 107 | 0 | export function | `keystrokesEqual` |
| 123 | 0 | function | `chordPrefixMatches` |
| 140 | 0 | function | `chordExactlyMatches` |
| 166 | 0 | export function | `resolveKeyWithChordState` |

### `keybindings/schema.ts`

- Source: `restored-src/src/keybindings/schema.ts`
- Lines: 236
- Role: Inference: exports `KEYBINDING_CONTEXTS`, `KEYBINDING_ACTIONS`, `KeybindingBlockSchema`, `KeybindingsSchema` for keybindings.
- Public surface: line 12 `KEYBINDING_CONTEXTS`; line 64 `KEYBINDING_ACTIONS`; line 177 `KeybindingBlockSchema`; line 214 `KeybindingsSchema`; line 234 `KeybindingsSchemaType`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export constant | `KEYBINDING_CONTEXTS` |
| 64 | 0 | export constant | `KEYBINDING_ACTIONS` |
| 177 | 0 | export constant | `KeybindingBlockSchema` |
| 214 | 0 | export constant | `KeybindingsSchema` |
| 234 | 0 | export type | `KeybindingsSchemaType` |

### `keybindings/shortcutFormat.ts`

- Source: `restored-src/src/keybindings/shortcutFormat.ts`
- Lines: 63
- Role: Inference: exports `getShortcutDisplay` for keybindings.
- Public surface: line 38 `getShortcutDisplay`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 19 | 0 | constant | `LOGGED_FALLBACKS` |
| 38 | 0 | export function | `getShortcutDisplay` |

### `keybindings/template.ts`

- Source: `restored-src/src/keybindings/template.ts`
- Lines: 52
- Role: Inference: exports `generateKeybindingsTemplate` for keybindings.
- Public surface: line 40 `generateKeybindingsTemplate`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | function | `filterReservedShortcuts` |
| 40 | 0 | export function | `generateKeybindingsTemplate` |

### `keybindings/useKeybinding.ts`

- Source: `restored-src/src/keybindings/useKeybinding.ts`
- Lines: 196
- Role: Inference: Ink/React UI surface for keybindings.
- Public surface: line 33 `useKeybinding`; line 113 `useKeybindings`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Options` |
| 33 | 0 | export function | `useKeybinding` |
| 42 | 1 | method/function body | `useEffect` |
| 113 | 0 | export function | `useKeybindings` |
| 128 | 1 | method/function body | `useEffect` |

### `keybindings/useShortcutDisplay.ts`

- Source: `restored-src/src/keybindings/useShortcutDisplay.ts`
- Lines: 59
- Role: Inference: React component or UI helper for keybindings.
- Public surface: line 29 `useShortcutDisplay`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 0 | export function | `useShortcutDisplay` |
| 42 | 1 | method/function body | `useEffect` |

### `keybindings/validate.ts`

- Source: `restored-src/src/keybindings/validate.ts`
- Lines: 498
- Role: Inference: exports `KeybindingWarningType`, `KeybindingWarning`, `checkDuplicateKeysInJson`, `validateUserConfig` for keybindings.
- Public surface: line 16 `KeybindingWarningType`; line 26 `KeybindingWarning`; line 258 `checkDuplicateKeysInJson`; line 312 `validateUserConfig`; line 336 `checkDuplicates`; line 373 `checkReservedShortcuts`; line 425 `validateBindings`; line 456 `formatWarning`; line 470 `formatWarnings`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export type | `KeybindingWarningType` |
| 26 | 0 | export type | `KeybindingWarning` |
| 39 | 0 | function | `isKeybindingBlock` |
| 52 | 0 | function | `isKeybindingBlockArray` |
| 60 | 0 | constant | `VALID_CONTEXTS` |
| 258 | 0 | export function | `checkDuplicateKeysInJson` |
| 312 | 0 | export function | `validateUserConfig` |
| 336 | 0 | export function | `checkDuplicates` |
| 373 | 0 | export function | `checkReservedShortcuts` |
| 425 | 0 | export function | `validateBindings` |
| 456 | 0 | export function | `formatWarning` |
| 470 | 0 | export function | `formatWarnings` |

### `migrations/migrateAutoUpdatesToSettings.ts`

- Source: `restored-src/src/migrations/migrateAutoUpdatesToSettings.ts`
- Lines: 61
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 13 `migrateAutoUpdatesToSettings`
- Internal dependencies: `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `migrateAutoUpdatesToSettings` |

### `migrations/migrateBypassPermissionsAcceptedToSettings.ts`

- Source: `restored-src/src/migrations/migrateBypassPermissionsAcceptedToSettings.ts`
- Lines: 40
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 14 `migrateBypassPermissionsAcceptedToSettings`
- Internal dependencies: `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export function | `migrateBypassPermissionsAcceptedToSettings` |

### `migrations/migrateEnableAllProjectMcpServersToSettings.ts`

- Source: `restored-src/src/migrations/migrateEnableAllProjectMcpServersToSettings.ts`
- Lines: 118
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 17 `migrateEnableAllProjectMcpServersToSettings`
- Internal dependencies: `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | export function | `migrateEnableAllProjectMcpServersToSettings` |

### `migrations/migrateFennecToOpus.ts`

- Source: `restored-src/src/migrations/migrateFennecToOpus.ts`
- Lines: 45
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 18 `migrateFennecToOpus`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `migrateFennecToOpus` |

### `migrations/migrateLegacyOpusToCurrent.ts`

- Source: `restored-src/src/migrations/migrateLegacyOpusToCurrent.ts`
- Lines: 57
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 29 `migrateLegacyOpusToCurrent`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 0 | export function | `migrateLegacyOpusToCurrent` |

### `migrations/migrateOpusToOpus1m.ts`

- Source: `restored-src/src/migrations/migrateOpusToOpus1m.ts`
- Lines: 43
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 24 `migrateOpusToOpus1m`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export function | `migrateOpusToOpus1m` |

### `migrations/migrateReplBridgeEnabledToRemoteControlAtStartup.ts`

- Source: `restored-src/src/migrations/migrateReplBridgeEnabledToRemoteControlAtStartup.ts`
- Lines: 22
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 10 `migrateReplBridgeEnabledToRemoteControlAtStartup`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `migrateReplBridgeEnabledToRemoteControlAtStartup` |
| 15 | 2 | function constant | `oldValue` |

### `migrations/migrateSonnet1mToSonnet45.ts`

- Source: `restored-src/src/migrations/migrateSonnet1mToSonnet45.ts`
- Lines: 48
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 25 `migrateSonnet1mToSonnet45`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | export function | `migrateSonnet1mToSonnet45` |

### `migrations/migrateSonnet45ToSonnet46.ts`

- Source: `restored-src/src/migrations/migrateSonnet45ToSonnet46.ts`
- Lines: 67
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 29 `migrateSonnet45ToSonnet46`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 29 | 0 | export function | `migrateSonnet45ToSonnet46` |

### `migrations/resetAutoModeOptInForDefaultOffer.ts`

- Source: `restored-src/src/migrations/resetAutoModeOptInForDefaultOffer.ts`
- Lines: 51
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 25 `resetAutoModeOptInForDefaultOffer`
- Internal dependencies: `relative` (4), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | export function | `resetAutoModeOptInForDefaultOffer` |

### `migrations/resetProToOpusDefault.ts`

- Source: `restored-src/src/migrations/resetProToOpusDefault.ts`
- Lines: 51
- Role: Inference: startup or settings migration helper for migrations.
- Public surface: line 7 `resetProToOpusDefault`
- Internal dependencies: `relative` (4), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `resetProToOpusDefault` |

### `moreright/useMoreRight.tsx`

- Source: `restored-src/src/moreright/useMoreRight.tsx`
- Lines: 25
- Role: Inference: exports `useMoreRight` for moreright.
- Public surface: line 9 `useMoreRight`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `M` |
| 9 | 0 | export function | `useMoreRight` |
| 11 | 1 | object function property | `setMessages` |
| 13 | 1 | object function property | `setInputValue` |
| 14 | 1 | object function property | `setToolJSX` |
| 16 | 1 | object function property | `onBeforeQuery` |
| 17 | 1 | object function property | `onTurnComplete` |
| 18 | 1 | object function property | `render` |
| 21 | 2 | object function property | `onBeforeQuery` |
| 22 | 2 | object function property | `onTurnComplete` |
| 23 | 2 | object function property | `render` |

### `native-ts/color-diff/index.ts`

- Source: `restored-src/src/native-ts/color-diff/index.ts`
- Lines: 999
- Role: Inference: exports `Hunk`, `SyntaxTheme`, `NativeModule`, `ColorDiff` for native-ts/color-diff.
- Public surface: line 52 `Hunk`; line 60 `SyntaxTheme`; line 65 `NativeModule`; line 842 `ColorDiff`; line 935 `ColorFile`; line 970 `getSyntaxTheme`; line 982 `getNativeModule`; line 988 `ColorDiffClass`; line 988 `ColorFileClass`; line 991 `__test`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | type | `HLJSApi` |
| 52 | 0 | export type | `Hunk` |
| 60 | 0 | export type | `SyntaxTheme` |
| 65 | 0 | export type | `NativeModule` |
| 75 | 0 | type | `Color` |
| 76 | 0 | type | `Style` |
| 77 | 0 | type | `Block` |
| 842 | 0 | export class | `ColorDiff` |
| 935 | 0 | export class | `ColorFile` |
| 970 | 0 | export function | `getSyntaxTheme` |
| 982 | 0 | export function | `getNativeModule` |
| 991 | 0 | export constant | `__test` |

### `native-ts/file-index/index.ts`

- Source: `restored-src/src/native-ts/file-index/index.ts`
- Lines: 370
- Role: Inference: exports `SearchResult`, `FileIndex`, `yieldToEventLoop`, `CHUNK_MS` for native-ts/file-index.
- Public surface: line 18 `SearchResult`; line 43 `FileIndex`; line 325 `yieldToEventLoop`; line 329 `CHUNK_MS`; line 369 `default`; line 370 `FileIndexType`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `SearchResult` |
| 24 | 0 | constant | `SCORE_MATCH` |
| 25 | 0 | constant | `BONUS_BOUNDARY` |
| 26 | 0 | constant | `BONUS_CAMEL` |
| 27 | 0 | constant | `BONUS_CONSECUTIVE` |
| 28 | 0 | constant | `BONUS_FIRST_CHAR` |
| 29 | 0 | constant | `PENALTY_GAP_START` |
| 30 | 0 | constant | `PENALTY_GAP_EXTENSION` |
| 32 | 0 | constant | `TOP_LEVEL_CACHE_LIMIT` |
| 43 | 0 | export class | `FileIndex` |
| 325 | 0 | export function | `yieldToEventLoop` |
| 369 | 0 | export default | `default` |

### `native-ts/yoga-layout/enums.ts`

- Source: `restored-src/src/native-ts/yoga-layout/enums.ts`
- Lines: 134
- Role: Inference: exports `Align`, `Align`, `BoxSizing`, `BoxSizing` for native-ts/yoga-layout.
- Public surface: line 7 `Align`; line 18 `Align`; line 20 `BoxSizing`; line 24 `BoxSizing`; line 26 `Dimension`; line 30 `Dimension`; line 32 `Direction`; line 37 `Direction`; line 39 `Display`; line 44 `Display`; line 46 `Edge`; line 57 `Edge`; plus 20 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export type | `Align` |
| 24 | 0 | export type | `BoxSizing` |
| 30 | 0 | export type | `Dimension` |
| 37 | 0 | export type | `Direction` |
| 44 | 0 | export type | `Display` |
| 57 | 0 | export type | `Edge` |
| 67 | 0 | export type | `Errata` |
| 72 | 0 | export type | `ExperimentalFeature` |
| 81 | 0 | export type | `FlexDirection` |
| 88 | 0 | export type | `Gutter` |
| 98 | 0 | export type | `Justify` |
| 105 | 0 | export type | `MeasureMode` |

### `native-ts/yoga-layout/index.ts`

- Source: `restored-src/src/native-ts/yoga-layout/index.ts`
- Lines: 2578
- Role: Inference: exports `Align`, `BoxSizing`, `Dimension`, `Direction` for native-ts/yoga-layout.
- Public surface: line 60 `Align`; line 60 `BoxSizing`; line 60 `Dimension`; line 60 `Direction`; line 60 `Display`; line 60 `Edge`; line 60 `Errata`; line 60 `ExperimentalFeature`; line 60 `FlexDirection`; line 60 `Gutter`; line 60 `Justify`; line 60 `MeasureMode`; plus 13 more
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 82 | 0 | export type | `Value` |
| 87 | 0 | constant | `UNDEFINED_VALUE` |
| 120 | 0 | type | `Layout` |
| 134 | 0 | type | `Style` |
| 349 | 0 | export type | `MeasureFunction` |
| 356 | 0 | export type | `Size` |
| 361 | 0 | export type | `Config` |
| 403 | 0 | export class | `Node` |
| 1044 | 0 | export function | `getYogaCounters` |
| 2548 | 0 | export type | `Yoga` |
| 2574 | 0 | export function | `loadYoga` |
| 2578 | 0 | export default | `default` |

### `query/config.ts`

- Source: `restored-src/src/query/config.ts`
- Lines: 46
- Role: Inference: exports `QueryConfig`, `buildQueryConfig` for query.
- Public surface: line 15 `QueryConfig`; line 29 `buildQueryConfig`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `QueryConfig` |
| 29 | 0 | export function | `buildQueryConfig` |

### `query/deps.ts`

- Source: `restored-src/src/query/deps.ts`
- Lines: 40
- Role: Inference: exports `QueryDeps`, `productionDeps` for query.
- Public surface: line 21 `QueryDeps`; line 33 `productionDeps`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export type | `QueryDeps` |
| 30 | 1 | object function property | `uuid` |
| 33 | 0 | export function | `productionDeps` |

### `query/stopHooks.ts`

- Source: `restored-src/src/query/stopHooks.ts`
- Lines: 473
- Role: Inference: tool implementation, tool UI, or tool registry support for query.
- Public surface: No direct exported surface detected.
- Internal dependencies: `relative` (23)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 42 | 0 | constant | `extractMemoriesModule` |
| 45 | 0 | constant | `jobClassifierModule` |
| 60 | 0 | type | `StopHookResult` |

### `query/tokenBudget.ts`

- Source: `restored-src/src/query/tokenBudget.ts`
- Lines: 93
- Role: Inference: exports `BudgetTracker`, `createBudgetTracker`, `TokenBudgetDecision`, `checkTokenBudget` for query.
- Public surface: line 6 `BudgetTracker`; line 13 `createBudgetTracker`; line 43 `TokenBudgetDecision`; line 45 `checkTokenBudget`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `COMPLETION_THRESHOLD` |
| 4 | 0 | constant | `DIMINISHING_THRESHOLD` |
| 6 | 0 | export type | `BudgetTracker` |
| 13 | 0 | export function | `createBudgetTracker` |
| 22 | 0 | type | `ContinueDecision` |
| 31 | 0 | type | `StopDecision` |
| 43 | 0 | export type | `TokenBudgetDecision` |
| 45 | 0 | export function | `checkTokenBudget` |

### `schemas/hooks.ts`

- Source: `restored-src/src/schemas/hooks.ts`
- Lines: 222
- Role: Inference: exports `HookCommandSchema`, `HookMatcherSchema`, `HooksSchema`, `HookCommand` for schemas.
- Public surface: line 176 `HookCommandSchema`; line 194 `HookMatcherSchema`; line 211 `HooksSchema`; line 216 `HookCommand`; line 217 `BashCommandHook`; line 218 `PromptHook`; line 219 `AgentHook`; line 220 `HttpHook`; line 221 `HookMatcher`; line 222 `HooksSettings`
- Internal dependencies: `relative` (2), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | constant | `IfConditionSchema` |
| 31 | 0 | function | `buildHookSchemas` |
| 176 | 0 | export constant | `HookCommandSchema` |
| 194 | 0 | export constant | `HookMatcherSchema` |
| 211 | 0 | export constant | `HooksSchema` |
| 216 | 0 | export type | `HookCommand` |
| 217 | 0 | export type | `BashCommandHook` |
| 218 | 0 | export type | `PromptHook` |
| 219 | 0 | export type | `AgentHook` |
| 220 | 0 | export type | `HttpHook` |
| 221 | 0 | export type | `HookMatcher` |
| 222 | 0 | export type | `HooksSettings` |

### `startup/agentMemorySnapshotUpdate.ts`

- Source: `restored-src/src/startup/agentMemorySnapshotUpdate.ts`
- Lines: 49
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 9 `processPendingAgentMemorySnapshotUpdate`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `AgentDefinition` |
| 9 | 0 | export async function | `processPendingAgentMemorySnapshotUpdate` |

### `startup/antMiscCommands.ts`

- Source: `restored-src/src/startup/antMiscCommands.ts`
- Lines: 107
- Role: Inference: exports `registerAntMiscCommands` for startup.
- Public surface: line 5 `registerAntMiscCommands`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `registerAntMiscCommands` |
| 8 | 2 | function constant | `validateLogId` |

### `startup/antVersionCommands.ts`

- Source: `restored-src/src/startup/antVersionCommands.ts`
- Lines: 28
- Role: Inference: exports `registerAntVersionCommands` for startup.
- Public surface: line 3 `registerAntVersionCommands`
- Internal dependencies: `cli` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `registerAntVersionCommands` |

### `startup/assistantViewerLaunch.ts`

- Source: `restored-src/src/startup/assistantViewerLaunch.ts`
- Lines: 181
- Role: Inference: exports `launchAssistantViewerSession` for startup.
- Public surface: line 22 `launchAssistantViewerSession`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `LaunchReplRoot` |
| 16 | 0 | type | `LaunchReplAppProps` |
| 17 | 0 | type | `LaunchReplProps` |
| 18 | 0 | type | `LaunchReplRenderAndRun` |
| 19 | 0 | type | `ExitWithError` |
| 20 | 0 | type | `ExitWithMessage` |
| 22 | 0 | export async function | `launchAssistantViewerSession` |
| 101 | 4 | object function property | `beforeExit` |
| 134 | 1 | function constant | `getAccessToken` |

### `startup/authCommands.ts`

- Source: `restored-src/src/startup/authCommands.ts`
- Lines: 42
- Role: Inference: exports `registerAuthCommands` for startup.
- Public surface: line 4 `registerAuthCommands`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `registerAuthCommands` |

### `startup/autoModeCommands.ts`

- Source: `restored-src/src/startup/autoModeCommands.ts`
- Lines: 34
- Role: Inference: exports `registerAutoModeCommands` for startup.
- Public surface: line 5 `registerAutoModeCommands`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `registerAutoModeCommands` |

### `startup/bridgeCommands.ts`

- Source: `restored-src/src/startup/bridgeCommands.ts`
- Lines: 35
- Role: Inference: exports `registerBridgeCommands` for startup.
- Public surface: line 4 `registerBridgeCommands`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `registerBridgeCommands` |

### `startup/channelFlags.ts`

- Source: `restored-src/src/startup/channelFlags.ts`
- Lines: 109
- Role: Inference: exports `prepareChannelFlags` for startup.
- Public surface: line 58 `prepareChannelFlags`
- Internal dependencies: `relative` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `ChannelEntry` |
| 9 | 0 | function | `parseChannelEntries` |
| 47 | 0 | function | `joinPluginIds` |
| 58 | 0 | export function | `prepareChannelFlags` |

### `startup/chicagoMcpSetup.ts`

- Source: `restored-src/src/startup/chicagoMcpSetup.ts`
- Lines: 43
- Role: Inference: exports `prepareChicagoMcpSetup` for startup.
- Public surface: line 8 `prepareChicagoMcpSetup`
- Internal dependencies: `relative` (5), `utils` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export async function | `prepareChicagoMcpSetup` |

### `startup/claudeInChromeSetup.ts`

- Source: `restored-src/src/startup/claudeInChromeSetup.ts`
- Lines: 99
- Role: Inference: exports `PreparedClaudeInChromeSetup`, `prepareClaudeInChromeSetup` for startup.
- Public surface: line 19 `PreparedClaudeInChromeSetup`; line 25 `prepareClaudeInChromeSetup`
- Internal dependencies: `relative` (7), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export type | `PreparedClaudeInChromeSetup` |
| 25 | 0 | export function | `prepareClaudeInChromeSetup` |
| 90 | 3 | method/function body | `logForDebugging` |

### `startup/cliAgentMerge.ts`

- Source: `restored-src/src/startup/cliAgentMerge.ts`
- Lines: 37
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 10 `mergeCliAgents`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AgentDefinition` |
| 3 | 1 | type | `AgentDefinitionsResult` |
| 10 | 0 | export function | `mergeCliAgents` |

### `startup/commandAgentJoin.ts`

- Source: `restored-src/src/startup/commandAgentJoin.ts`
- Lines: 49
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 11 `JoinedCommandsAndAgents`; line 17 `joinCommandsAndAgents`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AgentDefinitionsResult` |
| 11 | 0 | export type | `JoinedCommandsAndAgents` |
| 17 | 0 | export async function | `joinCommandsAndAgents` |

### `startup/commanderHelp.ts`

- Source: `restored-src/src/startup/commanderHelp.ts`
- Lines: 25
- Role: Inference: exports `createSortedHelpConfig` for startup.
- Public surface: line 11 `createSortedHelpConfig`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | type | `CommanderOptionLike` |
| 11 | 0 | export function | `createSortedHelpConfig` |
| 15 | 1 | function constant | `getOptionSortKey` |
| 22 | 2 | object function property | `compareOptions` |

### `startup/conditionalRootOptions.ts`

- Source: `restored-src/src/startup/conditionalRootOptions.ts`
- Lines: 69
- Role: Inference: exports `registerConditionalRootOptions` for startup.
- Public surface: line 5 `registerConditionalRootOptions`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `registerConditionalRootOptions` |

### `startup/continueConversationLaunch.ts`

- Source: `restored-src/src/startup/continueConversationLaunch.ts`
- Lines: 119
- Role: Inference: exports `launchContinueConversation` for startup.
- Public surface: line 16 `launchContinueConversation`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `LaunchRoot` |
| 9 | 0 | type | `LaunchAppProps` |
| 10 | 0 | type | `LaunchReplProps` |
| 11 | 0 | type | `RenderAndRun` |
| 12 | 0 | type | `ExitWithError` |
| 13 | 0 | type | `ResumeContext` |
| 14 | 0 | type | `MainThreadAgentDefinition` |
| 16 | 0 | export async function | `launchContinueConversation` |
| 38 | 1 | object function property | `activateProactive` |
| 39 | 1 | object function property | `activateBrief` |

### `startup/deferredPrefetches.ts`

- Source: `restored-src/src/startup/deferredPrefetches.ts`
- Lines: 98
- Role: Inference: exports `startDeferredPrefetches` for startup.
- Public surface: line 54 `startDeferredPrefetches`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | function | `prefetchSystemContextIfSafe` |
| 54 | 0 | export function | `startDeferredPrefetches` |
| 65 | 1 | method/function body | `isBareMode` |

### `startup/directConnectCommands.ts`

- Source: `restored-src/src/startup/directConnectCommands.ts`
- Lines: 144
- Role: Inference: exports `registerDirectConnectCommands` for startup.
- Public surface: line 6 `registerDirectConnectCommands`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `registerDirectConnectCommands` |
| 73 | 3 | async function constant | `shutdown` |

### `startup/directConnectLaunch.ts`

- Source: `restored-src/src/startup/directConnectLaunch.ts`
- Lines: 99
- Role: Inference: exports `PendingDirectConnectLaunch`, `launchDirectConnectInteractiveSession` for startup.
- Public surface: line 14 `PendingDirectConnectLaunch`; line 20 `launchDirectConnectInteractiveSession`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `LaunchReplRoot` |
| 9 | 0 | type | `LaunchReplAppProps` |
| 10 | 0 | type | `LaunchReplProps` |
| 11 | 0 | type | `LaunchReplRenderAndRun` |
| 12 | 0 | type | `ExitWithError` |
| 14 | 0 | export type | `PendingDirectConnectLaunch` |
| 20 | 0 | export async function | `launchDirectConnectInteractiveSession` |

### `startup/doctorCommand.ts`

- Source: `restored-src/src/startup/doctorCommand.ts`
- Lines: 15
- Role: Inference: exports `registerDoctorCommand` for startup.
- Public surface: line 4 `registerDoctorCommand`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `registerDoctorCommand` |

### `startup/dynamicMcpConfigPreparation.ts`

- Source: `restored-src/src/startup/dynamicMcpConfigPreparation.ts`
- Lines: 142
- Role: Inference: exports `prepareDynamicMcpConfig` for startup.
- Public surface: line 22 `prepareDynamicMcpConfig`
- Internal dependencies: `utils` (4), `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export async function | `prepareDynamicMcpConfig` |

### `startup/enterpriseMcpValidation.ts`

- Source: `restored-src/src/startup/enterpriseMcpValidation.ts`
- Lines: 33
- Role: Inference: exports `validateEnterpriseMcpConfigCompatibility` for startup.
- Public surface: line 8 `validateEnterpriseMcpConfigCompatibility`
- Internal dependencies: `relative` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `validateEnterpriseMcpConfigCompatibility` |

### `startup/fileResourceDownloads.ts`

- Source: `restored-src/src/startup/fileResourceDownloads.ts`
- Lines: 37
- Role: Inference: exports `FileDownloadPromise`, `startFileResourceDownloads` for startup.
- Public surface: line 7 `FileDownloadPromise`; line 9 `startFileResourceDownloads`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export type | `FileDownloadPromise` |
| 9 | 0 | export function | `startFileResourceDownloads` |

### `startup/finalResumeDispatch.ts`

- Source: `restored-src/src/startup/finalResumeDispatch.ts`
- Lines: 57
- Role: Inference: exports `launchFinalResumeDispatch` for startup.
- Public surface: line 5 `launchFinalResumeDispatch`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | type | `ResumeDispatchOptions` |
| 5 | 0 | export async function | `launchFinalResumeDispatch` |
| 34 | 1 | object function property | `activateProactive` |
| 35 | 1 | object function property | `activateBrief` |
| 53 | 2 | object function property | `activateProactive` |
| 54 | 2 | object function property | `activateBrief` |

### `startup/forceLoginOrgValidation.ts`

- Source: `restored-src/src/startup/forceLoginOrgValidation.ts`
- Lines: 10
- Role: Inference: exports `validateInteractiveForceLoginOrg` for startup.
- Public surface: line 5 `validateInteractiveForceLoginOrg`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export async function | `validateInteractiveForceLoginOrg` |

### `startup/freshSessionLaunch.ts`

- Source: `restored-src/src/startup/freshSessionLaunch.ts`
- Lines: 85
- Role: Inference: exports `launchFreshSession` for startup.
- Public surface: line 12 `launchFreshSession`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `LaunchRoot` |
| 7 | 0 | type | `LaunchAppProps` |
| 8 | 0 | type | `LaunchReplProps` |
| 9 | 0 | type | `RenderAndRun` |
| 10 | 0 | type | `FreshSessionMode` |
| 12 | 0 | export async function | `launchFreshSession` |
| 38 | 1 | object function property | `activateProactive` |
| 39 | 1 | object function property | `activateBrief` |

### `startup/freshSessionMessages.ts`

- Source: `restored-src/src/startup/freshSessionMessages.ts`
- Lines: 60
- Role: Inference: exports `prepareFreshSessionInitialMessages` for startup.
- Public surface: line 9 `prepareFreshSessionInitialMessages`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `InitialMessage` |
| 9 | 0 | export function | `prepareFreshSessionInitialMessages` |

### `startup/gracefulShutdownGuard.ts`

- Source: `restored-src/src/startup/gracefulShutdownGuard.ts`
- Lines: 8
- Role: Inference: exports `shouldSkipAfterGracefulShutdown` for startup.
- Public surface: line 3 `shouldSkipAfterGracefulShutdown`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `shouldSkipAfterGracefulShutdown` |

### `startup/headlessCommands.ts`

- Source: `restored-src/src/startup/headlessCommands.ts`
- Lines: 19
- Role: Inference: exports `prepareHeadlessCommands` for startup.
- Public surface: line 3 `prepareHeadlessCommands`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `prepareHeadlessCommands` |

### `startup/headlessCommandStore.ts`

- Source: `restored-src/src/startup/headlessCommandStore.ts`
- Lines: 55
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 10 `prepareHeadlessCommandStore`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `prepareHeadlessCommandStore` |

### `startup/headlessGlobalState.ts`

- Source: `restored-src/src/startup/headlessGlobalState.ts`
- Lines: 22
- Role: Inference: exports `prepareHeadlessGlobalState` for startup.
- Public surface: line 7 `prepareHeadlessGlobalState`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `prepareHeadlessGlobalState` |

### `startup/headlessInitialState.ts`

- Source: `restored-src/src/startup/headlessInitialState.ts`
- Lines: 56
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 15 `prepareHeadlessInitialState`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `prepareHeadlessInitialState` |

### `startup/headlessLaunchSequence.ts`

- Source: `restored-src/src/startup/headlessLaunchSequence.ts`
- Lines: 79
- Role: Inference: exports `launchHeadlessAfterStore` for startup.
- Public surface: line 8 `launchHeadlessAfterStore`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export async function | `launchHeadlessAfterStore` |
| 71 | 2 | object function property | `getAppState` |

### `startup/headlessMcpConnect.ts`

- Source: `restored-src/src/startup/headlessMcpConnect.ts`
- Lines: 145
- Role: Inference: exports `connectHeadlessMcpServers` for startup.
- Public surface: line 22 `connectHeadlessMcpServers`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `CLAUDE_AI_MCP_TIMEOUT_MS` |
| 22 | 0 | export async function | `connectHeadlessMcpServers` |
| 31 | 1 | function constant | `connectMcpBatch` |

### `startup/headlessPermissionChecks.ts`

- Source: `restored-src/src/startup/headlessPermissionChecks.ts`
- Lines: 42
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 9 `kickOffHeadlessPermissionChecks`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `kickOffHeadlessPermissionChecks` |

### `startup/headlessPrintRuntime.ts`

- Source: `restored-src/src/startup/headlessPrintRuntime.ts`
- Lines: 27
- Role: Inference: exports `HeadlessPrintRunner`, `prepareHeadlessPrintRuntime` for startup.
- Public surface: line 6 `HeadlessPrintRunner`; line 9 `prepareHeadlessPrintRuntime`
- Internal dependencies: `relative` (7), `cli` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `HeadlessPrintRunner` |
| 9 | 0 | export async function | `prepareHeadlessPrintRuntime` |

### `startup/headlessRunInvocation.ts`

- Source: `restored-src/src/startup/headlessRunInvocation.ts`
- Lines: 35
- Role: Inference: exports `startHeadlessRun` for startup.
- Public surface: line 4 `startHeadlessRun`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `startHeadlessRun` |

### `startup/headlessRunOptions.ts`

- Source: `restored-src/src/startup/headlessRunOptions.ts`
- Lines: 95
- Role: Inference: exports `HeadlessRunOptions`, `prepareHeadlessRunOptions` for startup.
- Public surface: line 3 `HeadlessRunOptions`; line 5 `prepareHeadlessRunOptions`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `HeadlessRunOptions` |
| 5 | 0 | export function | `prepareHeadlessRunOptions` |

### `startup/headlessSessionStartHooks.ts`

- Source: `restored-src/src/startup/headlessSessionStartHooks.ts`
- Lines: 28
- Role: Inference: exports `HeadlessSessionStartHooksPromise`, `startHeadlessSessionStartHooks` for startup.
- Public surface: line 3 `HeadlessSessionStartHooksPromise`; line 7 `startHeadlessSessionStartHooks`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `HeadlessSessionStartHooksPromise` |
| 7 | 0 | export function | `startHeadlessSessionStartHooks` |

### `startup/inputOutputValidation.ts`

- Source: `restored-src/src/startup/inputOutputValidation.ts`
- Lines: 62
- Role: Inference: exports `validateInputOutputOptions` for startup.
- Public surface: line 3 `validateInputOutputOptions`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `validateInputOutputOptions` |

### `startup/installCommand.ts`

- Source: `restored-src/src/startup/installCommand.ts`
- Lines: 13
- Role: Inference: exports `registerInstallCommand` for startup.
- Public surface: line 3 `registerInstallCommand`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `registerInstallCommand` |

### `startup/interactiveSessionStartHooks.ts`

- Source: `restored-src/src/startup/interactiveSessionStartHooks.ts`
- Lines: 46
- Role: Inference: exports `InteractiveSessionStartHooksPromise`, `startInteractiveSessionStartHooks` for startup.
- Public surface: line 3 `InteractiveSessionStartHooksPromise`; line 7 `startInteractiveSessionStartHooks`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `InteractiveSessionStartHooksPromise` |
| 7 | 0 | export function | `startInteractiveSessionStartHooks` |

### `startup/interactiveSettingsValidation.ts`

- Source: `restored-src/src/startup/interactiveSettingsValidation.ts`
- Lines: 24
- Role: Inference: exports `showInteractiveSettingsValidationDialog` for startup.
- Public surface: line 6 `showInteractiveSettingsValidationDialog`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export async function | `showInteractiveSettingsValidationDialog` |
| 21 | 3 | object function property | `onExit` |

### `startup/mainThreadAgentPromptModel.ts`

- Source: `restored-src/src/startup/mainThreadAgentPromptModel.ts`
- Lines: 54
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 8 `PreparedMainThreadAgentPromptModel`; line 13 `prepareMainThreadAgentPromptAndModel`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `ModelName` |
| 8 | 0 | export type | `PreparedMainThreadAgentPromptModel` |
| 13 | 0 | export function | `prepareMainThreadAgentPromptAndModel` |

### `startup/mainThreadAgentSelection.ts`

- Source: `restored-src/src/startup/mainThreadAgentSelection.ts`
- Lines: 84
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 12 `MainThreadAgentSelection`; line 18 `selectMainThreadAgent`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AgentDefinition` |
| 5 | 1 | type | `AgentDefinitionsResult` |
| 12 | 0 | export type | `MainThreadAgentSelection` |
| 18 | 0 | export function | `selectMainThreadAgent` |

### `startup/mcpCommands.ts`

- Source: `restored-src/src/startup/mcpCommands.ts`
- Lines: 73
- Role: Inference: exports `registerMcpCommands` for startup.
- Public surface: line 7 `registerMcpCommands`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `registerMcpCommands` |

### `startup/mcpConfigAssembly.ts`

- Source: `restored-src/src/startup/mcpConfigAssembly.ts`
- Lines: 55
- Role: Inference: exports `AssembledMcpConfigs`, `assembleResolvedMcpConfigs` for startup.
- Public surface: line 8 `AssembledMcpConfigs`; line 14 `assembleResolvedMcpConfigs`
- Internal dependencies: `relative` (2), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `AssembledMcpConfigs` |
| 14 | 0 | export async function | `assembleResolvedMcpConfigs` |
| 22 | 1 | object function property | `getMcpConfigResolvedMs` |

### `startup/mcpConfigPromises.ts`

- Source: `restored-src/src/startup/mcpConfigPromises.ts`
- Lines: 79
- Role: Inference: exports `PreparedMcpConfigPromises`, `prepareMcpConfigPromises` for startup.
- Public surface: line 14 `PreparedMcpConfigPromises`; line 21 `prepareMcpConfigPromises`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export type | `PreparedMcpConfigPromises` |
| 18 | 1 | object function property | `getMcpConfigResolvedMs` |
| 21 | 0 | export function | `prepareMcpConfigPromises` |
| 64 | 1 | function constant | `mcpConfigPromise` |
| 77 | 2 | object function property | `getMcpConfigResolvedMs` |

### `startup/mcpResourcePrefetch.ts`

- Source: `restored-src/src/startup/mcpResourcePrefetch.ts`
- Lines: 46
- Role: Inference: exports `createMcpResourcePrefetchPromise` for startup.
- Public surface: line 13 `createMcpResourcePrefetchPromise`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `McpResourcePrefetchResult` |
| 7 | 0 | constant | `EMPTY_MCP_PREFETCH_RESULT` |
| 13 | 0 | export function | `createMcpResourcePrefetchPromise` |

### `startup/migrations.ts`

- Source: `restored-src/src/startup/migrations.ts`
- Lines: 47
- Role: Inference: exports `runMigrations` for startup.
- Public surface: line 20 `runMigrations`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | constant | `CURRENT_MIGRATION_VERSION` |
| 20 | 0 | export function | `runMigrations` |
| 43 | 1 | method/function body | `migrateChangelogFromConfig` |

### `startup/nonInteractiveForceLoginOrgValidation.ts`

- Source: `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts`
- Lines: 9
- Role: Inference: exports `validateNonInteractiveForceLoginOrg` for startup.
- Public surface: line 3 `validateNonInteractiveForceLoginOrg`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export async function | `validateNonInteractiveForceLoginOrg` |

### `startup/nonInteractivePrefetch.ts`

- Source: `restored-src/src/startup/nonInteractivePrefetch.ts`
- Lines: 49
- Role: Inference: exports `startNonInteractivePrefetches` for startup.
- Public surface: line 5 `startNonInteractivePrefetches`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `startNonInteractivePrefetches` |

### `startup/permissionModePreparation.ts`

- Source: `restored-src/src/startup/permissionModePreparation.ts`
- Lines: 43
- Role: Inference: exports `PreparedPermissionMode`, `preparePermissionMode` for startup.
- Public surface: line 9 `PreparedPermissionMode`; line 14 `preparePermissionMode`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `PreparedPermissionMode` |
| 14 | 0 | export function | `preparePermissionMode` |

### `startup/pluginCommands.ts`

- Source: `restored-src/src/startup/pluginCommands.ts`
- Lines: 130
- Role: Inference: exports `registerPluginCommands` for startup.
- Public surface: line 8 `registerPluginCommands`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export function | `registerPluginCommands` |
| 10 | 1 | function constant | `coworkOption` |

### `startup/pluginStartupBookkeeping.ts`

- Source: `restored-src/src/startup/pluginStartupBookkeeping.ts`
- Lines: 31
- Role: Inference: exports `runPluginStartupBookkeeping` for startup.
- Public surface: line 7 `runPluginStartupBookkeeping`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export async function | `runPluginStartupBookkeeping` |

### `startup/postOnboardingAuthRefresh.ts`

- Source: `restored-src/src/startup/postOnboardingAuthRefresh.ts`
- Lines: 43
- Role: Inference: exports `processPostOnboardingAuthRefresh` for startup.
- Public surface: line 6 `processPostOnboardingAuthRefresh`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `processPostOnboardingAuthRefresh` |

### `startup/promptOptions.ts`

- Source: `restored-src/src/startup/promptOptions.ts`
- Lines: 70
- Role: Inference: exports `PreparedPromptOptions`, `preparePromptOptions` for startup.
- Public surface: line 6 `PreparedPromptOptions`; line 11 `preparePromptOptions`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `PreparedPromptOptions` |
| 11 | 0 | export function | `preparePromptOptions` |

### `startup/promptToolLoading.ts`

- Source: `restored-src/src/startup/promptToolLoading.ts`
- Lines: 60
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 12 `PreparedPromptAndTools`; line 17 `preparePromptAndTools`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `GetInputPrompt` |
| 12 | 0 | export type | `PreparedPromptAndTools` |
| 17 | 0 | export async function | `preparePromptAndTools` |
| 30 | 1 | object function property | `maybeActivateProactive` |

### `startup/remoteSessionLaunch.ts`

- Source: `restored-src/src/startup/remoteSessionLaunch.ts`
- Lines: 184
- Role: Inference: exports `launchRemoteSession` for startup.
- Public surface: line 27 `launchRemoteSession`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 21 | 0 | type | `LaunchReplRoot` |
| 22 | 0 | type | `LaunchReplAppProps` |
| 23 | 0 | type | `LaunchReplProps` |
| 24 | 0 | type | `LaunchReplRenderAndRun` |
| 25 | 0 | type | `ExitWithError` |
| 27 | 0 | export async function | `launchRemoteSession` |
| 136 | 1 | function constant | `getAccessTokenForRemote` |

### `startup/replayUserMessages.ts`

- Source: `restored-src/src/startup/replayUserMessages.ts`
- Lines: 26
- Role: Inference: exports `prepareEffectiveReplayUserMessages` for startup.
- Public surface: line 3 `prepareEffectiveReplayUserMessages`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `prepareEffectiveReplayUserMessages` |

### `startup/resumeFileDownloads.ts`

- Source: `restored-src/src/startup/resumeFileDownloads.ts`
- Lines: 37
- Role: Inference: exports `waitForResumeFileDownloads` for startup.
- Public surface: line 9 `waitForResumeFileDownloads`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `ExitWithError` |
| 9 | 0 | export async function | `waitForResumeFileDownloads` |

### `startup/resumeInputPreparation.ts`

- Source: `restored-src/src/startup/resumeInputPreparation.ts`
- Lines: 66
- Role: Inference: exports `prepareResumeInputs` for startup.
- Public surface: line 8 `prepareResumeInputs`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export async function | `prepareResumeInputs` |

### `startup/resumeLaunchDispatch.ts`

- Source: `restored-src/src/startup/resumeLaunchDispatch.ts`
- Lines: 112
- Role: Inference: exports `prepareResumeLaunchData`, `launchResumeDataOrChooser` for startup.
- Public surface: line 15 `prepareResumeLaunchData`; line 39 `launchResumeDataOrChooser`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `LaunchRoot` |
| 8 | 0 | type | `LaunchAppProps` |
| 9 | 0 | type | `LaunchReplProps` |
| 10 | 0 | type | `LaunchResumeChooserProps` |
| 11 | 0 | type | `RenderAndRun` |
| 13 | 0 | type | `ResumeLaunchData` |
| 15 | 0 | export function | `prepareResumeLaunchData` |
| 39 | 0 | export async function | `launchResumeDataOrChooser` |
| 64 | 1 | object function property | `activateProactive` |
| 65 | 1 | object function property | `activateBrief` |

### `startup/resumeSourceLoading.ts`

- Source: `restored-src/src/startup/resumeSourceLoading.ts`
- Lines: 217
- Role: Inference: exports `loadOrdinaryResumeSources` for startup.
- Public surface: line 21 `loadOrdinaryResumeSources`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 14 | 1 | type | `ProcessedResume` |
| 18 | 0 | type | `ExitWithError` |
| 19 | 0 | type | `ResumeContext` |
| 21 | 0 | export async function | `loadOrdinaryResumeSources` |

### `startup/rootActionPreflight.ts`

- Source: `restored-src/src/startup/rootActionPreflight.ts`
- Lines: 30
- Role: Inference: exports `prepareRootActionPrompt` for startup.
- Public surface: line 4 `prepareRootActionPrompt`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `prepareRootActionPrompt` |

### `startup/rootOptions.ts`

- Source: `restored-src/src/startup/rootOptions.ts`
- Lines: 44
- Role: Inference: exports `registerRootOptions` for startup.
- Public surface: line 4 `registerRootOptions`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `registerRootOptions` |

### `startup/sdkSendUserMessageOptIn.ts`

- Source: `restored-src/src/startup/sdkSendUserMessageOptIn.ts`
- Lines: 27
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 5 `prepareSdkSendUserMessageOptIn`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `prepareSdkSendUserMessageOptIn` |

### `startup/sessionIdValidation.ts`

- Source: `restored-src/src/startup/sessionIdValidation.ts`
- Lines: 35
- Role: Inference: exports `validateSessionIdOption` for startup.
- Public surface: line 5 `validateSessionIdOption`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `validateSessionIdOption` |

### `startup/settingsFlags.ts`

- Source: `restored-src/src/startup/settingsFlags.ts`
- Lines: 100
- Role: Inference: exports `eagerLoadSettings` for startup.
- Public surface: line 86 `eagerLoadSettings`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | function | `loadSettingsFromFlag` |
| 68 | 0 | function | `loadSettingSourcesFromFlag` |
| 86 | 0 | export function | `eagerLoadSettings` |

### `startup/setupBootstrap.ts`

- Source: `restored-src/src/startup/setupBootstrap.ts`
- Lines: 93
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 16 `PreparedSetupBootstrap`; line 22 `prepareSetupBootstrap`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `AgentDefinitionsResult` |
| 16 | 0 | export type | `PreparedSetupBootstrap` |
| 22 | 0 | export async function | `prepareSetupBootstrap` |

### `startup/startupBackgroundPrefetches.ts`

- Source: `restored-src/src/startup/startupBackgroundPrefetches.ts`
- Lines: 64
- Role: Inference: exports `startStartupBackgroundPrefetches` for startup.
- Public surface: line 15 `startStartupBackgroundPrefetches`
- Internal dependencies: `relative` (9), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `startStartupBackgroundPrefetches` |

### `startup/structuredOutput.ts`

- Source: `restored-src/src/startup/structuredOutput.ts`
- Lines: 63
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 12 `PreparedStructuredOutput`; line 17 `prepareStructuredOutput`
- Internal dependencies: `relative` (3), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 12 | 0 | export type | `PreparedStructuredOutput` |
| 17 | 0 | export function | `prepareStructuredOutput` |

### `startup/teammateCustomAgentPrompt.ts`

- Source: `restored-src/src/startup/teammateCustomAgentPrompt.ts`
- Lines: 78
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 6 `TeammateCustomAgentPromptOptions`; line 13 `appendTeammateCustomAgentPrompt`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `TeammateCustomAgentPromptOptions` |
| 13 | 0 | export function | `appendTeammateCustomAgentPrompt` |

### `startup/teammatePrompt.ts`

- Source: `restored-src/src/startup/teammatePrompt.ts`
- Lines: 20
- Role: Inference: exports `TeammatePromptOptions`, `appendTeammatePromptAddendum` for startup.
- Public surface: line 3 `TeammatePromptOptions`; line 9 `appendTeammatePromptAddendum`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `TeammatePromptOptions` |
| 9 | 0 | export function | `appendTeammatePromptAddendum` |

### `startup/telemetry.ts`

- Source: `restored-src/src/startup/telemetry.ts`
- Lines: 97
- Role: Inference: exports `logManagedSettings`, `logSessionTelemetry`, `logStartupTelemetry` for startup.
- Public surface: line 32 `logManagedSettings`; line 53 `logSessionTelemetry`; line 83 `logStartupTelemetry`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 32 | 0 | export function | `logManagedSettings` |
| 53 | 0 | export function | `logSessionTelemetry` |
| 66 | 0 | function | `getCertEnvVarTelemetry` |
| 83 | 0 | export async function | `logStartupTelemetry` |

### `startup/teleportResume.ts`

- Source: `restored-src/src/startup/teleportResume.ts`
- Lines: 127
- Role: Inference: exports `resumeTeleportSession` for startup.
- Public surface: line 30 `resumeTeleportSession`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 30 | 0 | export async function | `resumeTeleportSession` |

### `startup/thinkingRuntime.ts`

- Source: `restored-src/src/startup/thinkingRuntime.ts`
- Lines: 60
- Role: Inference: exports `prepareThinkingRuntime` for startup.
- Public surface: line 6 `prepareThinkingRuntime`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `ThinkingConfig` |
| 6 | 0 | export function | `prepareThinkingRuntime` |

### `startup/toolPermissionContextPreparation.ts`

- Source: `restored-src/src/startup/toolPermissionContextPreparation.ts`
- Lines: 73
- Role: Inference: tool implementation, tool UI, or tool registry support for startup.
- Public surface: line 13 `PreparedToolPermissionContext`; line 18 `prepareToolPermissionContext`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 1 | type | `DangerousPermissionInfo` |
| 13 | 0 | export type | `PreparedToolPermissionContext` |
| 18 | 0 | export async function | `prepareToolPermissionContext` |

### `startup/updateCommand.ts`

- Source: `restored-src/src/startup/updateCommand.ts`
- Lines: 16
- Role: Inference: exports `registerUpdateCommand` for startup.
- Public surface: line 3 `registerUpdateCommand`
- Internal dependencies: `cli` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export function | `registerUpdateCommand` |

### `startup/utilityCommands.ts`

- Source: `restored-src/src/startup/utilityCommands.ts`
- Lines: 24
- Role: Inference: exports `registerUtilityCommands` for startup.
- Public surface: line 4 `registerUtilityCommands`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `registerUtilityCommands` |

### `types/command.ts`

- Source: `restored-src/src/types/command.ts`
- Lines: 216
- Role: Inference: tool implementation, tool UI, or tool registry support for types.
- Public surface: line 16 `LocalCommandResult`; line 25 `PromptCommand`; line 62 `LocalCommandCall`; line 70 `LocalCommandModule`; line 80 `LocalJSXCommandContext`; line 100 `ResumeEntrypoint`; line 107 `CommandResultDisplay`; line 117 `LocalJSXCommandOnDone`; line 131 `LocalJSXCommandCall`; line 140 `LocalJSXCommandModule`; line 169 `CommandAvailability`; line 175 `CommandBase`; plus 3 more
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export type | `LocalCommandResult` |
| 25 | 0 | export type | `PromptCommand` |
| 62 | 0 | export type | `LocalCommandCall` |
| 70 | 0 | export type | `LocalCommandModule` |
| 80 | 0 | export type | `LocalJSXCommandContext` |
| 100 | 0 | export type | `ResumeEntrypoint` |
| 107 | 0 | export type | `CommandResultDisplay` |
| 117 | 0 | export type | `LocalJSXCommandOnDone` |
| 131 | 0 | export type | `LocalJSXCommandCall` |
| 140 | 0 | export type | `LocalJSXCommandModule` |
| 169 | 0 | export type | `CommandAvailability` |
| 175 | 0 | export type | `CommandBase` |

### `types/generated/events_mono/claude_code/v1/claude_code_internal_event.ts`

- Source: `restored-src/src/types/generated/events_mono/claude_code/v1/claude_code_internal_event.ts`
- Lines: 865
- Role: Inference: type, schema, or validation definitions for types/generated/events_mono/claude_code/v1.
- Public surface: line 12 `GitHubActionsMetadata`; line 22 `EnvironmentMetadata`; line 68 `SlackContext`; line 80 `ClaudeCodeInternalEvent`; line 136 `GitHubActionsMetadata`; line 221 `EnvironmentMetadata`; line 502 `SlackContext`; line 586 `ClaudeCodeInternalEvent`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export interface | `GitHubActionsMetadata` |
| 22 | 0 | export interface | `EnvironmentMetadata` |
| 68 | 0 | export interface | `SlackContext` |
| 80 | 0 | export interface | `ClaudeCodeInternalEvent` |
| 136 | 0 | export constant | `GitHubActionsMetadata` |
| 221 | 0 | export constant | `EnvironmentMetadata` |
| 502 | 0 | export constant | `SlackContext` |
| 586 | 0 | export constant | `ClaudeCodeInternalEvent` |
| 814 | 0 | type | `Builtin` |
| 823 | 0 | type | `DeepPartial` |
| 833 | 0 | type | `KeysOfUnion` |
| 834 | 0 | type | `Exact` |

### `types/generated/events_mono/common/v1/auth.ts`

- Source: `restored-src/src/types/generated/events_mono/common/v1/auth.ts`
- Lines: 100
- Role: Inference: type, schema, or validation definitions for types/generated/events_mono/common/v1.
- Public surface: line 10 `PublicApiAuth`; line 20 `PublicApiAuth`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export interface | `PublicApiAuth` |
| 16 | 0 | function | `createBasePublicApiAuth` |
| 20 | 0 | export constant | `PublicApiAuth` |
| 21 | 1 | method/function body | `fromJSON` |
| 65 | 0 | type | `Builtin` |
| 74 | 0 | type | `DeepPartial` |
| 84 | 0 | type | `KeysOfUnion` |
| 85 | 0 | type | `Exact` |
| 91 | 0 | function | `isSet` |
| 95 | 0 | interface | `MessageFns` |
| 96 | 1 | interface/type method signature | `fromJSON` |
| 97 | 1 | interface/type method signature | `toJSON` |

### `types/generated/events_mono/growthbook/v1/growthbook_experiment_event.ts`

- Source: `restored-src/src/types/generated/events_mono/growthbook/v1/growthbook_experiment_event.ts`
- Lines: 223
- Role: Inference: type, schema, or validation definitions for types/generated/events_mono/growthbook/v1.
- Public surface: line 16 `GrowthbookExperimentEvent`; line 60 `GrowthbookExperimentEvent`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export interface | `GrowthbookExperimentEvent` |
| 43 | 0 | function | `createBaseGrowthbookExperimentEvent` |
| 60 | 0 | export constant | `GrowthbookExperimentEvent` |
| 172 | 0 | type | `Builtin` |
| 181 | 0 | type | `DeepPartial` |
| 191 | 0 | type | `KeysOfUnion` |
| 192 | 0 | type | `Exact` |
| 198 | 0 | function | `fromTimestamp` |
| 204 | 0 | function | `fromJsonTimestamp` |
| 214 | 0 | function | `isSet` |
| 218 | 0 | interface | `MessageFns` |
| 219 | 1 | interface/type method signature | `fromJSON` |

### `types/generated/google/protobuf/timestamp.ts`

- Source: `restored-src/src/types/generated/google/protobuf/timestamp.ts`
- Lines: 187
- Role: Inference: type, schema, or validation definitions for types/generated/google/protobuf.
- Public surface: line 100 `Timestamp`; line 120 `Timestamp`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 100 | 0 | export interface | `Timestamp` |
| 116 | 0 | function | `createBaseTimestamp` |
| 120 | 0 | export constant | `Timestamp` |
| 121 | 1 | method/function body | `fromJSON` |
| 152 | 0 | type | `Builtin` |
| 161 | 0 | type | `DeepPartial` |
| 171 | 0 | type | `KeysOfUnion` |
| 172 | 0 | type | `Exact` |
| 178 | 0 | function | `isSet` |
| 182 | 0 | interface | `MessageFns` |
| 183 | 1 | interface/type method signature | `fromJSON` |
| 184 | 1 | interface/type method signature | `toJSON` |

### `types/hooks.ts`

- Source: `restored-src/src/types/hooks.ts`
- Lines: 290
- Role: Inference: type, schema, or validation definitions for types.
- Public surface: line 22 `isHookEvent`; line 28 `promptRequestSchema`; line 42 `PromptRequest`; line 44 `PromptResponse`; line 50 `syncHookResponseSchema`; line 169 `hookJSONOutputSchema`; line 182 `isSyncHookJSONOutput`; line 189 `isAsyncHookJSONOutput`; line 203 `HookCallbackContext`; line 211 `HookCallback`; line 228 `HookCallbackMatcher`; line 234 `HookProgress`; plus 4 more
- Internal dependencies: `relative` (3), `utils` (3), `entrypoints` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export function | `isHookEvent` |
| 28 | 0 | export constant | `promptRequestSchema` |
| 42 | 0 | export type | `PromptRequest` |
| 44 | 0 | export type | `PromptResponse` |
| 203 | 0 | export type | `HookCallbackContext` |
| 211 | 0 | export type | `HookCallback` |
| 228 | 0 | export type | `HookCallbackMatcher` |
| 234 | 0 | export type | `HookProgress` |
| 243 | 0 | export type | `HookBlockingError` |
| 248 | 0 | export type | `PermissionRequestResult` |
| 260 | 0 | export type | `HookResult` |
| 277 | 0 | export type | `AggregatedHookResult` |

### `types/ids.ts`

- Source: `restored-src/src/types/ids.ts`
- Lines: 44
- Role: Inference: type, schema, or validation definitions for types.
- Public surface: line 10 `SessionId`; line 17 `AgentId`; line 23 `asSessionId`; line 31 `asAgentId`; line 42 `toAgentId`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `SessionId` |
| 17 | 0 | export type | `AgentId` |
| 23 | 0 | export function | `asSessionId` |
| 31 | 0 | export function | `asAgentId` |
| 35 | 0 | constant | `AGENT_ID_PATTERN` |
| 42 | 0 | export function | `toAgentId` |

### `types/logs.ts`

- Source: `restored-src/src/types/logs.ts`
- Lines: 330
- Role: Inference: type, schema, or validation definitions for types.
- Public surface: line 8 `SerializedMessage`; line 19 `LogOption`; line 55 `SummaryMessage`; line 61 `CustomTitleMessage`; line 75 `AiTitleMessage`; line 81 `LastPromptMessage`; line 93 `TaskSummaryMessage`; line 100 `TagMessage`; line 106 `AgentNameMessage`; line 112 `AgentColorMessage`; line 118 `AgentSettingMessage`; line 128 `PRLinkMessage`; plus 13 more
- Internal dependencies: `relative` (3), `utils` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `SerializedMessage` |
| 19 | 0 | export type | `LogOption` |
| 55 | 0 | export type | `SummaryMessage` |
| 61 | 0 | export type | `CustomTitleMessage` |
| 75 | 0 | export type | `AiTitleMessage` |
| 81 | 0 | export type | `LastPromptMessage` |
| 93 | 0 | export type | `TaskSummaryMessage` |
| 100 | 0 | export type | `TagMessage` |
| 106 | 0 | export type | `AgentNameMessage` |
| 112 | 0 | export type | `AgentColorMessage` |
| 118 | 0 | export type | `AgentSettingMessage` |
| 128 | 0 | export type | `PRLinkMessage` |

### `types/permissions.ts`

- Source: `restored-src/src/types/permissions.ts`
- Lines: 441
- Role: Inference: type, schema, or validation definitions for types.
- Public surface: line 16 `EXTERNAL_PERMISSION_MODES`; line 24 `ExternalPermissionMode`; line 28 `InternalPermissionMode`; line 29 `PermissionMode`; line 33 `INTERNAL_PERMISSION_MODES`; line 38 `PERMISSION_MODES`; line 44 `PermissionBehavior`; line 54 `PermissionRuleSource`; line 67 `PermissionRuleValue`; line 75 `PermissionRule`; line 88 `PermissionUpdateDestination`; line 98 `PermissionUpdate`; plus 19 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 24 | 0 | export type | `ExternalPermissionMode` |
| 28 | 0 | export type | `InternalPermissionMode` |
| 29 | 0 | export type | `PermissionMode` |
| 44 | 0 | export type | `PermissionBehavior` |
| 54 | 0 | export type | `PermissionRuleSource` |
| 67 | 0 | export type | `PermissionRuleValue` |
| 75 | 0 | export type | `PermissionRule` |
| 88 | 0 | export type | `PermissionUpdateDestination` |
| 98 | 0 | export type | `PermissionUpdate` |
| 138 | 0 | export type | `WorkingDirectorySource` |
| 143 | 0 | export type | `AdditionalWorkingDirectory` |
| 157 | 0 | export type | `PermissionCommandMetadata` |

### `types/plugin.ts`

- Source: `restored-src/src/types/plugin.ts`
- Lines: 363
- Role: Inference: type, schema, or validation definitions for types.
- Public surface: line 11 `CommandMetadata`; line 11 `PluginAuthor`; line 11 `PluginManifest`; line 18 `BuiltinPluginDefinition`; line 37 `PluginRepository`; line 44 `PluginConfig`; line 48 `LoadedPlugin`; line 72 `PluginComponent`; line 101 `PluginError`; line 285 `PluginLoadResult`; line 295 `getPluginErrorMessage`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type re-export | `PluginAuthor` |
| 18 | 0 | export type | `BuiltinPluginDefinition` |
| 37 | 0 | export type | `PluginRepository` |
| 44 | 0 | export type | `PluginConfig` |
| 48 | 0 | export type | `LoadedPlugin` |
| 72 | 0 | export type | `PluginComponent` |
| 101 | 0 | export type | `PluginError` |
| 285 | 0 | export type | `PluginLoadResult` |
| 295 | 0 | export function | `getPluginErrorMessage` |

### `types/textInputTypes.ts`

- Source: `restored-src/src/types/textInputTypes.ts`
- Lines: 387
- Role: Inference: Ink/React UI surface for types.
- Public surface: line 15 `InlineGhostText`; line 27 `BaseTextInputProps`; line 207 `VimTextInputProps`; line 222 `VimMode`; line 227 `BaseInputState`; line 252 `TextInputState`; line 257 `VimInputState`; line 265 `PromptInputMode`; line 271 `EditablePromptInputMode`; line 294 `QueuePriority`; line 299 `QueuedCommand`; line 367 `isValidImagePaste`; plus 2 more
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `InlineGhostText` |
| 27 | 0 | export type | `BaseTextInputProps` |
| 207 | 0 | export type | `VimTextInputProps` |
| 222 | 0 | export type | `VimMode` |
| 227 | 0 | export type | `BaseInputState` |
| 252 | 0 | export type | `TextInputState` |
| 257 | 0 | export type | `VimInputState` |
| 265 | 0 | export type | `PromptInputMode` |
| 271 | 0 | export type | `EditablePromptInputMode` |
| 294 | 0 | export type | `QueuePriority` |
| 299 | 0 | export type | `QueuedCommand` |
| 384 | 0 | export type | `OrphanedPermission` |

### `upstreamproxy/relay.ts`

- Source: `restored-src/src/upstreamproxy/relay.ts`
- Lines: 455
- Role: Inference: exports `encodeChunk`, `decodeChunk`, `UpstreamProxyRelay`, `startUpstreamProxyRelay` for upstreamproxy.
- Public surface: line 66 `encodeChunk`; line 87 `decodeChunk`; line 105 `UpstreamProxyRelay`; line 155 `startUpstreamProxyRelay`; line 245 `startNodeRelay`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | type | `WSCtor` |
| 37 | 0 | type | `WebSocketLike` |
| 51 | 0 | constant | `MAX_CHUNK_BYTES` |
| 54 | 0 | constant | `PING_INTERVAL_MS` |
| 66 | 0 | export function | `encodeChunk` |
| 87 | 0 | export function | `decodeChunk` |
| 105 | 0 | export type | `UpstreamProxyRelay` |
| 110 | 0 | type | `ConnState` |
| 135 | 0 | type | `ClientSocket` |
| 140 | 0 | function | `newConnState` |
| 155 | 0 | export async function | `startUpstreamProxyRelay` |
| 245 | 0 | export async function | `startNodeRelay` |

### `upstreamproxy/upstreamproxy.ts`

- Source: `restored-src/src/upstreamproxy/upstreamproxy.ts`
- Lines: 285
- Role: Inference: exports `SESSION_TOKEN_PATH`, `initUpstreamProxy`, `getUpstreamProxyEnv`, `resetUpstreamProxyForTests` for upstreamproxy.
- Public surface: line 31 `SESSION_TOKEN_PATH`; line 79 `initUpstreamProxy`; line 160 `getUpstreamProxyEnv`; line 202 `resetUpstreamProxyForTests`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | export constant | `SESSION_TOKEN_PATH` |
| 32 | 0 | constant | `SYSTEM_CA_BUNDLE` |
| 37 | 0 | constant | `NO_PROXY_LIST` |
| 65 | 0 | type | `UpstreamProxyState` |
| 71 | 0 | constant | `state` |
| 79 | 0 | export async function | `initUpstreamProxy` |
| 160 | 0 | export function | `getUpstreamProxyEnv` |
| 202 | 0 | export function | `resetUpstreamProxyForTests` |
| 206 | 0 | async function | `readToken` |
| 225 | 0 | function | `setNonDumpable` |
| 254 | 0 | async function | `downloadCaBundle` |

### `vim/motions.ts`

- Source: `restored-src/src/vim/motions.ts`
- Lines: 82
- Role: Inference: exports `resolveMotion`, `isInclusiveMotion`, `isLinewiseMotion` for vim.
- Public surface: line 13 `resolveMotion`; line 72 `isInclusiveMotion`; line 80 `isLinewiseMotion`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `resolveMotion` |
| 30 | 0 | function | `applySingleMotion` |
| 72 | 0 | export function | `isInclusiveMotion` |
| 80 | 0 | export function | `isLinewiseMotion` |

### `vim/operators.ts`

- Source: `restored-src/src/vim/operators.ts`
- Lines: 556
- Role: Inference: exports `OperatorContext`, `executeOperatorMotion`, `executeOperatorFind`, `executeOperatorTextObj` for vim.
- Public surface: line 26 `OperatorContext`; line 42 `executeOperatorMotion`; line 59 `executeOperatorFind`; line 80 `executeOperatorTextObj`; line 102 `executeLineOp`; line 171 `executeX`; line 199 `executeReplace`; line 222 `executeToggleCase`; line 258 `executeJoin`; line 294 `executePaste`; line 348 `executeIndent`; line 397 `executeOpenLine`; plus 2 more
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | export type | `OperatorContext` |
| 42 | 0 | export function | `executeOperatorMotion` |
| 59 | 0 | export function | `executeOperatorFind` |
| 80 | 0 | export function | `executeOperatorTextObj` |
| 102 | 0 | export function | `executeLineOp` |
| 171 | 0 | export function | `executeX` |
| 199 | 0 | export function | `executeReplace` |
| 222 | 0 | export function | `executeToggleCase` |
| 258 | 0 | export function | `executeJoin` |
| 294 | 0 | export function | `executePaste` |
| 348 | 0 | export function | `executeIndent` |
| 397 | 0 | export function | `executeOpenLine` |

### `vim/textObjects.ts`

- Source: `restored-src/src/vim/textObjects.ts`
- Lines: 186
- Role: Inference: exports `TextObjectRange`, `findTextObject` for vim.
- Public surface: line 14 `TextObjectRange`; line 38 `findTextObject`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export type | `TextObjectRange` |
| 19 | 0 | constant | `PAIRS` |
| 38 | 0 | export function | `findTextObject` |
| 60 | 0 | function | `findWordObject` |
| 84 | 1 | function constant | `graphemeAt` |
| 85 | 1 | function constant | `offsetAt` |
| 87 | 1 | function constant | `isWs` |
| 88 | 1 | function constant | `isWord` |
| 89 | 1 | function constant | `isPunct` |
| 118 | 0 | function | `findQuoteObject` |
| 149 | 0 | function | `findBracketObject` |

### `vim/transitions.ts`

- Source: `restored-src/src/vim/transitions.ts`
- Lines: 490
- Role: Inference: exports `TransitionContext`, `TransitionResult`, `transition` for vim.
- Public surface: line 43 `TransitionContext`; line 51 `TransitionResult`; line 59 `transition`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 43 | 0 | export type | `TransitionContext` |
| 51 | 0 | export type | `TransitionResult` |
| 59 | 0 | export function | `transition` |
| 98 | 0 | function | `handleNormalInput` |
| 206 | 0 | function | `handleOperatorInput` |
| 248 | 0 | function | `fromIdle` |
| 265 | 0 | function | `fromCount` |
| 283 | 0 | function | `fromOperator` |
| 310 | 0 | function | `fromOperatorCount` |
| 334 | 0 | function | `fromOperatorFind` |
| 350 | 0 | function | `fromOperatorTextObj` |
| 369 | 0 | function | `fromFind` |

### `vim/types.ts`

- Source: `restored-src/src/vim/types.ts`
- Lines: 199
- Role: Inference: exports `Operator`, `FindType`, `TextObjScope`, `VimState` for vim.
- Public surface: line 33 `Operator`; line 35 `FindType`; line 37 `TextObjScope`; line 49 `VimState`; line 59 `CommandState`; line 81 `PersistentState`; line 92 `RecordedChange`; line 125 `OPERATORS`; line 131 `isOperatorKey`; line 135 `SIMPLE_MOTIONS`; line 151 `FIND_KEYS`; line 153 `TEXT_OBJ_SCOPES`; plus 5 more
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | export type | `Operator` |
| 35 | 0 | export type | `FindType` |
| 37 | 0 | export type | `TextObjScope` |
| 49 | 0 | export type | `VimState` |
| 59 | 0 | export type | `CommandState` |
| 81 | 0 | export type | `PersistentState` |
| 92 | 0 | export type | `RecordedChange` |
| 125 | 0 | export constant | `OPERATORS` |
| 131 | 0 | export function | `isOperatorKey` |
| 135 | 0 | export constant | `SIMPLE_MOTIONS` |
| 151 | 0 | export constant | `FIND_KEYS` |
| 153 | 0 | export constant | `TEXT_OBJ_SCOPES` |

### `voice/voiceModeEnabled.ts`

- Source: `restored-src/src/voice/voiceModeEnabled.ts`
- Lines: 54
- Role: Inference: exports `isVoiceGrowthBookEnabled`, `hasVoiceAuth`, `isVoiceModeEnabled` for voice.
- Public surface: line 16 `isVoiceGrowthBookEnabled`; line 32 `hasVoiceAuth`; line 52 `isVoiceModeEnabled`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `isVoiceGrowthBookEnabled` |
| 32 | 0 | export function | `hasVoiceAuth` |
| 52 | 0 | export function | `isVoiceModeEnabled` |


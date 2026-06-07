# Main Claude In Chrome Setup Split Technical Checklist - 2026-06-07

## Task
Extract Claude in Chrome setup from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after `prepareDynamicMcpConfig(...)`.
- ✅ Confirm source block ends before `strictMcpConfig` derivation and enterprise MCP validation.
- ✅ Confirm outputs are updated `dynamicMcpConfig`, mutated `allowedTools`, updated `appendSystemPrompt`, and returned `enableClaudeInChrome`.
- ✅ Confirm later enterprise MCP validation ordering remains in `restored-src/src/main.tsx`.
- ✅ Create a new startup helper for Claude in Chrome setup.
- ✅ Replace inline setup block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify export parity, generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `setupClaudeInChrome`, `shouldAutoEnableClaudeInChrome`, and `shouldEnableClaudeInChrome` are exported by `restored-src/src/utils/claudeInChrome/setup.ts`.
- `CLAUDE_IN_CHROME_SKILL_HINT` and `CLAUDE_IN_CHROME_SKILL_HINT_WITH_WEBBROWSER` are exported by `restored-src/src/utils/claudeInChrome/prompt.ts`.
- `setChromeFlagOverride` is exported by `restored-src/src/bootstrap/state.ts`.
- `isClaudeAISubscriber` is exported by `restored-src/src/utils/auth.ts`.

## Implementation Notes
- The helper should accept `options`, current `dynamicMcpConfig`, `allowedTools`, and current `appendSystemPrompt`.
- The helper should mutate the provided `allowedTools` array to preserve existing side effects.
- The helper should return updated `dynamicMcpConfig`, `appendSystemPrompt`, and `enableClaudeInChrome`.
- Keep enterprise MCP validation and Chicago MCP setup in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/claudeInChromeSetup.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareClaudeInChromeSetup(options, dynamicMcpConfig, allowedTools, appendSystemPrompt)` after initial dynamic MCP config preparation.
- ✅ `restored-src/src/main.tsx` receives `enableClaudeInChrome` from the helper and still passes it to `showSetupScreens(...)`.
- ✅ `restored-src/src/main.tsx` no longer imports `isClaudeAISubscriber`, Claude in Chrome prompt hints, Claude in Chrome setup APIs, or `setChromeFlagOverride`.
- ✅ `restored-src/src/main.tsx` still runs enterprise MCP validation after Claude in Chrome setup.
- ✅ `restored-src/src/main.tsx` still runs Chicago MCP setup after enterprise MCP validation.
- ✅ Added focused index `docs/04-file-index/claude-in-chrome-setup-index.md`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` remains 2/2 exports and `../src/commands.ts` remains 26/26 exports.
- ✅ Generated line-anchor validation checked 42428 rows with 0 errors.
- ✅ Focused moved-index validation checked 24 focused indexes, including `docs/04-file-index/claude-in-chrome-setup-index.md`, with 0 errors.
- ✅ Docs path validation checked 3761 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

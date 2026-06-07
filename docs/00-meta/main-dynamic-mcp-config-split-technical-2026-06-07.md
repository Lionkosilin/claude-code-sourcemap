# Main Dynamic MCP Config Split Technical Checklist - 2026-06-07

## Task
Extract initial `--mcp-config` parsing from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after `preparePermissionMode(...)`.
- ✅ Confirm source block ends before Claude in Chrome option handling.
- ✅ Confirm later `dynamicMcpConfig` mutations remain in `restored-src/src/main.tsx`.
- ✅ Confirm direct dependencies: `feature`, `resolve`, `mapValues`, `safeParseJSON`, `parseMcpConfig`, `parseMcpConfigFromFilePath`, `filterMcpServersByPolicy`, `logForDebugging`, reserved-name helpers, `plural`, and MCP config types.
- ✅ Create a new startup helper for initial dynamic MCP config preparation.
- ✅ Replace inline parsing block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify export parity, generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `parseMcpConfig` and `parseMcpConfigFromFilePath` are exported by `restored-src/src/services/mcp/config.ts`.
- `filterMcpServersByPolicy` is exported by `restored-src/src/services/mcp/config.ts`.
- `ScopedMcpServerConfig` and `McpServerConfig` are exported types from `restored-src/src/services/mcp/types.ts`.
- `safeParseJSON` is also used later in `restored-src/src/main.tsx` for `agentsJson`, so its import must remain there.
- `resolve` is also used later in `restored-src/src/main.tsx` for resume handling, so its import must remain there.

## Implementation Notes
- The helper should accept `mcpConfig: string[] | undefined`.
- The helper should return `Record<string, ScopedMcpServerConfig>`.
- The helper must be `async` because the Computer Use reserved-name check uses a dynamic import under `feature('CHICAGO_MCP')`.
- Keep comments that explain SDK server pass-through and enterprise policy filtering near the moved logic.

## Verification Evidence
- ✅ Added `restored-src/src/startup/dynamicMcpConfigPreparation.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareDynamicMcpConfig(mcpConfig)` before Claude in Chrome option handling.
- ✅ `restored-src/src/main.tsx` still owns later Claude in Chrome and Chicago MCP mutations of `dynamicMcpConfig`.
- ✅ `restored-src/src/main.tsx` still owns enterprise MCP validation ordering between Claude in Chrome and Chicago MCP.
- ✅ `restored-src/src/main.tsx` no longer imports `mapValues`, `parseMcpConfig`, `parseMcpConfigFromFilePath`, `ValidationError`, or Claude in Chrome MCP reserved-name helpers.
- ✅ Added focused index `docs/04-file-index/dynamic-mcp-config-preparation-index.md`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` remains 2/2 exports and `../src/commands.ts` remains 26/26 exports.
- ✅ Generated line-anchor validation checked 42418 rows with 0 errors.
- ✅ Focused moved-index validation checked 22 focused indexes, including `docs/04-file-index/dynamic-mcp-config-preparation-index.md`, with 0 errors.
- ✅ Docs path validation checked 3667 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

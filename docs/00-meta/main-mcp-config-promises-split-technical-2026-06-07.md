# Main MCP Config Promises Split Technical Checklist - 2026-06-07

## Task
Extract Claude.ai and local MCP config promise setup from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after tool permission context preparation.
- ✅ Confirm source block ends before input-format validation.
- ✅ Confirm returned values needed later: `claudeaiConfigPromise`, `mcpConfigPromise`, `mcpConfigStart`, and live `mcpConfigResolvedMs`.
- ✅ Confirm direct dependencies: `isNonInteractiveSession`, `strictMcpConfig`, `dynamicMcpConfig`, `doesEnterpriseMcpConfigExist`, `isBareMode`, `fetchClaudeAIMcpConfigsIfEligible`, `filterMcpServersByPolicy`, `getClaudeCodeMcpConfigs`, `logForDebugging`, and `plural`.
- ✅ Create a new startup helper for MCP config promise setup.
- ✅ Replace inline promise setup block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `fetchClaudeAIMcpConfigsIfEligible` is exported by `restored-src/src/services/mcp/claudeai.ts`.
- `doesEnterpriseMcpConfigExist`, `filterMcpServersByPolicy`, and `getClaudeCodeMcpConfigs` are exported by `restored-src/src/services/mcp/config.ts`.
- `ScopedMcpServerConfig` is exported by `restored-src/src/services/mcp/types.ts`.
- `isBareMode` is exported by `restored-src/src/utils/envUtils.ts`.
- `plural` is exported by `restored-src/src/utils/stringUtils.ts`.

## Implementation Notes
- The helper should accept `isNonInteractiveSession`, `strictMcpConfig`, and `dynamicMcpConfig`.
- The helper should return `claudeaiConfigPromise`, `mcpConfigPromise`, `mcpConfigStart`, and `getMcpConfigResolvedMs`.
- The getter should close over the helper-local `mcpConfigResolvedMs` variable updated by `mcpConfigPromise.then(...)`.
- Keep downstream MCP resource prefetch and merged config assembly in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/mcpConfigPromises.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareMcpConfigPromises(...)` after tool permission context preparation and before input-format validation.
- ✅ `restored-src/src/main.tsx` no longer imports `fetchClaudeAIMcpConfigsIfEligible`, `filterMcpServersByPolicy`, or `getClaudeCodeMcpConfigs` directly.
- ✅ `restored-src/src/main.tsx` still receives `claudeaiConfigPromise`, `mcpConfigPromise`, `mcpConfigStart`, and `getMcpConfigResolvedMs`.
- ✅ `restored-src/src/main.tsx` uses `getMcpConfigResolvedMs()` in the later MCP config timing log.
- ✅ Added focused index `docs/04-file-index/mcp-config-promises-index.md`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Generated line-anchor validation checked 42462 rows with 0 errors.
- ✅ Focused moved-index validation checked 29 focused indexes, including `docs/04-file-index/mcp-config-promises-index.md`, with 0 errors.
- ✅ Docs path validation checked 182 Markdown files with 0 missing path references.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ stale-stats scan found no remaining legacy count references in current meta, index, plan, and handoff docs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

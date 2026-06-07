# Main Headless MCP Connect Split Technical Checklist - 2026-06-07

## Task
Extract headless MCP incremental connection from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after headless session persistence and SDK beta setup.
- ✅ Confirm source block ends before headless deferred prefetch and print import.
- ✅ Confirm direct dependencies: `headlessStore`, `regularMcpConfigs`, `claudeaiConfigPromise`, `getMcpToolsCommandsAndResources`, `uniqBy`, `pickBy`, `getMcpServerSignature`, `clearServerCache`, `excludeCommandsByServer`, `excludeResourcesByServer`, `dedupClaudeAiMcpServers`, `logForDebugging`, and `profileCheckpoint`.
- ✅ Confirm deferred prefetch, telemetry, print import, and `runHeadless(...)` remain outside this helper.
- ✅ Create a new startup helper for headless MCP connection.
- ✅ Replace inline MCP connection block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove direct imports from `restored-src/src/main.tsx` if no call sites remain.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `getMcpToolsCommandsAndResources(...)` and `clearServerCache(...)` are exported by `restored-src/src/services/mcp/client.ts`.
- `dedupClaudeAiMcpServers(...)` and `getMcpServerSignature(...)` are exported by `restored-src/src/services/mcp/config.ts`.
- `excludeCommandsByServer(...)` and `excludeResourcesByServer(...)` are exported by `restored-src/src/services/mcp/utils.ts`.
- `AppStateStore` is exported by `restored-src/src/state/AppStateStore.ts`.
- `ScopedMcpServerConfig` is exported by `restored-src/src/services/mcp/types.ts`.

## Implementation Notes
- The helper should return `Promise<void>`.
- Keep `profileCheckpoint('before_connectMcp')`, `profileCheckpoint('after_connectMcp')`, and `profileCheckpoint('after_connectMcp_claudeai')` in the helper.
- Keep regular MCP connection awaited before claude.ai connection.
- Keep claude.ai connection promise alive after timeout.
- Preserve the exact MCP state merge behavior, including `uniqBy(..., 'name')`.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessMcpConnect.ts` exports `connectHeadlessMcpServers(...)` at line 22.
- ✅ `restored-src/src/main.tsx` imports `connectHeadlessMcpServers(...)` at line 194 and calls it at line 1578.
- ✅ Direct `getMcpToolsCommandsAndResources(...)`, `clearServerCache(...)`, `dedupClaudeAiMcpServers(...)`, `getMcpServerSignature(...)`, `excludeCommandsByServer(...)`, `excludeResourcesByServer(...)`, and `pickBy(...)` usage was removed from `restored-src/src/main.tsx`; the calls now live in `restored-src/src/startup/headlessMcpConnect.ts`.
- ✅ Regenerated source-function index: 1947 source files, 12586 top-level declarations.
- ✅ Regenerated source-feature-line index: 1947 source files, 18148 feature anchors.
- ✅ Regenerated source-file inventory: 1947 source files, 11836 important-anchor rows, 513942 total source lines.
- ✅ Regenerated Commander index: 0 commands, 0 options, 1 remaining action.
- ✅ Generated line-anchor validation checked 42570 rows with 0 errors.
- ✅ Focused index validation checked 48 files and 52 path/line refs with 0 errors.
- ✅ Docs path validation checked 242 Markdown files and 5086 path refs with 0 errors.
- ✅ Stale-stat scan found no remaining hand-written references to the previous index/count values.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Source reference scan confirmed `connectHeadlessMcpServers`, `getMcpToolsCommandsAndResources`, `clearServerCache`, `dedupClaudeAiMcpServers`, `getMcpServerSignature`, `excludeCommandsByServer`, `excludeResourcesByServer`, and `createStore(headlessInitialState, onChangeAppState)` exist.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching files under `package 2`.
- ❌ No build/typecheck command was found: there is no root package manifest, no restored-source package manifest, and no TypeScript config file; `package/package.json` and `package 2/package.json` only define guarded `prepare` scripts.

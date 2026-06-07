# Main Chicago MCP Setup Split Technical Checklist - 2026-06-07

## Task
Extract Chicago/Computer Use MCP setup from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after enterprise MCP compatibility validation.
- ✅ Confirm source block ends before `setAdditionalDirectoriesForClaudeMd(addDir)`.
- ✅ Confirm direct dependencies: `feature`, `getPlatform`, `getIsNonInteractiveSession`, dynamic Computer Use imports, `logForDebugging`, `errorMessage`, and `ScopedMcpServerConfig`.
- ✅ Confirm outputs are updated `dynamicMcpConfig` and mutated `allowedTools`.
- ✅ Create a new startup helper for Chicago MCP setup.
- ✅ Replace inline setup block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify export parity, generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `getChicagoEnabled` is exported by `restored-src/src/utils/computerUse/gates.ts`.
- `setupComputerUseMCP` is exported by `restored-src/src/utils/computerUse/setup.ts`.
- `getIsNonInteractiveSession` is exported by `restored-src/src/bootstrap/state.ts`.
- `ScopedMcpServerConfig` is exported from `restored-src/src/services/mcp/types.ts`.

## Implementation Notes
- The helper should accept current `dynamicMcpConfig` and `allowedTools`.
- The helper should mutate the provided `allowedTools` array to preserve existing side effects.
- The helper should return updated `dynamicMcpConfig`.
- Keep dynamic imports inside the feature/platform/interactive guard.

## Verification Evidence
- ✅ Added `restored-src/src/startup/chicagoMcpSetup.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareChicagoMcpSetup(dynamicMcpConfig, allowedTools)` after enterprise MCP compatibility validation.
- ✅ `restored-src/src/main.tsx` no longer contains `getChicagoEnabled`, `setupComputerUseMCP`, or the Computer Use MCP setup error log.
- ✅ `restored-src/src/startup/chicagoMcpSetup.ts` keeps Computer Use gate and setup imports dynamic.
- ✅ Added focused index `docs/04-file-index/chicago-mcp-setup-index.md`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` remains 2/2 exports and `../src/commands.ts` remains 26/26 exports.
- ✅ Generated line-anchor validation checked 42431 rows with 0 errors.
- ✅ Focused moved-index validation checked 25 focused indexes, including `docs/04-file-index/chicago-mcp-setup-index.md`, with 0 errors.
- ✅ Docs path validation checked 3804 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

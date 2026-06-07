# Main MCP Commands Split Technical Checklist - 2026-06-07

## Task
Move the contiguous `claude mcp` Commander registration group out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `const mcp = program.command('mcp')` in `restored-src/src/main.tsx`.
- ✅ Confirmed the source block ends after `mcp.command('reset-project-choices')`.
- ✅ Confirmed direct dependencies: `createSortedHelpConfig`, `registerMcpAddCommand`, `registerMcpXaaIdpCommand`, `isXaaEnabled`, and dynamic MCP handler imports.
- ✅ Create a new startup helper for MCP command registration.
- ✅ Replace the inline MCP command block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `registerMcpAddCommand(mcp)` already lives in `restored-src/src/commands/mcp/addCommand.ts`.
- `registerMcpXaaIdpCommand(mcp)` already lives in `restored-src/src/commands/mcp/xaaIdpCommand.ts`.
- `isXaaEnabled()` is exported by `restored-src/src/services/mcp/xaaIdpLogin.ts`.
- The moved block dynamically imports MCP handlers from `restored-src/src/cli/handlers/mcp.tsx`.

## Implementation Notes
- The helper accepts the root Commander program and registers the `mcp` command family.
- Dynamic imports use `../cli/handlers/mcp.js` from the new `startup` directory and resolve to `restored-src/src/cli/handlers/mcp.tsx` in the restored source tree.
- The print-mode fast path remains in `main.tsx` before the helper call.
- Later command families remain in `main.tsx` for separate bounded splits.

## Verification Evidence
- ✅ Helper extraction complete: `restored-src/src/startup/mcpCommands.ts` has 74 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 rows.
- ✅ Main Commander index: 44 command registrations, 114 option registrations, 39 action handlers in `restored-src/src/main.tsx`.
- ✅ MCP Commander index: `docs/04-file-index/mcp-commander-index.md` lists moved MCP commands and options.
- ✅ Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- ✅ Generated line-anchor validation completed with 0 errors across 42348 rows.
- ✅ Focused Commander indexes validated with 0 line errors: `docs/04-file-index/main-commander-index.md`, `docs/04-file-index/conditional-root-options-index.md`, and `docs/04-file-index/mcp-commander-index.md`.
- ✅ `package` and `package 2` still have identical `cli.js`, `cli.js.map`, `package/package.json`, and `package 2/package.json` contents.

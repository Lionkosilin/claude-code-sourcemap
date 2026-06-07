# Main MCP Commands Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns all Commander subcommand registration after the print-mode fast path. The first complete subcommand group is `claude mcp`, starting at the `const mcp = program.command('mcp')` registration and ending after `mcp.command('reset-project-choices')`.

Confirmed source facts:
- `restored-src/src/main.tsx` calls `registerConditionalRootOptions(program)` before the print-mode fast path.
- `restored-src/src/main.tsx` registers `claude mcp` after the print-mode fast path, so print mode skips this subcommand group.
- The `claude mcp` block calls `createSortedHelpConfig()`, `registerMcpAddCommand(mcp)`, `registerMcpXaaIdpCommand(mcp)`, `isXaaEnabled()`, and dynamically imports `./cli/handlers/mcp.js`.
- `restored-src/src/commands/mcp/addCommand.ts` and `restored-src/src/commands/mcp/xaaIdpCommand.ts` already expose focused MCP subcommand registration helpers.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Preserve `claude mcp` registration order and handler behavior.
- Move only the contiguous MCP command group.
- Do not move server, ssh, open, auth, plugin, or later Commander groups in this task.
- Do not modify `package/`, `package 2/`, or sourcemap original inputs.

## Primary Goal
Extract `claude mcp` Commander registration into a focused startup helper so `main.tsx` becomes easier to navigate and future agents can reason about one command family at a time.

## Non-Goals
- Do not refactor MCP handler implementations.
- Do not change option text, defaults, hidden flags, handler names, or feature gates.
- Do not introduce a new command abstraction.
- Do not attempt to type every handler option more broadly than the source block already does.

## Expected Output
- A new `restored-src/src/startup/mcpCommands.ts` helper.
- `restored-src/src/main.tsx` delegates MCP command registration to that helper.
- Generated source indexes and `docs/04-file-index/main-commander-index.md` are refreshed.
- Handoff and refactor docs mention the new split and updated verification evidence.

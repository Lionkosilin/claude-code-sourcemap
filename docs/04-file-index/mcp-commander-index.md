# MCP Commander Index

## Purpose
Index the `claude mcp` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/mcpCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerMcpCommands(program)` after the print-mode fast path.
- `restored-src/src/startup/mcpCommands.ts` creates the root `mcp` command and registers MCP subcommands that are safe to skip in print mode.
- `mcp add` is delegated to `registerMcpAddCommand(mcp)` in `restored-src/src/commands/mcp/addCommand.ts`.
- `mcp xaa` is delegated to `registerMcpXaaIdpCommand(mcp)` in `restored-src/src/commands/mcp/xaaIdpCommand.ts` when `isXaaEnabled()` is true.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 8 | `mcp` | `program.command('mcp')` | Parent command. |
| 9 | `serve` | `mcp.command('serve')` | `mcpServeHandler` from `restored-src/src/cli/handlers/mcp.tsx`. |
| 26 | `add <name> <commandOrUrl> [args...]` | `registerMcpAddCommand(mcp)` | Registered in `restored-src/src/commands/mcp/addCommand.ts`. |
| 28 | `xaa` | `registerMcpXaaIdpCommand(mcp)` | Registered in `restored-src/src/commands/mcp/xaaIdpCommand.ts` when `isXaaEnabled()` is true. |
| 30 | `remove <name>` | `mcp.command('remove <name>')` | `mcpRemoveHandler` from `restored-src/src/cli/handlers/mcp.tsx`. |
| 38 | `list` | `mcp.command('list')` | `mcpListHandler` from `restored-src/src/cli/handlers/mcp.tsx`. |
| 44 | `get <name>` | `mcp.command('get <name>')` | `mcpGetHandler` from `restored-src/src/cli/handlers/mcp.tsx`. |
| 50 | `add-json <name> <json>` | `mcp.command('add-json <name> <json>')` | `mcpAddJsonHandler` from `restored-src/src/cli/handlers/mcp.tsx`. |
| 59 | `add-from-claude-desktop` | `mcp.command('add-from-claude-desktop')` | `mcpAddFromDesktopHandler` from `restored-src/src/cli/handlers/mcp.tsx`. |
| 67 | `reset-project-choices` | `mcp.command('reset-project-choices')` | `mcpResetChoicesHandler` from `restored-src/src/cli/handlers/mcp.tsx`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 9 | `serve` | `-d, --debug`; `--verbose` |
| 30 | `remove <name>` | `-s, --scope <scope>` |
| 50 | `add-json <name> <json>` | `-s, --scope <scope>`; `--client-secret` |
| 59 | `add-from-claude-desktop` | `-s, --scope <scope>` |

## Refactor Notes
- Keep this helper after the print-mode fast path in `restored-src/src/main.tsx`; print mode intentionally skips MCP subcommand registration.
- `mcp add` and `mcp xaa` already have focused registration modules and should not be inlined back into this helper.
- Future subcommand splits should get similarly focused indexes so `docs/04-file-index/main-commander-index.md` remains a `main.tsx` index rather than the only Commander map.

## Open Questions
- Whether a runtime `claude mcp --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.

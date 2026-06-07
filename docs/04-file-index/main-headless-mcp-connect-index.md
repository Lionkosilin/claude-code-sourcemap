# Main Headless MCP Connect Index

## Purpose
Index the print/headless MCP incremental connection helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessMcpConnect.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `connectHeadlessMcpServers(...)` at line 194.
- `restored-src/src/main.tsx` calls `connectHeadlessMcpServers(...)` at line 1578 after SDK beta setup and before headless deferred prefetch.
- `restored-src/src/startup/headlessMcpConnect.ts` imports `AppStateStore` from `restored-src/src/state/AppStateStore.ts`.
- `restored-src/src/startup/headlessMcpConnect.ts` imports `ScopedMcpServerConfig` from `restored-src/src/services/mcp/types.ts`.
- `restored-src/src/startup/headlessMcpConnect.ts` imports `getMcpToolsCommandsAndResources(...)` and `clearServerCache(...)` from `restored-src/src/services/mcp/client.ts`.
- `restored-src/src/startup/headlessMcpConnect.ts` imports `dedupClaudeAiMcpServers(...)` and `getMcpServerSignature(...)` from `restored-src/src/services/mcp/config.ts`.
- `restored-src/src/startup/headlessMcpConnect.ts` imports `excludeCommandsByServer(...)` and `excludeResourcesByServer(...)` from `restored-src/src/services/mcp/utils.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 22 | `connectHeadlessMcpServers` | Connects regular and claude.ai MCP servers for print/headless mode while incrementally updating `headlessStore`. |
| 31 | `connectMcpBatch` | Pushes pending clients, then replaces or appends connected clients and merges tools/commands for one config batch. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 20 | claude.ai timeout | Keeps the 5000 ms bounded wait used before proceeding with headless startup. |
| 35 | empty batch guard | Avoids work for zero-server config batches. |
| 36 | pending clients | Writes pending MCP clients into `headlessStore` before connecting. |
| 50 | batch connect | Calls `getMcpToolsCommandsAndResources(...)` and receives each settled client batch. |
| 55 | client merge | Replaces an existing client by name or appends a new one. |
| 58 | tool merge | Deduplicates accumulated MCP tools by `name`. |
| 59 | command merge | Deduplicates accumulated MCP commands by `name`. |
| 67 | regular checkpoint | Marks `before_connectMcp` before regular MCP connection. |
| 68 | regular await | Awaits regular MCP connection before claude.ai handling. |
| 71 | claude.ai promise | Starts claude.ai dedup and connection while preserving background continuation after timeout. |
| 78 | plugin dedup set | Builds the plugin server suppression set from URL signatures that duplicate claude.ai connectors. |
| 88 | connected cleanup guard | Only clears cache for suppressed clients that are already connected. |
| 93 | state filtering | Removes suppressed clients, tools, commands, and resources from MCP state. |
| 117 | manual dedup input | Excludes `plugin:*` configs before manual-server dedup. |
| 121 | manual dedup | Calls `dedupClaudeAiMcpServers(...)` before connecting claude.ai configs. |
| 128 | timeout race | Waits for claude.ai connection or the timeout, whichever wins. |
| 139 | timeout log | Logs when claude.ai connectors continue in the background. |
| 144 | claude.ai checkpoint | Marks `after_connectMcp_claudeai`. |

## Refactor Notes
- Keep this helper after `headlessStore` creation and before headless deferred prefetch.
- Keep `runHeadless(...)` outside this helper so print execution remains visible in `main.tsx`.
- Do not remove the connected-client guard before `clearServerCache(...)`.

## Open Questions
- Whether headless deferred prefetch and print import should become the next sibling startup helper remains unconfirmed.

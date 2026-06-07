# Main Headless MCP Connect Split Context - 2026-06-07

## Purpose
Record the context for extracting print/headless MCP incremental connection logic from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` defines `connectMcpBatch(...)` at line 1584 after headless session persistence and SDK beta setup.
- `connectMcpBatch(...)` first pushes pending MCP clients into `headlessStore` at lines 1586-1596.
- `connectMcpBatch(...)` calls `getMcpToolsCommandsAndResources(...)` at line 1597 and merges connected clients, tools, and commands into `headlessStore` at lines 1602-1610.
- The regular MCP batch is awaited between profiler checkpoints at lines 1621-1623.
- The claude.ai connector path sets `CLAUDE_AI_MCP_TIMEOUT_MS` to 5000 ms at line 1631.
- The claude.ai path suppresses plugin servers that duplicate claude.ai connectors at lines 1639-1680.
- Connected suppressed servers are cleaned up through `clearServerCache(...)` at line 1654.
- Manual-server deduplication uses `dedupClaudeAiMcpServers(...)` at line 1691.
- The bounded wait uses `Promise.race(...)` at lines 1695-1697 and logs a timeout at line 1700.
- After this split, `restored-src/src/main.tsx` imports `connectHeadlessMcpServers(...)` at line 194 and calls it at line 1578.
- `restored-src/src/startup/headlessMcpConnect.ts` exports `connectHeadlessMcpServers(...)` at line 22.
- `clearServerCache(...)` is exported by `restored-src/src/services/mcp/client.ts`.
- `dedupClaudeAiMcpServers(...)` and `getMcpServerSignature(...)` are exported by `restored-src/src/services/mcp/config.ts`.
- `excludeCommandsByServer(...)` and `excludeResourcesByServer(...)` are exported by `restored-src/src/services/mcp/utils.ts`.

## Constraints
- Preserve the pending-client write before actual connection.
- Preserve regular MCP connection as awaited before claude.ai connection.
- Preserve the 5000 ms claude.ai bounded wait and background continuation.
- Preserve plugin duplicate suppression, cleanup, and state filtering.
- Preserve manual-server deduplication before claude.ai connect.
- Do not move deferred prefetch, telemetry, print import, or `runHeadless(...)` in this split.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move headless MCP incremental connection and claude.ai dedup/timeout handling into a focused startup helper, then update line indexes and handoff docs.

## Risks
- Awaiting or not awaiting the wrong promise would change first-turn MCP tool availability.
- Moving suppression logic incorrectly could leave duplicate plugin/claude.ai servers or remove both copies.
- Clearing a never-connected server can trigger an unwanted connection, so the connected-client guard must remain.

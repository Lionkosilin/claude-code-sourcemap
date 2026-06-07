# Main MCP Resource Prefetch Split Context - 2026-06-07

## Purpose
Record the context for extracting interactive MCP resource prefetch promise assembly from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` calls `assembleResolvedMcpConfigs(...)` at line 1259 before this helper.
- `restored-src/src/main.tsx` calls `createMcpResourcePrefetchPromise(...)` at line 1265.
- `restored-src/src/main.tsx` suppresses transient unhandled rejection from `mcpPromise` at line 1291.
- `restored-src/src/main.tsx` uses `Awaited<typeof mcpPromise>` to initialize empty `mcpClients`, `mcpTools`, and `mcpCommands` between lines 1292 and 1294.
- `restored-src/src/startup/mcpResourcePrefetch.ts` creates `localMcpPromise` from `prefetchAllMcpResources(regularMcpConfigs)` for interactive sessions at line 28.
- `restored-src/src/startup/mcpResourcePrefetch.ts` creates `claudeaiMcpPromise` from `claudeaiConfigPromise.then(...)` for interactive sessions at line 31.
- `restored-src/src/startup/mcpResourcePrefetch.ts` merges local and claude.ai MCP prefetch results at line 41.
- `restored-src/src/startup/mcpResourcePrefetch.ts` deduplicates merged tools and commands by `name` at lines 43 and 44.
- `restored-src/src/services/mcp/client.ts` exports `prefetchAllMcpResources(...)` at line 2408.

## Constraints
- Preserve print/non-interactive behavior by returning an empty MCP prefetch result without connecting.
- Preserve interactive prefetch behavior for local and claude.ai configs.
- Preserve deduplication by `name` for tools and commands.
- Preserve the downstream `mcpPromise.catch(() => {})` location in `main.tsx`.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move MCP resource prefetch promise assembly into a focused startup helper while keeping connection timing and non-blocking behavior unchanged.

## Risks
- Awaiting `mcpPromise` here would block REPL rendering and turn-1 TTFT.
- Removing deduplication could duplicate MCP helper tools in app state.
- Moving the rejection suppression into the helper would obscure the interactive non-blocking startup contract.

## Open Questions
- Whether the later hook-start promise block should be split next is unconfirmed.

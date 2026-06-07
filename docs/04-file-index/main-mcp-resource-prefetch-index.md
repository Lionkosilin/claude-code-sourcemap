# Main MCP Resource Prefetch Index

## Purpose
Index the MCP resource prefetch promise assembly extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/mcpResourcePrefetch.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `createMcpResourcePrefetchPromise(...)` at line 189.
- `restored-src/src/main.tsx` calls `createMcpResourcePrefetchPromise(...)` at line 1265 after MCP config assembly and before session-start hook setup.
- `restored-src/src/main.tsx` keeps `mcpPromise.catch(() => {})` at line 1291.
- `restored-src/src/main.tsx` uses `Awaited<typeof mcpPromise>` to type empty MCP arrays between lines 1292 and 1294.
- `restored-src/src/startup/mcpResourcePrefetch.ts` imports `prefetchAllMcpResources(...)` from `restored-src/src/services/mcp/client.ts`.
- `restored-src/src/startup/mcpResourcePrefetch.ts` imports `ScopedMcpServerConfig` from `restored-src/src/services/mcp/types.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 13 | `createMcpResourcePrefetchPromise` | Builds the non-blocking MCP resource prefetch promise for interactive local and claude.ai MCP resources. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 5 | result type | Derives the helper result shape from the real `prefetchAllMcpResources(...)` return type. |
| 7 | empty result | Reuses an empty MCP result for print/non-interactive paths and empty claude.ai configs. |
| 26 | local promise | Starts local MCP prefetch only for interactive sessions. |
| 29 | claude.ai promise | Starts claude.ai MCP prefetch only for interactive sessions. |
| 31 | claude.ai config gate | Avoids calling `prefetchAllMcpResources(...)` when there are no claude.ai configs. |
| 41 | merge promise | Combines local and claude.ai prefetch results without awaiting in `main.tsx`. |
| 43 | tool dedup | Deduplicates merged MCP tools by `name`. |
| 44 | command dedup | Deduplicates merged MCP commands by `name`. |

## Refactor Notes
- Keep rejection suppression at the `main.tsx` call site so the non-blocking startup contract remains visible.
- Do not await this promise before REPL render.
- Do not merge headless per-server MCP connection behavior into this helper.

## Open Questions
- Interactive startup `SessionStart` hook promise setup was split later into `restored-src/src/startup/interactiveSessionStartHooks.ts`; see `docs/04-file-index/main-interactive-session-start-hooks-index.md`.

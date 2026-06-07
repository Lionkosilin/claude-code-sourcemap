# Main MCP Resource Prefetch Split Technical Checklist - 2026-06-07

## Task
Extract MCP resource prefetch promise assembly from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `prefetchAllMcpResources(...)` return shape.
- ✅ Confirm `mcpPromise` downstream typing and rejection suppression usage.
- ✅ Confirm helper should not await MCP resource prefetches.
- ✅ Create a new startup helper for MCP resource prefetch promise assembly.
- ✅ Replace the inline MCP prefetch promise block in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- `prefetchAllMcpResources(...)` returns `Promise<{ clients; tools; commands }>` from `restored-src/src/services/mcp/client.ts`.
- `mcpPromise` is not awaited in this block.
- `mcpPromise.catch(() => {})` remains separate from promise construction.

## Implementation Notes
- Export `createMcpResourcePrefetchPromise(...)` from `restored-src/src/startup/mcpResourcePrefetch.ts`.
- Return `Promise<Awaited<ReturnType<typeof prefetchAllMcpResources>>>`.
- Keep `uniqBy(..., 'name')` deduplication inside the helper.
- Keep the existing comments in or near the helper because they explain why print mode and interactive mode differ.

## Verification Evidence
- ✅ `restored-src/src/startup/mcpResourcePrefetch.ts` exports `createMcpResourcePrefetchPromise(...)` at line 13.
- ✅ `restored-src/src/main.tsx` imports `createMcpResourcePrefetchPromise(...)` at line 189 and calls it at line 1265.
- ✅ `restored-src/src/main.tsx` no longer imports `uniqBy` or `prefetchAllMcpResources(...)`.
- ✅ `restored-src/src/main.tsx` keeps `mcpPromise.catch(() => {})` at line 1291.
- ✅ `restored-src/src/startup/mcpResourcePrefetch.ts` derives its result type from `ReturnType<typeof prefetchAllMcpResources>` at line 5.
- ✅ `restored-src/src/startup/mcpResourcePrefetch.ts` preserves interactive local and claude.ai prefetch promises between lines 26 and 35.
- ✅ `restored-src/src/startup/mcpResourcePrefetch.ts` preserves tool and command deduplication by `name` at lines 43 and 44.
- ✅ Generated source indexes were later regenerated for 1973 `.ts` and `.tsx` files after the fresh-session launch split.
- ✅ Source inventory total lines: 515283.
- ✅ Source function index top-level declarations: 12652.
- ✅ Source feature line index anchors: 21027.
- ✅ Source inventory important anchors: 12910.
- ✅ Generated index validation later passed for 5919 file sections and 53299 anchors across 3 generated index trees after the fresh-session launch split.
- ✅ Focused index validation later passed for 79 index files, 1047 source path refs, and 209 line refs after the fresh-session launch split.
- ✅ Docs path validation later passed for 327 Markdown files and 8955 repository path refs after the fresh-session launch split.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.

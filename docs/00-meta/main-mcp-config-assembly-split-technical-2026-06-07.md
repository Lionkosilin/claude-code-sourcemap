# Main MCP Config Assembly Split Technical Checklist - 2026-06-07

## Task
Extract MCP config assembly from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `allMcpConfigs`, `regularMcpConfigs`, and `sdkMcpConfigs` downstream uses.
- ✅ Confirm `McpServerConfigSchema` includes SDK configs and `ScopedMcpServerConfig` can carry `type: 'sdk'`.
- ✅ Confirm helper must preserve `profileCheckpoint('action_mcp_configs_loaded')`.
- ✅ Create a new startup helper for resolved MCP config assembly.
- ✅ Replace the inline MCP config assembly block in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only type imports from `restored-src/src/main.tsx` where possible.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- `allMcpConfigs` is used for MCP client count telemetry.
- `regularMcpConfigs` is used for interactive MCP resource prefetching, context metrics, and headless MCP launch.
- `sdkMcpConfigs` is passed to headless launch.
- `mcpConfigPromise` is created earlier by `prepareMcpConfigPromises(...)`.

## Implementation Notes
- Export `assembleResolvedMcpConfigs(...)` from `restored-src/src/startup/mcpConfigAssembly.ts`.
- Return all three config maps from the helper.
- Keep the helper async because it awaits `mcpConfigPromise`.
- Keep MCP resource prefetching and `claudeaiConfigPromise` handling in `main.tsx`.

## Verification Evidence
- ✅ `restored-src/src/startup/mcpConfigAssembly.ts` exports `assembleResolvedMcpConfigs(...)` at line 14.
- ✅ `restored-src/src/main.tsx` imports `assembleResolvedMcpConfigs(...)` at line 190 and calls it at line 1259.
- ✅ `restored-src/src/main.tsx` no longer imports `McpSdkServerConfig`.
- ✅ `restored-src/src/startup/mcpConfigAssembly.ts` preserves `existingMcpConfigs` followed by `dynamicMcpConfig` spread order at lines 32-35.
- ✅ `restored-src/src/startup/mcpConfigAssembly.ts` preserves SDK partitioning at lines 38-46.
- ✅ `restored-src/src/startup/mcpConfigAssembly.ts` preserves `profileCheckpoint('action_mcp_configs_loaded')` at line 48.
- ✅ Generated source indexes were regenerated for 1957 `.ts` and `.tsx` files.
- ✅ Source inventory total lines: 514316.
- ✅ Source function index top-level declarations: 12599.
- ✅ Source feature line index anchors: 18163.
- ✅ Source inventory important anchors: 11852.
- ✅ Generated index validation passed for 7828 file sections and 42614 anchors.
- ✅ Focused index validation passed for 62 files and 95 source line refs.
- ✅ Docs path validation passed for 272 Markdown files and 5693 repository path refs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.

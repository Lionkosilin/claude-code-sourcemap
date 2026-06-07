# Main MCP Config Assembly Split Context - 2026-06-07

## Purpose
Record the context for extracting MCP config resolution, CLI override merging, SDK/regular splitting, and startup checkpointing from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` imports `assembleResolvedMcpConfigs(...)` at line 190.
- `restored-src/src/main.tsx` calls `startStartupBackgroundPrefetches(...)` at line 1250 before this helper.
- `restored-src/src/main.tsx` calls `assembleResolvedMcpConfigs(...)` at line 1259.
- `restored-src/src/main.tsx` uses returned `regularMcpConfigs` for interactive MCP prefetching at line 1274 and context metrics at line 1384.
- `restored-src/src/main.tsx` uses returned `allMcpConfigs` for `logTenguInit(...)` MCP count at line 1369.
- `restored-src/src/main.tsx` passes returned `sdkMcpConfigs` to `launchHeadlessAfterStore(...)` at line 1523.
- `restored-src/src/startup/mcpConfigAssembly.ts` awaits `mcpConfigPromise` at line 28.
- `restored-src/src/startup/mcpConfigAssembly.ts` logs MCP config resolution timing at line 29.
- `restored-src/src/startup/mcpConfigAssembly.ts` merges `existingMcpConfigs` and `dynamicMcpConfig` into `allMcpConfigs` at line 32.
- `restored-src/src/startup/mcpConfigAssembly.ts` separates `type === 'sdk'` configs into `sdkMcpConfigs` and other configs into `regularMcpConfigs` between lines 38 and 46.
- `restored-src/src/startup/mcpConfigAssembly.ts` calls `profileCheckpoint('action_mcp_configs_loaded')` at line 48.

## Constraints
- Preserve CLI `--mcp-config` override order over file-based configs.
- Preserve timing log text and checkpoint name.
- Preserve SDK-versus-regular config partitioning based on `typedConfig.type === 'sdk'`.
- Keep MCP resource prefetching outside this helper.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move MCP config assembly into a focused startup helper returning `allMcpConfigs`, `regularMcpConfigs`, and `sdkMcpConfigs`.

## Risks
- Reversing merge order would change settings precedence.
- Misclassifying SDK configs would affect headless SDK MCP setup.
- Moving MCP resource prefetching into this helper would broaden behavior beyond config assembly.

## Open Questions
- Whether interactive MCP prefetch promise assembly should be the next focused split is unconfirmed.

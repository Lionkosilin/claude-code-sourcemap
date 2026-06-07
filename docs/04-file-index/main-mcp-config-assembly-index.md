# Main MCP Config Assembly Index

## Purpose
Index the MCP config assembly extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/mcpConfigAssembly.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `assembleResolvedMcpConfigs(...)` at line 190.
- `restored-src/src/main.tsx` calls `assembleResolvedMcpConfigs(...)` at line 1259 after startup background prefetching and before MCP resource prefetching.
- `restored-src/src/main.tsx` uses returned `regularMcpConfigs` at lines 1274, 1384, and 1489.
- `restored-src/src/main.tsx` uses returned `allMcpConfigs` at line 1369.
- `restored-src/src/main.tsx` uses returned `sdkMcpConfigs` at line 1523.
- `restored-src/src/startup/mcpConfigAssembly.ts` imports `profileCheckpoint(...)` from `restored-src/src/utils/startupProfiler.ts`.
- `restored-src/src/startup/mcpConfigAssembly.ts` imports MCP config types from `restored-src/src/services/mcp/types.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 14 | `assembleResolvedMcpConfigs` | Awaits local MCP configs, applies dynamic config overrides, partitions SDK configs, and records the MCP-loaded startup checkpoint. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 8 | return type | Documents the three MCP config maps consumed by later startup code. |
| 20 | promise input type | Keeps the awaited local MCP config promise shape explicit. |
| 25 | config resolution | Preserves the original awaited boundary after trust-sensitive startup work. |
| 29 | timing log | Preserves the original MCP config resolution timing message. |
| 32 | merged config map | Preserves CLI `--mcp-config` override order over file-based configs. |
| 38 | SDK map allocation | Keeps SDK configs separate for headless launch. |
| 39 | regular map allocation | Keeps non-SDK configs separate for MCP resource prefetch and context metrics. |
| 40 | partition loop | Preserves `typedConfig.type === 'sdk'` classification. |
| 48 | profiler checkpoint | Preserves `action_mcp_configs_loaded` startup profiling. |
| 50 | return object | Returns `allMcpConfigs`, `regularMcpConfigs`, and `sdkMcpConfigs` to `main.tsx`. |

## Refactor Notes
- Keep MCP resource prefetching outside this helper.
- Keep `dynamicMcpConfig` spread after `existingMcpConfigs`.
- Do not remove SDK partitioning without auditing `launchHeadlessAfterStore(...)` and SDK MCP setup.

## Open Questions
- Whether MCP resource prefetch promise assembly should be the next split remains unconfirmed.

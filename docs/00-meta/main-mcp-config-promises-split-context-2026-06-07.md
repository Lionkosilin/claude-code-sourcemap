# Main MCP Config Promises Split Context - 2026-06-07

## Purpose
Record the context for extracting Claude.ai and local MCP config promise setup from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `prepareToolPermissionContext(...)` in `restored-src/src/main.tsx`.
- The block creates `claudeaiConfigPromise` for non-interactive sessions when strict MCP config, enterprise MCP config, and bare mode do not block it.
- The Claude.ai branch calls `fetchClaudeAIMcpConfigsIfEligible()` and filters the returned configs through `filterMcpServersByPolicy(...)`.
- The Claude.ai branch writes a warning to stderr when enterprise policy blocks fetched MCP servers.
- The local MCP branch logs `[STARTUP] Loading MCP configs...`, captures `mcpConfigStart`, and creates `mcpConfigPromise`.
- The local MCP branch resolves to an empty server map when `strictMcpConfig` or `isBareMode()` is true.
- Otherwise the local MCP branch calls `getClaudeCodeMcpConfigs(dynamicMcpConfig)`.
- The `.then(...)` callback records `mcpConfigResolvedMs` for a later startup log.

## Constraints
- Preserve the early promise kickoff before input-format validation and setup screens.
- Preserve policy warning text for blocked Claude.ai MCP servers.
- Preserve `mcpConfigStart` for later awaited-at logging.
- Preserve the mutable `mcpConfigResolvedMs` behavior; return a getter or equivalent live value rather than a stale primitive.
- Do not move later MCP resource prefetch, MCP tool/resource assembly, or session setup.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only MCP config promise creation into a focused startup helper.

## Risks
- Returning `mcpConfigResolvedMs` as a primitive would freeze it at `undefined` before the promise resolves.
- Starting the promises later would reduce intended overlap with setup, command loading, and trust dialog.
- Pulling downstream MCP assembly into this helper would increase scope and import-cycle risk.

## Open Questions
- Whether later MCP resource prefetch and merged config assembly should become separate helpers remains unconfirmed.

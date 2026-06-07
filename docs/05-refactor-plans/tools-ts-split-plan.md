# Tools TS Split Plan

## Purpose
Record the low-risk split of `restored-src/src/tools.ts` and remaining follow-up work.

## Source Facts
- `restored-src/src/tools.ts` exports tool preset parsing, base tool assembly, permission filtering, and merged tool pool helpers.
- It imports many tool implementations from `restored-src/src/tools/*`.
- It uses `feature(...)`, environment checks, lazy `require`, and permission context filtering.

## Key Files
- `restored-src/src/tools.ts`: compatibility facade.
- `restored-src/src/tools/registry/baseTools.ts`: base and optional tool assembly.
- `restored-src/src/tools/registry/filtering.ts`: deny-rule filtering.
- `restored-src/src/tools/registry/runtimeTools.ts`: runtime `getTools`.
- `restored-src/src/tools/registry/toolPool.ts`: pool merge helpers.
- `restored-src/src/Tool.ts`: tool context and type hub.
- `restored-src/src/constants/tools.ts`: exported tool policy constants.

## Main Interfaces
Keep these exports stable:
- `TOOL_PRESETS`.
- `parseToolPreset(...)`.
- `getToolsForDefaultPreset()`.
- `getAllBaseTools()`.
- `filterToolsByDenyRules(...)`.
- `getTools(permissionContext)`.
- `assembleToolPool(...)`.
- `getMergedTools(...)`.

## Runtime Flow
The completed split preserves the `tools.ts` facade and keeps tool order, feature-gated inclusion, environment-gated inclusion, MCP/dynamic tool merging, and deny-rule filtering behind focused modules.

## Dependencies
Tool registry depends on permissions, feature flags, environment variables, embedded search tools, PowerShell enablement, task/todo enablement, MCP tools, and synthetic output tools.

## Risks
- Tool ordering may affect model-visible tool schemas and prompt cache behavior.
- Lazy `require` calls break cycles for team/message tools.
- Permission filtering must still match runtime tool name rules.

## Refactor Notes
Completed extraction:
- base tool imports and ordering
- optional feature-gated tools
- environment-gated tools
- permission filtering helpers
- dynamic/MCP merge helpers

Remaining follow-up:
- Add stronger TypeScript/build verification if tooling becomes available.
- Consider a second split of optional feature-gated tool definitions from `baseTools.ts`.

## Open Questions
- The expected tool list for each feature-flag combination is not documented.

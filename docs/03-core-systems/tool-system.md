# Tool System

## Purpose
The tool system defines model-callable capabilities, assembles the runtime tool pool, and applies permission-context filtering before tools are exposed.

## Source Facts
- `restored-src/src/Tool.ts` defines `ToolUseContext`, `ToolPermissionContext`, `ToolInputJSONSchema`, and related tool execution context types.
- `restored-src/src/tools.ts` is now a compatibility facade over focused registry modules.
- `restored-src/src/tools.ts` exports `TOOL_PRESETS`, `getAllBaseTools`, `getTools`, `filterToolsByDenyRules`, `assembleToolPool`, and `getMergedTools`.
- Tool implementations live under `restored-src/src/tools/*`.

## Key Files
- `restored-src/src/Tool.ts`: central tool types and execution context.
- `restored-src/src/tools.ts`: compatibility facade for tool registry exports.
- `restored-src/src/tools/registry/baseTools.ts`: base tool imports, presets, optional feature-gated tool assembly, and `getAllBaseTools`.
- `restored-src/src/tools/registry/filtering.ts`: permission deny-rule filtering.
- `restored-src/src/tools/registry/runtimeTools.ts`: runtime built-in tool selection.
- `restored-src/src/tools/registry/toolPool.ts`: built-in/MCP tool pool merging helpers.
- `restored-src/src/tools/BashTool/BashTool.tsx`: shell tool implementation.
- `restored-src/src/tools/FileReadTool/FileReadTool.ts`: file read tool.
- `restored-src/src/tools/FileEditTool/FileEditTool.ts`: file edit tool.

## Main Interfaces
- `ToolUseContext`: runtime context passed to tool calls.
- `ToolPermissionContext`: current permission mode and rule sets.
- `getAllBaseTools(): Tools`.
- `getTools(permissionContext: ToolPermissionContext): Tools`.
- `assembleToolPool(...)`.
- `getMergedTools(...)`.

## Runtime Flow
The registry starts with base tools, conditionally includes feature-gated or environment-gated tools, filters by permission deny rules, and then merges base, MCP, synthetic output, and other dynamic tools as needed. The resulting pool is passed through the model/query path via `ToolUseContext`.

## Dependencies
Tools depend on permissions, MCP clients, app state, message types, file state caches, model settings, and UI callbacks for interactive tool rendering.

## Risks
- Registry modules still include build-time flags, environment checks, lazy `require`, and runtime permission filtering inherited from the original `tools.ts`.
- Some lazy imports exist to break circular dependencies.
- Tool ordering may affect prompt/tool cache behavior and model-visible schema stability.

## Refactor Notes
The first compatible split is complete: `tools.ts` remains the export facade, while registry responsibilities are split under `restored-src/src/tools/registry`. Later work can further split optional feature-gated tool definitions if stronger build verification exists.

## Open Questions
- The complete feature flag matrix for all optional tools is not available in the repository.

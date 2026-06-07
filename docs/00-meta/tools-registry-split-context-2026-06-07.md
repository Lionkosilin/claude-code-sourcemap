# Tools Registry Split Context 2026-06-07

## Purpose
Record context for the first compatible source split: extracting the tool registry implementation behind `restored-src/src/tools.ts`.

## Source Facts
- `restored-src/src/tools.ts` is a central registry facade imported by 17 source files.
- Existing callers import from `../tools.js`, `../../tools.js`, `./tools.js`, or `src/tools.js`.
- The public exports include tool presets, base tool assembly, permission filtering, runtime tool selection, and MCP/built-in tool pool helpers.
- `restored-src/src/tools.ts` also re-exports agent disallowed/allowed tool constants from `restored-src/src/constants/tools.ts`.

## Key Files
- `restored-src/src/tools.ts`
- `restored-src/src/tools/registry/baseTools.ts`
- `restored-src/src/tools/registry/filtering.ts`
- `restored-src/src/tools/registry/runtimeTools.ts`
- `restored-src/src/tools/registry/toolPool.ts`

## Main Interfaces
Must remain compatible:
- `TOOL_PRESETS`
- `ToolPreset`
- `parseToolPreset`
- `getToolsForDefaultPreset`
- `getAllBaseTools`
- `filterToolsByDenyRules`
- `getTools`
- `assembleToolPool`
- `getMergedTools`
- `REPL_ONLY_TOOLS`
- agent allowed/disallowed constants

## Runtime Flow
No runtime behavior should change. `tools.ts` remains the import facade, while focused registry modules own implementation details.

## Dependencies
The split depends on existing tool implementation paths, feature gates through `bun:bundle`, permission helpers, environment helpers, and lazy `require` calls that avoid cycles.

## Risks
- Tool order may affect prompt/tool cache behavior.
- Lazy `require` calls may be needed to avoid circular dependencies.
- Import comments warn that ant-only import markers should not be reordered casually.

## Refactor Notes
Keep the original export path stable. Do not update callers in this first split.

## Open Questions
- No standard TypeScript build check is available from package scripts.


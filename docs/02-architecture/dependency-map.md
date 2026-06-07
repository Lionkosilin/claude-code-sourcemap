# Dependency Map

## Purpose
Provide a compact dependency map for high-level source navigation.

## Source Facts
- `restored-src/src/main.tsx` imports `getCommands` from `restored-src/src/commands.ts`.
- `restored-src/src/main.tsx` imports `getTools` from `restored-src/src/tools.ts`.
- `restored-src/src/commands.ts` imports built-in commands and dynamic skill/plugin command loaders.
- `restored-src/src/tools.ts` imports built-in tools and feature-gated tool modules.
- `restored-src/src/Tool.ts` imports command, permission, message, MCP, app state, and hook types.

## Key Files
- `restored-src/src/main.tsx`
- `restored-src/src/commands.ts`
- `restored-src/src/tools.ts`
- `restored-src/src/Tool.ts`
- `restored-src/src/types/command.ts`

## Main Interfaces
- Commands depend on `Command`.
- Tools depend on `Tool`, `Tools`, `ToolUseContext`, and `ToolPermissionContext`.
- Runtime depends on settings, auth, policy, MCP, plugins, skills, and UI.

## Runtime Flow
The dependency direction is broadly: entrypoint -> startup orchestration -> registries -> subsystem implementations -> shared types/utilities. Some lazy imports intentionally reverse or defer this direction to break cycles.

## Dependencies
Notable cross-cutting dependencies:
- `bootstrap/state.ts` for global session state.
- `utils/settings` and `utils/auth` for configuration/authentication.
- `services/mcp` and `utils/plugins` for dynamic capabilities.
- `hooks/useCanUseTool.tsx` and `utils/permissions` for safety gates.

## Risks
- The `Tool.ts` type hub has many imports, making it sensitive to cycle changes.
- Registry files contain build-time feature gates and environment checks.

## Refactor Notes
When splitting a central file, keep the original file as the compatibility export surface first.

## Open Questions
- A generated import graph has not been committed yet.


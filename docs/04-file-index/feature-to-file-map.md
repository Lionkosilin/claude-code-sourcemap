# Feature To File Map

## Purpose
Map common feature areas to likely source files for faster agent navigation.

## Source Facts
- Paths below are based on existing files and inspected imports.

## Key Files
- CLI startup: `restored-src/src/entrypoints/cli.tsx`, `restored-src/src/main.tsx`.
- Slash commands: `restored-src/src/commands.ts`, `restored-src/src/commands/*`.
- Tools: `restored-src/src/tools.ts`, `restored-src/src/tools/*`.
- Permissions: `restored-src/src/types/permissions.ts`, `restored-src/src/utils/permissions/*`, `restored-src/src/hooks/useCanUseTool.tsx`.
- Interactive UI: `restored-src/src/screens/REPL.tsx`, `restored-src/src/components/*`, `restored-src/src/ink/*`.
- MCP: `restored-src/src/services/mcp/*`.
- Plugins: `restored-src/src/utils/plugins/*`, `restored-src/src/plugins/*`.
- Skills: `restored-src/src/skills/*`.
- Auth/config/settings: `restored-src/src/utils/auth.ts`, `restored-src/src/utils/config.ts`, `restored-src/src/utils/settings/*`.
- Session storage: `restored-src/src/utils/sessionStorage.ts`, `restored-src/src/history.ts`.
- API/model calls: `restored-src/src/services/api/claude.ts`, `restored-src/src/utils/model/*`.
- Remote bridge: `restored-src/src/bridge/*`, `restored-src/src/remote/*`.
- Telemetry: `restored-src/src/services/analytics/*`, `restored-src/src/utils/diagLogs.ts`, `restored-src/src/utils/debug.ts`.
- Per-file role, public surface, dependency groups, and important line anchors: `docs/04-file-index/source-file-inventory/README.md`.
- Per-file declarations and line numbers: `docs/04-file-index/source-function-index/README.md`.
- Deeper per-file feature/function/method line numbers: `docs/04-file-index/source-feature-line-index/README.md`.

## Main Interfaces
Use this map for discovery only. Confirm exact function signatures in source before implementation.

## Runtime Flow
Features are composed by startup and session code rather than isolated behind a single app framework boundary.

## Dependencies
Most feature areas depend on shared types, settings, app state, and telemetry.

## Risks
- Some feature names correspond to multiple runtime modes.
- Similar names can appear in commands, tools, services, and UI components.

## Refactor Notes
When assigning work, scope the agent to one feature area and name the exact files it may inspect or modify. Include the matching generated source-file-inventory, source-function-index, and source-feature-line-index groups so the agent has file roles plus line-number anchors.

## Open Questions
- A more detailed map from each slash command to implementation file can be generated later.

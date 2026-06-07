# High-Level Architecture

## Purpose
Summarize the major runtime subsystems of the restored Claude CLI.

## Source Facts
- `restored-src/src/entrypoints/cli.tsx` is a bootstrap entrypoint with fast paths.
- `restored-src/src/main.tsx` imports configuration, telemetry, commands, tools, MCP, plugins, skills, permissions, session, UI, and remote systems.
- `restored-src/src/screens/REPL.tsx` is the large interactive UI/session component.
- `restored-src/src/QueryEngine.ts` provides a non-React query engine class.
- `restored-src/src/services/api/claude.ts` contains API query functions such as `queryWithModel`.

## Key Files
- `restored-src/src/entrypoints/cli.tsx`: fast command dispatch.
- `restored-src/src/main.tsx`: full startup orchestration.
- `restored-src/src/commands.ts`: slash command registry.
- `restored-src/src/tools.ts`: tool registry.
- `restored-src/src/query.ts`: model/tool loop support.

## Main Interfaces
- `Command` from `restored-src/src/types/command.ts`.
- `ToolUseContext` from `restored-src/src/Tool.ts`.
- `QueryEngine` from `restored-src/src/QueryEngine.ts`.

## Runtime Flow
CLI execution starts in the bootstrap entrypoint. Fast paths handle version, bridge, native host, background/session, and other special modes before loading the full CLI. The full path initializes settings, auth, telemetry, policy, plugins, skills, MCP, commands, tools, app state, and then runs either interactive UI or non-interactive query handling.

## Dependencies
Architecture depends on cross-cutting modules: settings, auth, permissions, model selection, MCP, plugins, skills, telemetry, and terminal rendering.

## Risks
- `main.tsx` is a high-risk central dependency because it wires many subsystems directly.
- Feature-gated imports may be dead-code-eliminated in some builds.

## Refactor Notes
Preserve startup order. In particular, top-level side effects and deferred prefetches in entrypoints must remain ordered.

## Open Questions
- The exact production build feature matrix is not included in this repository.


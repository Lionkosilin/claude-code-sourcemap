# Directories Index

## Purpose
Map top-level restored source directories to their apparent responsibilities.

## Source Facts
- Top-level file count inspection shows the largest groups are `utils`, `components`, `commands`, `tools`, `services`, `hooks`, and `ink`.
- Directory responsibilities are inferred from names and inspected entry files.

## Key Files
- `restored-src/src/commands`: command implementations.
- `restored-src/src/tools`: model-callable tool implementations.
- `restored-src/src/services`: API, MCP, analytics, compact, LSP, plugin, and other services.
- `restored-src/src/utils`: shared utilities, settings, auth, shell, permissions, plugins, session, model, and filesystem helpers.
- `restored-src/src/components`: terminal UI components.
- `restored-src/src/hooks`: React/runtime hooks.
- `restored-src/src/ink`: terminal renderer internals.
- `restored-src/src/bridge`: remote bridge and remote-control behavior.
- `restored-src/src/skills`: skill loading and bundled skills.
- `restored-src/src/plugins`: built-in plugin registration.

## Main Interfaces
Directory-level interfaces are not centralized. Use subsystem docs for exact exports.

## Runtime Flow
Startup assembles runtime behavior from these directories through `main.tsx`, `commands.ts`, `tools.ts`, and the REPL/query paths.

## Dependencies
Many directories depend back on `utils`, `types`, `constants`, and runtime state in `bootstrap/state.ts`.

## Risks
- `utils` is broad and should not be treated as a single coherent subsystem.
- Some directories include both UI and business logic.

## Refactor Notes
Future refactors should introduce subsystem-specific internal indexes rather than expanding generic `utils`.

## Open Questions
- The original package ownership boundaries are unknown.


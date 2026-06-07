# Important Files Index

## Purpose
Index the files a future agent should inspect first when working on Claude CLI behavior or refactors.

## Source Facts
- The restored source root is `restored-src/src`.
- Core runtime entrypoints and registries are concentrated in a small number of files.

## Key Files
- `restored-src/src/entrypoints/cli.tsx`: bootstrap and fast-path dispatcher.
- `restored-src/src/main.tsx`: full CLI startup orchestration.
- `restored-src/src/commands.ts`: command registry and dynamic command loading.
- `restored-src/src/tools.ts`: tool registry and tool pool assembly.
- `restored-src/src/Tool.ts`: central tool context and tool type hub.
- `restored-src/src/types/command.ts`: command type definitions.
- `restored-src/src/types/permissions.ts`: permission type definitions.
- `restored-src/src/screens/REPL.tsx`: interactive session UI and loop.
- `restored-src/src/QueryEngine.ts`: class-based query engine.
- `restored-src/src/query.ts`: query loop support.
- `docs/04-file-index/source-file-inventory/README.md`: generated per-file inventory with role inference, public surface, dependency groups, and important line anchors.
- `docs/04-file-index/source-directory-index/README.md`: generated directory-level inventory covering every restored source file with first important anchors.
- `docs/04-file-index/source-anchor-index/README.md`: generated reverse lookup from important anchor names to source files and line numbers.
- `docs/04-file-index/source-function-index/README.md`: generated per-file declaration and line-number index for all restored source files.
- `docs/04-file-index/source-feature-line-index/README.md`: generated deeper per-file feature/function/method line-number index for all restored source files.
- `docs/04-file-index/validate-source-indexes.mjs`: reusable validation script for generated source index coverage, README counts, and line anchors.
- `docs/04-file-index/main-commander-index.md`: generated Commander command, option, and action-handler line index for `restored-src/src/main.tsx`.

## Main Interfaces
- `main()`
- `getCommands(...)`
- `getTools(...)`
- `ToolUseContext`
- `Command`
- `PermissionMode`
- `QueryEngine`

## Runtime Flow
These files form the main path from CLI invocation to startup, command/tool assembly, session execution, model/tool loop, and permissions.

## Dependencies
Important files depend on settings, auth, telemetry, MCP, plugins, skills, permissions, and terminal UI.

## Risks
- These files are high fan-in or high fan-out; edits can affect many runtime modes.
- Several files contain dynamic imports or lazy `require` calls for startup performance and circular dependency control.

## Refactor Notes
Before editing any listed file, read the matching core system doc, the relevant refactor plan, and the generated inventory entry for the file. Use the source-directory index to locate a directory and its files, the source-file inventory for file role and dependency context, the source-anchor index to reverse lookup retained important names, the source-function index for compact top-level declarations, the source-feature-line index for deeper function/method anchors, and the Commander index before editing `main.tsx` command registration. After regenerating source indexes, run `node docs/04-file-index/validate-source-indexes.mjs`.

## Open Questions
- A generated import graph has not yet been added.

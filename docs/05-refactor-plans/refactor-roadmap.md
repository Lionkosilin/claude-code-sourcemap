# Refactor Roadmap

## Purpose
Define the staged source-cleanup plan after the documentation phase.

## Source Facts
- The first documentation phase intentionally did not modify `restored-src/src`; later compatible source splits have begun behind facade files.
- The highest-priority central files are `restored-src/src/main.tsx`, `restored-src/src/commands.ts`, and `restored-src/src/tools.ts`.
- The source tree is restored from source map contents, not proven to be the original internal repository layout.

## Key Files
- `restored-src/src/main.tsx`
- `restored-src/src/commands.ts`
- `restored-src/src/tools.ts`

## Main Interfaces
Preserve these compatibility exports during first refactors:
- `main()` and `startDeferredPrefetches()`.
- `getCommands(...)`, `filterCommandsForRemoteMode(...)`, and command lookup helpers.
- `getAllBaseTools()`, `getTools(...)`, `assembleToolPool(...)`, and `getMergedTools(...)`.

## Runtime Flow
Refactor in the same order runtime composes behavior: startup phases first, then command registry, then tool registry. Leave lower-level implementation files untouched until central orchestration is easier to read.

## Dependencies
Refactors depend on settings, auth, permissions, plugins, skills, MCP, telemetry, and UI startup order.

## Risks
- Import timing and lazy `require` calls may be behaviorally significant.
- Without a build script, verification may rely on static and targeted runtime checks.

## Refactor Notes
Suggested stages:
1. Documentation and import map only.
2. Extract startup phase helpers from `main.tsx`.
3. Continue extracting command registry submodules behind `commands.ts` only when a smaller focused slice is clear.
4. Extract tool registry submodules behind `tools.ts`.
5. Continue bounded `main.tsx` Commander/subcommand extraction only when `docs/04-file-index/main-commander-index.md` shows a clear contiguous group.
6. Reassess larger files such as `REPL.tsx`, `services/mcp/client.ts`, and `utils/plugins/pluginLoader.ts`.

## Open Questions
- Which static check or runtime smoke test should become the standard verification command.

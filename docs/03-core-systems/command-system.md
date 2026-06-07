# Command System

## Purpose
The command system defines slash-style and local commands, loads built-in and dynamic commands, and filters command availability for different runtime modes.

## Source Facts
- `restored-src/src/types/command.ts` defines the `Command` union.
- `restored-src/src/commands.ts` remains the compatibility facade for command registry helpers.
- `restored-src/src/commands.ts` defines `getCommands`, cache clearing helpers, and compatibility exports.
- `restored-src/src/commands/registry/availability.ts` defines `meetsAvailabilityRequirement`.
- `restored-src/src/commands/registry/builtInCommands.ts` defines built-in command imports, feature-gated command requires, `INTERNAL_ONLY_COMMANDS`, `COMMANDS`, and `builtInCommandNames`.
- `restored-src/src/commands/registry/lookup.ts` defines command lookup and description-formatting helpers.
- `restored-src/src/commands/registry/remoteFiltering.ts` defines remote and bridge command allowlists plus filtering predicates.
- `restored-src/src/commands/registry/dynamicLoading.ts` defines dynamic skill/plugin/workflow loading and the memoized `loadAllCommands`.
- `restored-src/src/commands/registry/skillSelectors.ts` defines MCP skill filtering and model-visible skill selector helpers.

## Key Files
- `restored-src/src/types/command.ts`: command type definitions.
- `restored-src/src/commands.ts`: command facade, dynamic command filtering, cache clearing, and compatibility exports.
- `restored-src/src/commands/registry/availability.ts`: auth/provider availability predicate.
- `restored-src/src/commands/registry/builtInCommands.ts`: built-in command definitions and feature-gated command definitions.
- `restored-src/src/commands/registry/lookup.ts`: command lookup and source-aware description formatting.
- `restored-src/src/commands/registry/remoteFiltering.ts`: remote/bridge command allowlists and filtering predicates.
- `restored-src/src/commands/registry/dynamicLoading.ts`: dynamic skill/plugin/workflow loading.
- `restored-src/src/commands/registry/skillSelectors.ts`: model-visible skill selector helpers.
- `restored-src/src/commands/*`: individual command implementations.
- `restored-src/src/skills/loadSkillsDir.ts`: dynamic skill command loading.
- `restored-src/src/utils/plugins/loadPluginCommands.ts`: plugin command loading.

## Main Interfaces
- `Command`: union of prompt, local, and local JSX commands.
- `PromptCommand`: model-visible prompt expansion command.
- `LocalCommand`: lazy-loaded local command.
- `LocalJSXCommand`: lazy-loaded React/Ink command.
- `getCommands(cwd: string): Promise<Command[]>`.
- `filterCommandsForRemoteMode(commands: Command[]): Command[]`.
- `findCommand(commandName: string, commands: Command[]): Command | undefined`.

## Runtime Flow
Built-in commands are assembled in `COMMANDS` from `restored-src/src/commands/registry/builtInCommands.ts`. `getCommands` in `restored-src/src/commands.ts` passes that built-in supplier to `loadAllCommands`, then filters the merged command list by availability and enablement. Commands are later filtered for mode safety and lookup aliases before they are surfaced to the REPL, prompt input, non-interactive paths, or model-visible tool contexts.

## Dependencies
The command system depends on auth/provider checks, settings source names, plugin loading, bundled skills, dynamic skill directories, MCP-derived commands, and feature flags.

## Risks
- `restored-src/src/commands/registry/builtInCommands.ts` still has many static imports and feature-gated `require(...)` calls in one file.
- Reordering imports in `builtInCommands.ts` can break comments that explicitly preserve ant-only or dead-code-elimination markers.
- Command availability and command enablement are different concepts and must not be merged casually.

## Refactor Notes
Compatible helper splits are complete: availability, lookup/formatting, remote/bridge filtering, dynamic command source loading, skill selectors, and built-in command definitions live under `restored-src/src/commands/registry`, while `commands.ts` remains the public facade. Remaining split candidates:
- smaller subgroups inside `restored-src/src/commands/registry/builtInCommands.ts` if command definition imports need further categorization.

## Open Questions
- Which commands are external-product features versus internal-only features depends on runtime auth and build-time flags.

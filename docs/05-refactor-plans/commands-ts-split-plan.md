# Commands TS Split Plan

## Purpose
Record the low-risk helper split of `restored-src/src/commands.ts` and remaining follow-up work.

## Source Facts
- `restored-src/src/commands.ts` defines `COMMANDS`, `getCommands`, cache clearing helpers, and compatibility exports.
- `restored-src/src/commands/registry/availability.ts` defines `meetsAvailabilityRequirement`.
- `restored-src/src/commands/registry/lookup.ts` defines command lookup and description formatting helpers.
- `restored-src/src/commands/registry/remoteFiltering.ts` defines remote and bridge command allowlists plus filtering predicates.
- `restored-src/src/commands/registry/dynamicLoading.ts` defines dynamic skill/plugin/workflow loading and the memoized `loadAllCommands`.
- `restored-src/src/commands/registry/skillSelectors.ts` defines MCP skill filtering and model-visible skill selector helpers.
- `restored-src/src/commands/registry/builtInCommands.ts` defines built-in command imports, feature-gated command requires, `INTERNAL_ONLY_COMMANDS`, `COMMANDS`, and `builtInCommandNames`.

## Key Files
- `restored-src/src/commands.ts`: current compatibility facade.
- `restored-src/src/commands/registry/availability.ts`: auth/provider availability predicate.
- `restored-src/src/commands/registry/builtInCommands.ts`: built-in and feature-gated command definitions.
- `restored-src/src/commands/registry/lookup.ts`: lookup and formatting helpers.
- `restored-src/src/commands/registry/remoteFiltering.ts`: remote/bridge filtering helpers.
- `restored-src/src/commands/registry/dynamicLoading.ts`: dynamic skill/plugin/workflow loading.
- `restored-src/src/commands/registry/skillSelectors.ts`: skill selector helpers.
- `restored-src/src/types/command.ts`: command interface.
- `restored-src/src/skills/loadSkillsDir.ts`: dynamic skill commands.
- `restored-src/src/utils/plugins/loadPluginCommands.ts`: plugin commands.

## Main Interfaces
Keep these exports stable:
- `getCommands(cwd)`.
- `clearCommandMemoizationCaches()`.
- `clearCommandsCache()`.
- `filterCommandsForRemoteMode(commands)`.
- `findCommand(...)`, `hasCommand(...)`, `getCommand(...)`.
- `formatDescriptionWithSource(...)`.

## Runtime Flow
`getCommands` continues to merge built-ins and dynamic commands, apply enablement and availability checks, and return command objects with the same names and aliases.

## Dependencies
Command loading depends on auth/provider state, settings, plugins, skills, workflows, MCP, feature flags, and memoized caches.

## Risks
- `CommandAvailability` and `isEnabled` serve different purposes.
- Memoization cache clearing must continue to clear all dynamic command sources.
- Feature-gated imports may rely on build-time dead-code elimination.

## Refactor Notes
Completed extraction:
- availability predicate
- command lookup helpers
- source-aware description formatting
- remote/bridge filtering
- dynamic skill/plugin/workflow loading
- skill-tool selector helpers
- built-in command definitions and built-in command-name memoizer

Remaining extraction candidates:
- smaller command definition subgroups inside `restored-src/src/commands/registry/builtInCommands.ts` if further reduction is needed

## Open Questions
- Whether command ordering is user-visible through help/typeahead should be verified before moving lists.

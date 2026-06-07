# Commands Dynamic Loading Split Context 2026-06-07

## Purpose
Record the context for extracting dynamic command source loading from `restored-src/src/commands.ts`.

## Source Facts
- `restored-src/src/commands.ts` currently loads skill directory commands, plugin skills, bundled skills, built-in plugin skills, plugin commands, and workflow commands.
- `loadAllCommands` is memoized by `cwd` and composes dynamic command sources before static built-in commands.
- `getCommands` still applies availability and enablement checks after `loadAllCommands`.
- `getSkillToolCommands` and `getSlashCommandToolSkills` are public facade exports from `restored-src/src/commands.ts`.

## Key Files
- `restored-src/src/commands.ts`
- `restored-src/src/commands/registry/dynamicLoading.ts`
- `restored-src/src/skills/loadSkillsDir.ts`
- `restored-src/src/utils/plugins/loadPluginCommands.ts`
- Workflow command loading uses the import specifier `tools/WorkflowTool/createWorkflowCommand.js`; the corresponding recovered source file is not present in this tree.

## Main Interfaces
The `commands.ts` facade must continue exporting:
- `getCommands`
- `clearCommandMemoizationCaches`
- `clearCommandsCache`
- `getMcpSkillCommands`
- `getSkillToolCommands`
- `getSlashCommandToolSkills`

## Runtime Flow
`commands.ts` should continue constructing static built-in commands locally, then pass that built-in command supplier into the dynamic loading module so the final order remains dynamic sources followed by built-ins.

## Dependencies
The new module may import skills, bundled skills, plugin command loaders, workflow command loaders, logging helpers, `memoize`, `bun:bundle` feature flags, and the centralized `Command` type.

## Risks
- Command ordering is user-visible through help/typeahead and model-visible skill lists.
- Memoization cache clearing must still clear the memoized `loadAllCommands` function.
- Workflow command loading is feature-gated through `bun:bundle` and dynamic `require`.
- Plugin and skill loading failures are intentionally caught and logged without breaking command startup.

## Refactor Notes
Keep skill-tool public selectors in `commands.ts` for now because they call `getCommands` and would otherwise introduce an avoidable reverse dependency.

## Open Questions
- Whether skill-tool selectors should later move to a separate module with an explicit dependency injection boundary.

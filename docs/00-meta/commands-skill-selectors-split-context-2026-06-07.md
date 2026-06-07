# Commands Skill Selectors Split Context 2026-06-07

## Purpose
Record the context for extracting model-visible skill command selectors from `restored-src/src/commands.ts`.

## Source Facts
- `restored-src/src/commands.ts` currently defines `getMcpSkillCommands`, `getSkillToolCommands`, and `getSlashCommandToolSkills`.
- `getSkillToolCommands` and `getSlashCommandToolSkills` call `getCommands(cwd)`.
- Existing consumers import these selectors from the `restored-src/src/commands.ts` facade.

## Key Files
- `restored-src/src/commands.ts`
- `restored-src/src/commands/registry/skillSelectors.ts`
- `restored-src/src/types/command.ts`

## Main Interfaces
The `commands.ts` facade must continue exporting:
- `getMcpSkillCommands`
- `getSkillToolCommands`
- `getSlashCommandToolSkills`

## Runtime Flow
Skill selectors should continue filtering command lists after `getCommands(cwd)` resolves, preserving the same model-visible command eligibility rules.

## Dependencies
The new module should avoid importing `commands.ts` directly. It should accept `getCommands` as a dependency to avoid a registry-to-facade cycle.

## Risks
- The selectors are memoized and their caches are cleared by `clearCommandMemoizationCaches`.
- Model-visible skill filtering is user-visible to tool listings and model tool prompts.
- Moving selectors can accidentally change the recursive relationship with `getCommands`.

## Refactor Notes
Use a factory function in the new module and instantiate it in `commands.ts`.

## Open Questions
- Whether the skill selector cache keys should eventually include more than `cwd`.

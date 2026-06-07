# Commands Built-In Definitions Split Context - 2026-06-07

## Current State
`restored-src/src/commands.ts` is already a compatibility facade for several extracted registry helpers. It still owns the large static import surface for built-in commands, feature-gated command requires, `INTERNAL_ONLY_COMMANDS`, `COMMANDS`, and `builtInCommandNames`.

## Constraints
- Do not modify `package/`, `package 2/`, or source-map inputs.
- Preserve existing public exports from `restored-src/src/commands.ts`.
- Keep command order stable unless verification proves an intentional order change.
- Preserve build-time feature-gated `require(...)` behavior.
- Use real source paths only.

## Primary Goal
Move the built-in command definitions and built-in command-name memoizer out of `restored-src/src/commands.ts` into a focused registry module, while keeping `commands.ts` as the stable public facade for command consumers.

## Source Facts
- `restored-src/src/commands.ts` imports many concrete command modules from `restored-src/src/commands/`.
- `restored-src/src/commands.ts` exports `getCommands`, cache clearing helpers, command lookup helpers, remote filtering helpers, and skill selector helpers.
- `restored-src/src/commands/registry/dynamicLoading.ts` exports `loadAllCommands(cwd, getBuiltInCommands)`.
- `restored-src/src/commands/registry/skillSelectors.ts` exports `createSkillToolCommandSelectors(getCommands)`.

## Inferred Conclusions
- The built-in command import/list surface can be isolated without changing runtime behavior because `getCommands` already consumes it through the `COMMANDS` callback.
- `clearSkillIndexCache` should stay in `commands.ts` because it participates in cache invalidation rather than command list construction.

## Open Questions
- Whether help/typeahead order is covered by tests is unknown in this restored source tree.

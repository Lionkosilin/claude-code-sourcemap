# Main Commander Help Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` defines a local `createSortedHelpConfig()` helper inside `run()`. The helper is used by the root Commander program and several nested command groups to sort subcommands and options in help output.

## Constraints
- Preserve `main()` and `startDeferredPrefetches()` exports from `restored-src/src/main.tsx`.
- Do not move root option chains or action handlers in this step.
- Preserve `sortSubcommands`, `sortOptions`, and `compareOptions` behavior.
- Use real source paths only.

## Primary Goal
Move the sorted Commander help configuration helper from `restored-src/src/main.tsx` into `restored-src/src/startup/commanderHelp.ts`.

## Source Facts
- `restored-src/src/main.tsx` defines `createSortedHelpConfig()` inside `run()`.
- `createSortedHelpConfig()` sorts by `opt.long` without leading `--`, falling back to `opt.short` without leading `-`.
- `createSortedHelpConfig()` is passed to `.configureHelp(...)` at the root program and nested command groups.
- `restored-src/node_modules/@commander-js/extra-typings` is present but no local `.d.ts` file was found for the `Option` type.

## Inferred Conclusions
- A local structural type with `long` and `short` fields is sufficient for this helper because those are the only option fields read by the existing code.
- This split is lower risk than moving root option registration or action handlers.

## Open Questions
- Whether Commander help output has snapshot tests is unknown in this restored source tree.

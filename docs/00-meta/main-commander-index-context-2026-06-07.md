# Main Commander Index Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the large Commander registration surface. The root `program.name('claude')...action(...)` chain begins near the middle of `run()`, and subcommand registrations continue later in the same function.

## Constraints
- Do not move Commander registration in this step.
- Preserve runtime source unchanged unless a later split has a verified boundary.
- Use real source paths and line numbers only.
- Keep generated documentation readable by future agents.

## Primary Goal
Create a Commander registration and option line index for `restored-src/src/main.tsx` so later agents can locate remaining root action handlers and any Commander registrations that have not yet been split.

## Source Facts
- `restored-src/src/main.tsx` defines `run()`.
- `run()` creates a `CommanderCommand`.
- `run()` registers the root `claude` command, root options, root action handler, and many subcommands.
- `docs/04-file-index/source-feature-line-index/core.md` already indexes declarations but does not provide a Commander-specific option map.

## Inferred Conclusions
- A Commander-specific index is a safer next artifact than moving the full option/action chain because the registration chain is dense and behavior-sensitive.
- The index should be generated so it can be refreshed after future source splits.

## Open Questions
- Root options and subcommands have since been split; the generated index now primarily tracks the remaining default root action handler.

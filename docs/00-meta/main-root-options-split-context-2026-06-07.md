# Main Root Options Split Context - 2026-06-07

## Purpose
Move the default root `claude` Commander option registration chain out of `restored-src/src/main.tsx` while leaving the large default action handler in place.

## Source Facts
- `docs/04-file-index/main-commander-index.md` currently detects one root command registration, 64 option registrations, and one action handler in `restored-src/src/main.tsx`.
- The remaining root command registration starts with `program.name('claude')` in `restored-src/src/main.tsx`.
- The remaining default action handler starts after the final root option registration for `--file <specs...>`.
- Conditional root options are already split into `restored-src/src/startup/conditionalRootOptions.ts`.
- The root option chain depends on `Option`, `InvalidArgumentError`, and `PERMISSION_MODES`.

## Constraints
- Do not move the giant root action handler in this step.
- Do not modify `package/`, `package 2/`, or generated package artifacts.
- Preserve the existing Commander registration order: root base options, root action/version, conditional root options, print-mode fast parse, then subcommand registration.
- Preserve the `--plugin-dir` collect accumulator behavior documented in `restored-src/src/main.tsx`.

## Primary Goal
Create a focused startup helper for root base option registration, then regenerate indexes and update handoff/refactor docs.

## Risks
- Commander option inference can be sensitive to chaining order.
- Moving the root action handler would create a much larger dependency boundary, so it is explicitly out of scope for this step.
- Some root options use custom parsers and hidden flags that must be copied exactly.

## Open Questions
- Whether the root action handler can later be split into session setup, resume, print, and REPL-launch phases remains unconfirmed.

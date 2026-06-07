# Main Conditional Root Options Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the full Commander root program construction, including a contiguous conditional root option block after the default action registration and before the print-mode fast path.

Confirmed source facts:
- `restored-src/src/main.tsx` imports `Command as CommanderCommand`, `InvalidArgumentError`, and `Option` from `@commander-js/extra-typings`.
- `restored-src/src/main.tsx` uses `Option` in the root option chain, the conditional root option block, and later plugin subcommand registration.
- The conditional root option block currently registers worktree, advisor, internal build, transcript classifier, proactive, messaging, Kairos, teammate identity, SDK URL, teleport, remote, bridge mode, and hard-fail flags.
- `docs/04-file-index/main-commander-index.md` is the generated line index for root/subcommand registrations and should be regenerated after this split.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Do not modify `package/`, `package 2/`, or sourcemap original inputs.
- Keep the extraction mechanical: move only the contiguous conditional root option registration block and its direct dependencies.
- Preserve Commander registration order and option semantics.
- Keep `main.tsx` responsible for the default action, print-mode branch, and subcommand registration.

## Primary Goal
Extract conditional root option registration into a small startup helper so future agents can inspect root option registration without reading the full `main.tsx` body.

## Non-Goals
- Do not split the main root option chain near `program.argument(...).option(...)`.
- Do not move root action logic, session launch logic, or subcommand registration.
- Do not normalize Commander option declarations.
- Do not change visible CLI help text or hidden option behavior.

## Expected Output
- A new startup helper under `restored-src/src/startup/`.
- `restored-src/src/main.tsx` delegates the conditional root option block to that helper.
- Generated source and Commander indexes are refreshed.
- Handoff and refactor docs mention the new helper and remaining Commander split candidates.

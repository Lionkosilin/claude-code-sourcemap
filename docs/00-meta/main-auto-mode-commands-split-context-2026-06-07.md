# Main Auto Mode Commands Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the feature-gated `auto-mode` Commander command group after utility command registration and before the remote-control help-only command.

Confirmed source facts:
- `restored-src/src/main.tsx` registers `program.command('auto-mode')` only when `feature('TRANSCRIPT_CLASSIFIER')` is true.
- The command group is skipped when `getAutoModeEnabledStateIfCached()` returns `disabled`.
- `auto-mode defaults` dynamically imports `autoModeDefaultsHandler` from `restored-src/src/cli/handlers/autoMode.ts`.
- `auto-mode config` dynamically imports `autoModeConfigHandler` from `restored-src/src/cli/handlers/autoMode.ts`.
- `auto-mode critique` defines `--model <model>` and dynamically imports `autoModeCritiqueHandler` from `restored-src/src/cli/handlers/autoMode.ts`.
- Each subcommand exits after the handler.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Preserve command registration order: utility commands, auto-mode, then remote-control and later command groups.
- Move only the contiguous `auto-mode` command group.
- Do not change auto-mode permission setup, auto-mode state, classifier behavior, or CLI handler behavior.
- Do not modify `restored-src/src/cli/handlers/autoMode.ts`, `package/`, `package 2/`, or sourcemap original inputs.

## Primary Goal
Extract feature-gated `auto-mode` Commander registration into a focused startup helper and add a dedicated command index so future agents can inspect auto-mode CLI wiring without reading the full `main.tsx`.

## Non-Goals
- Do not change default/config/critique output.
- Do not change feature-gate semantics.
- Do not move root `--enable-auto-mode` option registration from `restored-src/src/startup/conditionalRootOptions.ts`.
- Do not introduce a generic command framework.

## Expected Output
- A new `restored-src/src/startup/autoModeCommands.ts` helper.
- `restored-src/src/main.tsx` delegates auto-mode command registration to that helper.
- A new `docs/04-file-index/auto-mode-commander-index.md` records the moved commands and option.
- Generated source and Commander indexes are refreshed.
- Handoff, audit, and refactor docs reflect the new split.

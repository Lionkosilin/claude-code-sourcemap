# Main Plugin Commands Split Context - 2026-06-07

## Current State
At the start of this split, `restored-src/src/main.tsx` still owned plugin and marketplace Commander registration after the auth command group and before setup-token, agents, and auto-mode registration.

Confirmed source facts:
- `restored-src/src/main.tsx` registers `plugin` with alias `plugins`.
- The plugin group contains `validate`, `list`, `marketplace`, `install`, `uninstall`, `enable`, `disable`, and `update`.
- The marketplace subgroup contains `add`, `list`, `remove`, and `update`.
- All actions dynamically import handlers from `restored-src/src/cli/handlers/plugins.ts`.
- The group uses `VALID_INSTALLABLE_SCOPES` and `VALID_UPDATE_SCOPES` from `restored-src/src/services/plugins/pluginCliCommands.ts`.
- The group defines a local hidden `--cowork` option via `Option`.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Preserve plugin and marketplace command registration order, aliases, options, descriptions, and handler calls.
- Move only the contiguous plugin/marketplace command group.
- Do not move setup-token, agents, auto-mode, remote-control, assistant, doctor, update, task, or later command groups in this task.
- Do not modify `package/`, `package 2/`, or sourcemap original inputs.

## Primary Goal
Extract plugin and marketplace Commander registration into a focused startup helper and add a dedicated command index so future agents can inspect plugin CLI behavior without reading the full `main.tsx`.

## Non-Goals
- Do not refactor `restored-src/src/cli/handlers/plugins.ts`.
- Do not change plugin install/update semantics or marketplace behavior.
- Do not introduce a generic command framework.
- Do not move plugin startup or bundled plugin initialization logic.

## Expected Output
- A new `restored-src/src/startup/pluginCommands.ts` helper.
- `restored-src/src/main.tsx` delegates plugin/marketplace command registration to that helper.
- A new `docs/04-file-index/plugin-commander-index.md` records the moved commands and options.
- Generated source and Commander indexes are refreshed.
- Handoff, audit, and refactor docs reflect the new split.

# Main Utility Commands Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the small `setup-token` and `agents` Commander registrations after plugin command registration and before the feature-gated `auto-mode` group.

Confirmed source facts:
- `restored-src/src/main.tsx` registers `program.command('setup-token')`.
- The `setup-token` action dynamically imports `setupTokenHandler` from `restored-src/src/cli/handlers/util.tsx`.
- The `setup-token` action dynamically imports `createRoot` from `restored-src/src/ink.ts`.
- The `setup-token` action creates an Ink root with `getBaseRenderOptions(false)` from `restored-src/src/utils/renderOptions.ts`.
- `restored-src/src/main.tsx` registers `program.command('agents')`.
- The `agents` command defines `--setting-sources <sources>`.
- The `agents` action dynamically imports `agentsHandler` from `restored-src/src/cli/handlers/agents.ts` and exits with `process.exit(0)`.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Preserve command registration order: auth, plugin, setup-token, agents, then later command families.
- Move only the contiguous `setup-token` and `agents` command group.
- Do not move `auto-mode`, `remote-control`, `assistant`, `doctor`, `update`, `task`, or later command groups in this task.
- Do not modify `restored-src/src/cli/handlers/util.tsx`, `restored-src/src/cli/handlers/agents.ts`, `package/`, `package 2/`, or sourcemap original inputs.

## Primary Goal
Extract `setup-token` and `agents` Commander registration into a focused startup helper and add a dedicated command index so future agents can inspect these utility commands without reading the full `main.tsx`.

## Non-Goals
- Do not change authentication token setup behavior.
- Do not change agent listing behavior or settings-source parsing behavior.
- Do not introduce a generic command framework.
- Do not remove `getBaseRenderOptions` from `main.tsx` unless source search proves no remaining usage.

## Expected Output
- A new `restored-src/src/startup/utilityCommands.ts` helper.
- `restored-src/src/main.tsx` delegates setup-token and agents command registration to that helper.
- A new `docs/04-file-index/utility-commander-index.md` records the moved commands and options.
- Generated source and Commander indexes are refreshed.
- Handoff, audit, and refactor docs reflect the new split.

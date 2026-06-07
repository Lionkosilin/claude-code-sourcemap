# Main Doctor Command Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the `doctor` Commander registration after bridge command registration and before the `update` command.

Confirmed source facts:
- `restored-src/src/main.tsx` registers `program.command('doctor')`.
- The `doctor` action dynamically imports `doctorHandler` from `restored-src/src/cli/handlers/util.tsx`.
- The `doctor` action dynamically imports `createRoot` from `restored-src/src/ink.ts`.
- The `doctor` action creates an Ink root with `getBaseRenderOptions(false)` from `restored-src/src/utils/renderOptions.ts`.
- `doctorHandler` is exported by `restored-src/src/cli/handlers/util.tsx`.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Preserve command registration order: bridge commands, doctor, then update and later command groups.
- Move only the `doctor` command registration in this task.
- Do not modify `restored-src/src/cli/handlers/util.tsx`, `restored-src/src/ink.ts`, `package/`, `package 2/`, or sourcemap original inputs.

## Primary Goal
Extract the `doctor` Commander registration into a focused startup helper and add a dedicated command index so future agents can inspect doctor CLI wiring without reading the full `main.tsx`.

## Non-Goals
- Do not change auto-updater health-check behavior.
- Do not change workspace trust, MCP health-check, or Ink rendering behavior.
- Do not move `install`, `update`, rollback, or ant-only commands in this task.
- Do not introduce a generic command framework.

## Expected Output
- A new `restored-src/src/startup/doctorCommand.ts` helper.
- `restored-src/src/main.tsx` delegates doctor command registration to that helper.
- A new `docs/04-file-index/doctor-commander-index.md` records the moved command and runtime wiring.
- Generated source and Commander indexes are refreshed.
- Handoff, audit, and refactor docs reflect the new split.

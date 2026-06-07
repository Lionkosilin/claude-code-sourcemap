# Main Update Command Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the `update` Commander registration after doctor command registration and before ant-only `up` and `rollback` commands.

Confirmed source facts:
- `restored-src/src/main.tsx` registers `program.command('update')` with alias `upgrade`.
- The `update` action dynamically imports `update` from `restored-src/src/cli/update.ts`.
- The dynamic import specifier in `main.tsx` is `src/cli/update.js`, using the existing `src/` alias style.
- `update` is exported by `restored-src/src/cli/update.ts`.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Preserve command registration order: doctor, update, then ant-only `up` and `rollback`.
- Move only the `update` command registration in this task.
- Do not move `install`, `up`, `rollback`, or ant-only command groups in this task.
- Do not modify `restored-src/src/cli/update.ts`, `package/`, `package 2/`, or sourcemap original inputs.

## Primary Goal
Extract the `update` Commander registration into a focused startup helper and add a dedicated command index so future agents can inspect update CLI wiring without reading the full `main.tsx`.

## Non-Goals
- Do not change auto-update logic, SemVer/build-metadata comparison, diagnostics, package-manager handling, or installer behavior.
- Do not change the `upgrade` alias.
- Do not introduce a generic command framework.

## Expected Output
- A new `restored-src/src/startup/updateCommand.ts` helper.
- `restored-src/src/main.tsx` delegates update command registration to that helper.
- A new `docs/04-file-index/update-commander-index.md` records the moved command and runtime wiring.
- Generated source and Commander indexes are refreshed.
- Handoff, audit, and refactor docs reflect the new split.

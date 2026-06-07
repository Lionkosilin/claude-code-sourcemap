# Main Auth Commands Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns several Commander command families after the print-mode fast path. The `claude auth` family is a compact group after `server`, `ssh`, and `open`, and before plugin/marketplace registration.

Confirmed source facts:
- `restored-src/src/main.tsx` registers `auth` with `program.command('auth').description('Manage authentication').configureHelp(createSortedHelpConfig())`.
- The `auth` group contains `login`, `status`, and `logout`.
- The actions dynamically import `authLogin`, `authStatus`, and `authLogout` from `./cli/handlers/auth.js`.
- The restored handler source is `restored-src/src/cli/handlers/auth.ts`.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Preserve auth command registration order, options, descriptions, and handler calls.
- Move only the contiguous `auth` command group.
- Do not move server, ssh, open, plugin, marketplace, or later command groups in this task.
- Do not modify `package/`, `package 2/`, or sourcemap original inputs.

## Primary Goal
Extract `claude auth` Commander registration into a focused startup helper and keep a dedicated command index so future agents can inspect authentication CLI behavior without reading the full `main.tsx`.

## Non-Goals
- Do not refactor `restored-src/src/cli/handlers/auth.ts`.
- Do not change auth behavior or output formatting.
- Do not introduce a generic command-registration framework.
- Do not move root authentication startup logic outside this small command-registration block.

## Expected Output
- A new `restored-src/src/startup/authCommands.ts` helper.
- `restored-src/src/main.tsx` delegates auth command registration to that helper.
- A new `docs/04-file-index/auth-commander-index.md` records the moved commands and options.
- Generated source and Commander indexes are refreshed.
- Handoff, audit, and refactor docs reflect the new split.

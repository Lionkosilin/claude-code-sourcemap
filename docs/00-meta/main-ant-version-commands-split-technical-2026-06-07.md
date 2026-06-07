# Main Ant Version Commands Split Technical Checklist - 2026-06-07

## Task
Move ant-only `up` and `rollback [target]` Commander registrations out of `restored-src/src/main.tsx` while preserving behavior.

## Checklist
- ✅ Confirmed the `up` source block starts at `if ("external" === 'ant')` before `program.command('up')`.
- ✅ Confirmed the `rollback [target]` source block starts at the next `if ("external" === 'ant')` before `program.command('rollback [target]')`.
- ✅ Confirmed direct dependencies: `Command`, `src/cli/up.js`, `src/cli/rollback.js`, and rollback option typing.
- ✅ Create a new startup helper for ant version command registration.
- ✅ Replace the inline ant version blocks in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `up` is dynamically imported from `src/cli/up.js` in the original `../src/main.tsx` sourcemap source, but no corresponding restored source file is present under `restored-src/src/cli`.
- `rollback` is dynamically imported from `src/cli/rollback.js` in the original `../src/main.tsx` sourcemap source, but no corresponding restored source file is present under `restored-src/src/cli`.
- The existing dynamic import specifiers are alias-style `src/cli/up.js` and `src/cli/rollback.js`.
- `rollback [target]` accepts optional options `{ list?: boolean; dryRun?: boolean; safe?: boolean }`.

## Implementation Notes
- The helper should accept the root Commander program and register both ant-only commands behind their existing gates.
- Keep the two separate `if ("external" === 'ant')` blocks unless a later verification proves merging them is harmless; preserving shape reduces risk.
- Keep this as a two-command version-management split; do not move `log`, `error`, `export`, `task`, or `completion` here.

## Verification Evidence
- ✅ `restored-src/src/startup/antVersionCommands.ts` exists and has 29 lines using the generated-index newline split basis.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 important-anchor rows.
- ✅ `docs/04-file-index/main-commander-index.md` reports 14 command registrations, 90 options, and 13 action handlers in `restored-src/src/main.tsx`.
- ✅ Focused Commander index validation includes `docs/04-file-index/ant-version-commander-index.md` with 8 rows.
- ✅ Export parity against `package/cli.js.map` preserved `main.tsx` exports: 2 original and 2 current, no missing or added export names.
- ✅ `main.tsx` no longer contains inline `program.command('up')` or `program.command('rollback [target]')` registrations.
- ✅ Dynamic import check confirms `src/cli/up.js` and `src/cli/rollback.js` remain unresolved restored-source gaps that were already present in the original `../src/main.tsx` sourcemap source.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match the same files under `package 2`.

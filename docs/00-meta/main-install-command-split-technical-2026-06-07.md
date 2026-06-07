# Main Install Command Split Technical Checklist - 2026-06-07

## Task
Move the `install [target]` Commander registration out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `program.command('install [target]')`.
- ✅ Confirmed the source block ends after `await installHandler(target, options)`.
- ✅ Confirmed direct dependencies: `Command`, dynamic `installHandler` import, optional `target`, and `force` option.
- ✅ Create a new startup helper for install command registration.
- ✅ Replace the inline install block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `installHandler` is exported by `restored-src/src/cli/handlers/util.tsx`.
- The existing dynamic import specifier is `./cli/handlers/util.js`, relative to `restored-src/src/main.tsx`.
- The command has one option: `--force`.

## Implementation Notes
- The helper should accept the root Commander program and register the `install [target]` command.
- Because the helper will live under `restored-src/src/startup`, adjust the relative dynamic import to `../cli/handlers/util.js` and verify it resolves to `restored-src/src/cli/handlers/util.tsx`.
- Keep this as a single-command split; do not move adjacent ant-only commands in the same step.

## Verification Evidence
- ✅ `restored-src/src/startup/installCommand.ts` exists and has 14 lines using the generated-index newline split basis.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 important-anchor rows.
- ✅ `docs/04-file-index/main-commander-index.md` reports 16 command registrations, 93 options, and 15 action handlers in `restored-src/src/main.tsx`.
- ✅ Focused Commander index validation includes `docs/04-file-index/install-commander-index.md` with 4 rows.
- ✅ Export parity against `package/cli.js.map` preserved `main.tsx` exports: 2 original and 2 current, no missing or added export names.
- ✅ Dynamic import check resolves `../cli/handlers/util.js` from `restored-src/src/startup/installCommand.ts` to `restored-src/src/cli/handlers/util.tsx`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match the same files under `package 2`.

# Main Update Command Split Technical Checklist - 2026-06-07

## Task
Move the `update` Commander registration out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `program.command('update')`.
- ✅ Confirmed the source block ends after `await update()`.
- ✅ Confirmed direct dependencies: `Command`, dynamic `update` import, and the `upgrade` alias.
- ✅ Create a new startup helper for update command registration.
- ✅ Replace the inline update block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `update` is exported by `restored-src/src/cli/update.ts`.
- The existing dynamic import specifier is `src/cli/update.js`, not a relative path.
- `update` has alias `upgrade`.

## Implementation Notes
- The helper should accept the root Commander program and register the `update` command.
- Preserve the `src/cli/update.js` dynamic import specifier to match the existing alias-based import style.
- Preserve comments explaining exact string comparison for SemVer-compliant build metadata.

## Verification Evidence
- ✅ `restored-src/src/startup/updateCommand.ts` exists and has 17 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 important-anchor rows.
- ✅ `docs/04-file-index/main-commander-index.md` reports 17 command registrations, 94 options, and 16 action handlers in `restored-src/src/main.tsx`.
- ✅ Focused Commander index validation includes `docs/04-file-index/update-commander-index.md` with 4 rows.
- ✅ Export parity against `package/cli.js.map` preserved `main.tsx` exports: 2 original and 2 current, no missing or added export names.
- ✅ Dynamic import check resolves `src/cli/update.js` to `restored-src/src/cli/update.ts`.

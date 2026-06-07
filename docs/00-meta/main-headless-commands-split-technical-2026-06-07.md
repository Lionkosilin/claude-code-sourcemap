# Main Headless Commands Split Technical Checklist - 2026-06-07

## Task
Extract headless/non-interactive command filtering from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block runs after non-interactive force-login org validation.
- ✅ Confirm source block runs before headless initial state creation.
- ✅ Confirm direct dependencies: `disableSlashCommands`, `commands`, and `Command`.
- ✅ Confirm `commandsHeadless` is passed to `runHeadless(...)`.
- ✅ Create a new startup helper for headless command filtering.
- ✅ Replace inline filter in `restored-src/src/main.tsx` with helper call.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `Command` is exported by `restored-src/src/types/command.ts`.
- Prompt commands can opt out of non-interactive use with `disableNonInteractive`.
- Local commands opt in to non-interactive use with `supportsNonInteractive`.

## Implementation Notes
- The helper should accept `commands: Command[]` and `disableSlashCommands: boolean`.
- The helper should return `Command[]`.
- Use explicit parentheses in the filter predicate to document the original boolean grouping.
- Do not include local-JSX commands unless a separate source audit proves they are supported in headless mode.

## Verification Evidence
- ✅ Added `restored-src/src/startup/headlessCommands.ts` with `prepareHeadlessCommands(...)`.
- ✅ `restored-src/src/main.tsx` imports `prepareHeadlessCommands(...)` and calls it after non-interactive force-login organization validation.
- ✅ `commandsHeadless` remains passed to `runHeadless(...)`.
- ✅ Added `docs/04-file-index/main-headless-commands-index.md`.
- ✅ Regenerated source-function index: 1943 source files, 12581 rows.
- ✅ Regenerated source-feature-line index: 1943 source files, 18143 feature anchors.
- ✅ Regenerated source-file inventory: 1943 source files, 11830 important-anchor rows, 513842 total source lines.
- ✅ Regenerated Commander index: 0 command registrations, 0 option registrations, 1 action handler remains in `restored-src/src/main.tsx`.
- ✅ Generated line-anchor validation checked 42554 rows with 0 errors.
- ✅ Focused index validation checked 48 docs and 458 rows with 0 errors.
- ✅ Docs path validation checked 230 Markdown files and 4761 path refs with 0 errors.
- ✅ Stale current-stats scan found no old current-state counts after updating current docs.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Source reference scan confirmed `prepareHeadlessCommands`, `commandsHeadless`, `disableSlashCommands`, `disableNonInteractive`, `supportsNonInteractive`, and `Command` locations.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to `package 2` copies.
- ❓ Runtime/build verification remains unavailable: no root `package.json`, no package manifest under `restored-src`, no `tsconfig*.json`, and `package/package.json` only exposes the guarded `prepare` script.

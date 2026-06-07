# Main Replay User Messages Split Technical Checklist - 2026-06-07

## Task
Extract effective replay-user-message setup from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after setup/bootstrap preparation.
- ✅ Confirm source block ends before non-interactive prefetch helper.
- ✅ Confirm direct dependencies: `feature`, `options.replayUserMessages`, optional `messagingSocketPath`, and `outputFormat`.
- ✅ Create a new startup helper for effective replay-user-message setup.
- ✅ Replace inline boolean setup in `restored-src/src/main.tsx` with helper call.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, facade exports, and package artifact equality.

## Source Facts
- `feature` is imported from `bun:bundle`.
- `outputFormat` is the root action output-format variable already normalized earlier in `restored-src/src/main.tsx`.
- `options.replayUserMessages` is validated earlier by `validateInputOutputOptions(...)`.
- `messagingSocketPath` is only relevant behind `feature('UDS_INBOX')`.

## Implementation Notes
- The helper should accept `options` and `outputFormat`.
- The helper should return `boolean`.
- The helper should keep the explanatory stream-json socket comment with the moved behavior.
- `restored-src/src/main.tsx` should keep owning the returned variable because it is consumed later by headless execution.

## Verification Evidence
- ✅ Added `restored-src/src/startup/replayUserMessages.ts`.
- ✅ `restored-src/src/main.tsx` imports `prepareEffectiveReplayUserMessages(...)` and calls it after `prepareSetupBootstrap(...)`.
- ✅ `restored-src/src/main.tsx` still passes `effectiveReplayUserMessages` to later headless execution options.
- ✅ Added focused index `docs/04-file-index/replay-user-messages-index.md`.
- ✅ Regenerated source-function index: 1935 source files, 12570 rows.
- ✅ Regenerated source-feature-line index: 1935 source files, 18128 feature anchors.
- ✅ Regenerated source-file inventory: 1935 source files, 11815 important-anchor rows, 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Generated line-anchor validation checked 42513 rows with 0 errors.
- ✅ Focused moved-index validation checked 37 docs and 394 rows with 0 errors.
- ✅ Docs path validation checked 206 Markdown files and 4417 path-like references with 0 errors.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Stale-stats scan found no legacy count references in current meta, top-level index, plan, and handoff docs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
- ⚠️ Runtime build verification remains limited because no local `tsconfig` or build script is present in this workspace.

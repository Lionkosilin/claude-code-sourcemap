# Main Non-Interactive Prefetch Split Technical Checklist - 2026-06-07

## Task
Extract non-interactive env/context/model prefetch work from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after replay-user-message setup.
- ✅ Confirm source block ends before session-title caching.
- ✅ Confirm direct dependencies: non-interactive session state, `applyConfigEnvironmentVariables`, `getSystemContext`, `getUserContext`, and `ensureModelStringsInitialized`.
- ✅ Create a new startup helper for non-interactive prefetches.
- ✅ Replace inline block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove moved direct imports from `restored-src/src/main.tsx` where no longer needed.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, facade exports, and package artifact equality.

## Source Facts
- `applyConfigEnvironmentVariables` is exported by `restored-src/src/utils/managedEnv.ts`.
- `getSystemContext` and `getUserContext` are exported by `restored-src/src/context.ts`.
- `ensureModelStringsInitialized` is exported by `restored-src/src/utils/model/modelStrings.ts`.
- `restored-src/src/main.tsx` computes `isNonInteractiveSession` earlier in the root action.

## Implementation Notes
- The helper should accept `isNonInteractiveSession: boolean`.
- The helper should return `void`.
- The helper should keep the long explanatory comments with the moved behavior because they document important ordering and performance assumptions.
- `restored-src/src/main.tsx` should keep later `applyConfigEnvironmentVariables()` imports because later code paths still call it.

## Verification Evidence
- ✅ Added `restored-src/src/startup/nonInteractivePrefetch.ts`.
- ✅ `restored-src/src/main.tsx` imports `startNonInteractivePrefetches(...)` and calls it after `prepareEffectiveReplayUserMessages(...)`.
- ✅ `restored-src/src/main.tsx` no longer imports `getSystemContext`, `getUserContext`, or `ensureModelStringsInitialized` directly.
- ✅ `restored-src/src/main.tsx` still imports `applyConfigEnvironmentVariables` because later code paths call it directly.
- ✅ Added focused index `docs/04-file-index/non-interactive-prefetch-index.md`.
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

# Main Agent Prompt Model Split Technical Checklist - 2026-06-07

## Task
Extract selected-agent initial prompt prepending and selected-agent model fallback from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after main-thread agent selection.
- ✅ Confirm source block ends before initial main-loop/advisor model setup.
- ✅ Confirm direct dependencies: `inputPrompt`, `mainThreadAgentDefinition`, `userSpecifiedModel`, `parseUserSpecifiedModel`, and `setMainLoopModelOverride`.
- ✅ Create a new startup helper for selected-agent prompt/model preparation.
- ✅ Replace inline prompt/model block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove moved direct imports from `restored-src/src/main.tsx` where no longer needed.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `parseUserSpecifiedModel` and `ModelName` are exported by `restored-src/src/utils/model/model.ts`.
- `setMainLoopModelOverride` is exported by `restored-src/src/bootstrap/state.ts`.
- `AgentDefinition` is exported by `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `preparePromptAndTools(...)` in `restored-src/src/startup/promptToolLoading.ts` returns `inputPrompt: string | AsyncIterable<string>`.

## Implementation Notes
- The helper should accept `inputPrompt`, `mainThreadAgentDefinition`, and `userSpecifiedModel`.
- The helper should return `inputPrompt` and `effectiveModel`.
- The helper should call `setMainLoopModelOverride(effectiveModel)` to preserve existing side-effect timing.
- `restored-src/src/main.tsx` should keep subsequent advisor model setup outside this helper.

## Verification Evidence
- ✅ Added `restored-src/src/startup/mainThreadAgentPromptModel.ts`.
- ✅ `restored-src/src/main.tsx` imports `prepareMainThreadAgentPromptAndModel(...)` and calls it after main-thread agent selection.
- ✅ `restored-src/src/main.tsx` no longer imports `setMainLoopModelOverride` directly.
- ✅ `restored-src/src/main.tsx` still imports `parseUserSpecifiedModel` for later advisor model setup.
- ✅ Added focused index `docs/04-file-index/main-agent-prompt-model-index.md`.
- ✅ Regenerated source-function index: 1937 source files, 12574 rows.
- ✅ Regenerated source-feature-line index: 1937 source files, 18135 feature anchors.
- ✅ Regenerated source-file inventory: 1937 source files, 11822 important-anchor rows, 513698 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Generated line-anchor validation checked 42531 rows with 0 errors.
- ✅ Focused moved-index validation checked 42 docs and 413 rows with 0 errors.
- ✅ Docs path validation checked 212 Markdown files and 4535 path-like references with 0 errors.
- ✅ Source reference checks confirmed the moved helper dependencies and caller references exist.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Current-doc stale-count scan found no legacy current-count references.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
- ⚠️ Runtime build verification remains limited because no local `tsconfig`, `node_modules`, or build script is present in this workspace.

# Main Agent Memory Snapshot Split Technical Checklist - 2026-06-07

## Task
Extract pending custom-agent memory snapshot update handling from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after bridge entitlement handling.
- ✅ Confirm source block ends before onboarding `/login` skip handling.
- ✅ Confirm direct dependencies: `root`, `inputPrompt`, `mainThreadAgentDefinition`, `feature`, `isCustomAgent`, `launchSnapshotUpdateDialog`, and dynamic `buildMergePrompt`.
- ✅ Create a new startup helper for pending agent memory snapshot updates.
- ✅ Replace inline snapshot update block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove moved direct imports from `restored-src/src/main.tsx` where no longer needed.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `launchSnapshotUpdateDialog` is exported by `restored-src/src/dialogLaunchers.tsx`.
- `Root` is exported as a type by `restored-src/src/ink.ts`.
- `AgentDefinition` and `isCustomAgent` are exported by `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `BaseAgentDefinition.pendingSnapshotUpdate` is defined in `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.

## Implementation Notes
- The helper should accept `root`, current `inputPrompt`, and `mainThreadAgentDefinition`.
- The helper should return the possibly updated `inputPrompt`.
- Keep the helper inside `restored-src/src/startup`.
- Use the same dynamic import target as existing source behavior, adjusted for the startup directory.
- Keep `showSetupScreens(...)` and onboarding handling in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ `restored-src/src/startup/agentMemorySnapshotUpdate.ts` now exports `processPendingAgentMemorySnapshotUpdate(...)` at line 9.
- ✅ `restored-src/src/main.tsx` imports `processPendingAgentMemorySnapshotUpdate(...)` at line 192 and calls it at line 1220.
- ✅ `launchSnapshotUpdateDialog` and `isCustomAgent` direct imports were removed from `restored-src/src/main.tsx`; the helper owns those dependencies now.
- ✅ Current source count: 1939 `.ts` and `.tsx` files under `restored-src/src`.
- ✅ Current `restored-src/src/main.tsx` line count: 2985.
- ✅ Generated indexes were regenerated: source-function index covers 1939 files and 12577 top-level declarations; source-feature-line index covers 1939 files and 18139 feature anchors; source-file inventory covers 1939 files and 11826 retained important anchors.
- ✅ Generated line-anchor validation checked 42542 generated rows with 0 errors.
- ✅ Focused index validation checked 44 focused docs and 435 rows with 0 errors.
- ✅ Markdown path validation checked 218 docs and 4555 path references with 0 errors.
- ✅ Stale-stats scan found no old current-count values in the maintained handoff/index/meta docs.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching `package 2` artifacts.
- ❓ Runtime/build verification remains unavailable: there is no root `package.json`, no package manifest under `restored-src`, no `tsconfig*.json`, and the only package script found is the guarded `prepare` script in `package/package.json`.

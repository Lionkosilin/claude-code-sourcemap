# Main Agent Memory Snapshot Split Context - 2026-06-07

## Purpose
Record the context for extracting the pending custom-agent memory snapshot update prompt from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` handled `feature('AGENT_MEMORY_SNAPSHOT')` in the interactive setup-screen branch after `showSetupScreens(...)`.
- After this split, `restored-src/src/main.tsx` calls `processPendingAgentMemorySnapshotUpdate(...)` at line 1220.
- `restored-src/src/startup/agentMemorySnapshotUpdate.ts` exports `processPendingAgentMemorySnapshotUpdate(...)` at line 9.
- The extracted helper calls `launchSnapshotUpdateDialog(...)` from `restored-src/src/dialogLaunchers.tsx`.
- `restored-src/src/dialogLaunchers.tsx` defines `launchSnapshotUpdateDialog(...)` at line 29 and dynamically imports the module specifier `./components/agents/SnapshotUpdateDialog.js`.
- `restored-src/src/startup/agentMemorySnapshotUpdate.ts` dynamically imports `buildMergePrompt` from the module specifier `../components/agents/SnapshotUpdateDialog.js`.
- `restored-src/src/tools/AgentTool/loadAgentsDir.ts` defines `pendingSnapshotUpdate` on `BaseAgentDefinition` at line 127.
- `restored-src/src/tools/AgentTool/loadAgentsDir.ts` exports `isCustomAgent(...)` at line 174.
- The recovered SnapshotUpdateDialog source file is not present in the current source tree, even though recovered call sites reference its bundled module path.

## Constraints
- Preserve the existing feature gate and interactive-only placement.
- Preserve the mutation that clears `agentDef.pendingSnapshotUpdate`.
- Preserve the existing `merge` behavior that prepends the generated merge prompt to `inputPrompt`.
- Do not modify `package/`, `package 2/`, or source-map artifacts.
- Keep this as a compatibility split; do not redesign snapshot update behavior.

## Primary Goal
Move the bounded agent-memory snapshot update logic into a focused startup helper and update the generated/focused documentation indexes.

## Risks
- The dynamic `SnapshotUpdateDialog.js` module is referenced by recovered source but absent from the restored source tree, so path existence cannot be proven from `restored-src/src`.
- The helper must use a `../components/...` dynamic import path because it will live under `restored-src/src/startup`.
- Clearing `pendingSnapshotUpdate` is a behavioral side effect and must remain after the dialog decision.

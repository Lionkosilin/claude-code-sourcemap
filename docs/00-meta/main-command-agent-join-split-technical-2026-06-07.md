# Main Command Agent Join Split Technical Checklist - 2026-06-07

## Task
Extract command and agent-definition promise joining from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after model option normalization.
- ✅ Confirm source block ends before CLI agent JSON parsing.
- ✅ Confirm direct dependencies: `worktreeEnabled`, `preSetupCwd`, `commandsPromise`, `agentDefsPromise`, `getCwd`, `getCommands`, `getAgentDefinitionsWithOverrides`, `logForDebugging`, and `profileCheckpoint`.
- ✅ Create a new startup helper for command/agent joining.
- ✅ Replace inline join block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove moved direct imports from `restored-src/src/main.tsx` where no longer needed.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, facade exports, and package artifact equality.

## Source Facts
- `getCommands` is exported by `restored-src/src/commands.ts`.
- `getAgentDefinitionsWithOverrides` and `AgentDefinitionsResult` are exported by `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `Command` is exported by `restored-src/src/types/command.ts` and re-exported by `restored-src/src/commands.ts`.
- `profileCheckpoint` is exported by `restored-src/src/utils/startupProfiler.ts`.

## Implementation Notes
- The helper should accept `preSetupCwd`, `worktreeEnabled`, `commandsPromise`, and `agentDefsPromise`.
- The helper should return `commands`, `agentDefinitionsResult`, and `currentCwd`.
- `restored-src/src/main.tsx` should keep CLI-agent parsing, CLI-agent merge, and main-thread agent selection outside this helper.

## Verification Evidence
- ✅ Added `restored-src/src/startup/commandAgentJoin.ts`.
- ✅ `restored-src/src/main.tsx` imports `joinCommandsAndAgents(...)` and calls it after model option normalization.
- ✅ `restored-src/src/main.tsx` no longer imports `getCommands` or `getAgentDefinitionsWithOverrides` directly.
- ✅ `restored-src/src/main.tsx` still owns CLI `--agents` parsing, agent-definition merge, and main-thread agent selection.
- ✅ Added focused index `docs/04-file-index/command-agent-join-index.md`.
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

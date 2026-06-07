# Main CLI Agent Merge Split Technical Checklist - 2026-06-07

## Task
Extract CLI `--agents` JSON parsing and agent-definition merge from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after command/agent join.
- ✅ Confirm source block ends before main-thread agent lookup.
- ✅ Confirm direct dependencies: `agentsJson`, `agentDefinitionsResult`, `safeParseJSON`, `parseAgentsFromJson`, `getActiveAgentsFromList`, and `logError`.
- ✅ Create a new startup helper for CLI agent merge.
- ✅ Replace inline parse/merge block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove moved direct imports from `restored-src/src/main.tsx` where no longer needed.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, facade exports, and package artifact equality.

## Source Facts
- `safeParseJSON` is exported by `restored-src/src/utils/json.ts`.
- `parseAgentsFromJson`, `getActiveAgentsFromList`, `AgentDefinition`, and `AgentDefinitionsResult` are exported by `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `logError` is exported by `restored-src/src/utils/log.ts`.

## Implementation Notes
- The helper should accept `agentsJson` and `agentDefinitionsResult`.
- The helper should return an `AgentDefinitionsResult`.
- The helper should preserve existing-agent-first, CLI-agent-last merge order.
- `restored-src/src/main.tsx` should keep main-thread agent lookup and agent telemetry outside this helper.

## Verification Evidence
- ✅ Added `restored-src/src/startup/cliAgentMerge.ts`.
- ✅ `restored-src/src/main.tsx` imports `mergeCliAgents(...)` and calls it after `joinCommandsAndAgents(...)`.
- ✅ `restored-src/src/main.tsx` no longer imports `safeParseJSON`, `parseAgentsFromJson`, or `getActiveAgentsFromList` directly.
- ✅ `restored-src/src/main.tsx` still owns main-thread agent lookup, agent telemetry, and transcript persistence.
- ✅ Added focused index `docs/04-file-index/cli-agent-merge-index.md`.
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

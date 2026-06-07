# Main Teammate Custom Agent Prompt Split Technical Checklist - 2026-06-07

## Task
Extract tmux teammate custom-agent prompt and memory telemetry handling from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after advisor model setup.
- ✅ Confirm source block ends before `maybeActivateBrief(options)`.
- ✅ Confirm direct dependencies: `appendSystemPrompt`, `storedTeammateOpts`, `agentDefinitions.activeAgents`, `isAgentSwarmsEnabled`, `logForDebugging`, `logEvent`, and `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`.
- ✅ Create a new startup helper for teammate custom-agent prompt handling.
- ✅ Replace inline teammate custom-agent block in `restored-src/src/main.tsx` with helper call.
- ✅ Check moved direct imports from `restored-src/src/main.tsx`; `isAgentSwarmsEnabled`, `logForDebugging`, `logEvent`, and `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` still have other call sites in `main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `isAgentSwarmsEnabled` is exported by `restored-src/src/utils/agentSwarmsEnabled.ts`.
- `logForDebugging` is exported by `restored-src/src/utils/debug.ts`.
- `logEvent` and `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` are exported by `restored-src/src/services/analytics/index.ts`.
- `AgentDefinition` is exported by `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.

## Implementation Notes
- The helper should accept current `appendSystemPrompt`, minimal teammate identity fields, and `agentDefinitions.activeAgents`.
- The helper should return the possibly updated `appendSystemPrompt`.
- Keep `extractTeammateOptions(...)` in `restored-src/src/main.tsx` in this split.
- Keep later `AGENT_MEMORY_SNAPSHOT` handling in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ `restored-src/src/startup/teammateCustomAgentPrompt.ts` now exports `TeammateCustomAgentPromptOptions` at line 6 and `appendTeammateCustomAgentPrompt(...)` at line 13.
- ✅ `restored-src/src/main.tsx` imports `appendTeammateCustomAgentPrompt(...)` at line 188 and calls it at line 1132.
- ✅ Current source count: 1938 `.ts` and `.tsx` files under `restored-src/src`.
- ✅ Current `restored-src/src/main.tsx` line count: 2997.
- ✅ Generated indexes were regenerated: source-function index covers 1938 files and 12576 top-level declarations; source-feature-line index covers 1938 files and 18137 feature anchors; source-file inventory covers 1938 files and 11824 retained important anchors.
- ✅ Generated line-anchor validation checked 42537 generated rows with 0 errors.
- ✅ Focused index validation checked 43 focused docs and 422 rows with 0 errors.
- ✅ Markdown path validation checked 215 docs and 4493 path references with 0 errors.
- ✅ Stale-stats scan found no old current-count values in the maintained handoff/index/meta docs.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching `package 2` artifacts.
- ❓ Runtime/build verification remains unavailable: there is no root `package.json`, no package manifest under `restored-src`, no `tsconfig*.json`, and the only package script found is the guarded `prepare` script in `package/package.json`.

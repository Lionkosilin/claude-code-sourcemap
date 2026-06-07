# Main Thread Agent Selection Split Technical Checklist - 2026-06-07

## Task
Extract main-thread agent lookup, bootstrap state update, analytics, transcript persistence, and non-interactive custom-agent system-prompt fallback from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after CLI-agent merge.
- ✅ Confirm source block ends before initial prompt prepending.
- ✅ Confirm direct dependencies: `agentDefinitions`, `agentCli`, `isNonInteractiveSession`, `systemPrompt`, `getInitialSettings`, `setMainThreadAgentType`, `logForDebugging`, `logEvent`, `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`, `isBuiltInAgent`, and `saveAgentSetting`.
- ✅ Create a new startup helper for main-thread agent selection.
- ✅ Replace inline selection block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove moved direct imports from `restored-src/src/main.tsx` where no longer needed.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `getInitialSettings` is exported by `restored-src/src/utils/settings/settings.ts`.
- `setMainThreadAgentType` is exported by `restored-src/src/bootstrap/state.ts`.
- `logForDebugging` is exported by `restored-src/src/utils/debug.ts`.
- `logEvent` and `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` are exported by `restored-src/src/services/analytics/index.ts`.
- `saveAgentSetting` is exported by `restored-src/src/utils/sessionStorage.ts`.
- `AgentDefinition`, `AgentDefinitionsResult`, and `isBuiltInAgent` are exported by `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.

## Implementation Notes
- The helper should accept `agentDefinitions`, `agentCli`, `isNonInteractiveSession`, and current `systemPrompt`.
- The helper should return `agentSetting`, `mainThreadAgentDefinition`, and the possibly updated `systemPrompt`.
- `restored-src/src/main.tsx` should destructure `mainThreadAgentDefinition` into a `let` binding because resume paths assign it later.
- `restored-src/src/main.tsx` should keep later initial-prompt, model, memory snapshot, resume, and launch behavior outside this helper.

## Verification Evidence
- ✅ Added `restored-src/src/startup/mainThreadAgentSelection.ts`.
- ✅ `restored-src/src/main.tsx` imports `selectMainThreadAgent(...)` and calls it after CLI-agent merge.
- ✅ `restored-src/src/main.tsx` no longer imports `setMainThreadAgentType`, `saveAgentSetting`, or `isBuiltInAgent` directly.
- ✅ `restored-src/src/main.tsx` keeps `mainThreadAgentDefinition` as a mutable binding for later resume restoration.
- ✅ Added focused index `docs/04-file-index/main-thread-agent-selection-index.md`.
- ✅ Regenerated source-function index: 1936 source files, 12572 rows.
- ✅ Regenerated source-feature-line index: 1936 source files, 18132 feature anchors.
- ✅ Regenerated source-file inventory: 1936 source files, 11819 important-anchor rows, 513657 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Generated line-anchor validation checked 42523 rows with 0 errors.
- ✅ Focused moved-index validation checked 41 docs and 404 rows with 0 errors.
- ✅ Docs path validation checked 209 Markdown files and 4482 path-like references with 0 errors.
- ✅ Source reference checks confirmed the moved helper dependencies and caller references exist.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
- ⚠️ Runtime build verification remains limited because no local `tsconfig` or build script is present in this workspace.

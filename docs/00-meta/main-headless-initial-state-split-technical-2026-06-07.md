# Main Headless Initial State Split Technical Checklist - 2026-06-07

## Task
Extract headless initial `AppState` construction from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after `prepareHeadlessCommands(...)`.
- ✅ Confirm source block ends before `createStore(headlessInitialState, onChangeAppState)`.
- ✅ Confirm direct dependencies: MCP clients/commands/tools, `toolPermissionContext`, `options.effort`, `effectiveModel`, `advisorModel`, and `kairosEnabled`.
- ✅ Confirm `createStore(...)` remains separate for this split.
- ✅ Create a new startup helper for headless initial state construction.
- ✅ Replace inline state construction in `restored-src/src/main.tsx` with helper call.
- ✅ Remove direct imports from `restored-src/src/main.tsx` only if no other call sites remain.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `AppState` and `getDefaultAppState` are exported by `restored-src/src/state/AppStateStore.ts`.
- `ToolPermissionContext` is exported by `restored-src/src/Tool.ts`.
- `ModelSetting` is exported by `restored-src/src/utils/model/model.ts`.
- The helper can type MCP inputs through `AppState['mcp']` field types.

## Implementation Notes
- The helper should return `AppState`.
- The helper should keep the KAIROS-gated `kairosEnabled` field.
- The helper should keep optional spread patterns for `fastMode` and `advisorModel`.
- Keep store creation and later auto-mode/bypass checks in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/headlessInitialState.ts` with `prepareHeadlessInitialState(...)`.
- ✅ `restored-src/src/main.tsx` imports `prepareHeadlessInitialState(...)` and calls it after headless command filtering.
- ✅ `createStore(headlessInitialState, onChangeAppState)` remains in `restored-src/src/main.tsx`.
- ✅ Removed `getDefaultAppState` import from `restored-src/src/main.tsx`; `AppState` and `IDLE_SPECULATION_STATE` remain imported because later interactive/assistant state paths use them.
- ✅ Added `docs/04-file-index/main-headless-initial-state-index.md`.
- ✅ Regenerated source-function index: 1947 source files, 12586 rows.
- ✅ Regenerated source-feature-line index: 1947 source files, 18148 feature anchors.
- ✅ Regenerated source-file inventory: 1947 source files, 11836 important-anchor rows, 513942 total source lines.
- ✅ Regenerated Commander index: 0 command registrations, 0 option registrations, 1 action handler remains in `restored-src/src/main.tsx`.
- ✅ Generated line-anchor validation checked 42570 rows with 0 errors.
- ✅ Focused index validation checked 49 docs and 465 rows with 0 errors.
- ✅ Docs path validation checked 242 Markdown files and 5086 path refs with 0 errors.
- ✅ Stale current-stats scan found no old current-state counts after updating current docs.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Source reference scan confirmed `prepareHeadlessInitialState`, `getDefaultAppState`, `ToolPermissionContext`, `ModelSetting`, effort helpers, fast-mode helpers, advisor helper, KAIROS gate, and `createStore(headlessInitialState, ...)` locations.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to `package 2` copies.
- ❓ Runtime/build verification remains unavailable: no root `package.json`, no package manifest under `restored-src`, no `tsconfig*.json`, and `package/package.json` only exposes the guarded `prepare` script.

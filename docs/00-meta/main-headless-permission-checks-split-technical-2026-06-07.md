# Main Headless Permission Checks Split Technical Checklist - 2026-06-07

## Task
Extract headless post-store permission checks from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after `createStore(headlessInitialState, onChangeAppState)`.
- ✅ Confirm source block ends before session persistence setup.
- ✅ Confirm direct dependencies: `toolPermissionContext`, `allowDangerouslySkipPermissions`, `headlessStore`, `feature`, `checkAndDisableBypassPermissions`, and `verifyAutoModeGateAccess`.
- ✅ Confirm MCP connection logic remains outside this helper.
- ✅ Create a new startup helper for headless permission checks.
- ✅ Replace inline permission-check block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove direct imports from `restored-src/src/main.tsx` if no call sites remain.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `checkAndDisableBypassPermissions` is exported by `restored-src/src/utils/permissions/permissionSetup.ts`.
- `verifyAutoModeGateAccess` is exported by `restored-src/src/utils/permissions/permissionSetup.ts`.
- `AppStateStore` is exported by `restored-src/src/state/AppStateStore.ts`.
- `ToolPermissionContext` is exported by `restored-src/src/Tool.ts`.

## Implementation Notes
- The helper should return `void`.
- The helper should keep both checks fire-and-forget.
- The helper should accept `headlessStore: AppStateStore`.
- The helper should preserve the current `setState` updater exactly, including the identity return when context is unchanged.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessPermissionChecks.ts` exports `kickOffHeadlessPermissionChecks(...)` at line 9.
- ✅ `restored-src/src/main.tsx` imports `kickOffHeadlessPermissionChecks(...)` at line 196 and calls it at line 1565.
- ✅ Direct `checkAndDisableBypassPermissions(...)` and `verifyAutoModeGateAccess(...)` imports were removed from `restored-src/src/main.tsx`; the calls now live in `restored-src/src/startup/headlessPermissionChecks.ts`.
- ✅ Regenerated source-function index: 1947 source files, 12586 top-level declarations.
- ✅ Regenerated source-feature-line index: 1947 source files, 18148 feature anchors.
- ✅ Regenerated source-file inventory: 1947 source files, 11836 important-anchor rows, 513942 total source lines.
- ✅ Regenerated Commander index: 0 commands, 0 options, 1 remaining action.
- ✅ Generated line-anchor validation checked 42570 rows with 0 errors.
- ✅ Focused index validation checked 47 files and 50 path/line refs with 0 errors.
- ✅ Docs path validation checked 242 Markdown files and 5086 path refs with 0 errors.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Source reference scan confirmed `kickOffHeadlessPermissionChecks`, `checkAndDisableBypassPermissions`, `verifyAutoModeGateAccess`, `AppStateStore`, `ToolPermissionContext`, and `createStore(headlessInitialState, onChangeAppState)` exist.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching files under `package 2`.
- ❌ No build/typecheck command was found: there is no root package manifest, no restored-source package manifest, and no TypeScript config file; `package/package.json` and `package 2/package.json` only define guarded `prepare` scripts.

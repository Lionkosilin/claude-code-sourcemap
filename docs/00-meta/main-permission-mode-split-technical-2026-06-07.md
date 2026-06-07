# Main Permission Mode Split Technical Checklist - 2026-06-07

## Task
Extract permission mode preparation from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirmed source block starts after `appendTeammatePromptAddendum(...)`.
- ✅ Confirmed source block ends before dynamic MCP config parsing.
- ✅ Confirmed direct dependencies: `feature`, `initialPermissionModeFromCLI`, `isDefaultPermissionModeAuto`, `setSessionBypassPermissionsMode`, and lazy `autoModeStateModule`.
- ✅ Create a new startup helper for permission mode preparation.
- ✅ Replace inline permission mode preparation block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, docs paths, focused indexes, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `initialPermissionModeFromCLI` and `isDefaultPermissionModeAuto` are exported by `restored-src/src/utils/permissions/permissionSetup.ts`.
- `setSessionBypassPermissionsMode` is exported by `restored-src/src/bootstrap/state.ts`.
- `setAutoModeFlagCli` is exported by `restored-src/src/utils/permissions/autoModeState.ts`, but is currently loaded lazily by `restored-src/src/main.tsx`.

## Implementation Notes
- The helper should accept a nullable setter callback for `setAutoModeFlagCli` instead of importing `autoModeState` directly.
- The helper should return `permissionMode` and `permissionModeNotification`.
- Keep later permission context initialization in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/permissionModePreparation.ts`.
- ✅ `restored-src/src/main.tsx` calls `preparePermissionMode(...)`.
- ✅ `restored-src/src/main.tsx` no longer imports `initialPermissionModeFromCLI`, `isDefaultPermissionModeAuto`, or `setSessionBypassPermissionsMode`.
- ✅ `restored-src/src/main.tsx` still owns the lazy `autoModeStateModule` require boundary.
- ✅ Later tool permission context initialization remains in `restored-src/src/main.tsx`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Added focused index `docs/04-file-index/permission-mode-preparation-index.md`.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` remains 2/2 exports and `../src/commands.ts` remains 26/26 exports.
- ✅ Generated line-anchor validation checked 42415 rows with 0 errors.
- ✅ Focused moved-index validation checked 21 focused indexes, including `docs/04-file-index/permission-mode-preparation-index.md`, with 0 errors.
- ✅ Docs path validation checked 3671 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

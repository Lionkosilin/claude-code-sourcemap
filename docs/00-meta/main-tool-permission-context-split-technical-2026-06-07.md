# Main Tool Permission Context Split Technical Checklist - 2026-06-07

## Task
Extract tool permission context initialization from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after SDK SendUserMessage opt-in.
- ✅ Confirm source block ends before Claude.ai MCP config promise setup.
- ✅ Confirm `toolPermissionContext` is used later.
- ✅ Confirm `overlyBroadBashPermissions` is used later.
- ✅ Confirm `warnings` and `dangerousPermissions` are not used after immediate handling.
- ✅ Create a new startup helper for tool permission context initialization.
- ✅ Replace inline permission initialization block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `initializeToolPermissionContext`, `removeDangerousPermissions`, `stripDangerousPermissionsForAutoMode`, and `DangerousPermissionInfo` are exported by `restored-src/src/utils/permissions/permissionSetup.ts`.
- `assertMinVersion` is exported by `restored-src/src/utils/autoUpdater.ts`.
- `logForDebugging` is exported by `restored-src/src/utils/debug.ts`.

## Implementation Notes
- The helper should accept the exact CLI arrays and resolved permission state already available in `main.tsx`.
- The helper should return `toolPermissionContext` and `overlyBroadBashPermissions`.
- The helper should keep warning writes local to preserve immediate stderr behavior.
- The helper should call `void assertMinVersion()` rather than awaiting it.

## Verification Evidence
- ✅ Added `restored-src/src/startup/toolPermissionContextPreparation.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareToolPermissionContext(...)` after SDK SendUserMessage opt-in and before Claude.ai MCP config promise setup.
- ✅ `restored-src/src/main.tsx` no longer imports `assertMinVersion`, `initializeToolPermissionContext`, `removeDangerousPermissions`, or `stripDangerousPermissionsForAutoMode` directly.
- ✅ `restored-src/src/main.tsx` still receives `toolPermissionContext` for later tool construction, metrics, headless setup, and REPL setup.
- ✅ `restored-src/src/main.tsx` still receives `overlyBroadBashPermissions` for later ant-only warning rendering.
- ✅ Added focused index `docs/04-file-index/tool-permission-context-preparation-index.md`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Generated line-anchor validation checked 42451 rows with 0 errors.
- ✅ Focused moved-index validation checked 28 focused indexes, including `docs/04-file-index/tool-permission-context-preparation-index.md`, with 0 errors.
- ✅ Docs path validation checked 179 Markdown files with 0 missing path references.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ stale-stats scan found no remaining legacy count references in current meta, index, plan, and handoff docs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

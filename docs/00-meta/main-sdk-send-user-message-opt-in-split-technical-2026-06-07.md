# Main SDK SendUserMessage Opt-In Split Technical Checklist - 2026-06-07

## Task
Extract SDK SendUserMessage opt-in handling from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after channel flag parsing.
- ✅ Confirm source block ends before `initializeToolPermissionContext(...)`.
- ✅ Confirm direct dependencies: `feature`, `parseToolListFromCLI`, `setUserMsgOptIn`, BriefTool prompt names, and BriefTool entitlement.
- ✅ Confirm input is CLI `baseTools`, not `allowedTools`.
- ✅ Create a new startup helper for SDK SendUserMessage opt-in.
- ✅ Replace inline opt-in block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `parseToolListFromCLI` is exported by `restored-src/src/utils/permissions/permissionSetup.ts`.
- `setUserMsgOptIn` is exported by `restored-src/src/bootstrap/state.ts`.
- `BRIEF_TOOL_NAME` and `LEGACY_BRIEF_TOOL_NAME` are exported by `restored-src/src/tools/BriefTool/prompt.ts`.
- `isBriefEntitled` is exported by `restored-src/src/tools/BriefTool/BriefTool.ts`.

## Implementation Notes
- The helper should accept `baseTools: string[]`.
- The helper should return `void`.
- The helper should keep BriefTool imports behind the feature gate and lazy `require(...)`.
- `restored-src/src/main.tsx` still needs `setUserMsgOptIn` for later Brief opt-in sites.

## Verification Evidence
- ✅ Added `restored-src/src/startup/sdkSendUserMessageOptIn.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareSdkSendUserMessageOptIn(baseTools)` after channel flag parsing and before `initializeToolPermissionContext(...)`.
- ✅ `restored-src/src/main.tsx` no longer imports `parseToolListFromCLI` directly.
- ✅ `restored-src/src/main.tsx` still imports `setUserMsgOptIn` for later Brief opt-in sites.
- ✅ Added focused index `docs/04-file-index/sdk-send-user-message-opt-in-index.md`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Generated line-anchor validation checked 42443 rows with 0 errors.
- ✅ Focused moved-index validation checked 27 focused indexes, including `docs/04-file-index/sdk-send-user-message-opt-in-index.md`, with 0 errors.
- ✅ Docs path validation checked 176 Markdown files with 0 missing path references.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ stale-stats scan found no remaining legacy count references in current meta, index, plan, and handoff docs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

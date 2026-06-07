# Main File Resource Downloads Split Technical Checklist - 2026-06-07

## Task
Extract the root action file resource download setup block from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirmed setup block starts after `validateSessionIdOption(sessionId, options, sdkUrl);`.
- ✅ Confirmed setup block ends before `const isNonInteractiveSession = getIsNonInteractiveSession();`.
- ✅ Confirmed direct dependencies: `chalk`, `getOauthConfig`, `downloadSessionFiles`, `FilesApiConfig`, `parseFileSpecs`, `getSessionIngressAuthToken`, and `getSessionId`.
- ✅ Create a new startup helper for file resource download setup.
- ✅ Replace inline setup block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, docs paths, focused indexes, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `downloadSessionFiles`, `parseFileSpecs`, and `FilesApiConfig` are exported by `restored-src/src/services/api/filesApi.ts`.
- `getSessionIngressAuthToken` is exported by `restored-src/src/utils/sessionIngressAuth.ts`.
- `getSessionId` is exported by `restored-src/src/bootstrap/state.ts`.
- `getOauthConfig` is exported by `restored-src/src/constants/oauth.ts`.

## Implementation Notes
- The helper should return `Promise<DownloadResult[]> | undefined`.
- Keep the later await/error handling in `restored-src/src/main.tsx`.
- Keep the session ingress token error text unchanged.

## Verification Evidence
- ✅ Added `restored-src/src/startup/fileResourceDownloads.ts`.
- ✅ `restored-src/src/main.tsx` calls `startFileResourceDownloads(options);`.
- ✅ `restored-src/src/main.tsx` no longer imports `getOauthConfig`, `downloadSessionFiles`, `FilesApiConfig`, `parseFileSpecs`, `getSessionIngressAuthToken`, or `getSessionId`.
- ✅ Later `fileDownloadPromise` await/error handling remains in `restored-src/src/main.tsx`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Added focused index `docs/04-file-index/file-resource-downloads-index.md`.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` remains 2/2 exports and `../src/commands.ts` remains 26/26 exports.
- ✅ Generated line-anchor validation checked 42397 rows with 0 errors.
- ✅ Focused moved-index validation checked 18 focused indexes, including `docs/04-file-index/file-resource-downloads-index.md`, with 0 errors.
- ✅ Docs path validation checked 3512 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

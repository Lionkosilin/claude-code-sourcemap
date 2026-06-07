# Main Assistant Viewer Launch Split Technical Checklist - 2026-06-07

## Task
Extract assistant viewer launch from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm assistant viewer branch boundary.
- ✅ Confirm dynamic session discovery and auth imports.
- ✅ Confirm viewer REPL launch dependencies.
- ✅ Add `restored-src/src/startup/assistantViewerLaunch.ts`.
- ✅ Replace inline assistant viewer branch body in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for assistant viewer launch.
- ✅ Update handoff, audit, and refactor docs.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/main.tsx:179` imports `launchAssistantViewerSession` from `./startup/assistantViewerLaunch.js`.
- `restored-src/src/main.tsx:1830` keeps the assistant viewer branch gate.
- `restored-src/src/main.tsx:1831` calls `launchAssistantViewerSession(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:22` exports `launchAssistantViewerSession(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:62` dynamically imports `../assistant/sessionDiscovery.js`.
- `restored-src/src/startup/assistantViewerLaunch.ts:82` calls `launchAssistantInstallWizard(root)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:108` calls `launchAssistantSessionChooser(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:121` dynamically imports auth helpers.
- `restored-src/src/startup/assistantViewerLaunch.ts:126` calls `prepareApiRequest()`.
- `restored-src/src/startup/assistantViewerLaunch.ts:139` through `restored-src/src/startup/assistantViewerLaunch.ts:141` activates Kairos/user-message/remote state.
- `restored-src/src/startup/assistantViewerLaunch.ts:142` creates a viewer-only remote session config.
- `restored-src/src/startup/assistantViewerLaunch.ts:160` launches the viewer REPL.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/assistantViewerLaunch.ts` has 181 lines after the split.

## Implementation Notes
- Keep the branch gate in `main.tsx`.
- Type helper props from `launchRepl(...)` where possible, following `directConnectLaunch.ts` and `remoteSessionLaunch.ts`.
- Accept `pendingAssistantChat` as a plain `{ sessionId?: string; discover?: boolean }` shape to avoid exporting local main state.
- Keep dynamic imports for `../assistant/sessionDiscovery.js` and `../utils/auth.js`.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: wrote 0 command rows, 0 option rows, and 1 action row.
- ✅ Generated line-anchor validation checked 5913 file sections and 42774 anchors across the generated source-function, source-feature-line, and source-file-inventory trees with 0 errors.
- ✅ Docs path validation checked 314 Markdown files and 6630 repository path refs with 0 missing refs.
- ✅ Docs line-reference validation checked 340 `path:line` refs with 0 out-of-range refs.
- ✅ Source reference scan confirmed `main.tsx` now only imports/calls `launchAssistantViewerSession(...)`; assistant install/chooser, auth refresh, remote config creation, and remote command filtering are in `assistantViewerLaunch.ts`.
- ✅ Stale-state scan found no old assistant-viewer candidate wording, old inventory stats, or moved helper references left in current meta/index/plan/handoff docs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
- ❓ Runtime/build verification was not run: `package/package.json` only defines the guarded `prepare` script, no root `package.json` or `tsconfig.json` was found, and `git status --short` reports this workspace is not a git repository.

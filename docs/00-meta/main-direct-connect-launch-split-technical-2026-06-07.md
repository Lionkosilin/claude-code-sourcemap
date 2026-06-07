# Main Direct Connect Launch Split Technical Checklist - 2026-06-07

## Task
Extract the interactive direct-connect root action launch body from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `createDirectConnectSession(...)` signature and error type.
- ✅ Confirm `launchRepl(...)` signature.
- ✅ Confirm `_pendingConnect` is local to `restored-src/src/main.tsx` and should stay there.
- ✅ Add a focused startup helper for direct-connect session creation and REPL launch.
- ✅ Replace the inline direct-connect launch branch body in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ❓ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `createDirectConnectSession(...)` accepts `serverUrl`, optional `authToken`, `cwd`, and optional `dangerouslySkipPermissions`, returning `{ config, workDir? }`.
- `DirectConnectError` is the typed failure class thrown by the direct-connect session creator.
- `launchRepl(...)` takes `root`, app wrapper props, REPL props, and `renderAndRun`.
- The direct-connect branch launches with `initialTools: []`, `mcpClients: []`, `initialMessages: [connectInfoMessage]`, and `directConnectConfig`.

## Implementation Notes
- New helper should receive a minimal pending-connect object with a required `url`.
- New helper should derive launch prop types from `Parameters<typeof launchRepl>` where practical.
- Pass `exitWithError` and `renderAndRun` from `main.tsx` to avoid broadening helper ownership of generic interactive helpers.
- Keep `feature('DIRECT_CONNECT')` gating in `main.tsx`.

## Verification Evidence
- ✅ `restored-src/src/startup/directConnectLaunch.ts` exports `PendingDirectConnectLaunch` at line 14.
- ✅ `restored-src/src/startup/directConnectLaunch.ts` exports `launchDirectConnectInteractiveSession(...)` at line 20.
- ✅ `restored-src/src/startup/directConnectLaunch.ts` calls `createDirectConnectSession(...)` at line 54.
- ✅ `restored-src/src/startup/directConnectLaunch.ts` preserves direct-connect error rendering via `exitWithError(...)` at line 67.
- ✅ `restored-src/src/startup/directConnectLaunch.ts` calls `launchRepl(...)` at line 78.
- ✅ `restored-src/src/main.tsx` imports `launchDirectConnectInteractiveSession(...)` at line 190.
- ✅ `restored-src/src/main.tsx` keeps the `feature('DIRECT_CONNECT') && _pendingConnect?.url` branch at line 1801.
- ✅ `restored-src/src/main.tsx` calls `launchDirectConnectInteractiveSession(...)` at line 1802 and returns at line 1822.
- ✅ Generated source indexes were later regenerated for 1973 `.ts` and `.tsx` files after the fresh-session launch split.
- ✅ Source inventory total lines: 515283.
- ✅ Source function index top-level declarations: 12652.
- ✅ Source feature line index anchors: 21027.
- ✅ Source inventory important anchors: 12910.
- ✅ Generated index validation later passed for 5919 file sections and 53299 anchors across 3 generated index trees after the fresh-session launch split.
- ✅ Focused index validation later passed for 79 index files, 1047 source path refs, and 209 line refs after the fresh-session launch split.
- ✅ Docs path validation later passed for 327 Markdown files and 8955 repository path refs after the fresh-session launch split.
- ✅ Focused placeholder-marker scan found no unresolved placeholder markers in the current split, focused index, handoff, audit, or main split plan docs.
- ✅ Source reference scan found `launchDirectConnectInteractiveSession(...)`, `PendingDirectConnectLaunch`, `createDirectConnectSession(...)`, `DirectConnectError`, and `launchRepl(...)` in real files.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.
- ❓ `git status --short` could not run because this directory is not a git repository.

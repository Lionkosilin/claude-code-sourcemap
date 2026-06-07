# Main Interactive SessionStart Hooks Split Technical Checklist - 2026-06-07

## Task
Extract interactive startup `SessionStart` hook promise setup from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `processSessionStartHooks(...)` signature and return type.
- ✅ Confirm existing headless helper type pattern.
- ✅ Confirm interactive and headless skip conditions differ.
- ✅ Create a new startup helper for interactive `SessionStart` hook promise setup.
- ✅ Replace the inline interactive hook promise expression in `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ❓ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/utils/sessionStart.ts` defines `processSessionStartHooks(...)` with source values `'startup' | 'resume' | 'clear' | 'compact'`.
- `processSessionStartHooks(...)` accepts optional `sessionId`, `agentType`, `model`, and `forceSyncExecution` values.
- `restored-src/src/main.tsx` prepares interactive startup hook promises and now passes the resulting `hooksPromise` and `hookMessages` into later launch helpers.

## Implementation Notes
- New helper should derive its return type from `ReturnType<typeof processSessionStartHooks>`.
- New helper should return `null` when interactive startup hooks are skipped, matching current `hooksPromise` behavior.
- Keep the explanatory skip-condition comment near the helper because it documents the `/resume` double-hook risk.

## Verification Evidence
- ✅ `restored-src/src/startup/interactiveSessionStartHooks.ts` exports `InteractiveSessionStartHooksPromise` at line 3.
- ✅ `restored-src/src/startup/interactiveSessionStartHooks.ts` exports `startInteractiveSessionStartHooks(...)` at line 7.
- ✅ `restored-src/src/startup/interactiveSessionStartHooks.ts` preserves the skip condition at lines 31-39.
- ✅ `restored-src/src/startup/interactiveSessionStartHooks.ts` calls `processSessionStartHooks('startup', ...)` at line 42.
- ✅ `restored-src/src/main.tsx` imports `startInteractiveSessionStartHooks(...)` at line 190 and calls it at line 1272.
- ✅ `restored-src/src/main.tsx` keeps the force-sync `initOnly` hook call at line 1418.
- ✅ `restored-src/src/main.tsx` keeps `hookMessages` typed from `typeof hooksPromise` at line 1290.
- ✅ Generated source indexes were later regenerated for 1973 `.ts` and `.tsx` files after the fresh-session launch split.
- ✅ Source inventory total lines: 515283.
- ✅ Source function index top-level declarations: 12652.
- ✅ Source feature line index anchors: 21027.
- ✅ Source inventory important anchors: 12910.
- ✅ Generated index validation later passed for 5919 file sections and 53299 anchors across 3 generated index trees after the fresh-session launch split.
- ✅ Focused index validation later passed for 79 index files, 1047 source path refs, and 209 line refs after the fresh-session launch split.
- ✅ Docs path validation later passed for 327 Markdown files and 8955 repository path refs after the fresh-session launch split.
- ✅ Focused placeholder-marker scan found no unresolved placeholder markers in the current split, focused index, handoff, audit, or main split plan docs.
- ✅ Source reference scan found `startInteractiveSessionStartHooks(...)`, `InteractiveSessionStartHooksPromise`, `processSessionStartHooks('startup', ...)`, and downstream `hooksPromise && hookMessages` references in real files.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.
- ❓ `git status --short` could not run because this directory is not a git repository.

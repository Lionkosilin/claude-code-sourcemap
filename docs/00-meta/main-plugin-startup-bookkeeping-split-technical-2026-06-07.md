# Main Plugin Startup Bookkeeping Split Technical Checklist - 2026-06-07

## Task
Extract plugin startup bookkeeping from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm plugin bookkeeping block and branch ordering.
- ✅ Confirm plugin utility import sources.
- ✅ Add `restored-src/src/startup/pluginStartupBookkeeping.ts`.
- ✅ Replace inline plugin bookkeeping in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only plugin utility imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for plugin startup bookkeeping.
- ✅ Update handoff, audit, and refactor docs.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/main.tsx:182` imports `runPluginStartupBookkeeping` from `./startup/pluginStartupBookkeeping.js`.
- `restored-src/src/main.tsx:1353` calls `runPluginStartupBookkeeping(...)`.
- `restored-src/src/main.tsx:1354` passes `isNonInteractiveSession`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:7` exports `runPluginStartupBookkeeping(...)`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:13` checks `isBareMode()`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:15` enters non-interactive plugin bookkeeping.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:17` awaits `initializeVersionedPlugins()`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:18` records `profileCheckpoint('action_after_plugins_init')`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:19` starts `cleanupOrphanedPluginVersionsInBackground().then(() => getGlobExclusionsForPluginCache())`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:26` starts the interactive fire-and-forget promise chain.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:28` awaits orphan cleanup inside the interactive chain.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:29` starts `getGlobExclusionsForPluginCache()`.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/pluginStartupBookkeeping.ts` has 31 lines after the split.

## Implementation Notes
- Export `runPluginStartupBookkeeping(...)`.
- Accept `{ isNonInteractiveSession }` and derive bare mode internally with `isBareMode()`.
- Keep `profileCheckpoint('action_after_plugins_init')` inside the helper.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: regenerated `docs/04-file-index/main-commander-index.md` with one remaining action.
- ✅ Generated index validation passed for 5910 file sections and 42751 anchors across the function, feature-line, and file-inventory index trees.
- ✅ Focused docs path validation passed for 7 docs, 1191 concrete refs, and 41 line refs.
- ✅ All-docs path validation passed for 311 Markdown docs, 6562 concrete refs, and 280 line refs.
- ✅ Source reference scan found `runPluginStartupBookkeeping(...)`, `initializeVersionedPlugins(...)`, `cleanupOrphanedPluginVersionsInBackground(...)`, `getGlobExclusionsForPluginCache(...)`, `action_after_plugins_init`, and `isBareMode()` in real source files.
- ✅ Placeholder/stale-state scan found no unresolved current-split placeholder markers, no old global source-stat values, and no stale plugin cache warmup references to `main.tsx`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.
- ❓ `git status --short` could not run because this directory is not a git repository.

# Main Startup Background Prefetches Split Technical Checklist - 2026-06-07

## Task
Extract startup background prefetch orchestration from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm the block runs after trust and interactive settings validation.
- ✅ Confirm the block runs before MCP config resolution.
- ✅ Confirm the block depends only on `isNonInteractiveSession` from `main.tsx` local state.
- ✅ Create a new startup helper for background prefetch orchestration.
- ✅ Replace the inline block in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/startup/startupBackgroundPrefetches.ts` uses `getFeatureValue_CACHED_MAY_BE_STALE(...)`, `getGlobalConfig()`, `isBareMode()`, `checkQuotaStatus()`, `fetchBootstrapData()`, `prefetchPassesEligibility()`, `prefetchFastModeStatus()`, `resolveFastModeStatusFromCache()`, `saveGlobalConfig(...)`, and `refreshExampleCommands()`.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` has no returned value.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` starts background work without awaiting it.

## Implementation Notes
- Export `startStartupBackgroundPrefetches({ isNonInteractiveSession })` from `restored-src/src/startup/startupBackgroundPrefetches.ts`.
- Keep the helper return type `void`.
- Keep the call site after `showInteractiveSettingsValidationDialog(...)`.
- Preserve comments that explain trust, throttling, and fire-and-forget behavior.

## Verification Evidence
- ✅ `restored-src/src/startup/startupBackgroundPrefetches.ts` exports `startStartupBackgroundPrefetches(...)` at line 15.
- ✅ `restored-src/src/main.tsx` imports `startStartupBackgroundPrefetches(...)` at line 189 and calls it at line 1250.
- ✅ `restored-src/src/main.tsx` no longer imports `fetchBootstrapData(...)`, `prefetchPassesEligibility(...)`, `checkQuotaStatus(...)`, `refreshExampleCommands(...)`, `prefetchFastModeStatus(...)`, or `resolveFastModeStatusFromCache(...)`.
- ✅ Generated source indexes were regenerated for 1956 `.ts` and `.tsx` files.
- ✅ Source inventory total lines: 514273.
- ✅ Source function index top-level declarations: 12597.
- ✅ Source feature line index anchors: 18160.
- ✅ Source inventory important anchors: 11849.
- ✅ Generated index validation passed for 7824 file sections and 42606 anchors.
- ✅ Focused index validation passed for 61 files and 91 source line refs.
- ✅ Docs path validation passed for 269 Markdown files and 5634 repository path refs.
- ✅ Placeholder scan over the touched docs had no matches for configured placeholder markers.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.

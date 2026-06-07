# Main Startup Background Prefetches Split Context - 2026-06-07

## Purpose
Record the context for extracting startup background prefetch orchestration from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` imports `startStartupBackgroundPrefetches(...)` at line 189.
- `restored-src/src/main.tsx` calls `showInteractiveSettingsValidationDialog(...)` at line 1245 before this helper.
- `restored-src/src/main.tsx` calls `startStartupBackgroundPrefetches(...)` at line 1250.
- `restored-src/src/main.tsx` awaits `mcpConfigPromise` at line 1257 after this helper.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` reads GrowthBook gate `tengu_cicada_nap_ms` at line 26.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` reads `getGlobalConfig().startupPrefetchedAt` at line 27.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` skips startup prefetches when `isBareMode()` is true or the throttle window has not expired at line 28.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` starts `checkQuotaStatus()`, `fetchBootstrapData()`, `prefetchPassesEligibility()`, and fast-mode status work between lines 33 and 46.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` updates `startupPrefetchedAt` through `saveGlobalConfig(...)` at line 50 when throttling is enabled.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` calls `refreshExampleCommands()` for interactive sessions at line 62.

## Constraints
- Preserve the position after trust and interactive settings validation.
- Preserve fire-and-forget behavior for bootstrap, passes, fast-mode, and example-command prefetches.
- Preserve quota status error routing through `logError(...)`.
- Preserve `isBareMode()` and throttle behavior.
- Preserve fast-mode cache resolution in the skip path.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move startup background prefetch orchestration into a focused startup helper so future agents can inspect this startup phase without reading the full `main.tsx` root action.

## Risks
- Moving this block before trust validation could trigger API or helper work too early.
- Awaiting any prefetch promise would change startup latency and behavior.
- Dropping the skip-path `resolveFastModeStatusFromCache()` call could leave fast-mode org status pending.

## Open Questions
- Whether MCP config assembly should be the next split after this helper is unconfirmed.

# Main Plugin Startup Bookkeeping Index

## Purpose
This file records the compatible extraction of plugin startup bookkeeping from `restored-src/src/main.tsx` into `restored-src/src/startup/pluginStartupBookkeeping.ts`.

## Source Facts
- `restored-src/src/main.tsx:182` imports `runPluginStartupBookkeeping` from `./startup/pluginStartupBookkeeping.js`.
- `restored-src/src/main.tsx:1353` calls `runPluginStartupBookkeeping(...)`.
- `restored-src/src/main.tsx:1354` passes `isNonInteractiveSession`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:1` imports `cleanupOrphanedPluginVersionsInBackground`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:2` imports `initializeVersionedPlugins`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:3` imports `getGlobExclusionsForPluginCache`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:4` imports `isBareMode`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:5` imports `profileCheckpoint`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:7` exports `runPluginStartupBookkeeping(...)`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:13` returns early in bare/simple mode.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:15` starts the non-interactive branch.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:17` awaits `initializeVersionedPlugins()`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:18` records `profileCheckpoint('action_after_plugins_init')`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:19` starts orphan cleanup followed by glob exclusion cache warmup.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:26` starts the interactive fire-and-forget initialization chain.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:28` awaits orphan cleanup in the interactive chain.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:29` starts glob exclusion cache warmup in the interactive chain.

## Key Files
- `restored-src/src/main.tsx`: retains startup orchestration and calls the plugin bookkeeping helper.
- `restored-src/src/startup/pluginStartupBookkeeping.ts`: owns plugin version sync, orphan cleanup, and glob exclusion cache warmup ordering.
- `restored-src/src/utils/plugins/installedPluginsManager.ts`: provides `initializeVersionedPlugins(...)`.
- `restored-src/src/utils/plugins/cacheUtils.ts`: provides `cleanupOrphanedPluginVersionsInBackground(...)`.
- `restored-src/src/utils/plugins/orphanedPluginFilter.ts`: provides `getGlobExclusionsForPluginCache(...)`.

## Main Interfaces
- `runPluginStartupBookkeeping(...)` is exported from `restored-src/src/startup/pluginStartupBookkeeping.ts`.
- The helper accepts `{ isNonInteractiveSession: boolean }`.
- The helper returns `Promise<void>`.

## Runtime Flow
1. `main.tsx` finishes thinking runtime setup and calls `runPluginStartupBookkeeping(...)`.
2. The helper returns immediately in bare/simple mode.
3. In non-interactive mode, it awaits plugin version initialization, records the startup checkpoint, and starts cleanup plus cache warmup in the background.
4. In interactive mode, it fire-and-forgets plugin initialization, then records the checkpoint, awaits cleanup, and starts cache warmup inside the promise chain.
5. `main.tsx` continues to setup trigger handling.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream plugin version manager: `restored-src/src/utils/plugins/installedPluginsManager.ts`.
- Downstream plugin cache cleanup: `restored-src/src/utils/plugins/cacheUtils.ts`.
- Downstream glob exclusion cache: `restored-src/src/utils/plugins/orphanedPluginFilter.ts`.
- Downstream startup profiler: `restored-src/src/utils/startupProfiler.ts`.
- Downstream bare-mode gate: `restored-src/src/utils/envUtils.ts`.

## Risks
- Interactive mode must remain fire-and-forget.
- Non-interactive mode must still await plugin initialization.
- Cache warmup must remain after orphan cleanup.
- The non-interactive cleanup/cache chain remains backgrounded; this preserves current source behavior.

## Refactor Notes
- This helper should remain bookkeeping-only and should not absorb setup trigger handling.
- Later splits can target assistant viewer launch or other default root action body helpers.

## Open Questions
- Whether non-interactive orphan cleanup should be awaited is not decided here.

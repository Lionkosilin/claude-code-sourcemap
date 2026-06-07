# Main Plugin Startup Bookkeeping Split Context - 2026-06-07

## Purpose
Record context for the completed extraction of plugin version sync, orphan cleanup, and glob exclusion warmup from `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx:182` imports `runPluginStartupBookkeeping` from `./startup/pluginStartupBookkeeping.js`.
- `restored-src/src/main.tsx:1353` calls `runPluginStartupBookkeeping(...)`.
- `restored-src/src/main.tsx:1354` passes `isNonInteractiveSession`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:7` exports `runPluginStartupBookkeeping(...)`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:13` returns early when `isBareMode()` is true.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:15` starts non-interactive plugin bookkeeping.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:17` awaits plugin initialization in non-interactive mode.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:18` records `profileCheckpoint('action_after_plugins_init')`.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:19` starts orphan cleanup and cache warmup after non-interactive initialization.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:26` starts interactive fire-and-forget plugin initialization.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:28` awaits orphan cleanup inside the interactive fire-and-forget chain.
- `restored-src/src/startup/pluginStartupBookkeeping.ts:29` starts glob exclusion cache warmup.

## Constraints
- Preserve the no-op behavior in bare/simple mode.
- Preserve awaited plugin initialization in non-interactive mode so print/headless sessions do not exit before sync completes.
- Preserve fire-and-forget behavior in interactive mode.
- Preserve cleanup-before-cache-warm ordering.
- Do not move setup trigger handling or headless setup logic in this split.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.

## Primary Goal
Plugin startup bookkeeping now lives in `restored-src/src/startup/pluginStartupBookkeeping.ts` while `restored-src/src/main.tsx` remains the compatibility facade.

## Risks
- Accidentally awaiting the interactive path can delay REPL startup.
- Accidentally fire-and-forgetting the non-interactive path can let the CLI exit before plugin sync.
- Cache warmup must run after orphan cleanup because it scans disk markers produced by cleanup.

## Open Questions
- Whether the non-interactive orphan cleanup chain should also be awaited is not decided here; preserve current source behavior.

# Main Startup Background Prefetches Index

## Purpose
Index the startup background prefetch orchestration extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/startupBackgroundPrefetches.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `startStartupBackgroundPrefetches(...)` at line 189.
- `restored-src/src/main.tsx` calls `startStartupBackgroundPrefetches(...)` at line 1250 after `showInteractiveSettingsValidationDialog(...)` and before MCP config resolution.
- `restored-src/src/startup/startupBackgroundPrefetches.ts` imports API/cache prefetch dependencies from `restored-src/src/services/api/bootstrap.ts`, `restored-src/src/services/api/referral.ts`, `restored-src/src/services/claudeAiLimits.ts`, `restored-src/src/utils/fastMode.ts`, and `restored-src/src/utils/exampleCommands.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 15 | `startStartupBackgroundPrefetches` | Starts post-trust background cache/API prefetches and interactive example-command prefetching. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 26 | throttle gate read | Reads the cached GrowthBook throttle window for startup prefetches. |
| 27 | last-prefetch read | Reads the last recorded prefetch timestamp from global config. |
| 28 | skip calculation | Skips in bare mode or while the throttle window is active. |
| 33 | quota prefetch | Starts quota status check and routes failures to `logError(...)`. |
| 36 | bootstrap prefetch | Starts bootstrap-data fetch without awaiting it. |
| 39 | passes prefetch | Starts passes-eligibility fetch without awaiting it. |
| 40 | fast-mode kill switch | Chooses between network fast-mode prefetch and cache-only resolution. |
| 49 | throttle timestamp update | Records `startupPrefetchedAt` when throttling is enabled. |
| 55 | skip branch | Logs skipped prefetches and resolves fast-mode status from cache. |
| 61 | interactive example prefetch | Starts example command prefetch only for interactive sessions. |

## Refactor Notes
- Keep this helper after trust and interactive settings validation.
- Do not await the prefetch promises unless startup latency behavior is intentionally changed.
- Do not move MCP resource connection into this helper; MCP config assembly and MCP resource prefetching remain separate blocks.

## Open Questions
- Whether MCP config assembly should be split next remains unconfirmed.

# Non-Interactive Prefetch Index

## Purpose
Index the non-interactive environment/context/model prefetch helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/nonInteractivePrefetch.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `startNonInteractivePrefetches(...)` at line 188.
- `restored-src/src/main.tsx` calls `startNonInteractivePrefetches(isNonInteractiveSession)` at line 1035 after replay-user-message setup and before session-title caching.
- `restored-src/src/startup/nonInteractivePrefetch.ts` imports `getSystemContext` and `getUserContext` from `restored-src/src/context.ts`.
- `restored-src/src/startup/nonInteractivePrefetch.ts` imports `applyConfigEnvironmentVariables` from `restored-src/src/utils/managedEnv.ts`.
- `restored-src/src/startup/nonInteractivePrefetch.ts` imports `ensureModelStringsInitialized` from `restored-src/src/utils/model/modelStrings.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 5 | `startNonInteractivePrefetches` | Applies trusted non-interactive environment variables and starts memoized system, user, and model-string prefetches without awaiting them. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 8 | non-interactive guard | Returns immediately for interactive sessions. |
| 24 | config env application | Applies merged settings environment before git/system-context work starts. |
| 36 | system context prefetch | Starts memoized system context and git work without awaiting. |
| 42 | user context prefetch | Starts memoized user context work without awaiting. |
| 48 | model strings prefetch | Starts model-string initialization without awaiting. |

## Refactor Notes
- Keep this helper after setup/bootstrap so cwd/worktree changes have already happened.
- Keep this helper before command/agent promise joining so prefetches can overlap with command loading.
- Keep later command/agent loading and headless execution option assembly outside this helper.

## Open Questions
- Whether command/agent promise joining should become the next bounded helper remains unconfirmed.

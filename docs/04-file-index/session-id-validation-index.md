# Session ID Validation Index

## Purpose
Index the `--session-id` validation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/sessionIdValidation.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `validateSessionIdOption(sessionId, options, sdkUrl)` at line 922 before file resource download setup.
- `restored-src/src/startup/sessionIdValidation.ts` imports `chalk`, `sessionIdExists`, and `validateUuid`.
- `restored-src/src/startup/sessionIdValidation.ts` owns the conflict check for `--session-id` with `--continue` or `--resume` unless `--fork-session` is also set.
- `restored-src/src/startup/sessionIdValidation.ts` keeps the SDK URL bypass before UUID validation and local session reuse checks.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 5 | `validateSessionIdOption` | Validates root action `--session-id` option compatibility, UUID format, and local reuse before later startup work runs. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 10 | empty `sessionId` return | Leaves startup unchanged when the user did not provide `--session-id`. |
| 14 | continue/resume conflict check | Exits with the existing error unless `--fork-session` is also present. |
| 22 | SDK URL bypass | Skips UUID and local-existence validation for bridge/remote server-assigned tagged IDs. |
| 24 | UUID validation | Rejects non-UUID local session IDs with the existing error text. |
| 31 | local reuse check | Rejects session IDs already present in local session storage. |

## Refactor Notes
- Keep this helper synchronous because it runs before file resource download setup and before later async root action initialization.
- `restored-src/src/main.tsx` still uses `validateUuid` later for setup and resume handling; do not remove that import unless those later call sites are also extracted or rewritten.
- The next root action split can start after `validateSessionIdOption(...)`, but file resource download setup has separate dependencies on session ingress auth and downloaded file resources.

## Open Questions
- Whether later setup should reuse a validated UUID value instead of calling `validateUuid(sessionId)` again remains unconfirmed.

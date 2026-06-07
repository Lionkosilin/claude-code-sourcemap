# Replay User Messages Index

## Purpose
Index the effective replay-user-message helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/replayUserMessages.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareEffectiveReplayUserMessages(...)` at line 189.
- `restored-src/src/main.tsx` calls `prepareEffectiveReplayUserMessages(...)` at line 1032 after setup/bootstrap preparation and before non-interactive prefetch helper.
- `restored-src/src/startup/replayUserMessages.ts` imports `feature` from `bun:bundle`.
- `restored-src/src/main.tsx` passes the returned `effectiveReplayUserMessages` to headless execution options later in the root action.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 3 | `prepareEffectiveReplayUserMessages` | Computes whether user-message replay should be enabled for stream-json output from explicit replay flag or explicit UDS inbox socket path. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 19 | explicit replay flag | Initializes replay state from `options.replayUserMessages`. |
| 20 | UDS inbox gate | Reads socket-path-driven replay behavior only when `feature('UDS_INBOX')` is enabled. |
| 21 | stream-json guard | Limits implicit socket-path replay to stream-json output. |
| 22 | explicit socket path | Enables replay when `messagingSocketPath` is explicitly present. |
| 25 | return value | Returns the effective replay flag for later headless execution options. |

## Refactor Notes
- Keep this helper after setup/bootstrap preparation because the previous inline block lived there and before non-interactive prefetch helper.
- Keep headless execution option assembly outside this helper; this helper only prepares a boolean.

## Open Questions
- Whether later headless execution option assembly should become a separate bounded helper remains unconfirmed.

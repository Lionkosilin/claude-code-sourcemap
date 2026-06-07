# Main Fresh Session Messages Index

## Purpose
Index fresh interactive session initial-message preparation extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/freshSessionMessages.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareFreshSessionInitialMessages(...)` at line 190.
- `restored-src/src/main.tsx` creates `pendingHookMessages` at line 2395 and calls `prepareFreshSessionInitialMessages(...)` at line 2404.
- `restored-src/src/main.tsx` still launches the fresh interactive REPL at line 2411.
- `restored-src/src/startup/freshSessionMessages.ts` imports `buildDeepLinkBanner(...)` at line 4.
- `restored-src/src/startup/freshSessionMessages.ts` derives its local message type from `ReturnType<typeof createSystemMessage>` at line 7.
- `restored-src/src/startup/freshSessionLaunch.ts:63` now calls `prepareFreshSessionInitialMessages(...)` as part of the later fresh-session launch split.

## Key Files
- `restored-src/src/startup/freshSessionMessages.ts`: owns deep-link warning construction and hook-message/default initial-message assembly.
- `restored-src/src/startup/freshSessionLaunch.ts`: now owns unresolved hook promise handling and fresh REPL launch.
- `restored-src/src/utils/deepLink/banner.ts`: builds the deep-link provenance warning text.
- `restored-src/src/utils/messages.ts`: creates system informational messages.

## Main Interfaces
| Line | Interface | Purpose |
| --- | --- | --- |
| 7 | `InitialMessage` | Local message type derived from `createSystemMessage(...)`. |
| 9 | `prepareFreshSessionInitialMessages` | Returns fresh-session initial messages or `undefined`. |
| 29 | `feature('LODESTONE')` | Preserves deep-link/pre-fill warning feature gate. |
| 31 | `logEvent('tengu_deep_link_opened', ...)` | Preserves deep-link telemetry. |
| 35 | `createSystemMessage(...)` | Creates the deep-link provenance warning. |
| 55 | return expression | Preserves banner-first, hook-only, or undefined initial-message behavior. |

## Runtime Flow
`prepareFreshSessionInitialMessages(...)` prepares only `initialMessages`: deep-link warning plus hook messages when needed, hook messages alone when present, or `undefined` when neither exists. The later `freshSessionLaunch.ts` split owns `pendingHookMessages` and fresh REPL launch.

## Dependencies
- Upstream: `restored-src/src/main.tsx` final default root action branch.
- Downstream: `buildDeepLinkBanner(...)`, `createSystemMessage(...)`, `getCwd()`, and analytics `logEvent(...)`.

## Risks
- Keep `pendingHookMessages` out of this message helper; it is now handled by `freshSessionLaunch.ts`.
- Avoid explicit `types/message.js` imports because that recovered import target is missing from `restored-src/src/types`.
- Deep-link telemetry must remain inside the `LODESTONE` gate.

## Refactor Notes
This helper remains independent of fresh REPL launch. The full fresh-session launch call is now indexed in `docs/04-file-index/main-fresh-session-launch-index.md`.

## Open Questions
- Whether SSH launch can be split safely depends on the missing SSH dynamic import source/signature gap.

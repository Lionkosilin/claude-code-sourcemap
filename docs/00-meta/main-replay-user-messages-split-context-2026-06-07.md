# Main Replay User Messages Split Context - 2026-06-07

## Purpose
Record the context for extracting effective replay-user-message setup from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `prepareSetupBootstrap(...)` in `restored-src/src/main.tsx`.
- The block ends before non-interactive environment and git-context prefetch work.
- The block initializes `effectiveReplayUserMessages` from `options.replayUserMessages`.
- The block checks `feature('UDS_INBOX')` before reading `messagingSocketPath` from root action options.
- When `outputFormat === 'stream-json'` and `messagingSocketPath` is explicitly present, the block enables replay even if `options.replayUserMessages` is false.
- The resulting `effectiveReplayUserMessages` is passed later to headless execution options in `restored-src/src/main.tsx`.

## Constraints
- Preserve the `UDS_INBOX` feature gate before reading `messagingSocketPath`.
- Preserve the explicit `--replay-user-messages` override.
- Preserve the stream-json-only implicit socket behavior.
- Keep non-interactive prefetch helper outside this helper.
- Do not modify `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only effective replay-user-message boolean preparation into a focused startup helper.

## Risks
- Enabling replay for all auto-created sockets would reshape stream-json output for SDK consumers.
- Reading `messagingSocketPath` outside the feature gate could expose an option that only exists under `UDS_INBOX`.
- Moving later headless execution wiring into this helper would broaden the split beyond a boolean preparation step.

## Open Questions
- Whether later headless execution option assembly should become a separate helper remains unconfirmed.

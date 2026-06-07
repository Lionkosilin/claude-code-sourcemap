# Main Non-Interactive Prefetch Split Context - 2026-06-07

## Purpose
Record the context for extracting non-interactive environment and context prefetch work from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `prepareEffectiveReplayUserMessages(...)` in `restored-src/src/main.tsx`.
- The block ends before `options.name` session-title caching.
- The block is gated by `getIsNonInteractiveSession()`.
- The block calls `applyConfigEnvironmentVariables()` from `restored-src/src/utils/managedEnv.ts`.
- The block starts `getSystemContext()` and `getUserContext()` from `restored-src/src/context.ts` without awaiting either call.
- The block starts `ensureModelStringsInitialized()` from `restored-src/src/utils/model/modelStrings.ts` without awaiting it.
- The comments explain that this work overlaps with command/agent loading and later print-mode context joins.

## Constraints
- Preserve ordering after setup/bootstrap and replay-user-message setup.
- Preserve the non-interactive-only gate.
- Preserve the early environment application before system-context git work.
- Preserve fire-and-forget calls with `void`; do not await these prefetches.
- Do not move later command/agent loading or headless execution option assembly into this helper.
- Do not modify `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only non-interactive env/context/model prefetch work into a focused startup helper.

## Risks
- Awaiting any of the prefetches would change startup latency and overlap assumptions.
- Running the block in interactive mode could start git/environment-sensitive work before the trust gate.
- Moving the helper before setup/bootstrap could use the wrong cwd when worktree setup changes directories.

## Open Questions
- Whether command/agent promise joining should become a separate helper remains unconfirmed.

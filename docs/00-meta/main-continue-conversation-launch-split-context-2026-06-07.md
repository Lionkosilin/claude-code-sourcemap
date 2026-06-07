# Main Continue Conversation Launch Split Context - 2026-06-07

## Purpose
Extract the `options.continue` launch branch from `restored-src/src/main.tsx` into a focused startup helper while preserving the current `main.tsx` facade behavior.

## Source Facts
- `restored-src/src/main.tsx:667` contains the remaining default root Commander action handler.
- `restored-src/src/main.tsx:1678` creates the shared `resumeContext` object for resumed conversation processing.
- `restored-src/src/main.tsx:1687` keeps the `options.continue` branch gate.
- `restored-src/src/main.tsx:1688` calls `launchContinueConversation(...)`.
- `restored-src/src/main.tsx:1702` stores the returned `mainThreadAgentDefinition`.
- `restored-src/src/startup/continueConversationLaunch.ts:50` dynamically imports `../commands/clear/caches.js`.
- `restored-src/src/startup/continueConversationLaunch.ts:53` calls `loadConversationForResume(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:64` calls `processResumedConversation(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:87` launches the REPL with restored conversation state.
- `docs/04-file-index/main-commander-index.md` currently reports one action handler and no command/option registrations in `restored-src/src/main.tsx`.

## Constraints
- Preserve `main()` and `startDeferredPrefetches()` exports.
- Keep `main.tsx` as the branch orchestration facade.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.
- Keep dynamic cache import behavior.
- Preserve `tengu_continue` success/failure telemetry and `process.exit(1)` failure behavior.

## Primary Goal
The implementation of the continue-most-recent-conversation branch now lives in `restored-src/src/startup/continueConversationLaunch.ts`; remaining work for this split is generated-index refresh and verification evidence.

## Non-Goals
- Do not split the SSH launch branch.
- Do not change resume source loading or final resume dispatch helpers.
- Do not add new runtime behavior or broad cleanup.

## Open Questions
- Whether a runtime smoke test exists for `claude --continue` is still unconfirmed.

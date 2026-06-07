# Main Continue Conversation Launch Index

## Purpose
This file records the compatible extraction of the continue-most-recent-conversation launch path from `restored-src/src/main.tsx` into `restored-src/src/startup/continueConversationLaunch.ts`.

## Source Facts
- `restored-src/src/main.tsx:181` imports `launchContinueConversation` from `./startup/continueConversationLaunch.js`.
- `restored-src/src/main.tsx:1678` creates the shared resume context.
- `restored-src/src/main.tsx:1687` keeps the `options.continue` branch gate.
- `restored-src/src/main.tsx:1688` calls `launchContinueConversation(...)`.
- `restored-src/src/main.tsx:1692` through `restored-src/src/main.tsx:1700` pass session config, resume context, activation helpers, renderer, and exit helper dependencies.
- `restored-src/src/main.tsx:1702` stores the returned `mainThreadAgentDefinition`.
- `restored-src/src/startup/continueConversationLaunch.ts:1` imports `logEvent(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:3` imports `launchRepl(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:4` imports `loadConversationForResume(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:5` imports `logError(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:6` imports `processResumedConversation(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:16` exports `launchContinueConversation(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:47` captures `resumeStart`.
- `restored-src/src/startup/continueConversationLaunch.ts:50` dynamically imports `../commands/clear/caches.js`.
- `restored-src/src/startup/continueConversationLaunch.ts:53` calls `loadConversationForResume(undefined, undefined)`.
- `restored-src/src/startup/continueConversationLaunch.ts:58` logs failed `tengu_continue` when no conversation is found.
- `restored-src/src/startup/continueConversationLaunch.ts:61` calls `exitWithError(...)` for the no-conversation case.
- `restored-src/src/startup/continueConversationLaunch.ts:64` calls `processResumedConversation(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:74` through `restored-src/src/startup/continueConversationLaunch.ts:77` update the local main-thread agent definition from restored agent data.
- `restored-src/src/startup/continueConversationLaunch.ts:79` and `restored-src/src/startup/continueConversationLaunch.ts:80` call activation helpers.
- `restored-src/src/startup/continueConversationLaunch.ts:81` logs successful `tengu_continue`.
- `restored-src/src/startup/continueConversationLaunch.ts:87` launches the REPL with restored messages, file snapshots, content replacements, agent name, and agent color.
- `restored-src/src/startup/continueConversationLaunch.ts:107` returns the resolved `mainThreadAgentDefinition`.
- `restored-src/src/startup/continueConversationLaunch.ts:111` through `restored-src/src/startup/continueConversationLaunch.ts:117` preserve failure telemetry, error logging, and `process.exit(1)`.

## Key Files
- `restored-src/src/main.tsx`: retains the continue branch gate and passes runtime dependencies into the helper.
- `restored-src/src/startup/continueConversationLaunch.ts`: owns cache clearing, recent conversation loading, resumed conversation processing, activation, telemetry, and REPL launch.
- `restored-src/src/utils/conversationRecovery.ts`: provides `loadConversationForResume(...)`.
- `restored-src/src/utils/sessionRestore.ts`: provides `processResumedConversation(...)` and `ProcessedResume`.
- `restored-src/src/replLauncher.tsx`: provides `launchRepl(...)`.

## Main Interfaces
- `launchContinueConversation(...)` is exported from `restored-src/src/startup/continueConversationLaunch.ts`.
- The helper accepts a `resumeContext` typed from `processResumedConversation(...)`.
- The helper accepts `sessionConfig` and rendering dependencies typed from `launchRepl(...)`.
- The helper returns `{ mainThreadAgentDefinition }` so the `main.tsx` facade can preserve branch-local restored agent state.

## Runtime Flow
1. `main.tsx` checks `options.continue`.
2. `main.tsx` calls `launchContinueConversation(...)`.
3. The helper records a resume start timestamp.
4. The helper dynamically imports and runs `clearSessionCaches()`.
5. The helper loads the most recent conversation with `loadConversationForResume(undefined, undefined)`.
6. If no conversation exists, the helper logs failed `tengu_continue` and exits through `exitWithError(...)`.
7. The helper processes the resumed conversation with attribution and transcript path.
8. The helper activates proactive and brief modes using the original Commander options object.
9. The helper logs successful `tengu_continue`.
10. The helper launches the REPL with restored state and returns the resolved main-thread agent definition.
11. On thrown errors before successful resume, the helper logs failed `tengu_continue`, records the error, and exits with code 1.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream cache dynamic import: `restored-src/src/commands/clear/caches.ts`.
- Downstream conversation loader: `restored-src/src/utils/conversationRecovery.ts`.
- Downstream resume processor: `restored-src/src/utils/sessionRestore.ts`.
- Downstream REPL launcher: `restored-src/src/replLauncher.tsx`.
- Downstream telemetry: `restored-src/src/services/analytics/index.ts`.

## Risks
- `resumeSucceeded` suppresses duplicate failure telemetry after successful launch prep; preserve that guard.
- The helper must keep `sessionConfig` spread before restored resume fields so restored data wins where intended.
- The dynamic cache import avoids adding a static startup import; preserve it unless separately verified.
- `process.exit(1)` in the catch path is existing behavior.

## Refactor Notes
- Keep this helper scoped to the `--continue` path.
- Later splits can target the fresh-session fallback branch or SSH launch after the missing SSH dynamic import source/signature gap is resolved.

## Open Questions
- No local smoke test for `claude --continue` has been identified.

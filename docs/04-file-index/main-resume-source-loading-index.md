# Main Resume Source Loading Index

## Purpose
This file records the compatible extraction of ordinary resume source loading from `restored-src/src/main.tsx` into `restored-src/src/startup/resumeSourceLoading.ts`.

## Source Facts
- `restored-src/src/main.tsx:182` imports `loadOrdinaryResumeSources` from `./startup/resumeSourceLoading.js`.
- `restored-src/src/main.tsx:1979` enters the resume branch for `options.resume || options.fromPr || teleport || remote !== null`.
- `restored-src/src/main.tsx:2026` calls `loadOrdinaryResumeSources(...)`.
- `restored-src/src/main.tsx:2036` receives `processedResume` from the helper.
- `restored-src/src/main.tsx:2037` receives the possibly restored `mainThreadAgentDefinition` from the helper.
- `restored-src/src/main.tsx:2040` now dispatches resume file download waiting to `waitForResumeFileDownloads(...)`.
- `restored-src/src/main.tsx:2046` now dispatches final resume launch/chooser assembly to `launchFinalResumeDispatch(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:21` exports `loadOrdinaryResumeSources(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:46` preserves the ant-only ccshare/file branch guard.
- `restored-src/src/startup/resumeSourceLoading.ts:49` dynamically imports `../utils/ccshareResume.js`.
- `restored-src/src/startup/resumeSourceLoading.ts:57` loads ccshare conversation data with `loadConversationForResume(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:59` processes ccshare resume data with `processResumedConversation(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:98` resolves non-ccshare resume strings as paths.
- `restored-src/src/startup/resumeSourceLoading.ts:106` probes transcript files with `loadTranscriptFromFile(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:108` preserves `ENOENT` fallthrough to session-id handling.
- `restored-src/src/startup/resumeSourceLoading.ts:112` loads transcript-file conversation data with `loadConversationForResume(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:117` processes transcript-file resume data.
- `restored-src/src/startup/resumeSourceLoading.ts:161` starts direct session-id resume loading.
- `restored-src/src/startup/resumeSourceLoading.ts:168` loads `matchedLog ?? sessionId`.
- `restored-src/src/startup/resumeSourceLoading.ts:178` exits when no conversation is found for the explicit session id.
- `restored-src/src/startup/resumeSourceLoading.ts:184` processes direct session-id resume data.
- `restored-src/src/startup/resumeSourceLoading.ts:213` returns `processedResume` and `mainThreadAgentDefinition`.

## Key Files
- `restored-src/src/main.tsx`: retains resume branch orchestration, remote/teleport handling, resume file download wait dispatch, and final resume dispatch helper call.
- `restored-src/src/startup/resumeSourceLoading.ts`: owns ccshare, transcript-file, and direct session-id resume source loading.
- `restored-src/src/startup/resumeInputPreparation.ts`: prepares `maybeSessionId`, `matchedLog`, `searchTerm`, and `filterByPr` before this helper runs.
- `restored-src/src/utils/conversationRecovery.ts`: provides `loadConversationForResume(...)`.
- `restored-src/src/utils/sessionStorage.ts`: provides `loadTranscriptFromFile(...)`.
- `restored-src/src/utils/sessionRestore.ts`: provides `ProcessedResume` and `processResumedConversation(...)`.

## Main Interfaces
- `loadOrdinaryResumeSources(...)` is exported from `restored-src/src/startup/resumeSourceLoading.ts`.
- The helper accepts `{ root, resume, maybeSessionId, matchedLog, forkSession, resumeContext, mainThreadAgentDefinition, exitWithError }`.
- The helper returns `{ processedResume, mainThreadAgentDefinition }`.

## Runtime Flow
1. `main.tsx` prepares resume inputs.
2. `main.tsx` handles remote and teleport resume paths first.
3. `main.tsx` calls `loadOrdinaryResumeSources(...)`.
4. The helper tries ccshare or transcript-file loading for non-session-id resume strings in the ant-only branch.
5. The helper falls through to direct session-id loading when `maybeSessionId` exists.
6. `main.tsx` dispatches file download waiting and then calls `launchFinalResumeDispatch(...)`.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream conversation loading: `restored-src/src/utils/conversationRecovery.ts`.
- Downstream transcript-file loading: `restored-src/src/utils/sessionStorage.ts`.
- Downstream resume processing: `restored-src/src/utils/sessionRestore.ts`.
- Downstream fatal UI exit: `restored-src/src/interactiveHelpers.tsx`.

## Risks
- `ENOENT` transcript-file failures must continue falling through to direct session-id handling.
- `matchedLog ?? sessionId` must be preserved for cross-worktree resume by custom title.
- `mainThreadAgentDefinition` must be returned after restored-agent replacement, otherwise resumed sessions can lose agent context.

## Refactor Notes
- This helper should remain focused on loading and processing resume sources.
- Final resume launch/chooser assembly now has a dedicated index in `docs/04-file-index/main-final-resume-dispatch-index.md`.

## Open Questions
- Whether the restored package's `"external" === 'ant'` branch is reachable in any target build remains unproven; it is intentionally preserved.

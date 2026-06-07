# Main Resume Source Loading Split Context - 2026-06-07

## Purpose
Record context for the completed extraction of ordinary resume source loading from `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx:182` imports `loadOrdinaryResumeSources` from `./startup/resumeSourceLoading.js`.
- `restored-src/src/main.tsx:2026` calls `loadOrdinaryResumeSources(...)`.
- `restored-src/src/main.tsx:2036` assigns the helper's `processedResume`.
- `restored-src/src/main.tsx:2037` assigns the helper's `mainThreadAgentDefinition`.
- `restored-src/src/startup/resumeSourceLoading.ts:21` exports `loadOrdinaryResumeSources(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:46` preserves the ant-only resume source loading guard.
- `restored-src/src/startup/resumeSourceLoading.ts:49` dynamically imports `parseCcshareId` and `loadCcshare` from `../utils/ccshareResume.js`.
- `restored-src/src/startup/resumeSourceLoading.ts:57` calls `loadConversationForResume(logOption, undefined)` for ccshare logs.
- `restored-src/src/startup/resumeSourceLoading.ts:59` calls `processResumedConversation(...)` for ccshare resume results.
- `restored-src/src/startup/resumeSourceLoading.ts:98` resolves non-ccshare resume strings as file paths.
- `restored-src/src/startup/resumeSourceLoading.ts:106` calls `loadTranscriptFromFile(resolvedPath)`.
- `restored-src/src/startup/resumeSourceLoading.ts:108` lets `ENOENT` fall through to session-id handling.
- `restored-src/src/startup/resumeSourceLoading.ts:161` enters direct session-id resume loading when `maybeSessionId` is set.
- `restored-src/src/startup/resumeSourceLoading.ts:168` calls `loadConversationForResume(matchedLog ?? sessionId, undefined)`.
- `restored-src/src/startup/resumeSourceLoading.ts:184` calls `processResumedConversation(...)` for direct session-id results.
- `restored-src/src/utils/conversationRecovery.ts:456` exports `loadConversationForResume(...)`.
- `restored-src/src/utils/sessionStorage.ts:2294` exports `loadTranscriptFromFile(...)`.
- `restored-src/src/utils/sessionRestore.ts:276` exports `ProcessedResume`.
- `restored-src/src/utils/sessionRestore.ts:409` exports `processResumedConversation(...)`.
- `restored-src/src/interactiveHelpers.tsx:52` exports `exitWithError(...)`.

## Constraints
- Preserve telemetry event names and entrypoint metadata: `ccshare`, `file`, and `cli_flag`.
- Preserve `ENOENT` fallthrough from transcript-file probing into session-id resume handling.
- Preserve `matchedLog ?? sessionId` so custom-title cross-worktree resume continues to use the full log option.
- Preserve `mainThreadAgentDefinition` replacement when `processedResume.restoredAgentDef` is present.
- Do not move remote/teleport handling, file download waiting, or `launchResumeDataOrChooser(...)` in this split.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.

## Primary Goal
Ccshare, transcript-file, and direct session-id resume loading now live in `restored-src/src/startup/resumeSourceLoading.ts` while `restored-src/src/main.tsx` remains the compatibility facade.

## Risks
- `exitWithError(...)` returns `never`; the helper must preserve early-exit semantics for missing or failed session-id resume.
- The ant-only compile-time comparison is currently literal source and should stay behaviorally equivalent.
- The helper will depend on resume processing context from `main.tsx`; type it from `processResumedConversation(...)` rather than inventing a duplicate interface.

## Open Questions
- Whether the `"external" === 'ant'` branch is intentionally dead in this restored package build is not proven locally; preserve the source shape rather than simplifying it.

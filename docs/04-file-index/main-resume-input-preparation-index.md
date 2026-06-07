# Main Resume Input Preparation Index

## Purpose
This file records the compatible extraction of ordinary resume input normalization from `restored-src/src/main.tsx` into `restored-src/src/startup/resumeInputPreparation.ts`.

## Source Facts
- `restored-src/src/main.tsx:180` imports `prepareResumeInputs` from `./startup/resumeInputPreparation.js`.
- `restored-src/src/main.tsx:1979` enters the resume branch for `options.resume || options.fromPr || teleport || remote !== null`.
- `restored-src/src/main.tsx:1984` destructures `maybeSessionId`, `searchTerm`, `matchedLog`, and `filterByPr`.
- `restored-src/src/main.tsx:1989` calls `prepareResumeInputs(...)`.
- `restored-src/src/main.tsx:2026` now dispatches ccshare/file/session-id loading to `loadOrdinaryResumeSources(...)`.
- `restored-src/src/main.tsx:2055` passes `searchTerm` into `launchFinalResumeDispatch(...)`.
- `restored-src/src/main.tsx:2057` passes `filterByPr` into `launchFinalResumeDispatch(...)`.
- `restored-src/src/startup/resumeInputPreparation.ts:8` exports `prepareResumeInputs(...)`.
- `restored-src/src/startup/resumeInputPreparation.ts:21` dynamically imports `../commands/clear/caches.js` and calls `clearSessionCaches()`.
- `restored-src/src/startup/resumeInputPreparation.ts:24` derives `maybeSessionId` with `validateUuid(resume)`.
- `restored-src/src/startup/resumeInputPreparation.ts:31` starts `--from-pr` normalization.
- `restored-src/src/startup/resumeInputPreparation.ts:43` handles non-UUID string resume values.
- `restored-src/src/startup/resumeInputPreparation.ts:46` searches exact custom titles with `searchSessionsByCustomTitle(...)`.
- `restored-src/src/startup/resumeInputPreparation.ts:52` converts an exact custom-title match with `getSessionIdFromLog(...)`.
- `restored-src/src/startup/resumeInputPreparation.ts:60` returns the prepared resume fields.

## Key Files
- `restored-src/src/main.tsx`: retains resume branch orchestration and final resume launch/chooser helper dispatch.
- `restored-src/src/startup/resumeInputPreparation.ts`: owns cache clearing, `--from-pr` normalization, UUID validation, exact custom-title lookup, and search-term fallback.
- `restored-src/src/utils/sessionStorage.ts`: provides `getSessionIdFromLog(...)` and `searchSessionsByCustomTitle(...)`.
- `restored-src/src/utils/uuid.ts`: provides `validateUuid(...)`.
- `restored-src/src/types/logs.ts`: provides `LogOption`.

## Main Interfaces
- `prepareResumeInputs(...)` is exported from `restored-src/src/startup/resumeInputPreparation.ts`.
- The helper accepts `{ resume, fromPr }` and returns `{ maybeSessionId, searchTerm, matchedLog, filterByPr }`.
- `main.tsx` passes `matchedLog` to `loadOrdinaryResumeSources(...)` for cross-worktree session-id resume and still passes `searchTerm`/`filterByPr` through `launchFinalResumeDispatch(...)` for the interactive chooser.

## Runtime Flow
1. `main.tsx` enters the resume branch.
2. `main.tsx` initializes `messages` and `processedResume`.
3. `main.tsx` calls `prepareResumeInputs(...)`.
4. The helper clears stale session caches, normalizes `--from-pr`, validates a direct UUID, and tries exact custom-title lookup when resume is a non-UUID string.
5. `main.tsx` continues into remote/teleport handling, ordinary resume source loading, file download waiting, and final resume chooser dispatch.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream cache clearing: runtime `../commands/clear/caches.js`.
- Downstream session lookup: `restored-src/src/utils/sessionStorage.ts`.
- Downstream ID validation: `restored-src/src/utils/uuid.ts`.

## Risks
- Cache clearing remains a side effect; moving or delaying it can stale file/skill discovery.
- `matchedLog` must remain a full `LogOption` because later session-id resume uses `matchedLog ?? sessionId`.
- `searchTerm` fallback controls the interactive resume chooser query when no exact title match is available.

## Refactor Notes
- Ordinary resume source loading now has its own focused index in `docs/04-file-index/main-resume-source-loading-index.md`.
- Keep this helper focused on input preparation and avoid mixing it with final resume launch/chooser dispatch.

## Open Questions
- Whether `fromPr` can be a number before this helper is not proven by local source inspection; the return type remains compatible with the existing chooser API.

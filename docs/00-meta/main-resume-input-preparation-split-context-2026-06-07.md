# Main Resume Input Preparation Split Context - 2026-06-07

## Purpose
Record context for the completed extraction of the first ordinary resume preparation block from `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx:180` imports `prepareResumeInputs` from `./startup/resumeInputPreparation.js`.
- `restored-src/src/main.tsx:1979` enters the resume branch for `options.resume || options.fromPr || teleport || remote !== null`.
- `restored-src/src/main.tsx:1984` destructures `maybeSessionId`, `searchTerm`, `matchedLog`, and `filterByPr`.
- `restored-src/src/main.tsx:1989` calls `prepareResumeInputs(...)`.
- `restored-src/src/main.tsx:2026` now dispatches ordinary resume source loading to `loadOrdinaryResumeSources(...)`.
- `restored-src/src/main.tsx:2055` and `restored-src/src/main.tsx:2057` pass `searchTerm` and `filterByPr` to `launchFinalResumeDispatch(...)`.
- `restored-src/src/startup/resumeInputPreparation.ts:8` exports `prepareResumeInputs(...)`.
- `restored-src/src/startup/resumeInputPreparation.ts:21` clears stale session caches by dynamically importing `../commands/clear/caches.js`.
- `restored-src/src/startup/resumeInputPreparation.ts:24` derives `maybeSessionId` with `validateUuid(resume)`.
- `restored-src/src/startup/resumeInputPreparation.ts:31` converts `fromPr` into `filterByPr`.
- `restored-src/src/startup/resumeInputPreparation.ts:46` searches exact custom session titles with `searchSessionsByCustomTitle(...)`.
- `restored-src/src/startup/resumeInputPreparation.ts:52` uses `getSessionIdFromLog(...)` when exactly one custom-title match is found.

## Constraints
- Preserve cache clearing before resume file/skill discovery.
- Preserve the return shape needed later by `main.tsx`: `maybeSessionId`, `searchTerm`, `matchedLog`, and `filterByPr`.
- Later splits moved ccshare/transcript-file/session-id source loading, file download waiting, and final resume dispatch; this context preserves the original input-preparation split boundary.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.

## Primary Goal
Resume input normalization and custom-title lookup now live in `restored-src/src/startup/resumeInputPreparation.ts` while `restored-src/src/main.tsx` remains the compatibility facade.

## Risks
- `matchedLog` is used later for cross-worktree resume by custom title, so the helper must return the full `LogOption`, not only a session id.
- `searchTerm` is only set when no exact custom-title match exists or there are multiple matches; changing this would alter the interactive resume chooser.
- Cache clearing is a side effect and must stay before session discovery.

## Open Questions
- Whether `filterByPr` can ever be numeric before this block is not proven locally; current source only assigns `true` or a string from `options.fromPr`.

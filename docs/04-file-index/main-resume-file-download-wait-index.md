# Main Resume File Download Wait Index

## Purpose
This file records the compatible extraction of resume-branch file download waiting from `restored-src/src/main.tsx` into `restored-src/src/startup/resumeFileDownloads.ts`.

## Source Facts
- `restored-src/src/main.tsx:181` imports `waitForResumeFileDownloads` from `./startup/resumeFileDownloads.js`.
- `restored-src/src/main.tsx:755` declares `fileDownloadPromise`.
- `restored-src/src/main.tsx:920` starts file resource downloads with `startFileResourceDownloads(options)`.
- `restored-src/src/main.tsx:2040` calls `waitForResumeFileDownloads(...)`.
- `restored-src/src/main.tsx:2046` now dispatches final resume launch/chooser assembly to `launchFinalResumeDispatch(...)`.
- `restored-src/src/startup/resumeFileDownloads.ts:9` exports `waitForResumeFileDownloads(...)`.
- `restored-src/src/startup/resumeFileDownloads.ts:19` returns immediately when no file download promise exists.
- `restored-src/src/startup/resumeFileDownloads.ts:22` awaits `fileDownloadPromise`.
- `restored-src/src/startup/resumeFileDownloads.ts:23` counts failed download results.
- `restored-src/src/startup/resumeFileDownloads.ts:25` writes the partial-failure warning to stderr.
- `restored-src/src/startup/resumeFileDownloads.ts:32` exits through `exitWithError(...)` when the download promise rejects.

## Key Files
- `restored-src/src/main.tsx`: retains file download startup and dispatches final resume launch/chooser assembly to a startup helper.
- `restored-src/src/startup/resumeFileDownloads.ts`: owns resume-branch waiting, partial-failure warning, and rejected-promise fatal exit for file downloads.
- `restored-src/src/startup/fileResourceDownloads.ts`: provides `FileDownloadPromise` and starts the download promise earlier in startup.
- `restored-src/src/interactiveHelpers.tsx`: provides `exitWithError(...)`.
- `restored-src/src/utils/array.ts`: provides `count(...)`.
- `restored-src/src/utils/errors.ts`: provides `errorMessage(...)`.

## Main Interfaces
- `waitForResumeFileDownloads(...)` is exported from `restored-src/src/startup/resumeFileDownloads.ts`.
- The helper accepts `{ root, fileDownloadPromise, exitWithError }`.
- The helper returns `Promise<void>` and uses `exitWithError(...)` for fatal rejected-promise handling.

## Runtime Flow
1. `main.tsx` starts file resource downloads earlier with `startFileResourceDownloads(options)`.
2. The resume branch loads resume sources.
3. `main.tsx` calls `waitForResumeFileDownloads(...)` before rendering the resumed REPL or chooser.
4. The helper returns immediately when no file downloads are pending.
5. The helper awaits pending downloads, warns on partial failures, and exits on rejected-promise failures.
6. `main.tsx` continues into `launchFinalResumeDispatch(...)`.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Upstream producer: `restored-src/src/startup/fileResourceDownloads.ts`.
- Downstream fatal UI exit: `restored-src/src/interactiveHelpers.tsx`.
- Downstream utilities: `restored-src/src/utils/array.ts` and `restored-src/src/utils/errors.ts`.

## Risks
- Moving the wait earlier or later can render the REPL before files are available.
- Partial failures must remain non-fatal.
- Promise rejection must still use `exitWithError(...)`, not raw stderr, because Ink may patch console output.

## Refactor Notes
- This helper should remain focused on download waiting and not start downloads itself.
- The final resume dispatch wrapper now has a dedicated index in `docs/04-file-index/main-final-resume-dispatch-index.md`.

## Open Questions
- Whether file download waiting is needed outside the resume branch remains unverified.

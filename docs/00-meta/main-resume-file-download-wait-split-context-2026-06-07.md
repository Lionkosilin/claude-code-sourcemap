# Main Resume File Download Wait Split Context - 2026-06-07

## Purpose
Record context for the completed extraction of the resume-branch file download wait block from `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx:147` imports `startFileResourceDownloads` and `FileDownloadPromise` from `./startup/fileResourceDownloads.js`.
- `restored-src/src/main.tsx:182` imports `waitForResumeFileDownloads` from `./startup/resumeFileDownloads.js`.
- `restored-src/src/main.tsx:755` declares `fileDownloadPromise`.
- `restored-src/src/main.tsx:920` starts file resource downloads with `startFileResourceDownloads(options)`.
- `restored-src/src/main.tsx:2040` calls `waitForResumeFileDownloads(...)`.
- `restored-src/src/startup/resumeFileDownloads.ts:9` exports `waitForResumeFileDownloads(...)`.
- `restored-src/src/startup/resumeFileDownloads.ts:19` returns immediately when no file download promise exists.
- `restored-src/src/startup/resumeFileDownloads.ts:22` awaits `fileDownloadPromise`.
- `restored-src/src/startup/resumeFileDownloads.ts:23` counts failed download results.
- `restored-src/src/startup/resumeFileDownloads.ts:25` writes a yellow warning to stderr for partial failures.
- `restored-src/src/startup/resumeFileDownloads.ts:32` exits with `Error downloading files: ...` when the download promise rejects.
- `restored-src/src/startup/fileResourceDownloads.ts:7` exports `FileDownloadPromise`.
- `restored-src/src/startup/fileResourceDownloads.ts:9` exports `startFileResourceDownloads(...)`.
- `restored-src/src/interactiveHelpers.tsx:52` exports `exitWithError(...)`.
- `restored-src/src/utils/array.ts:5` exports `count(...)`.
- `restored-src/src/utils/errors.ts:119` exports `errorMessage(...)`.

## Constraints
- Preserve the ordering: downloads start earlier, but the resume branch awaits them before `launchResumeDataOrChooser(...)`.
- Preserve partial-failure behavior: warn to stderr and continue.
- Preserve rejected-promise behavior: render fatal error through `exitWithError(...)`.
- Do not move file download startup in this split.
- Do not move final resume launch/chooser dispatch in this split.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.

## Primary Goal
The resume-branch file download wait block now lives in `restored-src/src/startup/resumeFileDownloads.ts` while `restored-src/src/main.tsx` remains the compatibility facade.

## Risks
- The helper must use the same `FileDownloadPromise` result shape produced by `startFileResourceDownloads(...)`.
- The `exitWithError(...)` helper returns `never`; error control flow must remain visible to `main.tsx`.
- `main.tsx` still uses `chalk` and `errorMessage(...)` elsewhere, so import cleanup must be based on actual post-split references.

## Open Questions
- Whether file download waiting is needed outside the resume branch is not proven locally; this split only preserves the current resume-branch behavior.

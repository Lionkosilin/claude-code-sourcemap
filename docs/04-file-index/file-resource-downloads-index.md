# File Resource Downloads Index

## Purpose
Index the file resource download setup helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/fileResourceDownloads.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `startFileResourceDownloads(options)` at line 922 after session-id validation and before `getIsNonInteractiveSession()`.
- `restored-src/src/startup/fileResourceDownloads.ts` imports `chalk`, `getOauthConfig`, `downloadSessionFiles`, `FilesApiConfig`, `parseFileSpecs`, `getSessionId`, and `getSessionIngressAuthToken`.
- `restored-src/src/main.tsx` still owns the later await/error path before REPL rendering.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 7 | `FileDownloadPromise` | Type alias for the optional file download promise stored by the root action body. |
| 9 | `startFileResourceDownloads` | Starts session file downloads from `options.file` without blocking startup, or returns `undefined` when no download is needed. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 12 | read `options.file` | Uses the same root option field as the original inline block. |
| 13 | empty file specs return | Leaves startup unchanged when `--file` is absent or empty. |
| 16 | session ingress token lookup | Reads `CLAUDE_CODE_SESSION_ACCESS_TOKEN` through `getSessionIngressAuthToken()`. |
| 17 | missing token check | Exits with the existing error when file downloads are requested without a session token. |
| 23 | session ID resolution | Prefers `CLAUDE_CODE_REMOTE_SESSION_ID`, then falls back to `getSessionId()`. |
| 24 | parse file specs | Converts CLI specs into file API inputs with `parseFileSpecs`. |
| 25 | empty parsed files return | Avoids starting a download when parsing yields no files. |
| 29 | file API config | Uses `ANTHROPIC_BASE_URL` or OAuth base URL plus token and session ID. |
| 36 | start download | Returns `downloadSessionFiles(files, config)` for the later await path in `main.tsx`. |

## Refactor Notes
- Keep this helper limited to starting downloads; the later await/error path depends on root rendering and should be split separately if needed.
- The helper intentionally reads `getSessionId()` at the same relative startup point as the original inline block.

## Open Questions
- Whether the later `fileDownloadPromise` await block should become an `awaitFileResourceDownloads(...)` helper remains unconfirmed.

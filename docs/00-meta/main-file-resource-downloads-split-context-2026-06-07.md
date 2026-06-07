# Main File Resource Downloads Split Context - 2026-06-07

## Purpose
Record the context for extracting root action file resource download startup from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` declares `fileDownloadPromise` before root action setup and awaits it later before REPL render.
- The bounded setup block starts after `validateSessionIdOption(sessionId, options, sdkUrl);`.
- The setup block reads `options.file`, calls `getSessionIngressAuthToken()`, resolves the session ID from `process.env.CLAUDE_CODE_REMOTE_SESSION_ID || getSessionId()`, parses file specs with `parseFileSpecs`, builds a `FilesApiConfig`, and starts `downloadSessionFiles(files, config)`.
- Later await/error handling remains near the REPL launch path and should stay in `restored-src/src/main.tsx` for this split.

## Constraints
- Do not change `package/`, `package 2/`, or sourcemap artifacts.
- Preserve the existing eager error when file downloads are requested but no session ingress token is available.
- Preserve non-blocking startup behavior: start downloads early, await later before REPL rendering.

## Primary Goal
Move only the file download startup/setup block into a focused startup helper while keeping the later await path in `restored-src/src/main.tsx`.

## Risks
- Moving the later await path together with setup would pull in `root`, `exitWithError`, `errorMessage`, and warning formatting, increasing scope.
- The helper should not change when `getSessionId()` is read relative to session initialization.

## Open Questions
- Whether the later await/error block should become a separate helper after this split remains unconfirmed.

# Main Direct Connect Commands Split Context - 2026-06-07

## Purpose
Move the remaining `server`, `ssh <host> [dir]`, and `open <cc-url>` Commander registrations out of `restored-src/src/main.tsx` while preserving feature gates, help behavior, and direct-connect wiring.

## Source Facts
- Before this split, `restored-src/src/main.tsx` registered `server` under `feature('DIRECT_CONNECT')`.
- Before this split, `restored-src/src/main.tsx` registered `ssh <host> [dir]` under `feature('SSH_REMOTE')`.
- Before this split, `restored-src/src/main.tsx` registered `open <cc-url>` under `feature('DIRECT_CONNECT')`.
- `open <cc-url>` uses `createDirectConnectSession`, `DirectConnectError`, `getOriginalCwd`, `setOriginalCwd`, `setCwdState`, and `setDirectConnectServerUrl`.
- `server` dynamically imports `crypto`, `./server/server.js`, `./server/sessionManager.js`, `./server/backends/dangerousBackend.js`, `./server/serverBanner.js`, `./server/serverLog.js`, and `./server/lockfile.js`.
- `open <cc-url>` dynamically imports `./server/parseConnectUrl.js` and `./server/connectHeadless.js`.
- In the restored source tree, `restored-src/src/server/createDirectConnectSession.ts` exists.
- In the restored source tree, the dynamic targets `server.js`, `sessionManager.js`, `backends/dangerousBackend.js`, `serverBanner.js`, `serverLog.js`, `lockfile.js`, `parseConnectUrl.js`, and `connectHeadless.js` are not present, but the original `../src/main.tsx` sourcemap source contains those specifiers.

## Constraints
- Preserve the exact `feature('DIRECT_CONNECT')` and `feature('SSH_REMOTE')` gates.
- Preserve command names, descriptions, options, action parameter types, error output, and process exit behavior.
- Adjust relative dynamic imports from `./server/...` to `../server/...` because the helper will live under `restored-src/src/startup`.
- Do not modify `package/`, `package 2/`, or sourcemap originals.

## Expected Output
- A new `restored-src/src/startup/directConnectCommands.ts` helper.
- `restored-src/src/main.tsx` delegates `server`, `ssh`, and `open` registration to that helper.
- A new `docs/04-file-index/direct-connect-commander-index.md` records moved commands, options, runtime dependencies, and unresolved restored-source gaps.
- Handoff, audit, refactor plan, and generated indexes are updated after the split.

## Risks
- Server-side dynamic imports are unresolved in the restored source tree; verification must treat them as known restored-source gaps only if they are present in the original sourcemap source.
- `open <cc-url>` must preserve updates to global cwd and direct-connect server URL state.
- `ssh <host> [dir]` is a help/usage stub because early argv rewriting handles the real flow before Commander dispatch.

## Open Questions
- No build or smoke-test script exists beyond manual/static verification from local package scripts.

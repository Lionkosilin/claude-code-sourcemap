# Main Direct Connect Commands Split Technical Checklist - 2026-06-07

## Task
Move `server`, `ssh <host> [dir]`, and `open <cc-url>` Commander registrations out of `restored-src/src/main.tsx` while preserving behavior.

## Checklist
- ✅ Confirmed the `server` block starts at the `feature('DIRECT_CONNECT')` gate before `program.command('server')`.
- ✅ Confirmed the `ssh <host> [dir]` block starts at the `feature('SSH_REMOTE')` gate before `program.command('ssh <host> [dir]')`.
- ✅ Confirmed the `open <cc-url>` block starts at the second `feature('DIRECT_CONNECT')` gate before `program.command('open <cc-url>')`.
- ✅ Confirmed direct dependencies: `Command`, `feature`, direct-connect bootstrap state setters, `createDirectConnectSession`, and `DirectConnectError`.
- ✅ Create a new startup helper for direct-connect command registration.
- ✅ Replace inline server/ssh/open blocks in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, docs paths, and known restored-source gaps.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `createDirectConnectSession` and `DirectConnectError` are exported by `restored-src/src/server/createDirectConnectSession.ts`.
- `getOriginalCwd`, `setOriginalCwd`, `setCwdState`, and `setDirectConnectServerUrl` are exported by `restored-src/src/bootstrap/state.ts`.
- Dynamic import targets under `restored-src/src/server` are mostly missing except `createDirectConnectSession.ts`; this is a restored-source gap already present in the original `../src/main.tsx` sourcemap source.

## Implementation Notes
- The helper should accept the root Commander program and register all three related commands.
- Keep `server`, `ssh`, and `open` together because they share direct-connect feature gates and server restored-source gaps.
- Keep `main.tsx` imports for `createDirectConnectSession` and `DirectConnectError` until the earlier interactive direct-connect path is split.

## Verification Evidence
- Export parity check passed for `../src/main.tsx` and `../src/commands.ts` against `package/cli.js.map`: no missing or added facade exports.
- Split integrity check confirmed `restored-src/src/main.tsx` calls `registerDirectConnectCommands(program, () => _pendingConnect?.dangerouslySkipPermissions);` and no longer contains inline `program.command('server')`, `program.command('ssh <host> [dir]')`, or `program.command('open <cc-url>')` registrations.
- `restored-src/src/startup/directConnectCommands.ts` contains the three moved registrations, two `feature('DIRECT_CONNECT')` gates, one `feature('SSH_REMOTE')` gate, the pending-connect permission getter, and the direct-connect cwd/server state updates.
- Generated index validation checked 42383 generated rows across source function, feature-line, and file-inventory indexes with zero out-of-range line anchors.
- Focused Commander validation checked `docs/04-file-index/direct-connect-commander-index.md` and the other Commander indexes with zero out-of-range rows.
- Documentation path validation checked 3303 source/doc references with zero missing references.
- Dynamic import validation found only known restored-source gaps for direct-connect server internals plus existing ant command gaps; the direct-connect server import specs are present in the original `../src/main.tsx` sourcemap source.
- `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

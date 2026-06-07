# Main Headless Launch Sequence Split Context - 2026-06-07

## Purpose
Record the context for extracting the post-store headless launch sequence from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` prepares `{ commandsHeadless, headlessStore }` with `prepareHeadlessCommandStore(...)` at lines 1537-1548.
- `restored-src/src/main.tsx` calls `kickOffHeadlessPermissionChecks(...)` at lines 1550-1554.
- `restored-src/src/main.tsx` calls `prepareHeadlessGlobalState(...)` at lines 1556-1559.
- `restored-src/src/main.tsx` awaits `connectHeadlessMcpServers(...)` at lines 1561-1565.
- `restored-src/src/main.tsx` awaits `prepareHeadlessPrintRuntime()` at line 1567.
- `restored-src/src/main.tsx` builds `headlessRunOptions` with `prepareHeadlessRunOptions(...)` at lines 1568-1596.
- `restored-src/src/main.tsx` calls `startHeadlessRun(...)` at lines 1597-1607.
- `restored-src/src/startup/headlessPermissionChecks.ts` exports `kickOffHeadlessPermissionChecks(...)` at line 9.
- `restored-src/src/startup/headlessGlobalState.ts` exports `prepareHeadlessGlobalState(...)` at line 7.
- `restored-src/src/startup/headlessMcpConnect.ts` exports `connectHeadlessMcpServers(...)` at line 22.
- `restored-src/src/startup/headlessPrintRuntime.ts` exports `prepareHeadlessPrintRuntime(...)` at line 9.
- `restored-src/src/startup/headlessRunOptions.ts` exports `prepareHeadlessRunOptions(...)` at line 5.
- `restored-src/src/startup/headlessRunInvocation.ts` exports `startHeadlessRun(...)` at line 4.

## Constraints
- Preserve side-effect order: permission checks start, global state is applied, MCP connections complete or time out, print runtime is prepared, options are built, and `runHeadless(...)` is invoked.
- Preserve fire-and-forget `runHeadless(...)` behavior inside `startHeadlessRun(...)`.
- Keep `prepareHeadlessCommandStore(...)` outside the new helper so command/store creation remains an explicit boundary.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move the headless launch sequence after store preparation into a focused startup helper and update indexes so future agents can locate the behavior by file and line.

## Risks
- Moving the `await connectHeadlessMcpServers(...)` boundary could change when MCP clients, tools, and commands are visible to `runHeadless(...)`.
- Moving SDK beta/session-persistence state later would affect context-window and session behavior.
- Collapsing too many option fields into opaque data could make future refactors harder to verify.

## Open Questions
- Whether a later split should combine `prepareHeadlessCommandStore(...)` with this launch helper into a full headless branch orchestrator is unconfirmed.

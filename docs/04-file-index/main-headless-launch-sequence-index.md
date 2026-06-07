# Main Headless Launch Sequence Index

## Purpose
Index the post-store headless launch sequence extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessLaunchSequence.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `launchHeadlessAfterStore(...)` at line 190.
- `restored-src/src/main.tsx` calls `launchHeadlessAfterStore(...)` at line 1545 after `prepareHeadlessCommandStore(...)`.
- `restored-src/src/main.tsx` passes `commandsHeadless` into `launchHeadlessAfterStore(...)` at line 1583.
- `restored-src/src/main.tsx` passes `headlessStore` into `launchHeadlessAfterStore(...)` at line 1548.
- `restored-src/src/startup/headlessLaunchSequence.ts` imports `connectHeadlessMcpServers(...)` from `restored-src/src/startup/headlessMcpConnect.ts`.
- `restored-src/src/startup/headlessLaunchSequence.ts` imports `kickOffHeadlessPermissionChecks(...)` from `restored-src/src/startup/headlessPermissionChecks.ts`.
- `restored-src/src/startup/headlessLaunchSequence.ts` imports `prepareHeadlessPrintRuntime(...)` from `restored-src/src/startup/headlessPrintRuntime.ts`.
- `restored-src/src/startup/headlessLaunchSequence.ts` imports `prepareHeadlessRunOptions(...)` from `restored-src/src/startup/headlessRunOptions.ts`.
- `restored-src/src/startup/headlessLaunchSequence.ts` imports `startHeadlessRun(...)` from `restored-src/src/startup/headlessRunInvocation.ts`.
- `restored-src/src/startup/headlessLaunchSequence.ts` imports `prepareHeadlessGlobalState(...)` from `restored-src/src/startup/headlessGlobalState.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 8 | `launchHeadlessAfterStore` | Runs the headless post-store launch sequence while preserving permission, global-state, MCP, runtime, options, and invocation ordering. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 23 | permission-context input | Preserves the context passed to headless permission checks. |
| 29 | headless store input | Preserves the store shared by permission checks, MCP connection, and `runHeadless(...)`. |
| 42 | run-options input | Accepts the exact input object for `prepareHeadlessRunOptions(...)`. |
| 49 | permission checks | Starts bypass-permission and auto-mode checks before global-state setup. |
| 55 | global-state setup | Applies session persistence and SDK beta state before MCP connection. |
| 60 | MCP connection | Awaits regular and claude.ai headless MCP connection before launch. |
| 66 | print runtime preparation | Starts deferred runtime work and imports `runHeadless(...)`. |
| 67 | run option construction | Builds the final `runHeadless(...)` options object. |
| 68 | headless invocation | Starts the fire-and-forget headless runner through `startHeadlessRun(...)`. |

## Refactor Notes
- Keep `prepareHeadlessCommandStore(...)` outside this helper until a full headless branch orchestrator is justified.
- Keep the `runOptionsInput` object visible at the `main.tsx` call site so future agents can audit option provenance.
- A later split can target the remaining interactive branch after the non-interactive return.

## Open Questions
- Whether command/store preparation and this launch sequence should later be composed under one higher-level headless orchestrator is unconfirmed.

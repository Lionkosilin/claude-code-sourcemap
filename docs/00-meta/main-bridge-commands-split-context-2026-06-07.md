# Main Bridge Commands Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the bridge-related `remote-control` and `assistant` Commander registrations after auto-mode command registration and before the `doctor` command.

Confirmed source facts:
- `remote-control` is registered only when `feature('BRIDGE_MODE')` is true.
- `remote-control` is hidden, has alias `rc`, and dynamically imports `bridgeMain` from `restored-src/src/bridge/bridgeMain.ts`.
- Source comments state `remote-control` is normally intercepted by the fast path in `restored-src/src/entrypoints/cli.tsx` before Commander runs.
- `assistant [sessionId]` is registered only when `feature('KAIROS')` is true.
- The `assistant` Commander action writes usage text to stderr and exits with code `1`.

## Constraints
- Preserve `restored-src/src/main.tsx` exports.
- Preserve command registration order: auto-mode, bridge/assistant, then doctor and later command groups.
- Move only the contiguous `remote-control` and `assistant` command group.
- Do not change `restored-src/src/entrypoints/cli.tsx` fast-path behavior.
- Do not modify `restored-src/src/bridge/bridgeMain.ts`, `package/`, `package 2/`, or sourcemap original inputs.

## Primary Goal
Extract bridge and assistant Commander registration into a focused startup helper and add a dedicated command index so future agents can inspect these fast-path-related registrations without reading the full `main.tsx`.

## Non-Goals
- Do not change bridge session discovery or assistant runtime behavior.
- Do not move bridge initialization, assistant module loading, or argv rewriting logic.
- Do not introduce a generic command framework.

## Expected Output
- A new `restored-src/src/startup/bridgeCommands.ts` helper.
- `restored-src/src/main.tsx` delegates bridge and assistant command registration to that helper.
- A new `docs/04-file-index/bridge-commander-index.md` records the moved commands and gates.
- Generated source and Commander indexes are refreshed.
- Handoff, audit, and refactor docs reflect the new split.

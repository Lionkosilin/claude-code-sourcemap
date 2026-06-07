# Main Interactive SessionStart Hooks Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the interactive startup `SessionStart` hook promise setup after MCP resource prefetch assembly. The headless print-mode `SessionStart` pre-kick already lives in `restored-src/src/startup/headlessSessionStartHooks.ts`, but interactive mode uses different skip conditions and passes selected agent/model metadata.

## Constraints
- Preserve `restored-src/src/main.tsx` top-level side-effect ordering.
- Do not modify `package/`, `package 2/`, or sourcemap artifacts.
- Read real signatures before moving code.
- Keep `processSessionStartHooks('startup', ...)` behavior unchanged for the `initOnly` setup path that remains in `restored-src/src/main.tsx`.
- Keep downstream `Awaited<NonNullable<typeof hooksPromise>>` inference valid.

## Primary Goal
Extract only the interactive startup hook promise setup into a focused startup helper, then update line-index and handoff documentation with exact source evidence.

## Source Facts
- `restored-src/src/utils/sessionStart.ts` exports `processSessionStartHooks(...)` returning `Promise<HookResultMessage[]>`.
- `restored-src/src/startup/headlessSessionStartHooks.ts` already derives its promise type with `ReturnType<typeof processSessionStartHooks>`.
- `restored-src/src/main.tsx` currently skips interactive startup hooks for `initOnly`, `init`, `maintenance`, non-interactive sessions, `options.continue`, and `options.resume`.
- `restored-src/src/main.tsx` passes `mainThreadAgentDefinition?.agentType` and `resolvedInitialModel` to the interactive startup hook call.

## Non-Goals
- Do not merge interactive and headless hook helpers.
- Do not move the later `initOnly` setup hook handling.
- Do not change hook execution timing or rejection behavior.

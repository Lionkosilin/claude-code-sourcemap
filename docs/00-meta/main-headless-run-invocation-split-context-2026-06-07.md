# Main Headless Run Invocation Split Context - 2026-06-07

## Purpose
Record the context for extracting the positional `runHeadless(...)` invocation from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareHeadlessPrintRuntime(...)` at line 195.
- `restored-src/src/main.tsx` imports `prepareHeadlessRunOptions(...)` at line 196.
- `restored-src/src/main.tsx` calls `prepareHeadlessPrintRuntime(...)` at line 1586.
- `restored-src/src/main.tsx` calls `prepareHeadlessRunOptions(...)` at line 1587.
- `restored-src/src/main.tsx` calls `runHeadless(...)` with eight positional arguments at line 1616.
- `restored-src/src/cli/print.ts` exports `runHeadless(...)` at line 455.
- `restored-src/src/startup/headlessPrintRuntime.ts` exports `HeadlessPrintRunner`, derived from the real `runHeadless(...)` export.
- `restored-src/src/startup/headlessRunOptions.ts` exports `HeadlessRunOptions`, derived from `Parameters<HeadlessPrintRunner>[7]`.
- After this split, `restored-src/src/main.tsx` imports `startHeadlessRun(...)` at line 197.
- After this split, `restored-src/src/main.tsx` calls `startHeadlessRun(...)` at line 1617.
- After this split, `restored-src/src/startup/headlessRunInvocation.ts` exports `startHeadlessRun(...)` at line 4.

## Constraints
- Preserve the existing `void runHeadless(...)` fire-and-forget behavior.
- Preserve all eight positional arguments and their order exactly.
- Keep `prepareHeadlessPrintRuntime(...)` and `prepareHeadlessRunOptions(...)` as separate helpers.
- Derive invocation parameter types from `HeadlessPrintRunner` instead of copying interfaces.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move the final headless run invocation into a focused startup helper so `restored-src/src/main.tsx` exposes the runtime intent without embedding positional argument order.

## Risks
- Reordering any positional argument would change runtime behavior.
- Awaiting the returned promise instead of preserving `void` would change control flow.
- Copying the inline `runHeadless(...)` signature would create type drift risk.

## Open Questions
- Whether later work should combine print runtime, run options, and invocation into a higher-level headless launch helper is unconfirmed.

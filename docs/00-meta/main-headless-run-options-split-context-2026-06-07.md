# Main Headless Run Options Split Context - 2026-06-07

## Purpose
Record the context for extracting the headless `runHeadless(...)` options object assembly from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareHeadlessPrintRuntime(...)` at line 1585 and then calls `runHeadless(...)` at line 1586.
- Before this split, the long `runHeadless(...)` options object spans lines 1587-1616.
- `restored-src/src/cli/print.ts` exports `runHeadless(...)` at line 455.
- The `runHeadless(...)` options parameter shape is declared inline in `restored-src/src/cli/print.ts` at lines 463-492.
- The current options mapping converts `options.taskBudget` into `{ total: options.taskBudget }` when truthy.
- The current options mapping converts `options.forkSession` into `options.forkSession || false`.
- The current options mapping converts `options.resumeSessionAt` into `options.resumeSessionAt || undefined`.
- After this split, `restored-src/src/main.tsx` imports `prepareHeadlessRunOptions(...)` at line 196.
- After this split, `restored-src/src/main.tsx` calls `prepareHeadlessRunOptions(...)` at line 1587.
- After this split, `restored-src/src/startup/headlessRunOptions.ts` exports `prepareHeadlessRunOptions(...)` at line 5.

## Constraints
- Preserve every field name and value mapping in the `runHeadless(...)` options object.
- Preserve the `taskBudget`, `forkSession`, and `resumeSessionAt` coercions exactly.
- Keep the `runHeadless(...)` invocation in `restored-src/src/main.tsx` during this split.
- Derive the return type from the real `runHeadless(...)` signature instead of copying an interface.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move headless `runHeadless(...)` option assembly into a focused startup helper, then update line indexes and handoff docs.

## Risks
- The options object is an inline type in `restored-src/src/cli/print.ts`; duplicating it manually could drift.
- Changing truthy/falsy coercions for `taskBudget`, `forkSession`, or `resumeSessionAt` could alter CLI behavior.
- Moving the full `runHeadless(...)` call at the same time would broaden the execution-surface risk.

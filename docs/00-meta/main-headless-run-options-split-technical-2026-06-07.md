# Main Headless Run Options Split Technical Checklist - 2026-06-07

## Task
Extract the headless `runHeadless(...)` options object assembly from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `runHeadless(...)` is exported by `restored-src/src/cli/print.ts`.
- ✅ Confirm the options parameter shape is inline in the `runHeadless(...)` signature.
- ✅ Confirm the current `runHeadless(...)` invocation remains in `restored-src/src/main.tsx`.
- ✅ Confirm direct option dependencies from `options`, `verbose`, `outputFormat`, `jsonSchema`, `allowedTools`, `thinkingConfig`, `systemPrompt`, `appendSystemPrompt`, `effectiveModel`, `userSpecifiedFallbackModel`, `teleport`, `sdkUrl`, `effectiveReplayUserMessages`, `effectiveIncludePartialMessages`, `agentCli`, `setupTrigger`, and `sessionStartHooksPromise`.
- ✅ Create a new startup helper for headless run options.
- ✅ Replace inline options object in `restored-src/src/main.tsx` with helper call.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- `runHeadless(...)` is exported by `restored-src/src/cli/print.ts` at line 455.
- `prepareHeadlessPrintRuntime(...)` returns the `runHeadless(...)` function from `restored-src/src/startup/headlessPrintRuntime.ts`.
- `ThinkingConfig` is exported by `restored-src/src/utils/thinking.ts`.

## Implementation Notes
- Define `HeadlessRunOptions` as `Parameters<HeadlessPrintRunner>[7]`.
- Keep the helper input explicit and flat so each source value remains visible at the `main.tsx` call site.
- Preserve `taskBudgetTotal ? { total: taskBudgetTotal } : undefined`.
- Preserve `forkSession || false`.
- Preserve `resumeSessionAt || undefined`.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessRunOptions.ts` now exports `HeadlessRunOptions` and `prepareHeadlessRunOptions(...)`.
- ✅ `restored-src/src/main.tsx` imports `prepareHeadlessRunOptions(...)` and passes the returned `headlessRunOptions` into `runHeadless(...)`.
- ✅ `docs/04-file-index/main-headless-run-options-index.md` records the new helper and call-site line references.
- ✅ Regenerated source-function index: 1948 source files, 12588 top-level declarations.
- ✅ Regenerated source-feature-line index: 1948 source files, 18150 feature anchors.
- ✅ Regenerated source-file inventory: 1948 source files, 11838 important-anchor rows, 514037 total source lines.
- ✅ Regenerated Commander index: 0 commands, 0 options, 1 remaining action.
- ✅ Generated line-anchor validation checked 42576 rows with 0 errors.
- ✅ Focused index validation checked 53 index files, 508 path refs, and 60 line refs with 0 errors.
- ✅ Docs path validation checked 245 Markdown files and 5087 path refs with 0 errors.
- ✅ Placeholder scan found only intentional recovered source symbol names and historical evidence lines for `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Source reference scan confirmed `prepareHeadlessRunOptions`, `HeadlessRunOptions`, `taskBudgetTotal`, `forkSession || false`, `resumeSessionAt || undefined`, and `runHeadless` exist.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching files under `package 2`.
- ❌ No build/typecheck command was found: there is no root package manifest, no restored-source package manifest, and no TypeScript config file; `package/package.json` and `package 2/package.json` only define guarded `prepare` scripts.

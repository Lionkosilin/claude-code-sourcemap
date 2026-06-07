# Main Headless Run Invocation Split Technical Checklist - 2026-06-07

## Task
Extract the positional `runHeadless(...)` invocation from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `runHeadless(...)` is exported by `restored-src/src/cli/print.ts`.
- ✅ Confirm current call-site argument order in `restored-src/src/main.tsx`.
- ✅ Confirm `HeadlessPrintRunner` is available from `restored-src/src/startup/headlessPrintRuntime.ts`.
- ✅ Confirm `HeadlessRunOptions` is available from `restored-src/src/startup/headlessRunOptions.ts`.
- ✅ Create a new startup helper for headless run invocation.
- ✅ Replace direct `void runHeadless(...)` call in `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- `runHeadless(...)` takes `inputPrompt`, app-state getter, app-state setter, commands, tools, SDK MCP configs, agents, and options in that order.
- `restored-src/src/main.tsx` currently passes `inputPrompt`, `() => headlessStore.getState()`, `headlessStore.setState`, `commandsHeadless`, `tools`, `sdkMcpConfigs`, `agentDefinitions.activeAgents`, and `headlessRunOptions`.
- `prepareHeadlessRunOptions(...)` builds the final options object separately.

## Implementation Notes
- Define helper input types with `Parameters<HeadlessPrintRunner>[N]`.
- Keep helper return type `void`.
- Keep `void runHeadless(...)` inside the helper.
- Keep helper input explicit and named so the call site remains readable.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessRunInvocation.ts` exports `startHeadlessRun(...)`.
- ✅ `restored-src/src/main.tsx` imports `startHeadlessRun(...)` and no longer calls `void runHeadless(...)` directly.
- ✅ `docs/04-file-index/main-headless-run-invocation-index.md` records the new helper and call-site line references.
- ✅ Regenerated source-function index: 1949 source files, 12589 top-level declarations.
- ✅ Regenerated source-feature-line index: 1949 source files, 18152 feature anchors.
- ✅ Regenerated source-file inventory: 1949 source files, 11839 important-anchor rows, 514083 total source lines.
- ✅ Regenerated Commander index: 0 commands, 0 options, 1 remaining action.
- ✅ Generated line-anchor validation checked 42580 rows with 0 errors.
- ✅ Focused index validation checked 54 index files, 518 path refs, and 63 line refs with 0 errors.
- ✅ Docs path validation checked 248 Markdown files and 5143 path refs with 0 errors.
- ✅ Placeholder scan found no `TODO`, `待补`, or `占位` markers in the current split, focused index, handoff, audit, or main split plan docs.
- ✅ Source reference scan confirmed `startHeadlessRun`, `HeadlessPrintRunner`, `HeadlessRunOptions`, `void runHeadless(...)`, `prepareHeadlessRunOptions(...)`, `prepareHeadlessPrintRuntime(...)`, and `runHeadless(...)` exist.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching files under `package 2`.
- ❌ No build/typecheck command was found: there is no root package manifest, no restored-source package manifest, and no TypeScript config file; `package/package.json` and `package 2/package.json` only define guarded `prepare` scripts.

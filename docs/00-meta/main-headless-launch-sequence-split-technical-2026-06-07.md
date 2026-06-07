# Main Headless Launch Sequence Split Technical Checklist - 2026-06-07

## Task
Extract the post-store headless launch sequence from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `kickOffHeadlessPermissionChecks(...)` is exported by `restored-src/src/startup/headlessPermissionChecks.ts`.
- ✅ Confirm `prepareHeadlessGlobalState(...)` is exported by `restored-src/src/startup/headlessGlobalState.ts`.
- ✅ Confirm `connectHeadlessMcpServers(...)` is exported by `restored-src/src/startup/headlessMcpConnect.ts`.
- ✅ Confirm `prepareHeadlessPrintRuntime(...)` is exported by `restored-src/src/startup/headlessPrintRuntime.ts`.
- ✅ Confirm `prepareHeadlessRunOptions(...)` is exported by `restored-src/src/startup/headlessRunOptions.ts`.
- ✅ Confirm `startHeadlessRun(...)` is exported by `restored-src/src/startup/headlessRunInvocation.ts`.
- ✅ Create a new startup helper for the post-store headless launch sequence.
- ✅ Replace the inline launch sequence in `restored-src/src/main.tsx`.
- ✅ Remove now-unused direct helper imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- The source block starts after `prepareHeadlessCommandStore(...)` returns `commandsHeadless` and `headlessStore`.
- The source block starts non-blocking permission checks before global-state setup.
- The source block awaits MCP connection before preparing the print runtime and starting `runHeadless(...)`.
- `startHeadlessRun(...)` preserves the original positional `runHeadless(...)` call.

## Implementation Notes
- Export `launchHeadlessAfterStore(...)` from `restored-src/src/startup/headlessLaunchSequence.ts`.
- Type helper inputs from existing helper signatures with `Parameters<typeof ...>[0]` where possible.
- Keep the run-options input as a named `runOptionsInput` object matching `prepareHeadlessRunOptions(...)`.
- Return `Promise<void>` because MCP connection and runtime preparation are awaited.
- Keep `prepareHeadlessCommandStore(...)` in `main.tsx` for now.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessLaunchSequence.ts` exports `launchHeadlessAfterStore(...)`.
- ✅ `restored-src/src/main.tsx` imports `launchHeadlessAfterStore(...)` and no longer imports `kickOffHeadlessPermissionChecks(...)`, `prepareHeadlessGlobalState(...)`, `connectHeadlessMcpServers(...)`, `prepareHeadlessPrintRuntime(...)`, `prepareHeadlessRunOptions(...)`, or `startHeadlessRun(...)` directly.
- ✅ `docs/04-file-index/main-headless-launch-sequence-index.md` records the new helper and call-site line references.
- ✅ Regenerated source-function index: 1953 source files, 12594 top-level declarations.
- ✅ Regenerated source-feature-line index: 1953 source files, 18157 feature anchors.
- ✅ Regenerated source-file inventory: 1953 source files, 11845 important-anchor rows, 514227 total source lines.
- ✅ Regenerated `docs/04-file-index/main-commander-index.md`; `main.tsx` still retains 1 root action handler and no direct command/option registrations in that generated index.
- ✅ Generated line-anchor validation checked 42596 rows with 0 errors.
- ✅ Focused file-index validation checked 58 index files, 264 path refs, and 645 line refs with 0 errors.
- ✅ Documentation path validation checked 260 Markdown files and 5290 source/doc/package refs with glob-aware matching and 0 errors.
- ✅ Placeholder-marker scan for current split and handoff docs returned no matches.
- ✅ Source-reference scan confirmed `launchHeadlessAfterStore(...)` is imported and called from `restored-src/src/main.tsx`; post-store headless helper calls now live in `restored-src/src/startup/headlessLaunchSequence.ts`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match `package 2/`.
- ❌ Runtime build/typecheck remains unavailable: only `package/package.json` and `package 2/package.json` exist, both expose only the guarded `prepare` script, and no root/restored `tsconfig.json` or package manifest is present.

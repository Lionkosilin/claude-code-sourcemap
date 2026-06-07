# Main Headless Command Store Split Technical Checklist - 2026-06-07

## Task
Extract headless command filtering, initial state construction, and store creation from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `prepareHeadlessCommands(...)` is exported by `restored-src/src/startup/headlessCommands.ts`.
- ✅ Confirm `prepareHeadlessInitialState(...)` is exported by `restored-src/src/startup/headlessInitialState.ts`.
- ✅ Confirm `createStore(...)` is exported by `restored-src/src/state/store.ts`.
- ✅ Confirm `onChangeAppState(...)` is exported by `restored-src/src/state/onChangeAppState.ts`.
- ✅ Create a new startup helper for headless command/store preparation.
- ✅ Replace inline command/state/store preparation in `restored-src/src/main.tsx`.
- ✅ Remove now-unused direct imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- The source block produces `commandsHeadless` and `headlessStore`.
- `headlessStore` is later passed to `kickOffHeadlessPermissionChecks(...)`, `connectHeadlessMcpServers(...)`, and `startHeadlessRun(...)`.
- `commandsHeadless` is later passed to `startHeadlessRun(...)`.

## Implementation Notes
- Return `{ commandsHeadless, headlessStore }`.
- Keep `createStore(headlessInitialState, onChangeAppState)` inside the helper.
- Use explicit input names matching existing call-site values.
- Keep permission checks and MCP connection outside this helper.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessCommandStore.ts` exports `prepareHeadlessCommandStore(...)`.
- ✅ `restored-src/src/main.tsx` imports `prepareHeadlessCommandStore(...)` and receives `{ commandsHeadless, headlessStore }`.
- ✅ Direct `createStore(...)`, `onChangeAppState(...)`, `prepareHeadlessCommands(...)`, and `prepareHeadlessInitialState(...)` imports were removed from `restored-src/src/main.tsx`.
- ✅ `docs/04-file-index/main-headless-command-store-index.md` records the new helper and call-site line references.
- ✅ Regenerated source-function index: 1952 source files, 12593 top-level declarations.
- ✅ Regenerated source-feature-line index: 1952 source files, 18156 feature anchors.
- ✅ Regenerated source-file inventory: 1952 source files, 11843 important-anchor rows, 514168 total source lines.
- ✅ Regenerated `docs/04-file-index/main-commander-index.md`; `main.tsx` now retains 1 root action handler and no direct command/option registrations in that generated index.
- ✅ Generated line-anchor validation checked 42592 rows with 0 errors.
- ✅ Focused file-index validation checked 57 index files, 256 path refs, and 631 line refs with 0 errors.
- ✅ Documentation path validation checked 257 Markdown files and 5221 source/doc/package refs with glob-aware matching and 0 errors.
- ✅ Placeholder-marker scan for current split and handoff docs returned no matches.
- ✅ Source-reference scan confirmed `prepareHeadlessCommandStore(...)` is imported and called from `restored-src/src/main.tsx`; direct store/initial-state helper imports now live in `restored-src/src/startup/headlessCommandStore.ts`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match `package 2/`.
- ❌ Runtime build/typecheck remains unavailable: only `package/package.json` and `package 2/package.json` exist, both expose only the guarded `prepare` script, and no root/restored `tsconfig.json` or package manifest is present.

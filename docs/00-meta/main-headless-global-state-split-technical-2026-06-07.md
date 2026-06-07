# Main Headless Global State Split Technical Checklist - 2026-06-07

## Task
Extract headless session persistence and SDK beta global-state setup from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `setSessionPersistenceDisabled(...)` is exported by `restored-src/src/bootstrap/state.ts`.
- ✅ Confirm `setSdkBetas(...)` is exported by `restored-src/src/bootstrap/state.ts`.
- ✅ Confirm `filterAllowedSdkBetas(...)` is exported by `restored-src/src/utils/betas.ts`.
- ✅ Confirm direct call-site dependencies are `options.sessionPersistence` and `betas`.
- ✅ Create a new startup helper for headless global-state setup.
- ✅ Replace inline session-persistence and SDK-beta setup in `restored-src/src/main.tsx`.
- ✅ Remove now-unused direct imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- The source block disables session persistence only when `options.sessionPersistence === false`.
- The source block stores SDK betas through `setSdkBetas(filterAllowedSdkBetas(betas))`.
- `betas` is destructured from CLI options with default `[]`.

## Implementation Notes
- Keep helper return type `void`.
- Use input names `sessionPersistence` and `betas`.
- Keep the same call order: session persistence state first, SDK betas second.
- Keep comments about global state and SDK beta filtering in the helper.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessGlobalState.ts` exports `prepareHeadlessGlobalState(...)`.
- ✅ `restored-src/src/main.tsx` imports `prepareHeadlessGlobalState(...)` and calls it before `connectHeadlessMcpServers(...)`.
- ✅ Direct `setSdkBetas(...)`, `setSessionPersistenceDisabled(...)`, and `filterAllowedSdkBetas(...)` imports were removed from `restored-src/src/main.tsx`.
- ✅ `docs/04-file-index/main-headless-global-state-index.md` records the new helper and call-site line references.
- ✅ Regenerated source-function index: 1950 source files, 12590 top-level declarations.
- ✅ Regenerated source-feature-line index: 1950 source files, 18153 feature anchors.
- ✅ Regenerated source-file inventory: 1950 source files, 11840 important-anchor rows, 514101 total source lines.
- ✅ Regenerated Commander index: 0 commands, 0 options, 1 remaining action.
- ✅ Generated line-anchor validation checked 42583 rows with 0 errors.
- ✅ Focused index validation checked 55 index files, 529 path refs, and 68 line refs with 0 errors.
- ✅ Docs path validation checked 251 Markdown files and 5200 path refs with 0 errors.
- ✅ Placeholder scan found no `TODO`, `待补`, or `占位` markers in the current split, focused index, handoff, audit, or main split plan docs.
- ✅ Source reference scan confirmed `prepareHeadlessGlobalState`, `setSdkBetas`, `setSessionPersistenceDisabled`, `filterAllowedSdkBetas`, `sessionPersistence: options.sessionPersistence`, and `betas` exist.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching files under `package 2`.
- ❌ No build/typecheck command was found: there is no root package manifest, no restored-source package manifest, and no TypeScript config file; `package/package.json` and `package 2/package.json` only define guarded `prepare` scripts.

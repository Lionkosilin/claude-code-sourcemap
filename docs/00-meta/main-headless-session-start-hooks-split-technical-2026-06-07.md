# Main Headless Session Start Hooks Split Technical Checklist - 2026-06-07

## Task
Extract headless `SessionStart` hook pre-kick logic from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `processSessionStartHooks(...)` is exported by `restored-src/src/utils/sessionStart.ts`.
- ✅ Confirm current headless guard dependencies are `options.continue`, `options.resume`, `teleport`, and `setupTrigger`.
- ✅ Confirm the returned promise is passed to `prepareHeadlessRunOptions(...)`.
- ✅ Create a new startup helper for headless session-start hook pre-kick.
- ✅ Replace inline hook pre-kick logic in `restored-src/src/main.tsx`.
- ✅ Keep `processSetupHooks(...)` import in `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- The source block calls `processSessionStartHooks('startup')`.
- The source block returns `undefined` when any skip condition is true.
- The source block suppresses transient unhandled rejection with `sessionStartHooksPromise?.catch(() => {})`.

## Implementation Notes
- Export a type derived from `ReturnType<typeof processSessionStartHooks>`.
- Keep helper return type as `ReturnType<typeof processSessionStartHooks> | undefined`.
- Keep input names explicit: `continueOption`, `resume`, `teleport`, and `setupTrigger`.
- Use `continueOption` instead of binding a variable named `continue`.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessSessionStartHooks.ts` exports `HeadlessSessionStartHooksPromise` and `startHeadlessSessionStartHooks(...)`.
- ✅ `restored-src/src/main.tsx` imports `startHeadlessSessionStartHooks(...)` and passes the returned promise into `prepareHeadlessRunOptions(...)`.
- ✅ `processSessionStartHooks(...)` remains imported in `restored-src/src/main.tsx` because other startup paths still call it directly.
- ✅ `docs/04-file-index/main-headless-session-start-hooks-index.md` records the new helper and call-site line references.
- ✅ Regenerated source-function index: 1951 source files, 12592 top-level declarations.
- ✅ Regenerated source-feature-line index: 1951 source files, 18155 feature anchors.
- ✅ Regenerated source-file inventory: 1951 source files, 11842 important-anchor rows, 514123 total source lines.
- ✅ Regenerated Commander index: 0 commands, 0 options, 1 remaining action.
- ✅ Generated line-anchor validation checked 42589 rows with 0 errors.
- ✅ Focused index validation checked 56 index files, 540 path refs, and 74 line refs with 0 errors.
- ✅ Docs path validation checked 254 Markdown files and 5253 path refs with 0 errors.
- ✅ Placeholder scan found no `TODO`, `待补`, or `占位` markers in the current split, focused index, handoff, audit, or main split plan docs.
- ✅ Source reference scan confirmed `startHeadlessSessionStartHooks`, `HeadlessSessionStartHooksPromise`, `processSessionStartHooks('startup')`, `sessionStartHooksPromise`, `continueOption: options.continue`, and `setupTrigger: setupTrigger ?? undefined` exist.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching files under `package 2`.
- ❌ No build/typecheck command was found: there is no root package manifest, no restored-source package manifest, and no TypeScript config file; `package/package.json` and `package 2/package.json` only define guarded `prepare` scripts.

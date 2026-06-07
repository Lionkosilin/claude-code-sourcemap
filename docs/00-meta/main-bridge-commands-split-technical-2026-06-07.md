# Main Bridge Commands Split Technical Checklist - 2026-06-07

## Task
Move the contiguous `remote-control` and `assistant` Commander registration group out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `if (feature('BRIDGE_MODE'))`.
- ✅ Confirmed the source block ends after the `feature('KAIROS')` assistant registration.
- ✅ Confirmed direct dependencies: `Command`, `feature`, dynamic `bridgeMain` import, `process.stderr.write`, and `process.exit(1)`.
- ✅ Create a new startup helper for bridge and assistant command registration.
- ✅ Replace the inline bridge and assistant block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `bridgeMain` is exported by `restored-src/src/bridge/bridgeMain.ts`.
- `remote-control` is hidden and uses alias `rc`.
- `assistant [sessionId]` prints usage text rather than importing a handler from its Commander action.
- `feature` is imported from `bun:bundle` in `restored-src/src/main.tsx` and is already used by other startup helpers.

## Implementation Notes
- The helper should accept the root Commander program and register both commands in their existing order.
- Dynamic imports must use `../bridge/bridgeMain.js` from the new `startup` directory.
- Preserve comments documenting that `remote-control` is normally handled by the CLI fast path.
- Preserve the exact assistant usage text and exit code.

## Verification Evidence
- ✅ Helper extraction complete: `restored-src/src/startup/bridgeCommands.ts` has 36 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 important-anchor rows.
- ✅ Main Commander index: 19 command registrations, 94 option registrations, 18 action handlers in `restored-src/src/main.tsx`.
- ✅ Bridge Commander index: `docs/04-file-index/bridge-commander-index.md` lists moved bridge/assistant commands, gates, alias metadata, and runtime wiring.
- ✅ Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- ✅ Dynamic import check resolved `../bridge/bridgeMain.js` to `restored-src/src/bridge/bridgeMain.ts`.
- ✅ Generated line-anchor validation completed with 0 errors across 42363 rows.
- ✅ Focused Commander indexes validated with 0 line errors, including `docs/04-file-index/bridge-commander-index.md`.
- ✅ Documentation path validation checked 2986 references and 27 glob references with 0 errors.
- ❓ Runtime/build verification remains unavailable from package scripts; `package/package.json` exposes only `prepare`.

# Main Utility Commands Split Technical Checklist - 2026-06-07

## Task
Move the contiguous `setup-token` and `agents` Commander registration group out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `program.command('setup-token')`.
- ✅ Confirmed the source block ends after `program.command('agents')`.
- ✅ Confirmed direct dependencies: `Command`, `getBaseRenderOptions`, dynamic `setupTokenHandler`, dynamic `createRoot`, dynamic `agentsHandler`, and `process.exit(0)`.
- ✅ Create a new startup helper for setup-token and agents command registration.
- ✅ Replace the inline setup-token and agents block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `setupTokenHandler` is exported by `restored-src/src/cli/handlers/util.tsx`.
- `agentsHandler` is exported by `restored-src/src/cli/handlers/agents.ts`.
- `createRoot` is exported by `restored-src/src/ink.ts`.
- `getBaseRenderOptions` is exported by `restored-src/src/utils/renderOptions.ts`.
- `getBaseRenderOptions` remains used elsewhere in `restored-src/src/main.tsx` after this candidate split.

## Implementation Notes
- The helper should accept the root Commander program and register both commands in their existing order.
- Dynamic imports must use `../cli/handlers/util.js`, `../ink.js`, and `../cli/handlers/agents.js` from the new `startup` directory.
- Preserve `setup-token` root creation with `getBaseRenderOptions(false)`.
- Preserve `agents` command option text and explicit `process.exit(0)`.

## Verification Evidence
- ✅ Helper extraction complete: `restored-src/src/startup/utilityCommands.ts` has 25 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 important-anchor rows.
- ✅ Main Commander index: 25 command registrations, 95 option registrations, 23 action handlers in `restored-src/src/main.tsx`.
- ✅ Utility Commander index: `docs/04-file-index/utility-commander-index.md` lists moved setup-token and agents commands, option, and runtime wiring.
- ✅ Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- ✅ Generated line-anchor validation completed with 0 errors across 42357 rows.
- ✅ Focused Commander indexes validated with 0 line errors: `docs/04-file-index/main-commander-index.md`, `docs/04-file-index/conditional-root-options-index.md`, `docs/04-file-index/mcp-commander-index.md`, `docs/04-file-index/auth-commander-index.md`, `docs/04-file-index/plugin-commander-index.md`, and `docs/04-file-index/utility-commander-index.md`.
- ✅ Documentation path validation checked 2867 references and 27 glob references with 0 errors.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match `package 2`.
- ❓ Runtime/build verification remains unavailable from package scripts; `package/package.json` exposes only `prepare`.

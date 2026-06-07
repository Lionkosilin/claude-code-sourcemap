# Main Doctor Command Split Technical Checklist - 2026-06-07

## Task
Move the `doctor` Commander registration out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `program.command('doctor')`.
- ✅ Confirmed the source block ends after `await doctorHandler(root)`.
- ✅ Confirmed direct dependencies: `Command`, `getBaseRenderOptions`, dynamic `doctorHandler`, dynamic `createRoot`, and Ink root creation.
- ✅ Create a new startup helper for doctor command registration.
- ✅ Replace the inline doctor block in `restored-src/src/main.tsx` with a helper call.
- ✅ Remove now-unused `getBaseRenderOptions` import from `restored-src/src/main.tsx` after source search confirmed it is no longer used there.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `doctorHandler` is exported by `restored-src/src/cli/handlers/util.tsx`.
- `createRoot` is exported by `restored-src/src/ink.ts`.
- `getBaseRenderOptions` is exported by `restored-src/src/utils/renderOptions.ts`.

## Implementation Notes
- The helper should accept the root Commander program and register the `doctor` command.
- Dynamic imports must use `../cli/handlers/util.js` and `../ink.js` from the new `startup` directory.
- Preserve root creation with `getBaseRenderOptions(false)`.
- Preserve the full command description text.

## Verification Evidence
- ✅ Helper extraction complete: `restored-src/src/startup/doctorCommand.ts` has 16 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 important-anchor rows.
- ✅ Main Commander index: 18 command registrations, 94 option registrations, 17 action handlers in `restored-src/src/main.tsx`.
- ✅ Doctor Commander index: `docs/04-file-index/doctor-commander-index.md` lists moved doctor command and runtime wiring.
- ✅ Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- ✅ Dynamic import check resolved `../cli/handlers/util.js` to `restored-src/src/cli/handlers/util.tsx` and `../ink.js` to `restored-src/src/ink.ts`.
- ✅ Generated line-anchor validation completed with 0 errors across 42394 rows.
- ✅ Focused Commander indexes validated with 0 line errors, including `docs/04-file-index/doctor-commander-index.md`.
- ✅ Documentation path validation checked 3043 references and 27 glob references with 0 errors.
- ❓ Runtime/build verification remains unavailable from package scripts; `package/package.json` exposes only `prepare`.

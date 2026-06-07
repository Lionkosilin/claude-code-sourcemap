# Main Auto Mode Commands Split Technical Checklist - 2026-06-07

## Task
Move the contiguous feature-gated `auto-mode` Commander command group out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `if (feature('TRANSCRIPT_CLASSIFIER'))`.
- ✅ Confirmed the source block ends after `autoModeCmd.command('critique')`.
- ✅ Confirmed direct dependencies: `Command`, `feature`, `getAutoModeEnabledStateIfCached`, dynamic auto-mode handler imports, and `process.exit`.
- ✅ Create a new startup helper for auto-mode command registration.
- ✅ Replace the inline auto-mode block in `restored-src/src/main.tsx` with a helper call.
- ✅ Remove now-unused `getAutoModeEnabledStateIfCached` import from `restored-src/src/main.tsx` after source search confirmed it is no longer used there.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `autoModeDefaultsHandler`, `autoModeConfigHandler`, and `autoModeCritiqueHandler` are exported by `restored-src/src/cli/handlers/autoMode.ts`.
- `getAutoModeEnabledStateIfCached` is exported by `restored-src/src/utils/permissions/permissionSetup.ts`.
- `feature` is imported from `bun:bundle` in `restored-src/src/main.tsx` and is already used by other startup helpers.

## Implementation Notes
- The helper should accept the root Commander program and register the parent command plus three subcommands only when both gates pass.
- Dynamic imports must use `../cli/handlers/autoMode.js` from the new `startup` directory.
- Preserve `process.exit(0)` for `defaults` and `config`.
- Preserve `process.exit()` for `critique`.
- Preserve the `--model <model>` option on `critique`.

## Verification Evidence
- ✅ Helper extraction complete: `restored-src/src/startup/autoModeCommands.ts` has 35 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 important-anchor rows.
- ✅ Main Commander index: 21 command registrations, 94 option registrations, 20 action handlers in `restored-src/src/main.tsx`.
- ✅ Auto-mode Commander index: `docs/04-file-index/auto-mode-commander-index.md` lists moved auto-mode commands, option, feature gates, and runtime wiring.
- ✅ Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- ✅ Generated line-anchor validation completed with 0 errors across 42360 rows.
- ✅ Focused Commander indexes validated with 0 line errors: `docs/04-file-index/main-commander-index.md`, `docs/04-file-index/conditional-root-options-index.md`, `docs/04-file-index/mcp-commander-index.md`, `docs/04-file-index/auth-commander-index.md`, `docs/04-file-index/plugin-commander-index.md`, `docs/04-file-index/utility-commander-index.md`, and `docs/04-file-index/auto-mode-commander-index.md`.
- ✅ Documentation path validation checked 2930 references and 27 glob references with 0 errors.
- ❓ Runtime/build verification remains unavailable from package scripts; `package/package.json` exposes only `prepare`.

# Main Channel Flags Split Technical Checklist - 2026-06-07

## Task
Extract channel flag parsing from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after `setAdditionalDirectoriesForClaudeMd(addDir)`.
- ✅ Confirm source block ends before SDK SendUserMessage opt-in handling.
- ✅ Confirm direct dependencies: `feature`, `chalk`, `ChannelEntry`, `setAllowedChannels`, `logEvent`, and `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`.
- ✅ Confirm output is `devChannels` for later `showSetupScreens(...)`.
- ✅ Create a new startup helper for channel flag parsing.
- ✅ Replace inline parsing block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify export parity, generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `ChannelEntry` and `setAllowedChannels` are exported by `restored-src/src/bootstrap/state.ts`.
- `--channels` and `--dangerously-load-development-channels` are registered in `restored-src/src/startup/conditionalRootOptions.ts`.
- `showSetupScreens(...)` later receives `devChannels`.

## Implementation Notes
- The helper should accept `options` and `isNonInteractiveSession`.
- The helper should return `ChannelEntry[] | undefined`.
- The helper should keep parser and telemetry logic together.
- Only plugin-kind identifiers should be logged in telemetry.

## Verification Evidence
- ✅ Added `restored-src/src/startup/channelFlags.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareChannelFlags(options, isNonInteractiveSession)` after `setAdditionalDirectoriesForClaudeMd(addDir)`.
- ✅ `restored-src/src/main.tsx` no longer imports `ChannelEntry` or `setAllowedChannels`.
- ✅ `restored-src/src/main.tsx` still passes returned `devChannels` to `showSetupScreens(...)`.
- ✅ Added focused index `docs/04-file-index/channel-flags-index.md`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ `restored-src/src/main.tsx` still exports only `startDeferredPrefetches` and `main`.
- ✅ `restored-src/src/commands.ts` exports 26 facade symbols.
- ✅ `restored-src/src/tools.ts` exports 14 facade symbols.
- ✅ Generated line-anchor validation later checked 42774 rows with 0 errors after the fresh-session launch split.
- ✅ Focused moved-index validation checked 26 focused indexes, including `docs/04-file-index/channel-flags-index.md`, with 0 errors.
- ✅ Docs path validation checked 173 Markdown files with 0 missing path references.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ stale-stats scan found no remaining legacy count references in current meta, index, plan, and handoff docs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.

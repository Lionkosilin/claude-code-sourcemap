# Main Plugin Commands Split Technical Checklist - 2026-06-07

## Task
Move the contiguous plugin and marketplace Commander registration group out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `const coworkOption = () => new Option('--cowork', ...)`.
- ✅ Confirmed the source block ends after `pluginCmd.command('update <plugin>')`.
- ✅ Confirmed direct dependencies: `Option`, `createSortedHelpConfig`, `VALID_INSTALLABLE_SCOPES`, `VALID_UPDATE_SCOPES`, and dynamic plugin handler imports.
- ✅ Create a new startup helper for plugin/marketplace command registration.
- ✅ Replace the inline plugin/marketplace block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `pluginValidateHandler`, `pluginListHandler`, `marketplaceAddHandler`, `marketplaceListHandler`, `marketplaceRemoveHandler`, `marketplaceUpdateHandler`, `pluginInstallHandler`, `pluginUninstallHandler`, `pluginEnableHandler`, `pluginDisableHandler`, and `pluginUpdateHandler` are exported by `restored-src/src/cli/handlers/plugins.ts`.
- `VALID_INSTALLABLE_SCOPES` and `VALID_UPDATE_SCOPES` are exported by `restored-src/src/services/plugins/pluginCliCommands.ts`.
- The hidden `--cowork` option is shared by plugin and marketplace subcommands in this group.

## Implementation Notes
- The helper accepts the root Commander program and registers the `plugin` command family.
- Dynamic imports use `../cli/handlers/plugins.js` from the new `startup` directory and resolve to `restored-src/src/cli/handlers/plugins.ts` in the restored source tree.
- Setup-token and following command families remain in `main.tsx` for separate bounded splits.
- Preserve plugin aliases: root alias `plugins`, install alias `i`, uninstall aliases `remove` and `rm`, marketplace remove alias `rm`.

## Verification Evidence
- ✅ Helper extraction complete: `restored-src/src/startup/pluginCommands.ts` has 131 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 rows.
- ✅ Main Commander index: 27 command registrations, 96 option registrations, 25 action handlers in `restored-src/src/main.tsx`.
- ✅ Plugin Commander index: `docs/04-file-index/plugin-commander-index.md` lists moved plugin and marketplace commands and options.
- ✅ Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- ✅ Generated line-anchor validation completed with 0 errors across 42354 rows.
- ✅ Focused Commander indexes validated with 0 line errors: `docs/04-file-index/main-commander-index.md`, `docs/04-file-index/conditional-root-options-index.md`, `docs/04-file-index/mcp-commander-index.md`, `docs/04-file-index/auth-commander-index.md`, and `docs/04-file-index/plugin-commander-index.md`.

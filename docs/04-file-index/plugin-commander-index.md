# Plugin Commander Index

## Purpose
Index the `claude plugin` and `claude plugin marketplace` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/pluginCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerPluginCommands(program)` after auth command registration and before setup-token registration.
- `restored-src/src/startup/pluginCommands.ts` creates the root `plugin` command with alias `plugins`.
- Marketplace commands are nested under `plugin marketplace`.
- The plugin and marketplace actions dynamically import handlers from `restored-src/src/cli/handlers/plugins.ts`.
- Scope labels use `VALID_INSTALLABLE_SCOPES` and `VALID_UPDATE_SCOPES` from `restored-src/src/services/plugins/pluginCliCommands.ts`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 13 | `plugin` | `program.command('plugin').alias('plugins')` | Parent command. |
| 14 | `validate <path>` | `pluginCmd.command('validate <path>')` | `pluginValidateHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 24 | `list` | `pluginCmd.command('list')` | `pluginListHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 36 | `marketplace` | `pluginCmd.command('marketplace')` | Parent marketplace command. |
| 37 | `marketplace add <source>` | `marketplaceCmd.command('add <source>')` | `marketplaceAddHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 47 | `marketplace list` | `marketplaceCmd.command('list')` | `marketplaceListHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 56 | `marketplace remove <name>` | `marketplaceCmd.command('remove <name>').alias('rm')` | `marketplaceRemoveHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 64 | `marketplace update [name]` | `marketplaceCmd.command('update [name]')` | `marketplaceUpdateHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 74 | `install <plugin>` | `pluginCmd.command('install <plugin>').alias('i')` | `pluginInstallHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 85 | `uninstall <plugin>` | `pluginCmd.command('uninstall <plugin>').alias('remove').alias('rm')` | `pluginUninstallHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 97 | `enable <plugin>` | `pluginCmd.command('enable <plugin>')` | `pluginEnableHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 108 | `disable [plugin]` | `pluginCmd.command('disable [plugin]')` | `pluginDisableHandler` from `restored-src/src/cli/handlers/plugins.ts`. |
| 120 | `update <plugin>` | `pluginCmd.command('update <plugin>')` | `pluginUpdateHandler` from `restored-src/src/cli/handlers/plugins.ts`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 10 | All plugin/marketplace subcommands | Hidden `--cowork` via `coworkOption()`. |
| 24 | `list` | `--json`; `--available`; hidden `--cowork` |
| 37 | `marketplace add <source>` | hidden `--cowork`; `--sparse <paths...>`; `--scope <scope>` |
| 47 | `marketplace list` | `--json`; hidden `--cowork` |
| 56 | `marketplace remove <name>` | hidden `--cowork` |
| 64 | `marketplace update [name]` | hidden `--cowork` |
| 74 | `install <plugin>` | `-s, --scope <scope>`; hidden `--cowork` |
| 85 | `uninstall <plugin>` | `-s, --scope <scope>`; `--keep-data`; hidden `--cowork` |
| 97 | `enable <plugin>` | `-s, --scope <scope>`; hidden `--cowork` |
| 108 | `disable [plugin]` | `-a, --all`; `-s, --scope <scope>`; hidden `--cowork` |
| 120 | `update <plugin>` | `-s, --scope <scope>`; hidden `--cowork` |

## Refactor Notes
- Keep this helper after auth registration while setup-token and later command families remain inline, preserving the current Commander registration order.
- Handler behavior lives in `restored-src/src/cli/handlers/plugins.ts`; this helper should stay limited to registration, aliases, options, and handler wiring.
- Future command-family splits should keep dedicated indexes so line anchors remain discoverable after `docs/04-file-index/main-commander-index.md` shrinks.

## Open Questions
- Whether a runtime `claude plugin --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.

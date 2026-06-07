# Channel Flags Index

## Purpose
Index the channel flag parsing helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/channelFlags.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareChannelFlags(...)` at line 958 after `setAdditionalDirectoriesForClaudeMd(addDir)`.
- `restored-src/src/startup/channelFlags.ts` imports `feature`, `chalk`, analytics logging, `ChannelEntry`, and `setAllowedChannels`.
- `restored-src/src/main.tsx` still passes returned `devChannels` to `showSetupScreens(...)`.
- `restored-src/src/startup/conditionalRootOptions.ts` registers `--channels` and `--dangerously-load-development-channels`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 9 | `parseChannelEntries` | Parses tagged plugin and server channel entries or exits on invalid input. |
| 47 | `joinPluginIds` | Produces telemetry-safe plugin identifiers while excluding server-kind names. |
| 58 | `prepareChannelFlags` | Parses channel flags, stores regular channels, logs usage telemetry, and returns development channels. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 13 | plugin entry parsing | Accepts `plugin:<name>@<marketplace>` entries. |
| 25 | server entry parsing | Accepts `server:<name>` entries. |
| 34 | invalid entry check | Prints tagged-format error and exits when entries are malformed. |
| 72 | feature gate | Keeps parsing behind `KAIROS` or `KAIROS_CHANNELS`. |
| 82 | regular channel parse | Parses `--channels` entries. |
| 83 | `setAllowedChannels` | Stores regular channel allowlist for runtime channel gating. |
| 85 | interactive check | Keeps development channels out of non-interactive sessions. |
| 87 | development channel parse | Defers dev entries for later setup-screen confirmation. |
| 99 | telemetry condition | Logs only when regular or development entries are present. |
| 103 | plugin telemetry | Logs plugin identifiers while avoiding server-kind names. |

## Refactor Notes
- Keep development channel acceptance in setup screens; this helper only parses and returns requested entries.
- Keep server-kind names out of telemetry unless a separate privacy review changes that rule.

## Open Questions
- Whether setup screen orchestration should become a separate helper remains unconfirmed.
